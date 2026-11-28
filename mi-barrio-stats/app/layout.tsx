import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mi Barrio Stats · Partido de Tigre y GBA Norte",
  description:
    "Dashboard interactivo con indicadores sociodemográficos del Partido de Tigre y el GBA Norte, basado en el Censo 2022 de INDEC.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}