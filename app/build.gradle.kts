import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("com.google.devtools.ksp")
}

val localProps = Properties().apply {
    val f = rootProject.file("local.properties")
    if (f.exists()) f.inputStream().use { load(it) }
}

fun propOrEnv(key: String, defaultValue: String = ""): String {
    return (localProps.getProperty(key) ?: System.getenv(key) ?: defaultValue).trim()
}

android {
    namespace = "com.wameed.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.wameed.app"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"

        // OAuth Client ID is injected from local.properties or CI env — NEVER hardcoded in Git
        val ytApiKey = propOrEnv("WAMEED_YT_API_KEY", "")
        val oauthClientId = propOrEnv("WAMEED_OAUTH_CLIENT_ID", "")
        val oauthRedirectScheme = propOrEnv("WAMEED_OAUTH_REDIRECT_SCHEME", "com.wameed.app")
        buildConfigField("String", "DEFAULT_YT_API_KEY", "\"$ytApiKey\"")
        buildConfigField("String", "OAUTH_CLIENT_ID", "\"$oauthClientId\"")
        buildConfigField("String", "OAUTH_REDIRECT_URI", "\"$oauthRedirectScheme:/oauth2redirect\"")
        manifestPlaceholders["appAuthRedirectScheme"] = oauthRedirectScheme
    }

    signingConfigs {
        create("release") {
            val keystorePath = propOrEnv("WAMEED_KEYSTORE_PATH", "")
            if (keystorePath.isNotEmpty() && file(keystorePath).exists()) {
                storeFile = file(keystorePath)
                storePassword = propOrEnv("WAMEED_KEYSTORE_PASSWORD", "")
                keyAlias = propOrEnv("WAMEED_KEY_ALIAS", "")
                keyPassword = propOrEnv("WAMEED_KEY_PASSWORD", "")
            }
        }
    }

    buildTypes {
        debug {
            applicationIdSuffix = ".debug"
            versionNameSuffix = "-debug"
            isMinifyEnabled = false
        }
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            val relSigning = signingConfigs.findByName("release")
            if (relSigning?.storeFile != null) {
                signingConfig = relSigning
            }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    buildFeatures {
        buildConfig = true
        viewBinding = true
    }

    packaging {
        resources {
            excludes += "/META-INF/{AL2.0,LGPL2.1}"
        }
    }
}

dependencies {
    // AndroidX Core & UI
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.activity:activity-ktx:1.9.3")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.8.7")
    implementation("androidx.lifecycle:lifecycle-viewmodel-ktx:2.8.7")
    implementation("androidx.webkit:webkit:1.12.1")
    implementation("androidx.browser:browser:1.8.0")
    implementation("androidx.media:media:1.7.0")

    // Room Database (Local Watch History, Notes, Subs, Queue, Playlists)
    val roomVersion = "2.6.1"
    implementation("androidx.room:room-runtime:$roomVersion")
    implementation("androidx.room:room-ktx:$roomVersion")
    ksp("androidx.room:room-compiler:$roomVersion")

    // Jetpack DataStore (App Preferences)
    implementation("androidx.datastore:datastore-preferences:1.1.1")

    // Android Keystore Encrypted Storage (OAuth Tokens & API Key)
    implementation("androidx.security:security-crypto:1.1.0-alpha06")

    // OAuth 2.0 Authorization Code + PKCE (Chrome Custom Tabs)
    implementation("net.openid:appauth:0.11.1")

    // Networking & JSON
    implementation("com.squareup.okhttp3:okhttp:4.12.0")
    implementation("com.google.code.gson:gson:2.11.0")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.9.0")

    // Unit & Instrumented Testing
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.jetbrains.kotlinx:kotlinx-coroutines-test:1.9.0")
    testImplementation("androidx.room:room-testing:$roomVersion")
    androidTestImplementation("androidx.test.ext:junit:1.2.1")
    androidTestImplementation("androidx.test.espresso:espresso-core:3.6.1")
}
