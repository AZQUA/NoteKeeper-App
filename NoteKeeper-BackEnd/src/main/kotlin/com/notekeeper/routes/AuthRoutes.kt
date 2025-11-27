package com.notekeeper.routes

import com.notekeeper.models.UserLogin
import com.notekeeper.models.UserRegistration
import com.notekeeper.services.UserService
import io.ktor.http.*
import io.ktor.server.application.*
import io.ktor.server.request.*
import io.ktor.server.response.*
import io.ktor.server.routing.*

fun Route.authRoutes(userService: UserService) {
    route("/api/auth") {

        // Inscription
        post("/register") {
            try {
                val registrationData = call.receive<UserRegistration>()
                val response = userService.registerUser(registrationData)
                if (response.success) call.respond(HttpStatusCode.Created, response)
                else call.respond(HttpStatusCode.BadRequest, response)
            } catch (e: Exception) {
                call.respond(HttpStatusCode.BadRequest, "Erreur format JSON")
            }
        }

        // Connexion
        post("/login") {
            try {
                val loginData = call.receive<UserLogin>()
                val response = userService.loginUser(loginData)
                if (response.success) call.respond(HttpStatusCode.OK, response)
                else call.respond(HttpStatusCode.Unauthorized, response)
            } catch (e: Exception) {
                call.respond(HttpStatusCode.BadRequest, "Erreur format JSON")
            }
        }
    }
}