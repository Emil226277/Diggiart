"use client";

import { Trash2, Copy, ArrowUpToLine, ArrowDownToLine } from "lucide-react";
import { useBuilderStore } from "@/lib/builder-store";
import { BOUND_FIELD_OPTIONS, ELEMENT_TYPE_LABELS, type ThemeElement } from "@/lib/builder-schema";
import { TextFields } from "./TextFields";
import { MediaFields } from "./MediaFields";
import { IconFields } from "./IconFields";
import { ShapeFields } from "./ShapeFields";
import { ButtonFields } from "./ButtonFields";

const inputClass =
  "w-full rounded-md border border-ink/15 px-2.5 py-1.5 text-sm outline-none focus:border-brand-500";

export function ElementEditor({ sectionId, element }: { sectionId: string; element: ThemeElement }) {
  const updateElement = useBuilderStore((s) => s.updateElement);
  const removeElement = useBuilderStore((s) => s.removeElement);
  const duplicateElement = useBuilderStore((s) => s.duplicateElement);
  const bringToFront = useBuilderStore((s) => s.bringToFront);
  const sendToBack = useBuilderStore((s) => s.sendToBack);

  function update(patch: Parameters<typeof updateElement>[2]) {
    updateElement(sectionId, element.id, patch);
  }

  const showsStaticContent = (element.type === "text" || element.type === "button") && !element.boundTo;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">{ELEMENT_TYPE_LABELS[element.type]}</h3>
        <div className="flex gap-1">
          <button
            type="button"
            title="Kopyala"
            onClick={() => duplicateElement(sectionId, element.id)}
            className="rounded-md p-1.5 hover:bg-ink/5"
          >
            <Copy size={14} />
          </button>
          <button
            type="button"
            title="Sil"
            onClick={() => removeElement(sectionId, element.id)}
            className="rounded-md p-1.5 text-brand-600 hover:bg-brand-50"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {showsStaticContent && (
        <div>
          <label className="mb-1 block text-xs text-ink/50">
            {element.type === "button" ? "Düymə Etiketi" : "Sabit Mətn"}
          </label>
          <textarea
            value={element.content}
            onChange={(e) => update({ content: e.target.value })}
            rows={element.type === "button" ? 1 : 3}
            className={inputClass}
          />
        </div>
      )}

      <div>
        <h4 className="mb-2 text-xs font-medium uppercase tracking-wide text-ink/40">Mövqe & Ölçü</h4>
        <div className="grid grid-cols-2 gap-2">
          <NumberField label="X" value={element.position.x} onChange={(x) => update({ position: { x } })} />
          <NumberField label="Y" value={element.position.y} onChange={(y) => update({ position: { y } })} />
          <NumberField
            label="En"
            value={element.position.width}
            onChange={(width) => update({ position: { width } })}
          />
          <NumberField
            label="Hündürlük"
            value={element.position.height}
            onChange={(height) => update({ position: { height } })}
          />
          <NumberField
            label="Fırlatma"
            value={element.position.rotate}
            onChange={(rotate) => update({ position: { rotate } })}
          />
        </div>
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            onClick={() => bringToFront(sectionId, element.id)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-ink/15 py-1.5 text-xs hover:bg-ink/5"
          >
            <ArrowUpToLine size={13} /> Önə Çıxar
          </button>
          <button
            type="button"
            onClick={() => sendToBack(sectionId, element.id)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-ink/15 py-1.5 text-xs hover:bg-ink/5"
          >
            <ArrowDownToLine size={13} /> Arxaya Göndər
          </button>
        </div>
        <label className="mt-2 flex items-center gap-2 text-xs text-ink/60">
          <input
            type="checkbox"
            checked={element.hideOnMobile}
            onChange={(e) => update({ hideOnMobile: e.target.checked })}
          />
          Mobildə gizlət
        </label>
      </div>

      <div>
        <h4 className="mb-2 text-xs font-medium uppercase tracking-wide text-ink/40">Məlumat Bağlama</h4>
        <select
          className={inputClass}
          value={element.boundTo ?? ""}
          onChange={(e) => update({ boundTo: e.target.value || null })}
        >
          {BOUND_FIELD_OPTIONS.map((opt) => (
            <option key={opt.label} value={opt.value ?? ""}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h4 className="mb-2 text-xs font-medium uppercase tracking-wide text-ink/40">Müştəri İcazələri</h4>
        <label className="mb-1.5 flex items-center gap-2 text-xs text-ink/60">
          <input
            type="checkbox"
            checked={element.customerPermissions.canEditColor ?? false}
            onChange={(e) => update({ customerPermissions: { canEditColor: e.target.checked } })}
          />
          Rəngi dəyişdirə bilsin
        </label>
        <label className="flex items-center gap-2 text-xs text-ink/60">
          <input
            type="checkbox"
            checked={element.customerPermissions.canEditFont ?? false}
            onChange={(e) => update({ customerPermissions: { canEditFont: e.target.checked } })}
          />
          Şrifti dəyişdirə bilsin
        </label>
      </div>

      <div>
        <h4 className="mb-2 text-xs font-medium uppercase tracking-wide text-ink/40">Stil</h4>
        {element.type === "text" && (
          <TextFields style={element.style} onChange={(style) => update({ style })} />
        )}
        {(element.type === "image" || element.type === "video") && (
          <MediaFields
            kind={element.type}
            boundTo={element.boundTo}
            src={element.src}
            style={element.style}
            onSrcChange={(src) => update({ src })}
            onStyleChange={(style) => update({ style })}
          />
        )}
        {element.type === "icon" && (
          <IconFields style={element.style} onChange={(style) => update({ style })} />
        )}
        {element.type === "shape" && (
          <ShapeFields style={element.style} onChange={(style) => update({ style })} />
        )}
        {element.type === "button" && (
          <ButtonFields
            href={element.href}
            style={element.style}
            onHrefChange={(href) => update({ href })}
            onStyleChange={(style) => update({ style })}
          />
        )}
        {element.type === "spacer" && (
          <p className="text-xs text-ink/40">Boşluq elementinin əlavə stil ayarı yoxdur.</p>
        )}
      </div>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs text-ink/50">{label}</label>
      <input
        type="number"
        value={Math.round(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        className={inputClass}
      />
    </div>
  );
}
