
//2a266887885ee38ab5256ed05708414f
const searchForm = document.getElementById('search-form');
const villeInput = document.getElementById('ville');
const apiKey = '2a266887885ee38ab5256ed05708414f';
const apiUrl = 'http://api.openweathermap.org/data/2.5/weather';

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const ville = villeInput.value.trim();
  if (ville) {
    fetch(`${apiUrl}?q=${ville}&appid=${apiKey}&units=metric`)
      .then(response => response.json())
      .then(data => {
        const temperatureCelsius = data.main.temp;
        const conditions = data.weather[0].description;
        const humidity = data.main.humidity;
        const windSpeed = data.wind.speed;

        document.getElementById('temperature').textContent = `${temperatureCelsius.toFixed(2)}°C`;
        document.getElementById('conditions').textContent = conditions;
        document.getElementById('humidity').textContent = `Humidité : ${humidity}%`;
        document.getElementById('wind-speed').textContent = `Vitesse du vent : ${windSpeed} km/h`;
      })
      .catch(error => console.error(error));
  }
});