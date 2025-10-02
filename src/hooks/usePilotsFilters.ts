import { useMemo } from "react";
import { pilots as allPilots } from "../data/pilots";

export const usePilotsFilter = (
  query: string,
  sort: "points" | "name" | "team",
  asc: boolean
) => {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allPilots.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.team.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q)
    );

    list.sort((a, b) => {
      if (sort === "points")
        return asc ? a.points - b.points : b.points - a.points;
      if (sort === "name")
        return asc
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      return asc ? a.team.localeCompare(b.team) : b.team.localeCompare(a.team);
    });

    const maxPoints = Math.max(...allPilots.map((d) => d.points), 1);

    return { list, maxPoints };
  }, [query, sort, asc]);
};
