import Head from 'next/head'
import Navbar from '../components/Navbar'
import Feed from '../components/Feed'
import Sidebar from '../components/Sidebar'

export default function Home() {
  return (
    <>
      <Head>
        <title>GalaxyMC</title>
        <meta name="description" content="GalaxyMC hub" />
      </Head>
      <div className="min-h-screen bg-slate-100">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-12 gap-6">
          <section className="col-span-8">
            <h1 className="text-4xl font-bold mb-4">Posts Feed</h1>
            <Feed />
          </section>
          <aside className="col-span-4">
            <Sidebar />
          </aside>
        </main>
      </div>
    </>
  )
}
