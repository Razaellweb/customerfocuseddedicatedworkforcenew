import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "metrixx",
  description: "metrixx empowers saas, ai, and api-driven companies with real-time metering, dynamic pricing, entitlement management, and seamless stripe billing. built for scalability with developer sdks, intuitive dashboards, and global compliance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
