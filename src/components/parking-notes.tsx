import type { ParkingSection } from "@/config/event";

export function ParkingNotes({
  sections,
  compact = false,
}: {
  sections: ParkingSection[];
  compact?: boolean;
}) {
  if (sections.length === 0) return null;

  return (
    <div className={compact ? "space-y-3" : "mt-6 space-y-4"}>
      {!compact ? (
        <h3 className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">
          Parking
        </h3>
      ) : null}
      {sections.map((section) => (
        <div key={section.title}>
          {compact ? (
            <p className="text-[0.68rem] tracking-[0.18em] text-gold uppercase">
              {section.title}
            </p>
          ) : (
            <h4 className="text-[0.68rem] tracking-[0.18em] text-gold uppercase">
              {section.title}
            </h4>
          )}
          <p className="mt-1.5 text-sm leading-relaxed text-ivory">
            {section.body}
          </p>
        </div>
      ))}
    </div>
  );
}
