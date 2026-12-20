import type { LocalDate } from "./local-date";
import type { Practice } from "./practice.entity";

export interface PracticeRepository {
  findByDate(userId: string, date: LocalDate): Promise<Practice | null>;
  create(practice: Practice): Promise<void>;
  deleteByDate(userId: string, date: LocalDate): Promise<void>;
}
