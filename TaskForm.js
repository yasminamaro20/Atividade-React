import React, { useState } from "react";

function TaskForm({ addTask }) {

  const [text, setText] = useState("");
  const [color, setColor] = useState("#ffffff");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text) return;

    addTask(text, color);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Digite a tarefa"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />

      <button type="submit">Adicionar</button>

    </form>
  );
}

export default TaskForm;