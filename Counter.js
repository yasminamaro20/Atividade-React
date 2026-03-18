import React from "react";

function Counter({ tasks }) {

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;

  return (
    <p>
      Tarefas: {completed} / {total}
    </p>
  );
}

export default Counter;