# LLM Observability Platform

A modern, production-grade web dashboard for monitoring and analyzing LLM applications. Built with Next.js, React, Tailwind CSS, and Recharts.

![LLM Observability Platform](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square&logo=tailwind-css)

## ✨ Features

### 🎯 Real-time Monitoring
- Live system metrics updated every second via WebSocket simulation
- Real-time performance graphs and charts
- Instant alert notifications

### 📊 Dashboard Overview
- **System Metrics Cards**: Average Latency, P95 Latency, Requests/min, Tokens/min, Cost/min, Error Rate
- **Performance Graphs**: Latency trends, Request throughput, Token usage, Cost over time
- **Bottleneck Analysis**: Visual breakdown of pipeline stages (Prompt Building, Embeddings, Vector DB, LLM Inference, Post-processing)

### 🔍 Live Traces
- Real-time request tracking table
- Expandable timeline view for each request
- Visual pipeline stage breakdown
- Token usage and cost per request
- Success/Error status tracking

### 💰 Cost Analytics
- Hourly and daily cost projections
- Cost breakdown by feature
- Token usage analysis
- Most expensive operations tracking
- Detailed feature breakdown table

### 🎨 Design Features
- **Dark Mode UI**: Professional dark theme inspired by Datadog/Grafana
- **Smooth Animations**: Fade-in effects and smooth transitions
- **Responsive Layout**: Works seamlessly on all screen sizes
- **Clean Typography**: Clear hierarchy with Inter font family
- **Status Indicators**: Live pulse animations for system status

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/                      # Next.js App Router pages
│   ├── layout.tsx           # Root layout with navigation
│   ├── page.tsx             # Dashboard home page
│   ├── traces/              # Live traces page
│   ├── cost/                # Cost analytics page
│   ├── metrics/             # Metrics page
│   └── alerts/              # Alerts page
├── components/
│   ├── layout/              # Navigation components
│   │   ├── TopNav.tsx       # Top navigation bar
│   │   ├── Sidebar.tsx      # Left sidebar navigation
│   │   └── MainLayout.tsx   # Main layout wrapper
│   ├── dashboard/           # Dashboard components
│   │   ├── SystemOverview.tsx
│   │   ├── PerformanceGraphs.tsx
│   │   └── BottleneckBreakdown.tsx
│   ├── traces/              # Traces components
│   │   └── TracesTable.tsx
│   └── pages/               # Page-level components
│       ├── Dashboard.tsx
│       ├── LiveTraces.tsx
│       └── CostAnalytics.tsx
├── hooks/
│   └── useRealtimeMetrics.ts  # Real-time data hook
├── services/
│   └── mockWebSocket.ts       # Mock WebSocket service
└── types/
    └── index.ts               # TypeScript type definitions
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **UI Library**: [React 18](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🎨 Key Design Decisions

### Color Palette
- **Background**: `#0f1117` (dark-bg)
- **Card**: `#1a1d29` (dark-card)
- **Border**: `#2d3142` (dark-border)
- **Primary**: `#6366f1` (Indigo)
- **Success**: `#10b981` (Green)
- **Warning**: `#f59e0b` (Amber)
- **Error**: `#ef4444` (Red)

### Mock Data Generation
The platform includes a sophisticated mock WebSocket service that:
- Generates realistic time-series data
- Simulates trace requests every 2 seconds
- Updates metrics every second
- Creates dynamic bottleneck analysis
- Produces cost breakdown data

## 📊 Features in Detail

### System Overview Cards
Each metric card displays:
- Current value with appropriate units
- Trend indicator (% change vs last hour)
- Status-based color coding
- Smooth animations on update

### Performance Graphs
- **Latency Graph**: Line chart showing average and P95 latency
- **Throughput Graph**: Area chart for requests per minute
- **Token Usage**: Area chart tracking token consumption
- **Cost**: Real-time cost tracking

### Trace Timeline
Expandable rows showing:
- Complete pipeline breakdown
- Visual timeline bars proportional to duration
- Stage-by-stage success/error status
- Detailed timing information

## 🔧 Customization

### Adjusting Update Frequency
Edit `src/services/mockWebSocket.ts`:
```typescript
// Change trace generation interval (default: 2000ms)
setInterval(() => {
  // ... trace generation code
}, 2000)

// Change metrics update interval (default: 1000ms)
this.interval = setInterval(() => {
  // ... metrics update code
}, 1000)
```

### Adding New Metrics
1. Update types in `src/types/index.ts`
2. Add metric generation in `mockWebSocket.ts`
3. Create new component in `src/components/dashboard/`
4. Add to Dashboard page

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Built with ❤️ for the LLM community**
