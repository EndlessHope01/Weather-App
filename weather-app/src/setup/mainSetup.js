import CONSTANTS from "../utils/constants.js";
import { getWeatherOfType } from "../utils/weatherUtils.js";

export async function mainSetup(city) {
  const header = document.getElementById("header");
  while (header.firstChild) {
    header.lastChild.remove();
  }
  const tempPlace = document.createElement("p");
  tempPlace.classList.add("text-3xl");
  const cityName = document.createElement("h2");
  cityName.classList.add("text-6xl");
  cityName.innerText = city;
  try {
    const temps = await getWeatherOfType(CONSTANTS.CURRENT, city);
    tempPlace.innerText = `${temps.current.temp_c} °C`;
    header.append(cityName);
    header.append(tempPlace);
    const image = document.createElement("img");
    image.src = temps.current.condition.icon;
    image.width = 100;
    image.height = 100;
    tempPlace.before(image);
  } catch {
    alert("Ndodhi nje error, ju lutem provoni me vone");
  }
}
