import { useEffect, useRef, useState } from "react";
import { getSimulatedCall, getSnapshot, hangUp } from "../services/SimulatedCalls";

// The on-screen phone shown during a simulated call.
export default function LivePhone({ callId }: { callId: string }) {
  const [, tick] = useState(0);
  const transcriptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => tick((n) => n + 1), 200);
    return () => clearInterval(timer);
  }, []);

  const call = getSimulatedCall(callId);
  const snapshot = call ? getSnapshot(call) : null;
  const lineCount = snapshot?.lines.length ?? 0;

  useEffect(() => {
    const el = transcriptRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lineCount]);

  if (!call || !snapshot) return null;

  const ringing = snapshot.status === "ringing";
  const time = `${Math.floor(snapshot.seconds / 60)}:${String(snapshot.seconds % 60).padStart(2, "0")}`;
  const status = ringing ? "Incoming call..." : snapshot.status === "completed" ? "Call ended" : time;

  return (
    <aside className={`live-phone ${ringing ? "ringing" : ""}`} aria-label={`Simulated call with ${call.caller}`}>
      <div className="live-phone-tag">Simulated call</div>
      <img src={call.image} alt="" className="live-phone-avatar" />
      <div className="live-phone-name">{call.caller}</div>
      <div className="live-phone-status">{status}</div>
      <div className="live-phone-transcript" ref={transcriptRef} aria-live="polite">
        {snapshot.lines.map((line, i) => (
          <div key={i} className={`bubble ${line.from}`}>{line.text}</div>
        ))}
      </div>
      <button type="button" className="live-phone-hangup" onClick={() => hangUp(callId)}>
        Hang up
      </button>
    </aside>
  );
}
