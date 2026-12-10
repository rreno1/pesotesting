type Point = { lat: number; lon: number };

export function mayBeInPhilippines({lat, lon}: Point): boolean {
  // A coarse query envelope, not a boundary or a territorial claim.
  return lat >= 4 && lat <= 22 && lon >= 116 && lon <= 128;
}

export function isPhilippineAddress(address: Record<string, unknown>): boolean {
  return (typeof address.countrycode === 'string' && address.countrycode.trim().toUpperCase() === 'PH') ||
    (typeof address.country === 'string' && address.country.trim().toLowerCase() === 'philippines');
}

export function localityField(point: Point, address: Record<string, unknown>,
  boundary: {brgy_name?: string} | null): [string, string] {
  const name = boundary?.brgy_name?.trim();
  if (name) return ['Barangay', name];
  const explicitOtherCountry = typeof address.countrycode === 'string' &&
    /^[a-z]{2}$/i.test(address.countrycode.trim()) && !isPhilippineAddress(address);
  if (isPhilippineAddress(address) || (mayBeInPhilippines(point) && !explicitOtherCountry))
    return ['Barangay', 'Barangay not verified'];
  for (const value of [address.district, address.locality])
    if (typeof value === 'string' && value.trim()) return ['Nearby locality', value.trim()];
  return ['Nearby locality', 'Not available'];
}
