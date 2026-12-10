import Image from "next/image";
import Link from "next/link";

/**
 * FD monogram beside the wordmark. The artwork is white; on light
 * backgrounds it is inverted to black so there is only one source file.
 */
export default function Logo({ light }: { light: boolean }) {
  const tone = light ? "" : "invert";
  return (
    <Link
      href="/"
      aria-label="The Fashion District, home"
      className="flex shrink-0 items-center gap-3 sm:gap-4"
    >
      <Image
        src="/brand/fd-mark.png"
        alt=""
        width={195}
        height={201}
        priority
        className={`h-8 w-auto transition-[filter] duration-500 lg:h-10 ${tone}`}
      />
      <span
        aria-hidden
        className={`h-7 w-px transition-colors duration-500 lg:h-8 ${
          light ? "bg-paper/30" : "bg-ink/20"
        }`}
      />
      <Image
        src="/brand/fd-wordmark.png"
        alt=""
        width={382}
        height={78}
        priority
        className={`h-[17px] w-auto transition-[filter] duration-500 lg:h-[21px] ${tone}`}
      />
    </Link>
  );
}
