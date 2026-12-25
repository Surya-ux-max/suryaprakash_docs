import { createContext, useContext } from "react";

/**
 * Provides a ref to the snap-scrolling <main> container so child chapters
 * can drive continuous scroll-linked transitions via motion's useScroll.
 */
export const StoryScrollContext = createContext(null);

export function useStoryScrollContainer() {
  return useContext(StoryScrollContext);
}
