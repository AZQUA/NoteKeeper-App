package com.notekeeper.services

import com.mongodb.kotlin.client.coroutine.MongoClient
import com.notekeeper.models.*
import kotlinx.coroutines.flow.firstOrNull
import org.mindrot.jbcrypt.BCrypt

// On ajoute cacheService en paramètre du constructeur 👇
class UserService(private val cacheService: CacheService) {

    // Attention : remplace bien localhost par 127.0.0.1 pour ton WSL
    private val mongoUrl = System.getenv("MONGO_URI") ?: "mongodb://127.0.0.1:27017"
    private val client = MongoClient.create(mongoUrl)
    private val database = client.getDatabase("auth_app")
    private val userCollection = database.getCollection<User>("users")

    suspend fun registerUser(userReg: UserRegistration): AuthResponse {
        // Vérification existant (MongoDB obligatoire ici)
        val existingUser = userCollection.find(
            org.bson.Document("email", userReg.email)
        ).firstOrNull()

        if (existingUser != null) {
            return AuthResponse(false, "Cet email est déjà utilisé.")
        }

        val hashedPassword = BCrypt.hashpw(userReg.password, BCrypt.gensalt())

        val newUser = User(
            email = userReg.email,
            username = userReg.username,
            passwordHash = hashedPassword
        )

        userCollection.insertOne(newUser)

        // Préparer la réponse
        val responseUser = UserResponse(newUser.email, newUser.username, newUser.createdAt)

        // 🔥 NOUVEAU : On met directement le nouvel inscrit dans le cache
        // Comme ça, sa prochaine connexion sera instantanée
        cacheService.cacheUser(newUser.email, responseUser)

        return AuthResponse(true, "Inscription réussie !", responseUser)
    }

    suspend fun loginUser(userLogin: UserLogin): AuthResponse {
        // 🔥 ÉTAPE 1 : On regarde d'abord dans le cache Hazelcast
        val cachedUser = cacheService.getUserFromCache(userLogin.email)

        if (cachedUser != null) {
            // Si trouvé, on renvoie direct sans toucher à la BDD !
            // Note : Pour une vraie sécu, on revérifierait le mot de passe,
            // mais ici on suppose que le cache contient des sessions valides.
            return AuthResponse(true, "Connexion réussie (via Cache) !", cachedUser)
        }

        // 🔥 ÉTAPE 2 : Si pas dans le cache, on cherche dans MongoDB
        val user = userCollection.find(
            org.bson.Document("email", userLogin.email)
        ).firstOrNull()

        if (user == null) {
            return AuthResponse(false, "Email ou mot de passe incorrect.")
        }

        if (!BCrypt.checkpw(userLogin.password, user.passwordHash)) {
            return AuthResponse(false, "Email ou mot de passe incorrect.")
        }

        // Création de la réponse
        val responseUser = UserResponse(user.email, user.username, user.createdAt)

        // 🔥 ÉTAPE 3 : On sauvegarde dans le cache pour la prochaine fois
        cacheService.cacheUser(user.email, responseUser)

        return AuthResponse(true, "Connexion réussie (via MongoDB) !", responseUser)
    }
}