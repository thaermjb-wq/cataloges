// The in-depth library: long chapters written in our own words from the team's reference books
// (see SOURCES). Typical, teaching-level facts: project documents, the operator's own data and the
// current standards always decide. Chapters that state safety rules carry `confirm`, so a competent
// engineer checks them against the current edition of the standard before anyone relies on them.

import type { ReactNode } from 'react'

export type Tx = [string, string]
export type Track = 'og' | 'ex' | 'tray'
export type Fig = 'tree' | 'sep3' | 'stages' | 'gasplant' | 'tanks' | 'refinery' | 'offshore' | 'triangle' | 'zones' | 'groups'
  | 'marking' | 'flamepath' | 'isloop' | 'protect' | 'gland' | 'inspect' | 'divzone' | 'trayspan' | 'traytest' | 'traycorr'
  | 'traytypes' | 'trayparts' | 'nema' | 'trayfill' | 'emi'
// A small fact table: header pair and rows of [label, value]
export type Facts = { h: [Tx, Tx]; rows: [Tx, Tx][] }
export type AgentAdd = { id: string; uid: string; h: string; kind: 'text' | 'list' | 'steps' | 'table' | 'callout'; text?: string; items?: string[]; head?: [string, string]; rows?: [string, string][]; held: boolean; after?: number; at: number; v: number; target: string; why?: string; fig?: string; parts?: string[]; look?: string }
export type DeepChapter = {
  id: string
  track: Track
  t: Tx            // title
  lead: Tx         // one-sentence summary
  p: Tx[]          // the chapter, paragraph by paragraph
  facts?: Facts
  fig?: Fig
  ex: Tx           // what it means for an Ex electrical supplier
  confirm?: boolean
  src: (keyof typeof SOURCES)[]
  cite?: string    // a chapter built at run time from the owner's catalogues names its pages here
  node?: ReactNode // a live part (the ordering-code tool, an options table) shown with the chapter
  nodeFirst?: boolean
  exHead?: Tx      // the heading of the last box, when it is not "what it means for an Ex supplier"
  add?: AgentAdd[] // what a section agent added to this chapter from an approved conversation
  more?: ReactNode // a live part shown after the chapter's ideas
  srcText?: string // the sources line, for a chapter a section agent wrote
}

// The team's reference shelf. We teach from these in our own words and copy no text or figures.
export const SOURCES = {
  dalvi: 'S. Dalvi, Fundamentals of Oil & Gas Industry for Beginners (2017)',
  warren: 'Q. N. Warren, Oil and Gas Engineering for Non-Engineers (CRC Press, 2022)',
  hp: 'Hydrocarbon Processing, Refining Processes Handbook',
  newtech: 'New Technologies in the Oil and Gas Industry (open access, CC BY 3.0)',
  singh: 'A. K. Singh, Explosion-Proof Equipment in Hazardous Area (Springer, 2023)',
  exbasic: 'Ex basics: electrical installations in hazardous areas (course notes)',
  excourse: 'Electrical Installation in Hazardous Areas (course)',
  principles: 'Principles of Explosion Protection (manufacturer guide)',
  chdigest: 'Crouse-Hinds Ex digest: explosion protection book',
  hazpres: 'Hazardous area presentation (selection, installation, maintenance)',
  tray: 'Cable Ladder and Cable Tray Systems: Practice Guide',
  devold: 'H. Devold, Oil and gas production handbook (ABB)',
  mph: 'MP Husky cable tray catalogue: technical section (concepts only)',
} as const
