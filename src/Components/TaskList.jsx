import { PRIORITY_OPTIONS } from "../Interfaces/taskModel";

function TaskList({ tasks, filter, onFilterChange, onToggleComplete, onEdit, onDelete }) {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-white py-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
        <h5 className="mb-0 fw-semibold">Görev Listesi</h5>
        <div className="btn-group btn-group-sm" role="group">
          <button
            type="button"
            className={`btn ${filter === "all" ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => onFilterChange("all")}
          >
            Tümü
          </button>
          <button
            type="button"
            className={`btn ${filter === "active" ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => onFilterChange("active")}
          >
            Devam Eden
          </button>
          <button
            type="button"
            className={`btn ${filter === "completed" ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => onFilterChange("completed")}
          >
            Tamamlanan
          </button>
        </div>
      </div>

      <div className="card-body p-0">
        {tasks.length === 0 ? (
          <div className="text-center text-muted py-5">
            <p className="mb-0">Bu görünümde listelenecek görev bulunmuyor.</p>
          </div>
        ) : (
          <ul className="list-group list-group-flush">
            {tasks.map((task) => {
              const priorityInfo = PRIORITY_OPTIONS[task.priority] || PRIORITY_OPTIONS.medium;

              return (
                <li
                  key={task.id}
                  className="list-group-item d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 py-3"
                >
                  <div className="d-flex align-items-start gap-3">
                    <input
                      type="checkbox"
                      className="form-check-input mt-1 fs-5"
                      checked={task.completed}
                      onChange={() => onToggleComplete(task.id)}
                      aria-label="Görevi tamamlandı işaretle"
                    />
                    <div>
                      <div className="d-flex align-items-center flex-wrap gap-2">
                        <span className={`fw-semibold ${task.completed ? "task-completed" : ""}`}>
                          {task.title}
                        </span>
                        <span className={`badge ${priorityInfo.badgeClass}`}>
                          {priorityInfo.label}
                        </span>
                      </div>
                      {task.description && (
                        <p className="text-muted small mb-1 mt-1">{task.description}</p>
                      )}
                      <small className="text-secondary">Tarih: {task.createdAt}</small>
                    </div>
                  </div>

                  <div className="d-flex gap-2 ms-auto">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-warning"
                      onClick={() => onEdit(task)}
                    >
                      Güncelle
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDelete(task.id)}
                    >
                      Sil
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default TaskList;