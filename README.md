# Portfolio Professionnel — Mardochée BASSA

Portfolio Full Stack (Web & Mobile) orienté clients freelance et recruteurs, conçu avec **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Drizzle ORM**, **Neon PostgreSQL**, **Vercel Blob** et **Resend**.

---

## Démarrage en local

1. **Installer les dépendances** :
   ```bash
   npm install
   ```

2. **Créer `.env.local`** à partir de `.env.example` :
   ```bash
   cp .env.example .env.local
   ```
   - Sans `DATABASE_URL` configuré, l'application démarre automatiquement avec un stockage local (`data/local-store.json`) et les uploads dans `public/uploads/`.
   - Identifiants administrateur par défaut en local (définis dans `.env.local` ou fallback) :
     - E-mail : `bassamardoche@gmail.com`
     - Mot de passe initial : `ChangeMe2026!` *(à modifier immédiatement dans `/admin` → Sécurité & État)*.

3. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```
   - Site public : `http://localhost:3000`
   - Espace d'administration : `http://localhost:3000/admin`

---

## Déploiement en production (0 $/mois)

### 1. Base de données PostgreSQL sur **Neon**
1. Créez un projet gratuit sur [neon.tech](https://neon.tech) (1 Go stockage, 100 CU-h/mois, réveil automatique sans suspension 7 jours).
2. Copiez la chaîne de connexion `DATABASE_URL` dans `.env.local` et dans Vercel.
3. Créez les tables et injectez les données initiales :
   ```bash
   npm run db:push
   npm run db:seed
   ```

### 2. Stockage des captures & CV sur **Vercel Blob**
1. Dans votre projet Vercel → onglet **Storage** → créez un store **Blob** (plan Hobby gratuit : 1 Go stockage, 10 Go transfert/mois).
2. Connectez-le au projet : Vercel injecte automatiquement `BLOB_READ_WRITE_TOKEN`.

### 3. Envoi d'e-mails via **Resend**
1. Créez un compte gratuit sur [resend.com](https://resend.com) (3 000 e-mails/mois).
2. Générez une clé `RESEND_API_KEY` et ajoutez-la dans Vercel.
3. Tous les messages envoyés depuis `/contact` sont **également sauvegardés dans PostgreSQL** et consultables dans `/admin` → **Messages**.

### 4. Variables d'environnement à définir sur **Vercel**
- `DATABASE_URL` — URL PostgreSQL Neon
- `AUTH_SECRET` — chaîne aléatoire longue (`openssl rand -hex 32`)
- `ADMIN_EMAIL` — `bassamardoche@gmail.com`
- `ADMIN_INITIAL_PASSWORD` — votre mot de passe initial robuste
- `BLOB_READ_WRITE_TOKEN` — injecté automatiquement par Vercel Blob
- `RESEND_API_KEY` — clé API Resend
- `RESEND_FROM_EMAIL` — expéditeur vérifié Resend
- `CONTACT_TO_EMAIL` — `bassamardoche@gmail.com`
- `NEXT_PUBLIC_SITE_URL` — URL publique finale (ex. `https://mardocheebassa.vercel.app`)

---

## Guide de maintenance (via `/admin`)

Connectez-vous sur `/admin/login` pour gérer tout le contenu sans toucher au code :
- **Projets** : ajouter les liens en ligne (ex. Styfer Groupe, Parapharmacie), dépôts GitHub, captures d'écran, ou passer un projet de *En développement* à *Terminé* / *En production*.
- **Profil & CV** : importer directement votre fichier CV PDF original, changer la photo, modifier vos textes, votre disponibilité ou ajouter des liens externes.
- **Compétences** : ajouter une techno ou basculer son niveau (*Maîtrisée* / *Utilisée*) en un clic.
- **Expériences, Formations & Certifications** : ajouter de nouvelles attestations et importer leurs justificatifs PDF/images.
- **Messages** : consulter les demandes clients reçues via `/contact`.
- **Sécurité & État** : changer votre mot de passe admin et vérifier l'état de Neon, Vercel Blob et Resend.
