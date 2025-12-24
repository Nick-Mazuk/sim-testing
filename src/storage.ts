import type { DeterministicRNG, VirtualClock } from "./foundation";

export interface Storage {
	save(score: number): Promise<void>;
}

export class DeterministicCloudStorage implements Storage {
	constructor(
		private rng: DeterministicRNG,
		private clock: VirtualClock,
	) {}

	async save(_score: number) {
		const isFailure = this.rng.nextInt(1, 100) < 20;
		if (isFailure) {
			this.clock.advance(1000);
			throw new Error("network failure");
		}
		this.clock.advance(50);
	}
}
