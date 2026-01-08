import DishCard from '../components/DishCard';
import FeatureCard from '../components/FeatureCard';
function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center text-center text-white px-4 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-500">


                <div className="absolute top-10 left-10 w-40 h-40 bg-yellow-300 rounded-full opacity-30 animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-60 h-60 bg-green-300 rounded-full opacity-20 animate-pulse"></div>


                <div className="relative z-10">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                        Delicious Food, Delivered Fresh
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto drop-shadow">
                        Experience the finest meals made with love and the freshest ingredients, delivered right to your door.
                    </p>
                    <button className="bg-white text-indigo-600 font-bold py-4 px-8 rounded-lg text-lg hover:scale-105 transform transition">
                        Order Now
                    </button>
                </div>
            </section>


            <section className="py-16 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
                        Popular Dishes
                    </h2>

                    {/* 4 Cards in a Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        <DishCard
                            image="https://www.shutterstock.com/image-photo/juicy-burger-all-fixings-presented-600nw-2609664021.jpg"
                            name="Classic Burger"
                            description="Juicy beef patty with fresh toppings"
                            price="₹599"
                        />
                        <DishCard
                            image="https://www.foodandwine.com/thmb/dR9xRORMB7GqdUFGhgKx0uUgyq0=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/FAW-recipes-creamy-tomato-rigatoni-hero-3069b1600c0641828a7269f676e12bd8.jpg"
                            name="Creamy Pasta"
                            description="Rich tomato cream sauce with rigatoni"
                            price="₹649"
                        />
                        <DishCard
                            image="https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/cbiqjnhm/c1b973fb-eea1-4796-bf4b-269bc1dd8083.jpg"
                            name="Fresh Garden Salad"
                            description="Crisp greens with house vinaigrette"
                            price="₹399"
                        />
                        <DishCard
                            image="https://media.istockphoto.com/id/521403691/photo/hot-homemade-pepperoni-pizza.jpg?s=612x612&w=0&k=20&c=PaISuuHcJWTEVoDKNnxaHy7L2BTUkyYZ06hYgzXmTbo="
                            name="Pepperoni Pizza"
                            description="Classic pizza with spicy pepperoni"
                            price="₹799"
                        />
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-16 bg-gradient-to-r from-pink-50 via-purple-50 to-indigo-50">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
                        Why Choose Us
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <FeatureCard
                            image="https://thumbs.dreamstime.com/b/stainless-steel-countertops-display-array-fresh-ingredients-including-vegetables-herbs-meats-neatly-arranged-bowls-395727176.jpg"
                            title="Fresh Ingredients"
                            description="We use only the highest quality, locally sourced ingredients in every dish."
                            titleColor="text-indigo-600"
                        />
                        <FeatureCard
                            image="https://as2.ftcdn.net/jpg/05/67/32/01/1000_F_567320106_YxhbvUkwNAY74e0PAKvbVpDtcon4UkCa.jpg"
                            title="Fast Delivery"
                            description="Hot and fresh food delivered to your door in under 30 minutes."
                            titleColor="text-pink-500"
                        />
                        <FeatureCard
                            image="https://as1.ftcdn.net/v2/jpg/03/11/19/38/1000_F_311193887_0aXFwwXXHu4PsBAVNW1USeypg1clOH8E.jpg"
                            title="Best Chefs"
                            description="Our expert chefs craft every meal with passion and precision."
                            titleColor="text-green-500"
                        />



                    </div>
                </div>
            </section>


        </>
    );
}

export default Home;

