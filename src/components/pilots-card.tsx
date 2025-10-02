import React from "react";
import type { Pilot } from "../types/pilot";

interface Props {
  pilot: Pilot;
  maxPoints: number;
  onOpen: (d: Pilot) => void;
}

const PilotCard: React.FC<Props> = ({ pilot, maxPoints, onOpen }) => {
  const percent = Math.round((pilot.points / Math.max(1, maxPoints)) * 100);
  return (
    <div
      className="card"
      role="button"
      tabIndex={0}
      onClick={() => onOpen(pilot)}
      onKeyDown={(e) => {
        if (e.key === "Enter") onOpen(pilot);
      }}
    >
      <div className="badge">{pilot.team}</div>
      <div className="img-wrap">
        <img
          src={pilot.photo}
          alt={pilot.name}
          onLoad={(e) => e.currentTarget.parentElement?.classList.add("loaded")}
        />
      </div>
      <div className="info">
        <div className="meta">
          <div className="name">{pilot.name}</div>
          <div className="sub">{pilot.country}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontWeight: 700 }}>{pilot.points}</div>
          <div style={{ color: "var(--muted)", fontSize: 12 }}>PTS</div>
        </div>
      </div>

      <div className="points" aria-hidden>
        <div className="bar">
          <div className="fill" style={{ width: `${percent}%` }} />
        </div>
        <div className="value">{percent}%</div>
      </div>
    </div>
  );
};

export default PilotCard;
