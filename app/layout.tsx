import "./globals.css";
export const metadata = { title: "MakeSell", description: "Trouve des commerces sans site web." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fr"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700&display=swap" /></head><body>{children}</body></html>;
}
