"""Tabela das medições de classes (tests/audit/classes.sh) e conferência das metas de ajustes/2026-12-11-equilibrio-classes.md.
uso: python3 -I classes_resumo.py <pasta com os .log>
Nomes: h_<cls>_<mapa><nível>_rN (caça), b_<cls>_<mapa><nível>[_rN] (chefe), c_<cls>_campina1_rN (Campina nível 1), p_<cls>_<mapa><nível>[_rN] (Pesadelo)."""
import json, os, re, sys, glob
from collections import defaultdict

CLS = ['esp', 'mag', 'arq']
NOME = {'esp': 'Guerreiro', 'mag': 'Mago', 'arq': 'Arqueiro'}
CHEFE = {'campina6': 'Rei Gosma', 'bosque12': 'Mãe-Aranha', 'mina16': 'Golem Ancestral', 'pantano20': 'Bruxa-Mãe', 'ruinas25': 'Lich',
         'deserto28': 'Ciclope das Areias', 'vulcao30': 'Senhor das Chamas'}
REF_CAMPINA = {'esp': 459, 'mag': 428, 'arq': 497}  # médias de 10/12 (robô antigo, 3 rodadas de 5 min)


def ler(pasta):
    out = defaultdict(lambda: defaultdict(list))  # tipo -> (caso, cls) -> [resultados]
    for f in sorted(glob.glob(os.path.join(pasta, '*.log'))):
        nome = os.path.basename(f)[:-4]
        m = re.match(r'([hbcp])_(esp|mag|arq)_([a-z]+\d+)(?:_r\d+)?$', nome)
        if not m:
            continue
        tipo, cls, caso = m.groups()
        linha = next((l for l in open(f, encoding='utf-8') if l.startswith('RESULT')), None)
        if not linha:
            out[tipo][(caso, cls)].append({'erro': 'sem RESULT'})
            continue
        corpo = linha[linha.index('{'):].strip()
        if tipo == 'b':
            a, b = corpo.split('} {', 1)
            r = json.loads(a + '}'); r.update(json.loads('{' + b))
            info = next((l for l in open(f, encoding='utf-8') if l.startswith(cls + ' ') and '{' in l), None)  # 1ª linha: vida e fator do chefe
            if info:
                i = json.loads(info[info.index('{'):]); r['bossHp'] = i.get('hp'); r['hpx'] = i.get('hpx', 1)
            tr = [json.loads(l[6:]) for l in open(f, encoding='utf-8') if l.startswith('TRACE ')]  # PV_TRACE=1: vezes que o chefe voltou para casa (reinício)
            r['resets'] = sum(1 for e in tr if e.get('k', '').startswith('volta') and not (r.get('deaths') and e['t'] >= r.get('dur', 1e9) - 1.5))  # a volta de quando o herói cai não conta
        else:
            r = json.loads(corpo)
        out[tipo][(caso, cls)].append(r)
    return out


def media(v):
    return sum(v) / len(v) if v else 0


def caca(dados, tipo, titulo):
    casos = sorted({c for (c, _) in dados[tipo]}, key=lambda c: int(re.sub(r'\D', '', c)))
    if not casos:
        return []
    print(f'\n== {titulo} (XP/min por rodada · média · quedas · poções) ==')
    falhas = []
    for caso in casos:
        cel, med = [], {}
        for cls in CLS:
            rs = [r for r in dados[tipo].get((caso, cls), []) if 'xpPerMin' in r]
            if not rs:
                cel.append(f'{NOME[cls]}: —'); continue
            xs = [r['xpPerMin'] for r in rs]; med[cls] = media(xs)
            q = sum(r['deaths'] for r in rs); p = sum(r['pots'] for r in rs)
            cel.append(f"{NOME[cls]}: {'/'.join(str(x) for x in xs)} · {med[cls]:.0f} · {q}q · {p}p")
            if cls == 'mag' and tipo == 'h' and any(r['deaths'] > 1 for r in rs):
                falhas.append(f'{caso}: Mago caiu mais de 1 vez numa rodada')
            if tipo == 'c' and med[cls] < REF_CAMPINA[cls] * .8:
                falhas.append(f'{caso}: {NOME[cls]} {med[cls]:.0f} < 80% de {REF_CAMPINA[cls]} (10/12)')
        print(f'{caso:10s} ' + ' | '.join(cel))
        if tipo == 'h' and len(med) == 3:
            v = sorted(med.values(), reverse=True)
            menor, razao = v[2] / v[0], v[0] / v[1]
            print(f'           menor/maior {menor:.0%} (meta ≥ 70%) · maior/segunda {razao:.0%} (meta ≤ 125%)')
            if menor < .7: falhas.append(f'{caso}: menor classe com {menor:.0%} da maior')
            if razao > 1.25: falhas.append(f'{caso}: maior classe {razao:.0%} da segunda')
        if tipo == 'c':
            print('           referência 10/12: ' + ' · '.join(f'{NOME[c]} {REF_CAMPINA[c]}' for c in CLS))
    return falhas


def chefes(dados):
    casos = sorted({c for (c, _) in dados['b']}, key=lambda c: int(re.sub(r'\D', '', c)))
    if not casos:
        return []
    print('\n== Chefes, Normal (tempo · resultado · poções · vida mínima · chefe atordoado) ==')
    falhas = []
    for caso in casos:
        cel, tempos = [], []
        for cls in CLS:
            rs = dados['b'].get((caso, cls), [])
            if not rs:
                cel.append(f'{NOME[cls]}: —'); continue
            partes, vit = [], []
            for r in rs:
                if 'dur' not in r:
                    partes.append('erro'); falhas.append(f'{caso} {NOME[cls]}: sem resultado'); continue
                venceu = r.get('dead') and r['deaths'] == 0
                res = 'venceu' if venceu else ('CAIU' if r['deaths'] else f"não venceu (chefe {r.get('pct', '?')}%)")
                brk = f" (+{r['brkPct']}% postura)" if r.get('brkPct') else ''
                rst = f" · {r['resets']} reinício(s)" if r.get('resets') else ''
                partes.append(f"{r['dur']:.0f} s {res} · {r['pots']}p · {r['hpMinPct']}% · {r.get('stunPct', '?')}%{brk}{rst}")
                if r.get('resets'): falhas.append(f"{caso} {NOME[cls]}: o chefe reiniciou {r['resets']} vez(es) (o robô saiu da arena ou parou de acertá-lo; medição suspeita)")
                if venceu: vit.append(r['dur'])
                if not venceu: falhas.append(f'{caso} {NOME[cls]}: {res}')
                elif not 60 <= r['dur'] <= 240: falhas.append(f"{caso} {NOME[cls]}: {r['dur']:.0f} s fora de 1–4 min")
                if r['pots'] > 3: falhas.append(f"{caso} {NOME[cls]}: {r['pots']} poções")
                # meta do item 3 (Golpe Sísmico do Guerreiro): chefe atordoado < 15% da luta; a postura quebrada do Golem é mecânica do chefe e conta à parte
                if cls == 'esp' and r.get('stunPct', 0) >= 15: falhas.append(f"{caso} {NOME[cls]}: chefe atordoado {r['stunPct']}% da luta")
            if vit: tempos.append(sum(vit) / len(vit))
            cel.append(f'{NOME[cls]}: ' + ' / '.join(partes))
        meio = sorted(tempos)[(len(tempos) - 1) // 2] if tempos else 0  # tempos = média de cada classe (mediana das classes)
        print(f"{CHEFE.get(caso, caso):19s} " + ' | '.join(cel) + (f' | classe do meio {meio:.0f} s' if tempos else ''))
    return falhas


def fatores(dados):
    """Fator de vida (BOSS_HPX) sugerido para cada chefe: o tempo cresce na proporção da vida.
    Meta: classe do meio perto de 2 min (Rei Gosma 1,5 min), ninguém acima de 4 min nem abaixo de 1 min."""
    casos = sorted({c for (c, _) in dados['b']}, key=lambda c: int(re.sub(r'\D', '', c)))
    if not casos:
        return
    print('\n== Fator de vida sugerido (BOSS_HPX; tempo proporcional à vida) ==')
    for caso in casos:
        ts, hx = [], None  # tempo médio das vitórias de cada classe; o meio é a mediana das classes
        for cls in CLS:
            v = [r['dur'] for r in dados['b'].get((caso, cls), []) if r.get('dead') and r.get('deaths') == 0 and 'dur' in r]
            hs = {r.get('hpx', 1) for r in dados['b'].get((caso, cls), []) if 'dur' in r}
            if len(hs) > 1: print(f'  aviso: {caso} {NOME[cls]} medido com fatores diferentes {hs}')
            if v: ts.append(sum(v) / len(v)); hx = hs.pop() if hs else 1
        if not ts:
            print(f'{CHEFE.get(caso, caso):19s} sem vitórias'); continue
        ts.sort(); meio = ts[len(ts) // 2] if len(ts) % 2 else ts[len(ts) // 2 - 1]; alvo = 90 if caso == 'campina6' else 120
        f, fmax, fmin = hx * alvo / meio, hx * 240 / ts[-1], hx * 60 / ts[0]
        nota = ''
        if fmin > fmax: nota = f' · IMPOSSÍVEL: a classe mais lenta leva {ts[-1] / ts[0]:.1f}× a mais rápida (> 4×)'; f = fmax
        elif f > fmax: nota = f' · limitado por 4 min (o meio fica em {meio * fmax / hx:.0f} s)'; f = fmax
        elif f < fmin: nota = f' · limitado por 1 min (o meio fica em {meio * fmin / hx:.0f} s)'; f = fmin
        print(f'{CHEFE.get(caso, caso):19s} medido com fator {hx:g}: tempos {"/".join(f"{t:.0f}" for t in ts)} s → fator {round(f * 20) / 20:.2f}{nota}')


if __name__ == '__main__':
    pasta = sys.argv[1] if len(sys.argv) > 1 else '.'
    d = ler(pasta)
    falhas = caca(d, 'h', 'Caça, Normal') + chefes(d) + caca(d, 'c', 'Campina nível 1, Normal') + caca(d, 'p', 'Pesadelo')
    fatores(d)
    print('\n== Metas ==')
    print('\n'.join('- ' + f for f in falhas) if falhas else 'Todas as metas cumpridas.')
