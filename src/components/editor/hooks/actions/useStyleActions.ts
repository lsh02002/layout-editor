import { useCallback } from "react";
import type { CSSProperties } from "react";

import type { SetComponents } from "../../../../types/types";
import { updateComponentRecursive } from "../../utils/componentTree";

type Options = {
  selectedComponentIds: string[];
  setComponents: SetComponents;
};

export const useStyleActions = ({
  selectedComponentIds,
  setComponents,
}: Options) => {
  const primarySelectedId = selectedComponentIds.at(-1) ?? null;

  const handleStyleApply = useCallback(
    (
      target: "style" | "contentStyle",
      key: keyof CSSProperties,
      value: CSSProperties[keyof CSSProperties],
      recordHistory = true,
    ) => {
      if (!primarySelectedId) {
        return;
      }

      if (!recordHistory) {
        return;
      }

      setComponents(
        (items) =>
          updateComponentRecursive(items, primarySelectedId, (component) => ({
            ...component,
            [target]: {
              ...component[target],
              [key]: value,
            },
          })),
        true,
      );
    },
    [primarySelectedId, setComponents],
  );

  const handleCustomCssApply = useCallback(
    (customCss: string) => {
      if (!primarySelectedId) {
        return;
      }

      setComponents(
        (items) =>
          updateComponentRecursive(items, primarySelectedId, (component) => ({
            ...component,
            customCss,
          })),
        true,
      );
    },
    [primarySelectedId, setComponents],
  );

  return {
    handleStyleApply,
    handleCustomCssApply,
  };
};
