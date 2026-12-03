package com.zenny.maus;

import android.app.*;
import android.content.*;
import android.os.Build;
import org.json.*;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.text.SimpleDateFormat;
import java.util.*;

public class Proactive {
  static final String CH = "maus_proactive";
  static final String[] FALLBACK = {
    "Boss, aaj ka kya project chal raha hai?",
    "Boss, kuch naya soch rahe ho? Bata do, saath me kaam karte hain.",
    "Boss, kal jo kaam adhura chhoda tha uska kya update hai?",
    "Kaisa chal raha hai din Boss? Koi kaam me help chahiye?"
  };

  static SharedPreferences prefs(Context c) { return c.getSharedPreferences("maus", Context.MODE_PRIVATE); }

  static PendingIntent alarmIntent(Context c) {
    Intent i = new Intent(c, AlarmReceiver.class);
    return PendingIntent.getBroadcast(c, 1, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }

  static void schedule(Context c) {
    AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
    PendingIntent pi = alarmIntent(c);
    try {
      JSONObject cfg = new JSONObject(prefs(c).getString("cfg", "{}"));
      if (!cfg.optBoolean("enabled", false)) { am.cancel(pi); return; }
      JSONArray times = cfg.optJSONArray("times");
      if (times == null || times.length() == 0) { am.cancel(pi); return; }
      long now = System.currentTimeMillis(), best = Long.MAX_VALUE;
      for (int k = 0; k < times.length(); k++) {
        String[] hm = times.getString(k).split(":");
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, Integer.parseInt(hm[0]));
        cal.set(Calendar.MINUTE, Integer.parseInt(hm[1]));
        cal.set(Calendar.SECOND, 0); cal.set(Calendar.MILLISECOND, 0);
        if (cal.getTimeInMillis() <= now + 5000) cal.add(Calendar.DAY_OF_YEAR, 1);
        best = Math.min(best, cal.getTimeInMillis());
      }
      if (best == Long.MAX_VALUE) return;
      boolean exact = Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms();
      if (exact) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, best, pi);
      else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, best, pi);
    } catch (Exception e) { }
  }

  static String http(String url, String[][] headers, String body) throws Exception {
    HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
    c.setRequestMethod("POST"); c.setConnectTimeout(8000); c.setReadTimeout(9000); c.setDoOutput(true);
    for (String[] h : headers) c.setRequestProperty(h[0], h[1]);
    OutputStream os = c.getOutputStream(); os.write(body.getBytes("UTF-8")); os.close();
    int code = c.getResponseCode();
    InputStream is = code < 400 ? c.getInputStream() : c.getErrorStream();
    BufferedReader r = new BufferedReader(new InputStreamReader(is, "UTF-8"));
    StringBuilder sb = new StringBuilder(); String l;
    while ((l = r.readLine()) != null) sb.append(l).append('\n');
    c.disconnect();
    if (code >= 400) throw new IOException("HTTP " + code);
    return sb.toString();
  }

  static String generate(JSONObject cfg) throws Exception {
    String provider = cfg.optString("provider", "groq"), model = cfg.optString("model", "");
    JSONObject keys = cfg.optJSONObject("keys");
    String key = keys == null ? "" : keys.optString(provider, "").trim();
    if (key.isEmpty()) throw new IOException("no key");
    String sys = (cfg.optString("instructions", "") + "\n\n" + cfg.optString("persona", "")).trim();
    String when = new SimpleDateFormat("EEEE, d MMM, h:mm a", Locale.ENGLISH).format(new Date());
    String ctx = cfg.optString("context", "").trim();
    String user = "Current time: " + when + ".\n" + (ctx.isEmpty() ? "No earlier chat context yet." : "Recent chat context (the user's own recent messages):\n" + ctx) + "\n\nWrite the check-in message now. Output only the message text.";
    String text;
    if (provider.equals("gemini")) {
      JSONObject b = new JSONObject();
      b.put("systemInstruction", new JSONObject().put("parts", new JSONArray().put(new JSONObject().put("text", sys))));
      b.put("contents", new JSONArray().put(new JSONObject().put("role", "user").put("parts", new JSONArray().put(new JSONObject().put("text", user)))));
      JSONObject gc = new JSONObject().put("maxOutputTokens", 400).put("temperature", 0.9);
      if (model.contains("flash")) gc.put("thinkingConfig", new JSONObject().put("thinkingBudget", 0));
      b.put("generationConfig", gc);
      String res = http("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent",
        new String[][]{{"Content-Type", "application/json"}, {"x-goog-api-key", key}}, b.toString());
      text = new JSONObject(res).getJSONArray("candidates").getJSONObject(0).getJSONObject("content").getJSONArray("parts").getJSONObject(0).getString("text");
    } else {
      JSONObject b = new JSONObject().put("model", model);
      b.put("messages", new JSONArray().put(new JSONObject().put("role", "system").put("content", sys)).put(new JSONObject().put("role", "user").put("content", user)));
      b.put("temperature", 0.9);
      if (model.contains("gpt-oss")) { b.put("max_completion_tokens", 700); b.put("reasoning_effort", "low"); }
      else b.put("max_tokens", 160);
      String res = http("https://api.groq.com/openai/v1/chat/completions",
        new String[][]{{"Content-Type", "application/json"}, {"Authorization", "Bearer " + key}}, b.toString());
      text = new JSONObject(res).getJSONArray("choices").getJSONObject(0).getJSONObject("message").getString("content");
    }
    text = text.trim();
    if (text.length() > 1 && text.startsWith("\"") && text.endsWith("\"")) text = text.substring(1, text.length() - 1).trim();
    if (text.isEmpty()) throw new IOException("empty");
    return text;
  }

  static void fire(Context c) {
    String text;
    JSONObject cfg;
    try { cfg = new JSONObject(prefs(c).getString("cfg", "{}")); } catch (Exception e) { return; }
    if (!cfg.optBoolean("enabled", false)) return;
    try { text = generate(cfg); } catch (Throwable t) { text = FALLBACK[new Random().nextInt(FALLBACK.length)]; }
    try {
      JSONArray arr = new JSONArray(prefs(c).getString("pending", "[]"));
      arr.put(new JSONObject().put("bot", cfg.optString("botId")).put("text", text).put("ts", System.currentTimeMillis()));
      prefs(c).edit().putString("pending", arr.toString()).apply();
    } catch (Exception e) { }
    notifyUser(c, cfg.optString("botName", "Maus Bot"), text);
  }

  static void notifyUser(Context c, String title, String text) {
    NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(new NotificationChannel(CH, "Assistant check-ins", NotificationManager.IMPORTANCE_HIGH));
    Intent i = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_NEW_TASK);
    PendingIntent pi = PendingIntent.getActivity(c, 2, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    Notification.Builder nb = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, CH) : new Notification.Builder(c);
    nb.setSmallIcon(R.drawable.ic_notif).setContentTitle(title).setContentText(text)
      .setStyle(new Notification.BigTextStyle().bigText(text)).setContentIntent(pi).setAutoCancel(true)
      .setColor(0xFF009957).setWhen(System.currentTimeMillis());
    if (Build.VERSION.SDK_INT < 26) nb.setPriority(Notification.PRIORITY_HIGH).setDefaults(Notification.DEFAULT_ALL);
    nm.notify(1001, nb.build());
  }
}
