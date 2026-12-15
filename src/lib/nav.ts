// Where each product lives: ETO products under the ETO hub, cable tray under the cable tray hub.
export const labHash = (product?: string) => (product === 'ct' ? '#tray/parts' : product === 'ctsys' ? '#tray/route' : product === 'ctproj' ? '#tray/project' : '#eto/3d')
export const goLab = (product?: string) => { location.hash = labHash(product) }
// From a facility item to the product page that teaches it
export function productHash(prod: string | undefined, item: string): string | null {
  if (prod === 'ct') return '#tray/project'
  if (prod) return '#eto/3d'
  return ['light', 'flood', 'emlt', 'gland', 'beacon', 'mac', 'fgd', 'cctv', 'pa', 'motor', 'sock'].includes(item) ? '#ex/products?i=' + item : null
}
// Query part of a hash route, e.g. #og/facilities?f=gosp&i=lcs
export const hashQuery = (): URLSearchParams => new URLSearchParams(location.hash.split('?')[1] ?? '')
