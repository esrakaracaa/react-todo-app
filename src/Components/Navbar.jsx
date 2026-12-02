function Navbar({ totalCount, completedCount }) {
  return (
    <nav className="navbar navbar-dark bg-dark shadow-sm mb-4">
      <div className="container">
        <span className="navbar-brand fw-bold fs-4">
          TaskFlow Todo
        </span>
        <div className="d-flex gap-2">
          <span className="badge bg-primary fs-6">
            Toplam: {totalCount}
          </span>
          <span className="badge bg-success fs-6">
            Tamamlanan: {completedCount}
          </span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;