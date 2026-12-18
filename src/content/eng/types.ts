// Engineering knowledge behind each product characteristic: what each segment of an ordering code leads into.
// Written in our own words from the team's reference shelf (content/deep SOURCES) and general engineering
// practice. Teaching-level: the manufacturer's certificate, datasheet and the current standard decide.
// A characteristic that states a safety rule carries `cf` (to confirm by a competent engineer).
import type { Fig, Tx } from '../deep/types'

export type EOpt = { o: Tx; pro: Tx; con: Tx; when: Tx }
export type EChar = {
  id: string
  n: Tx          // name
  mean: Tx       // what it means
  chall: Tx      // the application challenge it answers
  sci: Tx        // the science or engineering principle behind it
  sol: Tx        // how the product's design answers the challenge
  opts: EOpt[]   // the usual options, with their advantages, limits and when to choose each
  crit: Tx       // selection criteria: what decides the choice
  affects: Tx    // what the choice changes: performance, safety, installation
  code: Tx       // where it shows: ordering code, datasheet or certificate
  ask: Tx        // the clarification question to ask when an inquiry does not state it
  kw: RegExp     // words that tie an ordering-code segment to this characteristic
  fig?: Fig
  cf?: boolean
}
// A product type: the engineering overview and the characteristics that describe it.
export type EType = {
  id: string
  n: Tx
  purpose: Tx; problem: Tx; application: Tx; construction: Tx; principle: Tx; integration: Tx; variations: Tx; exreq: Tx
  chars: string[]
}
