package com.notekeeper.models

import kotlinx.serialization.Serializable

// Pour l'inscription (Ce que le frontend envoie)
@Serializable
data class UserRegistration(
    val email: String,
    val password: String,
    val username: String
)

// Pour la connexion (Ce que le frontend envoie)
@Serializable
data class UserLogin(
    val email: String,
    val password: String
)

// Ce qu'on renvoie au frontend (Sans le mot de passe !)
@Serializable
data class UserResponse(
    val email: String,
    val username: String,
    val createdAt: Long
)

// La réponse globale (Succès ou Erreur)
@Serializable
data class AuthResponse(
    val success: Boolean,
    val message: String,
    val user: UserResponse? = null
)