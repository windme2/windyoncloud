import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * MacBook-style frame. The screen is 16:10, the same shape as the screenshots,
 * so a screenshot fills it edge to edge with nothing cropped.
 * `children` goes inside the screen (an <Image fill> plus any overlay).
 */
export function Laptop({
  children,
  className,
  base = true,
}: {
  children: ReactNode;
  className?: string;
  /** false = screen and bezel only, no keyboard deck underneath. */
  base?: boolean;
}) {
  return (
    <div className={cn("relative", className)}>
      {/* lid: black bezel with a camera dot */}
      <div
        className={cn(
          "relative bg-[#0b0d12] p-[1.8%]",
          base
            ? "mx-[7%] rounded-t-[clamp(0.6rem,1.6vw,1.25rem)] pb-[2.4%]"
            : "rounded-[clamp(0.6rem,1.6vw,1.25rem)]",
        )}
        style={{
          boxShadow:
            "inset 0 0 0 1px rgba(255,255,255,0.09), 0 40px 80px -30px rgba(0,0,0,0.75)",
        }}
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[0.7%] h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-white/20 sm:h-1 sm:w-1"
        />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-black">
          {children}
        </div>
      </div>
      {/* base: wider than the lid, with the thumb notch in the middle */}
      {base && (
        <div className="relative h-[clamp(9px,1.5vw,17px)] rounded-b-[45%_100%] rounded-t-[2px] bg-gradient-to-b from-[#5b616b] via-[#3a3f47] to-[#1f2228] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-[38%] w-[13%] -translate-x-1/2 rounded-b-[6px] bg-[#14161a]/70"
          />
        </div>
      )}
    </div>
  );
}
