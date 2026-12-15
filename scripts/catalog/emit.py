# Compact copy of the register for the app: names, catalog numbers, our numbers, pages. Bullets stay in the spreadsheet.
import json, sys
R = json.load(open(sys.argv[1]))
out = []
for f in R:
    vs = []
    for v in f['variants']:
        data = ' · '.join(v.get('dims') or []) if v.get('dims') else (' / '.join(f'{x}' for x in v.get('mm', [])) + ' mm' if v.get('mm') else '')
        vs.append([v['pn'], v['xid'], data[:90]])
    out.append(dict(x=f['xid'], n=f['name'], k=f['kind'], s=f['system'], p=f['page'], f=f['bullets'][:6], v=vs))
json.dump(dict(systems={f['system']: f['system_name'] for f in R}, fams=out), open(sys.argv[2], 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(out))
