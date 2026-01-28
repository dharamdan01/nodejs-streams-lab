import http from "http";
import fs from "fs";
import {pipeline} from "stream";
import {upperCaseWordProcessing} from "./upperCaseWordProcessing.js";
import {replaceWordProcessing} from "./replaceWordProcessing.js";

const server = http.createServer((req, res) => {
  if (req.url !== "/") {
    return res.end("invalid url!");
  }

  // console.log('request comming', req.url);

  // Downloading big file using bad way.
  // const data = fs.readFileSync('./sample.txt');
  // let videoFileData = fs.readFileSync('./English-Course.mp4');
  // res.writeHead(200,{'Content-Type': "video/mp4"});
  // res.end(videoFileData);

  // Downloading big file using good way. (Streams)
  // const readableStream = fs.createReadStream('sample.txt');
  //  videoFileData = fs.createReadStream('English-Course.mp4');
  // res.writeHead(200,{'Content-Type': "video/mp4"});
  // readableStream --> writableStream
  // videoFileData.pipe(res);

  // copy big files using bad way
  // const file = fs.readFileSync('sample.txt');
  // fs.writeFileSync('output.txt', file);

  // copy big files using good way
  // const readStreamFile = fs.createReadStream('sample.txt');
  // const writeStreamFile = fs.createWriteStream('output.txt');

  // readStreamFile.on('data', (chunk) => {
  // console.log('Chunk: ', chunk); // OR chunk.toString()
  //     writeStreamFile.write(chunk);
  // });

  // String processing
//   const readTextFileStream = fs.createReadStream("sample.txt");
//   const writeFileStream = fs.createWriteStream("output.txt");

//   pipeline(
//     readTextFileStream,
//     replaceWordProcessing,
//     upperCaseWordProcessing,
//     writeFileStream,
//     (error) => {
//         if(error)
//         {
//             console.log(error);
//         }
//     }
//   );

  // readTextFileStream.on("data", (chunk) => { // not a good way to process string
  // console.log("chunk: ", chunk.toString());

  // process
  // const finalResultString = chunk.toString().replaceAll(/dedication/gi, 'consistency').toUpperCase();

  // writable stream write
  //     writeFileStream.write(finalResultString);
  // })

  // readTextFileStream
  // .pipe(replaceWordProcessing)
  // .on('error', (error) => {
  //     console.log("Error: ", error)
  // })
  // .pipe(upperCaseWordProcessing)
  // .on('error', (error) => {
  //     console.log("Error: ", error)
  // })
  // .pipe(writeFileStream)
  // .on('error', (error) => console.log("Error: ", error));

  res.end(); // must
});

const PORT = process.env.PORT || 4204;

server.listen(PORT, () => {
  console.log(`Server started at PORT: ${PORT}`);
});
