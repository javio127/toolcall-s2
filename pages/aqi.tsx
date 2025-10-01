import type { NextPage } from 'next'
import Head from 'next/head'
import AQIBuddy from '@/components/AQIBuddy'

const AQIPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>AQI Buddy - Air Quality Information</title>
        <meta name="description" content="Get real-time air quality information for any city" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <AQIBuddy />
      </main>
    </>
  )
}

export default AQIPage
