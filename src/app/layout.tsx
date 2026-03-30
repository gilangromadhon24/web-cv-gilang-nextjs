import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  weight: ['300', '400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CV - Moch Gilang Romadhon',
  description:
    'CV dan Biodata Moch Gilang Romadhon — Mahasiswa Universitas Primakara yang berfokus pada Web Development dan Database.',
  keywords: ['CV', 'Gilang', 'Universitas Primakara', 'Web Development', 'Database'],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
