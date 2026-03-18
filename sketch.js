let columns = 10;
let rows = 10;
let cells = [];


function setup() {
    createCanvas(600, 600);

    // initialize cells
    cells.length = columns * rows;
    for (let i = 0; i < cells.length; i++) {
        cells[i] = random([0,1]);
    }

}

function draw() {
    background(220);

    drawCells();
    if (frameCount % 10 == 0) {
        stepState();
    }
}

function mouseClicked() {
    for (let i = 0; i < cells.length; i++) {
        cells[i] = random([0,1]);
    }
}

// iterates through 
function stepState() {
    let futureCells = [];
    futureCells.length = columns * rows;

    for (let i = 0; i < rows*columns; i++) {
        let livingNeighbors = 0;

        // check neighbors of cell
        if (i == 0) { // top left cell
            if (cells[i+1]) livingNeighbors++;          // right neighbor
            if (cells[i+columns+1]) livingNeighbors++;  // bottom right neighbor
            if (cells[i+columns]) livingNeighbors++;    // bottom neighbor
        } else if (i == columns - 1) { // top right cell
            if (cells[i+columns]) livingNeighbors++;    // bottom neighbor
            if (cells[i+columns-1]) livingNeighbors++;  // bottom left neighbor
            if (cells[i-1]) livingNeighbors++;          // left neighbor
        } else if (i < columns) { // top cell
            if (cells[i+1]) livingNeighbors++;          // right neighbor
            if (cells[i-1]) livingNeighbors++;          // left neighbor
            if (cells[i+columns+1]) livingNeighbors++;  // bottom right neighbor
            if (cells[i+columns]) livingNeighbors++;    // bottom neighbor
            if (cells[i+columns-1]) livingNeighbors++;  // bottom left neighbor
        } else if (i == rows * columns - columns) { // bottom left cell
            if (cells[i+1]) livingNeighbors++;          // right neighbor
            if (cells[i-columns]) livingNeighbors++;    // top neighbor
            if (cells[i-columns+1]) livingNeighbors++;  // top right neighbor
        } else if (i == rows * columns - 1) { // bottom right cell
            if (cells[i-1]) livingNeighbors++;          // left neighbor
            if (cells[i-columns-1]) livingNeighbors++;  // top left neighbor
            if (cells[i-columns]) livingNeighbors++;    // top neighbor
        } else if (i >= rows * columns - columns) { // bottom cell
            if (cells[i+1]) livingNeighbors++;          // right neighbor
            if (cells[i-1]) livingNeighbors++;          // left neighbor
            if (cells[i-columns-1]) livingNeighbors++;  // top left neighbor
            if (cells[i-columns]) livingNeighbors++;    // top neighbor
            if (cells[i-columns+1]) livingNeighbors++;  // top right neighbor
        } else if (i % columns == columns - 1) { // right cell
            if (cells[i+columns]) livingNeighbors++;    // bottom neighbor
            if (cells[i+columns-1]) livingNeighbors++;  // bottom left neighbor
            if (cells[i-1]) livingNeighbors++;          // left neighbor
            if (cells[i-columns-1]) livingNeighbors++;  // top left neighbor
            if (cells[i-columns]) livingNeighbors++;    // top neighbor
        } else if (i % columns == 0) { // left cell
            if (cells[i+1]) livingNeighbors++;          // right neighbor
            if (cells[i+columns+1]) livingNeighbors++;  // bottom right neighbor
            if (cells[i+columns]) livingNeighbors++;    // bottom neighbor
            if (cells[i-columns]) livingNeighbors++;    // top neighbor
            if (cells[i-columns+1]) livingNeighbors++;  // top right neighbor
        } else { // interior cell
            if (cells[i+1]) livingNeighbors++;          // right neighbor
            if (cells[i+columns+1]) livingNeighbors++;  // bottom right neighbor
            if (cells[i+columns]) livingNeighbors++;    // bottom neighbor
            if (cells[i+columns-1]) livingNeighbors++;  // bottom left neighbor
            if (cells[i-1]) livingNeighbors++;          // left neighbor
            if (cells[i-columns-1]) livingNeighbors++;  // top left neighbor
            if (cells[i-columns]) livingNeighbors++;    // top neighbor
            if (cells[i-columns+1]) livingNeighbors++;  // top right neighbor
        }

        // live or die
        if (cells[i]) { // already alive
            if (livingNeighbors < 2 || livingNeighbors > 3) {
                futureCells[i] = 0;
            } else {
                futureCells[i] = 1;
            }
        } else {
            if (livingNeighbors == 3) {
                futureCells[i] = 1;
            }
        }
    }

    cells = futureCells;
}

// takes the global cells array, and populates the screen
//  with squares, shaded to correspond to the cells current value
function drawCells() {
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < columns; j++) {
            // shade if cell is alive
            if (cells[i*columns + j]) {
                fill("black");
            } else {
                fill("white");
            }
            strokeWeight(0);

            square(((width/columns)*j),((height/rows)*i),(width/columns));
        }
    }
}