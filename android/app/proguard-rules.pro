# Reglas para React Native
-keep class com.facebook.react.** { *; }
-keep class com.facebook.hermes.unicode.** { *; }
-keep class com.facebook.jni.** { *; }

# Reglas para librerías comunes
-keep class com.squareup.okhttp3.** { *; }
-keep interface com.squareup.okhttp3.** { *; }
-keep class okio.** { *; }
-keep class com.facebook.soloader.** { *; }
-keep class com.facebook.fresco.** { *; }
-keep interface com.facebook.fresco.** { *; }

# ========= REGLAS PARA EXPO =========
# Esta es la regla más importante. Protege todos los módulos de Expo.
-keep class expo.** { *; }
-keep interface expo.** { *; }
# ===================================

# Reglas para React Native Reanimated
-keep class com.swmansion.reanimated.** { *; }

# No mostrar advertencias de librerías de terceros
-dontwarn okio.**
-dontwarn com.facebook.react.**