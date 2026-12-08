/**
 * Helper murni untuk menghitung sudut rotasi target spin-wheel-disc.svg
 * di mana setiap segmen berukuran 60° dan segmen index 0 berada di atas (0°).
 */
export function computeWheelTargetRotation(
  currentAngle: number,
  selectedIndex: number,
  segmentCount = 6,
  extraSpins = 6
): number {
  const safeCount = Math.max(1, segmentCount);
  const segAngle = 360 / safeCount;
  const targetModulo = ((360 - selectedIndex * segAngle) % 360 + 360) % 360;
  const currentAngleModulo = ((currentAngle % 360) + 360) % 360;
  const delta = (targetModulo - currentAngleModulo + 360) % 360;
  return currentAngle + extraSpins * 360 + delta;
}
