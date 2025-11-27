package com.notekeeper.models

import kotlinx.serialization.Serializable
import org.bson.codecs.pojo.annotations.BsonId
import org.bson.types.ObjectId

@Serializable
data class User(
    @BsonId
    val _id: String = ObjectId().toString(), // L'ID unique généré par MongoDB
    val email: String,
    val username: String,
    val passwordHash: String, // Le mot de passe crypté
    val createdAt: Long = System.currentTimeMillis()
)