---
title: Llama 3 AI Assistant
emoji: 🦙
colorFrom: blue
colorTo: indigo
sdk: docker
pinned: false
---
# Llama 3 AI Chat Application

I've successfully converted your Jupyter notebook into a full, production-ready web application using a modern tech stack and premium aesthetics.

## What's Included

1. **Python FastAPI Backend** (`app.py`):
   - Replaced notebook cells with a robust REST API endpoint (`/api/chat`).
   - Automatically handles the HuggingFace `InferenceClient`.
   - Uses asynchronous capabilities for high performance and concurrency.
   - Automatically sets up CORS and statically serves your frontend.

2. **Premium Frontend UI** (`static/`):
   - **`index.html`**: A highly semantic layout featuring Phosphor icons.
   - **`style.css`**: Features a premium "glassmorphism" aesthetic with a dynamic floating orb background, dark mode palette, smooth gradients, and micro-animations (like a bouncing typing indicator).
   - **`script.js`**: Connects your UI to the backend smoothly, handling chat history and displaying loading states seamlessly.

## How to Run

I've already set up a virtual environment and installed the necessary dependencies (`requirements.txt`) in `/home/ali/llama/venv`. The server is currently running, but if you need to restart it, simply run:

```bash
cd /home/ali/llama
source venv/bin/activate
python app.py
```

Then, open your web browser and go to:
**http://localhost:8000**

You will be greeted with the premium Llama-3 AI chat interface!

# Deployed-Llama-3-AI-Assistant

Live Demo: https://mubashir1837-llama-3-ai-assistant.hf.space
