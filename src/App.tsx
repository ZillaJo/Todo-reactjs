// import type { on } from "events";
import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
};

function App() {
  const [input, setInput] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("Moyenne");

  const savedTodos = localStorage.getItem("todos");
  const initialTodos: Todo[] = savedTodos ? JSON.parse(savedTodos) : [];
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [filter, setFilter] = useState<Priority | "Tous">("Tous");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    if (input.trim() == "") {
      return;
    }
    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority: priority,
    };
    const newTodos = [newTodo, ...todos];
    setTodos(newTodos);
    setInput("");
    setPriority("Moyenne");
    console.log(newTodos);
  }

  let filteredTodos: Todo[] = [];
  if (filter === "Tous") {
    filteredTodos = todos;
  } else {
    filteredTodos = todos.filter((todo) => todo.priority === filter);
  }

  const urgentCount = todos.filter(
    (todo) => todo.priority === "Urgente",
  ).length;
  const mediumCount = todos.filter(
    (todo) => todo.priority === "Moyenne",
  ).length;
  const lowCount = todos.filter((todo) => todo.priority === "Basse").length;
  const totalCount = todos.length;

  function deleteTodo(id: number) {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  }

  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set());

  function toggleSelectTodo(id: number) {
    const newSelected = new Set(selectedTodos);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedTodos(newSelected);
  }
  function finishSelected() {
    const newTodos = todos.filter((todo) => {
      if (selectedTodos.has(todo.id)) {
        return false;
      }
      return true;  
    });
    setTodos(newTodos);
    setSelectedTodos(new Set());
  }

  return (
    <div className=" flex justify-center ">
      <div className=" w-2/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-2xl">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Ajouter une tâche..."
            className="input w-full "
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <select
            className="select w-full"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="Urgente">Urgente</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Basse">Basse</option>
          </select>
          <button onClick={addTodo} className="btn btn-primary">
            Ajouter
          </button>
        </div>
        <div className="space-y-2 flex-1 h-fit">
          <div className="flex justify-between">
            <div className="flex flex-wrap gap-4">
              <button
                className={`${filter === "Tous" ? "btn btn-primary" : ""} btn btn-soft`}
                onClick={() => setFilter("Tous")}
              >
                Tous ({totalCount})
              </button>
              <button
                className={`${filter === "Urgente" ? "btn btn-primary" : ""} btn btn-soft`}
                onClick={() => setFilter("Urgente")}
              >
                Urgents ({urgentCount})
              </button>
              <button
                className={`${filter === "Moyenne" ? "btn btn-primary" : ""} btn btn-soft`}
                onClick={() => setFilter("Moyenne")}
              >
                Moyens ({mediumCount})
              </button>
              <button
                className={`${filter === "Basse" ? "btn btn-primary" : ""} btn btn-soft`}
                onClick={() => setFilter("Basse")}
              >
                Basse ({lowCount})
              </button>
            </div>
            <button
              onClick={finishSelected}
              className="btn btn-primary"
              disabled={selectedTodos.size === 0}
            >
              Finir la selection ({selectedTodos.size})
            </button>
          </div>

          {filteredTodos.length > 0 ? (
            <ul className="divide-y divide-primary/20">
              {filteredTodos.map((todo) => (
                <li key={todo.id}>
                  <TodoItem
                    todo={todo}
                    isSelected={selectedTodos.has(todo.id)}
                    onDelete={() => deleteTodo(todo.id)}
                    onToggleSelect={() => toggleSelectTodo(todo.id)}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div>
              <div>
                <Construction
                  strokeWidth={1}
                  className="w-25 h-25 mx-auto text-primary"
                />
              </div>
              <p className="text-center mt-4">Aucune tâche à afficher.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
