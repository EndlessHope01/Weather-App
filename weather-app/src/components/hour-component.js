export function hourComponent(hour) {
  const div = document.createElement("div");
  const pTemp = document.createElement("p");
  const pOra = document.createElement("p");
  const classes =
    "flex flex-col items-center w-fit p-4 border rounded shadow min-w-[200px] mx-4";
  div.classList.add(...classes.split(" "));
  pTemp.innerText = `${hour.temp_c} °C`;
  const luxonTime = luxon.DateTime.fromSeconds(hour.time_epoch);
  pOra.innerText = luxonTime.toFormat("hh:mm a");
  div.appendChild(pTemp);
  div.appendChild(pOra);
  document.getElementById("temp-hourly").appendChild(div);
}
