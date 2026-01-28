import {Transform} from "stream";

export const replaceWordProcessing = new Transform({
        transform(chunk, encoding, callback) 
        {
            // replaceWordProcessing.emit('error', new Error('something weng wrong in pipeline process...'));
            const replacedWord = chunk.toString().replaceAll(/dedication/gi, 'consistency');
            callback(null, replacedWord);
        }
    });