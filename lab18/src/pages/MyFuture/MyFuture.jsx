import "./MyFuture.css";

function MyFuture() {
  return (
    <div className="future">

      <h1>Мій розвиток</h1>

      <div className="timeline">

        <div className="timeline-item">
          <div className="circle"></div>
          <div className="content">
            <h3>Крок 1</h3>
                <p> Поглибити знання Python та JavaScript, вивчити основи алгоритмів і структур даних.
                Освоїти базову математику для data science: статистику, ймовірність та лінійну алгебру.</p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="circle"></div>
          <div className="content">
            <h3>Крок 2</h3>
            <p>Вивчити бібліотеки для аналізу даних (NumPy, Pandas, Matplotlib),
  освоїти роботу з даними, візуалізацію </p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="circle"></div>
          <div className="content">
            <h3>Крок 3</h3>
            <p>Створювати власні проєкти, працювати з реальними датасетами,
  зібрати портфоліо та отримати першу роботу або стажування в сфері data science.</p>
          </div>
        </div>

      </div>

      <div className="dream-job">
        <h3>Робота мрії</h3>
        <p>"Будь що, тільки не офіс"</p>
      </div>

      <div className="quote">
        <h3>Мотиваційна фраза</h3>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj_y5I0ShijrQxIGo-nhSJWxk5WWwpFEBqTQ&s"></img>
      </div>

    </div>
  );
}

export default MyFuture;