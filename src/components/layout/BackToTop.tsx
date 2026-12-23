import { AnglesUpIcon } from "@/components/ui/icons";

// The track starts one screen down, so the sticky button only shows after scrolling.
export function BackToTop() {
  return (
    <div className="pointer-events-none absolute top-[150vh] right-4 bottom-4 z-30">
      <a
        href="#top"
        aria-label="Back to top"
        className="pointer-events-auto sticky top-[calc(100dvh-3.75rem)] flex size-11 items-center justify-center rounded bg-accent text-white"
      >
        <AnglesUpIcon />
      </a>
    </div>
  );
}
