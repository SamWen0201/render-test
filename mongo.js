const mongoose = require('mongoose');

if (process.argv.length < 3) {
  console.log('give password as argument');
  process.exit(1);
}

const password = process.argv[2];

const url = `mongodb+srv://admin:${password}@cluster0.wlwnuck.mongodb.net/noteApp?retryWrites=true&w=majority&appName=Cluster0`;

mongoose.set('strictQuery', false);

mongoose.connect(url, { family: 4 });

const noteSchema = new mongoose.Schema({
  content: String,
  important: Boolean,
});

const Note = mongoose.model('Note', noteSchema);

// const note = new Note({
//   content: 'HTML is easy',
//   important: true,
// });
// const note = new Note({
//   content: 'CSS is HARD! !!',
//   important: false,
// });
// note.save().then((result) => {
//   console.log('note saved!');
//   // mongoose.connection.close();
// });

// GET ALL NOTES
// Note.find({}).then((result) => {
//   console.log('All notes: ');
//   result.forEach((note) => {
//     console.log(note);
//   });

//   // mongoose.connection.close();
// });
// // GET ALL NOTES that important: true
// Note.find({ important: true }).then((result) => {
//   console.log('Important notes:');
//   result.forEach((note) => {
//     console.log(note);
//   });
// });
// GET ALL NOTES that important: false
Note.find({ important: false }).then((result) => {
  console.log('Unimportant notes:');
  result.forEach((note) => {
    console.log(note);
  });

  mongoose.connection.close();
});
