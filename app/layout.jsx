import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { assetPath } from "@/lib/basePath";

export const metadata = { title: "Happy Games | Tracker", description: "Estatísticas e comunidade gamer" };

export default function Layout({ children }) {
  return <html lang="pt-BR">
    <head>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Titillium+Web:wght@400;600;700&display=swap" />
      <link rel="stylesheet" href={assetPath("/icons/all.min.css")} />
    </head>
    <body className="flex min-h-screen flex-col bg-happy-dark font-sans text-zinc-100 antialiased">
      <Navbar />
      <div className="min-w-0 flex-1">{children}</div>
      <Footer />
    </body>
  </html>;
}
