# Vercel Deployment Guide

## Prerequisites

1. A Vercel account ([sign up here](https://vercel.com))
2. A Groq API key ([get one here](https://console.groq.com/))
3. Your code pushed to GitHub, GitLab, or Bitbucket

## Deployment Steps

### 1. Push to Git Repository

```bash
git init
git add .
git commit -m "Initial commit: SmartGarden app"
git remote add origin <your-repo-url>
git push -u origin main
```

### 2. Import Project to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Import your Git repository
4. Vercel will auto-detect Vite configuration

### 3. Configure Environment Variables

1. In your Vercel project settings, go to "Environment Variables"
2. Add the following variable:
   - **Name**: `GROQ_API_KEY`
   - **Value**: Your Groq API key
   - **Environment**: Production, Preview, Development (select all)

### 4. Deploy

1. Click "Deploy"
2. Vercel will build and deploy your application
3. Your app will be live at `https://your-project.vercel.app`

## API Routes

The serverless functions in the `api/` directory will be automatically deployed:

- `/api/chat` - Groq chatbot endpoint
- `/api/diagnose` - Plant diagnosis endpoint
- `/api/health` - Health check endpoint

## Testing Deployment

1. Visit your deployed URL
2. Test the health endpoint: `https://your-project.vercel.app/api/health`
3. Test plant scanning (will use mock if Groq API fails)
4. Test chatbot functionality

## Troubleshooting

### API Routes Not Working

- Ensure `GROQ_API_KEY` is set in Vercel environment variables
- Check Vercel function logs in the dashboard
- Verify API routes are in the `api/` directory

### Build Errors

- Check that all dependencies are in `package.json`
- Ensure TypeScript compilation passes locally: `npm run build`
- Review Vercel build logs

### CORS Issues

- API routes include CORS headers
- If issues persist, check `vercel.json` configuration

## Custom Domain

1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

## Environment-Specific Configuration

You can set different environment variables for:
- **Production**: Live site
- **Preview**: Pull request previews
- **Development**: Local development (via `.env.local`)

## Monitoring

- View function logs in Vercel Dashboard → Functions
- Monitor API usage in Groq Console
- Set up alerts for function errors

