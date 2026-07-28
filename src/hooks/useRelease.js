import { useContext } from "react";
import {
  ReleaseActionsContext,
  ReleaseSessionContext,
  ReleaseChapterContext,
  ReleaseContext,
} from "../providers/releaseContext";

/** Full legacy bag — prefer sliced hooks to avoid unnecessary re-renders. */
export function useRelease() {
  const ctx = useContext(ReleaseContext);
  if (!ctx) {
    throw new Error("useRelease must be used within ReleaseProvider");
  }
  return ctx;
}

export function useReleaseActions() {
  const ctx = useContext(ReleaseActionsContext);
  if (!ctx) {
    throw new Error("useReleaseActions must be used within ReleaseProvider");
  }
  return ctx;
}

export function useReleaseSession() {
  const ctx = useContext(ReleaseSessionContext);
  if (!ctx) {
    throw new Error("useReleaseSession must be used within ReleaseProvider");
  }
  return ctx;
}

export function useReleaseChapter() {
  const ctx = useContext(ReleaseChapterContext);
  if (!ctx) {
    throw new Error("useReleaseChapter must be used within ReleaseProvider");
  }
  return ctx;
}
