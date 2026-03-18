import React, { useState } from "react";

function TaskItem({ task, deleteTask, toggleTask, editTask }) {

  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(task.text);

  const saveEdit = () => {
    editTask(task.id, text);
    setEditing(false);
  };

  return (
    <div style={{ background: task.color, padding: "10px", margin: "10px" }}>

      {editing ? (
        <>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button onClick={saveEdit}>Salvar</button>
        </>
      ) : (
        <>
          <span
            onClick={() => toggleTask(task.id)}
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              cursor: "pointer"
            }}
          >
            {task.text}
          </span>

          <button onClick={() => setEditing(true)}>Editar</button>
          <button onClick={() => deleteTask(task.id)}>Excluir</button>
        </>
      )}

    </div>
  );
}

export default TaskItem;