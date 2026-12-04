import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDistanceKm, formatMarketplaceDistance, getMarketplaceProductDistanceKm, getMarketplaceProductDistanceLabel, setMarketplaceLocation } from '../../src/services/location/marketplace-location-service.js';

test('Marketplace distance service calculates and formats real coordinate distances', () => {
  const km = calculateDistanceKm({ latitude: 0, longitude: 0 }, { latitude: 0, longitude: 0.01 });
  assert.ok(km > 1.1 && km < 1.2);
  assert.equal(formatMarketplaceDistance(0.35), '350 m');
  assert.equal(formatMarketplaceDistance(1.26), '1,3 km');
});

test('Marketplace distance remains unavailable until both user and store coordinates exist', () => {
  assert.equal(getMarketplaceProductDistanceKm({ storeLocation: { latitude: -8.65, longitude: 115.21 } }), null);
  assert.equal(getMarketplaceProductDistanceLabel({}), null);
  setMarketplaceLocation({ latitude: -8.65, longitude: 115.21 });
  assert.equal(getMarketplaceProductDistanceKm({}), null);
  assert.equal(getMarketplaceProductDistanceKm({ storeLocation: { latitude: -8.65, longitude: 115.21 } }), 0);
});

test('Marketplace rejects invalid coordinates instead of producing a misleading distance', () => {
  assert.equal(calculateDistanceKm({ latitude: 100, longitude: 0 }, { latitude: 0, longitude: 0 }), null);
  assert.throws(() => setMarketplaceLocation({ latitude: 95, longitude: 181 }), TypeError);
});
