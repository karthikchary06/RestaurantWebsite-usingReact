// src/components/FeatureCard.jsx

function FeatureCard({ image, title, description, titleColor }) {
    return (
        <div className="text-center bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition duration-300">
            <div className="w-full h-64 rounded-xl overflow-hidden mb-6">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover"
                />
            </div>
            <h3 className={`text-2xl font-bold mb-3 ${titleColor}`}>
                {title}
            </h3>
            <p className="text-gray-700">{description}</p>
        </div>
    );
}

export default FeatureCard;
