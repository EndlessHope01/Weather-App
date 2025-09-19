// import { mainSetup } from "./setup/mainSetup.js";
// import { forecastSetup } from "./setup/forecastSetup.js";
// import { searchLocation } from "./utils/locationUtils.js";
// import { dropdownComponent } from "./components/dropdown-component.js";
// import { component, render, rerender } from "./lib/index.js";
// import { GreetingHeader } from "./components/greetingHeader.js";

import { App } from "./components/App.js";
import { render } from "./lib/index.js";

render("app", App);

// const forma = document.getElementById("city-search-form");

// forma.addEventListener("submit", async (event) => {
//   event.preventDefault();
//   const city = event.target[0].value;
//   mainSetup(city);
// });

// const inputi = document.getElementById("input");
// let timeout;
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

// mainSetup("Tirana");
// forecastSetup("Tirana");
