import React from "react";

const services = [
  { 
    id: 1, 
    title: "Web Development", 
    icon: "🌐"
  },
  { 
    id: 2, 
    title: "Mobile Development", 
    icon: "📱"
  },
  { 
    id: 3, 
    title: "Software Development", 
    icon: "💻"
  },
  { 
    id: 4, 
    title: "Satisfied Clients", 
    icon: "😊"
  },
  { 
    id: 5, 
    title: "SEO Optimization", 
    icon: "⚡"
  },
  { 
    id: 6, 
    title: "24/7 Support", 
    icon: "🛠️"
  },
];

const Service = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">
          Services We Provide
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map(({ id, title, icon }) => (
            <div
              key={id}
              className="p-6 text-center rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{icon}</div>
              <h2 className="text-lg font-semibold">{title}</h2>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;