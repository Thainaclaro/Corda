import "../css/Navbar.css";

export function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-md bg-1">
        <div className="container-fluid">

          <a className="navbar-brand" href="#">
            Navbar
          </a>

          <button
            className="btn btn-primary"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#navbarDrawer"
          >
            Menu
          </button>

          <div
            className="offcanvas offcanvas-end"
            id="navbarDrawer"
            tabIndex="-1"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title">
                Menu
              </h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
              />
            </div>

            <div className="offcanvas-body">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <a className="nav-link active" href="#">
                    Home
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Serviços
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Contato
                  </a>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </nav>
    </>
  );
}
