import { fal } from "@fal-ai/client";

fal.config({
  credentials: process.env.FAL_KEY,
});

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { prompt, model } = req.body || {};

    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({ error: "Prompt zaroori hai" });
    }

    const selectedModel = model || "fal-ai/kling-video/v1.6/pro/text-to-video";

    const result = await fal.subscribe(selectedModel, {
      input: {
        prompt,
      },
      logs: false,
    });

    const videoUrl =
      result?.data?.video?.url ||
      result?.video?.url ||
      result?.data?.output?.url ||
      null;

    if (!videoUrl) {
      return res.status(500).json({
        error: "Video URL nahi mila",
        raw: result?.data || result,
      });
    }

    return res.status(200).json({ videoUrl });
  } catch (err) {
    return res.status(500).json({
      error: "Video generation fail ho gaya",
      details: err?.message || String(err),
      status: err?.status || err?.statusCode || null,
    });
  }
}
