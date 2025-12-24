import { describe, test, expect } from "bun:test";
import { DeterministicRNG, VirtualClock } from "./foundation";
import { Game } from "./game";
import { DeterministicCloudStorage } from "./storage";

describe("Game", () => {
	test("can play a game", async () => {
		const rng = new DeterministicRNG(4);
		const clock = new VirtualClock();
		const storage = new DeterministicCloudStorage(rng, clock);
		const game = new Game(rng, storage, clock);

		expect(game.score).toBe(0);
		expect(game.turnCount).toBe(0);

		expect(await game.playTurn()).toBe(4);
		expect(game.score).toBe(4);
		expect(game.turnCount).toBe(1);

		expect(await game.playTurn()).toBe(1);
		expect(game.score).toBe(5);
		expect(game.turnCount).toBe(2);

		expect(await game.playTurn()).toBe(4);
		expect(game.score).toBe(9);
		expect(game.turnCount).toBe(3);
	});
});
