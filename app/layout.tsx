import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dospara Products × THIRDWAVE — 法人BTO見積システム',
  description: 'Corporate BTO Quotation System',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
