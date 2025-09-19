import { getWeatherOfType } from "../utils/weatherUtils.js";
import CONSTANTS from "../utils/constants.js";
import { hourComponent } from "../components/hour-component.js";

export async function forecastSetup(city) {
  const temps = await getWeatherOfType(CONSTANTS.FORECAST, city, 3);

  temps.forecast.forecastday[0].hour
    .filter((hour) => hour.time_epoch * 1000 > Date.now())
    .forEach(hourComponent);
}
