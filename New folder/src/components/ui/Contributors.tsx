import React from 'react';

export interface Contributor {
  name: string;
  role: string;
  image: string;
}

const contributors: Contributor[] = [
  { name: 'Bryan Bulus', role: 'CEO & Founder', image: 'https://images.pexels.com/photos/7446948/pexels-photo-7446948.jpeg?auto=compress&cs=tinysrgb&h=400&w=400' },
  { name: 'Jedidiah Bulus', role: 'Co-Founder', image: 'https://images.pexels.com/photos/9363120/pexels-photo-9363120.jpeg?auto=compress&cs=tinysrgb&h=400&w=400' },
  { name: 'Amara Okafor', role: 'Head of Design', image: 'https://images.pexels.com/photos/5905901/pexels-photo-5905901.jpeg?auto=compress&cs=tinysrgb&h=400&w=400' },
  { name: 'David Mensah', role: 'Lead Engineer', image: 'https://images.pexels.com/photos/12311572/pexels-photo-12311572.jpeg?auto=compress&cs=tinysrgb&h=400&w=400' },
  { name: 'Grace Adeyemi', role: 'Product Manager', image: 'https://images.pexels.com/photos/36819473/pexels-photo-36819473.jpeg?auto=compress&cs=tinysrgb&h=400&w=400' },
  { name: 'Kwame Boateng', role: 'Voice AI Specialist', image: 'https://images.pexels.com/photos/10278390/pexels-photo-10278390.jpeg?auto=compress&cs=tinysrgb&h=400&w=400' },
  { name: 'Zainab Ibrahim', role: 'Customer Success', image: 'https://images.pexels.com/photos/38581713/pexels-photo-38581713.jpeg?auto=compress&cs=tinysrgb&h=400&w=400' },
  { name: 'Tunde Bakare', role: 'Backend Engineer', image: 'https://images.pexels.com/photos/6077664/pexels-photo-6077664.jpeg?auto=compress&cs=tinysrgb&h=400&w=400' },
];

const Contributors = React.memo(() => {
  const duplicated = [...contributors, ...contributors];

  return (
    <section id="contributors" className="relative py-24 overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full border border-gray-700 bg-gray-800/50 text-xs text-gray-400 mb-6">
            THE PEOPLE BEHIND THE CALL
          </span>
          <h2
            className="text-4xl md:text-5xl font-medium mb-4"
            style={{
              background: 'linear-gradient(to bottom, #ffffff, #ffffff, rgba(255, 255, 255, 0.6))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.05em',
            }}
          >
            Built by a team that cares
          </h2>
          <p className="text-sm md:text-base max-w-xl mx-auto" style={{ color: '#9ca3af' }}>
            Talented contributors from across the globe, united by one mission.
          </p>
        </div>
      </div>

      <div className="contributor-scroll-wrapper">
        <div className="contributor-scroll">
          {duplicated.map((contributor, index) => (
            <div key={index} className="contributor-card">
              <img src={contributor.image} alt={contributor.name} loading="lazy" />
              <div className="contributor-info">
                <strong>{contributor.name}</strong>
                <span>{contributor.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

Contributors.displayName = 'Contributors';

export default Contributors;
