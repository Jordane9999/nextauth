# 🔐 NextAuth v5 - Projet d'Apprentissage

Projet de démonstration de l'authentification avec **NextAuth v5** (Auth.js) et **Next.js 16** utilisant Google OAuth.

## 📋 Table des matières

- [Fonctionnalités](#fonctionnalités)
- [Technologies utilisées](#technologies-utilisées)
- [Architecture du projet](#architecture-du-projet)
- [Installation](#installation)
- [Configuration Google OAuth](#configuration-google-oauth)
- [Utilisation](#utilisation)
- [Structure des fichiers](#structure-des-fichiers)
- [Concepts clés](#concepts-clés)
- [Troubleshooting](#troubleshooting)

## ✨ Fonctionnalités

- ✅ Authentification Google OAuth 2.0
- ✅ Sessions JWT (sans base de données)
- ✅ Protection automatique des routes via middleware
- ✅ Page de connexion moderne et responsive
- ✅ Affichage de l'état de connexion
- ✅ Boutons Login/Logout avec Server Actions
- ✅ Redirection automatique après connexion
- ✅ TypeScript pour la sécurité des types
- ✅ Tailwind CSS pour le style

## 🛠️ Technologies utilisées

- **Next.js 16** - Framework React
- **NextAuth v5** (beta.30) - Authentification
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styling
- **React 19** - Bibliothèque UI

## 🏗️ Architecture du projet

### NextAuth v5 - Changements par rapport à v4

NextAuth v5 simplifie grandement la configuration :

**v4 (ancienne version)** :
- Nécessitait un fichier complexe dans `/api/auth/[...nextauth]/route.ts`
- Configuration répétitive et verbeuse

**v5 (version actuelle)** :
- Configuration centralisée dans `app/auth.ts`
- Route API simplifiée
- Meilleure intégration avec Next.js App Router
- Support natif des Server Actions

### Flow d'authentification

```
1. Utilisateur clique "Se connecter"
   ↓
2. Redirection vers Google OAuth
   ↓
3. Utilisateur autorise l'application
   ↓
4. Google redirige vers /api/auth/callback/google
   ↓
5. NextAuth vérifie et crée la session JWT
   ↓
6. Utilisateur connecté, redirection vers la page demandée
```

## 📦 Installation

### 1. Cloner et installer les dépendances

```bash
# Installer les dépendances
pnpm install

# ou avec npm
npm install

# ou avec yarn
yarn install
```

### 2. Configurer les variables d'environnement

```bash
# Copier le fichier template
cp .env.example .env.local
```

Ouvrir `.env.local` et remplir les valeurs :

```env
AUTH_SECRET="votre-secret-genere"
AUTH_GOOGLE_ID="votre-client-id.apps.googleusercontent.com"
AUTH_GOOGLE_SECRET="votre-client-secret"
```

### 3. Générer un secret

```bash
# Méthode 1 : Avec OpenSSL
openssl rand -base64 32

# Méthode 2 : Avec le CLI NextAuth
npx auth secret
```

## 🔑 Configuration Google OAuth

### Étape 1 : Créer un projet Google Cloud

1. Allez sur [Google Cloud Console](https://console.cloud.google.com)
2. Cliquez sur "Nouveau projet"
3. Donnez un nom à votre projet
4. Cliquez sur "Créer"

### Étape 2 : Activer l'API Google+

1. Dans le menu, allez dans "APIs & Services" > "Bibliothèque"
2. Recherchez "Google+ API"
3. Cliquez sur "Activer"

### Étape 3 : Créer les identifiants OAuth

1. Allez dans "APIs & Services" > "Identifiants"
2. Cliquez sur "Créer des identifiants" > "ID client OAuth 2.0"
3. Si demandé, configurez l'écran de consentement OAuth
4. Type d'application : **Application Web**
5. Nom : `NextAuth Local` (ou autre)

### Étape 4 : Configurer les URLs autorisées

**Origines JavaScript autorisées** :
```
http://localhost:3000
```

**URI de redirection autorisés** :
```
http://localhost:3000/api/auth/callback/google
```

⚠️ **Important** : En production, remplacez par votre domaine réel :
```
https://votre-domaine.com/api/auth/callback/google
```

### Étape 5 : Récupérer les credentials

1. Copiez le **Client ID**
2. Copiez le **Client Secret**
3. Collez-les dans votre fichier `.env.local`

## 🚀 Utilisation

### Démarrer le serveur de développement

```bash
pnpm dev
# ou
npm run dev
# ou
yarn dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

### Tester l'authentification

1. Cliquez sur "Se connecter avec Google"
2. Sélectionnez votre compte Google
3. Autorisez l'application
4. Vous serez redirigé vers la page d'accueil, connecté

### Routes disponibles

- `/` - Page d'accueil (publique)
- `/login` - Page de connexion (publique)
- `/dashboard` - Dashboard protégé (nécessite connexion)
- `/profile` - Profile protégé (nécessite connexion)

## 📁 Structure des fichiers

```
nextauth/
├── app/
│   ├── api/
│   │   └── auth/
│   │       └── [...nextauth]/
│   │           └── route.ts          # Route API NextAuth v5
│   ├── login/
│   │   └── page.tsx                  # Page de connexion
│   ├── auth.ts                       # ⭐ Configuration NextAuth
│   ├── layout.tsx                    # Layout principal
│   ├── page.tsx                      # Page d'accueil
│   └── globals.css                   # Styles globaux
│
├── middleware.ts                     # ⭐ Protection des routes
├── types/
│   └── next-auth.d.ts               # Types TypeScript pour NextAuth
│
├── .env.local                        # Variables d'environnement (SECRET)
├── .env.example                      # Template des variables
├── .gitignore                        # Fichiers à ignorer
├── package.json                      # Dépendances
└── README.md                         # Cette documentation
```

### Fichiers clés

#### 1. `app/auth.ts` - Configuration NextAuth

```typescript
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google],
  callbacks: { /* ... */ },
  session: { strategy: "jwt" }
});
```

**Ce qu'il fait** :
- Configure Google OAuth
- Définit les callbacks JWT et session
- Exporte les fonctions `signIn`, `signOut`, `auth`

#### 2. `middleware.ts` - Protection des routes

```typescript
export default auth((req) => {
  // Vérifie l'authentification
  // Redirige si nécessaire
});
```

**Ce qu'il fait** :
- Intercepte toutes les requêtes
- Vérifie si l'utilisateur est connecté
- Redirige vers `/login` si route protégée

#### 3. `app/api/auth/[...nextauth]/route.ts` - Route API

```typescript
export const { GET, POST } = handlers;
```

**Ce qu'il fait** :
- Gère toutes les requêtes d'authentification
- Point d'entrée pour les callbacks OAuth

## 💡 Concepts clés

### 1. Server Components vs Client Components

NextAuth v5 fonctionne principalement avec des **Server Components** :

```typescript
// Server Component ✅
export default async function Page() {
  const session = await auth(); // Côté serveur
  return <div>{session?.user?.name}</div>;
}
```

### 2. Server Actions

Pour les actions de connexion/déconnexion :

```typescript
<form action={async () => {
  "use server";
  await signIn("google");
}}>
  <button type="submit">Se connecter</button>
</form>
```

### 3. Sessions JWT

Les sessions sont stockées dans des **tokens JWT** (pas de base de données) :

**Avantages** :
- Pas besoin de base de données
- Performances élevées
- Scalabilité facile

**Inconvénients** :
- Impossible de révoquer une session active
- Taille limitée du token

### 4. Callbacks

Les callbacks permettent de personnaliser le comportement :

```typescript
callbacks: {
  async jwt({ token, user }) {
    // Ajouter des données au JWT
    if (user) token.id = user.id;
    return token;
  },

  async session({ session, token }) {
    // Rendre les données accessibles côté client
    session.user.id = token.id;
    return session;
  }
}
```

## 🔒 Sécurité

### Bonnes pratiques implémentées

✅ **Variables d'environnement** - Credentials jamais dans le code
✅ **HTTPS en production** - Obligatoire pour OAuth
✅ **Secret fort** - 32+ caractères aléatoires
✅ **Validation des redirections** - Évite les attaques de redirection
✅ **CSRF Protection** - Intégré dans NextAuth
✅ **Tokens signés** - JWT avec signature HMAC

### ⚠️ À NE JAMAIS FAIRE

❌ Committer `.env.local` dans Git
❌ Partager vos credentials Google
❌ Utiliser le même secret en dev et prod
❌ Exposer le `AUTH_SECRET` côté client
❌ Désactiver HTTPS en production

## 🐛 Troubleshooting

### Erreur : "Cannot find module 'next-auth'"

```bash
# Réinstaller les dépendances
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Erreur : "Invalid redirect URI"

Vérifiez que l'URI de redirection dans Google Cloud Console correspond exactement :
```
http://localhost:3000/api/auth/callback/google
```

### La session ne persiste pas

Vérifiez que `AUTH_SECRET` est défini dans `.env.local`

### Erreur : "Configuration invalide"

Vérifiez que vos variables d'environnement sont correctes :
```bash
# Afficher les variables (sans révéler les valeurs)
echo $AUTH_SECRET
echo $AUTH_GOOGLE_ID
```

### TypeScript errors

Les erreurs TypeScript temporaires se résoudront après :
```bash
# Redémarrer le serveur TypeScript dans VSCode
# Cmd + Shift + P > "TypeScript: Restart TS Server"
```

## 📚 Ressources supplémentaires

- [NextAuth Documentation](https://authjs.dev)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Google OAuth Guide](https://developers.google.com/identity/protocols/oauth2)
- [JWT.io](https://jwt.io) - Débugger JWT

## 🤝 Contribution

Ce projet est à des fins d'apprentissage. N'hésitez pas à :
- Expérimenter avec le code
- Ajouter d'autres providers (GitHub, Facebook, etc.)
- Implémenter une base de données pour les sessions
- Ajouter des rôles utilisateurs

## 📝 License

MIT - Libre d'utilisation pour l'apprentissage

---

**Créé avec ❤️ pour apprendre NextAuth v5**
