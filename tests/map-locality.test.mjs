import {test} from 'node:test';
import assert from 'node:assert/strict';
import {localityField, isPhilippineAddress, regionFields} from '../src/features/maps/locationDetails.ts';

// Coarse public town-centre fixture, not evidence of barangay boundaries.
const hilongos = {lat: 10.37, lon: 124.75};
test('nearby address never becomes an official barangay', () => {
  for (const district of ['Atabay', 'Bingog', 'Marangog', 'Santa Margarita']) {
    assert.deepEqual(localityField(hilongos, {countrycode:'PH',district}, null), ['Barangay','Barangay not verified']);
  }
  assert.deepEqual(localityField(hilongos, {locality:'Atabay'}, null), ['Barangay','Barangay not verified']);
  assert.deepEqual(localityField(hilongos, {}, null), ['Barangay','Barangay not verified']);
});
test('the unique indicative boundary takes precedence over a nearby label', () => {
  for (const brgy_name of ['Central Barangay','Western Barangay']) {
    assert.deepEqual(localityField(hilongos, {countrycode:'ph',district:'Atabay'}, {brgy_name}), ['Barangay',brgy_name]);
  }
});
test('international reverse-geocoded locality is explicitly nearby', () => {
  assert.deepEqual(localityField({lat:21,lon:121},{countrycode:'TW',district:'  Local district  '},null),['Nearby locality','Local district']);
  assert.deepEqual(localityField({lat:51,lon:0},{locality:'  Neighbourhood '},null),['Nearby locality','Neighbourhood']);
  assert.deepEqual(localityField({lat:51,lon:0},{},null),['Nearby locality','Not available']);
  assert.equal(isPhilippineAddress({country:' Philippines '}),true);
});

test('a Philippine reverse-geocoder state is not asserted as an official region', () => {
  assert.deepEqual(regionFields(hilongos, {countrycode:'PH',state:'Leyte'}, null),
    [['Region / State','Region not verified'], ['Nearby administrative area','Leyte']]);
  assert.deepEqual(regionFields(hilongos, {countrycode:'PH',state:'Leyte'}, {reg_name:'Eastern Visayas'}),
    [['Region / State','Eastern Visayas']]);
  assert.deepEqual(regionFields({lat:10.67,lon:122.95}, {countrycode:'PH',state:'Negros Island Region'}, null),
    [['Region / State','Region not verified'], ['Nearby administrative area','Negros Island Region']]);
  assert.deepEqual(regionFields({lat:35.45,lon:139.63}, {countrycode:'JP',state:'神奈川県'}, null),
    [['Region / State','神奈川県']]);
});
