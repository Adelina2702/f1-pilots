import React, { useState } from "react";
import { pilots as allPilots } from "../data/pilots";
import type { Pilot } from "../types/pilot";
import PilotCard from "./pilots-card";
import PilotModal from "./pilot-modal";
import { usePilotsFilter } from "../hooks/usePilotsFilters";
import { useURLState } from "../hooks/useUrlState";

const PilotsGrid: React.FC = () => {
  const [query, setQuery] = useURLState("query");
  const [selectedPilotId, setSelectedPilotId] = useURLState("pilot");
  const [sort, setSort] = useState<"points" | "name" | "team">("points");
  const [asc, setAsc] = useState(false);

  const { list: filteredPilots, maxPoints } = usePilotsFilter(query, sort, asc);

  const selectedPilot =
    allPilots.find((p) => p.id === Number(selectedPilotId)) || null;

  const openModal = (pilot: Pilot) => setSelectedPilotId(pilot.id.toString());
  const closeModal = () => setSelectedPilotId("");

  return (
    <div>
      <div className="header">
        <div className="brand">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/3/33/F1.svg"
            alt="F1 Logo"
            className="logo"
          />
          <div className="title">
            <h1>F1 Pilots Standings 2024</h1>
            <p>Interactive leaderboard — click a card for details</p>
          </div>
        </div>

        <div className="controls">
          <input
            className="input"
            placeholder="Search name / team / country"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="select"
            value={sort}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setSort(e.target.value as "points" | "name" | "team")
            }
          >
            <option value="points">Sort: Points</option>
            <option value="name">Sort: Name</option>
            <option value="team">Sort: Team</option>
          </select>
          <button
            className="input"
            style={{ minWidth: 48 }}
            onClick={() => setAsc(!asc)}
            aria-pressed={asc}
          >
            {asc ? "↑" : "↓"}
          </button>
        </div>
      </div>

      <div className="grid">
        {filteredPilots.map((pilot) => (
          <PilotCard
            key={pilot.id}
            pilot={pilot}
            maxPoints={maxPoints}
            onOpen={() => openModal(pilot)}
          />
        ))}
      </div>

      {selectedPilot && (
        <PilotModal pilot={selectedPilot} onClose={closeModal} />
      )}
    </div>
  );
};

export default PilotsGrid;
