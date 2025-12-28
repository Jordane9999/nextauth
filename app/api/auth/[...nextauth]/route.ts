/**
 * Route API NextAuth v5
 *
 * Cette route gère toutes les requêtes d'authentification :
 * - /api/auth/signin : Page de connexion
 * - /api/auth/signout : Déconnexion
 * - /api/auth/callback : Callbacks OAuth
 * - /api/auth/session : Récupération de la session
 * - etc.
 *
 * NextAuth v5 simplifie cette configuration en exportant
 * directement les handlers depuis auth.ts
 */
import { handlers } from "@/app/(auth)/auth";

// Export des méthodes GET et POST pour gérer les requêtes NextAuth
export const { GET, POST } = handlers;
