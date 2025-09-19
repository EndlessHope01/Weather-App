import { component } from "../lib/index.js";

export function GreetingHeader(size) {
  const h1 = component("h1", {
    className: `text-${size ?? 6}xl`,
    innerText: "Hello, World!",
  });
  return h1;
}
