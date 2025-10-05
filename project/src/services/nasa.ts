import { AsteroidData } from '../types';

const NASA_API_KEY = 'DEMO_KEY';
const NEO_API_BASE = 'https://api.nasa.gov/neo/rest/v1';
const APOD_API_BASE = 'https://api.nasa.gov/planetary/apod';

export async function fetchNearEarthAsteroids(startDate?: string, endDate?: string) {
  try {
    const today = new Date();
    const start = startDate || today.toISOString().split('T')[0];
    const end = endDate || new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    const response = await fetch(
      `${NEO_API_BASE}/feed?start_date=${start}&end_date=${end}&api_key=${NASA_API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch asteroid data');
    }

    const data = await response.json();
    const asteroids: AsteroidData[] = [];

    Object.values(data.near_earth_objects).forEach((dayAsteroids: any) => {
      dayAsteroids.forEach((asteroid: any) => {
        asteroids.push({
          id: asteroid.id,
          name: asteroid.name,
          nasaJplUrl: asteroid.nasa_jpl_url,
          absoluteMagnitudeH: asteroid.absolute_magnitude_h,
          estimatedDiameter: asteroid.estimated_diameter,
          isPotentiallyHazardous: asteroid.is_potentially_hazardous_asteroid,
          closeApproachData: asteroid.close_approach_data
        });
      });
    });

    return asteroids;
  } catch (error) {
    console.error('Error fetching asteroids:', error);
    return getMockAsteroids();
  }
}

export async function fetchAsteroidById(asteroidId: string) {
  try {
    const response = await fetch(
      `${NEO_API_BASE}/neo/${asteroidId}?api_key=${NASA_API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch asteroid details');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching asteroid details:', error);
    return null;
  }
}

export async function fetchAPOD() {
  try {
    const response = await fetch(`${APOD_API_BASE}?api_key=${NASA_API_KEY}`);

    if (!response.ok) {
      throw new Error('Failed to fetch APOD');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching APOD:', error);
    return getMockAPOD();
  }
}

function getMockAsteroids(): AsteroidData[] {
  return [
    {
      id: '2021277',
      name: '(2021 PH27)',
      nasaJplUrl: 'https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html#/?sstr=2021277',
      absoluteMagnitudeH: 22.5,
      estimatedDiameter: {
        kilometers: {
          estimatedDiameterMin: 0.15,
          estimatedDiameterMax: 0.34
        }
      },
      isPotentiallyHazardous: true,
      closeApproachData: [
        {
          closeApproachDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          relativeVelocity: {
            kilometersPerSecond: '28.5'
          },
          missDistance: {
            kilometers: '7500000'
          }
        }
      ]
    },
    {
      id: '3122850',
      name: '(2023 DW)',
      nasaJplUrl: 'https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html#/?sstr=3122850',
      absoluteMagnitudeH: 24.2,
      estimatedDiameter: {
        kilometers: {
          estimatedDiameterMin: 0.05,
          estimatedDiameterMax: 0.12
        }
      },
      isPotentiallyHazardous: false,
      closeApproachData: [
        {
          closeApproachDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          relativeVelocity: {
            kilometersPerSecond: '15.2'
          },
          missDistance: {
            kilometers: '12000000'
          }
        }
      ]
    },
    {
      id: '2455118',
      name: 'Apophis',
      nasaJplUrl: 'https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html#/?sstr=2455118',
      absoluteMagnitudeH: 19.7,
      estimatedDiameter: {
        kilometers: {
          estimatedDiameterMin: 0.31,
          estimatedDiameterMax: 0.37
        }
      },
      isPotentiallyHazardous: true,
      closeApproachData: [
        {
          closeApproachDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          relativeVelocity: {
            kilometersPerSecond: '30.7'
          },
          missDistance: {
            kilometers: '31000000'
          }
        }
      ]
    }
  ];
}

function getMockAPOD() {
  return {
    title: 'The Cosmic Web',
    explanation: 'This stunning image captures the vast cosmic web that connects galaxies across the universe.',
    url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564',
    date: new Date().toISOString().split('T')[0]
  };
}
