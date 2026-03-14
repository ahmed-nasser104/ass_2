// 1)
// const path = require("path");
// const fs = require("fs");
// const EventEmitter = require("events"); //عملنا detsruct بس ليه
// const os = require("os");
// const event = new EventEmitter();
// const fileName = __filename;
// const dirName = __dirname;
// console.log(fileName);
// console.log(dirName);
// ==============================
// 2)
// console.log(path.basename(fileName));
// ==============================
// 3)
// console.log(path.parse(fileName));
// let fileParse = {
//   root: "D:\\",
//   dir: "D:\\assigment\\ass_2",
//   base: "ass_2_questions.js",
//   ext: ".js",
//   name: "ass_2_questions",
// };
// console.log(path.format(fileParse));
// ==============================
// 4)
// console.log(path.extname(fileName));
// ==============================
// 5)
// const fileParse = path.parse(fileName);
// console.log({ name: fileParse.name, EXT: fileParse.ext });
// ==============================
// 6)
// console.log(path.isAbsolute(fileName));
// ==============================
// 7)
// console.log(path.join(dirName, "src", "components", "index.js"));
// ==============================
// 8)
// console.log(path.resolve("index.js"));
// console.log(path.isAbsolute(path.resolve("index.js")));
// ==============================
// 9)
// console.log(path.join(dirName, "./file.txt"));
// ==============================
// 10)
// fs.unlink("./file.txt", (err) => {
//   if (err) {
//     console.error("Error occurred while deleting the file:", err);
//   } else {
//     console.log("File deleted successfully.");
//   }
// });
// ==============================
// 11)
// fs.writeFileSync("./file.txt", "“Success”");
// ==============================
// 12)
// event.on("start", () => {
//   console.log("Welcome event triggered!");
// });
// event.emit("start");
// ==============================
// 13)
// event.on("login", (username) => {
//   console.log(`User ${username} has logged in.`);
// });
// event.emit("login", "ahmed naser");
// ==============================
// 14)
// let data = fs.readFileSync("./note.txt", "utf-8");
// console.log(data);
// ==============================
// 15)
// fs.writeFile("./file.txt", "Async save", (err) => {
//   if (err) console.error("Error occurred while writing the file:", err);
//   else console.log("File written successfully.");
// });
// ==============================
// 16)
// console.log(fs.existsSync("./file.txt"));
// ==============================
// 17)
// console.log(os.platform());
// console.log(os.arch());
// ==============================
