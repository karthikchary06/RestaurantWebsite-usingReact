// src/components/ValueCard.jsx

// src/components/ValueCard.jsx

// src/components/ValueCard.jsx

function ValueCard({ title, description, titleColor = "text-indigo-600" }) {
    return (
        <div>
            <h3 className={`text-2xl font-bold mb-4 ${titleColor}`}>
                {title}
            </h3>
            <p className="text-gray-700">{description}</p>
        </div>
    );
}

export default ValueCard;