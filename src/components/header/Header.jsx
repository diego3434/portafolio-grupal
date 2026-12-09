import './Header.css';

const Navbar = ({ children }) => {
    return (
        <header id="navbar">
            <nav className="navbar__container">
                <p className="navbar__logo">ProyectoGrupoViste</p>
                <ul className="navbar__menu">
                    <li><a href="#navbar">Inicio</a></li>
                    <li><a href="#portfolio">Proyectos</a></li>
                    <li><a href="#contact">Contacto</a></li>
                </ul>
            </nav>
            {children}
        </header>
    )
}

export default Navbar