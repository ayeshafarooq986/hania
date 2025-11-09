import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayesha Portfolio",
  description: "Simple Portfolio Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 font-sans flex flex-col min-h-screen">
        {/* 🔹 Navbar */}
        <nav className="bg-blue-600 text-white flex justify-between items-center px-8 py-4 shadow-md">
          {/* Left side - Links */}
          <div className="space-x-8 text-lg font-medium">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <Link href="/about" className="hover:underline">
              About
            </Link>
            <Link href="/contact" className="hover:underline">
              Contact
            </Link>
          </div>

          {/* Right side - Picture */}
          <img
            src="img.jpg"
            alt="Ayesha"
            className="w-12 h-12 rounded-full border-2 border-white object-cover"
          />
        </nav>

        {/* 🔹 Page Content */}
        <main className="flex-grow p-10">{children}</main>

        {/* 🔹 Footer */}
        <footer className="bg-blue-600 text-white text-center py-6 mt-10">
          <div className="flex justify-center gap-6 mb-3 text-2xl">
            <a href="facebook" target="_blank" rel="noopener noreferrer">
              🌐
            </a>
            <a href="" target="_blank" rel="noopener noreferrer">
              📸
            </a>
            <a href="linkedin" target="_blank" rel="linkedin">
              💼
            </a>
            <a href="github" target="_blank" rel="noopener noreferrer">
              💻
            </a>
          </div>
          <p>© {new Date().getFullYear()} Ayesha Portfolio. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
