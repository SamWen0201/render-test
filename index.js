require('dotenv').config();
const express = require('express');

const Note = require('./note');
//#region utils function logWithCount

let count = 0;
const countPlus = () => {
  count++;
};
const logWithCount = (...messages) => {
  console.log(...messages, count);
  countPlus();
};
//#endregion

//#region EXPRESS SERVER
const app = express();
// app.use(cors());
app.use(express.json());
// app.use(express.static('dist'));

const requestLogger = (req, res, next) => {
  // console.log(req.body);
  next();
};

app.use(requestLogger);

// const generateId = () => {
//   const maxId =
//     notes.length > 0 ? Math.max(...notes.map((note) => Number(note.id))) : 0;

//   return String(maxId + 1);
// };

app.get('/', (req, res) => {
  res.send('<h1>Server is running!</h1>');
});

// 取所有 note 資料
app.get('/api/notes', (req, res, next) => {
  Note.find({})
    .then((notes) => {
      res.json(notes);
    })
    .catch((error) => next(error));
});

// 取特定 note 資料（用 id 搜尋）
app.get('/api/notes/:id', (req, res, next) => {
  const id = req.params.id;
  Note.findById(id)
    .then((note) => {
      if (note) {
        res.json(note);
      } else {
        res.status(404).end();
      }
    })
    .catch((error) => next(error));
});

// 新增一筆 note
app.post('/api/notes', (req, res, next) => {
  const body = req.body;

  if (!body) {
    return res.status(400).json({ error: 'Error !' });
  }

  // 在 server 做值給予的動作，而不是直接將使用者送來的
  // request body 存進 server，這樣就算使用者有送多餘的
  // 欄位，會自動被丟棄。 這邊有一點類似之前在 C# 做的練習
  const note = new Note({
    content: body.content,
    important: body.important || false,
  });

  note
    .save()
    .then((newNote) => {
      res.json(newNote);
    })
    .catch((error) => next(error));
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
// error handler middleware must be the last middleware
const errorHandler = (error, req, res, next) => {
  console.log(error.messages);

  if (error.name === 'CastError') {
    return res.status(400).send({ error: 'malformatted id!' });
  } else if (error.name === 'ValidatorError') {
    return res.status(400).json({ error: error.messages });
  }
  next(error);
};
app.use(errorHandler);

const PORT = process.env.PORT || 3001;
app.listen(PORT);
console.log(`Server running on port ${PORT}`);

//#endregion
