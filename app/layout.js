// app/layout.js
import "./globals.css";

export const metadata = {
  title: "Todo List",
  description: "A modern todo app with widget view",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
