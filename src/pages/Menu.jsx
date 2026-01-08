import DishCard from "../components/DishCard";
import menuData from "../Data/menuData";
function Menu() {
    return (
        <div className="min-h-screen  py-12">
            <div className="max-w-6xl mx-auto px-4">
                <h1 className="text-5xl font-bold text-center mb-16 text-gray-800">
                    Our Menu
                </h1>

                {/* Starters */}
                <section className="mb-20">
                    <h2 className="text-4xl font-bold text-center mb-10 text-indigo-600">
                        Starters
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {
                            menuData.starters.map(dish => (
                                <DishCard
                                    key={dish.id}
                                    image={dish.image}
                                    name={dish.name}
                                    description={dish.description}
                                    price={dish.price}
                                />
                            ))
                        }
                    </div>
                </section>

                {/* Main Course */}
                <section className="mb-20">
                    <h2 className="text-4xl font-bold text-center mb-10 text-indigo-600">
                        Main Course
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {
                            menuData.mains.map(dish => (
                                <DishCard
                                    key={dish.id}
                                    image={dish.image}
                                    name={dish.name}
                                    description={dish.description}
                                    price={dish.price}
                                />
                            ))
                        }


                    </div>
                </section>

                {/* Desserts */}
                <section>
                    <h2 className="text-4xl font-bold text-center mb-10 text-indigo-600">
                        Desserts
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {
                            menuData.desserts.map(dish => (
                                <DishCard
                                    key={dish.id}
                                    image={dish.image}
                                    name={dish.name}
                                    description={dish.description}
                                    price={dish.price}
                                />
                            ))
                        }
                    </div>
                </section>
            </div>
        </div>
    );
}

export default Menu;
