import type { L, Text } from "@/lib/i18n";

/** A headline number. Every one carries its period and source (in `l` or `m`). */
export interface Stat {
  k: string;
  l: L;
  /** Period + source line, when it is not already inside `l`. */
  m?: L;
}

export interface Service {
  title: L;
  body: L;
}

/** Status label on a case card. Spelled in English in both languages, by rule. */
export type CaseTag = "client" | "qa-results" | "qa-traffic" | "own";

export interface CaseCardData {
  tag: CaseTag;
  /** Headline number. */
  k: Text;
  /** What the number means. */
  l: L;
  name: Text;
  /** Period + source. */
  meta: L;
  /** Archive case page under /work, when one exists. */
  slug?: string;
}

export interface Rate {
  service: L;
  rate: L;
}

export interface Proof {
  src: string;
  alt: L;
  /** Source + date. */
  caption: L;
  width: number;
  height: number;
}

export interface HeroCase {
  label: string;
  stats: { k: string; l: L }[];
  note: L;
}
