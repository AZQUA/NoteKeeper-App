package com.notekeeper.models

import kotlinx.serialization.Serializable
import org.bson.codecs.pojo.annotations.BsonId
import org.bson.types.ObjectId

@Serializable
data class Note(
    @BsonId
    val _id: String = ObjectId().toString(),
    val userId: String, // 👈 Très important : pour savoir à qui appartient la note !
    val title: String,
    val content: String,
    val createdAt: Long = System.currentTimeMillis()
)
