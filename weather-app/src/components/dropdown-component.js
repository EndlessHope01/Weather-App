export function dropdownComponent(results) {
  if (!results?.length) {
    return undefined;
  }
  const div = document.createElement("div");
  const divClasses =
    "absolute bg-white w-full flex flex-col outline-1 outline-solid shadow rounded-b";
  div.classList.add(...divClasses.split(" "));
  const pClasses = "hover:bg-gray-200 p-2 cursor-pointer";
  const pClassesArray = pClasses.split(" ");
  for (const result of results) {
    const p = document.createElement("p");
    p.classList.add(...pClassesArray);
    p.innerText = result.name;
    p.addEventListener("click", () => {
      document.getElementById("input").value = result.name;
      div.remove();
      document.getElementById("city-search-form").requestSubmit();
    });
    div.appendChild(p);
  }
  return div;
}
