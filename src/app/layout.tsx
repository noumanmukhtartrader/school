import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans bg-gray-100">
        {/* Navbar */}
        <header className="bg-green-600 text-white p-4 flex justify-between">
          <h1 className="text-xl font-bold">Harward School</h1>
          <nav className="flex gap-6">
            <Link href="/">Home</Link>
            <Link href="/courses">Courses</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        {/* Main */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-green-600 text-white text-center p-4 mt-10">
          © 2025 Harward School. All Rights Reserved.
        </footer>
      </body>
    </html>
  );
}
