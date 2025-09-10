import app from './app.js';
import dotenv from 'dotenv';
import getConnect from './database/getConnection.js';
dotenv.config();
getConnect(process.env.DB_URL);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
