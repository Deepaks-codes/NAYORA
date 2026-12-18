// Vercel Serverless Function: /api/ai/chat
// Reads GEMINI_API_KEY from server-side environment variables (never exposed to the browser).

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server.',
    });
  }

  try {
    const { message, language = 'en', image } = req.body || {};
    if (message !== undefined && typeof message !== 'string') {
      return res.status(400).json({ error: 'Message must be text.' });
    }
    if ((!message || !message.trim()) && !image) {
      return res.status(400).json({ error: 'Message or crop image is required.' });
    }

    if (
      image &&
      (typeof image.mimeType !== 'string' ||
        !['image/jpeg', 'image/png', 'image/webp'].includes(image.mimeType) ||
        typeof image.data !== 'string' ||
        image.data.length > 2_800_000)
    ) {
      return res.status(400).json({
        error: 'Attach a PNG, JPEG, or WebP image smaller than 2 MB.',
      });
    }

    const systemPrompt = `You are NAYORA AI, an agricultural advisor for Indian farmers. Respond clearly and concisely in language code "${language}". Focus on crop cultivation, soil health, irrigation, machinery, and government schemes. Never invent live market prices or weather forecasts.`;

    const modelId = process.env.GEMINI_MODEL || 'gemini-flash-latest';
    const parts: Array<
      { text: string } | { inline_data: { mime_type: string; data: string } }
    > = [{
      text: `${systemPrompt}\n\nFarmer question: ${message?.trim() || 'Analyze this crop image.'}`,
    }];
    if (image) {
      parts.push({
        inline_data: {
          mime_type: image.mimeType,
          data: image.data,
        },
      });
    }
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts,
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({ error: `Gemini API error: ${errText}` });
    }

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      'No response generated.';

    return res.status(200).json({ reply });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Internal server error' });
  }
}
