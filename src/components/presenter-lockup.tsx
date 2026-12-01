import { event } from "@/config/event";
import { cn } from "@/lib/utils";

export function PresenterLockup({
  className,
  imageClassName,
}: {
  className?: string;
  imageClassName?: string;
}) {
  const line = event.presenter.trim();
  if (!line) return null;

  return (
    <p className={cn("m-0", className)}>
      {/* Decorative lockup; the visually hidden text is the accessible name. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/theme/hondo-presents.svg"
        alt=""
        aria-hidden="true"
        width={1600}
        height={420}
        className={cn("mx-auto h-auto w-full", imageClassName)}
      />
      <span className="sr-only">{line}</span>
    </p>
  );
}
