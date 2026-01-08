


import { useState } from "react";

function DishCard({ image, name, description, price }) {
    const [count, setCount] = useState(0);

    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col h-full">
            <img src={image} alt={name} className="w-full h-64 object-cover" />

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-semibold mb-2">{name}</h3>
                <p className="text-gray-600 mb-4 flex-grow">{description}</p>
                <p className="text-xl font-bold text-indigo-600 mb-4">{price}</p>

                {/* ACTION ROW */}
                <div className="mt-auto h-12 flex items-center gap-2">
                    {count === 0 ? (
                        <button
                            onClick={() => setCount(1)}
                            className="h-12 flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-md transition"
                        >
                            Add to Cart
                        </button>
                    ) : (
                        <>
                            <button
                                onClick={() => setCount(c => Math.max(0, c - 1))}
                                className="h-12 w-12 border rounded-md text-xl font-bold text-indigo-600 hover:bg-indigo-50"
                            >
                                −
                            </button>
                            <div className="h-12 w-12 flex items-center justify-center border rounded-md font-semibold text-indigo-600">
                                {count}
                            </div>
                            <button
                                onClick={() => setCount(c => c + 1)}
                                className="h-12 w-12 border rounded-md text-xl font-bold text-indigo-600 hover:bg-indigo-50"
                            >
                                +
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default DishCard;
