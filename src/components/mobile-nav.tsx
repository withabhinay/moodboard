"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] sm:w-[400px]">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-4 mt-8">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="text-lg font-medium transition-colors hover:text-primary py-2"
          >
            Home
          </Link>
          <Link
            href="/add"
            onClick={() => setOpen(false)}
            className="text-lg font-medium transition-colors hover:text-primary py-2"
          >
            Add Inspiration
          </Link>
          <div className="border-t pt-4 mt-4">
            <a
              href="https://github.com/mosaic-design-system/moodboard"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-medium transition-colors hover:text-primary py-2 block"
            >
              GitHub
            </a>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}