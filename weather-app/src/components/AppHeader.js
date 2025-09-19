import { component } from "../lib/index.js";
import { state } from "./App.js";

export function AppHeader() {
  const div = component("div", {
    className: "mx-auto w-1/2 text-center mt-10 flex flex-col items-center",
  });
  const image = component("img", {
    width: 100,
    height: 100,
    src: state?.currentWeather?.current?.condition.icon ?? "",
  });

  const tempPlace = component("p", {
    className: "text-3xl",
    innerText: state?.currentWeather?.current?.temp_c
      ? `${state?.currentWeather?.current?.temp_c} °C`
      : "Loading...",
  });
  const cityName = component("h2", {
    className: "text-6xl",
    innerText: state.currentCityName,
  });
  div.appendChild(image);
  div.appendChild(cityName);
  div.appendChild(tempPlace);

  return div;
}
