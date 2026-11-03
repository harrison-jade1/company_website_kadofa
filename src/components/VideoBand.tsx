"use client";

type VideoBandProps = {
  src: string;
  className?: string;
  overlayClassName?: string;
  children?: React.ReactNode;
};

export function VideoBand({
  src,
  className = "",
  overlayClassName = "bg-background/80",
  children,
}: VideoBandProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
      >
        <source src={src} type="video/mp4" />
      </video>
      <div className={`absolute inset-0 ${overlayClassName}`} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
