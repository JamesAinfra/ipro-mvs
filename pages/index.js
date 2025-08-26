import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>iPro.tech.io | Masterpiece-Grade Tech</title>
        <meta name="description" content="Hand-picked talent. Masterpiece-grade outcomes. The sharpest turnaround in the industry." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
        <section className="flex flex-col items-center justify-center text-center px-4 py-24">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-500">
            iPro.tech.io
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
            <span className="block font-semibold">Masterpiece-Grade Tech.</span>
            <span className="block font-semibold">Sharper Turnaround.</span>
            <span className="block font-semibold">Proven.</span>
          </p>

          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Your project, executed by our hand-picked team of elite specialists. 
            Where vision meets execution velocity.
          </p>

          <button className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 px-8 py-4 rounded-lg text-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-2xl">
            GET A PROPOSAL IN 24H
          </button>
        </section>
      </main>
    </>
  );
}
