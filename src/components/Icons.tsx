export type IconName =
  | "chicken"
  | "burger"
  | "wrap"
  | "fries"
  | "drink"
  | "bread"
  | "sauce"
  | "phone"
  | "scooter"
  | "pin"
  | "map"
  | "flame";

type IconProps = {
  name: IconName;
  className?: string;
  style?: React.CSSProperties;
};

const commonProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function ChickenGlyph() {
  return (
    <>
      <circle cx="10.4" cy="6.6" r="3.6" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="7" r="3.9" fill="currentColor" stroke="none" />
      <circle cx="12.3" cy="9.8" r="3.4" fill="currentColor" stroke="none" />
      <path d="M9.6 12.4h4.8l-0.9 4.6h-3z" fill="currentColor" stroke="none" />
      <circle cx="11.6" cy="18.6" r="1.8" fill="currentColor" stroke="none" />
    </>
  );
}

function BurgerGlyph() {
  return (
    <>
      <path d="M4 9.6a8 4.6 0 0 1 16 0z" fill="currentColor" stroke="none" />
      <rect x="3.4" y="10.6" width="17.2" height="2.4" rx="1.2" fill="currentColor" stroke="none" />
      <rect x="3.4" y="13.6" width="17.2" height="2" rx="1" fill="currentColor" stroke="none" />
      <path
        d="M3.2 16.4h17.6v1.4a2.6 2.6 0 0 1-2.6 2.6H5.8a2.6 2.6 0 0 1-2.6-2.6z"
        fill="currentColor"
        stroke="none"
      />
    </>
  );
}

function WrapGlyph() {
  return (
    <>
      <path
        d="M3.6 12.6c0-3.6 3.3-7.1 9-7.1h5.6c1.1 0 2 .9 2 2 0 6-4.7 11.6-11.3 11.6-3.2 0-5.3-2.8-5.3-6.5z"
        fill="currentColor"
        stroke="none"
      />
      <line x1="8.4" y1="9.4" x2="12.4" y2="13.4" stroke="currentColor" strokeOpacity="0.35" strokeWidth={1.4} />
      <line x1="6.8" y1="12.6" x2="10.2" y2="16" stroke="currentColor" strokeOpacity="0.35" strokeWidth={1.4} />
    </>
  );
}

function FriesGlyph() {
  return (
    <>
      <path
        d="M5.5 8.2h13l-1.8 11a2 2 0 0 1-2 1.7H9.3a2 2 0 0 1-2-1.7l-1.8-11z"
        fill="currentColor"
        stroke="none"
      />
      <rect x="5" y="6.8" width="14" height="2" rx="0.6" fill="currentColor" stroke="none" />
      <rect x="8" y="3.8" width="1.5" height="3.2" fill="currentColor" stroke="none" />
      <rect x="10.3" y="3" width="1.5" height="4" fill="currentColor" stroke="none" />
      <rect x="12.7" y="3.4" width="1.5" height="3.6" fill="currentColor" stroke="none" />
      <rect x="15" y="4" width="1.5" height="3" fill="currentColor" stroke="none" />
    </>
  );
}

function DrinkGlyph() {
  return (
    <>
      <path
        d="M7.3 8.4h9.4l-1.1 10.8a2 2 0 0 1-2 1.8h-3.2a2 2 0 0 1-2-1.8L7.3 8.4z"
        fill="currentColor"
        stroke="none"
      />
      <path
        d="M8.6 8.4l1.1-3.6a1 1 0 0 1 1-.7h2.6a1 1 0 0 1 1 .7l1.1 3.6z"
        fill="currentColor"
        stroke="none"
      />
      <rect
        x="13.5"
        y="1.8"
        width="1.8"
        height="5.2"
        rx="0.9"
        fill="currentColor"
        stroke="none"
        transform="rotate(28 14.4 4.4)"
      />
    </>
  );
}

function BreadGlyph() {
  return (
    <>
      <ellipse cx="12" cy="13.6" rx="8.2" ry="4.6" fill="currentColor" stroke="none" />
      <line x1="7.6" y1="10.4" x2="9.8" y2="13.6" stroke="currentColor" strokeOpacity="0.5" strokeWidth={1.6} strokeLinecap="round" />
      <line x1="11" y1="9.4" x2="13" y2="12.6" stroke="currentColor" strokeOpacity="0.5" strokeWidth={1.6} strokeLinecap="round" />
      <line x1="14.4" y1="10.4" x2="16.4" y2="13.6" stroke="currentColor" strokeOpacity="0.5" strokeWidth={1.6} strokeLinecap="round" />
    </>
  );
}

function SauceGlyph() {
  return (
    <>
      <path d="M5 11c0 3.9 3.1 6.2 7 6.2s7-2.3 7-6.2H5z" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="11" rx="7" ry="1.6" fill="currentColor" fillOpacity="0.55" stroke="none" />
      <circle cx="10" cy="6.4" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="13.6" cy="5.6" r="1.3" fill="currentColor" stroke="none" />
    </>
  );
}

function PhoneGlyph() {
  return (
    <path d="M20.5 15.3v2.6a1.7 1.7 0 0 1-1.9 1.7 16.6 16.6 0 0 1-7.2-2.6 16.3 16.3 0 0 1-5-5 16.6 16.6 0 0 1-2.6-7.3A1.7 1.7 0 0 1 5.5 2.9h2.6a1.7 1.7 0 0 1 1.7 1.4c.1.8.3 1.6.6 2.4a1.7 1.7 0 0 1-.4 1.8l-1.1 1.1a13.4 13.4 0 0 0 5 5l1.1-1.1a1.7 1.7 0 0 1 1.8-.4c.8.3 1.6.5 2.4.6a1.7 1.7 0 0 1 1.3 1.6z" />
  );
}

function ScooterGlyph() {
  return (
    <>
      <circle cx="6" cy="18" r="2.2" />
      <circle cx="17.5" cy="18" r="2.2" />
      <path d="M6 18h5.2l2.6-6H17" />
      <path d="M9 12h3.4l2 3.2h2.7" />
      <rect x="15.6" y="7.6" width="3.6" height="3.4" rx="0.8" />
    </>
  );
}

function PinGlyph() {
  return (
    <>
      <path d="M20 10.4c0 6.2-8 11.6-8 11.6s-8-5.4-8-11.6a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10.4" r="2.7" />
    </>
  );
}

function MapGlyph() {
  return (
    <>
      <polygon points="2 6.5 2 20.5 8.5 17.5 15.5 20.5 22 17.5 22 3.5 15.5 6.5 8.5 3.5 2 6.5" />
      <line x1="8.5" y1="3.5" x2="8.5" y2="17.5" />
      <line x1="15.5" y1="6.5" x2="15.5" y2="20.5" />
    </>
  );
}

function FlameGlyph() {
  return (
    <path d="M12 3.2c2 2.8 4.8 4.9 4.8 8.6a4.8 4.8 0 1 1-9.6 0c0-1 .3-1.9.7-2.7-.1 1.3.8 1.9 1.6 1.9.9 0 1.4-.8.9-1.7-1-1.7.1-4.1 1.6-6.1z" />
  );
}

const glyphs: Record<IconName, () => React.ReactElement> = {
  chicken: ChickenGlyph,
  burger: BurgerGlyph,
  wrap: WrapGlyph,
  fries: FriesGlyph,
  drink: DrinkGlyph,
  bread: BreadGlyph,
  sauce: SauceGlyph,
  phone: PhoneGlyph,
  scooter: ScooterGlyph,
  pin: PinGlyph,
  map: MapGlyph,
  flame: FlameGlyph,
};

export function Icon({ name, className, style }: IconProps) {
  const Glyph = glyphs[name];
  return (
    <svg {...commonProps} className={className} style={style} aria-hidden="true">
      <Glyph />
    </svg>
  );
}
