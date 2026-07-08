// Basit, kütüphanesiz snap-hizalama: sürüklenen elementin kenar/orta
// noktalarını diğer elementlerinkiyle karşılaştırır, SNAP_THRESHOLD px
// içindeyse en yakın kenara "yapıştırır" ve gösterilecek kılavuz
// çizgilerini döner.

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface EdgeGuide {
  orientation: "vertical" | "horizontal";
  position: number;
}

export const SNAP_THRESHOLD = 5;

export function computeSnap(
  moving: Box,
  others: Box[],
): { dx: number; dy: number; guides: EdgeGuide[] } {
  const movingEdgesX = [moving.x, moving.x + moving.width / 2, moving.x + moving.width];
  const movingEdgesY = [moving.y, moving.y + moving.height / 2, moving.y + moving.height];

  let bestDx = 0;
  let bestDxDist = SNAP_THRESHOLD + 1;
  let bestDy = 0;
  let bestDyDist = SNAP_THRESHOLD + 1;

  for (const other of others) {
    const otherEdgesX = [other.x, other.x + other.width / 2, other.x + other.width];
    const otherEdgesY = [other.y, other.y + other.height / 2, other.y + other.height];

    for (const mx of movingEdgesX) {
      for (const ox of otherEdgesX) {
        const dist = Math.abs(mx - ox);
        if (dist <= SNAP_THRESHOLD && dist < bestDxDist) {
          bestDxDist = dist;
          bestDx = ox - mx;
        }
      }
    }

    for (const my of movingEdgesY) {
      for (const oy of otherEdgesY) {
        const dist = Math.abs(my - oy);
        if (dist <= SNAP_THRESHOLD && dist < bestDyDist) {
          bestDyDist = dist;
          bestDy = oy - my;
        }
      }
    }
  }

  const snappedDx = bestDxDist <= SNAP_THRESHOLD ? bestDx : 0;
  const snappedDy = bestDyDist <= SNAP_THRESHOLD ? bestDy : 0;

  const snappedEdgesX = movingEdgesX.map((x) => x + snappedDx);
  const snappedEdgesY = movingEdgesY.map((y) => y + snappedDy);

  const guides: EdgeGuide[] = [];

  if (snappedDx !== 0) {
    for (const other of others) {
      const otherEdgesX = [other.x, other.x + other.width / 2, other.x + other.width];
      for (const ox of otherEdgesX) {
        if (snappedEdgesX.some((sx) => Math.abs(sx - ox) < 0.5)) {
          guides.push({ orientation: "vertical", position: ox });
        }
      }
    }
  }

  if (snappedDy !== 0) {
    for (const other of others) {
      const otherEdgesY = [other.y, other.y + other.height / 2, other.y + other.height];
      for (const oy of otherEdgesY) {
        if (snappedEdgesY.some((sy) => Math.abs(sy - oy) < 0.5)) {
          guides.push({ orientation: "horizontal", position: oy });
        }
      }
    }
  }

  return { dx: snappedDx, dy: snappedDy, guides };
}
