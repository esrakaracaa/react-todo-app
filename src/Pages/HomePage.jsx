import { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import TaskForm from "../Components/TaskForm";
import TaskList from "../Components/TaskList";
import { createTaskObject, INITIAL_TASKS } from "../Interfaces/taskModel";

const STORAGE_KEY = "react_todo_tasks_v1";

function HomePage() {
  // LocalStorage'dan başlangıç verilerini yükle
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_TASKS;
    } catch {
      return INITIAL_TASKS;
    }
  });

  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("all");

  // Görevler değiştikçe LocalStorage'ı güncelle
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Ekleme ve Güncelleme (Create & Update)
  const handleSaveTask = (formData) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTask.id
            ? {
                ...task,
                title: formData.title.trim(),
                description: formData.description.trim(),
                priority: formData.priority,
              }
            : task
        )
      );
      setEditingTask(null);
    } else {
      const newTask = createTaskObject(formData);
      setTasks((prev) => [newTask, ...prev]);
    }
  };

  // Tamamlandı Durumu Güncelleme (Update)
  const handleToggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Görev Silme (Delete)
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingTask && editingTask.id === id) {
      setEditingTask(null);
    }
  };

  // Filtrelenmiş Görevler (Listeleme)
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar totalCount={tasks.length} completedCount={completedCount} />

      <main className="container flex-grow-1 pb-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <TaskForm
              onSaveTask={handleSaveTask}
              editingTask={editingTask}
              onCancelEdit={() => setEditingTask(null)}
            />
          </div>
          <div className="col-lg-8">
            <TaskList
              tasks={filteredTasks}
              filter={filter}
              onFilterChange={setFilter}
              onToggleComplete={handleToggleComplete}
              onEdit={setEditingTask}
              onDelete={handleDeleteTask}
            />
          </div>
        </div>
      </main>

      <footer className="bg-white border-top py-3 text-center text-muted small">
        TaskFlow Todo App · ReactJS & Bootstrap 5 · Esra Karaca
      </footer>
    </div>
  );
}

export default HomePage;