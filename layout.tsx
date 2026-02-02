import "./globals.css";
import Header from "./components/Header";

export const metadata = {
  title: "Huwiya – Clothes that tell your story",
  description: "Minimal Egyptian clothing brand focused on identity.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <Header />
        {children}
      </body>
    </html>
  );
}
