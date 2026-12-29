import assert from 'node:assert/strict';
import test from 'node:test';
import {
  validPosition,
  validMultiPolygon,
} from '../src/components/editors/geo.js';

const triangle = [
  [1, 1],
  [0, 0],
  [1, 0],
  [1, 1],
];

test('positions include zero and both limits in longitude, latitude order', () => {
  assert.ok(validPosition(0, 0));
  assert.ok(validPosition(-180, 90));
  assert.ok(validPosition(180, -90));
  assert.ok(validPosition(-176.55, -43.9));
});

test('unwrapped map coordinates and invalid manual input are rejected', () => {
  for (const value of [undefined, null, '', '0', NaN, Infinity, -Infinity]) {
    assert.ok(!validPosition(value, 0));
    assert.ok(!validPosition(0, value));
  }
  for (const sign of [-1, 1]) {
    assert.ok(!validPosition(sign * 182, 0));
    assert.ok(!validPosition(0, sign * 90.01));
  }
});

test('coordinates in every polygon and interior ring must be valid', () => {
  const outer = [
    [0, 0],
    [10, 0],
    [10, 10],
    [0, 10],
    [0, 0],
  ];
  const hole = [
    [2, 2],
    [2, 3],
    [3, 2],
    [2, 2],
  ];
  assert.ok(validMultiPolygon([[triangle]]));
  assert.ok(validMultiPolygon([[triangle], [outer, hole]]));
  for (const point of [
    [181, 0],
    [0, -91],
    [null, 1],
    [1, '2'],
    [Infinity, 0],
    [1],
  ]) {
    const invalid = [hole[0], point, ...hole.slice(2)];
    assert.ok(!validMultiPolygon([[triangle], [outer, invalid]]));
  }
});

test('empty, malformed, incomplete and open rings cannot be saved', () => {
  for (const area of [
    null,
    {},
    [],
    [[]],
    [[[]]],
    [triangle],
    [[triangle.slice(1)]],
    [[[...triangle, [2, 2]]]],
  ]) {
    assert.ok(!validMultiPolygon(area));
  }
});
