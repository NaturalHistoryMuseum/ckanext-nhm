export function validPosition(longitude, latitude) {
  return (
    typeof longitude === 'number' &&
    longitude >= -180 &&
    longitude <= 180 &&
    typeof latitude === 'number' &&
    latitude >= -90 &&
    latitude <= 90
  );
}

function validRing(ring) {
  if (!Array.isArray(ring) || ring.length < 4) {
    return false;
  }

  const first = ring[0];
  const last = ring[ring.length - 1];
  return (
    ring.every(
      (point) =>
        Array.isArray(point) &&
        validPosition(point[0], point[1]) &&
        point.every(Number.isFinite),
    ) &&
    first.length === last.length &&
    first.every((value, index) => value === last[index])
  );
}

export function validMultiPolygon(polygons) {
  return (
    Array.isArray(polygons) &&
    polygons.length > 0 &&
    polygons.every(
      (polygon) =>
        Array.isArray(polygon) &&
        polygon.length > 0 &&
        polygon.every(validRing),
    )
  );
}
