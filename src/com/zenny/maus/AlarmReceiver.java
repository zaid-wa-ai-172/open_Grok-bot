package com.zenny.maus;

import android.content.*;

public class AlarmReceiver extends BroadcastReceiver {
  @Override public void onReceive(final Context ctx, Intent intent) {
    final PendingResult pr = goAsync();
    new Thread(() -> {
      try { Proactive.fire(ctx); } catch (Throwable t) { }
      finally { Proactive.schedule(ctx); pr.finish(); }
    }).start();
  }
}
