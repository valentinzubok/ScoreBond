import type { Metadata } from "next";
import { WalletProvider } from "@/components/WalletProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScoreBond",
  description:
    "A service guarantee: validators score each delivery against a fixed rubric and the contract pays the bond to whoever the total names. GenLayer Studio Dev (chain 61997).",
  icons: { icon: `${process.env.NEXT_BASE_PATH || ""}/logo.png` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <WalletProvider>{children}</WalletProvider>
      </body>
    </html>
  );
}
