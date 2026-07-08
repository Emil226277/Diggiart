"use client";

import { useBuilderStore } from "@/lib/builder-store";
import { SectionEditor } from "./SectionEditor";
import { ElementEditor } from "./ElementEditor";

export function RightPanel() {
  const sections = useBuilderStore((s) => s.schema.sections);
  const selectedSectionId = useBuilderStore((s) => s.selectedSectionId);
  const selectedElementId = useBuilderStore((s) => s.selectedElementId);

  const section = sections.find((s) => s.id === selectedSectionId);

  if (!section) {
    return (
      <div className="w-80 flex-shrink-0 border-l border-ink/10 bg-white p-4 text-sm text-ink/40">
        Bir bölüm seçin.
      </div>
    );
  }

  const element = section.elements.find((e) => e.id === selectedElementId);

  return (
    <div className="w-80 flex-shrink-0 overflow-y-auto border-l border-ink/10 bg-white p-4">
      {element ? (
        <ElementEditor sectionId={section.id} element={element} />
      ) : (
        <SectionEditor section={section} />
      )}
    </div>
  );
}
