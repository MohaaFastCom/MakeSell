import "./globals.css";
export const metadata = { title: "BuildSell MVP", description: "Trouve des commerces sans site web." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fr"><body>{children}</body></html>;
}
