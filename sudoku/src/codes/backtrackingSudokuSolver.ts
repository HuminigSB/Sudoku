import { type SudokuGrid } from "./shared";

function findEmptyCell(grid: SudokuGrid): { row: number; col: number } | null {
    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            if (grid[i][j] === 0) {
                return { row: i, col: j };
            }
        }
    }
    return null;
}
function brokeLineConstrait(grid: SudokuGrid, row: number, num: number) {
    for (let col = 0; col < 9; col++) {
        if (grid[row][col] === num) {
            return true;
        }
    }
    return false;
}
function brokeColumnConstrait(grid: SudokuGrid, col: number, num: number) {
    for (let row = 0; row < 9; row++) {
        if (grid[row][col] === num) {
            return true;
        }
    }
    return false;
}
function brokeBoxConstrait(
    grid: SudokuGrid,
    row: number,
    col: number,
    num: number,
) {
    const boxRowStart = Math.floor(row / 3) * 3;
    const boxColStart = Math.floor(col / 3) * 3;
    for (let r = boxRowStart; r < boxRowStart + 3; r++) {
        for (let c = boxColStart; c < boxColStart + 3; c++) {
            if (grid[r][c] === num) {
                return true;
            }
        }
    }
    return false;
}
function isValid(
    grid: SudokuGrid,
    row: number,
    col: number,
    num: number,
): boolean {
    return (
        !brokeLineConstrait(grid, row, num) &&
        !brokeColumnConstrait(grid, col, num) &&
        !brokeBoxConstrait(grid, row, col, num)
    );
}

export const solveSudokuBacktracking = (
    grid: SudokuGrid,
): SudokuGrid | null => {
    const emptyCell = findEmptyCell(grid);
    if (!emptyCell) {
        return grid;
    }
    const { row, col } = emptyCell;
    for (let num = 1; num <= 9; num++) {
        if (isValid(grid, row, col, num)) {
            grid[row][col] = num;
            const result = solveSudokuBacktracking(grid);
            if (result) {
                return result;
            }
            grid[row][col] = 0;
        }
    }
    return null;
};
