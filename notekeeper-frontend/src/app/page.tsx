import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-5xl font-bold mb-4">NoteKeeper 📝</h1>
      <p className="text-xl mb-8">Gérez vos notes en toute sécurité.</p>
      
      <div className="space-x-4">
        <Link 
          href="/register" 
          className="bg-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition"
        >
          S'inscrire
        </Link>
        <Link 
          href="/login" 
          className="bg-green-600 px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition"
        >
          Se connecter
        </Link>
      </div>
    </div>
  );
}
