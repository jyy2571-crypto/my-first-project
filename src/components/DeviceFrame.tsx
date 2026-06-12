/**
 * Mockup chrome — on wide screens the app sits inside a phone-shaped frame on a
 * calm gray field, so a web reviewer sees it as the mobile-first product it is.
 * Below the `md` breakpoint the frame falls away and the screen runs full-bleed,
 * exactly as it would on a real phone. The frame is presentational chrome and
 * intentionally lives outside the Pip design system.
 */
export function DeviceFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh w-full md:flex md:items-center md:justify-center md:bg-surface-fill md:py-8">
      <div
        className="
          h-dvh w-full overflow-hidden bg-canvas
          md:h-[844px] md:max-h-[calc(100dvh-4rem)] md:w-[390px]
          md:rounded-[2.5rem] md:border md:border-border-default
          md:shadow-[0px_4px_12px_rgba(0,0,0,0.12)]
        "
      >
        {children}
      </div>
    </div>
  );
}
