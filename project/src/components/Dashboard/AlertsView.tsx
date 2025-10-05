import { useEffect, useState } from 'react';
import { Bell, BellOff, AlertTriangle, CheckCircle } from 'lucide-react';
import { AsteroidData } from '../../types';
import { fetchNearEarthAsteroids } from '../../services/nasa';
import { generateAIPrediction, getRiskLevel, getRiskColor } from '../../services/ai-predictions';

export default function AlertsView() {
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

  const alerts = asteroids.map(asteroid => {
    const prediction = generateAIPrediction(asteroid);
    const riskLevel = getRiskLevel(prediction.hazardScore);
    return {
      asteroid,
      prediction,
      riskLevel,
      timestamp: new Date(asteroid.closeApproachData[0].closeApproachDate).getTime()
    };
  }).sort((a, b) => b.prediction.hazardScore - a.prediction.hazardScore);

  const highPriorityAlerts = alerts.filter(a => a.riskLevel === 'high');
  const mediumPriorityAlerts = alerts.filter(a => a.riskLevel === 'medium');
  const lowPriorityAlerts = alerts.filter(a => a.riskLevel === 'low');

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Alerts & Notifications</h1>
          <p className="text-gray-400">Monitor asteroid threats and warnings</p>
        </div>
        <button className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Configure Alerts
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-red-400" />
            <h3 className="font-bold text-white">High Priority</h3>
          </div>
          <p className="text-3xl font-bold text-red-400">{highPriorityAlerts.length}</p>
          <p className="text-sm text-gray-400 mt-1">Requires immediate attention</p>
        </div>

        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <Bell className="w-6 h-6 text-yellow-400" />
            <h3 className="font-bold text-white">Medium Priority</h3>
          </div>
          <p className="text-3xl font-bold text-yellow-400">{mediumPriorityAlerts.length}</p>
          <p className="text-sm text-gray-400 mt-1">Monitor closely</p>
        </div>

        <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="w-6 h-6 text-green-400" />
            <h3 className="font-bold text-white">Low Priority</h3>
          </div>
          <p className="text-3xl font-bold text-green-400">{lowPriorityAlerts.length}</p>
          <p className="text-sm text-gray-400 mt-1">Normal tracking</p>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="inline-block w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
          <p className="text-gray-400 mt-4">Loading alerts...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {highPriorityAlerts.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                High Priority Alerts
              </h2>
              <div className="space-y-3">
                {highPriorityAlerts.map(({ asteroid, prediction }) => (
                  <AlertCard key={asteroid.id} asteroid={asteroid} prediction={prediction} />
                ))}
              </div>
            </div>
          )}

          {mediumPriorityAlerts.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Medium Priority Alerts
              </h2>
              <div className="space-y-3">
                {mediumPriorityAlerts.map(({ asteroid, prediction }) => (
                  <AlertCard key={asteroid.id} asteroid={asteroid} prediction={prediction} />
                ))}
              </div>
            </div>
          )}

          {lowPriorityAlerts.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Low Priority Alerts
              </h2>
              <div className="space-y-3">
                {lowPriorityAlerts.map(({ asteroid, prediction }) => (
                  <AlertCard key={asteroid.id} asteroid={asteroid} prediction={prediction} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function AlertCard({ asteroid, prediction }: { asteroid: AsteroidData; prediction: any }) {
  const riskLevel = getRiskLevel(prediction.hazardScore);
  const riskColor = getRiskColor(riskLevel);
  const approach = asteroid.closeApproachData[0];

  return (
    <div
      className="bg-[#1A1A3A] border rounded-xl p-5 hover:border-cyan-500/40 transition-all"
      style={{ borderColor: `${riskColor}30` }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-bold text-white text-lg mb-1">{asteroid.name}</h3>
          <p className="text-sm text-gray-400">
            Expected approach: {new Date(approach.closeApproachDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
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

      <div className="bg-[#0D0D2B] border border-cyan-500/10 rounded-lg p-4 mb-3">
        <p className="text-sm text-gray-300 leading-relaxed">{prediction.aiInsight}</p>
      </div>

      <div className="grid grid-cols-4 gap-3 text-sm">
        <div>
          <p className="text-gray-500 text-xs mb-1">Hazard Score</p>
          <p className="text-white font-bold">{prediction.hazardScore}</p>
        </div>
        <div>
          <p className="text-gray-500 text-xs mb-1">Diameter</p>
          <p className="text-white font-bold">
            {asteroid.estimatedDiameter.kilometers.estimatedDiameterMax.toFixed(2)} km
          </p>
        </div>
        <div>
          <p className="text-gray-500 text-xs mb-1">Velocity</p>
          <p className="text-white font-bold">
            {parseFloat(approach.relativeVelocity.kilometersPerSecond).toFixed(1)} km/s
          </p>
        </div>
        <div>
          <p className="text-gray-500 text-xs mb-1">Distance</p>
          <p className="text-white font-bold">
            {(parseFloat(approach.missDistance.kilometers) / 1000000).toFixed(2)} M km
          </p>
        </div>
      </div>
    </div>
  );
}
