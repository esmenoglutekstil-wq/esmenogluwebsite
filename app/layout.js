export const metadata = {
  title: "Esmenoglu Website",
  description: "Hello World Next.js app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
