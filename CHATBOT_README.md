# 🤖 Viva Insights AI Chatbot

An intelligent AI assistant for your Viva Insights analytics platform, powered by Azure OpenAI and built with Vercel AI SDK v3.4.

![Chatbot Features](https://img.shields.io/badge/AI-Azure%20OpenAI-blue) ![Version](https://img.shields.io/badge/AI%20SDK-v3.4.9-green) ![Framework](https://img.shields.io/badge/Framework-Next.js%2015-black) ![Status](https://img.shields.io/badge/Status-Ready-success)

## ✨ Features

### 🎯 Two View Modes
- **Sidecar Panel** - Quick access without leaving your current page
- **Full-Screen Page** - Dedicated space for extended conversations

### 🚀 Advanced Capabilities
- ✅ **Streaming Responses** - Real-time AI responses as they're generated
- ✅ **Markdown Support** - Rich formatting with headings, lists, code blocks
- ✅ **Context-Aware** - Understands Viva Insights domain and analytics
- ✅ **Responsive Design** - Works beautifully on desktop and mobile
- ✅ **Azure OpenAI** - Enterprise-grade AI with your own deployment

## 🎬 Quick Demo

### Sidecar Panel
```
[Your Page]                    [💬 Chat Button]
                                      ↓ (click)
[Your Page]    ┌──────────────────────┐
               │  Viva Insights Bot   │
               │  ─────────────────── │
               │  👤 What are the key │
               │     AI trends?       │
               │                      │
               │  🤖 Based on the data│
               │     here are 3 key   │
               │     trends...        │
               │                      │
               │  [Type message...]   │
               └──────────────────────┘
```

### Full-Screen Page (`/copilot`)
```
┌─────────────────────────────────────────┐
│  ← Viva Insights Copilot        ✨      │
├─────────────────────────────────────────┤
│                                          │
│       Welcome to Viva Insights Copilot  │
│       Your AI-powered assistant          │
│                                          │
│   ┌──────────────┐  ┌──────────────┐   │
│   │ AI Adoption  │  │ Collaboration│   │
│   │ Trends       │  │ Insights     │   │
│   └──────────────┘  └──────────────┘   │
│                                          │
│   👤: Show me department performance    │
│                                          │
│   🤖: Here are the key insights...      │
│       ## Performance Overview            │
│       - Department A: 92% productivity   │
│       - Department B: 87% productivity   │
│                                          │
├─────────────────────────────────────────┤
│  [Ask about your workplace insights...] │
└─────────────────────────────────────────┘
```

## 🚀 Quick Start

### 1. Prerequisites ✓
Already installed:
- Next.js 15
- Tailwind CSS
- Radix UI components

### 2. Install Dependencies ✓
Already completed:
```bash
npm install ai@3.4.9 openai-edge react-markdown --legacy-peer-deps
```

### 3. Configure Azure OpenAI

**Step 3.1:** Copy the environment template
```bash
cp .env.local.example .env.local
```

**Step 3.2:** Add your credentials to `.env.local`
```env
AZURE_OPENAI_API_KEY=your-api-key
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
AZURE_OPENAI_DEPLOYMENT_NAME=your-deployment-name
AZURE_OPENAI_API_VERSION=2024-02-15-preview
```

**Need help finding these?** 👉 See [AZURE_CREDENTIALS_GUIDE.md](./AZURE_CREDENTIALS_GUIDE.md)

### 4. Start the Server

```bash
npm run dev
```

### 5. Test It Out! 🎉

**Option A: Sidecar Panel**
- Open http://localhost:3000
- Click the chat button (💬) in bottom-right corner
- Ask a question!

**Option B: Full-Screen**
- Navigate to http://localhost:3000/copilot
- Try the suggested questions
- Start chatting!

## 📚 Documentation

We've created comprehensive guides for you:

| Document | Purpose |
|----------|---------|
| [**CHATBOT_QUICKSTART.md**](./CHATBOT_QUICKSTART.md) | ⚡ 5-minute setup guide |
| [**AZURE_CREDENTIALS_GUIDE.md**](./AZURE_CREDENTIALS_GUIDE.md) | 🔑 How to get Azure credentials |
| [**CHATBOT_SETUP.md**](./CHATBOT_SETUP.md) | 📖 Detailed setup & troubleshooting |
| [**CHATBOT_IMPLEMENTATION.md**](./CHATBOT_IMPLEMENTATION.md) | 🏗️ Architecture & customization |
| [**CHATBOT_CHECKLIST.md**](./CHATBOT_CHECKLIST.md) | ✅ Verification checklist |

## 📁 Project Structure

```
viva-clone-ai-analytics/
│
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts              # 🔌 Streaming chat API
│   ├── copilot/
│   │   └── page.tsx                  # 🖥️ Full-screen chat page
│   └── layout.tsx                    # 📱 App layout with chat button
│
├── components/
│   ├── chat-button.tsx               # 💬 Floating chat button
│   ├── chat-panel.tsx                # 📋 Sidecar panel component
│   └── chat-message.tsx              # 💭 Message renderer
│
├── .env.local.example                # 🔐 Environment template
├── CHATBOT_QUICKSTART.md             # ⚡ Quick start guide
├── CHATBOT_SETUP.md                  # 📖 Setup instructions
├── CHATBOT_IMPLEMENTATION.md         # 🏗️ Technical docs
├── AZURE_CREDENTIALS_GUIDE.md        # 🔑 Credentials guide
└── CHATBOT_CHECKLIST.md              # ✅ Setup checklist
```

## 🎨 Customization

### Change System Prompt
Edit `/app/api/chat/route.ts` to customize the AI's personality:
```typescript
const systemMessage = {
  role: 'system',
  content: 'You are a helpful assistant for...',
};
```

### Update Styling
Modify Tailwind classes in:
- `/components/chat-panel.tsx` - Sidecar styling
- `/app/copilot/page.tsx` - Full-screen styling
- `/components/chat-message.tsx` - Message styling

### Modify Suggested Questions
Update suggestion arrays in:
- Chat panel: Lines ~129-133
- Full-screen: Lines ~71-90

### Change Chat Button Position
Edit `/components/chat-button.tsx`:
```tsx
// Current: bottom-6 right-6 (bottom-right)
// Options:
// - bottom-6 left-6 (bottom-left)
// - top-6 right-6 (top-right)
// - top-6 left-6 (top-left)
```

## 🏗️ Architecture

```
User Types Message
       ↓
React Component (useChat hook)
       ↓
POST /api/chat
       ↓
Azure OpenAI API
       ↓
Streaming Response
       ↓
Real-time UI Update
```

### Key Technologies
- **Vercel AI SDK v3.4** - React hooks for chat UI
- **openai-edge** - Edge-compatible Azure OpenAI client
- **Next.js 15** - App router with edge runtime
- **react-markdown** - Rich text rendering
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible components

## 💡 Example Questions

Try asking the chatbot:

**AI Adoption & Tools**
- "What are the key AI adoption trends in our organization?"
- "Which AI tools are most popular across departments?"
- "Show me ROI analysis for our AI investments."

**Productivity & Collaboration**
- "How can we improve collaboration across teams?"
- "What are the productivity patterns by department?"
- "Which departments are most engaged?"

**Insights & Recommendations**
- "Give me insights on workplace analytics."
- "What recommendations do you have for improving efficiency?"
- "How is our organization using communication tools?"

## 🔒 Security

### Current Implementation
- ✅ Environment variables in `.env.local` (gitignored)
- ✅ Edge runtime for secure execution
- ✅ No credentials in client-side code

### For Production
- [ ] Add authentication (JWT, OAuth, etc.)
- [ ] Implement rate limiting
- [ ] Set up monitoring and logging
- [ ] Configure error tracking
- [ ] Add input validation
- [ ] Implement prompt injection protection

## 🐛 Troubleshooting

### Chat button not showing?
- Verify `<ChatButton />` is in `app/layout.tsx`
- Check browser console for errors
- Clear browser cache and restart

### API returning errors?
- Verify `.env.local` has correct credentials
- Check Azure OpenAI endpoint format
- Ensure deployment name matches Azure
- Restart dev server after env changes

### Messages not streaming?
- Confirm using `ai@3.4.9` (not v5)
- Check browser network tab
- Verify edge runtime is enabled

### Markdown not rendering?
- Verify `react-markdown` is installed
- Check message format in console
- Inspect ChatMessage component

**More help:** See [CHATBOT_SETUP.md](./CHATBOT_SETUP.md#troubleshooting)

## 📊 Performance

Current optimizations:
- ✅ Edge runtime for low latency
- ✅ Streaming for instant feedback
- ✅ Optimized auto-scroll
- ✅ Conditional rendering
- ✅ Next.js automatic optimizations

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
```

### Other Platforms
Works on any platform supporting Next.js 15:
- Azure Static Web Apps
- AWS Amplify
- Netlify
- Docker containers

**Remember:** Add environment variables to your platform's config!

## 📈 Roadmap

Potential enhancements:
- [ ] Conversation history persistence
- [ ] Multi-turn context management
- [ ] Voice input/output
- [ ] File upload support
- [ ] Export conversation as PDF
- [ ] Analytics on chat usage
- [ ] Multi-language support
- [ ] Custom tool calling

## 🤝 Contributing

This chatbot is built for your Viva Insights app. Feel free to:
- Customize for your needs
- Add new features
- Improve the UI/UX
- Enhance error handling

## 📄 License

Part of your Viva Insights Analytics project.

## 🙏 Acknowledgments

Built with:
- [Vercel AI SDK](https://sdk.vercel.ai/)
- [Azure OpenAI Service](https://azure.microsoft.com/en-us/products/ai-services/openai-service)
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)

## 📞 Support

- **Setup Issues:** See [CHATBOT_SETUP.md](./CHATBOT_SETUP.md)
- **Quick Start:** See [CHATBOT_QUICKSTART.md](./CHATBOT_QUICKSTART.md)
- **Credentials:** See [AZURE_CREDENTIALS_GUIDE.md](./AZURE_CREDENTIALS_GUIDE.md)
- **Checklist:** See [CHATBOT_CHECKLIST.md](./CHATBOT_CHECKLIST.md)

---

## ✅ Next Steps

1. **Configure Azure OpenAI** - Add credentials to `.env.local`
2. **Test Both Views** - Try sidecar and full-screen
3. **Customize** - Adjust prompts, styling, and questions
4. **Deploy** - Ship to production when ready

---

**Built with ❤️ for Viva Insights Analytics**

*Ready to chat with your data!* 🚀
