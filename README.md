# TaskFlow Todo — ReactJS Görev Takip Uygulaması

ReactJS (Vite), Bootstrap 5 ve tarayıcı `LocalStorage` kullanılarak geliştirilmiş modern bir CRUD (Ekleme, Listeleme, Güncelleme, Silme) görev yönetim uygulamasıdır.

## Canlı Demo

Uygulamayı doğrudan tarayıcı üzerinden test etmek için:  
**[https://react-todo-app-7n38.netlify.app/](https://react-todo-app-7n38.netlify.app/)**

## Özellikler

- **Görev Ekleme (Create):** Başlık, açıklama ve öncelik seviyesi (`Yüksek`, `Orta`, `Düşük`) ile yeni görev oluşturma.
- **Listeleme ve Filtreleme (Read):** Tüm görevleri görüntüleme; `Tümü`, `Devam Eden` ve `Tamamlanan` filtreleriyle süzme.
- **Görev Güncelleme (Update):** Mevcut görevin bilgilerini düzenleme ve tamamlandı durumunu tek tıkla değiştirme.
- **Görev Silme (Delete):** İstenilen görevi listeden kalıcı olarak kaldırma.
- **LocalStorage Desteği:** Sayfa yenilense dahi tüm görev verileri tarayıcıda saklanır.

## Klasör Yapısı

```text
react-todo-app/
├── screenshots/
│   ├── gorev-ekleme1.png
│   ├── gorev-ekleme2.png
│   ├── gorev-guncelleme1.png
│   ├── gorev-guncelleme2.png
│   ├── gorev-silme1.png
│   └── gorev-silme2.png
├── src/
│   ├── Components/
│   │   ├── Navbar.jsx
│   │   ├── TaskForm.jsx
│   │   └── TaskList.jsx
│   ├── Interfaces/
│   │   └── taskModel.js
│   ├── Pages/
│   │   └── HomePage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Kurulum ve Çalıştırma

```bash
git clone [https://github.com/esrakaracaa/react-todo-app.git](https://github.com/esrakaracaa/react-todo-app.git)
cd react-todo-app
npm install
npm run dev
```

## Uygulama Ekran Görüntüleri

### Görev Ekleme
![Görev Ekleme 1](screenshots/gorev-ekleme1.png)
![Görev Ekleme 2](screenshots/gorev-ekleme2.png)

### Görev Güncelleme
![Görev Güncelleme 1](screenshots/gorev-guncelleme1.png)
![Görev Güncelleme 2](screenshots/gorev-guncelleme2.png)

### Görev Silme
![Görev Silme 1](screenshots/gorev-silme1.png)
![Görev Silme 2](screenshots/gorev-silme2.png)

## Geliştirici
- **Esra Karaca** — [GitHub](https://github.com/esrakaracaa)