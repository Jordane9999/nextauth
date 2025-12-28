/**
 * Extension des types NextAuth
 *
 * Ce fichier étend les types par défaut de NextAuth pour ajouter
 * des propriétés personnalisées à l'utilisateur et à la session.
 */

import { DefaultSession } from "next-auth";

declare module "next-auth" {
  /**
   * Extension de l'interface Session
   * Ajoute des propriétés personnalisées accessibles côté client
   */
  interface Session {
    user: {
      id: string;
      provider?: string;
    } & DefaultSession["user"];
  }

  /**
   * Extension de l'interface User
   * Définit la structure de l'utilisateur après authentification
   */
  interface User {
    id: string;
    email: string;
    name?: string | null;
    image?: string | null;
  }
}

declare module "next-auth/jwt" {
  /**
   * Extension de l'interface JWT
   * Ajoute des propriétés personnalisées au token JWT
   */
  interface JWT {
    id: string;
    provider?: string;
  }
}
