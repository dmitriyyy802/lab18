import "./MyCity.css";
import { useEffect, useState } from "react";

function MyCity() {
  const [cityData, setCityData] = useState(null);

  useEffect(() => {
    fetch("https://wttr.in/Uzyn?format=j1")
      .then((res) => res.json())
      .then((data) => {
        setCityData({
          temp: data.current_condition[0].temp_C,
          description: data.current_condition[0].weatherDesc[0].value,
          humidity: data.current_condition[0].humidity,
          wind: data.current_condition[0].windspeedKmph,
          lat: data.nearest_area[0].latitude,
          lon: data.nearest_area[0].longitude,
          city: data.nearest_area[0].areaName[0].value,
          country: data.nearest_area[0].country[0].value,
        });
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="city">

      <div className="city-hero">
        <h1>Узин</h1>
        <p>
          Я народився в місті Узин, воно знаходиться приблизно з 100 км від Києва,
          в Білоцерківському районі
        </p>
      </div>

      <div className="city-content">

  
        <section>
          <h2>Історія</h2>
          <p>
            Місто Узин вперше згадується в історичних документах з 1590 року як Узениця...
          </p>
        </section>

    
        <section>
          <h2>Сьогодні</h2>
          <p>
            На сьогодняшній час в нас є місця, де можна відпочити...
          </p>
        </section>

        <section>
          <h2>Цікаві факти</h2>
          <ul>
            <li>Рідна домівка першого українського космонавта</li>
            <li>Має зручне розташування</li>
            <li>Рідне місто Віктора Дудки</li>
          </ul>
        </section>

        <section>
          <h2>Якщо цікаво, на просторах тт знайшов едіт про своє місто</h2>

          <div className="video-wrapper">
            <video controls>
              <source src="/videos/Download.mp4" type="video/mp4" />
            </video>
          </div>
        </section>

        <section>
          <h2>Поточна погода</h2>

          {cityData ? (
            <div className="weather-box">
              <p><b>Місто:</b> {cityData.city}</p>
              <p><b>Країна:</b> {cityData.country}</p>
              <p><b>Температура:</b> {cityData.temp}°C</p>
              <p><b>Опис:</b> {cityData.description}</p>
              <p><b>Вологість:</b> {cityData.humidity}%</p>
              <p><b>Вітер:</b> {cityData.wind} km/h</p>
              <p><b>Координати:</b> {cityData.lat}, {cityData.lon}</p>
            </div>
          ) : (
            <p>Завантаження погоди...</p>
          )}
        </section>

      </div>
    </div>
  );
}

export default MyCity;