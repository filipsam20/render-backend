import express from 'express';
import cors from 'cors';

const app = express();

// allow any origin (for demo)
app.use(cors());

app.get('/p', (req, res) => {
  res.json({
    message: 'Hello from backend 👋',
    time: new Date().toISOString(),
  });
});

app.get('/api', (req, res) => {
  res.send('Backend is running');
});

app.all('*', (req, res) => {
 // res.status(404).json({ error: 'yes' });
   res.json({
    message: 'Hello from backend 👋',
    time: new Date().toISOString(),
  });
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Backend listening on ${port}`);
});
