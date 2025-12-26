import React from 'react';

const teamMembers = [
  {
    name: 'Hari Krishna Shrestha',
    role: 'FOUNDER & CEO',
    image: 'https://res.cloudinary.com/dolg49ujj/image/upload/v1766412299/Hari_Krishna_Shrestha_azfuj3.jpg',
    bio: 'A visionary leader dedicated to setting the benchmark for premium vehicle rental and tour services in Nepal.'
  },
  {
    name: 'Shova Shrestha',
    role: 'CO-FOUNDER & CFO',
    image: 'https://res.cloudinary.com/dolg49ujj/image/upload/v1766406953/FB_IMG_1766404890336_x1v4y4.jpg',
    bio: 'Leading our financial strategy and operational oversight with a commitment to sustainable growth and excellence.'
  },
  {
    name: 'Sohan Shrestha',
    role: 'Head of Operations',
    image: 'https://res.cloudinary.com/dolg49ujj/image/upload/v1766407354/0L3A0114_a3bfu9.jpg',
    bio: 'Overseeing daily operations and ensuring seamless coordination across our entire fleet and service network.'
  }
];

const Team: React.FC = () => {
  return (
    <section className="py-24 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-2 block">Our Leadership</span>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Meet the Experts</h2>
          <div className="w-24 h-0.5 bg-stone-300 mx-auto"></div>
          <p className="mt-6 text-stone-500 max-w-2xl mx-auto font-light">
            Behind every seamless journey is a dedicated team of professionals committed to perfection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {teamMembers.map((member, index) => (
            <div key={index} className="group cursor-pointer text-center">
              <div className="relative overflow-hidden mb-6 aspect-[3/4]">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/20 transition-colors duration-500"></div>
                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-stone-900/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                   <p className="text-white text-sm font-light leading-relaxed">{member.bio}</p>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-serif text-stone-900 mb-1 group-hover:text-amber-700 transition-colors">{member.name}</h3>
                <p className="text-xs font-bold uppercase tracking-widest text-stone-500">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;