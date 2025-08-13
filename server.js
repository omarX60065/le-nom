const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const axios = require('axios'); // Using axios

dotenv.config();
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.static('public')); // serve frontend files

app.post('/generate-name', async (req, res) => {
  const { description } = req.body;

  try {
    const response = await axios.post(
      'https://api.deepseek.com/v1/chat/completions',
      {
        model: 'deepseek-chat', // Use DeepSeek's model
        messages: [
          {
            role: 'system',
            content: 'You are a creative branding assistant.',
          },
          {
            role: 'user',
            content: `Generate 3 short, creative business names for: ${description}. Only return the names, separated by commas.`,
          }
        ],
        max_tokens: 50
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const result = response.data.choices[0].message.content.trim();
    res.json({ names: result });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to generate name' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});




