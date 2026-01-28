import { Readable, Writable } from "stream";

// custom readable streams
const readableStream = new Readable({
//   objectMode: true,  
  highWaterMark: 2, // must
  read() {},
});

// custom writable streams
// const writableStream = new Writable({ 
    // write(s) {
        // console.log('writing: ', s.toString());
    // } // OR write: function () {};
// });

readableStream.on("data", (chunk) => {
//   writableStream.write(chunk);
//   console.log("chunk of data:", chunk);
});

// console.log(readableStream.push("Hello this is Dharam"));
// console.log(readableStream.push({name: "Dharam Dan"}));


