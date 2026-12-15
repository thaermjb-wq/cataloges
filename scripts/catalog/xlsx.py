# Writes the component register as a spreadsheet: one row per catalog number, plus families, systems and codes.
import json, sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter
R = json.load(open(sys.argv[1])); out = sys.argv[2]
KIND = {'STR': 'Straight section', 'FIT': 'Fitting', 'SPL': 'Splice plate / connector', 'COV': 'Cover / cover accessory', 'BAR': 'Barrier', 'DRP': 'Drop-out',
        'GND': 'Earthing / bonding', 'HDG': 'Hold-down clamp / guide', 'SUP': 'Support / hanger / bracket', 'CBL': 'Cable management (cleats, ties, clamps)', 'HWR': 'Hardware', 'ACC': 'Other accessory'}
wb = Workbook(); ws = wb.active; ws.title = 'Catalog numbers'
hdr = ['Our part no.', 'Catalog no. (as printed)', 'Product name (as printed)', 'Sizes / data on the row', 'Our family no.', 'Kind', 'Product line', 'Catalog page', 'PDF page', 'Product screenshot', 'Page screenshot']
ws.append(hdr)
for f in R:
    if not f['variants']:
        ws.append(['', '(read from screenshot)', f['name'], '', f['xid'], KIND[f['kind']], f['system_name'], f['page'], f['pdf'], f['shot'], f['page_shot']])
    for v in f['variants']:
        data = ' · '.join(v.get('dims') or []) if v.get('dims') else (' / '.join(f'{x} mm' for x in v.get('mm', [])) if v.get('mm') else '')
        ws.append([v['xid'], v['pn'], f['name'], data, f['xid'], KIND[f['kind']], f['system_name'], f['page'], f['pdf'], f['shot'], f['page_shot']])
f2 = wb.create_sheet('Products')
f2.append(['Our family no.', 'Product name (as printed)', 'Kind', 'Product line', 'Section', 'Catalog page', 'PDF page', 'Catalog numbers', 'Key facts (catalog bullets)', 'Product screenshot'])
for f in R:
    f2.append([f['xid'], f['name'], KIND[f['kind']], f['system_name'], f['section'], f['page'], f['pdf'], len(f['variants']), ' | '.join(f['bullets'][:8]), f['shot']])
c = wb.create_sheet('Codes')
c.append(['Code', 'Meaning']);
for k, v in KIND.items(): c.append([f'XCT-{k}', v])
c.append([]); c.append(['Our part no.', 'XCT-<kind>-<family>.<row>: XCT-SPL-0078.03 is the 3rd catalog number of family 78 of the splice plates'])
c.append(['(*)', 'Finish or material letter the catalog asks you to insert, for example ZN, G, P, SS6'])
c.append(['(‡)', 'Tray width to insert'])
c.append(['(†)', 'Radius or hardware size to insert, as the catalog row says'])
c.append(['(Prefix)', 'Fitting prefix from page L-3: side rail height + material, for example 6G = 6 in rail, hot-dip galvanized'])
c.append(['Source', 'Eaton B-Line series Cable Tray Systems catalog, publication CA302006EN, January 2026. Extracted automatically and checked; rows marked "(read from screenshot)" print their numbers in a layout the extractor could not read.'])
for sh in wb.worksheets:
    for cell in sh[1]: cell.font = Font(bold=True, color='FFFFFF'); cell.fill = PatternFill('solid', fgColor='1F3A5F'); cell.alignment = Alignment(wrap_text=True, vertical='top')
    sh.freeze_panes = 'A2'
    for i, w in enumerate([16, 26, 40, 40, 16, 22, 26, 10, 9, 50, 30][:sh.max_column], 1): sh.column_dimensions[get_column_letter(i)].width = w
    sh.auto_filter.ref = sh.dimensions
wb.save(out); print('saved', out)
