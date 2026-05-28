import { Anton, Montserrat } from "next/font/google";
import localFont from 'next/font/local';
import "./globals.css";
 
const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});
 
const hypik = localFont({
  src: "../fonts/hypik.otf",
  variable: "--font-hypik",
});
 
export const metadata = {
  title: "Fakhri | AI Engineer & Developer",
  description: "Portfolio of Muhammad Fakhri Athallah",
};
 
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css"
        />
      </head>
      <body className={`${anton.variable} ${hypik.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}