import { useState, useEffect } from "react";

function TaskForm({ onSaveTask, editingTask, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setPriority(editingTask.priority);
    } else {
      setTitle("");
      setDescription("");
      setPriority("medium");
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSaveTask({ title, description, priority });

    setTitle("");
    setDescription("");
    setPriority("medium");
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-header bg-white py-3">
        <h5 className="mb-0 fw-semibold">
          {editingTask ? "Görevi Güncelle" : "Yeni Görev Ekle"}
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="taskTitle" className="form-label fw-medium">
              Görev Başlığı *
            </label>
            <input
              id="taskTitle"
              type="text"
              className="form-control"
              placeholder="Örn: Netlify üzerinden projeyi yayınla"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="taskDesc" className="form-label fw-medium">
              Açıklama
            </label>
            <textarea
              id="taskDesc"
              className="form-control"
              rows="2"
              placeholder="Görevle ilgili kısa not ekleyin..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="taskPriority" className="form-label fw-medium">
              Öncelik Seviyesi
            </label>
            <select
              id="taskPriority"
              className="form-select"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="high">Yüksek Öncelik</option>
              <option value="medium">Orta Öncelik</option>
              <option value="low">Düşük Öncelik</option>
            </select>
          </div>

          <div className="d-flex gap-2">
            <button
              type="submit"
              className={`btn ${editingTask ? "btn-warning" : "btn-primary"} flex-grow-1 fw-medium`}
            >
              {editingTask ? "Değişiklikleri Kaydet" : "Görev Ekle"}
            </button>
            {editingTask && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onCancelEdit}
              >
                İptal
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;