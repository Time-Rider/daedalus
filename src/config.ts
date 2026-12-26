export interface GeneratorConfig {
  arena: {
    width: number;
    height: number;
    obstacleMinCount: number;
    obstacleMaxCount: number;
    obstacleMinRadius: number;
    obstacleMaxRadius: number;
    obstacleMinVertices: number;
    obstacleMaxVertices: number;
    placementAttempts: number;
    clearance: number;
  };
  tank: { radius: number };
  bots: { count: number };
  targetCoverage?: number;
}

export const defaultConfig: GeneratorConfig = {
  arena: {
    width: 1200,
    height: 720,
    obstacleMinCount: 10,
    obstacleMaxCount: 20,
    obstacleMinRadius: 30,
    obstacleMaxRadius: 85,
    obstacleMinVertices: 3,
    obstacleMaxVertices: 12,
    placementAttempts: 1000,
    clearance: 16
  },
  tank: { radius: 20 },
  bots: { count: 3 }
};
