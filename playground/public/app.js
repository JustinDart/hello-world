const form = document.getElementById('generator-form');
const modelSelect = document.getElementById('model');
const statusEl = document.getElementById('status');
const resultsEl = document.getElementById('results');
const buttonEl = document.getElementById('generate-button');

init();

async function init() {
  setStatus('Loading models...');
  try {
    const response = await fetch('/api/models');
    const models = await response.json();

    if (!response.ok) throw new Error(models.error || 'Failed to load models');

    modelSelect.innerHTML = '';
    models.forEach((model) => {
      const option = document.createElement('option');
      option.value = model.id;
      option.textContent = model.label;
      modelSelect.append(option);
    });

    setStatus(`Loaded ${models.length} model(s).`);
  } catch (error) {
    setStatus(error.message, true);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const prompt = document.getElementById('prompt').value.trim();
  const modelId = modelSelect.value;
  const count = Number(document.getElementById('count').value || 1);
  const size = document.getElementById('size').value;

  if (!prompt) {
    setStatus('Please add a prompt.', true);
    return;
  }

  buttonEl.disabled = true;
  resultsEl.innerHTML = '';
  setStatus('Generating images... this can take a minute.');

  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, modelId, count, size }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Generation failed');

    setStatus(`Done! Generated ${data.images.length} image(s) with ${data.model.label}.`);

    data.images.forEach((src, index) => {
      const figure = document.createElement('figure');
      const img = document.createElement('img');
      img.src = src;
      img.alt = `Generated image ${index + 1}`;
      img.loading = 'lazy';

      const caption = document.createElement('figcaption');
      caption.textContent = `#${index + 1} · ${data.model.label}`;

      figure.append(img, caption);
      resultsEl.append(figure);
    });
  } catch (error) {
    setStatus(error.message, true);
  } finally {
    buttonEl.disabled = false;
  }
});

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.className = isError ? 'error' : 'ok';
}
