import LoginForm from "@/components/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <LoginForm />
      <p className="mt-4 text-gray-600">
        Pas encore de compte ?{" "}
        <Link href="/register" className="text-blue-600 hover:underline">
          S'inscrire
        </Link>
      </p>
    </div>
  );
}