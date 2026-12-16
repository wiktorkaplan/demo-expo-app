type HomeTabPressListener = () => void;

const listeners = new Set<HomeTabPressListener>();

export function subscribeHomeTabPress(
  listener: HomeTabPressListener,
): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function emitHomeTabPress(): void {
  for (const listener of listeners) {
    listener();
  }
}
