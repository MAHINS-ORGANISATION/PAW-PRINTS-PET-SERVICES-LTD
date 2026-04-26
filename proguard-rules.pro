# P3 Services — R8 / ProGuard append rules (Expo + React Native 0.81 + Hermes)
# https://developer.android.com/topic/performance/app-optimization/enable-app-optimization

-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile

# Hermes / JNI
-keep class com.facebook.hermes.unicode.** { *; }
-keep class com.facebook.jni.** { *; }

# React Native
-keep class com.facebook.react.** { *; }
-keep class com.facebook.react.bridge.** { *; }
-keep class com.facebook.react.turbomodule.** { *; }
-keepclassmembers class * {
    @com.facebook.react.uimanager.UIProp <fields>;
}

# Expo modules — DoNotStrip
-keep @expo.modules.core.interfaces.DoNotStrip class *
-keepclassmembers class * {
  @expo.modules.core.interfaces.DoNotStrip <fields>;
}
-keepclassmembers class * {
  @expo.modules.core.interfaces.DoNotStrip <methods>;
}

# Keep native methods
-keepclasseswithmembernames class * {
    native <methods>;
}

# Gson / reflection (defensive; some transitive deps use it)
-keepattributes Signature
-keepattributes *Annotation*
-dontwarn sun.misc.**

# OkHttp / platform (common in RN stack)
-dontwarn okhttp3.**
-dontwarn okio.**
