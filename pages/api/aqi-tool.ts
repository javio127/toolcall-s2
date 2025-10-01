import { NextApiRequest, NextApiResponse } from 'next'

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

const getAQIStatus = (aqi: number): string => {
  if (aqi <= 50) return 'Good'
  if (aqi <= 100) return 'Moderate'
  if (aqi <= 150) return 'Unhealthy for Sensitive Groups'
  if (aqi <= 200) return 'Unhealthy'
  if (aqi <= 300) return 'Very Unhealthy'
  return 'Hazardous'
}

// This endpoint is specifically for OpenAI Responses API tool calls
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Allow both GET and POST for Responses API compatibility
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  // Extract city from query params (GET) or body (POST)
  const city = req.method === 'GET' 
    ? req.query.city as string
    : req.body?.city || req.query.city as string

  if (!city) {
    return res.status(400).json({ error: 'City parameter is required' })
  }

  try {
    // Try WAQI API first (most reliable with demo token)
    const waqiResponse = await fetch(
      `https://api.waqi.info/feed/${encodeURIComponent(city)}/?token=demo`,
      {
        headers: {
          'Accept': 'application/json',
        },
      }
    )

    if (waqiResponse.ok) {
      const data = await waqiResponse.json()
      
      if (data.status === 'ok' && data.data) {
        const aqiData: AQIData = {
          location: `${data.data.city.name}`,
          aqi: data.data.aqi,
          status: getAQIStatus(data.data.aqi),
          pollutants: {
            pm25: data.data.iaqi?.pm25?.v || 0,
            pm10: data.data.iaqi?.pm10?.v || 0,
          },
          last_updated: data.data.time?.iso || new Date().toISOString(),
        }

        return res.status(200).json(aqiData)
      }
    }

    // Fallback: Try AirVisual API
    const airVisualResponse = await fetch(
      `https://api.airvisual.com/v2/city?city=${encodeURIComponent(city)}&state=&country=&key=demo`,
      {
        headers: {
          'Accept': 'application/json',
        },
      }
    )

    if (airVisualResponse.ok) {
      const data = await airVisualResponse.json()
      
      if (data.status === 'success' && data.data) {
        const aqiData: AQIData = {
          location: `${data.data.city}, ${data.data.country}`,
          aqi: data.data.current.pollution.aqius,
          status: getAQIStatus(data.data.current.pollution.aqius),
          pollutants: {
            pm25: data.data.current.pollution.aqicn || 0,
            pm10: 0, // AirVisual doesn't always provide PM10
          },
          last_updated: data.data.current.pollution.ts || new Date().toISOString(),
        }

        return res.status(200).json(aqiData)
      }
    }

    // If all APIs fail, return error
    return res.status(404).json({ error: 'Air quality data not available for this city' })

  } catch (error) {
    console.error('AQI API Error:', error)
    return res.status(500).json({ error: 'Failed to fetch air quality data' })
  }
}
