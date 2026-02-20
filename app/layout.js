import "./globals.css";

export const metadata = {
  title: "PostingApp",
  description: "A social media posting platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
