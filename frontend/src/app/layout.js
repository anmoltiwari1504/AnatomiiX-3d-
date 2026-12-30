import "./globals.css";

export const metadata = {
  title: "AnatomiX 3D | Explore the Human Body. Understand Every Structure.",
  description:
    "AI-powered 3D human anatomy learning platform for BPT, physiotherapy, nursing, and medical students.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-bg-primary text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
