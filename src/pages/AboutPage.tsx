import { Helmet } from 'react-helmet-async';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>About Us | No2 Drainage Experts Atherstone CV9</title>
        <meta
          name="description"
          content="About No2 Drainage Experts — local 24/7 drainage specialists serving Atherstone (CV9), Nuneaton (CV10), and North Warwickshire with £0 call-out fees."
        />
        <link rel="canonical" href="https://no2experts.co.uk/about/" />
      </Helmet>

      <main className="mx-auto w-full max-w-4xl px-4 py-10">
        <h1 className="text-3xl font-bold">About No2 Drainage Experts</h1>

        <p className="mt-4 text-gray-700">
          We’re a dedicated drainage specialist business based in the Atherstone (CV9) area,
          providing 24/7 emergency drain unblocking, high-pressure water jetting, HD CCTV drain
          surveys, root cutting, and no-dig relining across Atherstone, Nuneaton (CV10), and
          North Warwickshire.
        </p>

        <div className="mt-6 space-y-3 text-gray-700">
          <p>• 24/7 rapid emergency response across CV9 &amp; CV10</p>
          <p>• £0 call-out charge with clear, fixed upfront quotes</p>
          <p>• Pay on completion and 28-day clear-drain guarantee</p>
        </div>

        <div className="mt-8">
          <a className="underline" href="/locations">
            See CV9 &amp; CV10 areas we cover
          </a>
        </div>
      </main>
    </div>
  );
}