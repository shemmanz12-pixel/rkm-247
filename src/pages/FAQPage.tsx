import { Helmet } from 'react-helmet-async';

export default function FAQPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>FAQs | No2 Drainage Experts Atherstone CV9</title>
        <meta
          name="description"
          content="Frequently asked questions about No2 Drainage Experts in Atherstone (CV9), Nuneaton (CV10), and North Warwickshire. Get answers on drain unblocking, CCTV surveys, and pricing."
        />
        <link rel="canonical" href="https://no2experts.co.uk/faq/" />
      </Helmet>
      <main className="mx-auto w-full max-w-4xl px-4 py-10">
        <h1 className="text-3xl font-bold">FAQs</h1>

        <div className="mt-6 space-y-6 text-gray-700">
          <div>
            <h2 className="text-xl font-semibold">Do you offer 24/7 emergency drain unblocking?</h2>
            <p className="mt-2">
              Yes — we provide 24/7 emergency drain unblocking, high-pressure water jetting, and internal blockage clearance across Atherstone (CV9), Nuneaton (CV10), and surrounding villages. Call 01827 802163 and we’ll dispatch an engineer immediately.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">Do you charge a call out fee?</h2>
            <p className="mt-2">
              No — we operate with a £0 call-out charge. You receive a clear, fixed upfront quote before any work starts, and you only pay on completion once the blockage is cleared.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">What areas do you cover?</h2>
            <p className="mt-2">
              We cover Atherstone (CV9), Nuneaton (CV10), and surrounding North Warwickshire towns and villages. See our locations page for the full list.
            </p>
            <a className="mt-2 inline-block underline" href="/locations">
              Browse CV9 &amp; CV10 service areas
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}