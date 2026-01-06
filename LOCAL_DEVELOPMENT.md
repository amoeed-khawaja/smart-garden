# Local Development Guide

## Using Groq API on Localhost

To use the Groq API locally, you need to run Vercel CLI which will serve both the frontend and API routes.

### Step 1: Make sure you have a `.env` file

Your `.env` file should contain:
```
GROQ_API_KEY=your_groq_api_key_here
NODE_ENV=development
```

### Step 2: Run Vercel Dev

Instead of `npm run dev`, use:

```bash
vercel dev
```

This will:
- Start the Vite dev server for the frontend
- Start the API routes (serverless functions) locally
- Make the Groq API available at `/api/chat` and `/api/diagnose`

### Step 3: Access the app

Vercel dev will typically start on `http://localhost:3000` (or another port if 3000 is taken).

### Alternative: Use npm run dev (Mock Mode)

If you just want to test the UI without the Groq API:

```bash
npm run dev
```

This will:
- Start only the frontend
- Use mock diagnosis (random disease selection)
- Use keyword-based chatbot responses

## Troubleshooting

### Vercel dev asks to link project
If Vercel asks to link your project:
- Choose "Link to existing project" if you have one
- Or "Create new project" for local testing only
- You can skip this and work locally

### API routes return 404
- Make sure you're using `vercel dev` not `npm run dev`
- Check that your `.env` file has `GROQ_API_KEY` set
- Verify the API routes are in the `api/` directory

### Port conflicts
- Vercel dev will automatically use the next available port
- Check the terminal output for the actual URL

