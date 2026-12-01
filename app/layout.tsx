import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://madume-farm.the-tasseoma-1204.chatgpt.site'),
  title: "Madume Farm | Fresh Produce in Marondera, Zimbabwe",
  description: "Vegetables, fruit, root crops and grains from Madume Farm in Marondera, Zimbabwe. Explore our produce and request a wholesale quotation.",
  openGraph: {title:'Madume Farm — Growing Quality. Harvesting Excellence.',description:'Fresh produce and wholesale enquiries. Marondera, Zimbabwe.',images:['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=85']},
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'LocalBusiness',name:'Madume Farm',address:{'@type':'PostalAddress',addressLocality:'Marondera',addressCountry:'ZW'}})}}/></body>
    </html>
  );
}
