import React from 'react';

const stats = [
  { value: '100,000+', label: 'Happy Clients' },
  { value: '200+', label: 'Number of Vehicles' },
  { value: '3+', label: 'Car Centers' },
  { value: '4,015,000+', label: 'Total Kilometers' },
];

const Statistics: React.FC = () => {
  return (
    <section className="bg-stone-800 py-20 border-b border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center justify-center group">
              <p className="text-4xl md:text-5xl font-serif text-amber-500 mb-4">{stat.value}</p>
              <div className="h-0.5 w-12 bg-stone-700 mb-4 group-hover:bg-amber-500 transition-colors duration-300"></div>
              <p className="text-stone-400 text-xs font-bold uppercase tracking-widest group-hover:text-stone-200 transition-colors duration-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;