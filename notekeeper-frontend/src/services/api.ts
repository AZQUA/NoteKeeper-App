import { AuthResponse, UserLogin, UserRegistration } from "@/types/user";
import { Note } from "@/types/note";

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

export async function createNote(note: Note): Promise<boolean> {
    try {
        const response = await fetch(`http://localhost:8080/api/notes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(note),
        });
        return response.ok;
    } catch (error) {
        console.error("Erreur création note:", error);
        return false;
    }
}

export async function getNotes(userId: string): Promise<Note[]> {
    try {
        const response = await fetch(`http://localhost:8080/api/notes/${userId}`);
        if (response.ok) {
            return await response.json();
        }
        return [];
    } catch (error) {
        console.error("Erreur récupération notes:", error);
        return [];
    }
}

export async function deleteNote(noteId: string): Promise<boolean> {
    try {
        const response = await fetch(`http://localhost:8080/api/notes/${noteId}`, {
            method: 'DELETE',
        });
        return response.ok;
    } catch (error) {
        console.error("Erreur suppression note:", error);
        return false;
    }
}