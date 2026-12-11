import json, re, glob, os, sys
rows = []
for f in sorted(glob.glob(os.path.join(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out'), '*.log'))):
    for line in open(f):
        if not line.startswith('RESULT'): continue
        name = os.path.basename(f)[:-4]
        js = re.findall(r'(\{.*?\})(?= \{|$)', line.strip())
        parts = line.strip().split(' ')
        # o JSON começa no primeiro '{'
        i = line.index('{'); body = line[i:].strip()
        if name.startswith('h_'):
            r = json.loads(body)
            t = r['tFrac']
            rows.append(f"{name:22s} XP/min {r['xpPerMin']:5d} | abates/min {r['killsPerMin']:5.1f} | quedas {r['deaths']} | poções {r['pots']} | dano recebido {r['dmgTaken']:5d} | vida {r['hpMax']:5d} | dps {r['dps']:4d} | andando {t['andando']}% atacando {t['atacando']}% conjurando {t['conjurando']}% | semRecurso {r['noRes']}")
        else:
            a, b = body.split('} {', 1); a += '}'; b = '{' + b
            ra, rb = json.loads(a), json.loads(b)
            rows.append(f"{name:22s} tempo {rb['dur']:6.1f}s | chefe {ra['pct']:3d}% | quedas {rb['deaths']} | poções {rb['pots']} | vida mín {rb['hpMinPct']}% | dps no chefe {rb.get('dpsBoss','?')} | dano recebido {rb['dmgTaken']}")
print('\n'.join(rows))
