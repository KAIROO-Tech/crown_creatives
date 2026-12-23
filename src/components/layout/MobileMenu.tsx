"use client";

import Link from "next/link";
import { useState } from "react";
import { BarsIcon, CloseIcon } from "@/components/ui/icons";
import { navigation } from "@/content/navigation";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="flex size-12 items-center justify-center text-2xl text-brand"
      >
        {open ? <CloseIcon /> : <BarsIcon />}
      </button>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-100%)] overflow-y-auto border-t border-line bg-white shadow-lg"
      >
        <ul className="px-4 py-2">
          {navigation.map((item) => (
            <li key={item.label} className="border-b border-line last:border-0">
              <Link
                href={item.href}
                target={item.newTab ? "_blank" : undefined}
                prefetch={item.newTab ? false : undefined}
                onClick={close}
                className="block py-3 font-semibold text-black"
              >
                {item.label}
              </Link>
              {item.children && (
                <ul className="grid grid-cols-2 gap-x-4 pb-3 text-[15px]">
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <Link href={child.href} onClick={close} className="block py-1.5">
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <Link
          href="/#contact"
          onClick={close}
          className="block bg-accent py-3 text-center text-lg text-white"
        >
          GET A QUOTE
        </Link>
      </nav>
    </>
  );
}
