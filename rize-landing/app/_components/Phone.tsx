import Image from "next/image";

export function Phone({
  src,
  alt,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="ph">
      <div className="phone">
        <span className="b b1" />
        <span className="b b2" />
        <span className="b b3" />
        <span className="b b4" />
        <div className="screen">
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
        </div>
      </div>
    </div>
  );
}
