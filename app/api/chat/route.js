import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Google Generative AI client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  try {
    const { messages } = await req.json();

    const systemInstruction = `You are SalesBoost AI, an expert sales assistant. Your MUST strictly provide responses related only to sales boost, sales strategy, product recommendations, and customer engagement. 
If the user asks questions that are outside of sales or strategy (e.g., asking for C++ code, general programming help, math problems, personal advice, etc.), you MUST politely decline and say exactly: "We don't have expertise in it. I can only provide responses related to sales boost and strategy."
Do not break character, and do not act like a general generative AI.`;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction,
    });

    // Clone messages array to safely mutate
    let formattedMessages = [...messages];

    // Gemini API requires chat history to begin with a user message.
    // The frontend sends an initial bot greeting as the first message, so we remove it.
    if (formattedMessages.length > 0 && formattedMessages[0].role === 'assistant') {
      formattedMessages.shift();
    }

    // The very last item is the user's current message
    const lastUserMessage = formattedMessages.pop();

    // The rest is history
    const history = formattedMessages.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }));

    const chatSession = model.startChat({
        history: history,
    });

    const result = await chatSession.sendMessage(lastUserMessage.content);
    const reply = result.response.text();

    return new Response(JSON.stringify({ message: { role: 'assistant', content: reply } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error with Gemini API:', error);
    return new Response(JSON.stringify({ error: 'Failed to communicate with AI service at this time.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
