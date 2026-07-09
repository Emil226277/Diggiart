"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const POLL_INTERVAL_MS = 1500;
const MAX_ATTEMPTS = 20;

function OnboardingSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [attempts, setAttempts] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!sessionId) {
      setFailed(true);
      return;
    }

    if (attempts >= MAX_ATTEMPTS) {
      setFailed(true);
      return;
    }

    let cancelled = false;

    const timeout = setTimeout(async () => {
      try {
        const res = await fetch(`/api/checkout/status?session_id=${encodeURIComponent(sessionId)}`);
        const data = await res.json();

        if (cancelled) return;

        if (data.ready && data.slug) {
          router.push(`/invite/${data.slug}?payment=success`);
          return;
        }
      } catch {
        // səssizcə yenidən cəhd et
      }

      if (!cancelled) setAttempts((a) => a + 1);
    }, POLL_INTERVAL_MS);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [attempts, sessionId, router]);

  if (failed) {
    return (
      <>
        <h1 className="mb-3 font-serif text-2xl text-ink">Dəvətnaməniz hazırlanır</h1>
        <p className="mb-6 max-w-md text-ink/60">
          Ödənişiniz alındı, dəvətnamənizin dərc olunması bir az vaxt alır. Bir neçə dəqiqədən
          sonra dashboard&apos;unuzdan yoxlaya bilərsiniz.
        </p>
        <a href="/dashboard" className="rounded-full bg-brand-500 px-6 py-3 text-white hover:bg-brand-600">
          Dashboard&apos;a Get
        </a>
      </>
    );
  }

  return (
    <>
      <div className="mb-6 h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-500" />
      <h1 className="mb-2 font-serif text-2xl text-ink">Ödənişiniz təsdiqləndi</h1>
      <p className="text-ink/60">Dəvətnaməniz hazırlanır, tezliklə yönləndiriləcəksiniz...</p>
    </>
  );
}

export default function OnboardingSuccessPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Suspense
        fallback={<div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-500" />}
      >
        <OnboardingSuccessContent />
      </Suspense>
    </main>
  );
}
