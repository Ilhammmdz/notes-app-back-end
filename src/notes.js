const { nanoid } = require('nanoid');
// const notes = require('./notes');
// const  notes = [];

const addNoteHandler = (Request, h) => {
  const { title, tags, body } = Request.payload;

  const id = nanoid(16);
  const createdAt = new Date().toISOString();
  const updatedAt = createdAt;

  const newNote = {
    title, tags, body, id, createdAt, updatedAt,
  };

  notes.push(newNote);
};
const notes = [];

export default notes;
