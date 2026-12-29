// Each written chapter's outline: a heading and the picture for every paragraph (content/deep/outline/*.json).
export type OP = { h: [string, string]; k: [string, string][]; fig?: string; parts?: string[]; look?: [string, string] }
export type Outline = { p: OP[]; fig?: { at: number; look: [string, string] } }
export const OUTLINE: Record<string, Outline> = Object.assign({}, ...Object.values(import.meta.glob('../content/deep/outline/*.json', { eager: true, import: 'default' })) as Record<string, Outline>[])
