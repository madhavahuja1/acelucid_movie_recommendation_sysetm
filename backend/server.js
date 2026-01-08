import Fastify from 'fastify';
import cors from '@fastify/cors';
import dotenv from 'dotenv';
import Groq from 'groq-sdk';     // ✅ Correct import
import mongoose from 'mongoose';
import MovieRequest from './models/MovieRequest.js';

// Load environment variables
dotenv.config();

const fastify = Fastify({
  logger: true
});

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/movie_recommender');
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Validate Groq API key
if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === '') {
  console.warn('⚠️ WARNING: GROQ_API_KEY missing.');
  console.warn('👉 Add it to backend/.env');
  console.warn('👉 Get a key from https://console.groq.com/');
}

// Initialize Groq client
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

// POST /api/recommend endpoint
fastify.post('/api/recommend', async (request, reply) => {
  try {
    const { prompt } = request.body;

    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return reply.code(400).send({ error: 'Prompt is required' });
    }

    // Call Groq AI
    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: 'You are a movie recommendation engine. Provide only movie titles.'
        },
        {
          role: 'user',
          content: `Suggest 5 movies that match: ${prompt}. Only return movie titles, one per line.`
        }
      ],
      max_tokens: 200,
      temperature: 0.7
    });
    
    const responseText = completion.choices[0]?.message?.content || '';
    console.log('AI Raw Output:', responseText);

    const movies = responseText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .map(line => line.replace(/^\d+\.\s*/, '').replace(/^[-•]\s*/, ''))
      .slice(0, 5);

    if (movies.length === 0) {
      return reply.code(500).send({ error: 'Failed to generate movie recommendations' });
    }

    // Save request to MongoDB
    const movieRequest = new MovieRequest({
      user_input: prompt,
      recommended_movies: movies
    });

    await movieRequest.save();

    return reply.send({ movies });
  } catch (error) {
    console.error('❌ Error in /api/recommend:', error);

    let errorMessage = 'Internal server error';
    if (error.message?.includes('API key') || error.message?.includes('authentication')) {
      errorMessage = 'Invalid or missing Groq API key.';
    } else if (error.message?.includes('MongoDB') || error.message?.includes('mongoose')) {
      errorMessage = 'MongoDB connection failure.';
    }

    return reply.code(500).send({ error: errorMessage });
  }
});

// Health check
fastify.get('/health', async () => {
  return { status: 'ok' };
});

// Start server
const start = async () => {
  try {
    await fastify.register(cors, { origin: true });
    await connectDB();

    const port = process.env.PORT || 3001;
    await fastify.listen({ port, host: '0.0.0.0' });
    console.log(`🚀 Server running on http://localhost:${port}`);
  } catch (error) {
    fastify.log.error(error);
    process.exit(1);
  }
};

start();
