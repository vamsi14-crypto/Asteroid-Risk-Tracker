import { useEffect, useState } from 'react';
import { AlertTriangle, Target, TrendingUp, Activity } from 'lucide-react';
import { AsteroidData } from '../../types';
import { fetchNearEarthAsteroids } from '../../services/nasa';
import { generateAIPrediction, getRiskLevel, getRiskColor } from '../../services/ai-predictions';

export default function DashboardHome() {
  const [asteroids, setAsteroids] = useState<AsteroidData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAsteroids();
  }, []);

  const loadAsteroids = async () => {
    setIsLoading(true);
    const data = await fetchNearEarthAsteroids();
    setAsteroids(data);
    setIsLoading(false);
  };

  const hazardousCount = asteroids.filter(a => a.isPotentiallyHazardous).length;
  const totalCount = asteroids.length;
  const predictions = asteroids.map(a => generateAIPrediction(a));
  const highRiskCount = predictions.filter(p => getRiskLevel(p.hazardScore) === 'high').length;
  const avgHazardScore = predictions.reduce((acc, p) => acc + p.hazardScore, 0) / predictions.length || 0;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Real-time asteroid tracking and risk assessment</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#1A1A3A] border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/40 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-cyan-500/10 rounded-lg">
              <Target className="w-6 h-6 text-cyan-400" />
            </div>
            <span className="text-2xl font-bold text-white">{totalCount}</span>
          </div>
          <h3 className="text-gray-400 text-sm font-medium">Tracked Objects</h3>
          <p className="text-xs text-gray-500 mt-1">Near-Earth asteroids in range</p>
        </div>

        <div className="bg-[#1A1A3A] border border-red-500/20 rounded-xl p-6 hover:border-red-500/40 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-500/10 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <span className="text-2xl font-bold text-white">{hazardousCount}</span>
          </div>
          <h3 className="text-gray-400 text-sm font-medium">Hazardous Objects</h3>
          <p className="text-xs text-gray-500 mt-1">Potentially dangerous asteroids</p>
        </div>

        <div className="bg-[#1A1A3A] border border-yellow-500/20 rounded-xl p-6 hover:border-yellow-500/40 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-yellow-500/10 rounded-lg">
              <TrendingUp className="w-6 h-6 text-yellow-400" />
            </div>
            <span className="text-2xl font-bold text-white">{highRiskCount}</span>
          </div>
          <h3 className="text-gray-400 text-sm font-medium">High Risk Objects</h3>
          <p className="text-xs text-gray-500 mt-1">Requiring close monitoring</p>
        </div>

        <div className="bg-[#1A1A3A] border border-blue-500/20 rounded-xl p-6 hover:border-blue-500/40 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <Activity className="w-6 h-6 text-blue-400" />
            </div>
            <span className="text-2xl font-bold text-white">{avgHazardScore.toFixed(0)}</span>
          </div>
          <h3 className="text-gray-400 text-sm font-medium">Avg Hazard Score</h3>
          <p className="text-xs text-gray-500 mt-1">System-wide risk assessment</p>
        </div>
      </div>

      <div className="bg-[#1A1A3A] border border-cyan-500/20 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-4">Recent Detections</h2>
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
            <p className="text-gray-400 mt-4">Loading asteroid data...</p>
          </div>
        ) : (
          <div className="space-y-3">
            {asteroids.slice(0, 5).map((asteroid) => {
              const prediction = generateAIPrediction(asteroid);
              const riskLevel = getRiskLevel(prediction.hazardScore);
              const riskColor = getRiskColor(riskLevel);
              const approach = asteroid.closeApproachData[0];

              return (
                <div
                  key={asteroid.id}
                  className="bg-[#0D0D2B] border border-cyan-500/10 rounded-lg p-4 hover:border-cyan-500/30 transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-white mb-1">{asteroid.name}</h3>
                      <p className="text-sm text-gray-400">
                        Approach Date: {new Date(approach.closeApproachDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div
                      className="px-3 py-1 rounded-full text-xs font-semibold capitalize"
                      style={{
                        backgroundColor: `${riskColor}20`,
                        color: riskColor
                      }}
                    >
                      {riskLevel} Risk
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500 text-xs">Diameter</p>
                      <p className="text-gray-300">
                        {asteroid.estimatedDiameter.kilometers.estimatedDiameterMax.toFixed(2)} km
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs">Velocity</p>
                      <p className="text-gray-300">
                        {parseFloat(approach.relativeVelocity.kilometersPerSecond).toFixed(1)} km/s
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs">Miss Distance</p>
                      <p className="text-gray-300">
                        {(parseFloat(approach.missDistance.kilometers) / 1000000).toFixed(2)} M km
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
