/**
 * Marketplace location and distance calculations.
 * Coordinates are supplied by the user-approved browser location and the store record.
 * No distance is fabricated when either coordinate is missing.
 */
let activeMarketplaceLocation = null;

function validCoordinates(value) {
  return value && Number.isFinite(Number(value.latitude)) && Number.isFinite(Number(value.longitude))
    && Math.abs(Number(value.latitude)) <= 90 && Math.abs(Number(value.longitude)) <= 180;
}

export function setMarketplaceLocation(location) {
  if (!validCoordinates(location)) throw new TypeError('Koordinat lokasi tidak valid.');
  activeMarketplaceLocation = {
    latitude: Number(location.latitude),
    longitude: Number(location.longitude),
    source: location.source || 'selected'
  };
  return getMarketplaceLocation();
}

export function getMarketplaceLocation() {
  return activeMarketplaceLocation ? { ...activeMarketplaceLocation } : null;
}

export function requestMarketplaceLocation() {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    return Promise.reject(new Error('Browser tidak mendukung akses lokasi.'));
  }
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      position => {
        try {
          resolve(setMarketplaceLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            source: 'browser'
          }));
        } catch (error) {
          reject(error);
        }
      },
      error => reject(error),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  });
}

export function calculateDistanceKm(from, to) {
  if (!validCoordinates(from) || !validCoordinates(to)) return null;
  const radians = degrees => degrees * Math.PI / 180;
  const earthRadiusKm = 6371.0088;
  const latitudeDelta = radians(Number(to.latitude) - Number(from.latitude));
  const longitudeDelta = radians(Number(to.longitude) - Number(from.longitude));
  const fromLatitude = radians(Number(from.latitude));
  const toLatitude = radians(Number(to.latitude));
  const a = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(fromLatitude) * Math.cos(toLatitude) * Math.sin(longitudeDelta / 2) ** 2;
  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatMarketplaceDistance(distanceKm) {
  if (!Number.isFinite(distanceKm) || distanceKm < 0) return null;
  if (distanceKm < 1) {
    const meters = Math.max(10, Math.round(distanceKm * 1000 / 10) * 10);
    return meters + ' m';
  }
  return new Intl.NumberFormat('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
    .format(Math.round(distanceKm * 10) / 10) + ' km';
}

export function getMarketplaceProductDistanceKm(product) {
  const userLocation = getMarketplaceLocation();
  const storeLocation = product?.storeLocation;
  if (!userLocation || !validCoordinates(storeLocation)) return null;
  return calculateDistanceKm(userLocation, storeLocation);
}

export function getMarketplaceProductDistanceLabel(product) {
  return formatMarketplaceDistance(getMarketplaceProductDistanceKm(product));
}
