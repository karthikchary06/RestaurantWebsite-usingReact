import GalleryImage from '../components/GalleryImage';
import ValueCard from '../components/ValueCard';
function About() {
    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-6xl mx-auto px-4">

                {/* Page Title */}
                <h1 className="text-5xl font-bold text-center mb-16 text-gray-800">
                    About FreshBite
                </h1>

                {/* Restaurant Story */}
                <section className="mb-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-indigo-600">Our Story</h2>
                            <p className="text-lg text-gray-700 mb-4">
                                FreshBite was founded in 2018 with a simple dream: to bring delicious, fresh, and healthy meals to busy people who deserve great food without the wait.
                            </p>
                            <p className="text-lg text-gray-700 mb-4">
                                Starting as a small family kitchen, we quickly grew thanks to our passion for quality ingredients and amazing flavors. Today, we're proud to serve thousands of happy customers every week.
                            </p>
                            <p className="text-lg text-gray-700">
                                Every dish is made fresh daily with love – just like homemade, but delivered straight to your door.
                            </p>
                        </div>
                        <div className="rounded-lg overflow-hidden shadow-xl">
                            <img
                                src="https://images.ctfassets.net/rric2f17v78a/1U07k8SgdWhbK6fid15iUK/6403f6648441d7c59e2f26e70fa8247e/Modern-Restaurant-Design-Ideas.jpg"
                                alt="FreshBite restaurant interior"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </section>

                {/* Chef Introduction */}
                <section className="mb-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="order-2 lg:order-1 rounded-lg overflow-hidden shadow-xl">
                            <img
                                src="https://www.baker.edu/wp-content/uploads/famous-female-chefs.jpg"
                                alt="Head Chef Maria Lopez"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="order-1 lg:order-2">
                            <h2 className="text-4xl font-bold mb-6 text-indigo-600">Meet Our Head Chef</h2>
                            <h3 className="text-2xl font-semibold mb-4">Senorita</h3>
                            <p className="text-lg text-gray-700 mb-4">
                                With over 15 years of experience in top restaurants around the world, Chef Maria brings creativity and perfection to every plate.
                            </p>
                            <p className="text-lg text-gray-700">
                                Trained in Italy and France, she believes food should not only taste amazing but also make you feel good. Her signature dishes combine fresh local ingredients with international flavors.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Restaurant Images Gallery */}
                <section className="mb-20">
                    <h2 className="text-4xl font-bold text-center mb-12 text-indigo-600">Inside FreshBite</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <GalleryImage
                            src="https://thumbs.dreamstime.com/b/interior-cozy-restaurant-loft-style-interior-cozy-restaurant-contemporary-design-loft-style-modern-dining-place-bar-99301863.jpg"
                            alt="Cozy dining area with modern loft style"
                        />

                        <GalleryImage
                            src="https://media.istockphoto.com/id/1390005458/photo/interior-of-a-modern-cozy-italian-restaurant.jpg?s=612x612&w=0&k=20&c=M-sy_IWp4Bpl3Gq0M2opwc9-0jxewFTn8YLWQNqY68I="
                            alt="Elegant Italian restaurant interior"
                        />

                        <GalleryImage
                            src="https://media.istockphoto.com/id/1162911786/photo/the-team-of-cooks-backs-in-the-work-in-the-modern-kitchen-the-workflow-of-the-restaurant-in.jpg?s=612x612&w=0&k=20&c=Nn1xO1gbUGnEzTHp4Sitg_ouob_co3jY5hDv_kHWzxE="
                            alt="Professional chefs working in modern kitchen"
                        />

                        <GalleryImage
                            src="https://www.shutterstock.com/image-photo/happy-group-restaurant-staff-smiling-260nw-156794291.jpg"
                            alt="Happy restaurant team smiling together"
                        />

                        <GalleryImage
                            src="https://thumbs.dreamstime.com/b/beautifully-styled-kitchen-fresh-herbs-ingredients-display-digital-365085941.jpg"
                            alt="Fresh herbs and ingredients on kitchen counter"
                        />

                        <GalleryImage
                            src="https://plus.unsplash.com/premium_photo-1687697860831-edaf70e279dd?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8"
                            alt="Chef carefully preparing gourmet dish"
                        />
                    </div>
                </section>

                {/* Mission & Values */}
                <section className="bg-white rounded-2xl shadow-xl p-12">
                    <h2 className="text-4xl font-bold text-center mb-12 text-indigo-600">Our Mission & Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                        <ValueCard
                            title="Quality First"
                            description="We never compromise on fresh, high-quality ingredients."
                            titleColor="text-indigo-600"
                        />
                        <ValueCard
                            title="Customer Happiness"
                            description="Your satisfaction is our top priority – always."
                            titleColor="text-pink-500"
                        />
                        <ValueCard
                            title="Sustainability"
                            description="We support local farmers and eco-friendly practices."
                            titleColor="text-green-600"
                        />
                    </div>
                </section>

            </div>
        </div>
    );
}

export default About;