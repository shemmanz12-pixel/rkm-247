import { Helmet } from 'react-helmet-async';

export default function ReviewsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>Customer Reviews | No2 Drainage Experts Atherstone CV9</title>
        <meta
          name="description"
          content="Read customer feedback for No2 Drainage Experts, serving Atherstone (CV9), Nuneaton (CV10), and North Warwickshire with 24/7 drain unblocking and CCTV drain surveys."
        />
        <link rel="canonical" href="https://no2experts.co.uk/reviews/" />
      </Helmet>
      <main className="mx-auto w-full max-w-4xl px-4 py-10">
        <h1 className="text-3xl font-bold">Customer Reviews</h1>

        <p className="mt-4 text-gray-700">
          We’re proud of the feedback we receive from homeowners, landlords, and businesses across
          Atherstone (CV9), Nuneaton (CV10), and surrounding North Warwickshire villages.
        </p>

        <div className="mt-6 space-y-3 text-gray-700">
          <p>• Fast 60–90 minute response and clear upfront pricing</p>
          <p>• Clean, tidy drain unblocking, water jetting, and HD CCTV surveys</p>
          <p>• £0 call-out charge and pay on completion</p>
        </div>

        <div className="mt-8 space-x-4">
          <a className="underline" href="/#reviews">
            Read customer feedback
          </a>
          <a className="underline" href="/locations">
            CV9 &amp; CV10 areas we cover
          </a>
        </div>
      </main>
    </div>
  );
}