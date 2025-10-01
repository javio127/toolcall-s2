# 🌬️ AQI Buddy - Air Quality Information Agent

A Next.js application that provides real-time air quality information using the OpenAI Responses API pattern. Built with shadcn/ui components and integrated with OpenAQ and WAQI APIs.

## 🚀 Features

- **Real-time AQI Data**: Get current air quality index for any city
- **Multiple Data Sources**: OpenAQ API with WAQI fallback
- **Beautiful UI**: Built with shadcn/ui components and Tailwind CSS
- **Responsive Design**: Works on desktop and mobile
- **Error Handling**: Graceful fallbacks and user-friendly error messages
- **Health Tips**: Contextual advice based on AQI levels

## 🏗️ Architecture

```
User Input → Next.js API Route → OpenAQ/WAQI APIs → Structured JSON → UI Components
```

### Data Flow
1. User enters city name
2. Frontend calls `/api/aqi` endpoint
3. API tries OpenAQ first, falls back to WAQI
4. Data is processed and returned as structured JSON
5. UI displays AQI card with status and health tips

## 📊 AQI Scale

| AQI Range | Status | Color | Health Impact |
|-----------|--------|-------|---------------|
| 0-50 | Good | Green | Air quality is satisfactory |
| 51-100 | Moderate | Yellow | Acceptable for most people |
| 101-150 | Unhealthy for Sensitive Groups | Orange | Sensitive people may experience health effects |
| 151-200 | Unhealthy | Red | Everyone may experience health effects |
| 201-300 | Very Unhealthy | Purple | Health warnings for everyone |
| 301+ | Hazardous | Maroon | Emergency conditions |

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **UI Components**: shadcn/ui, Tailwind CSS
- **APIs**: OpenAQ, WAQI (World Air Quality Index)
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000/aqi`

## 📁 Project Structure

```
├── components/
│   ├── ui/                 # shadcn/ui components
│   └── AQIBuddy.tsx       # Main AQI component
├── pages/
│   ├── api/
│   │   └── aqi.ts         # AQI API endpoint
│   ├── aqi.tsx            # AQI page
│   └── index.tsx          # Homepage
├── lib/
│   └── utils.ts           # Utility functions
└── .cursor/
    └── rules/
        └── aqi-agent.mdc  # Responses API configuration
```

## 🔧 API Integration

### OpenAQ API
Primary data source for air quality measurements:
```
GET https://api.openaq.org/v2/latest?city={city}&limit=1
```

### WAQI API (Fallback)
Secondary data source when OpenAQ fails:
```
GET https://api.waqi.info/feed/{city}/?token=demo
```

### Response Format
```json
{
  "location": "Manila, Philippines",
  "aqi": 72,
  "status": "Moderate",
  "pollutants": {
    "pm25": 35,
    "pm10": 50
  },
  "last_updated": "2025-01-01T06:00:00Z"
}
```

## 🎯 OpenAI Responses API Integration

The project is designed to work with OpenAI's Responses API pattern:

### Rule Configuration
- **Trigger**: "air quality in [city]", "AQI in [city]"
- **Tool Call**: `web.get` to fetch AQI data
- **Structured Output**: Enforced JSON schema
- **Error Handling**: Graceful fallbacks

### Example Usage
```
User: "What's the air quality in Manila?"
Agent: Calls OpenAQ API → Returns structured AQI data → Displays card
```

## 🧪 Testing

### Test Cities
- Manila, Philippines
- New York, USA
- Tokyo, Japan
- London, UK
- Delhi, India

### Error Scenarios
- Invalid city names
- API timeouts
- Rate limiting
- Network failures

## 🚀 Deployment

### Vercel Deployment
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Environment Variables
```env
# Optional: WAQI API token for higher rate limits
WAQI_API_TOKEN=your_token_here
```

## 🔮 Future Enhancements

- **Multi-city Comparison**: Compare AQI across multiple cities
- **Historical Data**: Show trends and historical AQI data
- **Notifications**: Alert users when AQI crosses thresholds
- **Maps Integration**: Show AQI data on interactive maps
- **Health Recommendations**: Personalized advice based on AQI levels
- **Caching**: Implement Redis/Supabase for better performance

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- [OpenAQ](https://openaq.org/) for providing air quality data
- [WAQI](https://waqi.info/) for backup data source
- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [OpenAI](https://openai.com/) for the Responses API pattern
