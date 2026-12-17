// The project RFQ's extracted items, shared so the product explorer can show which stages and products
// the inquiry asks for. Kept in memory only, like the RFQ itself: nothing leaves the browser.
import type { Item } from './rfqReview'
const now: Record<string, Item[]> = {}
export const RFQ_EVENT = 'ex-rfq-items'
export const setRfqItems = (family: string, items: Item[]) => { now[family] = items; window.dispatchEvent(new Event(RFQ_EVENT)) }
export const rfqItems = (family: string) => now[family] ?? []
