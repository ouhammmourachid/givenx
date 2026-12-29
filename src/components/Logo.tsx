import Image from "next/image";

/** GivenX wordmark. `variant="light"` is the white logo for dark grounds. */
export default function Logo({ variant, priority = false }: { variant: "light" | "dark"; priority?: boolean }) {
  return (
    <Image
      src={variant === "light" ? "/brand/givenx-white.png" : "/brand/givenx-dark.png"}
      alt="GivenX"
      width={108}
      height={40}
      loading={priority ? "eager" : "lazy"}
    />
  );
}
