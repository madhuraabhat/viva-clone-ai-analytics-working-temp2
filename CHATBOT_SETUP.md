# AI Chatbot Setup Guide

This guide will help you set up the AI chatbot for your Viva Insights app using Vercel AI SDK v3.4 and Azure OpenAI.

## Prerequisites

- Azure OpenAI Service account with a deployed model
- Node.js and npm installed
- Next.js project (already set up)

## Installation Steps

### 1. Install Required Dependencies

Run the following command in your project root:

```bash
npm install ai@3.4.9 openai-edge
```

### 2. Configure Azure OpenAI Credentials

1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Fill in your Azure OpenAI credentials in `.env.local`:

   ```env
   AZURE_OPENAI_API_KEY=your-azure-openai-api-key
   AZURE_OPENAI_ENDPOINT=https://your-resource-name.openai.azure.com
   AZURE_OPENAI_DEPLOYMENT_NAME=your-deployment-name
   AZURE_OPENAI_API_VERSION=2024-02-15-preview
   ```

   **Where to find these values:**
   
   - **API Key**: Go to Azure Portal → Your OpenAI Resource → Keys and Endpoint → Copy "Key 1" or "Key 2"
   - **Endpoint**: Same location as API Key, copy the "Endpoint" URL
   - **Deployment Name**: Go to Azure OpenAI Studio → Deployments → Copy the name of your deployment (e.g., "gpt-4", "gpt-35-turbo")
   - **API Version**: Use `2024-02-15-preview` or check [Azure OpenAI API versions](https://learn.microsoft.com/en-us/azure/ai-services/openai/reference)

### 3. Start the Development Server

```bash
npm run dev
```

## Usage

### Sidecar Panel

Access the chatbot sidecar panel on any page by clicking the chat icon in the navigation. The panel slides in from the right side of the screen.

### Full-Screen Page

Navigate to `/copilot` to access the full-screen chatbot experience.

## Features

- **Streaming Responses**: Real-time streaming of AI responses
- **Markdown Formatting**: Support for headings, lists, code blocks, and more
- **Responsive Design**: Works on desktop and mobile devices
- **Two View Modes**: 
  - Sidecar panel for quick queries without leaving your current page
  - Full-screen page for extended conversations
- **Context-Aware**: Chatbot understands Viva Insights domain

## Customization

### System Prompt

Edit the system prompt in `/app/api/chat/route.ts` to customize the chatbot's behavior:

```typescript
const systemMessage = {
  role: 'system',
  content: 'Your custom system prompt here...',
};
```

### Styling

The chatbot uses Tailwind CSS. Modify the components in:
- `/components/chat-panel.tsx` - Sidecar panel
- `/app/copilot/page.tsx` - Full-screen page
- `/components/chat-message.tsx` - Message rendering

## Troubleshooting

### API Connection Issues

1. Verify your `.env.local` file has correct credentials
2. Ensure the deployment name matches your Azure OpenAI deployment
3. Check that your API key has not expired
4. Verify network connectivity to Azure

### Streaming Not Working

1. Make sure you're using `ai@3.4.9` (not v5)
2. Check browser console for errors
3. Verify the API route is correctly configured

### Markdown Not Rendering

The chatbot uses `react-markdown` for rendering. If markdown isn't displaying correctly:
1. Check that messages are being properly formatted
2. Verify the ChatMessage component is imported correctly

## API Endpoints

- `POST /api/chat` - Main chat endpoint for streaming responses

## Security Notes

- Never commit `.env.local` to version control
- Keep your Azure OpenAI API keys secure
- Consider implementing rate limiting for production use
- Add authentication to protect the chat endpoints in production

## Learn More

- [Vercel AI SDK v3.4 Documentation](https://sdk.vercel.ai/docs/v3)
- [Azure OpenAI Service Documentation](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
