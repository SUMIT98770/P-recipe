import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "RecipeAI – Smart Recipe & Ingredient Assistant",
  description: "Instantly get full recipe details, ingredient quantities, cooking instructions, nutritional analysis, and grocery recommendations powered by AI.",
  keywords: ["RecipeAI", "AI cooking assistant", "smart recipe", "nutrition planner", "grocery recommendations", "cooking timeline"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
