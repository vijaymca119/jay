import type { Metadata } from "next";
import Header from "../../src/components/Header";

export const metadata: Metadata = {
  title: "Search Results - Dubai Tour",
  description: "Find the best activities in Dubai",
};

export default function SearchLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}