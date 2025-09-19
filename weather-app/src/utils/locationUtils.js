import constants from "./constants.js";

export async function searchLocation(query) {
  const url = new URL(constants.V1 + constants.SEARCH, constants.BASE_URL);

  url.searchParams.set("q", query);
  url.searchParams.set("key", constants.API_KEY);

  const response = await fetch(url);
  const locations = await response.json();
  console.log(locations);
  return locations;
}
