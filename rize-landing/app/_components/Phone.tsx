import Image from "next/image";
import type { ReactNode } from "react";

/**
 * The phone chrome from the design: a bezel, a rounded screen, and one app
 * screenshot filling it. `children` is for anything that sits on top of the
 * screen, like the hero campfire or the moon glow.
 */
export function Phone({
  src,
  alt,
  sizes,
  className,
  priority = false,
  children,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={className ? `phone ${className}` : "phone"}>
      <div className="screen">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={95}
          priority={priority}
        />
        {children}
      </div>
    </div>
  );
}
