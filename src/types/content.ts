export interface ContentQuestion {
  phase: number;
  difficulty: 'easy' | 'medium' | 'hard';
  type: 'multiple_choice' | 'fill_in' | 'ordering';
  statement: string;
  options: Array<{ key: string; value: string }>;
  correct_answer: string;
  feedback: string;
}

export interface Episode {
  episode_id: string;
  episode_name: string;
  knowledge_object: string;
  bncc_skills: string[];
  order: number;
  total_phases: number;
  questions: ContentQuestion[];
}

export interface Journey {
  journey_id: string;
  journey_name: string;
  thematic_unit: string;
  order: number;
  episodes: Episode[];
}

export interface WorldDataset {
  world_id: number;
  world_name: string;
  grade: number;
  theme: string;
  description: string;
  total_journeys: number;
  total_episodes: number;
  total_phases: number;
  bncc_skills_covered: string[];
  journeys: Journey[];
}
