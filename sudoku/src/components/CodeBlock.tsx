import React from "react";
import "../styles/CodeBlock.css";

interface CodeBlockProps {
    code: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code }) => {
    const lines = code.split("\n");

    return (
        <div
            className="bg-dark rounded shadow-lg overflow-hidden border border-secondary"
            style={{ fontFamily: '"Fira Code", monospace' }}
        >
            <div
                className="p-3 overflow-auto"
                style={{ maxHeight: "500px", backgroundColor: "#121212" }}
            >
                <pre
                    className="m-0 text-light"
                    style={{ fontSize: "0.9rem", lineHeight: "1.5" }}
                >
                    {lines.map((line, index) => (
                        <div
                            key={index}
                            className="d-flex border-start border-primary border-opacity-25 ps-2 mb-1"
                        >
                            <span
                                className="text-secondary text-end me-3"
                                style={{
                                    width: "30px",
                                    userSelect: "none",
                                    opacity: 0.4,
                                }}
                            >
                                {index + 1}
                            </span>
                            <code
                                style={{
                                    whiteSpace: "pre-wrap",
                                    color: "#e0e0e0",
                                }}
                            >
                                {line || " "}
                            </code>
                        </div>
                    ))}
                </pre>
            </div>
        </div>
    );
};

export default CodeBlock;
