import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  icons: {"icon":"/dentistcareer.png"},

  title: "dentistcareer",
  description: 'Find your next dental career today.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div data-domain-logo="true" style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="dentistcareer.org home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/dentistcareer-brand.png" alt="" width="32" height="32" style={{objectFit:"contain"}} />dentistcareer.org</a></div>
        
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
