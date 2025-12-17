export type Team = 'شهروند' | 'مافیا';

export interface Role {
  name: string;
  team: Team;
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  playerCounts: number[];
  roles: {
    [key: number]: Role[];
  };
}

export type ScenarioId = 'detective' | 'representative' | 'capo' | 'classic';
