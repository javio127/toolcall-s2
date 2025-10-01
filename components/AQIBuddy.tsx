'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Loader2, MapPin, Clock, Wind, Search, AlertCircle } from 'lucide-react'

interface AQIData {
  location: string
  aqi: number
  status: string
  pollutants: {
    pm25: number
    pm10: number
  }
  last_updated: string
}

const getAQIStatus = (aqi: number): { status: string; color: string; bgColor: string } => {
  if (aqi <= 50) return { status: 'Good', color: 'text-green-600', bgColor: 'bg-green-100' }
  if (aqi <= 100) return { status: 'Moderate', color: 'text-yellow-600', bgColor: 'bg-yellow-100' }
  if (aqi <= 150) return { status: 'Unhealthy for Sensitive Groups', color: 'text-orange-600', bgColor: 'bg-orange-100' }
  if (aqi <= 200) return { status: 'Unhealthy', color: 'text-red-600', bgColor: 'bg-red-100' }
  if (aqi <= 300) return { status: 'Very Unhealthy', color: 'text-purple-600', bgColor: 'bg-purple-100' }
  return { status: 'Hazardous', color: 'text-red-800', bgColor: 'bg-red-200' }
}

export default function AQIBuddy() {
  const [city, setCity] = useState('')
  const [aqiData, setAqiData] = useState<AQIData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!city.trim()) return

    setLoading(true)
    setError('')
    setAqiData(null)

    try {
      const response = await fetch('/api/aqi', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ city: city.trim() }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to fetch air quality data')
      }

      const data = await response.json()
      setAqiData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch air quality data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <TooltipProvider>
      <div className="max-w-2xl mx-auto p-6 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">🌬️ AQI Buddy</h1>
          <p className="text-gray-600">Get real-time air quality information for any city</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Check Air Quality
            </CardTitle>
            <CardDescription>
              Enter a city name to get current air quality index (AQI) and pollutant levels
            </CardDescription>
          </CardHeader>
          <Separator />
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Enter city name (e.g., Manila, New York, Tokyo)"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  disabled={loading}
                  className="flex-1"
                />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button type="submit" disabled={loading || !city.trim()}>
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Checking...
                        </>
                      ) : (
                        <>
                          <Search className="mr-2 h-4 w-4" />
                          Check AQI
                        </>
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Search for air quality data</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </form>
          </CardContent>
        </Card>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

      {aqiData && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-gray-500" />
                <CardTitle className="text-lg">{aqiData.location}</CardTitle>
              </div>
              <Badge className={`${getAQIStatus(aqiData.aqi).bgColor} ${getAQIStatus(aqiData.aqi).color}`}>
                {getAQIStatus(aqiData.aqi).status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {aqiData.aqi}
              </div>
              <div className="text-sm text-gray-500">Air Quality Index</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-lg font-semibold text-gray-900">{aqiData.pollutants.pm25}</div>
                <div className="text-xs text-gray-500">PM2.5 (μg/m³)</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-lg font-semibold text-gray-900">{aqiData.pollutants.pm10}</div>
                <div className="text-xs text-gray-500">PM10 (μg/m³)</div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Clock className="h-4 w-4" />
              <span>Last updated: {new Date(aqiData.last_updated).toLocaleString()}</span>
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-start gap-2">
                <Wind className="h-4 w-4 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <strong>Health Tip:</strong> {aqiData.aqi <= 50 
                    ? 'Air quality is good. Enjoy outdoor activities!' 
                    : aqiData.aqi <= 100 
                    ? 'Air quality is acceptable. Sensitive individuals should consider reducing outdoor activities.'
                    : 'Consider reducing outdoor activities, especially for sensitive groups.'
                  }
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        )}
      </div>
    </TooltipProvider>
  )
}
