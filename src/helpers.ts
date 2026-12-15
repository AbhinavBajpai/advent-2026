import * as fs from 'fs';
import * as path from 'path';

export const getInput = (inputNumber: number, example:boolean = false):string => {
    const fileName:string = `${inputNumber}${example ? '-example' : ''}.txt`;
    const fullPath = (`${__dirname}/../inputs/${fileName}`);
    return fs.readFileSync(fullPath, 'utf8');
}