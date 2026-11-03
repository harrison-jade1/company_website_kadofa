import Image from "next/image";

/**
 * Face-focused frame — same head-and-shoulders crop as Kevin for every
 * decision-maker portrait (no full-body / waist-up shots).
 */
export const TEAM_PORTRAIT_ASPECT = "aspect-[3/4]" as const;

type TeamPortraitProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  rounded?: string;
  imageClassName?: string;
};

export function TeamPortrait({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  rounded = "rounded-2xl",
  imageClassName = "object-[center_12%]",
}: TeamPortraitProps) {
  return (
    <div
      className={`relative ${TEAM_PORTRAIT_ASPECT} w-full overflow-hidden border border-line ${rounded} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${imageClassName}`}
      />
    </div>
  );
}
