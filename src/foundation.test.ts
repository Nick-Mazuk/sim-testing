import { describe, test, expect } from "bun:test";
import { DeterministicRNG, VirtualClock } from "./foundation";

describe("VirtualClock", () => {
	test("can advance the time", () => {
		const clock = new VirtualClock();
		expect(clock.now()).toBe(0);
		clock.advance(10);
		expect(clock.now()).toBe(10);
	});
});

describe("DeterministicRNG", () => {
	test("seed 0 produces deterministic results", () => {
		const rng = new DeterministicRNG(0);
		expect(rng.nextInt(0, 6)).toBe(1);
		expect(rng.nextInt(0, 6)).toBe(6);
		expect(rng.nextInt(0, 6)).toBe(1);
		expect(rng.nextInt(0, 6)).toBe(0);
	});
	test("seed 1 produces deterministic results", () => {
		const rng = new DeterministicRNG(1);
		expect(rng.nextInt(0, 6)).toBe(0);
		expect(rng.nextInt(0, 6)).toBe(0);
		expect(rng.nextInt(0, 6)).toBe(4);
		expect(rng.nextInt(0, 6)).toBe(6);
	});
});
