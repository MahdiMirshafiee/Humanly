import Image from "next/image";
export function Logo({ name, size = 42 }: { name?: string; size?: number }) {
  return (
    <span className="logo flex items-center gap-2">
      <Image
        src="/mark.svg"
        alt={name ? "" : "Humanly"}
        width={size}
        height={size}
      />
      {name}
    </span>
  );
}
