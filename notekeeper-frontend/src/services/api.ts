import { AuthResponse, UserLogin, UserRegistration } from "@/types/user";

// L'adresse du backend Ktor
const API_URL = 'http://localhost:8080/api/auth';

export async function registerUser(data: UserRegistration): Promise<AuthResponse> {
    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        // On renvoie la réponse JSON, quel que soit le statut HTTP (201 ou 400)
        return await response.json();
    } catch (error) {
        console.error("Erreur d'inscription:", error);
        return { success: false, message: "Erreur de connexion au serveur" };
    }
}

export async function loginUser(data: UserLogin): Promise<AuthResponse> {
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        return await response.json();
    } catch (error) {
        console.error("Erreur de connexion:", error);
        return { success: false, message: "Erreur de connexion au serveur" };
    }
}