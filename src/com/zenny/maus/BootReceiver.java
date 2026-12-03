package com.zenny.maus;

import android.content.*;

public class BootReceiver extends BroadcastReceiver {
  @Override public void onReceive(Context ctx, Intent intent) { Proactive.schedule(ctx); }
}
