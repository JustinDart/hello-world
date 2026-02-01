# 🏠 Local AI Image Generation Setup Guide

This guide will help you set up **FREE, open-source AI image generation** running locally on your computer - no API keys or cloud costs required!

## Why Run Locally?

- ✅ **FREE** - No API costs, generate unlimited images
- ✅ **Private** - Your prompts and images stay on your computer
- ✅ **Offline** - Works without internet (after initial setup)
- ✅ **Customizable** - Install any Stable Diffusion model
- ✅ **Fast** - Depends on your GPU, but no network latency

## System Requirements

### Minimum Requirements
- **GPU**: NVIDIA GPU with 4GB+ VRAM (GTX 1650 or better)
  - AMD GPUs work but are slower (via DirectML)
  - CPU-only mode is very slow but possible
- **RAM**: 8GB minimum, 16GB+ recommended
- **Storage**: 10-20GB free space for software and models
- **OS**: Windows 10/11, Linux, or macOS (with limitations)

### Recommended Setup
- **GPU**: RTX 3060 or better (8GB+ VRAM)
- **RAM**: 16GB+
- **Storage**: SSD with 30GB+ free space

## Option 1: Stable Diffusion WebUI (AUTOMATIC1111) - Recommended

This is the most popular and easiest option for beginners.

### Step 1: Install Prerequisites

#### Windows:
1. **Install Python 3.10.6**
   - Download from: https://www.python.org/downloads/release/python-3106/
   - ⚠️ Check "Add Python to PATH" during installation
   - Verify: Open CMD and type `python --version`

2. **Install Git**
   - Download from: https://git-scm.com/download/win
   - Use default settings during installation
   - Verify: Open CMD and type `git --version`

#### Linux:
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install wget git python3 python3-venv python3-pip

# Fedora
sudo dnf install wget git python3

# Arch
sudo pacman -S wget git python3
```

#### macOS:
```bash
# Install Homebrew first: https://brew.sh
brew install cmake protobuf rust python@3.10 git wget
```

### Step 2: Download Stable Diffusion WebUI

Open terminal/command prompt and run:

```bash
# Windows (CMD or PowerShell)
cd C:\
git clone https://github.com/AUTOMATIC1111/stable-diffusion-webui.git
cd stable-diffusion-webui

# Linux/macOS
cd ~
git clone https://github.com/AUTOMATIC1111/stable-diffusion-webui.git
cd stable-diffusion-webui
```

### Step 3: Download a Model

You need at least one Stable Diffusion model. Here are the best options:

#### Option A: Stable Diffusion XL (SDXL) - Best Quality
```bash
# Create models directory
mkdir -p models/Stable-diffusion

# Download SDXL Base model (6.9 GB)
cd models/Stable-diffusion
wget https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0/resolve/main/sd_xl_base_1.0.safetensors
```

#### Option B: Stable Diffusion 1.5 - Faster, Lower VRAM
```bash
# Download SD 1.5 model (4 GB)
cd models/Stable-diffusion
wget https://huggingface.co/runwayml/stable-diffusion-v1-5/resolve/main/v1-5-pruned-emaonly.safetensors
```

#### Option C: Browse and Download Models Manually
1. Visit https://civitai.com or https://huggingface.co/models
2. Download `.safetensors` or `.ckpt` model files
3. Place them in `stable-diffusion-webui/models/Stable-diffusion/`

### Step 4: Launch WebUI with API Enabled

⚠️ **IMPORTANT**: You must launch with `--api` flag for the image generator to work!

#### Windows:
1. Edit `webui-user.bat` in a text editor
2. Find the line with `COMMANDLINE_ARGS=`
3. Change it to: `set COMMANDLINE_ARGS=--api --listen`
4. Save and double-click `webui-user.bat`

Or run directly:
```cmd
webui-user.bat --api --listen
```

#### Linux/macOS:
```bash
./webui.sh --api --listen
```

#### First Launch Notes:
- First launch takes 5-15 minutes (downloads dependencies)
- Subsequent launches take 30-60 seconds
- You'll see "Running on local URL: http://127.0.0.1:7860"

### Step 5: Verify Installation

1. Open browser and go to: http://127.0.0.1:7860
2. You should see the Stable Diffusion WebUI interface
3. Try generating an image to make sure it works
4. Check API is enabled: http://127.0.0.1:7860/docs (should show API documentation)

### Step 6: Use with AI Image Generator

1. Keep WebUI running in the background
2. Open `ai-image-generator.html` in your browser
3. Select "Local Stable Diffusion (WebUI)" model
4. No API key needed - start generating!

## Option 2: ComfyUI (Advanced Users)

ComfyUI is more powerful but has a steeper learning curve.

### Installation

```bash
# Clone repository
git clone https://github.com/comfyanonymous/ComfyUI.git
cd ComfyUI

# Install dependencies
pip install torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/cu121
pip install -r requirements.txt

# Download models (same as WebUI)
# Place in ComfyUI/models/checkpoints/

# Launch
python main.py --listen --port 8188
```

ComfyUI requires custom workflow setup and is not fully integrated with our simple interface yet.

## Troubleshooting

### "CUDA out of memory" Error
**Solutions:**
1. Use smaller image sizes (512x512 instead of 1024x1024)
2. Lower batch size to 1
3. Add `--medvram` or `--lowvram` to launch args
4. Close other GPU-using applications

### "No module named 'tkinter'" (Linux)
```bash
sudo apt install python3-tk
```

### "Torch is not able to use GPU" Error
**Solutions:**
1. Make sure you have NVIDIA GPU drivers installed
2. Reinstall PyTorch with CUDA:
   ```bash
   pip install torch torchvision --force-reinstall --index-url https://download.pytorch.org/whl/cu121
   ```

### WebUI won't start
1. Delete `venv` folder and try again
2. Make sure Python 3.10.6 is installed (not 3.11 or 3.12)
3. Run as administrator (Windows)

### "Connection refused" in Image Generator
1. Make sure WebUI is running
2. Check it launched with `--api` flag
3. Verify you can access http://127.0.0.1:7860 in browser
4. Check firewall isn't blocking port 7860

### Slow Generation
**Normal speeds:**
- RTX 3060: ~10-20 seconds for 512x512
- RTX 3090: ~5-10 seconds for 1024x1024
- CPU only: 5-30 minutes (not recommended)

**Speed improvements:**
1. Use smaller models (SD 1.5 instead of SDXL)
2. Reduce steps (20-30 instead of 50)
3. Use DPM++ samplers (fastest)
4. Add `--xformers` to launch args (Windows/Linux with NVIDIA)

## Recommended Settings for Local Generation

### For Fast Generation (Lower Quality)
- Model: SD 1.5
- Size: 512x512
- Steps: 20-25
- Sampler: DPM++ 2M Karras
- CFG Scale: 7

### For Best Quality (Slower)
- Model: SDXL
- Size: 1024x1024
- Steps: 30-40
- Sampler: DPM++ 2M Karras or Euler a
- CFG Scale: 7-9

## Finding and Installing More Models

### Popular Model Sites
1. **Civitai** (https://civitai.com)
   - Largest model library
   - User ratings and examples
   - Many specialized models

2. **Hugging Face** (https://huggingface.co/models)
   - Official models
   - Open source focus

3. **Model Types:**
   - **Checkpoint**: Full models (.safetensors, .ckpt)
   - **LoRA**: Style modifiers (lighter, used with base models)
   - **VAE**: Quality enhancers
   - **Embeddings**: Textual inversions

### Installing Models
1. Download `.safetensors` file (recommended) or `.ckpt`
2. Place in `models/Stable-diffusion/`
3. Restart WebUI or click "Refresh" button
4. Select model from dropdown in WebUI or generator

## Advanced Configuration

### Launch Arguments Reference

```bash
# Essential
--api              # Enable API (REQUIRED for our generator)
--listen          # Allow network access
--port 7860       # Change port if needed

# Performance
--xformers        # Faster generation (NVIDIA only)
--medvram         # For 6-8GB VRAM
--lowvram         # For 4-6GB VRAM
--no-half         # Fix issues on some GPUs
--precision full  # Better quality, slower

# Features
--autolaunch      # Open browser automatically
--theme dark      # Dark mode
--gradio-auth user:pass  # Add password protection
```

Example optimized launch:
```bash
# High-end GPU (RTX 3080+)
./webui.sh --api --listen --xformers

# Mid-range GPU (GTX 1660, RTX 2060)
./webui.sh --api --listen --medvram --xformers

# Low VRAM (4GB)
./webui.sh --api --listen --lowvram --opt-split-attention
```

## Using Multiple Models

The beauty of local generation is you can switch models instantly:

1. Download multiple models to `models/Stable-diffusion/`
2. In WebUI interface, select different models from dropdown
3. No need to restart - switch on the fly!

**Recommended Model Collection:**
- SDXL Base - photorealistic, general purpose
- SD 1.5 - faster generation, more models available
- Anime/Cartoon model (from Civitai) - stylized art
- DreamShaper - balanced quality/speed

## Next Steps

Once you have local generation working:

1. **Experiment with samplers** - different algorithms for different styles
2. **Try LoRAs** - add specific styles or concepts
3. **Use ControlNet** - guide generation with reference images
4. **Install extensions** - add features to WebUI
5. **Join community** - r/StableDiffusion, Discord servers

## Resource Links

- **Stable Diffusion WebUI**: https://github.com/AUTOMATIC1111/stable-diffusion-webui
- **Installation Guide**: https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki
- **ComfyUI**: https://github.com/comfyanonymous/ComfyUI
- **Model Downloads**: https://civitai.com, https://huggingface.co
- **Community**: r/StableDiffusion, r/LocalLLaMA
- **Prompt Guide**: https://stable-diffusion-art.com/prompt-guide/

## Comparison: Local vs Cloud APIs

| Feature | Local (WebUI) | Cloud APIs |
|---------|---------------|------------|
| Cost | Free (after setup) | $0.002-0.08 per image |
| Speed | Depends on GPU | Fast, consistent |
| Quality | Same models | Same models |
| Privacy | 100% private | Sent to servers |
| Setup | 30-60 min | 2 minutes |
| Models | Any model | Limited selection |
| Offline | Yes (after setup) | No |
| Customization | Unlimited | Limited |

## Tips for Best Results

1. **Be specific in prompts** - describe lighting, style, composition
2. **Use negative prompts** - exclude unwanted elements
3. **Start with lower resolution** - test prompts at 512x512 first
4. **Save seeds you like** - reproduce good results
5. **Batch generate** - create variations by keeping seed random
6. **Learn prompt syntax** - (word:1.2) for emphasis, [word] for de-emphasis
7. **Use quality tags** - "masterpiece, best quality, highly detailed"

## Support

If you get stuck:
1. Check the troubleshooting section above
2. Visit WebUI GitHub issues
3. Search r/StableDiffusion
4. Check SD WebUI wiki
5. Join Discord communities

---

**Happy local generating! 🎨**

No API keys, no limits, complete freedom!
