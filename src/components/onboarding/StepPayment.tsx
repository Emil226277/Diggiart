"use client";

import { useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { useOnboardingStore } from "@/lib/onboarding-store";

const inputClass =
  "w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-brand-500";

function InlineAuth() {
  const [mode, setMode] = useState<"register" | "login">("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (mode === "register") {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Qeydiyyat zamanı xəta baş verdi");
        setLoading(false);
        return;
      }
    }

    const result = await signIn("credentials", { email, password, redirect: false });
    setLoading(false);
    if (result?.error) {
      setError("E-poçt və ya şifrə yanlışdır");
    }
  }

  return (
    <div className="mx-auto max-w-sm">
      <p className="mb-6 text-center text-sm text-ink/60">
        Ödənişə davam etmək üçün hesabınıza daxil olun və ya hesab yaradın. Məlumatlarınız
        itmir.
      </p>
      <div className="mb-4 flex rounded-full bg-ink/5 p-1">
        <button
          type="button"
          onClick={() => setMode("register")}
          className={`flex-1 rounded-full py-1.5 text-sm font-medium ${
            mode === "register" ? "bg-white shadow-sm" : "text-ink/50"
          }`}
        >
          Qeydiyyatdan Keç
        </button>
        <button
          type="button"
          onClick={() => setMode("login")}
          className={`flex-1 rounded-full py-1.5 text-sm font-medium ${
            mode === "login" ? "bg-white shadow-sm" : "text-ink/50"
          }`}
        >
          Daxil Ol
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-3">
        {mode === "register" && (
          <input
            placeholder="Ad Soyad"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        )}
        <input
          type="email"
          required
          placeholder="E-poçt"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
        <input
          type="password"
          required
          minLength={8}
          placeholder="Şifrə"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputClass}
        />
        {error && <p className="text-sm text-blush-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-brand-700 px-6 py-3 font-medium text-white transition hover:bg-brand-800 disabled:opacity-60"
        >
          {loading ? "Gözləyin..." : mode === "register" ? "Qeydiyyatdan Keç və Davam Et" : "Daxil Ol və Davam Et"}
        </button>
      </form>
    </div>
  );
}

export function StepPayment({ formattedPrice }: { formattedPrice: string }) {
  const { data: session, status } = useSession();
  const setStep = useOnboardingStore((s) => s.setStep);
  const toPayload = useOnboardingStore((s) => s.toPayload);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handlePay() {
    setLoading(true);
    setError(null);

    try {
      const payload = toPayload();
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Ödəniş başladıla bilmədi");
      }

      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xəta baş verdi");
      setLoading(false);
    }
  }

  return (
    <div>
      <h2 className="mb-8 text-center font-serif text-2xl text-ink">Ödəniş</h2>

      {status === "loading" ? (
        <p className="text-center text-ink/50">Yüklənir...</p>
      ) : !session ? (
        <InlineAuth />
      ) : (
        <div className="text-center">
          <p className="mx-auto mb-8 max-w-md text-ink/60">
            Ödənişiniz tamamlandıqda dəvətnaməniz avtomatik olaraq dərc olunacaq və sizə xüsusi
            link e-poçt vasitəsilə göndəriləcək.
          </p>
          <p className="mb-8 font-serif text-4xl text-brand-700">{formattedPrice}</p>
          {error && <p className="mb-4 text-sm text-blush-600">{error}</p>}
          <button
            type="button"
            onClick={handlePay}
            disabled={loading}
            className="rounded-full bg-brand-500 px-10 py-3.5 font-medium text-white transition hover:bg-brand-600 disabled:opacity-60"
          >
            {loading ? "Yönləndirilir..." : "Stripe ilə Ödə"}
          </button>
        </div>
      )}

      <div className="mt-8">
        <button type="button" onClick={() => setStep(3)} className="text-ink/50 hover:text-ink">
          Geri
        </button>
      </div>
    </div>
  );
}
