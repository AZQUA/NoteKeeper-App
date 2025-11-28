package com.notekeeper

import io.ktor.server.response.*
import com.notekeeper.routes.authRoutes
import com.notekeeper.routes.noteRoutes
import com.notekeeper.services.NoteService
import com.notekeeper.services.UserService
import io.ktor.http.*
import io.ktor.serialization.kotlinx.json.*
import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.netty.*
import io.ktor.server.plugins.contentnegotiation.*
import io.ktor.server.plugins.cors.routing.*
import io.ktor.server.routing.*
import kotlinx.serialization.json.Json

fun main() {
    embeddedServer(Netty, port = 8080, host = "0.0.0.0", module = Application::module)
        .start(wait = true)
}

fun Application.module() {
    val cacheService = com.notekeeper.services.CacheService()
    val userService = UserService(cacheService)
    val noteService = NoteService()

    install(ContentNegotiation) {
        json(Json {
            prettyPrint = true
            ignoreUnknownKeys = true
        })
    }

    install(CORS) {
        allowMethod(HttpMethod.Options)
        allowMethod(HttpMethod.Post)
        allowMethod(HttpMethod.Get)
        allowHeader(HttpHeaders.ContentType)
        allowMethod(HttpMethod.Delete)
        allowMethod(HttpMethod.Put)
        anyHost()
    }

    routing {
        get("/") {
            call.respondText("Serveur NoteKeeper en ligne ! 🚀")
        }
        authRoutes(userService)
        noteRoutes(noteService)
    }
}