"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

export type CursorVariant = "default" | "highlight";

interface CursorContextType {
  cursorVariant: CursorVariant;
  setCursorVariant: (variant: CursorVariant) => void;
  isHovered: boolean;
  isPointerActive: boolean;
  cursorProps: (variant?: CursorVariant) => {
    onMouseEnter: () => void;
    onMouseLeave: () => void;
  };
}

const CursorContext = createContext<CursorContextType>({
  cursorVariant: "default",
  setCursorVariant: () => {},
  isHovered: false,
  isPointerActive: false,
  cursorProps: () => ({
    onMouseEnter: () => {},
    onMouseLeave: () => {},
  }),
});

export const useCursor = () => useContext(CursorContext);

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cursorVariant, setCursorVariantState] = useState<CursorVariant>("default");
  const [isPointerActive, setIsPointerActive] = useState<boolean>(false);

  useEffect(() => {
    // Only enable custom cursor if fine pointer is supported
    const mediaQuery = window.matchMedia("(pointer: fine)");
    const updatePointerSupport = () => {
      setIsPointerActive(mediaQuery.matches);
    };

    updatePointerSupport();
    mediaQuery.addEventListener("change", updatePointerSupport);

    return () => {
      mediaQuery.removeEventListener("change", updatePointerSupport);
    };
  }, []);

  const setCursorVariant = useCallback((variant: CursorVariant) => {
    setCursorVariantState(variant);
  }, []);

  const isHovered = cursorVariant === "highlight";

  const cursorProps = useCallback(
    (variant: CursorVariant = "highlight") => ({
      onMouseEnter: () => setCursorVariantState(variant),
      onMouseLeave: () => setCursorVariantState("default"),
    }),
    []
  );

  const value = useMemo(
    () => ({
      cursorVariant,
      setCursorVariant,
      isHovered,
      isPointerActive,
      cursorProps,
    }),
    [cursorVariant, setCursorVariant, isHovered, isPointerActive, cursorProps]
  );

  return (
    <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
  );
};
