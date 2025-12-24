import { DeterministicRNG, VirtualClock } from "./foundation";
import { Game } from "./game";
import { DeterministicCloudStorage } from "./storage";

type SimulationConfig = {
	seed: number;
	totalTurns: 20;
};

async function runSimulation(config: SimulationConfig) {
	const rng = new DeterministicRNG(config.seed);
	const clock = new VirtualClock();
	const storage = new DeterministicCloudStorage(rng, clock);

	const game = new Game(rng, storage, clock);

	try {
		for (let i = 0; i < config.totalTurns; i++) {
			await game.playTurn();
		}
	} catch (error) {
		console.error(`❌ Failure detected! Seed: ${config.seed}`);
		console.error(` > Error: ${error}`);
		console.error(` > Final Score: ${game.score}`);
		console.error(` > Virtual Time: ${clock.now()}ms`);
		return { config, success: false };
	}
	return { config, success: true };
}

console.log("🚀 Starting simulation sweep...");
const TOTAL_TURNS = 20;
const TOTAL_SIMULATIONS = 1000;

const failures = [];
for (let seed = 0; seed < TOTAL_SIMULATIONS; seed++) {
	const result = await runSimulation({ seed, totalTurns: TOTAL_TURNS });
	if (!result.success) failures.push(result.config.seed);
}

console.log(`\nSimulation complete. Found ${failures.length} failing seeds.`);
if (failures.length > 0) {
	console.log(`Failing seeds: ${failures.join(", ")}`);
}
