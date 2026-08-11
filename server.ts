import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini AI client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY não configurada no servidor.');
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

// API Health Check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'NovaSerrana Marketplace', timestamp: new Date().toISOString() });
});

// AI Product Description Generator API (Gemini)
app.post('/api/ai/describe-product', async (req, res) => {
  try {
    const { productName, category, targetAudience, keyFeatures, factoryLocation } = req.body;

    if (!productName) {
      return res.status(400).json({ error: 'Nome do produto é obrigatório' });
    }

    const prompt = `Você é um especialista em copywriting para e-commerce e marketplace de calçados do polo industrial de Nova Serrana - MG.
Gere um título otimizado para e-commerce, uma descrição atraente de 2 parágrafos destacando conforto, materiais, acabamento e durabilidade, e 5 tags relevantes.

Informações do produto:
- Nome do Produto: ${productName}
- Categoria: ${category || 'Calçados Nova Serrana'}
- Público-Alvo: ${targetAudience || 'Geral'}
- Diferenciais/Atributos: ${keyFeatures || 'Couro macio, solado antiderrapante, acabamento de fábrica'}
- Local da Fábrica: ${factoryLocation || 'Nova Serrana - MG'}

Responda em formato JSON estrito sem markdown:
{
  "title": "Título comercial otimizado",
  "description": "Descrição comercial completa em português com parágrafos claros...",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "suggestedSizes": [37, 38, 39, 40, 41, 42, 43, 44]
}`;

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const resultText = response.text || '';
    let parsedData = {};
    try {
      parsedData = JSON.parse(resultText);
    } catch {
      parsedData = {
        title: `${productName} Nova Serrana Premium`,
        description: `Conheça o ${productName}, fabricado no polo calçadista de Nova Serrana - MG com rigorosos padrões de qualidade e conforto superior.`,
        tags: ['Nova Serrana', 'Calçados', 'Direto da Fábrica', 'Conforto', 'Qualidade'],
        suggestedSizes: [37, 38, 39, 40, 41, 42, 43, 44]
      };
    }

    return res.json(parsedData);
  } catch (error: any) {
    console.error('Erro na chamada Gemini API:', error?.message || error);
    // Fallback response if API key is missing or error occurs
    return res.json({
      title: `${req.body.productName || 'Calçado Nova Serrana'} - Edição Especial Fábrica`,
      description: `O produto ${req.body.productName || 'calçado'} foi fabricado diretamente no polo industrial de Nova Serrana - MG. Oferece máximo conforto, acabamento reforçado e solado durável para o dia a dia. Ideal tanto para venda no varejo quanto no atacado.`,
      tags: ['Nova Serrana', 'Direto da Fábrica', 'Atacado e Varejo', 'Calçados', 'Lançamento'],
      suggestedSizes: [37, 38, 39, 40, 41, 42, 43, 44]
    });
  }
});

// Vite Middleware vs Static Serve
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server NovaSerrana running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
