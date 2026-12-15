import {getInput} from './helpers';

interface MarkerDistanceMap {
    [key: string]: number;
}

interface MarkerBuckets {
    [key: string]: number;
}

const distanceMap:MarkerDistanceMap = {
    'r': 6,
    'o': 1,
    'y': 2,
    'g': 3,
    'b': 4,
    'v': 5
};

const buckets:MarkerBuckets = {
    'r': 0,
    'v': 0,
    'b': 0,
    'g': 0,
    'y': 0,
    'o': 0,
};

const input = getInput(2);

const sortedInputBuckets:MarkerBuckets = input.split('').reduce((previous, current) => { 
    const previousCopy = {...previous};
    previousCopy[current]++;
    return previousCopy;
}, buckets);

const sortedInput:string = Object.entries(sortedInputBuckets).reduce((previous, [marker, repeatCount]) => {
    return previous += marker.repeat(repeatCount)
}, '') 

console.log(sortedInput);

const path = 'roygbv';
let distanceTotal = 0;

for(let i=0; i<sortedInput.length; i++) {
    const currentSetPosition =  distanceTotal % path.length;
    const distanceToMove = (currentSetPosition < distanceMap[sortedInput[i]] ? 0 : path.length) + (distanceMap[sortedInput[i]] - currentSetPosition);
    distanceTotal += distanceToMove;
}

console.log(distanceTotal);


