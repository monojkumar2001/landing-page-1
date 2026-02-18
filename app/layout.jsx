import "./globals.css";

export const metadata = {
  title: "Royel Nobel - ১০০% কটন প্রিমিয়াম ট্রাউজা",
  description: "১০০% কটন প্রিমিয়াম ট্রাউজা👖আরাম ও ফ্যাশন হবে এবার একসাথে😎",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body className="antialiased">{children}</body>
    </html>
  );
}
