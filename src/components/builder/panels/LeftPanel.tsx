"use client";

import { useState } from "react";
import { SectionsTab } from "./SectionsTab";
import { ElementsPalette } from "./ElementsPalette";

type Tab = "sections" | "elements";

export function LeftPanel() {
  const [tab, setTab] = useState<Tab>("sections");

  return (
    <div className="flex w-72 flex-shrink-0 flex-col border-r border-ink/10 bg-white">
      <div className="flex border-b border-ink/10">
        <button
          type="button"
          onClick={() => setTab("sections")}
          className={`flex-1 py-3 text-sm font-medium ${
            tab === "sections" ? "border-b-2 border-brand-500 text-ink" : "text-ink/40"
          }`}
        >
          Bölmələr
        </button>
        <button
          type="button"
          onClick={() => setTab("elements")}
          className={`flex-1 py-3 text-sm font-medium ${
            tab === "elements" ? "border-b-2 border-brand-500 text-ink" : "text-ink/40"
          }`}
        >
          Elementlər
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        {tab === "sections" ? <SectionsTab /> : <ElementsPalette />}
      </div>
    </div>
  );
}
