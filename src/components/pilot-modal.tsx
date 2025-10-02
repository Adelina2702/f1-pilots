import React from "react";
import type { Pilot } from "../types/pilot";

interface Props {
  pilot: Pilot;
  onClose: () => void;
}

const PilotModal: React.FC<Props> = ({ pilot, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${pilot.name} details`}
      >
        <button className="close" onClick={onClose} aria-label="Close">
          ✖
        </button>
        <img src={pilot.photo} alt={pilot.name} />
        <h3 style={{ margin: "6px 0 4px", fontSize: 18 }}>{pilot.name}</h3>
        <div style={{ color: "var(--muted)", marginBottom: 8 }}>
          {pilot.team} • {pilot.country}
        </div>
        <div style={{ fontWeight: 700, marginBottom: 10 }}>
          {pilot.points} points
        </div>
        <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.4 }}>
          {pilot.bio || "No biography available — this is a demo."}
        </p>
      </div>
    </div>
  );
};

export default PilotModal;
