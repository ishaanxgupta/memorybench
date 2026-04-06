import { bench, run } from "mitata";

const nSessions = 10000;
const completedSessions = Array.from({ length: nSessions }, (_, i) => `session-${i}`);
const sessions = Array.from({ length: 100 }, (_, i) => ({
  sessionId: `session-${nSessions - 50 + i}`,
}));

bench("Array.includes", () => {
  let count = 0;
  for (const session of sessions) {
    if (completedSessions.includes(session.sessionId)) {
      count++;
    }
  }
});

bench("Set.has", () => {
  const completedSessionsSet = new Set(completedSessions);
  let count = 0;
  for (const session of sessions) {
    if (completedSessionsSet.has(session.sessionId)) {
      count++;
    }
  }
});

await run();
