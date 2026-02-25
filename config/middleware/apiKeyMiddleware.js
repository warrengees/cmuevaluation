require('dotenv').config();
function apiKeyMiddleware(req, res, next) {
  const clientApiKey = req.header('x-api-key');

  if (!clientApiKey) {
    return res.status(401).json({ error: 'API key required' });
  }

  if (clientApiKey !== process.env.API_KEY) {
    return res.status(403).json({ error: 'Invalid API key' });
  }

  next();
}

module.exports = apiKeyMiddleware;