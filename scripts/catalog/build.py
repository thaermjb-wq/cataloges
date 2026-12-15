import pymupdf as fitz, json, re, sys, os, collections
SRC, RAW, PAGES, OUT = sys.argv[1:5]
d = fitz.open(SRC)
raw = json.load(open(RAW))
os.makedirs(f'{OUT}/shots/products', exist_ok=True); os.makedirs(f'{OUT}/shots/pages', exist_ok=True)

SYSTEMS = [  # (section prefix, system code, system name)
 ('Flextray', 'FX', 'Flextray wire basket'), ('Wire basket', 'FX', 'Flextray wire basket'),
 ('KwikSplice', 'KS', 'KwikSplice cable channel'), ('Channel cable tray', 'CC', 'Cable channel (ACC/PCC)'), ('Cable Channel', 'CC', 'Cable channel (ACC/PCC)'),
 ('KwikRail', 'KR', 'KwikRail aluminum cable tray'), ('Series 1 Steel', 'S1', 'Series 1 steel'),
 ('Series 2, 3, 4, & 5 Aluminum', 'AL', 'Series 2-5 aluminum'), ('Series 2, 3, 4, & 5 Steel', 'ST', 'Series 2-5 steel'),
 ('Series 3 & 4 Stainless', 'SS', 'Series 3 & 4 stainless steel'), ('Series 2, 3, 4, & 5 - Fittings', 'FT', 'Series 2-5 fittings (Al, steel, SS)'),
 ('Fiberglass', 'FG', 'Fiberglass (FRP)'), ('Custom cable bus', 'CB', 'Cable bus'), ('Cable Cleats', 'CL', 'Cable cleats'),
 ('Firestop', 'FS', 'Firestop'), ('Appendix', 'AP', 'Appendix'),
]
def system(sec):
    for p, c, n in SYSTEMS:
        if sec.lower().startswith(p.lower()): return c, n
    return 'XX', sec
DROP_SEC = re.compile(r'Specification|Technical Data|Metric Conversion|Methods Permitted|Cable Tray Weights|Notes|Sizing Requirements|Installation|Numbering System|Recommended Tray', re.I)
DROP_NAME = re.compile(r'^(Splicing Chart|Step \d|Tray data|Data Cable|Fabrication|Horizontal:|Vertical:|Connector Type|Option$|.*advantages|.*Technical Data|How The|Customer:|Service Advisor|Part will|Section \d|For Steel|see fittings|L-1 thru|Bottoms manufactured|Example|Note|Notes|Tray Type|Tray Width|Item Description|Cover Type|Detail|Side Rail|Radius|Angle|Type|Material|Width|Length|Series|Prefix|Ordering|Features|Benefits|Applications?|Specifications?|Quantity of|A full range|Design Data)\b', re.I)
KINDS = [
 ('BAR', r'Barrier|Divider|Separator'),
 ('COV', r'Cover|Peaked'),
 ('DRP', r'Drop-?Out|Drop Out'),
 ('GND', r'Bond|Ground|Earth'),
 ('SPL', r'Splice|Connector|Coupler|Joint Strip|Adaptor|Adapter'),
 ('HWR', r'Hardware|\bBolts?\b|\bNuts?\b|Washer|Screw'),
 ('FIT', r'Bend|Tee\b|Cross\b|Reducer|Wye|Cable Support Fitting|Elbow|Fitting'),
 ('SPL', r'Splice|Connector|Coupler|Joint Strip|Adaptor|Adapter'),
 ('COV', r'Cover|Peaked'),
 ('BAR', r'Barrier|Divider|Separator'),
 ('GND', r'Bond|Ground|Earth'),
 ('DRP', r'Drop-?Out|Drop Out'),
 ('HDG', r'Hold Down|Hold-Down|Clamp/Guide|Tray Clamp|Tray Guide|Guide|Expansion Guide'),
 ('CBL', r'Cleat|Cable Tie|Cable Clamp|Cable Strap|Cable Restraint|Cable Support|Cable Retainer|Strap'),
 ('SUP', r'Trapeze|Bracket|Hanger|Support|Beam Clamp|Clamp|\bRods?\b|\bWall|Ceiling|Floor|\bStands?\b|\bBases?\b|\bPole|\bPost|\bInserts?\b|Channel Nut|Channel|Anchor'),
 ('FST', r'Fire|Pillow|Putty|Sealant|Collar'),
 ('HWR', r'Hardware|Bolt|Nut|Washer|Screw|Kit'),
 ('STR', r'Straight|Loading Depth|Part Numbering|Section|Ladder|Trough|Solid Bottom|Basket|Tray'),
]
def kind(name, sec):
    for k, rx in KINDS:
        if re.search(rx, name, re.I): return k
    if 'Fittings' in sec: return 'FIT'
    return 'ACC'
def clean_pn(t):
    t = t.replace(' ', '').replace('(*)', '(*)').replace('(**)', '(**)')
    t = re.sub(r'-(\d)/(\d)', r'-\1/\2', t)
    return t.strip('†').strip()
PNRX = re.compile(r'^(\((Pre|Prefix)\)-?)?[0-9A-Z(*‡†][0-9A-Z(*‡†)/\-\.xX#]*-?[0-9A-Z(*‡†)/\-\.#]*[A-Z0-9)*‡†]$')
def is_pn(t):
    c = clean_pn(t)
    return bool(re.search(r'\d', c)) and len(c) >= 3 and bool(PNRX.match(c)) and not re.match(r'^\d+(\.\d+)?$', c) and not re.match(r'^\(\d+\)$', c)
def clean_cells(cells):
    pn = None; dims = []
    for c in cells:
        c2 = re.sub(r'\(\s*([*‡†]+)\s*\)', r'(\1)', c.replace('\x07', '').strip())
        c2 = re.sub(r'-\s+(\d)\s*/\s*(\d)', r'-\1/\2', c2)
        c2 = re.sub(r'-\s+\(', '-(', c2)
        if c2.startswith('•') or len(c2.split()) > 6: continue
        if pn is None and is_pn(c2.split(' ')[0]) and ('-' in c2 or re.match(r'^[A-Z]', c2)):
            parts = c2.split(' ')
            # join split fractions like "9(*)-8004- 1 / 2"
            joined = re.sub(r'-\s*(\d)\s*/\s*(\d)', r'-\1/\2', c2)
            tok = joined.split(' ')[0] if not re.search(r'\(\s*\*\s*\)|\(\s*‡\s*\)|\(\s*†\s*\)', joined) else re.sub(r'\s+', '', re.split(r'\s{2,}', joined)[0])
            if re.search(r'\d+\s\(\d', joined) and ' ' in joined.strip():
                m = re.match(r'^(\S+(?:\s*\(\s*[*‡†]+\s*\)\S*)*)\s+(.*)$', joined)
                if m: tok, rest = m.group(1), m.group(2); dims.append(rest)
            pn = clean_pn(tok)
        else:
            dims.append(re.sub(r'(\d) (\d) / (\d)', r'\1 \2/\3', c2).replace(' / ', '/'))
    return pn, dims
# fitting tables from layout text
FTOK = re.compile(r'\((?:Pre|Prefix)\)-\d{2}(?:-[0-9A-Z()*]+)+')
def fit_rows(pn):
    txt = open(f'{PAGES}/{pn}.txt').read()
    out = []
    for line in txt.splitlines():
        toks = list(FTOK.finditer(line))
        for i, m in enumerate(toks):
            seg = line[m.end(): toks[i + 1].start() if i + 1 < len(toks) else len(line)]
            mm = [int(x) for x in re.findall(r'\((\d{2,4})\)', seg)]
            out.append((m.group(0), mm))
    return out
idx = {}
for line in open(sys.argv[5]):
    p, lab, h = line.rstrip('\n').split('|', 2); idx[int(p)] = lab or ''
# fill missing labels
for p in range(7, 329):
    if not idx.get(p) and idx.get(p - 1):
        m = re.match(r'([A-Z]+)-(\d+)', idx[p - 1]);
        if m: idx[p] = f'{m.group(1)}-{int(m.group(2)) + 1}'
fams = []; seq = collections.Counter()
by_page = collections.defaultdict(list)
for b in raw:
    sec = b['section']; name = re.sub(r'\s+', ' ', b['name']).strip()
    if DROP_SEC.search(sec): continue
    if DROP_NAME.match(name) or len(name) < 4 or re.match(r'^For \d', name):
        prev = by_page.get(b['pdf'])
        if prev and b['rows']:
            for cells in b['rows']:
                pn, dims = clean_cells(cells)
                if pn and not any(v['pn'] == pn for v in prev[-1]['variants']): prev[-1]['variants'].append(dict(pn=pn, dims=[x for x in dims if x][:10]))
        continue
    if re.match(r'^[a-z]', name) or name.endswith('.') and len(name) > 60: continue
    sc, sn = system(sec)
    if name.startswith('Straight Section Part Numbering'):
        t = open(f'{PAGES}/{b["pdf"]}.txt').read()
        m1 = re.search(r'(\d)" NEMA BI 50015 Loading Depth', t); m2 = re.search(r'(\d)" Side Rail Height', t)
        if m2: name = f'Straight Section Part Numbering, {m2.group(1)}" side rail height' + (f' ({m1.group(1)}" loading depth)' if m1 else '')
    k = kind(name, sec)
    vs = []
    for cells in b['rows']:
        pn, dims = clean_cells(cells)
        if pn and not any(v['pn'] == pn for v in vs): vs.append(dict(pn=pn, dims=[x for x in dims if x][:10]))
    if not vs and not b['bullets'] and not FTOK.search(open(f'{PAGES}/{b["pdf"]}.txt').read()): continue
    fams.append(dict(system=sc, system_name=sn, kind=k, name=name, section=sec, page=idx.get(b['pdf'], b['page']), pdf=b['pdf'], rect=b['rect'], bullets=[x for x in b['bullets'] if len(x) > 3][:12], table=b['table_hdr'], variants=vs))
    by_page[b['pdf']].append(fams[-1])
# attach fitting tables
for pn, fl in by_page.items():
    rows = fit_rows(pn)
    if not rows: continue
    for tok, mm in rows:
        code = re.sub(r'^\((?:Pre|Prefix)\)-\d{2}-(\d{2})?', '', tok)
        code = re.match(r'[A-Z(*)]+', code).group(0) if re.match(r'[A-Z(*)]+', code) else ''
        best = None
        for f in fl:
            codes = re.findall(r'\b([A-Z]{2,3})\b', re.sub(r'.*\(', '(', f['name']))
            if code.replace('(*)', 'VO') in codes or code in codes or any(code.startswith(c) for c in codes): best = f; break
        best = best or fl[0]
        if not any(v['pn'] == tok for v in best['variants']): best['variants'].append(dict(pn=tok.replace('(Pre)', '(Prefix)'), mm=mm))
# a catalog no. that landed in two products on the same page belongs to the lower one
for pn_, fl in by_page.items():
    for i, f in enumerate(fl):
        later = {v['pn'] for g in fl[i + 1:] for v in g['variants']}
        f['variants'] = [v for v in f['variants'] if v['pn'] not in later]
# ids + shots
for f in fams:
    seq[f['kind']] += 1
    f['xid'] = f"XCT-{f['kind']}-{seq[f['kind']]:04d}"
    for i, v in enumerate(f['variants']): v['xid'] = f"{f['xid']}.{i + 1:02d}"
    slug = re.sub(r'[^a-z0-9]+', '-', f['name'].lower()).strip('-')[:40]
    f['shot'] = f"shots/products/{f['xid']}_{f['page']}_{slug}.jpg"
    pg = d[f['pdf'] - 1]
    r = fitz.Rect(*f['rect']) & pg.rect
    if r.height < 30: r = fitz.Rect(r.x0, r.y0, r.x1, min(pg.rect.y1, r.y0 + 160))
    pg.get_pixmap(matrix=fitz.Matrix(1.6, 1.6), clip=r).save(f"{OUT}/{f['shot']}", jpg_quality=72)
    f['page_shot'] = f"shots/pages/{f['pdf']:03d}_{f['page']}.jpg"
for p in sorted(set(f['pdf'] for f in fams)):
    d[p - 1].get_pixmap(matrix=fitz.Matrix(1.1, 1.1)).save(f"{OUT}/shots/pages/{p:03d}_{idx.get(p, '')}.jpg", jpg_quality=62)
def tidy(x):
    if isinstance(x, str): return re.sub(r'(\d) / (\d)', r'\1/\2', re.sub(r'[\x00-\x1f]', ' ', x)).replace('  ', ' ').strip()
    if isinstance(x, list): return [tidy(y) for y in x]
    if isinstance(x, dict): return {k: tidy(v) for k, v in x.items()}
    return x
fams = tidy(fams)
json.dump(fams, open(f'{OUT}/register.json', 'w'), indent=1, ensure_ascii=False)
print(len(fams), 'families', sum(len(f['variants']) for f in fams), 'catalog numbers', dict(seq))
