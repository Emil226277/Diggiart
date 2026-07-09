"use client";

import { CalendarPlus } from "lucide-react";
import { buildInvitationIcs, buildGoogleCalendarUrl } from "@/lib/ics";

export function AddToCalendarButton({
  title,
  description,
  location,
  startDate,
}: {
  title: string;
  description?: string;
  location?: string;
  startDate: Date;
}) {
  function handleDownloadIcs() {
    const ics = buildInvitationIcs({ title, description, location, startDate });
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "toy.ics";
    a.click();
    URL.revokeObjectURL(url);
  }

  const googleUrl = buildGoogleCalendarUrl({ title, description, location, startDate });

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <button
        type="button"
        onClick={handleDownloadIcs}
        className="flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium hover:bg-ink/5"
      >
        <CalendarPlus size={16} /> Təqvimə Əlavə Et (.ics)
      </button>
      <a
        href={googleUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium hover:bg-ink/5"
      >
        <CalendarPlus size={16} /> Google Təqvim
      </a>
    </div>
  );
}
