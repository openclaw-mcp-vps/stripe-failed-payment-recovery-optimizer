export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium tracking-wide uppercase">
          For SaaS Founders &amp; Payment Ops
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Recover more failed payments with{" "}
          <span className="text-[#58a6ff]">smart retry logic</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Analyze your Stripe failed payment patterns, get ML-driven retry schedules, and send the right dunning email at the right time — automatically.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors duration-150 text-base"
        >
          Start Recovering Payments — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required to start. Cancel anytime.</p>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { stat: "Up to 40%", label: "more payments recovered with optimized retry timing" },
            { stat: "3 min", label: "to connect your Stripe account and get insights" },
            { stat: "10+ templates", label: "dunning emails tailored to each failure reason" }
          ].map((item) => (
            <div key={item.stat} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl font-bold text-[#58a6ff] mb-1">{item.stat}</div>
              <div className="text-sm text-[#8b949e]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple, flat pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <div className="text-sm text-[#58a6ff] font-medium uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stop losing revenue to failed payments</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Stripe webhook integration",
              "ML-driven retry schedule recommendations",
              "Failure reason analysis & reporting",
              "10+ customizable dunning email templates",
              "Payment recovery metrics dashboard",
              "Unlimited failed payment events",
              "Email support"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors duration-150 text-base"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does it connect to Stripe?",
              a: "You register a Stripe webhook endpoint in your Stripe dashboard pointing to our API. We instantly start receiving and analyzing your failed payment events — no code changes needed."
            },
            {
              q: "How are retry schedules determined?",
              a: "We analyze historical failure reasons (insufficient funds, card expired, do-not-honor, etc.) and apply timing patterns that maximize recovery probability for each failure type, based on aggregated industry data."
            },
            {
              q: "Can I customize the dunning email templates?",
              a: "Yes. Every template is fully editable. We provide 10+ starting templates matched to specific failure reasons, and you can tailor the copy, branding, and send timing to fit your product."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Stripe Failed Payment Recovery Optimizer. All rights reserved.
      </footer>
    </main>
  )
}
