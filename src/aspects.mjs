export const MAJOR_ASPECTS = [
  { name: 'Conjunction', angle: 0, orb: 8 },
  { name: 'Sextile', angle: 60, orb: 5 },
  { name: 'Square', angle: 90, orb: 7 },
  { name: 'Trine', angle: 120, orb: 7 },
  { name: 'Opposition', angle: 180, orb: 8 },
];
export function angularSeparation(lonA, lonB) {
  const diff = Math.abs((((lonA - lonB) % 360) + 360) % 360);
  return diff > 180 ? 360 - diff : diff;
}
export function matchSynastryAspect(lonA, lonB) {
  const sep = angularSeparation(lonA, lonB);
  for (const a of MAJOR_ASPECTS) {
    const delta = Math.abs(sep - a.angle);
    if (delta <= a.orb) return { aspect: a.name, exactAngle: a.angle, orbDeg: +delta.toFixed(2) };
  }
  return null;
}
