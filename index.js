const express = require('express');
const cors = require('cors');

let notes = [
  {
    id: '1',
    content: 'HTML is easy',
    important: true,
  },
  {
    id: '2',
    content: 'Browser can execute only JavaScript',
    important: false,
  },
  {
    id: '3',
    content: 'GET and POST are the most important methods of HTTP protocol',
    important: true,
  },
];

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('dist'));

const requestLogger = (req, res, next) => {
  console.log(req.body);
  next();
};

app.use(requestLogger);

const generateId = () => {
  const maxId =
    notes.length > 0 ? Math.max(...notes.map((note) => Number(note.id))) : 0;

  return String(maxId + 1);
};

app.get('/', (req, res) => {
  res.send('<h1>Hello world!</h1>');
});

app.get('/api/notes', (req, res) => {
  res.json(notes);
});

app.get('/api/notes/:id', (req, res) => {
  const id = req.params.id;
  const note = notes.find((note) => note.id === id);

  if (note) {
    res.json(note);
  } else {
    res.status(404).send(`note of id ${id} is not found`);
  }
});

app.post('/api/notes', (req, res) => {
  const body = req.body;

  if (!body) {
    return res.status(400).json({ error: 'Error !' });
  }

  if (!body.content) {
    return res.status(400).json({ error: 'content missing!' });
  }

  // 在 server 做值給予的動作，而不是直接將使用者送來的
  // request body 存進 server，這樣就算使用者有送多餘的
  // 欄位，會自動被丟棄。 這邊有一點類似之前在 C# 做的練習
  const note = {
    content: body.content,
    important: body.important || false,
    id: generateId(),
  };

  notes = notes.concat(note);

  res.json(note);
});

app.delete('/api/notes/:id', (req, res) => {
  const id = req.params.id;
  notes = notes.filter((note) => note.id !== id);

  res.status(204).end();
});

const unknowEndPoint = (req, res) => {
  return res.status(404).send({ error: 'unknown point' });
};
app.use(unknowEndPoint);

const PORT = process.env.PORT || 3001;
app.listen(PORT);
console.log(`Server running on port ${PORT}`);
