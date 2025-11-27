"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation'; // Pour changer de page
import { registerUser } from '@/services/api';

export default function RegisterForm() {
  const router = useRouter();

  // 1. On stocke les données du formulaire
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 2. Fonction qui met à jour les données quand on tape
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 3. Fonction appelée quand on clique sur "S'inscrire"
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Empêche la page de se recharger
    setError('');
    setSuccess('');

    // Validations simples
    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas !");
      return;
    }
    if (formData.password.length < 6) {
      setError("Le mot de passe doit faire au moins 6 caractères.");
      return;
    }

    // Appel au Backend
    const response = await registerUser({
      email: formData.email,
      username: formData.username,
      password: formData.password
    });

    if (response.success) {
      setSuccess("Compte créé avec succès ! Redirection...");
      // On attend 2 secondes avant d'aller à la connexion
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } else {
      setError(response.message || "Une erreur est survenue.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-md bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Créer un compte</h2>

      {/* Messages d'erreur ou de succès */}
      {error && <div className="p-3 bg-red-100 text-red-700 rounded">{error}</div>}
      {success && <div className="p-3 bg-green-100 text-green-700 rounded">{success}</div>}

      <div>
        <label className="block text-sm font-medium text-gray-700">Nom d'utilisateur</label>
        <input
          type="text"
          name="username"
          required
          className="mt-1 block w-full p-2 border border-gray-300 rounded-md text-black"
          value={formData.username}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          name="email"
          required
          className="mt-1 block w-full p-2 border border-gray-300 rounded-md text-black"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Mot de passe</label>
        <input
          type="password"
          name="password"
          required
          className="mt-1 block w-full p-2 border border-gray-300 rounded-md text-black"
          value={formData.password}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Confirmer le mot de passe</label>
        <input
          type="password"
          name="confirmPassword"
          required
          className="mt-1 block w-full p-2 border border-gray-300 rounded-md text-black"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200"
      >
        S'inscrire
      </button>
    </form>
  );
}