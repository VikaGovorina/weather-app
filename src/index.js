import "./styles.css";

const visualCrossingKey = "MV5UUPKXQAKDVT394SCCSXFL3";
const searchBtn = document.getElementById('search-btn');
const searchField = document.getElementById('search');
const forecastDiv = document.getElementById('forecast-content');
const unitSelect = document.getElementById('unit');
const loadingDiv = document.getElementById('loading');

function fahrenheitToCelsius(fahr) {
    return ((fahr - 32) * 5 / 9).toFixed(0);
}

async function getWeatherData(location) {
    try {
        loadingDiv.hidden = false;

        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${visualCrossingKey}`);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const weatherData = await response.json();

        if (weatherData.description && weatherData.currentConditions) {
            const {currentConditions: {conditions, icon, temp}, description} = weatherData;
            return {
                conditions,
                icon,
                temp,
                description,
            };
        } else {
            throw new Error(`No weather for ${location} found!`);
        }
    } catch (error) {
        console.log(`Error while fetching weather: ${error}`);
        alert("Failed to load weather. Try again!");
    } finally {
        loadingDiv.hidden = true;
    }
}

async function displayForecast({conditions, icon, temp, description}, location) {
    // forecastDiv.innerHTML = "";

    const locationP = document.createElement('p');
    locationP.textContent = location.slice(0, 1).toUpperCase() + location.slice(1);

    const tempP = document.createElement('p');
    const tempUnit = unitSelect.value;
    tempP.textContent = tempUnit === "celsius" ? fahrenheitToCelsius(temp) + "°C" : temp + "°F";

    const conditionsP = document.createElement('p');
    conditionsP.textContent = conditions;

    const descriptionp = document.createElement('p');
    descriptionp.textContent = description;

    const iconImg = document.createElement('img');
    iconImg.className = "weather-icon";
    import (`./icons/${icon}.svg`, {with: {type: "svg"}})
        .then((img) => {
            iconImg.src = img.default;
            iconImg.alt = icon;
        })
        .catch((error) => { console.error("Ошибка при загрузке иконки:", error); });

    forecastDiv.append(locationP, tempP, conditionsP, descriptionp, iconImg);
}

searchBtn.addEventListener('click', async (event) => {
    event.preventDefault();
    const seacrhText = searchField.value.trim();
    forecastDiv.innerHTML = "";
    
    const weatherData = await getWeatherData(seacrhText);
    // console.log(weatherData);

    displayForecast(weatherData, seacrhText);
});





