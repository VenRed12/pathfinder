// Reveals a list of items over roughly `targetFrames` animation frames,
// batching more items per frame when the list is long so a 2,000-cell
// grid and a 200-cell grid both finish their sweep in about the same
// amount of time.
export function revealOverFrames(items, targetFrames, onBatch, onDone, cancelledRef) {
  if (items.length === 0) {
    onDone();
    return;
  }
  const batchSize = Math.max(1, Math.ceil(items.length / targetFrames));
  let index = 0;

  function step() {
    if (cancelledRef.current) return;
    const next = Math.min(index + batchSize, items.length);
    onBatch(items.slice(index, next));
    index = next;
    if (index >= items.length) {
      onDone();
      return;
    }
    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

export const SPEED_PRESETS = [
  { id: 'slow', label: 'Slow', visitFrames: 420, pathFrames: 60 },
  { id: 'medium', label: 'Medium', visitFrames: 160, pathFrames: 30 },
  { id: 'fast', label: 'Fast', visitFrames: 55, pathFrames: 12 },
  { id: 'instant', label: 'Instant', visitFrames: 4, pathFrames: 2 },
];
