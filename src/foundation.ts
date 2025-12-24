import prand from "pure-rand";

export class VirtualClock {
	private currentTime = 0;

	now() {
		return this.currentTime;
	}

	advance(ms: number) {
		this.currentTime += ms;
	}

	async sleep(ms: number) {
		this.currentTime += ms;
	}
}

export class DeterministicRNG {
	private generator: prand.RandomGenerator;

	constructor(seed: number) {
		this.generator = prand.xoroshiro128plus(seed);
	}

	nextInt(min: number, max: number): number {
		const [value, nextGenerator] = prand.uniformIntDistribution(
			min,
			max,
			this.generator,
		);
		this.generator = nextGenerator;
		return value;
	}
}
