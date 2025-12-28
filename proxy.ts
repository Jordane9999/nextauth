/**
 * Proxy NextAuth v5 pour Next.js 16+
 *
 * Next.js 16 a remplacé "middleware.ts" par "proxy.ts"
 *
 * Ce proxy protège automatiquement les routes de votre application.
 * Il s'exécute AVANT chaque requête et vérifie l'authentification.
 *
 * Fonctionnement :
 * 1. Intercepte toutes les requêtes correspondant au matcher
 * 2. Vérifie si l'utilisateur est authentifié via NextAuth
 * 3. Redirige vers /login si non authentifié et accès à une route protégée
 * 4. Permet l'accès si authentifié ou route publique
 */
import { auth } from "@/app/(auth)/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;

  // Routes qui nécessitent une authentification
  const protectedRoutes = ["/dashboard", "/profile", "/settings"];

  // Vérifier si la route actuelle est protégée
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // Si l'utilisateur tente d'accéder à une route protégée sans être connecté
  if (isProtectedRoute && !isLoggedIn) {
    // Créer l'URL de redirection avec un paramètre callbackUrl
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Si l'utilisateur est connecté et tente d'accéder à /login
  // Le rediriger vers la page d'accueil
  if (isLoggedIn && pathname === "/login") {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // Permettre l'accès dans tous les autres cas
  return NextResponse.next();
});

/**
 * Configuration du matcher
 *
 * Définit les routes sur lesquelles le proxy s'exécute.
 * Exclut :
 * - Les fichiers statiques (_next/static)
 * - Les images (_next/image)
 * - Les favicons et fichiers publics
 */
export const config = {
  matcher: [
    /*
     * Match toutes les routes sauf :
     * - Routes API (sauf /api/auth)
     * - Fichiers statiques (_next/static)
     * - Images (_next/image)
     * - Fichiers publics (favicon.ico, etc.)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};