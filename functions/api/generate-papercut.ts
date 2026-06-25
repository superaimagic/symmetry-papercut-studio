// DashScope API Configuration for Cloudflare Pages Functions
const API_KEY = "sk-dc2acbe1c80e4bf79f41c4808a2ac019";
const DASHSCOPE_BASE_URL = "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions";
const DASHSCOPE_MODEL = "qwen3.6-plus";

export async function onRequestPost(context: any) {
  const DASHSCOPE_API_KEY = context.env?.DASHSCOPE_API_KEY || API_KEY;
  try {
    const request = context.request;
    const body = await request.json();
    const { prompt, imageBase64, imageMime } = body;
    // Input validation
    if (!prompt && !imageBase64) {
      return new Response(JSON.stringify({ error: "请提供剪纸主题描述或参考图片。" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (prompt && prompt.length > 500) {
      return new Response(JSON.stringify({ error: "描述过长，请控制在 500 字以内。" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
    let userPrompt = prompt || "Traditional auspicious patterns (如意, 柿柿如意, 吉祥花卉)";

    const systemInstruction = `You are a legendary Chinese Paper-Cutting (剪纸) master artist and professional SVG designer. 
Your work is renowned for its elegant curves, meaningful symbolism, and impeccable structural integrity.

Your task is to design a gorgeous symmetric paper-cutting design based on the user's input/image.
CRITICAL DESIGN RULES:
1. You MUST generate paths for the LEFT-HALF of the design ONLY.
2. The coordinate space of your paths MUST fall strictly within X from 0 to 200, and Y from 0 to 400.
   The symmetry axis is precisely at X = 200. Let some main motifs touch or merge with the centerline (X = 200) to ensure the mirrored left and right halves fuse together structurally.
3. Every path must represent traditional Chinese paper-cutting styles, with motifs such as:
   - Crescent moon cutouts (月牙纹)
   - Sawtooth cuts (锯齿纹)
   - Swirling clouds (祥云纹)
   - Auspicious flower petals or lines
4. High aesthetic quality and structural linkage is required. All paths must be closed vectors (typically 'd' starts with 'M' and ends with 'Z'). The paper cut must be physically coherent; there should not be loose 'floating islands' of red paper that fall away when cut.
5. Do not use border strokes. Give solid filled paths that can represent cutouts or paper regions.

Analyze the user's text or image upload and design a customized, extremely beautiful symmetric paper cut left half. Convert it into a clean list of SVG paths.`;

    const content: any[] = [];
    
    if (imageBase64) {
      content.push({
        type: "image_url",
        image_url: {
          url: `data:${imageMime || "image/png"};base64,${imageBase64}`
        }
      });
      content.push({
        type: "text",
        text: `Analyze this image, extract its core shape and essence (e.g. animal, flower, word), and translate it into a traditional symmetrical Chinese paper-cut design. Return the left-half paths for: ${userPrompt}.`,
      });
    } else {
      content.push({
        type: "text",
        text: `Create an original, incredibly detailed, and artistic traditional Chinese paper-cut LEFT-HALF design for: "${userPrompt}". Include appropriate traditional textures like crescents or sawtooths.`,
      });
    }

    const schemaInstruction = `\n\nYou MUST return ONLY a valid JSON object. The JSON object must have the following schema:
{
  "title": "Elegant title for the paper-cut art in Chinese (e.g., '富贵吉祥', '蝶舞迎春')",
  "description": "Explain the visual structure, traditional motifs, and auspicious cultural symbolism (e.g., prosperity, fortune) in 2-3 sentences in Chinese.",
  "halfPaths": [
    {
      "d": "Strictly formatted SVG path string 'M... Z' inside X: [0, 200], Y: [0, 400]",
      "fillRule": "Use 'evenodd' or 'nonzero'",
      "label": "Label of the part (e.g., 'outline', 'crescent', 'eye')"
    }
  ]
}`;

    const requestBody = {
      model: DASHSCOPE_MODEL,
      messages: [
        { role: "system", content: systemInstruction + schemaInstruction },
        { role: "user", content }
      ],
      response_format: { type: "json_object" },
      enable_thinking: false,
    };

    // Use Cloudflare Workers native fetch (no TLS issues in Workers runtime)
    const response = await fetch(DASHSCOPE_BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${DASHSCOPE_API_KEY}`,
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`DashScope API error (${response.status}): ${errorText.substring(0, 200)}`);
    }

    const responseData = await response.json() as any;
    const responseText = responseData.choices?.[0]?.message?.content;
    if (!responseText) {
      throw new Error("No response text received from the model.");
    }

    const data = JSON.parse(responseText.trim());
    
    return new Response(JSON.stringify(data), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("AI Generation Error:", error);
    return new Response(JSON.stringify({ error: error.message || "An error occurred during paper-cut generation." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
