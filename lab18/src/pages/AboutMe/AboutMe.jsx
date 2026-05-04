import "./AboutMe.css";

function AboutMe() {
  return (
    <div className="about">
      <h1>Про мене</h1>

      <section className="block">
        <h2>Хто я</h2>
        <p>
          Я студент НУБіП Юдін Дмитро, у вільний час від лаб полюбляю грати в ігри (проходити їх на 100%, якщо цікаво:
           <a href="https://steamcommunity.com/profiles/76561198975365229/" target="_blank">Steam</a>), 
          також веду Letterboxd аккаунт (<a href="https://letterboxd.com/dmitriyyy/" target="_blank">Ось посилання</a>)
        </p>
        <p>
          Мене цікавить програмування,і в майбутньому хотілось би працювати в чомусь, що зв'язано з data science
        </p>
      </section>

      <section className="block">
        <h2>Цінності та навчання</h2>
        <ul>
          <li>Постійний розвиток і самонавчання</li>
          <li>Практика через реальні проєкти</li>
          <li>Чистий і зрозумілий код</li>
        </ul>
      </section>

      <section className="block">
        <h2>Мої проєкти</h2>

        <div className="projects">

          <div className="project-category">
            <h3>HTML + CSS</h3>
            <a href="https://github.com/dmitriyyy802/Lab3.git" target="_blank">
              Дизайн сайту
            </a>
          </div>

          <div className="project-category">
            <h3>JavaScript</h3>
            <a href="https://github.com/dmitriyyy802/Lab8.git" target="_blank">
              Калькулятор 
            </a>
          </div>

          <div className="project-category">
            <h3>React</h3>
            <a href="https://github.com/dmitriyyy802/lab17.git" target="_blank">
              Галерея з API
            </a>
          </div>

        </div>
      </section>
    </div>
  );
}

export default AboutMe;