import Link from "next/link";
import "katex/dist/katex.min.css";
import "./globals.css";

export const metadata = {
  title: "Term Notes LMS",
  description: "Year 3, Term 1 course notes with module quizzes and final tests.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <Link href="/" className="brand">
            <span className="brand-mark">◆</span> Term Notes
          </Link>
          <span className="topbar-sub">Western Engineering · Year 3 · Fall</span>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
