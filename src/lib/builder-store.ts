import { createContext, useContext } from "react";
import { createStore, useStore } from "zustand";
import { produce } from "immer";
import {
  createElement,
  createSectionFromType,
  createSectionId,
  createElementId,
  emptyThemeSchema,
  type BuilderThemeSchema,
  type CustomerPermissions,
  type ElementPosition,
  type ElementStyle,
  type ElementType,
  type Section,
  type SectionType,
  type ThemeElement,
} from "./builder-schema";
import type { DeviceView } from "./canvas";

const MAX_HISTORY = 50;

type ElementPatch = Partial<Omit<ThemeElement, "position" | "style" | "customerPermissions">> & {
  position?: Partial<ElementPosition>;
  style?: Partial<ElementStyle>;
  customerPermissions?: Partial<CustomerPermissions>;
};

export interface BuilderState {
  themeId: string;
  themeName: string;
  schema: BuilderThemeSchema;
  selectedSectionId: string | null;
  selectedElementId: string | null;
  device: DeviceView;
  past: BuilderThemeSchema[];
  future: BuilderThemeSchema[];
  dirty: boolean;
  saving: boolean;
  publishing: boolean;
  lastSavedAt: number | null;

  initialize: (themeId: string, name: string, schema: BuilderThemeSchema) => void;
  setThemeName: (name: string) => void;
  setDevice: (device: DeviceView) => void;

  selectSection: (sectionId: string | null) => void;
  selectElement: (sectionId: string, elementId: string) => void;
  clearSelection: () => void;

  addSection: (type: SectionType) => void;
  reorderSections: (orderedIds: string[]) => void;
  toggleSectionVisibility: (sectionId: string) => void;
  duplicateSection: (sectionId: string) => void;
  removeSection: (sectionId: string) => void;
  updateSection: (sectionId: string, patch: Partial<Pick<Section, "background" | "height" | "variant">>) => void;

  addElement: (sectionId: string, type: ElementType, position?: Partial<ElementPosition>) => string;
  updateElement: (sectionId: string, elementId: string, patch: ElementPatch) => void;
  removeElement: (sectionId: string, elementId: string) => void;
  duplicateElement: (sectionId: string, elementId: string) => void;
  bringToFront: (sectionId: string, elementId: string) => void;
  sendToBack: (sectionId: string, elementId: string) => void;
  moveSelectedElement: (dx: number, dy: number) => void;
  removeSelectedElement: () => void;

  undo: () => void;
  redo: () => void;

  markSaving: (saving: boolean) => void;
  markSaved: () => void;
  markPublishing: (publishing: boolean) => void;
}

export type BuilderStoreApi = ReturnType<typeof createBuilderStore>;

export function createBuilderStore() {
  return createStore<BuilderState>()((set, get) => {
    function commit(mutator: (draft: BuilderThemeSchema) => void) {
      const current = get().schema;
      const next = produce(current, mutator);
      set((s) => ({
        schema: next,
        past: [...s.past, current].slice(-MAX_HISTORY),
        future: [],
        dirty: true,
      }));
      return next;
    }

    return {
      themeId: "",
      themeName: "",
      schema: emptyThemeSchema(),
      selectedSectionId: null,
      selectedElementId: null,
      device: "desktop",
      past: [],
      future: [],
      dirty: false,
      saving: false,
      publishing: false,
      lastSavedAt: null,

      initialize: (themeId, name, schema) =>
        set({
          themeId,
          themeName: name,
          schema,
          selectedSectionId: schema.sections[0]?.id ?? null,
          selectedElementId: null,
          past: [],
          future: [],
          dirty: false,
          saving: false,
          lastSavedAt: Date.now(),
        }),

      setThemeName: (name) => set({ themeName: name, dirty: true }),

      setDevice: (device) => set({ device }),

      selectSection: (sectionId) => set({ selectedSectionId: sectionId, selectedElementId: null }),
      selectElement: (sectionId, elementId) =>
        set({ selectedSectionId: sectionId, selectedElementId: elementId }),
      clearSelection: () => set({ selectedElementId: null }),

      addSection: (type) => {
        let newId = "";
        commit((schema) => {
          const section = createSectionFromType(type, schema.sections.length);
          newId = section.id;
          schema.sections.push(section);
        });
        set({ selectedSectionId: newId, selectedElementId: null });
      },

      reorderSections: (orderedIds) =>
        commit((schema) => {
          const byId = new Map(schema.sections.map((s) => [s.id, s]));
          const reordered = orderedIds
            .map((id) => byId.get(id))
            .filter((s): s is Section => Boolean(s));
          reordered.forEach((s, index) => {
            s.order = index;
          });
          schema.sections = reordered;
        }),

      toggleSectionVisibility: (sectionId) =>
        commit((schema) => {
          const section = schema.sections.find((s) => s.id === sectionId);
          if (section) section.hidden = !section.hidden;
        }),

      duplicateSection: (sectionId) => {
        let newId = "";
        commit((schema) => {
          const idx = schema.sections.findIndex((s) => s.id === sectionId);
          if (idx === -1) return;
          const original = schema.sections[idx];
          const clone: Section = {
            ...original,
            id: createSectionId(),
            elements: original.elements.map((el) => ({ ...el, id: createElementId() })),
          };
          newId = clone.id;
          schema.sections.splice(idx + 1, 0, clone);
          schema.sections.forEach((s, i) => {
            s.order = i;
          });
        });
        set({ selectedSectionId: newId, selectedElementId: null });
      },

      removeSection: (sectionId) => {
        commit((schema) => {
          schema.sections = schema.sections
            .filter((s) => s.id !== sectionId)
            .map((s, i) => ({ ...s, order: i }));
        });
        set((s) =>
          s.selectedSectionId === sectionId
            ? { selectedSectionId: null, selectedElementId: null }
            : {},
        );
      },

      updateSection: (sectionId, patch) =>
        commit((schema) => {
          const section = schema.sections.find((s) => s.id === sectionId);
          if (section) Object.assign(section, patch);
        }),

      addElement: (sectionId, type, position) => {
        const element = createElement(type, { position });
        commit((schema) => {
          const section = schema.sections.find((s) => s.id === sectionId);
          if (!section) return;
          element.position.zIndex = section.elements.length + 1;
          section.elements.push(element);
        });
        set({ selectedSectionId: sectionId, selectedElementId: element.id });
        return element.id;
      },

      updateElement: (sectionId, elementId, patch) =>
        commit((schema) => {
          const section = schema.sections.find((s) => s.id === sectionId);
          const element = section?.elements.find((e) => e.id === elementId);
          if (!element) return;

          const { position, style, customerPermissions, ...rest } = patch;
          if (position) Object.assign(element.position, position);
          if (style) Object.assign(element.style, style);
          if (customerPermissions) Object.assign(element.customerPermissions, customerPermissions);
          Object.assign(element, rest);
        }),

      removeElement: (sectionId, elementId) => {
        commit((schema) => {
          const section = schema.sections.find((s) => s.id === sectionId);
          if (!section) return;
          section.elements = section.elements.filter((e) => e.id !== elementId);
        });
        set((s) => (s.selectedElementId === elementId ? { selectedElementId: null } : {}));
      },

      duplicateElement: (sectionId, elementId) => {
        let newId = "";
        commit((schema) => {
          const section = schema.sections.find((s) => s.id === sectionId);
          const idx = section?.elements.findIndex((e) => e.id === elementId) ?? -1;
          if (!section || idx === -1) return;
          const original = section.elements[idx];
          const clone: ThemeElement = {
            ...original,
            id: createElementId(),
            position: { ...original.position, x: original.position.x + 16, y: original.position.y + 16 },
          };
          newId = clone.id;
          section.elements.splice(idx + 1, 0, clone);
        });
        if (newId) set({ selectedSectionId: sectionId, selectedElementId: newId });
      },

      bringToFront: (sectionId, elementId) =>
        commit((schema) => {
          const section = schema.sections.find((s) => s.id === sectionId);
          if (!section) return;
          const maxZ = Math.max(0, ...section.elements.map((e) => e.position.zIndex));
          const element = section.elements.find((e) => e.id === elementId);
          if (element) element.position.zIndex = maxZ + 1;
        }),

      sendToBack: (sectionId, elementId) =>
        commit((schema) => {
          const section = schema.sections.find((s) => s.id === sectionId);
          if (!section) return;
          const minZ = Math.min(0, ...section.elements.map((e) => e.position.zIndex));
          const element = section.elements.find((e) => e.id === elementId);
          if (element) element.position.zIndex = minZ - 1;
        }),

      moveSelectedElement: (dx, dy) => {
        const { selectedSectionId, selectedElementId } = get();
        if (!selectedSectionId || !selectedElementId) return;
        commit((schema) => {
          const section = schema.sections.find((s) => s.id === selectedSectionId);
          const element = section?.elements.find((e) => e.id === selectedElementId);
          if (element) {
            element.position.x += dx;
            element.position.y += dy;
          }
        });
      },

      removeSelectedElement: () => {
        const { selectedSectionId, selectedElementId } = get();
        if (!selectedSectionId || !selectedElementId) return;
        get().removeElement(selectedSectionId, selectedElementId);
      },

      undo: () =>
        set((s) => {
          if (s.past.length === 0) return s;
          const previous = s.past[s.past.length - 1];
          return {
            schema: previous,
            past: s.past.slice(0, -1),
            future: [s.schema, ...s.future].slice(0, MAX_HISTORY),
            dirty: true,
          };
        }),

      redo: () =>
        set((s) => {
          if (s.future.length === 0) return s;
          const [nextSchema, ...restFuture] = s.future;
          return {
            schema: nextSchema,
            past: [...s.past, s.schema].slice(-MAX_HISTORY),
            future: restFuture,
            dirty: true,
          };
        }),

      markSaving: (saving) => set({ saving }),
      markSaved: () => set({ dirty: false, saving: false, lastSavedAt: Date.now() }),
      markPublishing: (publishing) => set({ publishing }),
    };
  });
}

const BuilderStoreContext = createContext<BuilderStoreApi | null>(null);
export const BuilderStoreProvider = BuilderStoreContext.Provider;

export function useBuilderStore<T>(selector: (state: BuilderState) => T): T {
  const store = useContext(BuilderStoreContext);
  if (!store) {
    throw new Error("useBuilderStore, BuilderStoreProvider içinde kullanılmalı");
  }
  return useStore(store, selector);
}
