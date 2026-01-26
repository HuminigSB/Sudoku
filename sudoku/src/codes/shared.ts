export type SudokuGrid = number[][];

export const kuReader = async (file: File): Promise<SudokuGrid | null> => {
    const text = await file.text();
    const newGrid: number[][] = [];
    for (const textLine of text.split('\n')) {
        const line: number[] = [];
        for (const digit of textLine.split(' ')) {
            const num = parseInt(digit);
            line.push(isNaN(num) ? 0 : num);
        }
        if(line.length !== 9){
            return null;
        };
        newGrid.push(line);
    }
    if (newGrid.length === 9) return newGrid;
    return null;
}