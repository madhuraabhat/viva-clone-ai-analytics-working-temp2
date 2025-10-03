# 🔑 How to Get Azure OpenAI Credentials

This guide will help you find and configure your Azure OpenAI credentials for the chatbot.

## Prerequisites

- Azure subscription with access to Azure OpenAI Service
- An Azure OpenAI resource already created
- A model deployment (e.g., GPT-4, GPT-3.5-turbo)

## Step-by-Step Guide

### Step 1: Access Azure Portal

1. Go to [portal.azure.com](https://portal.azure.com)
2. Sign in with your Azure account

### Step 2: Find Your Azure OpenAI Resource

1. In the Azure Portal, search for "Azure OpenAI" in the top search bar
2. Click on "Azure OpenAI" under Services
3. Select your Azure OpenAI resource from the list

### Step 3: Get API Key and Endpoint

1. In your Azure OpenAI resource, look for **"Keys and Endpoint"** in the left sidebar
2. You'll see:
   - **Endpoint:** Copy the full URL (e.g., `https://your-resource.openai.azure.com`)
   - **Key 1** or **Key 2:** Copy either key (both work the same)

```
Example:
Endpoint: https://my-company-openai.openai.azure.com
Key: abc123def456ghi789jkl012mno345pqr678stu901vwx234yz
```

### Step 4: Get Deployment Name

1. Click on **"Model deployments"** in the left sidebar
2. Or, click **"Go to Azure OpenAI Studio"** button
3. In Azure OpenAI Studio, go to **"Deployments"**
4. Find your deployment and copy its **name** (not the model name)

```
Example:
Deployment Name: gpt-4-turbo
(NOT "gpt-4-turbo-2024-04-09" - that's the model version)
```

**Common Deployment Names:**
- `gpt-4`
- `gpt-4-turbo`
- `gpt-35-turbo`
- `gpt-35-turbo-16k`

### Step 5: Get API Version

The API version is usually one of these:
- `2024-02-15-preview` (recommended)
- `2024-03-01-preview`
- `2023-12-01-preview`
- `2023-05-15`

Use `2024-02-15-preview` unless you have a specific reason to use another version.

**To check available versions:**
- See [Microsoft's API version list](https://learn.microsoft.com/en-us/azure/ai-services/openai/reference#api-specs)

### Step 6: Configure `.env.local`

1. Open your project folder
2. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```
3. Edit `.env.local` with your values:

```env
# Replace these with your actual values
AZURE_OPENAI_API_KEY=abc123def456ghi789jkl012mno345pqr678stu901vwx234yz
AZURE_OPENAI_ENDPOINT=https://my-company-openai.openai.azure.com
AZURE_OPENAI_DEPLOYMENT_NAME=gpt-4-turbo
AZURE_OPENAI_API_VERSION=2024-02-15-preview
```

### Step 7: Verify Configuration

1. Save the `.env.local` file
2. Restart your development server:
   ```bash
   npm run dev
   ```
3. Open your app and test the chatbot

## Visual Reference

```
Azure Portal
    ↓
Azure OpenAI Resource
    ↓
┌─────────────────────────────────────────┐
│ Left Sidebar:                           │
│  - Keys and Endpoint ← Get API Key      │
│  - Model deployments ← Get Deploy Name  │
└─────────────────────────────────────────┘
```

## Common Issues

### ❌ "Resource not found"
**Cause:** Incorrect endpoint URL  
**Fix:** Ensure endpoint includes `https://` and ends with `.openai.azure.com`

### ❌ "Invalid API key"
**Cause:** Wrong or expired API key  
**Fix:** 
- Copy Key 1 or Key 2 from Azure Portal
- Check for extra spaces when pasting
- Regenerate key if needed

### ❌ "Deployment not found"
**Cause:** Wrong deployment name  
**Fix:** 
- Use the deployment name, not model name
- Check exact spelling and case
- Verify deployment exists in Azure OpenAI Studio

### ❌ "API version not supported"
**Cause:** Old or invalid API version  
**Fix:** Use `2024-02-15-preview` or check Microsoft docs

## Security Best Practices

### ✅ DO:
- Store credentials in `.env.local` (already in .gitignore)
- Use separate keys for dev and production
- Rotate keys regularly
- Limit access to Azure portal

### ❌ DON'T:
- Commit `.env.local` to git
- Share API keys in chat/email
- Use production keys in development
- Hard-code credentials in source files

## Testing Your Configuration

After setting up, test with this command:

```bash
# In PowerShell
curl -X POST http://localhost:3000/api/chat `
  -H "Content-Type: application/json" `
  -d '{"messages":[{"role":"user","content":"Hello"}]}'
```

Successful response = streaming text from AI!

## Getting Help

### No Azure OpenAI Access?
1. Check with your IT/Cloud admin
2. Request access in Azure Portal
3. May need to submit a form and wait for approval

### Need to Create a Resource?
1. Azure Portal → Create a resource
2. Search "Azure OpenAI"
3. Click "Create"
4. Fill in required fields
5. Wait for deployment (few minutes)

### Need to Deploy a Model?
1. Azure OpenAI Studio → Deployments
2. Click "Create new deployment"
3. Select model (e.g., GPT-4)
4. Give it a name (e.g., "gpt-4-turbo")
5. Configure settings
6. Click "Deploy"

## Example Configuration

Here's a complete, real-world example (with fake credentials):

```env
# .env.local
AZURE_OPENAI_API_KEY=4f8b9c2d1e6a5f3b8c9d2e1a4f6b8c9d
AZURE_OPENAI_ENDPOINT=https://contoso-ai-east.openai.azure.com
AZURE_OPENAI_DEPLOYMENT_NAME=gpt-4-turbo
AZURE_OPENAI_API_VERSION=2024-02-15-preview
```

Replace with your actual values!

## Quick Links

- [Azure Portal](https://portal.azure.com)
- [Azure OpenAI Studio](https://oai.azure.com)
- [Request Access](https://aka.ms/oai/access)
- [API Documentation](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [Pricing Calculator](https://azure.microsoft.com/en-us/pricing/calculator/)

---

Need more help? See `CHATBOT_SETUP.md` for detailed troubleshooting!
