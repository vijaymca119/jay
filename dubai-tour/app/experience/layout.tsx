import type { Metadata } from "next";
import Header from "../../src/components/Header";

export const metadata: Metadata = {
  title: "Dubai: Burj Khalifa Level 124 and 125 Ticket",
  description: "Experience the magic of Dubai",
};

export default function ExperienceLayout({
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