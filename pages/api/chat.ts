import { NextApiRequest, NextApiResponse } from 'next'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Function to get air quality data
async function getAirQuality(city: string) {
  console.log(`[AQI FUNCTION] Getting air quality for: ${city}`)
  
  try {
    // Use Open-Meteo Air Quality API (completely free, no auth required)
    console.log(`[AQI FUNCTION] Calling Open-Meteo API for: ${city}`)
    
    // First get coordinates for the city using Open-Meteo geocoding
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`)
    console.log(`[AQI FUNCTION] Geo Response status: ${geoResponse.status}`)
    
    if (geoResponse.ok) {
      const geoData = await geoResponse.json()
      console.log(`[AQI FUNCTION] Geo Data received:`, JSON.stringify(geoData, null, 2))
      
      if (geoData.results && geoData.results.length > 0) {
        const { latitude, longitude, name, country } = geoData.results[0]
        console.log(`[AQI FUNCTION] Found coordinates: ${latitude}, ${longitude} for ${name}, ${country}`)
        
        // Get air quality data using coordinates
        const airQualityResponse = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone`)
        console.log(`[AQI FUNCTION] Air Quality Response status: ${airQualityResponse.status}`)
        
        if (airQualityResponse.ok) {
          const airQualityData = await airQualityResponse.json()
          console.log(`[AQI FUNCTION] Air Quality Data received:`, JSON.stringify(airQualityData, null, 2))
          
          if (airQualityData.current) {
            const current = airQualityData.current
            const aqi = current.european_aqi || 0
            const location = `${name}, ${country}`
            
            // Determine status based on European AQI
            let status = 'Unknown'
            if (aqi <= 20) status = 'Good'
            else if (aqi <= 40) status = 'Fair'
            else if (aqi <= 60) status = 'Moderate'
            else if (aqi <= 80) status = 'Poor'
            else if (aqi <= 100) status = 'Very Poor'
            else status = 'Extremely Poor'
            
            return {
              location,
              aqi,
              status,
              pollutants: {
                pm25: current.pm2_5 || 0,
                pm10: current.pm10 || 0
              },
              last_updated: new Date().toISOString()
            }
          }
        }
      }
    }
    
    // If Open-Meteo doesn't have data, throw an error (no mock data!)
    throw new Error(`No air quality data available for ${city}`)
    
  } catch (error) {
    console.error(`[AQI FUNCTION] Error getting air quality for ${city}:`, error)
    throw error
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  console.log(`[CHAT API] ${req.method} request received at ${new Date().toISOString()}`)
  console.log(`[CHAT API] Headers:`, req.headers)
  console.log(`[CHAT API] Body:`, req.body)

  if (req.method !== 'POST') {
    console.log(`[CHAT API] Method not allowed: ${req.method}`)
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { message } = req.body

  if (!message) {
    console.log(`[CHAT API] Missing message in request body`)
    return res.status(400).json({ error: 'Message is required' })
  }

  console.log(`[CHAT API] Processing message: "${message}"`)

  try {
    // Define the air quality function tool for OpenAI
    const tools = [
      {
        type: "function",
        name: "get_air_quality",
        description: "Get current air quality index (AQI) and pollutant levels for a given city.",
        parameters: {
          type: "object",
          properties: {
            city: {
              type: "string",
              description: "The name of the city to get air quality data for (e.g., 'Tokyo', 'New York', 'London')",
            },
          },
          required: ["city"],
          additionalProperties: false,
        },
        strict: true,
      },
    ]

    const input = [
      { role: "user", content: message }
    ]

    console.log(`[CHAT API] Calling OpenAI Responses API with tools`)
    const response = await openai.responses.create({
      model: "gpt-4o", // Using a capable model for function calling
      tools: tools,
      input: input,
    })

    console.log(`[CHAT API] OpenAI Response received:`, JSON.stringify(response.output, null, 2))

    let finalInput = [...input, ...response.output]
    
    for (const item of response.output) {
      if (item.type === "function_call") {
        console.log(`[CHAT API] Function call detected: ${item.name}`)
        
        if (item.name === "get_air_quality") {
          const args = JSON.parse(item.arguments)
          console.log(`[CHAT API] Function arguments:`, args)
          
          try {
            const aqiData = await getAirQuality(args.city) // Execute our local function
            
            finalInput.push({
              type: "function_call_output",
              call_id: item.call_id,
              output: JSON.stringify(aqiData)
            })
            
            console.log(`[CHAT API] Function executed successfully for ${args.city}`)
            
          } catch (error) {
            console.error(`[CHAT API] Function execution failed:`, error)
            finalInput.push({
              type: "function_call_output",
              call_id: item.call_id,
              output: JSON.stringify({ error: `Failed to get air quality data for ${args.city}: ${error.message}` })
            })
          }
        }
      }
    }

    console.log(`[CHAT API] Getting final response from OpenAI`)
    const finalResponse = await openai.responses.create({
      model: "gpt-4o",
      input: finalInput,
    })

    console.log(`[CHAT API] Final response:`, finalResponse.output_text)

    return res.status(200).json({
      response: finalResponse.output_text,
      aqi_data: finalInput.find(item => item.type === "function_call_output")?.output ? 
        JSON.parse(finalInput.find(item => item.type === "function_call_output")!.output) : null
    })

  } catch (error) {
    console.error('[CHAT API] Chat API Error:', error)
    return res.status(500).json({ error: 'Failed to process request' })
  }
}