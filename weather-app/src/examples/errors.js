class MyError extends Error {
  constructor(type) {
    super();
    this.message = `Vetem stringje vlla nuk lejohet ${type}`;
  }
}

function kapitalizonEmrin(s) {
  const type = typeof s;
  if (type !== "string") {
    throw new MyError(type);
  }
  return s.toUpperCase();
}

function merrEmrinSiInputDheShfaqe() {
  const emri = prompt("Ju lutem shkruani emrin");
  const emriIFormatuar = kapitalizonEmrin(emri + emri);
  alert(emriIFormatuar);
}

// merrEmrinSiInputDheShfaqe();

function multiply(x, y) {
  if (
    typeof x !== "number" ||
    typeof y !== "number" ||
    Number.isNaN(x) ||
    Number.isNaN(y)
  ) {
    throw new Error("Vetem numra o vlla");
  }
  return x * y;
}

function pyetUserin() {
  const number1 = Number.parseFloat(prompt("Shkruaj numrin e pare"));
  const number2 = Number.parseFloat(prompt("Shkruaj numrin e dyte"));
  try {
    const result = multiply(number1, number2);
    alert(`Rezulati eshte ${result}`);
  } catch (err) {
    alert("Me vjen keq por input juaj nuk permban numra o vlla");
    alert(err.stack);
  } finally {
    alert("Bravo vlla");
  }
}

pyetUserin();
