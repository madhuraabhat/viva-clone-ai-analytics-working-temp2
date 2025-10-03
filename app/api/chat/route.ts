import { OpenAIStream, StreamingTextResponse } from 'ai';

export const runtime = 'edge';

// Validate environment variables
const validateEnv = () => {
  if (!process.env.AZURE_OPENAI_API_KEY) {
    throw new Error('AZURE_OPENAI_API_KEY is not set');
  }
  if (!process.env.AZURE_OPENAI_ENDPOINT) {
    throw new Error('AZURE_OPENAI_ENDPOINT is not set');
  }
  if (!process.env.AZURE_OPENAI_DEPLOYMENT_NAME) {
    throw new Error('AZURE_OPENAI_DEPLOYMENT_NAME is not set');
  }
};

export async function POST(req: Request) {
  try {
    validateEnv();
    
    const { messages } = await req.json();

    // System message to provide context about Viva Insights
    const systemMessage = {
      role: 'system',
      content: `You are an AI assistant for Viva Insights, Microsoft's workplace analytics platform. 
You help users understand their workplace data, AI adoption metrics, productivity patterns, and organizational insights.
You can explain charts, provide recommendations for improving productivity and collaboration, 
and answer questions about AI tool usage, department performance, ROI analysis, and usage trends.
Always be helpful, professional, and data-driven in your responses.
When appropriate, format your responses with markdown including:
- Use **bold** for emphasis
- Use ## for headings
- Use bullet points (-) for lists
- Use numbered lists (1.) for sequential steps
- Use \`code\` for technical terms`,
    };

    // Combine system message with user messages
    const allMessages = [systemMessage, ...messages];

    // Construct the Azure OpenAI endpoint URL
    const endpoint = process.env.AZURE_OPENAI_ENDPOINT!;
    const deploymentName = process.env.AZURE_OPENAI_DEPLOYMENT_NAME!;
    const apiVersion = process.env.AZURE_OPENAI_API_VERSION || '2024-02-15-preview';
    
    // Remove trailing slash from endpoint if present
    const baseUrl = endpoint.replace(/\/$/, '');
    const url = `${baseUrl}/openai/deployments/${deploymentName}/chat/completions?api-version=${apiVersion}`;

    // Call Azure OpenAI directly with fetch
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': process.env.AZURE_OPENAI_API_KEY!,
      },
      body: JSON.stringify({
        messages: allMessages,
        temperature: 0.7,
        stream: true,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Azure OpenAI Error:', response.status, errorData);
      throw new Error(`Azure OpenAI API error: ${response.status} - ${errorData}`);
    }

    // Create a streaming response using OpenAIStream
    const stream = OpenAIStream(response);
    return new StreamingTextResponse(stream);
  } catch (error) {
    console.error('Chat API Error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Failed to process chat request',
        details: error instanceof Error ? error.message : 'Unknown error'
      }), 
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}
