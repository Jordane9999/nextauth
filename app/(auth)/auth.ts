import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

/**
 * Configuration NextAuth v5
 *
 * Ce fichier configure l'authentification avec :
 * - Google OAuth Provider
 * - Sessions JWT (sans base de données)
 * - Callbacks personnalisés pour enrichir les sessions
 *
 * Variables d'environnement requises :
 * - AUTH_SECRET : Clé secrète pour signer les tokens JWT
 * - AUTH_GOOGLE_ID : Client ID de Google OAuth
 * - AUTH_GOOGLE_SECRET : Client Secret de Google OAuth
 */
export const { handlers, signIn, signOut, auth } = NextAuth({
  // Configuration des providers d'authentification
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
      // Autorise les comptes Google personnels et professionnels
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code"
        }
      }
    }),
  ],

  // Pages personnalisées pour l'authentification
  pages: {
    signIn: '/login',  // Page de connexion personnalisée
    error: '/login',   // Redirige les erreurs vers la page de login
  },

  // Callbacks pour personnaliser le comportement
  callbacks: {
    /**
     * Callback JWT - Exécuté lors de la création/mise à jour du token
     * Permet d'ajouter des données supplémentaires au token JWT
     */
    async jwt({ token, user, account }) {
      // Lors de la première connexion, ajouter les infos de l'utilisateur
      if (user) {
        token.id = user.id;
        token.email = user.email;
      }

      // Ajouter le provider (google, credentials, etc.)
      if (account) {
        token.provider = account.provider;
      }

      return token;
    },

    /**
     * Callback Session - Exécuté à chaque fois qu'une session est vérifiée
     * Permet d'ajouter des données du token à la session accessible côté client
     */
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.provider = token.provider as string;
      }
      return session;
    },

    /**
     * Callback autorisé - Contrôle qui peut se connecter
     * Retourne true pour autoriser, false pour refuser
     */
    async authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;

      // Liste des routes protégées (nécessitent une connexion)
      const protectedRoutes = ['/dashboard', '/profile', '/settings'];
      const isProtectedRoute = protectedRoutes.some(route =>
        nextUrl.pathname.startsWith(route)
      );

      // Si la route est protégée et l'utilisateur n'est pas connecté
      if (isProtectedRoute && !isLoggedIn) {
        return false; // Redirigera vers la page de login
      }

      return true;
    },
  },

  // Configuration de la session
  session: {
    strategy: "jwt", // Utilise JWT au lieu de sessions en base de données
    maxAge: 30 * 24 * 60 * 60, // 30 jours
  },

  // Events pour logger les actions importantes
  events: {
    async signIn({ user, account, profile }) {
      console.log(`✅ Connexion réussie: ${user.email} via ${account?.provider}`);
    },
    async signOut(message) {
      const token = "token" in message ? message.token : null;
      console.log(`👋 Déconnexion: ${token?.email || "utilisateur"}`);
    },
  },

  // Active le mode debug en développement
  debug: process.env.NODE_ENV === 'development',
});