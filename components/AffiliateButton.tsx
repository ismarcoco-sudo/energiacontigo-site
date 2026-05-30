type Props = {
  envVar: string;
  platform: "awin" | "amazon";
  label?: string;
};

const FALLBACKS: Record<string, string> = {
  NEXT_PUBLIC_AWIN_DELTA2: "https://eu.ecoflow.com/products/delta-2-portable-power-station",
  NEXT_PUBLIC_AWIN_RIVER2: "https://eu.ecoflow.com/products/river-2-portable-power-station",
  NEXT_PUBLIC_AWIN_DELTA3: "https://eu.ecoflow.com/products/delta-3-portable-power-station",
  NEXT_PUBLIC_AMAZON_DELTA2: "https://www.amazon.es/s?k=ecoflow+delta+2",
  NEXT_PUBLIC_AMAZON_RIVER2: "https://www.amazon.es/s?k=ecoflow+river+2",
  NEXT_PUBLIC_AMAZON_DELTA3: "https://www.amazon.es/s?k=ecoflow+delta+3",
};

export function AffiliateButton({ envVar, platform, label }: Props) {
  const url =
    (process.env[envVar as keyof NodeJS.ProcessEnv] as string) ||
    FALLBACKS[envVar] ||
    "#";

  const isAwin = platform === "awin";
  const text =
    label || (isAwin ? "Ver precio en EcoFlow" : "Ver precio en Amazon");

  return (
    <a
      href={url}
      target="_blank"
      rel="nofollow sponsored noopener"
      className={
        isAwin
          ? "inline-flex items-center justify-center gap-2 rounded-xl bg-ambar px-6 py-3.5 text-base font-semibold text-marino transition hover:bg-ambar-dark hover:text-white"
          : "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-marino px-6 py-3.5 text-base font-semibold text-marino transition hover:bg-marino hover:text-white"
      }
    >
      {text}
      <span aria-hidden>→</span>
    </a>
  );
}
