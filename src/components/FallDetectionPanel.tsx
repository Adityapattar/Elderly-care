import React, { useState } from "react";
import WebcamFeed from "./WebcamFeed";

type FallDetectionPanelProps = {
  onFallDetected?: () => void;
};

const FallDetectionPanel: React.FC<FallDetectionPanelProps> = ({ onFallDetected }) => {
  const [status, setStatus] = useState<"normal" | "fall">("normal");
  const [modalOpen, setModalOpen] = useState(false);
  const [snapshot, setSnapshot] = useState<string | null>(null);

  const simulateFall = () => {
    setStatus("fall");
    alert("ALERT: Possible fall detected! Notify caregiver.");
    if (onFallDetected) onFallDetected();
  };

  const playBeep = () => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const ac = new (window.AudioContext || (window as unknown as any).webkitAudioContext)();
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = 'sine';
      o.frequency.value = 880;
      o.connect(g);
      g.connect(ac.destination);
      o.start();
      g.gain.setValueAtTime(0.2, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.3);
      o.stop(ac.currentTime + 0.31);
    } catch (e) {
      // ignore audio errors
    }
  };

  const resetStatus = () => {
    setStatus("normal");
  };

  const isFall = status === "fall";

  return (
    <div className="rounded-2xl shadow-md bg-white p-4 space-y-3">
      <h2 className="text-lg font-semibold">Fall Detection Status</h2>
      <p
        className={`font-semibold ${
          isFall ? "text-red-600" : "text-emerald-600"
        }`}
      >
        Status: {isFall ? "FALL DETECTED" : "Normal"}
      </p>
      <div className="flex gap-2">
        <button
          onClick={simulateFall}
          className="px-3 py-1 rounded-lg text-sm font-medium bg-red-600 text-white"
        >
          Simulate Fall
        </button>
        <button
          onClick={resetStatus}
          className="px-3 py-1 rounded-lg text-sm font-medium bg-slate-200"
        >
          Reset
        </button>
      </div>
      <div>
        <WebcamFeed onFallDetected={(snap) => {
          setStatus('fall');
          setSnapshot(snap || null);
          setModalOpen(true);
          playBeep();
          if (onFallDetected) onFallDetected();
        }} />
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg p-4 w-11/12 max-w-lg">
            <h3 className="text-lg font-semibold mb-2">Possible Fall Detected</h3>
            {snapshot ? (
              <img src={snapshot} alt="snapshot" className="w-full rounded-md mb-2" />
            ) : (
              <p className="text-sm text-slate-600 mb-2">No snapshot available.</p>
            )}
            <div className="flex gap-2 justify-end">
              <button
                onClick={async () => {
                  // sample POST to /api/alerts (no backend required for demo)
                  try {
                    await fetch('/api/alerts', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ time: new Date().toISOString(), snapshot }),
                    });
                  } catch (e) {
                    // ignore network errors in demo
                  }
                  setModalOpen(false);
                }}
                className="px-3 py-1 rounded-lg bg-emerald-600 text-white"
              >
                Send Alert
              </button>
              <button
                onClick={() => {
                  setModalOpen(false);
                }}
                className="px-3 py-1 rounded-lg bg-slate-200"
              >
                Dismiss
              </button>
              <button
                onClick={() => { setStatus('normal'); setModalOpen(false); setSnapshot(null); }}
                className="px-3 py-1 rounded-lg bg-red-600 text-white"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
      <p className="text-xs text-slate-600">
        In a full implementation this status would be updated automatically
        using AI/ML on video + sensor data. Here we simulate it for demo.
      </p>
    </div>
  );
};

export default FallDetectionPanel;
