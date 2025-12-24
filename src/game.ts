import type { DeterministicRNG, VirtualClock } from "./foundation";
import type { Storage } from "./storage";

export class Game {
	public score = 0;
	public turnCount = 0;

	constructor(
		private rng: DeterministicRNG,
		private storage: Storage,
		private clock: VirtualClock,
	) {}

	async playTurn() {
		this.turnCount++;

		const roll = this.rng.nextInt(1, 6);

		if (this.score + roll > 21) {
			console.log(
				`[Turn ${this.turnCount}] Stopping: Roll ${roll} would exceed 21.`,
			);
			return 0;
		}

		this.score += roll;

		this.clock.advance(100);

		// INVARIANT: In our "Unfair Casino," the house crashes if you get too high
		if (this.score > 21) {
			throw new Error(
				`Invariant Violation: Score ${this.score} exceeded 21 at turn ${this.turnCount}`,
			);
		}

		await this.saveScore();

		return roll;
	}

	private async saveScore() {
		let attempt = 0;
		while (attempt < 5) {
			try {
				await this.storage.save(this.score);
				return;
			} catch {
				attempt++;
				const waitTime = 2 ** attempt * 1000;
				this.clock.sleep(waitTime);
			}
		}
		throw new Error("Permament save failure");
	}
}
