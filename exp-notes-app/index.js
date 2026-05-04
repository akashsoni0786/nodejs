import express from 'express';
const app = express();
const PORT = 3000;
app.use(express.json());

const notes =[];
app.get('/', (req, res) => {
  res.send('Welcome to the Notes App!');
});
app.get('/notes', (req, res) => {
  res.json({data:notes,success:true});
});
app.post("/addnote", (req, res) => {
  const { title, content } = req.body;
    if (!title || !content) {
        return res.status(400).json({ error: "Title and content are required" });
    }
    const newNote = { id:notes.length+1, title, content };
    notes.push(newNote);
    res.status(201).json({ data: newNote, success: true,message:"Note added successfully" });
});
app.get('/notes/:id', (req, res) => {
  const noteId = parseInt(req.params.id);
  const note = notes.filter(n => n.id === noteId)[0];
    if (note) {
        res.status(200).json({ data: note, success: true });
    } else {
        res.status(404).json({ error: "Note not found" });
    }
});
app.put('/notes', (req, res) => {
  const { title, content, noteId } = req.body;
  const note = notes.find(n => n.id === noteId);
    if (note) {
        note.title = title;
        note.content = content;
        notes[noteId]=note;
        res.status(200).json({ data: note, success: true,message:"Note updated successfully" });
    } else {
        res.status(404).json({ error: "Note not found" });
    }
});
app.delete('/notes', (req, res) => {
  const { noteId } = req.body;
  const note = notes.filter(n => n.id != noteId);
    if (note) {
        res.status(200).json({ data: note, success: true,message:"Note deleted successfully" });
    } else {
        res.status(404).json({ error: "Note not found" });
    }
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});