import Image from "next/image";

export function BrandLogo({
  subtitle = false,
  compact = false,
}: {
  subtitle?: boolean;
  compact?: boolean;
}) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <Image
        src="/brand/loagma-symbol.png"
        alt="Loagma geometric symbol"
        width={510}
        height={518}
        className={`${
          compact ? "h-8" : "h-9"
        } w-auto shrink-0 object-contain`}
      />
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold tracking-tight text-foreground">
          Loagma Hire
        </span>
        {subtitle && (
          <span className="mt-0.5 block text-[9px] font-medium tracking-[0.12em] text-muted-foreground uppercase">
            Recruitment workspace
          </span>
        )}
      </span>
    </span>
  );
}
