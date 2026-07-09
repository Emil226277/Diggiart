"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, useSortable, rectSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { X, GripVertical } from "lucide-react";
import { useOnboardingStore } from "@/lib/onboarding-store";
import { uploadOnboardingAssetToR2 } from "@/lib/upload-client";

function SortablePhoto({ storageKey, url }: { storageKey: string; url: string }) {
  const removePhoto = useOnboardingStore((s) => s.removePhoto);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: storageKey,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="group relative aspect-square overflow-hidden rounded-lg">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt="" className="h-full w-full object-cover" />
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="absolute left-1 top-1 rounded-full bg-black/60 p-1 text-white opacity-0 group-hover:opacity-100"
      >
        <GripVertical size={14} />
      </button>
      <button
        type="button"
        onClick={() => removePhoto(storageKey)}
        className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white opacity-0 group-hover:opacity-100"
      >
        <X size={14} />
      </button>
    </div>
  );
}

export function PhotoUploader() {
  const draftToken = useOnboardingStore((s) => s.draftToken);
  const photos = useOnboardingStore((s) => s.photos);
  const addPhoto = useOnboardingStore((s) => s.addPhoto);
  const reorderPhotos = useOnboardingStore((s) => s.reorderPhotos);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);

    try {
      for (const file of Array.from(files)) {
        const { storageKey, publicUrl } = await uploadOnboardingAssetToR2(file, draftToken);
        addPhoto({ storageKey, url: publicUrl });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Yükləmə zamanı xəta baş verdi, yenidən cəhd edin.");
    } finally {
      setUploading(false);
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = photos.findIndex((p) => p.storageKey === active.id);
    const newIndex = photos.findIndex((p) => p.storageKey === over.id);
    reorderPhotos(arrayMove(photos, oldIndex, newIndex).map((p) => p.storageKey));
  }

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => handleFiles(e.target.files)}
        disabled={uploading}
      />
      {uploading && <p className="mt-2 text-sm text-ink/50">Yüklənir...</p>}
      {error && <p className="mt-2 text-sm text-blush-600">{error}</p>}

      {photos.length > 0 && (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={photos.map((p) => p.storageKey)} strategy={rectSortingStrategy}>
            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {photos.map((photo) => (
                <SortablePhoto key={photo.storageKey} storageKey={photo.storageKey} url={photo.url} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}
