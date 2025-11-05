const fs = require("fs");

console.log("--------------------------------Sync Example Started--------------------------------");
const data = fs.readFileSync("syncFiles.txt", "utf-8");
console.log("Sync File Content:", data);
console.log("Sync Example Finished\n");
