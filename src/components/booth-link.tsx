import Link from "next/link";
import { Camera } from "lucide-react";
import { booth } from "@/config/photo-booth";

export function BoothLink() {
  return (
    <p className="mt-5 text-center print:hidden">
      <Link
        href="/booth"
        className="inline-flex min-h-12 items-center gap-2 bg-burgundy px-5 text-base text-ivory hover:bg-burgundy/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <Camera className="size-4" aria-hidden="true" />
        {booth.invite}
      </Link>
    </p>
  );
}
