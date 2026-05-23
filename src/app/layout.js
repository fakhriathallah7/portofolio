import { Anton, Montserrat } from "next/font/google";
import localFont from 'next/font/local';
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton", // Create a variable for Anton
});

console.log("Anton Font Object:", anton);

const hypik = localFont({
  src: "../fonts/Hypik.otf",
  variable: "--font-hypik", // This creates the CSS variable
});

export const metadata = {
  title: "Fakhri | AI Engineer & Developer",
  description: "Portfolio of Muhammad Fakhri Athallah",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* We apply the variable to the body */}
      <body className={`${anton.variable} ${hypik.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

