package com.notekeeper.services

import com.mongodb.kotlin.client.coroutine.MongoClient
import com.notekeeper.models.Note
import kotlinx.coroutines.flow.toList
import org.bson.Document

class NoteService {
    // Connexion à la même DB, mais nouvelle collection
    private val mongoUrl = System.getenv("MONGO_URI") ?: "mongodb://127.0.0.1:27017"
    private val client = MongoClient.create(mongoUrl)
    private val database = client.getDatabase("auth_app")
    private val noteCollection = database.getCollection<Note>("notes")

    // Créer une note
    suspend fun createNote(note: Note): Boolean {
        return try {
            noteCollection.insertOne(note)
            true
        } catch (e: Exception) {
            false
        }
    }

    // Récupérer toutes les notes d'un utilisateur spécifique
    suspend fun getNotesByUser(userId: String): List<Note> {
        return noteCollection.find(
            Document("userId", userId)
        ).toList() // On transforme le flux de données en liste simple
    }

    // Supprimer une note
    suspend fun deleteNote(noteId: String): Boolean {
        val result = noteCollection.deleteOne(
            Document("_id", noteId)
        )
        return result.deletedCount > 0
    }
}