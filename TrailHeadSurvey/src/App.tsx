import { Link, Navigate, Route, Routes, useParams } from "react-router-dom";
import Header from "./Header.tsx";
import SurveyPage from "./SurveyPage.tsx";
import LogsPage from "./LogsPage.tsx";
import { trails } from "./Trails.tsx";

function TrailList() {
  return (
    <main className="trail-page">
      <h1>Trails</h1>
      <ul className="trail-list">
        {trails.map((trail) => (
          <li key={trail.id}>
            <Link to={`/trails/${trail.id}`} className="trail-link">
              <h2>{trail.name}</h2>
              <p>{trail.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

function TrailPage({ view }: { view: "survey" | "logs" }) {
  const { trailId } = useParams();
  const trail = trails.find(({ id }) => id === trailId);

  if (!trail) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Header trailId={trail.id} />
      {view === "logs" ? (
        <LogsPage key={trail.id} trailId={trail.id} trailName={trail.name} />
      ) : (
        <>
          <section className="trail-page" aria-labelledby="trail-name">
            <h1 id="trail-name">{trail.name}</h1>
            <p>{trail.description}</p>
          </section>
          <SurveyPage key={trail.id} trailId={trail.id} />
        </>
      )}
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<><Header /><TrailList /></>} />
      <Route path="/trails/:trailId" element={<TrailPage view="survey" />} />
      <Route path="/trails/:trailId/logs" element={<TrailPage view="logs" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
