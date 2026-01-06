# SmartGarden: AI Plant Health Assistant

A complete responsive React.js web application for plant health diagnosis with camera capture, AI-powered disease detection, care plans, chatbot, reminders, and scan history.

## Features

- **Image Capture & Upload**: Use web camera or upload images from device
- **AI Diagnosis**: Groq Llama API-powered plant disease detection with mock fallback
- **Care Plans**: Step-by-step organic treatment instructions
- **Scan History**: Store and view previous diagnoses with IndexedDB
- **Gardening Chatbot**: AI-powered chatbot with keyword-based fallback
- **Reminders**: Schedule watering and treatment reminders with browser notifications
- **Offline Support**: Works offline with graceful degradation
- **Responsive Design**: Fully responsive for mobile, tablet, and desktop

## Tech Stack

- **React.js** with TypeScript
- **Vite** for build tooling
- **Material UI v5** for UI components
- **Zustand** for state management
- **IndexedDB** (via idb library) for local storage
- **Groq Llama API** for AI features
- **Vercel** for deployment with serverless functions

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd smartGarden
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables (optional for local development):

   - Create a `.env` file in the root directory
   - For local development without Groq API, you can skip this step (app will use mock/keyword matching)
   - To use Groq API locally, you need to run Vercel CLI (see below) and add:

   ```
   GROQ_API_KEY=your_groq_api_key_here
   ```

   - Get your API key from [Groq Console](https://console.groq.com/)

   **Note**: In local development with `npm run dev`, the app will automatically use mock diagnosis and keyword-based chatbot responses. To use the Groq API locally, you need Vercel CLI (see below).

4. Run the development server:

**Option A: Standard Vite dev server (uses mock/keyword matching)**

```bash
npm run dev
```

This will start the app on `http://localhost:5173` (or another port). The app will use mock diagnosis and keyword-based chatbot responses.

**Option B: With Vercel CLI (enables Groq API)**

```bash
# Install Vercel CLI globally (if not already installed)
npm i -g vercel

# Run with Vercel dev (enables API routes)
vercel dev
```

This will start both the frontend and API routes, allowing you to use the Groq API locally.

5. Build for production:

```bash
npm run build
```

## Vercel Deployment

1. Push your code to GitHub/GitLab/Bitbucket

2. Import your project in [Vercel](https://vercel.com)

3. Add environment variable in Vercel dashboard:

   - Go to Project Settings → Environment Variables
   - Add `GROQ_API_KEY` with your Groq API key

4. Deploy! Vercel will automatically detect the Vite configuration and deploy.

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── services/           # API and service functions
├── store/              # Zustand state management
├── types/              # TypeScript type definitions
├── utils/              # Utility functions and data
├── App.tsx             # Main app component
└── main.tsx            # Entry point

api/                    # Vercel serverless functions
├── chat.ts            # Groq chatbot endpoint
├── diagnose.ts        # Groq diagnosis endpoint
└── health.ts          # Health check endpoint
```

## Usage

### Scanning Plants

1. Navigate to "Scan Plant" from the home page
2. Choose to upload an image or use the camera
3. Wait for AI analysis (uses Groq API with mock fallback)
4. View diagnosis results and treatment plan
5. Save to history for future reference

### Using the Chatbot

1. Navigate to "Plant Chatbot"
2. Ask questions about plant care, diseases, watering, etc.
3. Get AI-powered responses (falls back to keyword matching if offline)

### Setting Reminders

1. Click the notification FAB (floating action button) in the bottom right
2. Allow notifications if prompted
3. Set reminder title, type, date, and time
4. Receive browser notifications at scheduled times

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Notes

- Camera access requires HTTPS (or localhost for development)
- Browser notifications require user permission
- IndexedDB is used for storing scan history locally
- Groq API is optional - app works with mock detection if API is unavailable

## License

MIT
