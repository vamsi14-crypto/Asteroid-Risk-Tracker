import { AsteroidData, AsteroidPrediction } from '../types';

export function generateAIPrediction(asteroid: AsteroidData): AsteroidPrediction {
  const approach = asteroid.closeApproachData[0];
  const diameter = asteroid.estimatedDiameter.kilometers.estimatedDiameterMax;
  const velocity = parseFloat(approach.relativeVelocity.kilometersPerSecond);
  const distance = parseFloat(approach.missDistance.kilometers);

  const hazardScore = calculateHazardScore(diameter, velocity, distance, asteroid.isPotentiallyHazardous);
  const impactProbability = calculateImpactProbability(distance, diameter, velocity);
  const trajectory = determineTrajectory(distance, velocity);
  const aiInsight = generateInsight(asteroid, hazardScore, impactProbability);

  return {
    asteroidId: asteroid.id,
    impactProbability,
    hazardScore,
    trajectory,
    aiInsight
  };
}

function calculateHazardScore(diameter: number, velocity: number, distance: number, isPotentiallyHazardous: boolean): number {
  let score = 0;

  if (diameter > 1) score += 40;
  else if (diameter > 0.5) score += 30;
  else if (diameter > 0.1) score += 20;
  else score += 10;

  if (velocity > 25) score += 25;
  else if (velocity > 15) score += 15;
  else score += 5;

  if (distance < 7500000) score += 25;
  else if (distance < 15000000) score += 15;
  else score += 5;

  if (isPotentiallyHazardous) score += 10;

  return Math.min(score, 100);
}

function calculateImpactProbability(distance: number, diameter: number, velocity: number): number {
  const earthRadius = 6371;
  const gravitationalFactor = Math.pow(earthRadius / distance, 2);
  const sizeFactor = Math.min(diameter / 10, 1);
  const velocityFactor = Math.min(velocity / 50, 1);

  const baseProbability = gravitationalFactor * sizeFactor * velocityFactor * 0.001;

  return Math.min(baseProbability, 0.1);
}

function determineTrajectory(distance: number, velocity: number): string {
  if (distance < 7500000) {
    return velocity > 25 ? 'Close approach with high velocity' : 'Close approach with moderate velocity';
  } else if (distance < 15000000) {
    return 'Safe passage at medium distance';
  } else {
    return 'Distant pass with no immediate concern';
  }
}

function generateInsight(asteroid: AsteroidData, hazardScore: number, impactProbability: number): string {
  const approach = asteroid.closeApproachData[0];
  const diameter = asteroid.estimatedDiameter.kilometers.estimatedDiameterMax;
  const distance = parseFloat(approach.missDistance.kilometers);
  const distanceInLunarDistances = (distance / 384400).toFixed(2);

  let insight = `${asteroid.name} is a `;

  if (asteroid.isPotentiallyHazardous) {
    insight += 'potentially hazardous asteroid ';
  } else {
    insight += 'near-Earth asteroid ';
  }

  insight += `approximately ${diameter.toFixed(2)} km in diameter. `;

  insight += `It will pass Earth at a distance of ${distanceInLunarDistances} lunar distances `;
  insight += `(${(distance / 1000000).toFixed(2)} million km) `;
  insight += `on ${new Date(approach.closeApproachDate).toLocaleDateString()}. `;

  if (hazardScore > 70) {
    insight += 'This object warrants continuous monitoring due to its high hazard score. ';
  } else if (hazardScore > 40) {
    insight += 'This object is being tracked as a precautionary measure. ';
  } else {
    insight += 'This object poses minimal risk to Earth. ';
  }

  insight += `Current impact probability assessment: ${(impactProbability * 100).toFixed(6)}%. `;

  if (impactProbability < 0.0001) {
    insight += 'The trajectory indicates a safe passage with no credible impact risk.';
  } else {
    insight += 'While the probability remains extremely low, continued observation is recommended.';
  }

  return insight;
}

export function getRiskLevel(hazardScore: number): 'low' | 'medium' | 'high' {
  if (hazardScore >= 70) return 'high';
  if (hazardScore >= 40) return 'medium';
  return 'low';
}

export function getRiskColor(level: 'low' | 'medium' | 'high'): string {
  const colors = {
    low: '#10B981',
    medium: '#F59E0B',
    high: '#EF4444'
  };
  return colors[level];
}
