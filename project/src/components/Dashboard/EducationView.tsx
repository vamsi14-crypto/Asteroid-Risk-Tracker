import { useEffect, useState } from 'react';
import { BookOpen, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { fetchAPOD } from '../../services/nasa';

export default function EducationView() {
  const [apod, setApod] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAPOD();
  }, []);

  const loadAPOD = async () => {
    setIsLoading(true);
    const data = await fetchAPOD();
    setApod(data);
    setIsLoading(false);
  };

  const educationalContent = [
    {
      title: 'What are Near-Earth Objects?',
      content: 'Near-Earth Objects (NEOs) are asteroids and comets with orbits that bring them close to Earth\'s orbit. Scientists track these objects to assess any potential impact hazard and to study the early solar system.'
    },
    {
      title: 'How are Asteroids Tracked?',
      content: 'NASA uses ground-based and space-based telescopes to continuously monitor asteroids. The data includes their size, orbit, composition, and velocity, allowing scientists to predict their future paths with high accuracy.'
    },
    {
      title: 'Understanding Hazard Assessment',
      content: 'Asteroids are classified as potentially hazardous if they are larger than 140 meters and pass within 7.5 million kilometers of Earth. Our AI system analyzes multiple factors including size, velocity, and trajectory to calculate risk scores.'
    },
    {
      title: 'The Torino Scale',
      content: 'The Torino Scale is a method for categorizing the impact hazard of NEOs. It ranges from 0 (no hazard) to 10 (certain collision with global consequences). Most detected asteroids rate 0 or 1 on this scale.'
    },
    {
      title: 'Planetary Defense',
      content: 'NASA and international partners are developing technologies to deflect potentially dangerous asteroids. The DART mission successfully demonstrated asteroid deflection capability in 2022.'
    },
    {
      title: 'How to Interpret Impact Probability',
      content: 'Impact probabilities are expressed as very small percentages. Even a 1% chance is considered significant in planetary defense. Our system provides AI-generated insights to help understand these risks in context.'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Space Education</h1>
        <p className="text-gray-400">Learn about asteroids and planetary defense</p>
      </div>

      {isLoading ? (
        <div className="bg-[#1A1A3A] border border-cyan-500/20 rounded-xl p-12 text-center">
          <div className="inline-block w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
          <p className="text-gray-400 mt-4">Loading content...</p>
        </div>
      ) : apod ? (
        <div className="bg-[#1A1A3A] border border-cyan-500/20 rounded-xl overflow-hidden">
          <div className="aspect-video bg-black relative">
            {apod.media_type === 'image' ? (
              <img
                src={apod.url}
                alt={apod.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cyan-900/20 to-blue-900/20">
                <ImageIcon className="w-24 h-24 text-cyan-400/30" />
              </div>
            )}
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">{apod.title}</h2>
                <p className="text-sm text-gray-400">NASA Astronomy Picture of the Day - {apod.date}</p>
              </div>
              {apod.hdurl && (
                <a
                  href={apod.hdurl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all flex items-center gap-2"
                >
                  HD
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
            <p className="text-gray-300 leading-relaxed">{apod.explanation}</p>
            {apod.copyright && (
              <p className="text-sm text-gray-500">Copyright: {apod.copyright}</p>
            )}
          </div>
        </div>
      ) : null}

      <div>
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-cyan-400" />
          Educational Resources
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {educationalContent.map((item, index) => (
            <div
              key={index}
              className="bg-[#1A1A3A] border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/40 transition-all"
            >
              <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.content}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-2">Stay Informed</h2>
        <p className="text-gray-400 mb-4">
          Follow NASA's latest asteroid discoveries and planetary defense updates through official channels.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://www.nasa.gov/planetarydefense/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-all flex items-center gap-2"
          >
            NASA Planetary Defense
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://cneos.jpl.nasa.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all flex items-center gap-2"
          >
            CNEOS Database
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
