import {getInput} from './helpers';

function getIndexOfMax(list: number[]):number {
    const maxValue = Math.max(...list);
    return list.findIndex((item) => item === maxValue);
}

function getIndexOfMin(list: number[]):number {
    const maxValue = Math.max(...list);
    const nonZeroList = list.map((item) => item === 0 ? maxValue + 1 : item);
    
    const minValue = Math.min(...nonZeroList);
    return nonZeroList.findIndex((item) => item === minValue);
}

function getMaxList(counts: number[], listSize: number) {
    const maxValues:number[] = [];
    for(let i=0; i<listSize; i++) {
        const maxIndex = getIndexOfMax(counts);
        maxValues.push(maxIndex);
        counts[maxIndex] = 0;
    }
    return maxValues;
}

function getMinList(counts: number[], listSize: number) {
    const minValues:number[] = [];
    for(let i=0; i<listSize; i++) {
        const minIndex = getIndexOfMin(counts);
        minValues.push(minIndex);
        counts[minIndex] = 0;
    }
    return minValues;
}

const input:string = getInput(1);
const list:number[] = input.split('\n').map(item => parseInt(item));
const initialCounts:number[] = Array(Math.max(...list) + 1).fill(0);
const filledCounts:number[] = list.reduce((previous, current) => {
    previous[current]++;
    return previous;
}, initialCounts);

const maxValues = getMaxList(filledCounts, 3);
const minValues = getMinList(filledCounts, 3);

console.log(maxValues[0] * maxValues[1] * maxValues[2]);
console.log(minValues[0] * minValues[1] * minValues[2]);

