import { component } from "../lib/index.js";
import { state } from "./App.js";

export function CounterButton(action) {
  let count = 0;
  const btn = component("button", {
    className: "rounder border shadow p-4 mx-auto block text-6xl",
    innerText: state.count,
    onclick: action,
  });
  return btn;
}
