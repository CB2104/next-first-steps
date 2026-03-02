import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing Title",
  description: "Pricing Description",
  keywords: ["Pricing Page", "Cesar", "Info", "..."],
};

export default function PricingPage() {
  return (
    <>
      <h1 className="text-7xl">Pricing Page</h1>
    </>
  );
}
