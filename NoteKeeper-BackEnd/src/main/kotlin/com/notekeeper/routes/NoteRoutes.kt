package com.notekeeper.routes

import com.notekeeper.models.Note
import com.notekeeper.services.NoteService
import io.ktor.http.*
import io.ktor.server.application.*
import io.ktor.server.request.*
import io.ktor.server.response.*
import io.ktor.server.routing.*

fun Route.noteRoutes(noteService: NoteService) {
    route("/api/notes") {

        // Ajouter une note (POST)
        post {
            try {
                val note = call.receive<Note>()
                val created = noteService.createNote(note)
                if (created) {
                    call.respond(HttpStatusCode.Created, "Note créée !")
                } else {
                    call.respond(HttpStatusCode.InternalServerError, "Erreur lors de la création")
                }
            } catch (e: Exception) {
                call.respond(HttpStatusCode.BadRequest, "Données invalides")
            }
        }

        // Récupérer les notes d'un user (GET /api/notes/{userId})
        get("/{userId}") {
            val userId = call.parameters["userId"]
            if (userId == null) {
                call.respond(HttpStatusCode.BadRequest, "UserId manquant")
                return@get
            }

            val notes = noteService.getNotesByUser(userId)
            call.respond(HttpStatusCode.OK, notes)
        }

        // Supprimer une note (DELETE /api/notes/{id})
        delete("/{id}") {
            val id = call.parameters["id"]
            if (id == null) {
                call.respond(HttpStatusCode.BadRequest, "ID manquant")
                return@delete
            }

            val deleted = noteService.deleteNote(id)
            if (deleted) {
                call.respond(HttpStatusCode.OK, "Note supprimée")
            } else {
                call.respond(HttpStatusCode.NotFound, "Note introuvable")
            }
        }
    }
}