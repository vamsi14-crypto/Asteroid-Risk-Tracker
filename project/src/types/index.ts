export interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  createdAt: string;
  lastLogin: string | null;
  preferences: {
    notifications: boolean;
    alertThreshold: 'low' | 'medium' | 'high';
  };
}

export interface AsteroidData {
  id: string;
  name: string;
  nasaJplUrl: string;
  absoluteMagnitudeH: number;
  estimatedDiameter: {
    kilometers: {
      estimatedDiameterMin: number;
      estimatedDiameterMax: number;
    };
  };
  isPotentiallyHazardous: boolean;
  closeApproachData: Array<{
    closeApproachDate: string;
    relativeVelocity: {
      kilometersPerSecond: string;
    };
    missDistance: {
      kilometers: string;
    };
  }>;
}

export interface AsteroidAlert {
  id: string;
  userId: string;
  asteroidId: string;
  alertType: 'high_risk' | 'medium_risk' | 'low_risk';
  isRead: boolean;
  createdAt: string;
}

export interface AsteroidPrediction {
  asteroidId: string;
  impactProbability: number;
  hazardScore: number;
  trajectory: string;
  aiInsight: string;
}
