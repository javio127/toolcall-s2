'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Loader2, Send, Bot, User, MapPin, Clock, Wind, AlertCircle } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  aqiData?: any
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I can help you check air quality in any city. Try asking "What\'s the air quality in Manila?" or "How polluted is Tokyo?"'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: input.trim() }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
        aqiData: data.aqi_data
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.'
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const getAQIStatus = (aqi: number): { status: string; color: string; bgColor: string } => {
    if (aqi <= 50) return { status: 'Good', color: 'text-green-600', bgColor: 'bg-green-100' }
    if (aqi <= 100) return { status: 'Moderate', color: 'text-yellow-600', bgColor: 'bg-yellow-100' }
    if (aqi <= 150) return { status: 'Unhealthy for Sensitive Groups', color: 'text-orange-600', bgColor: 'bg-orange-100' }
    if (aqi <= 200) return { status: 'Unhealthy', color: 'text-red-600', bgColor: 'bg-red-100' }
    if (aqi <= 300) return { status: 'Very Unhealthy', color: 'text-purple-600', bgColor: 'bg-purple-100' }
    return { status: 'Hazardous', color: 'text-red-800', bgColor: 'bg-red-200' }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg mb-4">
            <Bot className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
            AQI Chat Assistant
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Ask me about air quality in any city using natural language
          </p>
        </div>

        {/* Chat Interface */}
        <Card className="h-[600px] shadow-xl">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
            <CardTitle className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              Air Quality Assistant
            </CardTitle>
            <CardDescription>
              Powered by real-time air quality data
            </CardDescription>
          </CardHeader>
          
          <CardContent className="h-full flex flex-col p-0">
            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex items-start gap-3 max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className={message.role === 'user' ? 'bg-blue-500' : 'bg-gray-500'}>
                          {message.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
                        </AvatarFallback>
                      </Avatar>
                      <div className={`rounded-lg p-3 ${
                        message.role === 'user' 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-gray-100 text-gray-900'
                      }`}>
                        <p className="text-sm">{message.content}</p>
                        
                        {/* AQI Data */}
                        {message.aqiData && (
                          <div className="mt-3 p-3 bg-white rounded-lg border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold">{message.aqiData.location}</span>
                              <Badge className={`${getAQIStatus(message.aqiData.aqi).bgColor} ${getAQIStatus(message.aqiData.aqi).color}`}>
                                {getAQIStatus(message.aqiData.aqi).status}
                              </Badge>
                            </div>
                            <div className="text-center mb-2">
                              <div className="text-2xl font-bold">{message.aqiData.aqi}</div>
                              <div className="text-xs text-gray-500">Air Quality Index</div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-center">
                              <div className="p-2 bg-gray-50 rounded">
                                <div className="font-semibold">{message.aqiData.pollutants.pm25}</div>
                                <div className="text-xs text-gray-500">PM2.5</div>
                              </div>
                              <div className="p-2 bg-gray-50 rounded">
                                <div className="font-semibold">{message.aqiData.pollutants.pm10}</div>
                                <div className="text-xs text-gray-500">PM10</div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-gray-500">
                          <Bot className="w-4 h-4 text-white" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-gray-100 rounded-lg p-3">
                        <div className="flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin text-gray-600" />
                          <span className="text-sm text-gray-600">Getting air quality data...</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
            
            <Separator />
            
            {/* Input */}
            <div className="p-4">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  placeholder="Ask about air quality in any city..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                  className="flex-1"
                />
                <Button type="submit" disabled={loading || !input.trim()}>
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}