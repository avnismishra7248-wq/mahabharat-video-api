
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
