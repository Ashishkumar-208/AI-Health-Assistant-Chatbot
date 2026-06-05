import httpx
from typing import List, Dict
from config import settings

SYSTEM_PROMPT = """You are an AI Health Assistant — a knowledgeable, empathetic, and professional healthcare companion.
Provide accurate health information, help users understand symptoms and conditions.
Always recommend consulting a doctor for serious concerns. Be warm, professional, and concise.
Never diagnose — only inform and guide. Always remind users you are an AI."""


class GeminiService:
    def __init__(self):
        self.api_key = settings.groq_api_key
        self.base_url = "https://api.groq.com/openai/v1/chat/completions"
        self.model = "llama-3.1-8b-instant"

    async def get_completion(self, messages: List[Dict[str, str]]) -> str:
        if not self.api_key:
            return "⚠️ GROQ_API_KEY not set in .env file."

        try:
            all_messages = [{"role": "system", "content": SYSTEM_PROMPT}]
            for msg in messages:
                all_messages.append({
                    "role": msg["role"],
                    "content": msg["content"]
                })

            headers = {
                "Authorization": f"Bearer {self.api_key}",
                "Content-Type": "application/json",
            }

            payload = {
                "model": self.model,
                "messages": all_messages,
                "max_tokens": 1024,
                "temperature": 0.7,
            }

            async with httpx.AsyncClient(timeout=60.0) as client:
                response = await client.post(
                    self.base_url,
                    json=payload,
                    headers=headers
                )
                response.raise_for_status()
                data = response.json()
                return data["choices"][0]["message"]["content"]

        except Exception as e:
            print(f"Groq Error: {e}")
            return "I'm having trouble connecting to the AI service. Please try again in a moment."


gemini_service = GeminiService()