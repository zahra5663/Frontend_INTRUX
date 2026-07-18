import type { IncidentStatus } from "@/types/incident";

const STATUS_OPTIONS: { value: IncidentStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "unreviewed", label: "Unreviewed" },
  { value: "reviewed", label: "Reviewed" },
  { value: "false_alarm", label: "False alarm" },
  { value: "resolved", label: "Resolved" },
];

interface IncidentFiltersProps {
  value: IncidentStatus | "all";
  onChange: (value: IncidentStatus | "all") => void;
}

export function IncidentFilters({ value, onChange }: IncidentFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {STATUS_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`rounded-full border px-3 py-1 text-xs transition-colors ${
            value === opt.value
              ? "border-watch bg-watch/10 text-ink"
              : "border-hairline text-ink-dim hover:text-ink"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}