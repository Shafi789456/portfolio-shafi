/** One row of a list such as Education or Achievements. */
export interface Entry {
  title: string;
  detail: string;
  /** A date or period, such as "May 2024". Leave out when it isn't known. */
  when?: string;
}
