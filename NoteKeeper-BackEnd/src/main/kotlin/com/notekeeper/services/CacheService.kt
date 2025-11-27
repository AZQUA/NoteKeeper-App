package com.notekeeper.services

import com.hazelcast.core.Hazelcast
import com.hazelcast.map.IMap
import com.notekeeper.models.UserResponse
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json

class CacheService {
    // Démarrage de l'instance Hazelcast (c'est le moteur de cache)
    private val hazelcastInstance = Hazelcast.newHazelcastInstance()

    // On crée une "Map" (tableau associatif) stockée en mémoire RAM
    // Clé = Email (String)
    // Valeur = UserResponse converti en texte JSON (String)
    private val userCache: IMap<String, String> = hazelcastInstance.getMap("users-cache")

    // 1. Mettre un utilisateur dans le cache
    fun cacheUser(email: String, user: UserResponse) {
        val userJson = Json.encodeToString(user)
        userCache.put(email, userJson)
        println("💾 [CACHE] Utilisateur $email ajouté au cache Hazelcast")
    }

    // 2. Récupérer un utilisateur depuis le cache
    fun getUserFromCache(email: String): UserResponse? {
        val userJson = userCache.get(email)

        return if (userJson != null) {
            println("🚀 [CACHE] HIT ! Utilisateur $email trouvé dans le cache")
            Json.decodeFromString<UserResponse>(userJson)
        } else {
            println("🐢 [CACHE] MISS. Utilisateur $email pas dans le cache")
            null
        }
    }

    // 3. (Bonus) Vider le cache pour un email (utile à la déconnexion)
    fun clearCache(email: String) {
        userCache.remove(email)
    }
}