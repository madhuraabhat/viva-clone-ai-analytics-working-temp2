"use client";
import React, { useEffect, useState } from "react";

type NewsItem = {
  title: string;
  summary: string;
  link?: string;
};

export default function AIInsightsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchNews() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/ai-news", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ searchTerm: "AI advancement and transformation" }),
        });
        const data = await res.json();
        if (res.ok) {
          setNews(data.news || []);
        } else {
          setError(data.error || "Failed to fetch news.");
        }
      } catch (err: any) {
        setError(err?.toString() || "Unknown error");
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">AI Insights</h1>
      <p className="text-gray-700 mb-6">Discover actionable insights and trends powered by AI analytics.</p>
      {loading && (
        <div className="text-gray-500">Loading latest AI news...</div>
      )}
      {error && (
        <div className="text-red-500 mb-4">{error}</div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {news.map((item, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow p-6 border border-gray-100">
            <h2 className="text-lg font-semibold mb-2">{item.title}</h2>
            <p className="text-gray-600 mb-2">{item.summary}</p>
            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm"
              >
                View source
              </a>
            )}
          </div>
        ))}
      </div>
      {!loading && news.length === 0 && !error && (
        <div className="text-gray-500">No news found.</div>
      )}
    </div>
  );
}
