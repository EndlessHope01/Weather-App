import constants from "./constants.js";

export async function getWeatherOfType(type, city, days) {
  const url = new URL(constants.V1 + type, constants.BASE_URL);

  url.searchParams.set("key", constants.API_KEY);
  url.searchParams.set("q", city);

  if (type === constants.FORECAST && days) {
    url.searchParams.set("days", days);
  }

  const res = await fetch(url);
  console.log(res.status);
  const temps = await res.json();
  console.log(temps);
  return temps;
}
