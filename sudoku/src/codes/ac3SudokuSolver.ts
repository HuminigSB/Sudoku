import { type SudokuGrid } from "./shared";

type Cell = {
    domain: Set<number>;
};

type AC3Domains = Cell[][];

function loadGrid(grid: SudokuGrid): AC3Domains {
    let domains: AC3Domains = [];
    for (let i = 0; i < 9; i++) {
        let row: Cell[] = [];
        for (let j = 0; j < 9; j++) {
            if (grid[i][j] > 0) {
                row.push({ domain: new Set([grid[i][j]]) });
            } else {
                row.push({ domain: new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]) });
            }
        }
        domains.push(row);
    }
    return domains;
}

function generateConstraints(): [
    { row: number; col: number },
    { row: number; col: number },
][] {
    let constraints: [
        { row: number; col: number },
        { row: number; col: number },
    ][] = [];
    for (let row = 0; row < 9; row++) {
        for (let column = 0; column < 9; column++) {
            for (let constraint = 0; constraint < 9; constraint++) {
                if (row != constraint) {
                    constraints.push([
                        { row: row, col: column },
                        { row: constraint, col: column },
                    ]);
                    constraints.push([
                        { row: constraint, col: column },
                        { row: row, col: column },
                    ]);
                }
                if (column != constraint) {
                    constraints.push([
                        { row: row, col: column },
                        { row: row, col: constraint },
                    ]);
                    constraints.push([
                        { row: row, col: constraint },
                        { row: row, col: column },
                    ]);
                }
            }
            const rowStart = Math.floor(row / 3) * 3;
            const colStart = Math.floor(column / 3) * 3;
            for (let rowDest = rowStart; rowDest < rowStart + 3; rowDest++) {
                for (
                    let colDest = colStart;
                    colDest < colStart + 3;
                    colDest++
                ) {
                    if (row !== rowDest && column !== colDest) {
                        constraints.push([
                            { row: row, col: column },
                            { row: rowDest, col: colDest },
                        ]);
                        constraints.push([
                            { row: rowDest, col: colDest },
                            { row: row, col: column },
                        ]);
                    }
                }
            }
        }
    }
    return constraints;
}

function revise(
    domains: AC3Domains,
    origin: { row: number; col: number },
    destination: { row: number; col: number },
): boolean {
    const destinationDomain = domains[destination.row][destination.col].domain;
    if (destinationDomain.size > 1) {
        return false;
    } else if (destinationDomain.size == 1) {
        const singleValue = destinationDomain.values().next().value!;
        if (domains[origin.row][origin.col].domain.has(singleValue)) {
            domains[origin.row][origin.col].domain.delete(singleValue);
            return true;
        }
    }
    return false;
}

function addNeighbors(
    queue: [{ row: number; col: number }, { row: number; col: number }][],
    origin: { row: number; col: number },
    constraints: [{ row: number; col: number }, { row: number; col: number }][],
) {
    for (const [originConstraint, destination] of constraints) {
        if (origin.row === destination.row && origin.col === destination.col) {
            const exists = queue.some(
                (q) =>
                    q[0].row === originConstraint.row &&
                    q[0].col === originConstraint.col &&
                    q[1].row === destination.row &&
                    q[1].col === destination.col,
            );
            if (!exists) queue.push([originConstraint, destination]);
        }
    }
}

function AC3(
    domains: AC3Domains,
    constraints: [{ row: number; col: number }, { row: number; col: number }][],
): boolean {
    let queue: [{ row: number; col: number }, { row: number; col: number }][] =
        [...constraints];
    while (queue.length > 0) {
        const [origin, destination] = queue.shift()!;
        const removed = revise(domains, origin, destination);
        if (removed) {
            if (domains[origin.row][origin.col].domain.size === 0) {
                return false;
            }
            addNeighbors(queue, origin, constraints);
        }
    }
    return true;
}

function solver(
    domains: AC3Domains,
    constraints: [{ row: number; col: number }, { row: number; col: number }][],
): SudokuGrid | null {
    const restrained = AC3(domains, constraints);
    if (!restrained) {
        return null;
    }
    let mininalDomainCell: { row: number; col: number } | null = null;
    const resultGrid: SudokuGrid = domains.map((row, i) =>
        row.map((cell, j) => {
            const domainSize = cell.domain.size;
            if (domainSize > 1) {
                if (
                    !mininalDomainCell ||
                    domainSize <
                        domains[mininalDomainCell.row][mininalDomainCell.col]
                            .domain.size
                ) {
                    mininalDomainCell = { row: i, col: j };
                }
            }
            return domainSize == 1 ? Array.from(cell.domain)[0] : 0;
        }),
    );
    const isComplete = resultGrid.every((row) =>
        row.every((cell) => cell !== 0),
    );
    if (isComplete) {
        return resultGrid;
    }
    for (const value of domains[mininalDomainCell!.row][mininalDomainCell!.col]
        .domain) {
        const newDomains: AC3Domains = domains.map((row) =>
            row.map((cell) => ({ domain: new Set(cell.domain) })),
        );
        newDomains[mininalDomainCell!.row][mininalDomainCell!.col].domain =
            new Set([value]);
        const solvedGrid = solver(newDomains, constraints);
        if (solvedGrid) {
            return solvedGrid;
        }
    }
    return null;
}

export const solveSudokuAC3 = (grid: SudokuGrid): SudokuGrid | null => {
    const constraints = generateConstraints();
    let domains: AC3Domains = loadGrid(grid);
    return solver(domains, constraints);
};

export const codeInstrucrions: string = `1- Carregue o Sudoku em uma estrutura de domínios, onde cada célula tem um conjunto de valores possíveis (1-9) ou um valor fixo se já preenchido.
2- Gere todas as restrições entre as células com base nas regras do Sudoku (linhas, colunas e blocos 3x3).
3- Aplique o algoritmo AC-3 para reduzir os domínios das células, removendo valores inconsistentes com base nas restrições.
4- Se o Sudoku não estiver completamente resolvido, selecione a célula com o menor domínio (mais restrita) e tente atribuir cada valor possível, aplicando recursivamente o AC-3.
4.1- Se uma atribuição levar a uma solução completa, retorne o Sudoku resolvido;
4.2- caso contrário, retorne ao passo 4 e tente o próximo valor.`;
