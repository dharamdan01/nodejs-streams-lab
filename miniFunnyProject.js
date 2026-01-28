import fs from "fs";


// const writeAbleStream = fs.createWriteStream('log.txt');

const readAbleStream = fs.createReadStream('log.txt');

readAbleStream.pipe(process.stdout);