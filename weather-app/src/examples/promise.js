const fsp = require("node:fs/promises");
const { writeFile } = require("node:fs");

function writeFilePromise(filename, data) {
  return new Promise((resolve, reject) => {
    writeFile(filename, data, (err) => {
      if (err) {
        reject(err);
      } else resolve();
    });
  });
}

try {
  await writeFilePromise("test.txt", "halo");
} catch (err) {
  console.log(err);
}

setInterval(() => {
  console.log("Client Request");
}, 100);

const counter = {
  iter: 0,
};

setInterval(() => {
  writeDeleteFile();
}, 1000);
console.log("Done");

// File tjeter

async function writeDeleteFile() {
  const i = counter.iter++;
  let data = "Hello, World! ";
  for (let j = 0; j < 24; j++) {
    data += data;
  }

  console.log(Buffer.from(data).byteLength);
  console.time(`koha${i}`);

  await fsp.writeFile(`test${i}.txt`, data);
  console.timeEnd(`koha${i}`);
  console.log("File done");
  await fsp.unlink(`test${i}.txt`);
  console.log("File Deleted");
}
