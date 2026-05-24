let editor;
let currentTitle = "Новая заметка";

require.config({
    paths: {
        vs: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs"
    }
});

require(["vs/editor/editor.main"], function () {

    editor = monaco.editor.create(document.getElementById("editor"), {
        value: "# Python code here",
        language: "python",
        theme: "vs-dark",
        automaticLayout: true,
        fontSize: 16
    });

    loadNotes();
});

document.getElementById("newBtn").addEventListener("click", () => {
    currentTitle = prompt("Название заметки:");

    if (!currentTitle) {
        currentTitle = "Без названия";
    }

    editor.setValue("# Новая Python заметка");
});

document.getElementById("saveBtn").addEventListener("click", async () => {

    const code = editor.getValue();

    await fetch("/api/notes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: currentTitle,
            code
        })
    });

    loadNotes();
});

async function loadNotes() {

    const res = await fetch("/api/notes");
    const notes = await res.json();

    const notesList = document.getElementById("notesList");

    notesList.innerHTML = "";

    notes.forEach(note => {

        const div = document.createElement("div");
        div.className = "note-item";

        div.innerHTML = `
            <div class="note-title">${note.title}</div>
            <div class="note-date">
                ${new Date(note.createdAt).toLocaleString()}
            </div>
        `;

        div.addEventListener("click", () => {
            currentTitle = note.title;
            editor.setValue(note.code);
        });

        notesList.appendChild(div);
    });
}
