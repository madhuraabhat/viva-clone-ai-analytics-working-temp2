import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { searchTerm } = await req.json();

  const apiKey = process.env.AZURE_OPENAI_KEY;
  const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
  const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;

  if (!apiKey || !endpoint || !deployment) {
    return NextResponse.json({ error: "Azure OpenAI credentials not set." }, { status: 500 });
  }

  const url = `${endpoint}openai/deployments/${deployment}/chat/completions?api-version=2024-02-15-preview`;

  const prompt = `Give me the top 5 latest news headlines and short summaries about how AI transformation is impacting employee productivity, workplace culture, jobs, and employee performance. Focus only on insights relevant to organizations and the workforce, as if for a Viva Insights dashboard. For each news item, include a 'link' field with a citation or reference URL. Respond ONLY with a valid JSON array of objects, each with 'title', 'summary', and 'link' fields, and no other text or explanation.`;

  const body = {
    messages: [
      { role: "system", content: "You are a helpful assistant that summarizes news." },
      { role: "user", content: prompt },
    ],
    max_tokens: 800,
    temperature: 0.7,
    top_p: 1,
    frequency_penalty: 0,
    presence_penalty: 0,
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error }, { status: response.status });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    let news = [];
    try {
      // Try to extract JSON from the response, even if extra text is present
      // Extract JSON array from the response, compatible with ES2017
      const match = content.match(/\[[\s\S]*\]/);
      if (match) {
        news = JSON.parse(match[0]);
      } else {
        news = JSON.parse(content);
      }
    } catch {
      news = [{ title: "Could not parse news", summary: content }];
    }
    return NextResponse.json({ news });
  } catch (err) {
    return NextResponse.json({ error: err?.toString() }, { status: 500 });
  }
}
