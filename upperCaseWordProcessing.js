import {Transform} from "stream";

export const upperCaseWordProcessing = new Transform({
        transform(chunk, encoding, callback) 
        {
            const upperCaseWord = chunk.toString().toUpperCase();
            callback(null, upperCaseWord);
        }
    });