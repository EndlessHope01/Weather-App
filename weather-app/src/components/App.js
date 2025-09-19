import { component, rerender } from "../lib/index.js";
import { GreetingHeader } from "./GreetingHeader.js";
import { CounterButton } from "./CounterButton.js";

export const state = {
  count: 0,
};

export function App() {
  const div = component("div", {
    className: "w-1/2 mx-auto bg-gray-500",
  });
  const header = GreetingHeader(state.count);
  const btn = CounterButton(function () {
    state.count++;
    rerender();
  });
  div.appendChild(header);
  div.appendChild(btn);
  return div;
}
