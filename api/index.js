/**
 * Vercel serverless entry — reuses the existing Express app from ../server.js.
 * No app logic is duplicated here. DB connection is cached across warm invocations.
 */
const app = require('../server');

module.exports = async (req, res) => {
  try {
    await app.connectDB();
  } catch (e) {
    res.status(500).json({ error: 'Database unavailable' });
    return;
  }
  return app(req, res);
};
