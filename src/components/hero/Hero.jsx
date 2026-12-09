import './Hero.css';

export const Hero = () => {
    return (
        <section className="principal">
            <h1 className="principal__title">Bienvenido a nuestro portafolio</h1>
            <p className="principal__description">Somos apasionados en el desarrollo web y Software</p>
            <a href="#about" className="btn btn__light">Conocenos</a>
        </section>
    )
}