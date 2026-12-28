import { destination, puzzle, readRound } from '../daily/rounds.js';

export function credited(date, record, today) {
  if (record?.credited !== true || destination('#' + date, today).date !== date) return false;
  return readRound(puzzle(date), record).credited;
}
