import * as fs from 'fs';
import * as path from 'path';

export const getInput = (inputNumber: number, example:boolean = false):string => {
    const fileName:string = `${inputNumber}${example ? '-example' : ''}.txt`;
    const fullPath = (`${__dirname}/../inputs/${fileName}`);
    return fs.readFileSync(fullPath, 'utf8');
};

export const putOutput = (outputNumber: number, output:string):void => {
    const date = new Date();
    const dateString = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
    const fileName:string = `${outputNumber}_${dateString}.txt`;
    const fullPath = (`${__dirname}/../outputs/${fileName}`);
    return fs.writeFileSync(fullPath, output);
};