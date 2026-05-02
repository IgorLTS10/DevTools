import type { Metadata } from "next";
import "./globals.css";
import styles from "./layout.module.css";
import Sidebar from "@/components/Sidebar/Sidebar";

export const metadata: Metadata = {
  title: "DevTools Dashboard — Developer Utilities",
  description:
    "A collection of essential developer tools in one place: JSON ↔ CSV converter, Base64 encoder, text diff, regex tester, code formatter and more.",
  keywords: ["devtools", "developer tools", "json", "csv", "base64", "diff", "regex", "code formatter"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className={styles.layoutWrapper}>
          <Sidebar />
          <main className={styles.mainContent}>{children}</main>
        </div>
      </body>
    </html>
  );
}
