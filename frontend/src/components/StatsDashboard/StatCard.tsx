type StatCardProps = {
  label: string;
  value: string | number;
}

export const StatCard = ({ label, value }: StatCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col h-full">
      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
        {label}
      </span>
      <div className="flex-1 flex items-center justify-center">
        <span className="text-6xl font-bold text-gray-900">
          {value}
        </span>
      </div>
    </div>
  );
}
