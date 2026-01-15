import React, { useRef, useState } from "react";
import SudokuBoard from "../components/SudokuBoard";
import CodeBlock from "../components/CodeBlock";
import { solveSudokuAC3 } from "../codes/ac3SudokuSolver";

const code: string = `FUNÇÃO Resolver(grade)
  PARA cada célula vazia (r, c)
    PARA cada num de 1 a 9
      SE num_é_válido(grade, r, c, num)
        grade[r][c] = num
        SE Resolver(grade) RETORNA verdadeiro
        grade[r][c] = 0 // Backtrack
    RETORNA falso
  RETORNA verdadeiro`
const AC3: React.FC = () => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
        const content = e.target?.result as string;
        
        const digits = content.replace(/\s/g, '').split('').slice(0, 81);
        
        const newGrid: number[][] = [];
        for (let i = 0; i < 9; i++) {
            newGrid.push(digits.slice(i * 9, (i + 1) * 9).map(d => parseInt(d) || 0));
        }
        
        if (newGrid.length === 9) setBoard(newGrid);
        };
        reader.readAsText(file);
    };

    const [board, setBoard] = useState<number[][]>(
        Array(9)
            .fill(null)
            .map(() => Array(9).fill(0))
    );

    const handleChange = (row: number, col: number, value: string) => {
        const val = parseInt(value) || 0;
        if (val >= 0 && val <= 9) {
            const newBoard = [...board];
            newBoard[row][col] = val;
            setBoard(newBoard);
        }
    };const handleResolve = () => {
        const solved = solveSudokuAC3(board);
        if (solved) {
        setBoard(solved);
        } else {
        alert("Este Sudoku não tem solução!");
        }
    };
    return (
        <div className="container-fluid py-5 bg-light min-vh-100">
            <div className="container">
                <div className="row g-4 align-items-start">
                    <div className="col-lg-5">
                        <div className="h-100">
                            <h5 className="mb-3 text-secondary d-flex align-items-center">
                                <i className="bi bi-code-slash me-2"></i>Lógica
                                do Algoritmo AC3
                            </h5>
                            <CodeBlock code={code} />
                            <div className="mt-4 p-4 border-0 rounded bg-white shadow-sm">
                                <div className="d-flex gap-2">
                                   <input 
                                    type="file" 
                                    accept=".ku" 
                                    ref={fileInputRef} 
                                    onChange={handleFileUpload} 
                                    style={{ display: 'none' }} 
                                    />
                                    <button 
                                        className="btn btn-primary d-flex align-items-center justify-content-center flex-grow-1"
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        <i className="bi bi-file-earmark-arrow-up me-2"></i>
                                        Importar .ku
                                    </button>
                                    <button className="btn btn-success btn-lg" onClick={handleResolve}>
                                        <i className="bi bi-cpu me-2"></i>Resolver
                                    </button>
                                    <button 
                                        className="btn btn-outline-danger"
                                        onClick={() => setBoard(Array(9).fill(null).map(() => Array(9).fill(0)))}
                                    >
                                        Limpar
                                    </button>
                                </div>
                                <div className="mt-3">
                                    <small className="text-muted">
                                        <i className="bi bi-info-circle me-1"></i>
                                        O arquivo .ku deve conter os 81 dígitos do tabuleiro.
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div className="card shadow-sm p-3 bg-white">
                            <SudokuBoard board={board} handleChange={handleChange} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AC3;
