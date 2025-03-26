import type { Metadata } from "next";
import { instrumentSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alexis Ortega",
  description: "Alexis Ortega - Full Stack Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${instrumentSans.className} antialiased flex flex-col items-center`}
      >
        {children}
      </body>
    </html>
  );
}
