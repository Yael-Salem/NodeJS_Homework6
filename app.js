/*
שמות מגישים: יאיל סאלם וליאון מברין
*/
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "text"); // Directory to save the files

const maxFileNum = 3; // We have 3 files
const maxFileLines = 10; // Max number of lines that could be generated for each file

const fileNameArr = []; // Store file names

// Create files with random content
function fileCreation() {
  let textOut = ""; // Content for each file

  for (let i = 0; i < maxFileNum; i++) {
    // Create random content for each file
    for (let j = 1; j < Math.random() * (maxFileLines - 1) + 1; j++) {
      textOut += `This is line ${j} in file number ${i + 1}\r\n`;
    }

    fs.writeFileSync(`${filePath}/${i + 1}.txt`, textOut);
    textOut = "";

    fileNameArr[i] = `${i + 1}.txt`;
  }
}
// Read and print lines from the files
function printLines() {
  let lines = [[], [], []]; // Store lines from each file

  // Read each file and split it into lines
  for (let i = 0; i < maxFileNum; i++) {
    const fileContent = fs
      .readFileSync(path.join(filePath, fileNameArr[i]), "utf-8")
      .split("\r\n");
    lines[i] = fileContent.filter((line) => line.length > 0); // Remove empty lines
  }

  let i = 1; // Start with 1 line from each file

  // Create output stream
  const outputStream = fs.createWriteStream(`${filePath}/output.txt`);

  // Continue printing lines while at least one file has remaining lines
  while (lines[0].length > 0 || lines[1].length > 0 || lines[2].length > 0) {
    // For each file, print the first `i` lines (if available)
    for (let j = 0; j < maxFileNum; j++) {
      for (let k = 0; k < i; k++) {
        if (lines[j].length > 0) {
          outputStream.write(lines[j].shift() + "\r\n"); // Print and remove the line from array
        }
      }
    }
    i++; // Increase the number of lines to print in the next iteration
  }
}

fileCreation();
printLines();
