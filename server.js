const express = require("express");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 3000;

const NOTES_FILE = path.join(__dirname, "notes.json");

app.use(express.json());
app.use(express.static("public"));

if (!fs.existsSync(NOTES_FILE)) {
    fs.writeFileSync(NOTES_FILE, JSON.stringify([]));
}

function getNotes() {
    const data = fs.readFileSync(NOTES_FILE);
    return JSON.parse(data);
}

function saveNotes(notes) {
    fs.writeFileSync(NOTES_FILE, JSON.stringify(notes, null, 2));
}

app.get("/api/notes", (req, res) => {
    const notes = getNotes();
    res.json(notes);
});

app.post("/api/notes", (req, res) => {
    const { title, code } = req.body;

    const notes = getNotes();

    const newNote = {
        id: uuidv4(),
        title,
        code,
        createdAt: new Date()
    };

    notes.unshift(newNote);

    saveNotes(notes);

    res.json({
        success: true,
        note: newNote
    });
});

app.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
});
