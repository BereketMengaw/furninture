import React from "react";
import PegasusKitchen1 from "../assets/images/photo_2025-05-11_20-48-35.jpg";
import PegasusBedroom from "../assets/images/photo_2025-05-11_20-48-32.jpg";
import PegasusDining from "../assets/images/photo_2025-05-11_20-48-29.jpg";
import PegasusKitchen3 from "../assets/images/photo_2025-05-01_14-12-49.jpg";
import PegasusDoors from "../assets/images/photo_2025-05-01_14-12-47.jpg";
import PegasusEntrance from "../assets/images/photo_2025-08-30_21-56-54.jpg";

const PegasusShowcase = () => {
	const showcaseItems = [
		{
			image: PegasusKitchen1,
			title: "Modern Kitchen Cabinets",
			description: "Contemporary kitchen designs with premium materials and innovative storage solutions.",
			category: "Kitchen"
		},
		{
			image: PegasusBedroom,
			title: "Luxury Bedroom Furniture",
			description: "Elegant bedroom sets combining comfort, style, and superior craftsmanship.",
			category: "Bedroom"
		},
		{
			image: PegasusDining,
			title: "Dining Room Collections",
			description: "Beautiful dining sets perfect for family gatherings and entertaining guests.",
			category: "Dining"
		},
		{
			image: PegasusDoors,
			title: "Custom Wooden Doors",
			description: "Handcrafted doors with unique designs and premium wood finishes.",
			category: "Doors"
		},
		{
			image: PegasusEntrance,
			title: "Grand Entrance Solutions",
			description: "Stunning entrance doors that make a lasting first impression.",
			category: "Entrance"
		},
		{
			image: PegasusKitchen3,
			title: "U-Shape Kitchen Designs",
			description: "Functional and stylish kitchen layouts maximizing space and efficiency.",
			category: "Kitchen"
		}
	];

	return (
		<section id="showcase" className="section bg-gray-50">
			<div className="container mx-auto">
				<div className="text-center mb-16">
					<h2 className="h2 mb-4">Pegasus Wood Work Products</h2>
					<p className="text-lg text-gray-600 max-w-3xl mx-auto">
						Discover our signature collection of handcrafted furniture pieces. Each item is designed 
						with precision, crafted with care, and finished with excellence to transform your living spaces.
					</p>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
					{showcaseItems.map((item, index) => (
						<div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
							<div className="relative h-64 overflow-hidden">
								<img 
									src={item.image} 
									alt={item.title}
									className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
								/>
								<div className="absolute top-4 left-4">
									<span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
										{item.category}
									</span>
								</div>
							</div>
							<div className="p-6">
								<h3 className="text-xl font-semibold text-gray-800 mb-3">
									{item.title}
								</h3>
								<p className="text-gray-600 mb-4">
									{item.description}
								</p>
								<button className="w-full bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors duration-200">
									View Details
								</button>
							</div>
						</div>
					))}
				</div>

				<div className="text-center mt-12">
					<div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
						<h3 className="h3 mb-4">Why Choose Pegasus Wood Work Products?</h3>
						<div className="grid md:grid-cols-3 gap-6">
							<div className="text-center">
								<div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
									<span className="text-2xl">🏆</span>
								</div>
								<h4 className="font-semibold text-gray-800 mb-2">Premium Quality</h4>
								<p className="text-gray-600 text-sm">Only the finest materials and craftsmanship</p>
							</div>
							<div className="text-center">
								<div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
									<span className="text-2xl">🎨</span>
								</div>
								<h4 className="font-semibold text-gray-800 mb-2">Custom Design</h4>
								<p className="text-gray-600 text-sm">Personalized solutions for your unique space</p>
							</div>
							<div className="text-center">
								<div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
									<span className="text-2xl">🌟</span>
								</div>
								<h4 className="font-semibold text-gray-800 mb-2">Ethiopian Craftsmanship</h4>
								<p className="text-gray-600 text-sm">Local expertise with international standards</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default PegasusShowcase; 