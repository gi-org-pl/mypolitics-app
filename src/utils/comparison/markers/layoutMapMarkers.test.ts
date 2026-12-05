import { describe, expect, it } from "vitest";

import type { PixelPoint } from "@/types/comparison";

import { layoutMapMarkers } from "./layoutMapMarkers";

const bounds = { left: 0, top: 0, right: 300, bottom: 300 };
const options = { minDistance: 30, bounds };

// The shortest distance between two of the points.
const getClosest = (points: PixelPoint[]) =>
  Math.min(
    ...points.flatMap((first, index) =>
      points
        .slice(index + 1)
        .map((second) => Math.hypot(second.x - first.x, second.y - first.y)),
    ),
  );

const cluster: PixelPoint[] = [
  { x: 150, y: 150 },
  { x: 155, y: 152 },
  { x: 148, y: 147 },
  { x: 152, y: 158 },
  { x: 145, y: 153 },
  { x: 150, y: 150 },
];

describe("layoutMapMarkers()", () => {
  describe("given points far enough apart", () => {
    it("draws them on their points", () => {
      const points = [
        { x: 100, y: 100 },
        { x: 200, y: 200 },
      ];

      expect(layoutMapMarkers(points, options)).toEqual(points);
    });
  });

  describe("given two identical points", () => {
    it("draws them apart horizontally, around the point", () => {
      expect(
        layoutMapMarkers(
          [
            { x: 150, y: 150 },
            { x: 150, y: 150 },
          ],
          options,
        ),
      ).toEqual([
        { x: 135, y: 150 },
        { x: 165, y: 150 },
      ]);
    });
  });

  describe("given two touching points", () => {
    it("pushes them apart symmetrically", () => {
      expect(
        layoutMapMarkers(
          [
            { x: 150, y: 150 },
            { x: 160, y: 150 },
          ],
          options,
        ),
      ).toEqual([
        { x: 140, y: 150 },
        { x: 170, y: 150 },
      ]);
    });
  });

  describe("given six points in a cluster", () => {
    it("draws every two of them at least the distance apart", () => {
      expect(getClosest(layoutMapMarkers(cluster, options))).toBeGreaterThan(
        30 - 1e-3,
      );
    });

    it("draws them the same way every time", () => {
      expect(layoutMapMarkers(cluster, options)).toEqual(
        layoutMapMarkers(cluster, options),
      );
    });
  });

  describe("given six identical points on a small map", () => {
    it("fits them apart in two dimensions", () => {
      const placed = layoutMapMarkers(
        Array.from({ length: 6 }, () => ({ x: 50, y: 50 })),
        {
          minDistance: 30,
          bounds: { left: 0, top: 0, right: 100, bottom: 100 },
        },
      );

      expect(getClosest(placed)).toBeGreaterThan(30 - 1e-3);
    });
  });

  describe("given six identical points in a corner", () => {
    it("keeps them inside and apart", () => {
      expect(
        getClosest(
          layoutMapMarkers(
            Array.from({ length: 6 }, () => ({ x: 0, y: 0 })),
            options,
          ),
        ),
      ).toBeGreaterThan(30 - 1e-3);
    });
  });

  describe("given points at the edge of the map", () => {
    it("keeps them inside and still apart", () => {
      const placed = layoutMapMarkers(
        [
          { x: 300, y: 300 },
          { x: 290, y: 295 },
          { x: 295, y: 290 },
        ],
        options,
      );

      expect(getClosest(placed)).toBeGreaterThan(30 - 1e-3);
      for (const { x, y } of placed) {
        expect(x).toBeLessThanOrEqual(300);
        expect(y).toBeLessThanOrEqual(300);
      }
    });

    it("moves the inner one when the outer one cannot move", () => {
      expect(
        layoutMapMarkers(
          [
            { x: 300, y: 150 },
            { x: 300, y: 150 },
          ],
          options,
        ),
      ).toEqual([
        { x: 270, y: 150 },
        { x: 300, y: 150 },
      ]);
    });
  });

  describe("given a point outside the map", () => {
    it("draws it at the edge", () => {
      expect(layoutMapMarkers([{ x: 320, y: -10 }], options)).toEqual([
        { x: 300, y: 0 },
      ]);
    });
  });

  describe("given the points", () => {
    it("leaves them as they are", () => {
      const points = [
        { x: 150, y: 150 },
        { x: 150, y: 150 },
      ];

      layoutMapMarkers(points, { minDistance: 30 });

      expect(points).toEqual([
        { x: 150, y: 150 },
        { x: 150, y: 150 },
      ]);
    });
  });
});
