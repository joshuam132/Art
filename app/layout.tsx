import "./globals.css";
export const metadata = { title: "Dawati Buddy", description: "A little study and work companion for your desk." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
