/**
 * AI Image Generator - Multi-Model Support
 * Supports multiple AI image generation providers with a modular architecture
 */

// Model Registry - Add new models here
const MODELS = {
    'stability-ai': {
        id: 'stability-ai',
        name: 'Stability AI',
        description: 'Stable Diffusion models from Stability AI',
        requiresApiKey: true,
        apiKeyLabel: 'Stability AI API Key',
        apiKeyPlaceholder: 'sk-...',
        apiKeyLink: 'https://platform.stability.ai/',
        endpoint: 'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image',
        features: ['negative-prompt', 'steps', 'guidance', 'size', 'seed']
    },
    'openai-dalle': {
        id: 'openai-dalle',
        name: 'OpenAI DALL-E 3',
        description: 'Advanced image generation from OpenAI',
        requiresApiKey: true,
        apiKeyLabel: 'OpenAI API Key',
        apiKeyPlaceholder: 'sk-...',
        apiKeyLink: 'https://platform.openai.com/api-keys',
        endpoint: 'https://api.openai.com/v1/images/generations',
        features: ['size', 'quality', 'style']
    },
    'huggingface': {
        id: 'huggingface',
        name: 'Hugging Face',
        description: 'Open source models via Hugging Face',
        requiresApiKey: true,
        apiKeyLabel: 'Hugging Face API Token',
        apiKeyPlaceholder: 'hf_...',
        apiKeyLink: 'https://huggingface.co/settings/tokens',
        endpoint: 'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0',
        features: ['negative-prompt', 'steps', 'guidance']
    },
    'replicate': {
        id: 'replicate',
        name: 'Replicate',
        description: 'Run various models on Replicate',
        requiresApiKey: true,
        apiKeyLabel: 'Replicate API Token',
        apiKeyPlaceholder: 'r8_...',
        apiKeyLink: 'https://replicate.com/account/api-tokens',
        endpoint: 'https://api.replicate.com/v1/predictions',
        features: ['negative-prompt', 'steps', 'guidance', 'size', 'seed']
    },
    'local-sd-webui': {
        id: 'local-sd-webui',
        name: 'Local Stable Diffusion (WebUI)',
        description: '🏠 Run open-source models locally on your PC - FREE!',
        requiresApiKey: false,
        endpoint: 'http://127.0.0.1:7860/sdapi/v1/txt2img',
        localEndpoint: true,
        features: ['negative-prompt', 'steps', 'guidance', 'size', 'seed', 'sampler']
    },
    'local-comfyui': {
        id: 'local-comfyui',
        name: 'Local ComfyUI',
        description: '🏠 Advanced local workflow-based generation - FREE!',
        requiresApiKey: false,
        endpoint: 'http://127.0.0.1:8188',
        localEndpoint: true,
        features: ['negative-prompt', 'steps', 'guidance', 'size', 'seed']
    }
};

// State Management
class ImageGeneratorState {
    constructor() {
        this.currentModel = localStorage.getItem('selectedModel') || 'stability-ai';
        this.apiKeys = this.loadApiKeys();
    }

    loadApiKeys() {
        const keys = {};
        Object.keys(MODELS).forEach(modelId => {
            keys[modelId] = localStorage.getItem(`apiKey_${modelId}`) || '';
        });
        return keys;
    }

    saveApiKey(modelId, apiKey) {
        this.apiKeys[modelId] = apiKey;
        localStorage.setItem(`apiKey_${modelId}`, apiKey);
    }

    setCurrentModel(modelId) {
        this.currentModel = modelId;
        localStorage.setItem('selectedModel', modelId);
    }

    getApiKey(modelId) {
        return this.apiKeys[modelId] || '';
    }
}

// Base Model Handler
class ModelHandler {
    constructor(config) {
        this.config = config;
    }

    async generateImage(params, apiKey) {
        throw new Error('generateImage must be implemented by subclass');
    }

    validateParams(params) {
        if (!params.prompt || params.prompt.trim() === '') {
            throw new Error('Prompt is required');
        }
        return true;
    }
}

// Stability AI Handler
class StabilityAIHandler extends ModelHandler {
    async generateImage(params, apiKey) {
        this.validateParams(params);

        const formData = new FormData();
        formData.append('text_prompts[0][text]', params.prompt);
        formData.append('text_prompts[0][weight]', '1');

        if (params.negativePrompt) {
            formData.append('text_prompts[1][text]', params.negativePrompt);
            formData.append('text_prompts[1][weight]', '-1');
        }

        formData.append('cfg_scale', params.guidanceScale || 7);
        formData.append('height', params.height || 1024);
        formData.append('width', params.width || 1024);
        formData.append('steps', params.steps || 30);
        formData.append('samples', params.numImages || 1);

        if (params.seed) {
            formData.append('seed', params.seed);
        }

        const response = await fetch(this.config.endpoint, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Accept': 'application/json'
            },
            body: formData
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || `API Error: ${response.status}`);
        }

        const result = await response.json();
        return result.artifacts.map(artifact => ({
            url: `data:image/png;base64,${artifact.base64}`,
            seed: artifact.seed
        }));
    }
}

// OpenAI DALL-E Handler
class OpenAIHandler extends ModelHandler {
    async generateImage(params, apiKey) {
        this.validateParams(params);

        const size = `${params.width || 1024}x${params.height || 1024}`;
        const validSizes = ['1024x1024', '1792x1024', '1024x1792'];

        const requestBody = {
            model: 'dall-e-3',
            prompt: params.prompt,
            n: 1, // DALL-E 3 only supports n=1
            size: validSizes.includes(size) ? size : '1024x1024',
            quality: params.quality || 'standard',
            style: params.style || 'vivid'
        };

        const response = await fetch(this.config.endpoint, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || `API Error: ${response.status}`);
        }

        const result = await response.json();
        return result.data.map(img => ({
            url: img.url,
            revisedPrompt: img.revised_prompt
        }));
    }
}

// Hugging Face Handler
class HuggingFaceHandler extends ModelHandler {
    async generateImage(params, apiKey) {
        this.validateParams(params);

        const requestBody = {
            inputs: params.prompt,
            parameters: {
                negative_prompt: params.negativePrompt || '',
                num_inference_steps: params.steps || 50,
                guidance_scale: params.guidanceScale || 7.5
            }
        };

        if (params.seed) {
            requestBody.parameters.seed = params.seed;
        }

        const response = await fetch(this.config.endpoint, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(error || `API Error: ${response.status}`);
        }

        const blob = await response.blob();
        const url = URL.createObjectURL(blob);

        return [{
            url: url,
            isBlob: true
        }];
    }
}

// Replicate Handler
class ReplicateHandler extends ModelHandler {
    async generateImage(params, apiKey) {
        this.validateParams(params);

        // Using SDXL model on Replicate
        const requestBody = {
            version: "39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b",
            input: {
                prompt: params.prompt,
                negative_prompt: params.negativePrompt || '',
                width: params.width || 1024,
                height: params.height || 1024,
                num_inference_steps: params.steps || 50,
                guidance_scale: params.guidanceScale || 7.5,
                num_outputs: params.numImages || 1
            }
        };

        if (params.seed) {
            requestBody.input.seed = params.seed;
        }

        const response = await fetch(this.config.endpoint, {
            method: 'POST',
            headers: {
                'Authorization': `Token ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || `API Error: ${response.status}`);
        }

        const prediction = await response.json();

        // Poll for completion
        const result = await this.pollPrediction(prediction.id, apiKey);

        return result.output.map(url => ({ url }));
    }

    async pollPrediction(predictionId, apiKey, maxAttempts = 60) {
        for (let i = 0; i < maxAttempts; i++) {
            await new Promise(resolve => setTimeout(resolve, 1000));

            const response = await fetch(`https://api.replicate.com/v1/predictions/${predictionId}`, {
                headers: {
                    'Authorization': `Token ${apiKey}`
                }
            });

            const prediction = await response.json();

            if (prediction.status === 'succeeded') {
                return prediction;
            } else if (prediction.status === 'failed') {
                throw new Error('Image generation failed');
            }
        }

        throw new Error('Timeout waiting for image generation');
    }
}

// Local Stable Diffusion WebUI Handler
class LocalSDWebUIHandler extends ModelHandler {
    async generateImage(params, apiKey) {
        this.validateParams(params);

        const requestBody = {
            prompt: params.prompt,
            negative_prompt: params.negativePrompt || '',
            steps: params.steps || 30,
            cfg_scale: params.guidanceScale || 7.5,
            width: params.width || 512,
            height: params.height || 512,
            sampler_name: params.sampler || 'DPM++ 2M Karras',
            batch_size: params.numImages || 1,
            restore_faces: false,
            tiling: false
        };

        if (params.seed && params.seed !== '') {
            requestBody.seed = parseInt(params.seed);
        } else {
            requestBody.seed = -1; // Random seed
        }

        try {
            const response = await fetch(this.config.endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Local SD WebUI Error: ${response.status}. Make sure WebUI is running with --api flag. ${errorText}`);
            }

            const result = await response.json();

            if (!result.images || result.images.length === 0) {
                throw new Error('No images generated. Check your WebUI setup.');
            }

            return result.images.map((base64Image, index) => ({
                url: `data:image/png;base64,${base64Image}`,
                seed: result.info ? JSON.parse(result.info).seed + index : undefined
            }));
        } catch (error) {
            if (error.message.includes('fetch')) {
                throw new Error('Cannot connect to local Stable Diffusion WebUI. Make sure it\'s running at http://127.0.0.1:7860 with --api flag enabled.');
            }
            throw error;
        }
    }
}

// Local ComfyUI Handler (Basic Implementation)
class LocalComfyUIHandler extends ModelHandler {
    async generateImage(params, apiKey) {
        this.validateParams(params);

        // ComfyUI requires workflow JSON, this is a simplified version
        const workflow = {
            prompt: params.prompt,
            negative_prompt: params.negativePrompt || '',
            steps: params.steps || 20,
            cfg: params.guidanceScale || 7.5,
            width: params.width || 512,
            height: params.height || 512,
            seed: params.seed ? parseInt(params.seed) : Math.floor(Math.random() * 1000000)
        };

        try {
            // Note: ComfyUI has a more complex workflow system
            // This is a simplified implementation that requires ComfyUI API wrapper
            throw new Error('ComfyUI support requires custom workflow setup. Please use Stable Diffusion WebUI for easier local generation, or configure ComfyUI workflows manually.');
        } catch (error) {
            throw error;
        }
    }
}

// Model Factory
class ModelFactory {
    static createHandler(modelId) {
        const config = MODELS[modelId];
        if (!config) {
            throw new Error(`Unknown model: ${modelId}`);
        }

        switch (modelId) {
            case 'stability-ai':
                return new StabilityAIHandler(config);
            case 'openai-dalle':
                return new OpenAIHandler(config);
            case 'huggingface':
                return new HuggingFaceHandler(config);
            case 'replicate':
                return new ReplicateHandler(config);
            case 'local-sd-webui':
                return new LocalSDWebUIHandler(config);
            case 'local-comfyui':
                return new LocalComfyUIHandler(config);
            default:
                throw new Error(`No handler for model: ${modelId}`);
        }
    }
}

// Application State
const state = new ImageGeneratorState();

// UI Initialization
function initializeUI() {
    const modelGrid = document.getElementById('modelGrid');

    Object.values(MODELS).forEach(model => {
        const card = document.createElement('div');
        card.className = `model-card ${model.id === state.currentModel ? 'active' : ''}`;
        card.onclick = () => selectModel(model.id);

        card.innerHTML = `
            <h3>${model.name}</h3>
            <p>${model.description}</p>
            <div class="status">${model.id === state.currentModel ? '✓ Selected' : 'Click to select'}</div>
        `;

        modelGrid.appendChild(card);
    });

    updateApiKeySection();
}

function selectModel(modelId) {
    state.setCurrentModel(modelId);

    // Update UI
    document.querySelectorAll('.model-card').forEach(card => {
        card.classList.remove('active');
    });
    event.target.closest('.model-card').classList.add('active');

    updateApiKeySection();
}

function updateApiKeySection() {
    const apiKeySection = document.getElementById('apiKeySection');
    const model = MODELS[state.currentModel];

    if (model.requiresApiKey) {
        apiKeySection.classList.remove('hidden');
        apiKeySection.innerHTML = `
            <label for="apiKey">${model.apiKeyLabel}</label>
            <input
                type="password"
                id="apiKey"
                placeholder="${model.apiKeyPlaceholder}"
                value="${state.getApiKey(model.id)}"
                onchange="saveApiKey(this.value)"
            />
            <small>Get your API key from <a href="${model.apiKeyLink}" target="_blank">${model.apiKeyLink}</a></small>
        `;
    } else if (model.localEndpoint) {
        apiKeySection.classList.remove('hidden');
        apiKeySection.style.background = '#d4edda';
        apiKeySection.style.borderColor = '#28a745';
        apiKeySection.innerHTML = `
            <strong>✅ Local Model - No API Key Required!</strong><br>
            <small>Make sure ${model.name} is running at ${model.endpoint}</small><br>
            <small><a href="#local-setup" onclick="showLocalSetupGuide()">Click here for setup instructions</a></small>
        `;
    } else {
        apiKeySection.classList.add('hidden');
    }
}

function saveApiKey(apiKey) {
    state.saveApiKey(state.currentModel, apiKey);
    showMessage('API key saved successfully!', 'success');
}

function toggleAdvanced() {
    const advanced = document.getElementById('advancedOptions');
    advanced.classList.toggle('hidden');
}

async function generateImage() {
    const prompt = document.getElementById('prompt').value;
    const negativePrompt = document.getElementById('negativePrompt').value;
    const numImages = parseInt(document.getElementById('numImages').value);
    const width = parseInt(document.getElementById('width').value);
    const height = parseInt(document.getElementById('height').value);
    const steps = parseInt(document.getElementById('steps').value);
    const guidanceScale = parseFloat(document.getElementById('guidanceScale').value);
    const seed = document.getElementById('seed').value;

    if (!prompt.trim()) {
        showMessage('Please enter a prompt', 'error');
        return;
    }

    const currentModelConfig = MODELS[state.currentModel];
    const apiKey = state.getApiKey(state.currentModel);

    // Check API key only for models that require it
    if (currentModelConfig.requiresApiKey && !apiKey) {
        showMessage('Please configure your API key first', 'error');
        return;
    }

    const generateBtn = document.querySelector('.generate-btn');
    generateBtn.disabled = true;
    generateBtn.textContent = 'Generating...';

    showLoading();

    try {
        const handler = ModelFactory.createHandler(state.currentModel);

        const params = {
            prompt,
            negativePrompt,
            numImages,
            width,
            height,
            steps,
            guidanceScale,
            seed: seed ? parseInt(seed) : undefined
        };

        const images = await handler.generateImage(params, apiKey);
        displayImages(images, params);
        showMessage('Images generated successfully!', 'success');
    } catch (error) {
        console.error('Generation error:', error);
        showMessage(`Error: ${error.message}`, 'error');
        hideLoading();
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = 'Generate Image';
    }
}

function showLoading() {
    const results = document.getElementById('results');
    results.classList.remove('hidden');

    const imageGrid = document.getElementById('imageGrid');
    imageGrid.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Generating your image with ${MODELS[state.currentModel].name}...</p>
            <p>This may take 10-60 seconds depending on the model.</p>
        </div>
    `;
}

function hideLoading() {
    const imageGrid = document.getElementById('imageGrid');
    imageGrid.innerHTML = '';
}

function displayImages(images, params) {
    const imageGrid = document.getElementById('imageGrid');
    imageGrid.innerHTML = '';

    images.forEach((image, index) => {
        const resultDiv = document.createElement('div');
        resultDiv.className = 'image-result';

        let infoHTML = `<div class="image-info">
            <strong>Model:</strong> ${MODELS[state.currentModel].name}<br>
            <strong>Prompt:</strong> ${params.prompt.substring(0, 100)}${params.prompt.length > 100 ? '...' : ''}
        `;

        if (image.seed) {
            infoHTML += `<br><strong>Seed:</strong> ${image.seed}`;
        }

        if (image.revisedPrompt) {
            infoHTML += `<br><strong>Revised Prompt:</strong> ${image.revisedPrompt.substring(0, 100)}...`;
        }

        infoHTML += '</div>';

        resultDiv.innerHTML = `
            <img src="${image.url}" alt="Generated image ${index + 1}" />
            ${infoHTML}
            <div class="image-actions">
                <button onclick="downloadImage('${image.url}', ${index})">Download</button>
                <button onclick="copyPrompt('${params.prompt.replace(/'/g, "\\'")}')">Copy Prompt</button>
            </div>
        `;

        imageGrid.appendChild(resultDiv);
    });
}

function downloadImage(url, index) {
    const link = document.createElement('a');
    link.href = url;
    link.download = `ai-generated-image-${Date.now()}-${index}.png`;
    link.click();
}

function copyPrompt(prompt) {
    navigator.clipboard.writeText(prompt).then(() => {
        showMessage('Prompt copied to clipboard!', 'success');
    });
}

function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.error, .success');
    existingMessages.forEach(msg => msg.remove());

    const messageDiv = document.createElement('div');
    messageDiv.className = type;
    messageDiv.textContent = message;

    const container = document.querySelector('.container');
    container.insertBefore(messageDiv, container.firstChild);

    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeUI);
