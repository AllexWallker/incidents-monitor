import type { IncidentType } from "../../api/types";

const TYPES: (IncidentType | "All")[] = [
  "All",
  "Fire",
  "Medical",
  "Police",
  "Traffic",
];

type TypeFilterTabsProps = {
  selected: IncidentType | undefined;
  onChange: (type: IncidentType | undefined) => void;
}

export const TypeFilterTabs = ({ selected, onChange }: TypeFilterTabsProps) => {
  return (
    <div className="flex gap-2 flex-wrap">
      {TYPES.map((type) => {
        const isActive =
          type === "All" ? selected === undefined : selected === type;
        return (
          <button
            key={type}
            onClick={() => onChange(type === "All" ? undefined : type)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              isActive
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {type}
          </button>
        );
      })}
    </div>
  );
};
