import type { NextPage } from 'next'
import Head from 'next/head'
import ChatInterface from '@/components/ChatInterface'

const ChatPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>AQI Chat Assistant - Natural Language Air Quality</title>
        <meta name="description" content="Ask about air quality in any city using natural language" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <ChatInterface />
    </>
  )
}

export default ChatPage
