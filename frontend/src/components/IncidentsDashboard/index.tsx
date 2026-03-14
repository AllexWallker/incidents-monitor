import { useState } from "react";
import { TypeFilterTabs } from "./TypeFilterTabs";
import { IncidentsTable } from "./IncidentsTable";
import { useIncidents } from "../../hooks/useIncidents";
import type { IncidentType } from "../../api/types";

const PAGE_SIZE = 25;

const IncidentsDashboard = () => {
  const [selectedType, setSelectedType] = useState<IncidentType | undefined>(
    undefined,
  );

  const [page, setPage] = useState(0);

  const {
    data: incidents,
    isLoading: incidentsLoading,
    isError: incidentsError,
  } = useIncidents({
    limit: PAGE_SIZE,
    offset: page * PAGE_SIZE,
    type: selectedType,
  });

  function handleTypeChange(type: IncidentType | undefined) {
    setSelectedType(type);
    setPage(0);
  }

  return (
    <section className="flex flex-col gap-4">
      <TypeFilterTabs selected={selectedType} onChange={handleTypeChange} />
      {incidentsLoading && !incidents && (
        <div className="h-64 bg-gray-100 rounded-xl animate-pulse" />
      )}
      {incidentsError && (
        <div className="text-red-600 border border-red-200 rounded-xl px-4 py-3 bg-red-50">
          Failed to load incidents.
        </div>
      )}
      {incidents && (
        <IncidentsTable
          data={incidents}
          page={page}
          pageSize={PAGE_SIZE}
          onPageChange={setPage}
        />
      )}
    </section>
  );
};

export default IncidentsDashboard;
