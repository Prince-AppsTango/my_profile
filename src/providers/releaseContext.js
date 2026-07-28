import { createContext } from "react";

/** Stable callbacks — identity never changes after mount. */
export const ReleaseActionsContext = createContext(null);

/** Boot / rail / palette session flags. */
export const ReleaseSessionContext = createContext(null);

/** Active chapter + unlock set — changes on chapter boundary only. */
export const ReleaseChapterContext = createContext(null);

/** @deprecated Prefer useReleaseActions / useReleaseChapter / useReleaseSession */
export const ReleaseContext = createContext(null);
