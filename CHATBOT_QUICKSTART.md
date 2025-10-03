# 🚀 AI Chatbot Quick Start

Get your AI chatbot up and running in 5 minutes!

## ⚡ Quick Setup

### 1. Install Dependencies (Already Done ✓)

The following packages have been installed:
- `ai@3.4.9` - Vercel AI SDK
- `openai-edge` - Azure OpenAI integration
- `react-markdown` - Markdown rendering

### 2. Configure Azure OpenAI

Create a `.env.local` file in the project root:

```bash
AZURE_OPENAI_API_KEY=your-api-key-here
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
AZURE_OPENAI_DEPLOYMENT_NAME=your-deployment-name
AZURE_OPENAI_API_VERSION=2024-02-15-preview
```

**Quick tip:** Copy from `.env.local.example` and fill in your values:
```bash
cp .env.local.example .env.local
```

### 3. Start the App

```bash
npm run dev
```

### 4. Try It Out! 🎉

**Sidecar Panel:**
- Look for the floating chat button (💬) in the bottom-right corner
- Click it to open the AI assistant
- Click the maximize icon to go full-screen

**Full-Screen Page:**
- Navigate to `/copilot` in your browser
- Or click "Expand" from the sidecar panel

## 📁 Files Created

```
app/
├── api/
│   └── chat/
│       └── route.ts          # API endpoint for streaming chat
├── copilot/
│   └── page.tsx              # Full-screen chat page
└── layout.tsx                # Updated with ChatButton

components/
├── chat-button.tsx           # Floating chat button
├── chat-panel.tsx            # Sidecar panel component
└── chat-message.tsx          # Message display with markdown

.env.local.example            # Environment template
CHATBOT_SETUP.md             # Detailed setup guide
```

## 🎯 Features

✅ **Streaming responses** - Real-time AI responses  
✅ **Markdown support** - Headings, lists, code blocks, bold, etc.  
✅ **Two view modes** - Sidecar panel + full-screen page  
✅ **Context-aware** - Understands Viva Insights domain  
✅ **Responsive design** - Works on all devices  
✅ **Azure OpenAI** - Enterprise-grade AI

## 💡 Example Questions

Try asking the chatbot:
- "What are the key AI adoption trends?"
- "How can we improve collaboration across departments?"
- "Show me insights on department performance."
- "What is the ROI of our AI tool investments?"

## 🔧 Troubleshooting

**Can't connect to Azure OpenAI?**
- Check your `.env.local` file has correct credentials
- Verify deployment name matches Azure OpenAI Studio
- Restart dev server after changing `.env.local`

**Chatbot not appearing?**
- Make sure you're on a page that uses the root layout
- Check browser console for errors
- Verify dependencies installed correctly

**Markdown not rendering?**
- Check that `react-markdown` is installed
- Verify messages have proper markdown syntax

## 📚 Learn More

See [CHATBOT_SETUP.md](./CHATBOT_SETUP.md) for detailed documentation including:
- Azure OpenAI setup instructions
- Customization options
- Security best practices
- API documentation

## 🎨 Customization

**Change the system prompt:**  
Edit `/app/api/chat/route.ts` - line 24

**Customize styling:**  
Edit Tailwind classes in:
- `/components/chat-panel.tsx`
- `/app/copilot/page.tsx`
- `/components/chat-message.tsx`

**Modify suggested questions:**  
Update the suggestion arrays in chat-panel.tsx and copilot/page.tsx

---

Happy chatting! 🤖✨
