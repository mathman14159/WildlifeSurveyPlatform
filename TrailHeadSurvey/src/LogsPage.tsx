import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";

const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;

type Sighting = {
  id: number;
  animal_name: string;
  animal_count: number;
  notes: string | null;
  created_at: string;
};

function LogsPage({ trailId, trailName }: { trailId: string; trailName: string }) {
  const [sightings, setSightings] = useState<Sighting[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadSightings() {
      const cutoff = new Date(Date.now() - ONE_WEEK_MS).toISOString();
      const { data, error } = await supabase
        .from("sightings")
        .select("id, animal_name, animal_count, notes, created_at")
        .eq("trail_id", trailId)
        .gt("created_at", cutoff)
        .order("created_at", { ascending: false })
        .abortSignal(controller.signal);

      if (controller.signal.aborted) return;

      if (error) {
        setError(error.message);
        return;
      }

      setSightings(data);
    }

    loadSightings();
    return () => controller.abort();
  }, [trailId]);

  return (
    <div>
      <h1>Sighting Logs for {trailName}</h1>

      {error && <p role="alert">{error}</p>}
      {!error && sightings === null && <p role="status">Loading sightings…</p>}
      {sightings?.length === 0 && <p>No sightings for this trail in the past week.</p>}

      {sightings?.map((sighting) => (
        <article key={sighting.id}>
          <h2>
            {sighting.animal_count} {sighting.animal_name}
          </h2>
          {sighting.notes && <p>{sighting.notes}</p>}
          <small>
            {new Date(sighting.created_at).toLocaleString()}
          </small>
        </article>
      ))}
    </div>
  );
}

export default LogsPage;
