# PC Component Price Scraper & Alert System

A high-performance, real-time PC component price scraper and alert system. Designed for hardware enthusiasts, this platform instantly pushes notification alerts the millisecond a target component (CPU, GPU, Motherboard) drops below your specified threshold, wrapping cutting-edge concurrency within a premium, e-commerce grade mobile interface.

## Tech Stack
- **Frontend**: React Native, TypeScript, Expo
- **Backend**: Go (Golang)
- **Data Visualization**: `react-native-gifted-charts`

## Architecture Highlights

### Frontend: Strict MVVM Pattern
The mobile application strictly adheres to the Model-View-ViewModel (MVVM) architectural pattern to ensure maximum scalability and maintainability.
- **Absolute Separation of Concerns**: UI components (Views) are completely devoid of business logic, acting purely as consumers of state.
- **Robust State Management**: The `ScraperViewModel` orchestrates REST fetching and actively listens on a persistent WebSocket connection for pushed alerts, exposing a clean and unified interface to the presentation layer.
- **Dynamic Theme Engine**: A global Provider-based theming system seamlessly toggles between Light and Dark modes, ensuring consistent and accessible UI rendering across the entire application tree.

### Backend: Concurrency Engine
The Go backend is engineered for maximum throughput and minimal latency.
- **Goroutine Concurrency**: Simulates heavy web-scraping workloads by fetching from multiple distinct third-party game server endpoints (Amazon, Newegg, Microcenter) simultaneously using lightweight Goroutines.
- **Channel Synchronization & WebSockets**: Scraped data flows safely through channels back to the main processing loop. When a price drop is detected, a highly efficient WebSocket Hub broadcasts the simulated JSON payload directly to all connected clients, bypassing the need for long-polling.

## Run Instructions

### 1. Start the Backend
Navigate to the `backend/` directory and run the Go server:
```bash
cd backend
go run .
```
The server will initialize the Scraping Engine and begin listening for WebSocket connections on `localhost:8080`.

### 2. Start the Frontend
In a new terminal window, navigate to the `frontend/` directory and start the Expo app:
```bash
cd frontend
npx expo start
```
Use the Expo Go app on your physical device, or run it on an iOS Simulator or Android Emulator. Navigate to the Alerts tab to see WebSockets in action!

## Author

**Roshaan Zaffar**
- **Email**: [roshaanzaffar.dev@gmail.com]
- **LinkedIn**: [https://www.linkedin.com/in/roshaan-zaffar-34817826b/](https://www.linkedin.com/in/roshaan-zaffar-34817826b/)
- **GitHub**: [https://github.com/roshiiiz](https://github.com/roshiiiz)
- **Portfolio**: [https://roshiiisportfolio.vercel.app/](https://roshiiisportfolio.vercel.app/)
