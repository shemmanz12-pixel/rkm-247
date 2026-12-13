import { Helmet } from 'react-helmet-async';

export default function AreasPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>Areas We Cover | No2 Drainage Experts Atherstone CV9</title>
        <meta
          name="description"
          content="Discover all the areas covered by No2 Drainage Experts. Serving Atherstone (CV9), Nuneaton (CV10), and surrounding North Warwickshire villages 24/7."
        />
        <link rel="canonical" href="https://no2experts.co.uk/areas/" />
      </Helmet>
      <main className="mx-auto w-full max-w-4xl px-4 py-10">
        <h1 className="text-3xl font-bold">Areas We Cover</h1>
        <p className="mt-4 text-gray-700">
          We provide 24/7 drain unblocking, high-pressure jetting, and CCTV drain surveys across
          Atherstone (CV9), Nuneaton (CV10), and surrounding North Warwickshire villages. Visit the
          Locations page for a full list of towns and villages we serve.
        </p>

        <div className="mt-6">
          <a className="underline" href="/locations">
            Browse CV9 &amp; CV10 service areas
          </a>
        </div>
      </main>
    </div>
  );
}