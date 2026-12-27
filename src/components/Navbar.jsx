
import "./Navbar.css";

export function Navbar() {
  return (
    <>
      <nav className="navbar corda-navbar">
        <div className="container-fluid">

          <a className="navbar-brand corda-brand" href="/">
            <span className="brand-icon">C</span>
            <span>corda</span>
          </a>

          <button
            className="menu-button"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#navbarDrawer"
            aria-controls="navbarDrawer"
          >
            <i className="bi bi-list"></i>
            Menu
          </button>

          <div
            className="offcanvas offcanvas-end corda-drawer"
            id="navbarDrawer"
            tabIndex="-1"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title">
                Navegação
              </h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Fechar"
              />
            </div>

            <div className="offcanvas-body">

              <p className="menu-label">MENU PRINCIPAL</p>

              <ul className="navbar-nav">

                <li className="nav-item">
                  <a className="nav-link active" href="/">
                    <i className="bi bi-grid"></i>
                    Visão geral
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/servicos">
                    <i className="bi bi-briefcase"></i>
                    Serviços
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/clientes">
                    <i className="bi bi-people"></i>
                    Clientes
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/agendamentos">
                    <i className="bi bi-calendar-check"></i>
                    Agendamentos
                  </a>
                </li>

              </ul>

              <div className="drawer-footer">
                <span className="status-dot"></span>
                Sistema Corda
              </div>

            </div>
          </div>

        </div>
      </nav>
    </>
  );
}

