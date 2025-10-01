import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const Home: NextPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Head>
        <title>Next.js App</title>
        <meta name="description" content="A beautiful Next.js application" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            Welcome to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Next.js
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            A modern React framework for building fast, scalable web applications with the best developer experience.
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/aqi">
              <Button size="lg" className="font-semibold">
                Try AQI Buddy
              </Button>
            </Link>
            <Link href="/chat">
              <Button variant="outline" size="lg" className="font-semibold">
                Chat Assistant
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="hover:shadow-xl transition duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <CardTitle className="flex items-center gap-2">
                Lightning Fast
                <Badge variant="secondary">New</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Built-in performance optimizations and automatic code splitting for the best user experience.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <CardTitle>Developer Ready</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                TypeScript support, ESLint integration, and hot reloading for productive development.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                </svg>
              </div>
              <CardTitle>Production Ready</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Optimized builds, static generation, and server-side rendering for any scale.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to build something amazing?</h2>
          <p className="text-xl mb-8 opacity-90">
            Start your Next.js journey today and create beautiful, fast web applications.
          </p>
          <Button size="lg" variant="secondary" className="font-semibold">
            Start Building
          </Button>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>&copy; 2024 Next.js App. Built with ❤️ using Next.js, Tailwind CSS, and shadcn/ui.</p>
        </div>
      </footer>
    </div>
  )
}

export default Home
