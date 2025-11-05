import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AgilePay PSP - Transfer Fiat & Crypto',
  description: 'Modern PSP UI for fiat and cryptocurrency transfers',
  icons: [{ rel: 'icon', url: '/icon.svg' }]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-gray-200/80 sticky top-0 z-40 bg-white/80 backdrop-blur">
          <div className="container-responsive flex items-center justify-between py-4">
            <Link href="/" className="flex items-center gap-2">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="18" height="18" rx="4" className="fill-brand-600"/>
                <path d="M8 12h8M8 16h5M8 8h10" stroke="white" strokeWidth="1.7" strokeLinecap="round"/>
              </svg>
              <span className="text-lg font-semibold">AgilePay</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link href="/transfer" className="hover:text-brand-700">Transfer</Link>
              <Link href="/wallet" className="hover:text-brand-700">Wallet</Link>
              <Link href="/history" className="hover:text-brand-700">History</Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/transfer" className="btn-primary">New transfer</Link>
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-20 border-t border-gray-200/80">
          <div className="container-responsive py-8 text-sm text-gray-600 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <p>? {new Date().getFullYear()} AgilePay Inc.</p>
            <div className="flex gap-4">
              <Link href="/legal/terms" className="hover:text-gray-900">Terms</Link>
              <Link href="/legal/privacy" className="hover:text-gray-900">Privacy</Link>
              <a className="hover:text-gray-900" href="mailto:support@agilepay.app">Support</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
