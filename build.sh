#!/usr/bin/env bash
# Builds MausBot.apk without Gradle: aapt2 + javac + d8 + apksigner.
# Needs: JDK 17+, Android SDK with build-tools 33.0.2 and platforms/android-33.
#   export ANDROID_HOME=$HOME/Android/Sdk
#   VC=5 VN=5.0 ./build.sh
# Signing: set KS (keystore path), KS_PASS, KS_ALIAS to use your own key.
# If KS is unset, a throwaway debug keystore (maus-debug.jks) is created next to this script.
set -e
cd "$(dirname "$0")"
SDK=${ANDROID_HOME:-$HOME/sdk}; BT=$SDK/build-tools/${BT_VER:-33.0.2}; AJ=$SDK/platforms/android-33/android.jar
KS=${KS:-maus-debug.jks}; KS_PASS=${KS_PASS:-android}; KS_ALIAS=${KS_ALIAS:-maus}
rm -rf build; mkdir -p build/cls build/compiled
$BT/aapt2 compile --dir res -o build/compiled
$BT/aapt2 link -o build/base.apk -I $AJ --manifest AndroidManifest.xml --min-sdk-version 24 --target-sdk-version 33 --version-code ${VC:-1} --version-name ${VN:-1.0} --java build/gen -A assets build/compiled/*.flat
javac --release 8 -cp $AJ -d build/cls src/com/zenny/maus/*.java $(find build/gen -name R.java)
$BT/d8 --lib $AJ --min-api 24 --output build $(find build/cls -name "*.class")
cp build/base.apk build/unsigned.apk && (cd build && zip -q -j unsigned.apk classes.dex)
$BT/zipalign -f 4 build/unsigned.apk build/aligned.apk
[ -f "$KS" ] || keytool -genkeypair -keystore "$KS" -storepass "$KS_PASS" -keypass "$KS_PASS" -alias "$KS_ALIAS" -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Maus Bot" >/dev/null 2>&1
$BT/apksigner sign --ks "$KS" --ks-pass pass:"$KS_PASS" --key-pass pass:"$KS_PASS" --out build/MausBot.apk build/aligned.apk
$BT/apksigner verify build/MausBot.apk && ls -la build/MausBot.apk
