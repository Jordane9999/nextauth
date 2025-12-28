import { auth, signOut } from "@/app/(auth)/auth";
import { redirect } from "next/navigation";

/**
 * Page d'accueil
 *
 * Affiche :
 * - Un message de bienvenue personnalisé si connecté
 * - Les informations de l'utilisateur (nom, email, photo)
 * - Un bouton de déconnexion si connecté
 * - Redirige vers /login si non connecté
 */
export default async function Home() {
  // Récupérer la session de l'utilisateur côté serveur
  const session = await auth();

  // Rediriger vers la page de login si non connecté
  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        {/* En-tête */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            NextAuth v5 Demo
          </h1>
          <p className="text-gray-600">
            Authentification avec Google OAuth
          </p>
        </div>

        {/* Section utilisateur connecté */}
        <div className="space-y-6">
          {/* Avatar et informations */}
          <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg border-2 border-green-200">
            {session.user.image && (
              <img
                src={session.user.image}
                alt={session.user.name || "User"}
                className="w-16 h-16 rounded-full border-2 border-green-300"
              />
            )}
            <div className="flex-1">
              <p className="text-sm text-green-600 font-semibold">
                ✅ Connecté
              </p>
              <p className="text-lg font-bold text-gray-900">
                {session.user.name}
              </p>
              <p className="text-sm text-gray-600">{session.user.email}</p>
            </div>
          </div>

          {/* Informations de session */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <h3 className="font-semibold text-gray-700 mb-2">
              Informations de session
            </h3>
            <div className="text-sm space-y-1">
              <p className="text-gray-600">
                <span className="font-medium">Provider:</span>{" "}
                <span className="text-gray-900">
                  {session.user.provider || "Google"}
                </span>
              </p>
              <p className="text-gray-600">
                <span className="font-medium">User ID:</span>{" "}
                <span className="text-gray-900 font-mono text-xs">
                  {session.user.id}
                </span>
              </p>
            </div>
          </div>

          {/* Bouton de déconnexion */}
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
            className="w-full"
          >
            <button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              🚪 Se déconnecter
            </button>
          </form>

          {/* Lien vers page protégée (exemple) */}
          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-3">
              Essayer les routes protégées :
            </p>
            <div className="space-y-2">
              <a
                href="/dashboard"
                className="block text-center bg-indigo-100 hover:bg-indigo-200 text-indigo-700 font-medium py-2 px-4 rounded-lg transition-colors"
              >
                📊 Dashboard (protégé)
              </a>
              <a
                href="/profile"
                className="block text-center bg-indigo-100 hover:bg-indigo-200 text-indigo-700 font-medium py-2 px-4 rounded-lg transition-colors"
              >
                👤 Profile (protégé)
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
