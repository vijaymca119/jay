import React from 'react';

const destinations = [
  {
    name: 'Burj Khalifa',
    image: 'https://images.unsplash.com/photo-1597659840241-37e2b9c2f464?auto=format&fit=crop&q=80&w=800',
    description: 'The tallest building in the world.'
  },
  {
    name: 'Palm Jumeirah',
    image: 'https://images.unsplash.com/photo-1601058497548-f247dfe349d6?auto=format&fit=crop&q=80&w=800',
    description: 'An iconic artificial archipelago.'
  },
  {
    name: 'Desert Safari',
    image: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&q=80&w=800',
    description: 'Experience the thrilling dunes.'
  }
];

const Destinations: React.FC = () => {
  return (
    <section id="destinations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Popular <span className="text-orange-500">Destinations</span></h2>
          <p className="text-xl text-gray-600">Discover the most iconic places in Dubai.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            <div key={dest.name} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <img src={dest.image} alt={dest.name} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{dest.name}</h3>
                <p className="text-gray-600">{dest.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;