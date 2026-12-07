import "./globals.css";

export const metadata = {
  title: "FlimFlix — Find your next favorite",
  description: "Discover trending films and get recommendations based on movies you love.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem("flimflix-theme");
            if (theme === "dark" || theme === "light") document.documentElement.dataset.theme = theme;
          } catch {}
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
