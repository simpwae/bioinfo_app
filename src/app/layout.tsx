import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ToxicoKG — Toxicology Knowledge Graph",
  description:
    "Interactive report for ToxicoKG: a large-scale multi-source biomedical knowledge graph integrating chemical, gene, protein, disease, and side-effect data.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen`}>
        <Navbar />
        <main className="pt-16">{children}</main>
        <footer className="border-t border-slate-800 mt-24 py-8 text-center text-slate-500 text-sm">
          <p>
            ToxicoKG &mdash; Built with CTD, STRING, UniProt, SIDER, GO, ChEMBL
            &amp; ChEBI
          </p>
          <p className="mt-1">
            Bioinformatics Pipeline Report &middot; April 2026
          </p>
        </footer>
      </body>
    </html>
  );
}
