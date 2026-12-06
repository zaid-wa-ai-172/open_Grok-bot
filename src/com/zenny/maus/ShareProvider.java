package com.zenny.maus;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;

/** Serves images saved in files/img to other apps for sharing. Read only. */
public class ShareProvider extends ContentProvider {
  private File resolve(Uri u) throws FileNotFoundException {
    try {
      File dir = new File(getContext().getFilesDir(), "img");
      File f = new File(dir, u.getLastPathSegment());
      if (!f.getCanonicalPath().startsWith(dir.getCanonicalPath() + "/") || !f.isFile()) throw new FileNotFoundException();
      return f;
    } catch (java.io.IOException e) { throw new FileNotFoundException(); }
  }
  @Override public boolean onCreate() { return true; }
  @Override public ParcelFileDescriptor openFile(Uri u, String mode) throws FileNotFoundException {
    return ParcelFileDescriptor.open(resolve(u), ParcelFileDescriptor.MODE_READ_ONLY);
  }
  @Override public String getType(Uri u) {
    String n = String.valueOf(u.getLastPathSegment()).toLowerCase();
    return n.endsWith(".png") ? "image/png" : n.endsWith(".webp") ? "image/webp" : n.endsWith(".zip") ? "application/zip" : n.endsWith(".webm") ? "video/webm" : n.endsWith(".mp4") ? "video/mp4" : n.endsWith(".json") ? "application/json" : n.endsWith(".txt") ? "text/plain" : "image/jpeg";
  }
  @Override public Cursor query(Uri u, String[] p, String s, String[] a, String o) {
    try {
      File f = resolve(u);
      MatrixCursor c = new MatrixCursor(new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE});
      c.addRow(new Object[]{f.getName(), f.length()});
      return c;
    } catch (Exception e) { return null; }
  }
  @Override public Uri insert(Uri u, ContentValues v) { return null; }
  @Override public int delete(Uri u, String s, String[] a) { return 0; }
  @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
