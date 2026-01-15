import React from "react";
import "../styles/SudokuBoard.css";

interface SudokuBoardProps {
    board: number[][];
    handleChange: (row: number, col: number, value: string) => void;
}

const SudokuBoard: React.FC<SudokuBoardProps> = ({ board, handleChange }) => {
    return (
        <div className="container mt-5">
            <div className="sudoku-grid bg-white shadow">
                {board.map((row, rowIndex) => (
                    <div
                        key={rowIndex}
                        className={`row g-0 ${
                            (rowIndex + 1) % 3 === 0 && rowIndex !== 8
                                ? "border-bottom-bold"
                                : ""
                        }`}
                    >
                        {row.map((cell, colIndex) => (
                            <div
                                key={colIndex}
                                className={`col border d-flex align-items-center justify-content-center p-0 
                  ${
                      (colIndex + 1) % 3 === 0 && colIndex !== 8
                          ? "border-right-bold"
                          : ""
                  }`}
                                style={{ aspectRatio: "1/1" }}
                            >
                                <input
                                    type="number"
                                    className="form-control border-0 text-center fs-4 h-100 w-100 p-0 shadow-none bg-transparent"
                                    value={cell === 0 ? "" : cell}
                                    onChange={(e) =>
                                        handleChange(
                                            rowIndex,
                                            colIndex,
                                            e.target.value
                                        )
                                    }
                                    min="1"
                                    max="9"
                                />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SudokuBoard;
