# Skills-App

Jeden Tag einen Skill üben, nicht nur darüber lesen. Eine PWA mit Next.js und Supabase.

Was schon geht: Login per E-Mail (Code oder Link, ohne Passwort), ein Skill des Tages für alle, Häkchen „Heute geübt“ mit Rückgängig. Die MVP-Liste steht in [docs/mvp.md](docs/mvp.md), die Regeln für Coding-Agenten in [CLAUDE.md](CLAUDE.md).

## Einmalig einrichten

Du brauchst [Node.js 22+](https://nodejs.org), pnpm (`npm install -g pnpm`) und einen kostenlosen [Supabase](https://supabase.com)-Account.

1. **Repo klonen und Pakete installieren**
   ```bash
   git clone https://github.com/turboniclas/skills-app.git
   cd skills-app
   pnpm install
   ```
2. **Supabase-Projekt anlegen** auf supabase.com (Region z. B. Frankfurt).
3. **Datenbank aufsetzen**: Tabellen, Sicherheitsregeln und die ersten 7 Skills einspielen.
   ```bash
   pnpm exec supabase login
   pnpm exec supabase link --project-ref <deine-project-ref>
   pnpm exec supabase db push
   ```
   Die Project-Ref steht in der Supabase-URL: `https://<project-ref>.supabase.co`.
4. **Umgebungsvariablen**: `.env.example` nach `.env.local` kopieren und URL und Publishable Key eintragen (Supabase: Project Settings → API Keys).
5. **Login-Mail anpassen**, damit sie den 6-stelligen Code enthält: Supabase → Authentication → Emails → Templates → „Magic Link“. Inhalt aus [supabase/templates/magic_link.html](supabase/templates/magic_link.html) hineinkopieren.
6. **Redirect-URLs** erlauben: Supabase → Authentication → URL Configuration. Site URL auf deine Vercel-Adresse setzen und unter Redirect URLs `http://localhost:3000/auth/callback` sowie `https://<deine-domain>/auth/callback` eintragen.

## Lokal starten

```bash
pnpm dev
```
Dann http://localhost:3000 öffnen. In VS Code: Ordner öffnen, Terminal (Strg+ö) und denselben Befehl.

Mit Docker geht es auch komplett lokal ohne Cloud-Projekt: `pnpm db:start`, die angezeigte URL und den Publishable Key in `.env.local` eintragen. Login-Mails landen dann in Mailpit unter http://127.0.0.1:54324.

## Prüfen

```bash
pnpm check   # Lint (inkl. Architekturgrenzen), Typecheck und Tests
```

## Veröffentlichen (Vercel)

Auf [vercel.com](https://vercel.com) „Add New Project“ → dieses GitHub-Repo wählen → die beiden Umgebungsvariablen aus `.env.local` eintragen → Deploy. Danach die Vercel-Adresse in Supabase als Site URL und Redirect URL eintragen (Schritt 6). Auf dem Handy die Seite öffnen und „Zum Home-Bildschirm“ wählen, dann läuft sie wie eine App.
