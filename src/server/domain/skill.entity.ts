export type Skill = {
  id: string;
  title: string;
  summary: string;
  steps: string[];
  durationMinutes: number;
  /** Order in the daily rotation, ascending. */
  position: number;
};
