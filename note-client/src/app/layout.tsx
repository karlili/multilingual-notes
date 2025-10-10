import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { verifySession } from "@/actions/session";

import LogoutButton from "@/components/account/LogoutButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Multilingual Notes",
  description: "Multilingual Notes",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isAuth, userEmail } = await verifySession();

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased `}
      >
        <div className="flex flex-col gap-5 p-5 ">
          <div className="flex place-content-between">
            <h1 className="text-4xl font-bold">Multilingual Notes</h1>
            {isAuth && (
              <div className="flex pl-5 gap-5 items-center ">
                <p className="text-sm">Logged in as {userEmail}</p>

                <LogoutButton />
              </div>
            )}
          </div>
          <div className="">{children}</div>
        </div>
      </body>
    </html>
  );
}
