import { state } from "./App.js";
import { component, rerender } from "../lib/index.js";
import { searchLocation } from "../utils/locationUtils.js";
import { getWeatherOfType } from "../utils/weatherUtils.js";
import constants from "../utils/constants.js";

export function SearchComponent() {
  const div = component("div", {
    className: "relative",
  });
  const input = component("input", {
    value: state.inputValue,
    type: "text",
    name: "city",
    autocomplete: "off",
    className: "outline-solid outline-1 mt-5 w-full",
    oninput: (event) => {
      const searchQuery = event.target.value;
      state.inputValue = searchQuery;
      if (state.timeout) {
        clearTimeout(state.timeout);
      }
      state.timeout = setTimeout(async () => {
        if (searchQuery.length > 2) {
          console.log(searchQuery);
          const locations = await searchLocation(searchQuery);
          console.log(locations);
          state.locations = locations;
          rerender();
        }
      }, 500);
    },
  });
  div.appendChild(input);

  if (state.locations && state.locations.length) {
    const locationsDiv = component("div", {
      className:
        "absolute bg-white w-full flex flex-col outline-1 outline-solid shadow rounded-b",
    });
    for (const location of state.locations) {
      const locationP = component("p", {
        className: "hover:bg-gray-200 p-2 cursor-pointer",
        innerText: location.name,
        onclick: async () => {
          state.inputValue = location.name;
          state.locations = [];
          const weatherData = await getWeatherOfType(
            constants.FORECAST,
            `id:${location.id}`
          );
          state.currentWeather = weatherData;
          state.currentCityName = weatherData.location.name;
          rerender();
        },
      });
      locationsDiv.appendChild(locationP);
    }
    div.appendChild(locationsDiv);
  }
  return div;
}

// inputi.addEventListener("input", async (event) => {
//   const searchQuery = event.target.value;
//   if (timeout) {
//     clearTimeout(timeout);
//   }
//   timeout = setTimeout(async () => {
//     if (searchQuery.length > 2) {
//       console.log(searchQuery);
//       const locations = await searchLocation(searchQuery);
//       const div = dropdownComponent(locations);
//       if (inputi.parentElement.children.length > 1) {
//         inputi.parentElement.lastChild.remove();
//       }
//       inputi.parentElement.appendChild(div);
//     } else {
//       const div = dropdownComponent([]);
//       if (inputi.parentElement.children.length > 1) {
//         inputi.parentElement.lastChild.remove();
//       }
//       div ? inputi.parentElement.appendChild(div) : "";
//     }
//   }, 500);
// });
