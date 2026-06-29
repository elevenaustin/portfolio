import "./globals.css";
import RefreshRedirect from '@/components/RefreshRedirect'

export const metadata = {
  title: "ELEVEN | Full Stack Developer & AI Product Builder",
  description: "ELEVEN is a Full Stack Developer specializing in AI-powered SaaS platforms, modern business websites, dashboards, automation, and scalable web applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <RefreshRedirect />
        {children}
        </body>
    </html>
  );
}