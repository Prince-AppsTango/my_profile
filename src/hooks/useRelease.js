import { useContext } from "react";
import { ReleaseContext } from "../providers/releaseContext";

export function useRelease() {
  const ctx = useContext(ReleaseContext);
  if (!ctx) {
    throw new Error("useRelease must be used within ReleaseProvider");
  }
  return ctx;
}
