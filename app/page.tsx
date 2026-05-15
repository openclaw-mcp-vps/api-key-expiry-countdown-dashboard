export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          API Security · DevOps
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Never Let an API Key Expire Again
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Visual countdown timers for every API key in your stack. Get automated renewal reminders and rotation scheduling before keys go dark.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors duration-200"
        >
          Start for $19/mo
        </a>
        <div className="mt-10 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
            <span className="text-xs text-[#8b949e] ml-2">API Key Dashboard</span>
          </div>
          <div className="space-y-3">
            {[
              { name: "Stripe Live Key", days: 3, status: "critical" },
              { name: "AWS Access Key", days: 14, status: "warning" },
              { name: "GitHub Token", days: 42, status: "ok" },
              { name: "SendGrid API", days: 89, status: "ok" }
            ].map((key) => (
              <div key={key.name} className="flex items-center justify-between bg-[#0d1117] rounded-lg px-4 py-3">
                <span className="text-sm text-[#c9d1d9]">{key.name}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-[#8b949e]">{key.days}d left</span>
                  <span className={`w-2 h-2 rounded-full ${
                    key.status === "critical" ? "bg-red-500" :
                    key.status === "warning" ? "bg-yellow-500" : "bg-green-500"
                  }`}></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">Pro</div>
          <div className="text-4xl font-bold text-white mb-1">$19<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay ahead of expirations.</p>
          <ul className="space-y-3 mb-8">
            {[
              "Unlimited API key tracking",
              "Real-time countdown timers",
              "Email & Slack renewal alerts",
              "Rotation scheduling",
              "Encrypted key metadata storage",
              "Major provider auto-discovery"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff]">✓</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does API key discovery work?",
              a: "Connect your cloud providers via OAuth or read-only API tokens. We scan for keys across AWS IAM, GitHub, Stripe, SendGrid, and more — no manual entry required."
            },
            {
              q: "Is my key data secure?",
              a: "We store only metadata (name, expiry date, provider) — never the actual key values. All data is encrypted at rest using AES-256."
            },
            {
              q: "How early will I get notified before a key expires?",
              a: "You set the thresholds. Default alerts fire at 30, 14, 7, and 1 day before expiry. Customize per key or per team."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
