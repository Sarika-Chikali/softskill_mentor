"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open navigation menu"
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "md:hidden")}
      >
        <Menu className="size-6" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] bg-background sm:w-[360px]">
        <SheetHeader>
          <SheetTitle render={<Logo />} />
        </SheetHeader>
        <nav aria-label="Mobile" className="mt-8 flex flex-col gap-1 px-4">
          {mainNav.map((item) => {
            const active = pathname === item.href;
            return (
              <SheetClose
                key={item.href}
                render={<Link href={item.href} />}
                nativeButton={false}
                className={cn(
                  "rounded-lg px-4 py-3 text-lg font-medium transition-colors hover:bg-muted",
                  active ? "text-primary" : "text-foreground"
                )}
              >
                {item.label}
              </SheetClose>
            );
          })}
        </nav>
        <div className="mt-8 px-4">
          <SheetClose
            render={<Link href="/contact" />}
            nativeButton={false}
            className={cn(buttonVariants({ size: "lg" }), "w-full")}
          >
            Book a Consultation
            <ArrowRight className="size-4" aria-hidden="true" />
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
