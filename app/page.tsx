import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      <section className="container-responsive py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Move money across the world ? fiat and crypto
            </h1>
            <p className="mt-5 text-lg text-gray-600">
              A single interface to send, receive, and settle in 50+ fiat currencies and 20+ crypto networks. Fast, transparent, and compliant by design.
            </p>
            <div className="mt-8 flex gap-3">
              <Link href="/transfer" className="btn-primary">Start transfer</Link>
              <a href="#features" className="btn-ghost">Explore features</a>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div className="card p-4">
                <p className="font-semibold text-gray-900">Real-time FX & network fees</p>
                <p>Transparent quotes before you send</p>
              </div>
              <div className="card p-4">
                <p className="font-semibold text-gray-900">Compliance built-in</p>
                <p>KYC, KYB, travel rule ready</p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-lg bg-brand-50 border border-brand-100">
                <p className="text-gray-700">Available balance</p>
                <p className="text-2xl font-bold mt-2">$128,920.24</p>
                <p className="text-xs text-gray-500 mt-1">USD Wallet</p>
              </div>
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <p className="text-gray-700">Crypto balance</p>
                <p className="text-2xl font-bold mt-2">3.42 BTC</p>
                <p className="text-xs text-gray-500 mt-1">Bitcoin (L1)</p>
              </div>
            </div>
            <div className="mt-6">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Last 30 days volume</span>
                <span className="font-semibold text-gray-900">$2.3M</span>
              </div>
              <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-brand-500"></div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <Link href="/transfer" className="btn-primary">New transfer</Link>
              <Link href="/wallet" className="btn-ghost">View wallets</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-gray-50 border-t border-b border-gray-200/80">
        <div className="container-responsive py-16 grid md:grid-cols-3 gap-6">
          {[{
            title: 'Global fiat rails', desc: 'SWIFT, SEPA, ACH with same-day settlement'
          }, {
            title: 'Crypto networks', desc: 'BTC, ETH, Polygon, Solana, Tron and more'
          }, {
            title: 'Treasury & FX', desc: 'Convert across currencies with live quotes'
          }].map((f) => (
            <div key={f.title} className="card p-6">
              <p className="font-semibold">{f.title}</p>
              <p className="text-gray-600 mt-2 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-responsive py-16">
        <div className="card p-6 md:p-8">
          <div className="md:flex items-center justify-between gap-6">
            <div>
              <p className="text-xl font-semibold">Ready to move funds?</p>
              <p className="text-gray-600">Create a transfer in under 60 seconds.</p>
            </div>
            <Link href="/transfer" className="btn-primary mt-4 md:mt-0">Create transfer</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
