import Image from "next/image";
import Link, { type LinkProps } from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps extends Partial<LinkProps>, React.HTMLAttributes<HTMLAnchorElement> {
  className?: string;
  size?: number;
  shape?: "circle" | "square";
}

export function Logo({ className, size = 68, shape = "circle", ...props }: LogoProps) {
  if (shape === "square") {
    return (
      <Link
        href="/"
        {...props}
        className={cn("group flex shrink-0 items-center", className)}
        aria-label="Upskill With Me — Avina Manuel, home"
      >
        <div
          className="relative flex items-center justify-center overflow-hidden rounded-2xl border border-gold/25 bg-teal-light/40 shadow-sm transition-transform duration-300 ease-out group-hover:scale-105"
          style={{ width: size, height: size, padding: size * 0.12 }}
        >
          <Image
            src="/logo-wordmark.png"
            alt="Upskill With Me — Avina Manuel"
            width={236}
            height={236}
            priority
            className="h-full w-full object-contain"
          />
        </div>
      </Link>
    );
  }

  return (
    <Link
      href="/"
      {...props}
      className={cn("group flex shrink-0 items-center", className)}
      aria-label="Upskill With Me — Avina Manuel, home"
    >
      <Image
        src="/logo-round.png"
        alt="Upskill With Me — Avina Manuel"
        width={354}
        height={354}
        priority
        className="rounded-full transition-transform duration-300 ease-out group-hover:scale-105"
        style={{ height: size, width: size }}
      />
    </Link>
  );
}
