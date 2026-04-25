import express from 'express';
import dotenv from 'dotenv';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 8787;

app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const providers = {
  openai: generateWithOpenAI,
  replicate: generateWithReplicate,
  huggingface: generateWithHuggingFace,
};

app.get('/api/models', async (_req, res) => {
  try {
    const models = await getModels();
    res.json(models.filter((m) => m.enabled));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/generate', async (req, res) => {
  try {
    const { prompt, modelId, count = 1, size } = req.body;

    if (!prompt || !modelId) {
      return res.status(400).json({ error: 'prompt and modelId are required.' });
    }

    const safeCount = Math.max(1, Math.min(Number(count) || 1, 6));

    const models = await getModels();
    const modelConfig = models.find((m) => m.id === modelId && m.enabled);

    if (!modelConfig) {
      return res.status(404).json({ error: `Unknown or disabled model: ${modelId}` });
    }

    const providerHandler = providers[modelConfig.provider];
    if (!providerHandler) {
      return res.status(400).json({ error: `Unsupported provider: ${modelConfig.provider}` });
    }

    const tasks = Array.from({ length: safeCount }, () =>
      providerHandler({
        prompt,
        modelConfig,
        size: size || modelConfig.defaultSize,
      })
    );

    const results = await Promise.all(tasks);

    return res.json({
      model: modelConfig,
      prompt,
      images: results,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Image generation failed.' });
  }
});

async function getModels() {
  const modelPath = path.join(__dirname, 'models.json');
  const raw = await fs.readFile(modelPath, 'utf8');
  return JSON.parse(raw);
}

async function generateWithOpenAI({ prompt, modelConfig, size }) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('Missing OPENAI_API_KEY for OpenAI provider.');
  }

  const response = await fetch('https://api.openai.com/v1/images', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: modelConfig.model,
      prompt,
      size,
    }),
  });

  const json = await response.json();
  if (!response.ok) {
    throw new Error(json?.error?.message || 'OpenAI image generation failed.');
  }

  const image = json.data?.[0];
  if (!image?.b64_json) {
    throw new Error('OpenAI response did not include b64_json image data.');
  }

  return `data:image/png;base64,${image.b64_json}`;
}

async function generateWithReplicate({ prompt, modelConfig, size }) {
  const apiToken = process.env.REPLICATE_API_TOKEN;
  if (!apiToken) {
    throw new Error('Missing REPLICATE_API_TOKEN for Replicate provider.');
  }

  const create = await fetch(`https://api.replicate.com/v1/models/${modelConfig.model}/predictions`, {
    method: 'POST',
    headers: {
      Authorization: `Token ${apiToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      input: {
        prompt,
        go_fast: true,
        megapixels: '1',
        output_format: 'png',
        aspect_ratio: normalizeAspectRatio(size),
      },
    }),
  });

  const createdPrediction = await create.json();
  if (!create.ok) {
    throw new Error(createdPrediction?.detail || 'Replicate prediction creation failed.');
  }

  let prediction = createdPrediction;
  for (let i = 0; i < 40; i += 1) {
    if (prediction.status === 'succeeded') {
      const output = prediction.output;
      return Array.isArray(output) ? output[0] : output;
    }

    if (prediction.status === 'failed' || prediction.status === 'canceled') {
      throw new Error(`Replicate prediction ${prediction.status}.`);
    }

    await new Promise((resolve) => setTimeout(resolve, 1500));

    const poll = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
      headers: { Authorization: `Token ${apiToken}` },
    });
    prediction = await poll.json();

    if (!poll.ok) {
      throw new Error(prediction?.detail || 'Replicate polling failed.');
    }
  }

  throw new Error('Replicate request timed out while waiting for output.');
}

async function generateWithHuggingFace({ prompt, modelConfig }) {
  const apiKey = process.env.HUGGINGFACE_API_KEY;
  if (!apiKey) {
    throw new Error('Missing HUGGINGFACE_API_KEY for Hugging Face provider.');
  }

  const response = await fetch(`https://api-inference.huggingface.co/models/${modelConfig.model}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ inputs: prompt }),
  });

  if (!response.ok) {
    let message = 'Hugging Face generation failed.';
    try {
      const json = await response.json();
      message = json?.error || message;
    } catch {
      // noop
    }
    throw new Error(message);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  return `data:image/png;base64,${buffer.toString('base64')}`;
}

function normalizeAspectRatio(size) {
  const [w, h] = String(size || '').split('x').map(Number);
  if (!w || !h) return '1:1';
  if (w === h) return '1:1';
  if (w > h) return '16:9';
  return '9:16';
}

app.listen(PORT, () => {
  console.log(`AI image playground running on http://localhost:${PORT}`);
});
