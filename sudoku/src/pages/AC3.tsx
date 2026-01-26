import React, { useRef, useState } from "react";
import SudokuBoard from "../components/SudokuBoard";
import CodeBlock from "../components/CodeBlock";
import { codeInstrucrions, solveSudokuAC3 } from "../codes/ac3SudokuSolver";
import { kuReader } from "../codes/shared";
import { type SudokuGrid } from "../codes/shared";

const AC3: React.FC = () => {
    let fileInputRef = useRef<HTMLInputElement>(null);
    const handleFileUpload = async (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const file = event.target.files?.[0];
        if (!file) return;
        const newGrid = await kuReader(file);
        if (newGrid) {
            setBoard(newGrid);
        } else {
            alert("Arquivo inválido!");
        }
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const [board, setBoard] = useState<SudokuGrid>(
        Array(9)
            .fill(null)
            .map(() => Array(9).fill(0)),
    );

    const handleChange = (row: number, col: number, value: string) => {
        const val = parseInt(value) || 0;
        if (val >= 0 && val <= 9) {
            const newBoard = [...board];
            newBoard[row][col] = val;
            setBoard(newBoard);
        }
    };
    const handleResolve = () => {
        const boardCopy: SudokuGrid = board.map((row) => row.slice());
        const solved = solveSudokuAC3(boardCopy);
        if (solved) {
            setBoard(solved);
        } else {
            alert("Este Sudoku não tem solução!");
        }
    };
    const handleCheck = () => {
        const boardCopy: SudokuGrid = board.map((row) => row.slice());
        const solvable = solveSudokuAC3(boardCopy);
        if (solvable) {
            alert("Este Sudoku é solucionável!");
        } else {
            alert("Este Sudoku não é solucionável");
        }
    };
    return (
        <div className="container-fluid py-5 bg-light vw-100">
            <div className="container">
                <div className="row g-4 align-items-start">
                    <div className="col-lg-5">
                        <div className="h-100">
                            <h5 className="mb-3 text-secondary d-flex align-items-center">
                                <i className="bi bi-code-slash me-2"></i>Lógica
                                do Algoritmo AC3
                            </h5>
                            <CodeBlock code={codeInstrucrions} />
                            <div className="mt-4 p-4 border-0 rounded bg-white shadow-sm">
                                <div className="d-flex gap-2">
                                    <input
                                        type="file"
                                        accept=".ku"
                                        ref={fileInputRef}
                                        onChange={handleFileUpload}
                                        style={{ display: "none" }}
                                    />
                                    <button
                                        className="btn btn-primary d-flex align-items-center justify-content-center flex-grow-1"
                                        onClick={() =>
                                            fileInputRef.current?.click()
                                        }
                                    >
                                        <i className="bi bi-file-earmark-arrow-up me-2"></i>
                                        Importar .ku
                                    </button>
                                    <button
                                        className="btn btn-success btn-lg"
                                        onClick={handleResolve}
                                    >
                                        <i className="bi bi-cpu me-2"></i>
                                        Resolver
                                    </button>
                                    <button
                                        className="btn btn-success btn-lg"
                                        onClick={handleCheck}
                                    >
                                        <i className="bi bi-cpu me-2"></i>Checar
                                    </button>
                                    <button
                                        className="btn btn-outline-danger"
                                        onClick={() =>
                                            setBoard(
                                                Array(9)
                                                    .fill(null)
                                                    .map(() =>
                                                        Array(9).fill(0),
                                                    ),
                                            )
                                        }
                                    >
                                        Limpar
                                    </button>
                                </div>
                                <div className="mt-3">
                                    <small className="text-muted">
                                        <i className="bi bi-info-circle me-1"></i>
                                        O arquivo .ku deve conter os 81 dígitos
                                        do tabuleiro.
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div className="card shadow-sm p-3 bg-white">
                            <SudokuBoard
                                board={board}
                                handleChange={handleChange}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AC3;
