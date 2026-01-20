const randomNumbers = [...Array(30)].map((e) => ~~(Math.random() * 100));

console.log(randomNumbers);

let currentPosition = 0;

for (const row of document.body.firstElementChild.rows) {
    for (const cell of row.cells) {
        cell.textContent = randomNumbers[currentPosition];

        if (randomNumbers[currentPosition] >= 50) {
            cell.style.backgroundColor = "orange";
        }

        currentPosition++;
    }
}

function putNumber() {
    
}
