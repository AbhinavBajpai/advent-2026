import { getInput, putOutput } from "./helpers";

const input = getInput(3);

const grid: boolean[][] = input.split('\n').map(line => line.split('').map(char => char === '#'));

function partA(grid: boolean[][]) {

    let squareCount = 0;

    for(let y=0; y<grid.length; y++) {
        const line = grid[y];
        for(let x=0; x<line.length; x++) {
            if(line[x]) {
                for(let j=x+1; j<line.length; j++) {
                    if (line[j]) {
                        const length = j - x;
                        if(y+length < grid.length) {
                            if (grid[y+length][x] && grid[y+length][j]) {
                                squareCount++;
                            }
                        }
                    }
                }
            }
        }
    }

    console.log(squareCount);
}

interface TreeCoords {
    x: number;
    y: number;
}

interface DistanceMap {
    distance: number;
    x_dist: number;
    y_dist: number;
    index: number;
}

function partB(grid:boolean[][], input:string) {
    const lineLength = grid[0].length;
    const cleanInput = input.replace(/\n/g, '');
    const treeCoords:TreeCoords[] = [];
    const squares = new Set<string>();
    for(let i=0; i<cleanInput.length; i++) {
        if(cleanInput[i] === "#") {
            const y = Math.floor(i/lineLength);
            const x = i % lineLength;
            treeCoords.push({x, y})
        }
    }
    for(let i=0; i<treeCoords.length; i++) {
        const pointA = treeCoords[i];
        for(let j=i+1; j<treeCoords.length; j++) {
            const pointB = treeCoords[j];
            const x_dist = pointB.x - pointA.x;
            const y_dist = pointB.y - pointA.y;
            const pointC:TreeCoords = {x: pointA.x - y_dist, y: pointA.y + x_dist};
            const pointD:TreeCoords = {x: pointA.x - y_dist + x_dist, y: pointA.y + x_dist +y_dist};
            if (!(pointC.x < lineLength && pointC.y < grid.length && pointC.x >= 0 && pointC.y >= 0 && grid[pointC.y][pointC.x]) || !(pointD.x < lineLength && pointD.y < grid.length && pointD.x >= 0 && pointD.y >= 0 && grid[pointD.y][pointD.x])) {
                continue;
            }
            const square = [pointA, pointB, pointC, pointD].sort((a,b) => {
                if(a.x === b.x) {
                    return a.y - b.y;
                }
                return a.x - b.x;
            }).map((coord => `(${coord.x},${coord.y})`)).join(',');
            squares.add(square);
        }
    }

    console.log(squares.size);
}

partB(grid, input);

