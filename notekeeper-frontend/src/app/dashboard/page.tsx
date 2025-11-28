"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { UserResponse } from "@/types/user";
import { Note } from "@/types/note";
import { createNote, getNotes, deleteNote } from "@/services/api";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserResponse | null>(null);
  
  // États pour les notes
  const [notes, setNotes] = useState<Note[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  // 1. Chargement de l'utilisateur
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      router.push("/login");
    } else {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      // Une fois qu'on a l'user, on charge ses notes !
      loadNotes(parsedUser.email); // On utilise l'email comme ID unique ici pour simplifier, ou l'ID si tu l'as stocké
    }
  }, [router]);

  // 2. Fonction pour charger les notes depuis le backend
  const loadNotes = async (userId: string) => {
    const fetchedNotes = await getNotes(userId);
    // On trie pour avoir les plus récentes en premier
    setNotes(fetchedNotes.reverse());
  };

  // 3. Ajouter une note
  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const note: Note = {
      userId: user.email, // L'identifiant du propriétaire
      title: newTitle,
      content: newContent
    };

    const success = await createNote(note);
    if (success) {
      setNewTitle("");
      setNewContent("");
      loadNotes(user.email); // On recharge la liste
    } else {
      alert("Erreur lors de la création de la note");
    }
  };

  // 4. Supprimer une note
  const handleDelete = async (noteId: string) => {
    if (confirm("Voulez-vous vraiment supprimer cette note ?")) {
      const success = await deleteNote(noteId);
      if (success && user) {
        loadNotes(user.email);
      }
    }
  };

  // 5. Déconnexion
  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  if (!user) return <div className="p-10 text-center">Chargement...</div>;

  return (
    <div className="min-h-screen bg-gray-100 pb-10">
      {/* En-tête */}
      <nav className="bg-blue-600 p-4 text-white flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold">NoteKeeper 📝</h1>
        <div className="flex items-center gap-4">
          <span>{user.username}</span>
          <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm transition">
            Déconnexion
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto mt-8 px-4">
        
        {/* Formulaire de création */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-lg font-bold mb-4 text-gray-700">Nouvelle Note</h2>
          <form onSubmit={handleAddNote} className="space-y-4">
            <input
              type="text"
              placeholder="Titre de la note..."
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 text-black"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              required
            />
            <textarea
              placeholder="Contenu de votre note..."
              className="w-full p-2 border border-gray-300 rounded h-24 focus:outline-none focus:border-blue-500 text-black"
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              required
            />
            <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition">
              Ajouter la note
            </button>
          </form>
        </div>

        {/* Liste des notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notes.map((note) => (
            <div key={note._id} className="bg-white p-5 rounded-lg shadow hover:shadow-lg transition relative group">
              <h3 className="font-bold text-lg text-gray-800 mb-2">{note.title}</h3>
              <p className="text-gray-600 whitespace-pre-wrap">{note.content}</p>
              
              <div className="mt-4 text-xs text-gray-400">
                {note.createdAt && new Date(note.createdAt).toLocaleDateString()}
              </div>

              {/* Bouton supprimer (apparaît au survol) */}
              <button 
                onClick={() => note._id && handleDelete(note._id)}
                className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"
                title="Supprimer"
              >
                🗑️
              </button>
            </div>
          ))}

          {notes.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-10">
              Aucune note pour le moment. À vous d'écrire ! ✍️
            </div>
          )}
        </div>

      </div>
    </div>
  );
}