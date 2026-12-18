// Saving a file the app made. Inside Claude the page asks the platform (the `downloads` capability):
// the viewer confirms and the file is saved or shared. In an ordinary browser it is a normal download.
import { getCapability } from './teacher'

type Downloads = { save: (r: { filename: string; data: Blob | string }) => Promise<{ status: string }> }
let dl: Promise<Downloads | null> | null = null
const inClaude = () => !!(globalThis as unknown as { claude?: { use?: unknown } }).claude?.use

export type SaveResult = { ok: true } | { ok: false; code: string }
export async function saveFile(b: Blob, name: string): Promise<SaveResult> {
  if (inClaude()) {
    dl ??= getCapability<Downloads>('downloads')
    const d = await dl
    if (d) {
      try { await d.save({ filename: name, data: b }); return { ok: true } } catch (e) { return { ok: false, code: (e as { code?: string })?.code ?? 'unavailable' } }
    }
  }
  const u = URL.createObjectURL(b); const a = document.createElement('a'); a.href = u; a.download = name
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000)
  return { ok: true }
}
export const saveMsg = (code: string, ar: boolean) => code === 'declined' ? '' : code === 'host_unavailable'
  ? (ar ? 'هذا التطبيق لا يحفظ الملفات: افتح الأكاديمية في المتصفح أو على الحاسوب لحفظها.' : 'This app cannot save files: open the academy in a browser or on a computer to save it.')
  : code === 'rate_limited' ? (ar ? 'هناك طلب حفظ مفتوح: انتظر قليلًا ثم أعد المحاولة.' : 'A save is already waiting: try again in a moment.')
  : (ar ? 'تعذّر حفظ الملف هنا.' : 'The file could not be saved here.') + ` (${code})`
