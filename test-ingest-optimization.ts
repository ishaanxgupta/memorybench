import { runIngestPhase } from "./src/orchestrator/phases/ingest"
import type { Provider } from "./src/types/provider"
import type { Benchmark } from "./src/types/benchmark"
import type { RunCheckpoint } from "./src/types/checkpoint"

const mockProvider: Provider = {
  name: "mock",
  initialize: async () => {},
  ingest: async (sessions) => {
    // simulate 50ms delay per session array element
    await new Promise(r => setTimeout(r, 50 * sessions.length));
    return { documentIds: sessions.map(s => s.sessionId) }
  },
  awaitIndexing: async () => {},
  search: async () => [],
  clear: async () => {}
}

const mockBenchmark: Benchmark = {
  name: "mock",
  description: "mock",
  getQuestions: () => [
    { questionId: "q1", question: "q", answer: "a" }
  ],
  getHaystackSessions: (qId) => Array(20).fill(0).map((_, i) => ({
    sessionId: `s${i}`,
    messages: [],
    metadata: {}
  }))
}

const checkpoint: RunCheckpoint = {
  runId: "run1",
  benchmarkName: "mock",
  providerName: "mock",
  concurrency: { ingest: 1 },
  status: "in_progress",
  startedAt: new Date().toISOString(),
  questions: {
    q1: { phases: { ingest: { status: "pending", completedSessions: [] } } }
  }
}

const checkpointManager = {
  getPhaseStatus: () => "pending",
  updateSessions: () => {},
  updatePhase: () => {}
} as any

async function main() {
  const start = Date.now()
  await runIngestPhase(mockProvider, mockBenchmark, checkpoint, checkpointManager)
  console.log(`Ingest took ${Date.now() - start}ms`)
}

main().catch(console.error)
