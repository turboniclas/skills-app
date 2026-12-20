import { LoginForm } from "@/components/login-form";
import { requestLoginCode, verifyLoginCode } from "@/server/actions/auth.action";

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-4 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Willkommen bei Skills</h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          Jeden Tag ein Skill zum Üben. Melde dich mit deiner E-Mail an, ganz ohne Passwort.
        </p>
      </header>
      <LoginForm requestCode={requestLoginCode} verifyCode={verifyLoginCode} />
    </main>
  );
}
