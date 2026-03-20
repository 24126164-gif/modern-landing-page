import "./globals.css";
import { Inter } from "next/font/google";
import { Providers } from "./Providers";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {/* Bọc toàn bộ ứng dụng bằng Providers để có Dark/Light mode */}
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
