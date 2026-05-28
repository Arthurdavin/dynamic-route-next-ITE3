"use client"

import { useState } from "react";

export default function ButtonStateComponent() {

    // React State
    const [count, setCount] = useState<number>(0);

    // Increase Count
    function handleClick() {
        setCount((prev) => prev + 1);
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">

            <h1 className="text-3xl font-bold mb-10">
                React useState Example
            </h1>

            <button
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg text-xl"
                onClick={handleClick}
            >
                Count: {count}
            </button>

        </div>
    );
}