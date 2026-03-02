import { Metadata } from "next";


export const metadata: Metadata = {
 title: 'SEO Title',
 description: 'SEO Description',
 keywords: ['About Page', "Cesar", "Info", "..."]
};

export default function AboutPage() {
    return(
        <>
      <h1 className="text-7xl">About Page</h1>
    </>
    )
}