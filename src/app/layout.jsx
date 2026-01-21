import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400" , '700' , '900'],
});

export const metadata = {
  title: "Dinarista | The Currency Edition",
  description: "Daily exchange rates for LYD.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          ${playfair.variable} 
          antialiased 
          bg-[#050505] 
          text-[#e1e1e1]
          selection:bg-white selection:text-black
        `}
      >
        
        {children}
      </body>
    </html>
  );
}