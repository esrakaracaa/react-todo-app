/**
 * @typedef {Object} Task
 * @property {string} id - Benzersiz görev kimliği
 * @property {string} title - Görev başlığı
 * @property {string} description - Görev açıklaması
 * @property {"low" | "medium" | "high"} priority - Öncelik seviyesi
 * @property {boolean} completed - Tamamlanma durumu
 * @property {string} createdAt - Oluşturulma tarihi
 */

export const PRIORITY_OPTIONS = {
  high: { label: "Yüksek", badgeClass: "bg-danger" },
  medium: { label: "Orta", badgeClass: "bg-warning text-dark" },
  low: { label: "Düşük", badgeClass: "bg-info text-dark" },
};

export const createTaskObject = ({ title, description, priority }) => ({
  id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
  title: title.trim(),
  description: description.trim(),
  priority: priority || "medium",
  completed: false,
  createdAt: new Date().toLocaleDateString("tr-TR"),
});

export const INITIAL_TASKS = [
  {
    id: "1",
    title: "React proje altyapısını kur",
    description: "Vite, Bootstrap 5 ve klasör yapısını (Components, Pages, Interfaces) oluştur.",
    priority: "high",
    completed: true,
    createdAt: new Date().toLocaleDateString("tr-TR"),
  },
  {
    id: "2",
    title: "CRUD işlemlerini test et",
    description: "Yeni görev ekleme, listeleme, düzenleme ve silme özelliklerini kontrol et.",
    priority: "medium",
    completed: false,
    createdAt: new Date().toLocaleDateString("tr-TR"),
  },
];