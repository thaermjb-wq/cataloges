import pymupdf as fitz, sys, json, re
src, out = sys.argv[1], sys.argv[2]
d = fitz.open(src)
idx = {}
for line in open(sys.argv[3]):
    p, lab, h = line.rstrip('\n').split('|', 2); idx[int(p)] = (lab, h)
PN = re.compile(r'^(\((Pre|Prefix)\)-?)?[0-9A-Z(*‡†)][0-9A-Z(*‡†)/\-\.xX#]*-[0-9A-Z(*‡†)/\-\.#]+[A-Z0-9)*‡†]$|^[0-9]{1,3}[A-Z]{1,3}[0-9]{2,}[A-Z0-9\-]*$|^[A-Z]{1,4}[0-9]{2,}[A-Z0-9\-]*$')
SKIPH = re.compile(r'^(Catalog No|Height|Width|Length|Notes?:?|Example|Part No|Hardware|Description|Weight|Load|Material|Finish|Dimension|Size|Fitting|Inside|Rung|Series|NEMA|Span|in\.|mm|Green|All dimensions|Specification)', re.I)
def lines(pg):
    L = []
    for b in pg.get_text("dict")["blocks"]:
        if b.get("type") != 0: continue
        for l in b["lines"]:
            t = " ".join(s["text"].strip() for s in l["spans"] if s["text"].strip())
            t = re.sub(r'\s+', ' ', t).strip()
            if not t: continue
            s = l["spans"][0]
            bold = any('Bold' in sp['font'] or 'Black' in sp['font'] for sp in l['spans'] if sp['text'].strip())
            L.append(dict(t=t, x0=l['bbox'][0], y0=l['bbox'][1], x1=l['bbox'][2], y1=l['bbox'][3], sz=round(s['size'], 1), bold=bold, font=s['font']))
    return L
res = []
for pn in range(int(sys.argv[4]), int(sys.argv[5]) + 1):
    pg = d[pn - 1]; W = pg.rect.width
    L = lines(pg)
    lab, ptitle = idx.get(pn, ('', ''))
    heads = [l for l in L if l['bold'] and 9.4 <= l['sz'] <= 14 and l['y0'] > 50 and l['y0'] < 720 and not SKIPH.match(l['t']) and not PN.match(l['t'].replace(' ', '')) and len(l['t']) > 3 and not re.match(r'^[\d\W]', l['t'])]
    heads.sort(key=lambda l: (l['y0'], l['x0']))
    # merge consecutive heading lines (wrapped)
    mh = []
    for h in heads:
        if mh and abs(h['y0'] - mh[-1]['y1']) < 3 and abs(h['x0'] - mh[-1]['x0']) < 8:
            mh[-1]['t'] += ' ' + h['t']; mh[-1]['y1'] = h['y1']
        else: mh.append(dict(h))
    for i, h in enumerate(mh):
        # column: heading x position; region spans to next heading in similar column
        left = h['x0'] < W * 0.45
        nxt = [g for g in mh[i + 1:] if (g['x0'] < W * 0.45) == left and g['y0'] > h['y0'] + 4]
        y1 = nxt[0]['y0'] - 3 if nxt else 735
        x0, x1 = (0, W) if left else (W * 0.45, W)
        # if a heading exists in the other column at overlapping y, limit width to column
        other = [g for g in mh if (g['x0'] < W * 0.45) != left and h['y0'] - 5 < g['y0'] < y1]
        if other and left: x1 = W * 0.5
        reg = [l for l in L if l['y0'] >= h['y0'] - 1 and l['y1'] <= y1 + 2 and l['x0'] >= x0 - 1 and l['x1'] <= x1 + 1]
        bullets = [l['t'].lstrip('•').strip() for l in reg if l is not h and l['x0'] < (x0 + (x1 - x0) * 0.55) and not l['bold'] and l['sz'] <= 9.6]
        # rows: lines that look like part numbers, then whole row by y
        rows = []
        for l in reg:
            tt = l['t'].replace(' ', '')
            if PN.match(tt) or PN.match(l['t'].split(' ')[0]):
                row = sorted([m for m in reg if abs(m['y0'] - l['y0']) < 2.5], key=lambda m: m['x0'])
                rows.append(dict(y=round(l['y0']), cells=[m['t'] for m in row]))
        seen = set(); rr = []
        for r in sorted(rows, key=lambda r: r['y']):
            k = r['y']
            if any(abs(k - s) < 2.5 for s in seen): continue
            seen.add(k); rr.append(r['cells'])
        hdr = [l['t'] for l in reg if l['bold'] and l['sz'] < 9.6 and l['x0'] > x0 + (x1 - x0) * 0.4 and not PN.match(l['t'].replace(' ', ''))]
        res.append(dict(pdf=pn, page=lab, section=ptitle, name=h['t'], rect=[round(x0), round(h['y0'] - 6), round(x1), round(y1)], bullets=bullets, table_hdr=hdr[:12], rows=rr))
json.dump(res, open(out, 'w'), indent=1, ensure_ascii=False)
print(len(res), 'blocks', sum(len(r['rows']) for r in res), 'rows')
