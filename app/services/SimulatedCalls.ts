import type { ScriptLine } from "../config/caseFile";

// Plays scripted calls so the game works without Bland.AI credits or a real phone.
// Progress is worked out from the clock, so every reader sees the same state.

const RING_MS = 3500;
const CLOSING_MS = 1200;

export interface SimulatedCall {
  id: string;
  caller: string;
  image: string;
  script: ScriptLine[];
  summary: string;
  startedAt: number;
  hungUpAt?: number;
}

export interface CallSnapshot {
  status: "ringing" | "in-progress" | "completed";
  lines: ScriptLine[];
  seconds: number; // time since the call was answered
}

const calls = new Map<string, SimulatedCall>();
let nextId = 1;

const lineDuration = (line: ScriptLine) => Math.max(1800, 900 + line.text.length * 42);

export function startSimulatedCall(
  call: Pick<SimulatedCall, "caller" | "image" | "script" | "summary">
): string {
  const id = `simulated-${nextId++}`;
  calls.set(id, { ...call, id, startedAt: Date.now() });
  return id;
}

export function getSimulatedCall(id: string): SimulatedCall | undefined {
  return calls.get(id);
}

export function hangUp(id: string) {
  const call = calls.get(id);
  if (call && !call.hungUpAt) call.hungUpAt = Date.now();
}

export function getSnapshot(call: SimulatedCall): CallSnapshot {
  const elapsed = (call.hungUpAt ?? Date.now()) - call.startedAt - RING_MS;
  if (elapsed < 0) {
    return { status: call.hungUpAt ? "completed" : "ringing", lines: [], seconds: 0 };
  }

  const lines: ScriptLine[] = [];
  let at = 0;
  for (const line of call.script) {
    if (elapsed < at) break;
    lines.push(line);
    at += lineDuration(line);
  }

  const total = call.script.reduce((sum, line) => sum + lineDuration(line), 0) + CLOSING_MS;
  return {
    status: call.hungUpAt || elapsed >= total ? "completed" : "in-progress",
    lines,
    seconds: Math.floor(Math.min(elapsed, total) / 1000),
  };
}

export function summarise(call: SimulatedCall): string {
  const heard = getSnapshot(call).lines.length;
  return heard === call.script.length
    ? call.summary
    : "The call was cut short before a full statement was given.";
}
