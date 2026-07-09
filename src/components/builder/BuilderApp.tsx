"use client";

import { useEffect, useState } from "react";
import { createBuilderStore, BuilderStoreProvider } from "@/lib/builder-store";
import type { BuilderThemeSchema } from "@/lib/builder-schema";
import { BuilderLayout } from "./BuilderLayout";

export function BuilderApp({
  themeId,
  themeName,
  themeStatus,
  initialSchema,
}: {
  themeId: string;
  themeName: string;
  themeStatus: string;
  initialSchema: BuilderThemeSchema;
}) {
  const [store] = useState(() => createBuilderStore());

  useEffect(() => {
    store.getState().initialize(themeId, themeName, initialSchema);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <BuilderStoreProvider value={store}>
      <BuilderLayout themeStatus={themeStatus} />
    </BuilderStoreProvider>
  );
}
