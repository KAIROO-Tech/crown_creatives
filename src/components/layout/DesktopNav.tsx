import Link from "next/link";
import { ChevronDownIcon } from "@/components/ui/icons";
import { navigation } from "@/content/navigation";

// The Products dropdown opens on hover or keyboard focus with CSS only.
export function DesktopNav() {
  return (
    <nav aria-label="Main">
      <ul className="-ml-5 flex">
        {navigation.map((item) => (
          <li key={item.label} className="group relative">
            <Link
              href={item.href}
              target={item.newTab ? "_blank" : undefined}
              prefetch={item.newTab ? false : undefined}
              className="flex items-center gap-2.5 px-5 py-[27px] text-lg leading-none font-semibold text-black transition-colors hover:text-brand"
            >
              {item.label}
              {item.children && <ChevronDownIcon className="text-sm" />}
            </Link>
            {item.children && (
              <ul className="invisible absolute top-full left-0 w-[250px] bg-white opacity-0 shadow-lg transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                {item.children.map((child) => (
                  <li key={child.label}>
                    <Link
                      href={child.href}
                      className="block px-5 py-2 text-ink hover:bg-brand hover:text-white"
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
