import { useEffect, useState } from 'react';
import { Search, Filter, Star } from 'lucide-react';
import { AsteroidData } from '../../types';
import { fetchNearEarthAsteroids } from '../../services/nasa';
import { generateAIPrediction, getRiskLevel, getRiskColor } from '../../services/ai-predictions';

export default function AsteroidsView() {
  const [asteroids, setAsteroids] = useState<AsteroidData[]>([]);
  const [filteredAsteroids, setFilteredAsteroids] = useState<AsteroidData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRisk, setFilterRisk] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [selectedAsteroid, setSelectedAsteroid] = useState<AsteroidData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAsteroids();
  }, []);

  useEffect(() => {
    filterAsteroids();
  }, [asteroids, searchTerm, filterRisk]);

  const loadAsteroids = async () => {
    setIsLoading(true);
    const data = await fetchNearEarthAsteroids();
    setAsteroids(data);
    setIsLoading(false);
  };

  const filterAsteroids = () => {
    let filtered = asteroids;

    if (searchTerm) {
      filtered = filtered.filter(a =>
        a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.id.includes(searchTerm)
      );
    }

    if (filterRisk !== 'all') {
      filtered = filtered.filter(a => {
        const prediction = generateAIPrediction(a);
        return getRiskLevel(prediction.hazardScore) === filterRisk;
      });
    }

    setFilteredAsteroids(filtered);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Asteroid Catalog</h1>
        <p className="text-gray-400">Browse and analyze near-Earth objects</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name or ID..."
            className="w-full pl-10 pr-4 py-3 bg-[#1A1A3A] border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
          />
        </div>

        <div className="flex gap-2">
          {(['all', 'low', 'medium', 'high'] as const).map((risk) => (
            <button
              key={risk}
              onClick={() => setFilterRisk(risk)}
              className={`px-4 py-3 rounded-lg font-medium capitalize transition-all ${
                filterRisk === risk
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                  : 'bg-[#1A1A3A] text-gray-400 hover:bg-[#252545]'
              }`}
            >
              {risk}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="inline-block w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
          <p className="text-gray-400 mt-4">Loading asteroid data...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            {filteredAsteroids.length === 0 ? (
              <div className="bg-[#1A1A3A] border border-cyan-500/20 rounded-xl p-12 text-center">
                <p className="text-gray-400">No asteroids found matching your criteria</p>
              </div>
            ) : (
              filteredAsteroids.map((asteroid) => {
                const prediction = generateAIPrediction(asteroid);
                const riskLevel = getRiskLevel(prediction.hazardScore);
                const riskColor = getRiskColor(riskLevel);
                const approach = asteroid.closeApproachData[0];

                return (
                  <div
                    key={asteroid.id}
                    onClick={() => setSelectedAsteroid(asteroid)}
                    className={`bg-[#1A1A3A] border rounded-xl p-5 cursor-pointer transition-all ${
                      selectedAsteroid?.id === asteroid.id
                        ? 'border-cyan-500 shadow-lg shadow-cyan-500/20'
                        : 'border-cyan-500/20 hover:border-cyan-500/40'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-white text-lg mb-1">{asteroid.name}</h3>
                        <p className="text-sm text-gray-400">ID: {asteroid.id}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className="px-3 py-1 rounded-full text-xs font-semibold capitalize"
                          style={{
                            backgroundColor: `${riskColor}20`,
                            color: riskColor
                          }}
                        >
                          {riskLevel}
                        </div>
                        {asteroid.isPotentiallyHazardous && (
                          <div className="p-1 bg-red-500/20 rounded">
                            <Star className="w-4 h-4 text-red-400 fill-current" />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-gray-500 text-xs mb-1">Hazard Score</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{
                                width: `${prediction.hazardScore}%`,
                                backgroundColor: riskColor
                              }}
                            />
                          </div>
                          <span className="text-gray-300 font-semibold">{prediction.hazardScore}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs mb-1">Diameter</p>
                        <p className="text-gray-300 font-semibold">
                          {asteroid.estimatedDiameter.kilometers.estimatedDiameterMax.toFixed(2)} km
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs mb-1">Approach Date</p>
                        <p className="text-gray-300 font-semibold">
                          {new Date(approach.closeApproachDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs mb-1">Velocity</p>
                        <p className="text-gray-300 font-semibold">
                          {parseFloat(approach.relativeVelocity.kilometersPerSecond).toFixed(1)} km/s
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="lg:sticky lg:top-6 lg:self-start">
            {selectedAsteroid ? (
              <div className="bg-[#1A1A3A] border border-cyan-500/20 rounded-xl p-6 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">{selectedAsteroid.name}</h2>
                  <p className="text-gray-400">Detailed Analysis</p>
                </div>

                {(() => {
                  const prediction = generateAIPrediction(selectedAsteroid);
                  const riskLevel = getRiskLevel(prediction.hazardScore);
                  const riskColor = getRiskColor(riskLevel);
                  const approach = selectedAsteroid.closeApproachData[0];

                  return (
                    <>
                      <div className="space-y-4">
                        <div>
                          <p className="text-gray-500 text-sm mb-2">AI Risk Assessment</p>
                          <div
                            className="p-4 rounded-lg border"
                            style={{
                              backgroundColor: `${riskColor}10`,
                              borderColor: `${riskColor}30`
                            }}
                          >
                            <p className="text-sm leading-relaxed" style={{ color: riskColor }}>
                              {prediction.aiInsight}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-[#0D0D2B] p-4 rounded-lg">
                            <p className="text-gray-500 text-xs mb-1">Impact Probability</p>
                            <p className="text-white font-bold text-lg">
                              {(prediction.impactProbability * 100).toFixed(6)}%
                            </p>
                          </div>
                          <div className="bg-[#0D0D2B] p-4 rounded-lg">
                            <p className="text-gray-500 text-xs mb-1">Hazard Score</p>
                            <p className="text-white font-bold text-lg">{prediction.hazardScore}/100</p>
                          </div>
                        </div>

                        <div>
                          <p className="text-gray-500 text-sm mb-2">Trajectory Analysis</p>
                          <p className="text-gray-300 text-sm">{prediction.trajectory}</p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Miss Distance</span>
                            <span className="text-gray-300">
                              {(parseFloat(approach.missDistance.kilometers) / 1000000).toFixed(2)} million km
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Absolute Magnitude</span>
                            <span className="text-gray-300">{selectedAsteroid.absoluteMagnitudeH}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Potentially Hazardous</span>
                            <span className={selectedAsteroid.isPotentiallyHazardous ? 'text-red-400' : 'text-green-400'}>
                              {selectedAsteroid.isPotentiallyHazardous ? 'Yes' : 'No'}
                            </span>
                          </div>
                        </div>

                        <a
                          href={selectedAsteroid.nasaJplUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full text-center px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all"
                        >
                          View NASA JPL Data
                        </a>
                      </div>
                    </>
                  );
                })()}
              </div>
            ) : (
              <div className="bg-[#1A1A3A] border border-cyan-500/20 rounded-xl p-12 text-center">
                <p className="text-gray-400">Select an asteroid to view detailed analysis</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
