# 🎨 AI Image Generator - Multi-Model Support

A powerful, flexible web-based AI image generator that supports multiple AI models. Switch between different providers seamlessly and generate stunning images with various AI backends.

## ✨ Features

- **Multi-Model Support**: Switch between different AI image generation models
- **Modern UI**: Clean, responsive interface with real-time previews
- **Advanced Controls**: Fine-tune generation parameters
- **Secure Storage**: API keys stored locally in browser
- **Easy Extension**: Modular architecture for adding new models
- **No Backend Required**: Pure client-side application

## 🤖 Supported Models

### 1. Stability AI (Stable Diffusion XL)
- High-quality, open-source image generation
- Fine control over generation parameters
- Supports negative prompts and seeds
- **API Key**: Get from [platform.stability.ai](https://platform.stability.ai/)

### 2. OpenAI DALL-E 3
- Advanced image generation with prompt enhancement
- Multiple size options
- Quality and style controls
- **API Key**: Get from [platform.openai.com](https://platform.openai.com/api-keys)

### 3. Hugging Face
- Access to open-source models
- Free tier available
- Stable Diffusion XL support
- **API Token**: Get from [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)

### 4. Replicate
- Run various models on cloud infrastructure
- Pay-per-use pricing
- Support for latest models
- **API Token**: Get from [replicate.com/account/api-tokens](https://replicate.com/account/api-tokens)

## 🚀 Getting Started

### Quick Start

1. Open `ai-image-generator.html` in a modern web browser
2. Select your preferred AI model
3. Enter your API key (obtained from the model provider)
4. Enter a prompt describing your desired image
5. Click "Generate Image"

### Getting API Keys

#### Stability AI
1. Visit [platform.stability.ai](https://platform.stability.ai/)
2. Create an account or sign in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste into the generator

#### OpenAI
1. Visit [platform.openai.com](https://platform.openai.com/signup)
2. Create an account and add payment method
3. Go to API Keys section
4. Create a new secret key
5. Copy and paste into the generator

#### Hugging Face
1. Visit [huggingface.co](https://huggingface.co/join)
2. Create a free account
3. Go to Settings → Access Tokens
4. Create a new token with read permissions
5. Copy and paste into the generator

#### Replicate
1. Visit [replicate.com](https://replicate.com/)
2. Sign up for an account
3. Go to Account → API Tokens
4. Copy your API token
5. Paste into the generator

## 📖 Usage Guide

### Basic Usage

1. **Select Model**: Click on the model card you want to use
2. **Configure API Key**: Enter your API key for the selected model
3. **Enter Prompt**: Describe the image you want to generate
4. **Generate**: Click the "Generate Image" button

### Advanced Options

Toggle advanced options to access:

- **Number of Images**: Generate multiple variations (1-4)
- **Width/Height**: Control image dimensions (256-2048px)
- **Steps**: Number of inference steps (more = higher quality, slower)
- **Guidance Scale**: How closely to follow the prompt (1-20)
- **Seed**: Use specific seed for reproducible results
- **Negative Prompt**: Specify what you don't want in the image

### Tips for Better Results

1. **Be Descriptive**: Include details about style, lighting, composition
2. **Use Negative Prompts**: Exclude unwanted elements
3. **Experiment with Seeds**: Save seeds of images you like
4. **Adjust Guidance Scale**: Higher values follow prompt more strictly
5. **Try Different Models**: Each model has unique strengths

## 🛠️ Technical Architecture

### Modular Design

The application uses a modular architecture that makes it easy to add new models:

```javascript
// Each model has a handler class
class ModelHandler {
    async generateImage(params, apiKey) {
        // Implementation specific to the model
    }
}

// Models are registered in MODELS configuration
const MODELS = {
    'model-id': {
        name: 'Model Name',
        description: 'Description',
        endpoint: 'https://api.endpoint.com',
        // ... other config
    }
};
```

### Adding a New Model

To add a new AI model:

1. **Register the Model** in `MODELS` object:

```javascript
'new-model': {
    id: 'new-model',
    name: 'New Model Name',
    description: 'Description of the model',
    requiresApiKey: true,
    apiKeyLabel: 'API Key Label',
    apiKeyPlaceholder: 'key-...',
    apiKeyLink: 'https://provider.com/api-keys',
    endpoint: 'https://api.provider.com/endpoint',
    features: ['negative-prompt', 'steps', 'guidance']
}
```

2. **Create a Handler Class**:

```javascript
class NewModelHandler extends ModelHandler {
    async generateImage(params, apiKey) {
        this.validateParams(params);

        // Make API request
        const response = await fetch(this.config.endpoint, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                prompt: params.prompt,
                // ... other parameters
            })
        });

        // Parse and return results
        const result = await response.json();
        return result.images.map(img => ({ url: img.url }));
    }
}
```

3. **Register in Factory**:

```javascript
class ModelFactory {
    static createHandler(modelId) {
        // ... existing cases
        case 'new-model':
            return new NewModelHandler(config);
    }
}
```

## 🔒 Privacy & Security

- **Local Storage Only**: API keys are stored in your browser's localStorage
- **No Server**: All processing happens client-side
- **Direct API Calls**: Your keys never pass through third-party servers
- **Clear Data**: Clear browser data to remove stored API keys

## 💰 Pricing Information

Each model has different pricing:

- **Stability AI**: Pay per image, ~$0.002-0.008 per image
- **OpenAI DALL-E 3**: ~$0.040-0.080 per image
- **Hugging Face**: Free tier available, paid for more usage
- **Replicate**: Pay per second of compute time

Check each provider's website for current pricing.

## 🐛 Troubleshooting

### API Key Errors
- Verify your API key is correct
- Check that you have credits/balance with the provider
- Ensure the API key has proper permissions

### Network Errors
- Check your internet connection
- Verify the API endpoint is accessible
- Some corporate networks may block API calls

### Generation Errors
- Reduce image size if generation fails
- Lower the number of steps
- Try a different model
- Check if prompt violates content policies

### Image Not Displaying
- Check browser console for errors
- Verify CORS is not blocking the image
- Try a different browser

## 🔄 Browser Compatibility

Tested and working on:
- Chrome/Edge (v90+)
- Firefox (v88+)
- Safari (v14+)

Requires JavaScript enabled and modern browser features:
- Fetch API
- Local Storage
- ES6+ JavaScript

## 📝 Example Prompts

### Photorealistic
```
A professional photograph of a sunset over mountains, golden hour lighting,
detailed clouds, 8k, high quality, sharp focus
```

### Artistic
```
An oil painting of a medieval castle, impressionist style, vibrant colors,
painted by Claude Monet, masterpiece
```

### Fantasy
```
A fantasy dragon perched on a crystal tower, magical atmosphere, glowing runes,
detailed scales, epic lighting, digital art
```

### Character
```
Portrait of a cyberpunk character with neon hair, futuristic city background,
cinematic lighting, highly detailed, 4k
```

## 🤝 Contributing

To extend this project:

1. Add new model handlers in the JavaScript file
2. Register models in the MODELS configuration
3. Update documentation with new model details
4. Test thoroughly with the model's API

## 📄 License

This project is open source and available for personal and commercial use.

## 🙏 Acknowledgments

- Stability AI for Stable Diffusion
- OpenAI for DALL-E
- Hugging Face for model hosting
- Replicate for cloud inference

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review API provider documentation
3. Verify API key and credits
4. Check browser console for errors

---

**Happy Creating! 🎨**

Generate amazing images with the power of AI!
