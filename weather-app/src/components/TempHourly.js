import { component } from "../lib/index.js";
import { state } from "./App.js";
import { hourComponent } from "./hour-component.js";

export function TempHourly() {
  console.log(state.currentWeather);

  const div = component("div", {
    className: "w-full flex mx-auto p-10 overflow-x-scroll",
  });

  if (state.currentWeather) {
    state.currentWeather.forecast.forecastday[0].hour
      .filter((hour) => hour.time_epoch * 1000 > Date.now())
      .map(hourComponent)
      .forEach((hour) => {
        div.appendChild(hour);
      });
  }

  return div;
}
