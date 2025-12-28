import { GalleryVerticalEnd } from "lucide-react";

import { LoginForm } from "@/components/auth/login-form";

import { auth, signIn } from "@/app/(auth)/auth";
import { redirect } from "next/navigation";

/**
 * Page de connexion
 *
 * Permet aux utilisateurs de se connecter avec leur compte Google.
 * Si l'utilisateur est déjà connecté, il est redirigé vers la page d'accueil.
 *
 * Fonctionnalités :
 * - Authentification Google OAuth
 * - Redirection automatique si déjà connecté
 * - Support du paramètre callbackUrl pour rediriger après connexion
 */
export default async function LoginPage({
  searchParams,
}: {
  searchParams: { callbackUrl?: string };
}) {
  // Vérifier si l'utilisateur est déjà connecté
  const session = await auth();

  // Si connecté, rediriger vers la page d'accueil
  if (session?.user) {
    redirect("/");
  }

  // Récupérer l'URL de callback pour rediriger après connexion
  const callbackUrl = searchParams.callbackUrl || "/";

  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <a href="#" className="flex items-center gap-2 self-center font-medium">
          <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <GalleryVerticalEnd className="size-4" />
          </div>
          Acme Inc.
        </a>
        <LoginForm
          handleGoogleSignUp={async () => {
            "use server";
            await signIn("google", { redirectTo: callbackUrl });
          }}
        />
      </div>
    </div>
  );
}
