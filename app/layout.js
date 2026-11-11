import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: {
    default: "Custom Apps & Automation",
    template: "%s | Custom Apps & Automation",
  },
  description:
    "Custom apps, dashboards and automations for small businesses and workshops.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <header className="border-b">
          <nav className="max-w-3xl mx-auto p-4 flex gap-6">
            <Link href="/" className="font-bold">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        {children}
        <footer className="border-t mt-12">
          <p className="max-w-3xl mx-auto p-4 text-sm opacity-70">
            Custom apps and automation for small businesses.
          </p>
        </footer>
      </body>
    </html>
  );
}