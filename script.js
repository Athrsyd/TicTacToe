const cells = document.querySelectorAll('.cell');
const btnUlang = document.getElementById('ulang');
const statusGame = document.getElementById('textStatus');
const kondisiMenang = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];
let opsi = ["", "", "", "", "", "", "", "", ""];
let mulai = false;
let pemainSkr = "X"

initGame();

function initGame() {
    cells.forEach(cell => cell.addEventListener("click", cellClicked));
    btnUlang.addEventListener("click", tombolUlang);
    statusGame.textContent = `Giliran ${pemainSkr}`;
    mulai = true
}
function cellClicked() {
    const cellIndex = this.getAttribute("cellIndex");

    if (opsi[cellIndex] != "" || !mulai) {
        return;
    }
    updateCell(this, cellIndex);
    cekMenang();
    const suaraKlik = new Audio("TTTClick.mp3")
    suaraKlik.play()
};
function updateCell(cell, index) {
    opsi[index] = pemainSkr;
    cell.textContent = pemainSkr;
}
function ubahPemain() {
    pemainSkr = (pemainSkr == "X") ? "O" : "X";
    statusGame.textContent = `Giliran ${pemainSkr}`
}
function cekMenang() {
    let menang = false

    for (let i = 0; i < kondisiMenang.length; i++) {
        const kondisi = kondisiMenang[i]
        const cellA = opsi[kondisi[0]]
        const cellB = opsi[kondisi[1]]
        const cellC = opsi[kondisi[2]]
        if (cellA == "" || cellB == "" || cellC == "") { continue; }
        if (cellA == cellB && cellB == cellC) { menang = true; break }
    }
    if (menang) {
        const suaraWin = new Audio("TTTWin.mp3")
        suaraWin.play()
        mulai = false;
        statusGame.textContent = `${pemainSkr} Menang !`;
    }
    else if (!opsi.includes("")) {
        statusGame.textContent = `Seri!`;
        const suaraDraw = new Audio("TTTLose.mp3")
        suaraDraw.play()
        mulai = false;
    }
    else {
        ubahPemain();
    };
};
function tombolUlang() {
    opsi = ["", "", "", "", "", "", "", "", ""];
    cells.forEach(cell => cell.textContent = "")
    mulai = true
}
