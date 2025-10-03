# ✅ Chatbot Setup Checklist

Use this checklist to verify your AI chatbot is set up correctly.

## Installation ✓

- [x] ✅ Dependencies installed
  - `ai@3.4.9`
  - `openai-edge@1.2.2`
  - `react-markdown@10.1.0`

## Files Created ✓

- [x] ✅ `/app/api/chat/route.ts` - Chat API endpoint
- [x] ✅ `/app/copilot/page.tsx` - Full-screen chat page
- [x] ✅ `/components/chat-button.tsx` - Floating chat button
- [x] ✅ `/components/chat-panel.tsx` - Sidecar panel
- [x] ✅ `/components/chat-message.tsx` - Message renderer
- [x] ✅ `/app/layout.tsx` - Updated with ChatButton

## Documentation ✓

- [x] ✅ `.env.local.example` - Environment template
- [x] ✅ `CHATBOT_QUICKSTART.md` - Quick start guide
- [x] ✅ `CHATBOT_SETUP.md` - Detailed setup guide
- [x] ✅ `CHATBOT_IMPLEMENTATION.md` - Technical documentation
- [x] ✅ `AZURE_CREDENTIALS_GUIDE.md` - Credentials help
- [x] ✅ This checklist file

## Your Configuration Tasks

### Required (Before Testing)

- [ ] 🔧 Create `.env.local` file
  ```bash
  cp .env.local.example .env.local
  ```

- [ ] 🔑 Add Azure OpenAI API key
  ```env
  AZURE_OPENAI_API_KEY=your-key-here
  ```

- [ ] 🌐 Add Azure OpenAI endpoint
  ```env
  AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
  ```

- [ ] 🚀 Add deployment name
  ```env
  AZURE_OPENAI_DEPLOYMENT_NAME=your-deployment-name
  ```

- [ ] 📋 Add API version (use default if unsure)
  ```env
  AZURE_OPENAI_API_VERSION=2024-02-15-preview
  ```

### Testing

- [ ] 🏃 Start development server
  ```bash
  npm run dev
  ```

- [ ] 🌍 Open app in browser
  ```
  http://localhost:3000
  ```

- [ ] 💬 Test sidecar panel
  - Click floating chat button (bottom-right)
  - Send a test message
  - Verify streaming response
  - Check markdown formatting

- [ ] 🖥️ Test full-screen page
  - Navigate to `/copilot`
  - Try suggested questions
  - Test back navigation
  - Verify responsive design

### Optional Customizations

- [ ] ✏️ Customize system prompt (`/app/api/chat/route.ts`)
- [ ] 🎨 Update color scheme (Tailwind classes)
- [ ] 📝 Modify suggested questions
- [ ] 🎭 Change chat button position
- [ ] 📱 Test on mobile devices

## Verification Tests

### Sidecar Panel Features
- [ ] Chat button appears on all pages
- [ ] Panel slides in from right
- [ ] Backdrop overlay works
- [ ] Messages display correctly
- [ ] User messages on right (blue)
- [ ] AI messages on left (gray)
- [ ] Icons show (Bot/User avatars)
- [ ] Markdown renders properly
- [ ] Auto-scrolls to new messages
- [ ] Input disables during loading
- [ ] Expand button works
- [ ] Close button works
- [ ] Suggested questions clickable

### Full-Screen Page Features
- [ ] Accessible at `/copilot`
- [ ] Header displays correctly
- [ ] Back button works
- [ ] Gradient icon shows
- [ ] Suggested cards clickable
- [ ] Cards have hover effect
- [ ] Messages centered properly
- [ ] Input area fixed at bottom
- [ ] Responsive on mobile
- [ ] Typing indicator appears

### Markdown Rendering
- [ ] **Bold text** renders
- [ ] Headings render (H1, H2, H3)
- [ ] Bullet lists render
- [ ] Numbered lists render
- [ ] `Inline code` renders
- [ ] Code blocks render
- [ ] Line breaks work
- [ ] Links work (if any)

## Common Issues & Solutions

### ❌ Chat button not visible
**Check:**
- `app/layout.tsx` includes `<ChatButton />`
- Browser console for errors
- Z-index conflicts with other elements

### ❌ API returns error
**Check:**
- `.env.local` exists and has values
- No extra spaces in credentials
- Endpoint URL format correct
- Deployment name matches Azure
- Restarted dev server after changing env

### ❌ Streaming not working
**Check:**
- Using `ai@3.4.9` (not v5)
- Edge runtime enabled in route.ts
- Browser supports streaming
- Network tab for errors

### ❌ Markdown not showing
**Check:**
- `react-markdown` installed
- ChatMessage component imported
- Message content has markdown syntax

## Performance Checks

- [ ] Messages load quickly
- [ ] Streaming feels smooth
- [ ] No console errors
- [ ] Panel opens/closes smoothly
- [ ] Navigation is responsive
- [ ] No layout shift issues
- [ ] Mobile performance good

## Security Checklist

- [ ] `.env.local` in `.gitignore` ✓ (already configured)
- [ ] No credentials in source code
- [ ] API keys not exposed in client
- [ ] Consider rate limiting for production
- [ ] Plan for authentication in production

## Documentation Review

- [ ] Read `CHATBOT_QUICKSTART.md`
- [ ] Understand `AZURE_CREDENTIALS_GUIDE.md`
- [ ] Review `CHATBOT_SETUP.md` for details
- [ ] Check `CHATBOT_IMPLEMENTATION.md` for architecture

## Next Steps

### For Development
1. Test with various questions
2. Customize system prompt for your needs
3. Adjust styling to match your brand
4. Add conversation history (optional)
5. Implement error boundaries (optional)

### For Production
1. Set up production environment variables
2. Add authentication
3. Implement rate limiting
4. Set up monitoring/logging
5. Configure error tracking
6. Test at scale
7. Deploy to Vercel/Azure

## Success Criteria

Your chatbot is ready when:
- ✅ Both views (sidecar + full-screen) work
- ✅ Messages stream in real-time
- ✅ Markdown renders correctly
- ✅ UI is responsive and smooth
- ✅ No console errors
- ✅ Azure OpenAI responds correctly

## Get Help

- **Quick Setup:** `CHATBOT_QUICKSTART.md`
- **Credentials:** `AZURE_CREDENTIALS_GUIDE.md`
- **Details:** `CHATBOT_SETUP.md`
- **Architecture:** `CHATBOT_IMPLEMENTATION.md`

---

## Quick Reference

### Start Dev Server
```bash
npm run dev
```

### Test Chatbot
1. Open http://localhost:3000
2. Click chat button (bottom-right)
3. OR go to http://localhost:3000/copilot

### Environment File Location
```
.env.local (create in project root)
```

### Key Files
- API: `/app/api/chat/route.ts`
- Sidecar: `/components/chat-panel.tsx`
- Full-screen: `/app/copilot/page.tsx`

---

**Last Updated:** After installation  
**Status:** Ready for configuration ⚙️

Once you add your Azure OpenAI credentials, mark all items above as complete! 🎉
