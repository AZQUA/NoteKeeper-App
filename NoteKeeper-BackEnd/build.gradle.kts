plugins {
    kotlin("jvm") version "1.9.20"
    id("io.ktor.plugin") version "2.3.7"
    kotlin("plugin.serialization") version "1.9.20"
}

group = "com.notekeeper"
version = "1.0-SNAPSHOT"

application {
    mainClass.set("com.notekeeper.ApplicationKt")
}

repositories {
    mavenCentral()
}

dependencies {
    // Ktor
    implementation("io.ktor:ktor-server-core-jvm")
    implementation("io.ktor:ktor-server-netty-jvm")
    implementation("io.ktor:ktor-server-content-negotiation-jvm")
    implementation("io.ktor:ktor-serialization-kotlinx-json-jvm")
    implementation("io.ktor:ktor-server-cors-jvm")
    implementation("ch.qos.logback:logback-classic:1.4.14")

    // MongoDB
    implementation("org.mongodb:mongodb-driver-kotlin-coroutine:4.11.0")

    // Hazelcast
    implementation("com.hazelcast:hazelcast:5.3.6")

    // BCrypt
    implementation("org.mindrot:jbcrypt:0.4")

    // Tests
    testImplementation("io.ktor:ktor-server-tests-jvm")
    testImplementation(kotlin("test-junit"))
}