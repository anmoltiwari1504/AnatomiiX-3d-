/**
 * Pure kinematic helper functions for the Biomechanics Lab schematic.
 * Kept separate from React/UI components.
 */

export function degToRad(degrees) {
  return (degrees * Math.PI) / 180;
}

export function interpolateRomAngle(minAngleDeg, maxAngleDeg, progress) {
  const clamped = Math.max(0, Math.min(1, progress));
  return minAngleDeg + (maxAngleDeg - minAngleDeg) * clamped;
}

/**
 * Computes distal segment endpoint and muscle insertion world coordinates
 * for a simplified planar hinge/ball-socket schematic centered at [0, 0, 0].
 */
export function computeJointKinematics({
  angleDeg,
  axisVector = [0, 0, 1],
  segmentLength = 0.85,
  originPoint = [-0.2, 0.35, 0],
  insertionOffset = [0, -0.4, 0],
}) {
  const rad = degToRad(angleDeg);
  const [ax, ay, az] = axisVector;

  let distalEnd;
  let insertionPoint;

  if (Math.abs(az) >= Math.abs(ax) && Math.abs(az) >= Math.abs(ay)) {
    // Coronal-plane rotation around Z axis (e.g., shoulder abduction)
    const sinA = Math.sin(rad);
    const cosA = Math.cos(rad);
    distalEnd = [segmentLength * sinA, -segmentLength * cosA, 0];

    const [ix, iy, iz] = insertionOffset;
    insertionPoint = [
      ix * cosA - iy * sinA,
      ix * sinA + iy * cosA,
      iz,
    ];
  } else {
    // Sagittal-plane rotation around X axis (e.g., elbow/knee/hip flexion)
    const sinA = Math.sin(rad);
    const cosA = Math.cos(rad);
    distalEnd = [0, -segmentLength * cosA, segmentLength * sinA];

    const [ix, iy, iz] = insertionOffset;
    insertionPoint = [
      ix,
      iy * cosA - iz * sinA,
      iy * sinA + iz * cosA,
    ];
  }

  const dx = insertionPoint[0] - originPoint[0];
  const dy = insertionPoint[1] - originPoint[1];
  const dz = insertionPoint[2] - originPoint[2];
  const muscleLineLength = Math.sqrt(dx * dx + dy * dy + dz * dz);

  return {
    distalEnd,
    insertionPoint,
    muscleLineLength: Number(muscleLineLength.toFixed(3)),
  };
}
