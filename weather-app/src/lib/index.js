export function component(name, props) {
  const element = document.createElement(name);
  Object.assign(element, props);
  return element;
}

export let rerender;
export function render(id, component) {
  const root = document.getElementById(id);
  rerender = () => {
    root.innerHTML = "";
    root.append(component());
  };
  rerender();
}
