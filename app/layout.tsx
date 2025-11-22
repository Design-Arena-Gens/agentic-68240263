export const metadata = {
  title: "Daily Instagram Agent",
  description: "Auto-generate and post daily content to Instagram",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Helvetica Neue", Arial, "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
          color: "#111827",
          background: "#f8fafc",
          margin: 0,
        }}
      >
        {children}
      </body>
    </html>
  );
}

