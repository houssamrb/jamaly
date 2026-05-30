# Jamaly — Guide de démarrage complet
## "Réserve le rendu, pas seulement le salon"

---

## ÉTAPE 0 — Installe les outils (1 fois, si pas encore fait)

### Node.js
→ Va sur https://nodejs.org et télécharge la version "LTS" (ex: 20.x)
→ Vérifie l'installation : ouvre le Terminal et tape :
```
node --version
```
Tu dois voir quelque chose comme `v20.11.0`

### Git
→ Va sur https://git-scm.com/downloads
→ Vérifie : `git --version`

### VS Code
→ https://code.visualstudio.com/download
Extensions recommandées à installer dans VS Code :
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- JavaScript (ES6) code snippets

---

## ÉTAPE 1 — Crée le projet Next.js (5 minutes)

Dans le Terminal, navigue où tu veux mettre le projet (ex: Bureau) :
```bash
cd ~/Desktop
```

Lance la création du projet :
```bash
npx create-next-app@latest jamaly --javascript --tailwind --eslint --app --src-dir=no --import-alias="@/*"
```

Quand on te pose des questions → Appuie sur Entrée pour tout accepter.

Entre dans le dossier :
```bash
cd jamaly
```

---

## ÉTAPE 2 — Installe les dépendances Jamaly

```bash
npm install @supabase/supabase-js
npm install @supabase/auth-helpers-nextjs
```

---

## ÉTAPE 3 — Remplace les fichiers par ceux du starter kit

Copie ces fichiers depuis le starter kit dans ton projet jamaly/ :

```
tailwind.config.js    → remplace celui existant
app/layout.js         → remplace celui existant
app/page.js           → remplace celui existant
app/globals.css       → remplace celui existant
components/FeedCard.jsx    → créer le dossier components/ si absent
components/FilterBar.jsx   → idem
lib/supabase.js            → créer le dossier lib/
supabase/schema.sql        → créer le dossier supabase/
```

---

## ÉTAPE 4 — Configure Supabase

### Crée un compte gratuit
→ https://supabase.com → "Start your project"

### Crée un nouveau projet
- Nom : jamaly-mvp
- Mot de passe : note-le bien
- Région : Europe West (Frankfurt) — le plus proche du Maroc

### Lance le schema SQL
→ Dans Supabase : clique sur "SQL Editor"
→ Copie-colle le contenu de `supabase/schema.sql`
→ Clique "Run"

### Récupère les clés API
→ Dans Supabase : Settings > API
→ Copie :
  - Project URL
  - Project API keys > anon (public)

### Crée le fichier .env.local
À la racine du projet jamaly/, crée un fichier `.env.local` :
```
NEXT_PUBLIC_SUPABASE_URL=https://XXXX.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
```

⚠️  NE PAS commiter ce fichier sur GitHub ! Il est déjà dans .gitignore.

---

## ÉTAPE 5 — Lance l'app en local

```bash
npm run dev
```

Ouvre dans ton navigateur : http://localhost:3000

Tu dois voir le feed Jamaly avec les données mock ! 🎉

---

## ÉTAPE 6 — Passe aux vraies données Supabase

Dans `app/page.js`, change :
```javascript
const USE_MOCK = true
```
en :
```javascript
const USE_MOCK = false
```

Puis ajoute des professionnelles et des rendus via Supabase > Table Editor.

---

## ÉTAPE 7 — Push sur GitHub

```bash
git init
git add .
git commit -m "feat: Jamaly MVP initial"
```

Crée un repo sur github.com/new, puis :
```bash
git remote add origin https://github.com/TON-USERNAME/jamaly.git
git branch -M main
git push -u origin main
```

---

## Structure du projet

```
jamaly/
├── app/
│   ├── layout.js          ← Layout global + fonts
│   ├── page.js            ← Feed principal (Accueil)
│   ├── globals.css        ← Styles Jamaly
│   ├── pro/
│   │   └── [id]/
│   │       └── page.js    ← Profil pro (à créer)
│   └── reservation/
│       └── [id]/
│           └── page.js    ← Formulaire réservation (à créer)
├── components/
│   ├── FeedCard.jsx       ← Carte rendu dans le feed
│   └── FilterBar.jsx      ← Filtres catégorie + ville
├── lib/
│   └── supabase.js        ← Client + helpers Supabase
├── supabase/
│   └── schema.sql         ← Schéma base de données
├── .env.local             ← Clés Supabase (NE PAS commiter)
├── tailwind.config.js     ← Config couleurs Jamaly
└── package.json
```

---

## Prochains écrans à créer (semaine 1-2)

1. `/app/pro/[id]/page.js`           → Profil pro avec galerie + services
2. `/app/reservation/[id]/page.js`   → Formulaire de réservation
3. `/app/pro/[id]/confirmation/page.js` → Page confirmation + WhatsApp

---

## Palette couleurs Jamaly

| Nom     | Hex     | Usage                    |
|---------|---------|--------------------------|
| cream   | #FAF7F4 | Fond principal           |
| primary | #8B3A52 | Boutons CTA, actif       |
| accent  | #C4706B | Hover, tags              |
| dark    | #1A1412 | Texte principal          |
| muted   | #8B7355 | Texte secondaire         |
| border  | #E8E0D8 | Séparateurs, contours    |
| soft    | #F5EDE8 | Fonds secondaires        |

---

## Commandes utiles

```bash
npm run dev      # Lance en mode développement
npm run build    # Build de production
npm run lint     # Vérifie le code
```

---

## Questions ? Problèmes ?
→ Demande à Claude en copiant le message d'erreur exact de la console.
→ Pour chaque problème : colle l'erreur + le fichier concerné.
