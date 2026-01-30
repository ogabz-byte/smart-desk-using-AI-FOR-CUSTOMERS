import fetch from "node-fetch";

const HF_API_URL = "https://api-inference.huggingface.co/models/gpt2"; // change if needed

interface HFResponseItem {
  generated_text: string;
}

export const generateText = async (prompt: string): Promise<string> => {
  const response = await fetch(HF_API_URL, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ inputs: prompt }),
  });

  const data = (await response.json()) as HFResponseItem[];

  return data[0]?.generated_text || "No response from Hugging Face";
};
