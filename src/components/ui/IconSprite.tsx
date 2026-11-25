export type SpriteIconName =
  | "map-pin"
  | "phone"
  | "siren"
  | "shield-check"
  | "check-circle"
  | "external-link"
  | "bed"
  | "sparkles"
  | "stethoscope"
  | "calendar"
  | "clock"
  | "arrow-right";

export function SpriteIcon({
  name,
  className = "h-4 w-4",
}: {
  name: SpriteIconName;
  className?: string;
}) {
  return (
    <svg aria-hidden="true" className={className}>
      <use href={`/icons/sprite.svg#hc-i-${name}`} />
    </svg>
  );
}
