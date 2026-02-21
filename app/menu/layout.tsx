import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Full menu — Coffee Hub",
  description:
    "Our full menu: espresso, pour over, cold brew, single origin, pastries, and merch. Premium coffee and house-baked treats.",
};

export default function MenuLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
