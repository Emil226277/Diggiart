"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("E-poçt və ya şifrə yanlışdır");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
      <h1 className="mb-8 text-center font-serif text-3xl text-ink">Daxil ol</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm text-ink/70">E-poçt</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-brand-500"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-ink/70">Şifrə</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-brand-500"
          />
        </div>
        {error && <p className="text-sm text-brand-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-brand-500 px-6 py-3 font-medium text-white transition hover:bg-brand-600 disabled:opacity-60"
        >
          {loading ? "Daxil olunur..." : "Daxil ol"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-ink/60">
        Hesabın yoxdur?{" "}
        <Link href="/register" className="text-brand-600 underline">
          Qeydiyyatdan keç
        </Link>
      </p>
    </main>
  );
}
