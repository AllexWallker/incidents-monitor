
import IncidentsDashboard from "./components/IncidentsDashboard";
import StatsDashboard from "./components/StatsDashboard";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-8 py-5">
        <h1 className="text-xl font-semibold text-gray-900">
          Incident Analytics Dashboard
        </h1>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-8 flex flex-col gap-8">
        <StatsDashboard />
        <IncidentsDashboard />
      </main>
    </div>
  );
}
