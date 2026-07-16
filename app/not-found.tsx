import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="flex min-h-[90vh] items-center bg-teal">
      <div className="container-brand flex flex-col items-center gap-8 py-24 text-center">
        <svg
          viewBox="0 0 320 220"
          className="h-48 w-auto text-gold"
          fill="none"
          role="img"
          aria-label="A winding, dashed path leading off the page"
        >
          <path
            d="M20 190C70 190 70 130 120 130C170 130 170 60 220 60C255 60 260 30 300 30"
            stroke="currentColor"
            strokeWidth="4"
            strokeDasharray="10 12"
            strokeLinecap="round"
          />
          <circle cx="20" cy="190" r="9" fill="currentColor" />
          <g stroke="#f5efdf" strokeWidth="4" strokeLinecap="round">
            <path d="M300 10L300 55" />
            <path d="M300 20L280 26" />
            <path d="M300 32L282 40" />
          </g>
          <text x="205" y="18" fill="#f5efdf" fontSize="12" fontWeight="700" fontFamily="sans-serif">
            404
          </text>
        </svg>

        <div className="max-w-md">
          <h1 className="font-heading text-3xl font-extrabold text-gold sm:text-4xl">
            Looks like you&apos;ve taken the wrong path.
          </h1>
          <p className="mt-4 text-cream/70">
            The page you&apos;re looking for doesn&apos;t exist — but there&apos;s plenty more
            to explore back home.
          </p>
        </div>

        <Link href="/" className={cn(buttonVariants({ size: "lg" }), "px-8 text-base")}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back Home
        </Link>
      </div>
    </section>
  );
}
