"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { UserResponse } from "@/types/user";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserResponse | null>(null);

  // Vérification de sécurité au chargement de la page
  useEffect(() => {
    // 1. On regarde dans le navigateur
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      // 2. Si rien trouvé, oust ! Retour au login
      router.push("/login");
    } else {
      // 3. Sinon, on charge les infos dans l'état
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  // Fonction de déconnexion
  const handleLogout = () => {
    localStorage.removeItem("user"); // On efface la preuve de connexion
    router.push("/"); // Retour à l'accueil
  };

  // Pendant qu'on vérifie, on n'affiche rien (ou un chargement)
  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">Chargement...</div>;
  }

  // Formatage de la date (le timestamp est un nombre long)
  const dateInscription = new Date(user.createdAt).toLocaleDateString("fr-FR", {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        
        {/* En-tête coloré */}
        <div className="bg-blue-600 p-6 text-white">
          <h1 className="text-3xl font-bold">Bienvenue, {user.username} ! 👋</h1>
          <p className="opacity-90 mt-2">Espace Personnel NoteKeeper</p>
        </div>

        {/* Corps de la page */}
        <div className="p-8 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-500 uppercase font-bold">📧 Email</p>
              <p className="text-lg text-gray-800">{user.email}</p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-500 uppercase font-bold">📅 Membre depuis</p>
              <p className="text-lg text-gray-800">{dateInscription}</p>
            </div>
          </div>

          {/* Message V2 */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                📝
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  Les notes arrivent bientôt ! Cette fonctionnalité sera disponible dans la version V2.
                </p>
              </div>
            </div>
          </div>

          {/* Bouton Déconnexion */}
          <button
            onClick={handleLogout}
            className="w-full mt-8 bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded transition duration-200"
          >
            Se déconnecter
          </button>
        </div>
      </div>
    </div>
  );
}