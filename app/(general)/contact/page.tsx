import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Title",
  description: "Contact Description",
  keywords: ["Contact Page", "Cesar", "Info", "..."],
};

export default function ContactPage() {
  return (
    <>
      <h1 className="text-7xl">Contact Page</h1>
    </>
  );
}
