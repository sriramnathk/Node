const fs = require("fs");
console.log("--------------------------------Async Example Started--------------------------------");
fs.readFile("syncFiles.txt", "utf-8", (err, data) => {
  if (err) throw err;
  console.log("Async File Content:", data);
});
console.log("Async Example Finished");