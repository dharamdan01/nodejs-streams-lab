# 🚀 Node.js Streams Masterclass: High-Performance Data Handling

![Node.js Version](https://img.shields.io/badge/node.js-%3E%3D%2016.0.0-brightgreen)
![License](https://img.shields.io/badge/License-ISC-blue.svg)

## Why this project?

Handling large files (GBs of data) in Node.js can easily crash a server if not done correctly. This project demonstrates the "Good Way" vs. the "Bad Way" of managing data, focusing on **Memory Efficiency** and **Non-blocking I/O**.

## 📌 Key Features

* **Memory-Efficient File Handling**: Streaming large video/text files without loading them into RAM.
* **Custom Stream Implementation**: Manually building Readable, Writable, and Transform streams.
* **Data Processing Pipelines**: Chaining multiple transformations (e.g., Replacing text + Uppercasing) using `pipeline()` for better error handling.
* **Buffer vs. Stream Comparison**: Real-world examples of why `fs.readFile` fails where `fs.createReadStream` succeeds.

## 🛠 Tech Stack

* **Runtime**: Node.js (ES6 Modules)
* **Core Modules**: fs, http, stream, path
* **Development**: Nodemon

## 📂 Repository Structure

| File | Description |
|------|-------------|
| `streams.js` | The main hub. Demonstrates HTTP streaming, file copying, and pipeline processing. |
| `custom-streams.js` | Implementation of custom Readable and Writable classes with highWaterMark tuning. |
| `replaceWordProcessing.js` | A Transform stream that replaces keywords on the fly. |
| `upperCaseWordProcessing.js` | A Transform stream that converts data chunks to uppercase. |
| `miniFunnyProject.js` | A quick utility demonstrating process.stdout piping. |

## 🚀 Getting Started

### 1. Clone the repo:

```bash
git clone https://github.com/your-username/nodejs-streams-lab.git
cd nodejs-streams-lab
```

### 2. Install dependencies:

```bash
npm install
```

### 3. Run the server:

```bash
npm run dev
```

## 💡 Concepts Demonstrated

### 1. The "Pipeline" Pattern

Using `pipeline()` is superior to `.pipe()` because it handles stream cleanup and provides centralized error handling.

```javascript
pipeline(
  readStream,
  replaceWordStream,
  upperCaseStream,
  writeStream,
  (err) => {
    if (err) console.error("Pipeline failed:", err);
    else console.log("Pipeline succeeded.");
  }
);
```

### 2. Custom Transform Streams

Instead of processing a whole file in memory, we modify chunks of data as they pass through the stream:

```javascript
// Example from replaceWordProcessing.js
export const replaceWordProcessing = new Transform({
  transform(chunk, encoding, callback) {
    const replaced = chunk.toString().replaceAll(/dedication/gi, 'consistency');
    callback(null, replaced);
  }
});
```

### 3. HTTP Streaming

Serving a large video file (.mp4) by piping the read stream directly into the HTTP response object, ensuring the server remains responsive even under heavy load.

## 📈 Performance Gains

By using **Streams**, this application can process files significantly larger than the available RAM by maintaining a small, consistent memory footprint (determined by the `highWaterMark`).

## 👨‍💻 Author

**Dharam**

* LinkedIn: [Dharam Dan](https://www.linkedin.com/in/dharam-dan-2584bb258/)
* GitHub: [dharamdan01](https://github.com/dharamdan01)