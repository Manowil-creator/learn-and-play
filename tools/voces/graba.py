"""Graba las frases de textos.json que falten. Uso: python graba.py textos.json carpeta_modelos carpeta_salida [turno/total]
Voces: Supertonic 3 (sherpa-onnx) para el español y Kokoro 82M para el inglés británico. Todo se hace en este ordenador: no se envía nada.
pip install sherpa-onnx kokoro-onnx numpy, y ffmpeg con libopus   ·   de dónde se bajan los modelos: README.md de esta carpeta"""
import sys, os, json, re, glob, subprocess
import numpy as np

SID = {'vera': 1, 'hugo': 5}            # de las diez de Supertonic, las que distinguen la z de la s
KOKORO = {'emma': ('bf_emma', .92)}  # la velocidad se baja después de grabar: por debajo de 1, Kokoro alarga la última consonante («cat» sonaba «cat-er»)
HZ, KBPS = 24000, 12

textos, modelos, salida = sys.argv[1:4]
turno, total = map(int, (sys.argv[4] if len(sys.argv) > 4 else '0/1').split('/'))
T = json.load(open(textos)); os.makedirs(salida, exist_ok=True)

def huella(voz, n):  # la misma cuenta que huellaVoz en js/habla.js
    h = 0x811c9dc5
    b = (voz + '|' + n).encode('utf-16-le')
    for i in range(0, len(b), 2): h = ((h ^ (b[i] | b[i + 1] << 8)) * 0x01000193) & 0xffffffff
    h ^= h >> 15; h = (h * 0x2c1b3c6d) & 0xffffffff; h ^= h >> 12
    s = ''
    while h: s = '0123456789abcdefghijklmnopqrstuvwxyz'[h % 36] + s; h //= 36
    return s or '0'

_es = _en = None
def supertonic(t, sid):
    global _es
    import sherpa_onnx as so
    if _es is None:
        d = glob.glob(modelos + '/sherpa-onnx-supertonic*/')[0]
        _es = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(num_threads=1, supertonic=so.OfflineTtsSupertonicModelConfig(
            duration_predictor=d + 'duration_predictor.int8.onnx', text_encoder=d + 'text_encoder.int8.onnx', vector_estimator=d + 'vector_estimator.int8.onnx',
            vocoder=d + 'vocoder.int8.onnx', tts_json=d + 'tts.json', unicode_indexer=d + 'unicode_indexer.bin', voice_style=d + 'voice.bin'))))
    g = so.GenerationConfig(); g.sid = sid; g.num_steps = 8; g.speed = .95; g.extra = {'lang': 'es'}
    a = _es.generate(t, g); return np.array(a.samples, dtype='f'), a.sample_rate
# Kokoro se entrenó con un solo signo para estos sonidos, y espeak da dos
FONEMAS = [('əʊ', 'Q'), ('eɪ', 'A'), ('aɪ', 'I'), ('aʊ', 'W'), ('ɔɪ', 'Y'), ('tʃ', 'ʧ'), ('dʒ', 'ʤ'), ('eə', 'ɛː'), ('ɛə', 'ɛː'), ('iə', 'ɪə')]
# «I am» pegado sonaba «yem», y los nombres españoles, a la inglesa («Ana», «honour»)
ARREGLA = [('Iɐm', 'I am'), ('ˈɑːnə(ɹ(?= ))?', 'ˈanə'), ('ˈiːvə(ɹ(?= ))?', 'ˈɛvə')]
def fonemas(t):
    f = _en.tokenizer.phonemize(t, 'en-gb')
    for a, b in FONEMAS: f = f.replace(a, b)
    for a, b in ARREGLA: f = re.sub(a, b, f)
    return f if f.endswith('?') else f.rstrip('.! ')   # el punto final alarga la última consonante
def kokoro(t, voz):
    global _en
    from kokoro_onnx import Kokoro
    if _en is None:
        import onnxruntime as ort   # un solo hilo: van varios procesos a la vez
        o = ort.SessionOptions(); o.intra_op_num_threads = 1
        _en = Kokoro.from_session(ort.InferenceSession(modelos + '/kokoro-v1.0.onnx', o, providers=['CPUExecutionProvider']), modelos + '/voices.bin')
    v, vel = KOKORO[voz]; trozos = [x.strip(' ,') for x in re.split(r'…| , |^, | ,$', t)]; trozos = [x for x in trozos if re.search(r'\w', x)]
    if t.rstrip().endswith('?') and not trozos[-1].endswith('?'): trozos[-1] += '?'
    l = []
    for x in trozos:   # el hueco es un silencio de verdad: seguido, «I … him» sonaba «ice him»
        a, r = _en.create(PORTADORA + ': ' + fonemas(x) + '.', voice=v, speed=1, lang='en-gb', is_phonemes=True) if len(x.split()) < 3 else (None, 0)
        a = tras_pausa(np.asarray(a, 'f').ravel(), r) if r else None
        if a is None: a, r = _en.create(fonemas(x), voice=v, speed=1, lang='en-gb', is_phonemes=True); a = np.asarray(a, 'f').ravel()
        l += [np.zeros(int(r * .32), 'f'), recorta(a, r, .004)] if l else [recorta(a, r, .004)]
    return np.frombuffer(subprocess.run(f'ffmpeg -v error -f f32le -ar {r} -ac 1 -i - -filter:a atempo={vel} -f f32le -ar {r} -'.split(), input=np.concatenate(l).astype('f').tobytes(), capture_output=True, check=True).stdout, 'f').copy(), r

# Kokoro dice mal las palabras sueltas («cake» sonaba «take»). Se graban al final de una frase larga y se cortan por la pausa de los dos puntos
PORTADORA = 'plˈiːz lˈɪsən, ænd ðˈɛn ɹᵻpˈiːt ðə wˈɜːd wɪð mˌiː'
def tras_pausa(a, r):
    h = int(r * .005); q = np.sqrt(np.convolve(a ** 2, np.ones(h * 3) / (h * 3), 'same'))[::h]; q = q < q.max() * .04; k = np.where(~q)[0]; corte = None; i = k[0]
    while i < k[-1]:
        z = i
        while q[z]: z += 1
        if z - i >= 26: corte = max(i + (z - i) // 2, z - 30)   # desde dentro de la pausa, para no comerse una f o una h suaves
        i = z + 1
    return None if corte is None else a[corte * h:]

def recorta(a, r, suelo=.01):
    h = int(r * .005); e = np.sqrt(np.convolve(a ** 2, np.ones(h) / h, 'same'))[::h]
    k = np.where(e > e.max() * suelo)[0]; i = max(0, k[0] * h - int(.02 * r)); j = min(len(a), (k[-1] + 1) * h + int(.05 * r))
    a = a[i:j].copy(); f = int(.008 * r); a[:f] *= np.linspace(0, 1, f); a[-f:] *= np.linspace(1, 0, f); return a
def a24(a, r):
    if r == HZ: return a
    n = len(a); m = int(n * HZ / r); F = np.fft.rfft(a, n); return np.fft.irfft(F[:m // 2 + 1], m) * (m / n)   # remuestreo sin eco
def nivel(a):
    v = np.abs(a); rms = np.sqrt(np.mean(a[v > v.max() * .05] ** 2)); g = min(.11 / rms, .89 / v.max()); return a * g
def dice(voz, t):
    f = (lambda: supertonic(t, SID[voz])) if voz in SID else (lambda: kokoro(t, voz))
    letras = len(re.sub(r'[^\w]', '', t)); mejor = None
    for _ in range(4 if voz in SID else 1):   # Kokoro siempre da lo mismo; en las otras, si sale con una duración rara (se ha comido algo o se ha enrollado), otra vez
        a, r = f(); a = nivel(a24(recorta(np.asarray(a, dtype='f'), r, .01 if voz in SID else .004), r)); d = len(a) / HZ; esp = .25 + letras / 15.5
        raro = max(d / esp, esp / d)
        if mejor is None or raro < mejor[0]: mejor = (raro, a)
        if raro < 1.7: break
    return mejor[1]

# Opus sin el envoltorio Ogg: cada paquete con su tamaño delante (lo lee paquetes() en js/speech.js)
def opus(a):
    b = subprocess.run(f'ffmpeg -v error -f s16le -ar {HZ} -ac 1 -i - -c:a libopus -b:a {KBPS}k -vbr on -application voip -frame_duration 60 -compression_level 10 -f ogg -'.split(),
        input=(np.clip(a, -1, 1) * 32767).astype('<i2').tobytes(), capture_output=True, check=True).stdout
    l, i, resto = [], 0, b''
    while i < len(b):
        n = b[i + 26]; tam = b[i + 27:i + 27 + n]; i += 27 + n
        for t in tam:
            resto += b[i:i + t]; i += t
            if t < 255: l.append(resto); resto = b''
    return b''.join((bytes([len(p)]) if len(p) < 252 else bytes([252 + (len(p) & 3), (len(p) - 252 - (len(p) & 3)) // 4])) + p for p in l[2:])   # los dos primeros son la cabecera

# Palabras inglesas dentro de una frase en español: las dice Emma. Las que valen en los dos idiomas van con la de al lado
pal = lambda t: re.findall(r"[^\W\d_]+(?:['’][^\W\d_]+)*", t.lower())
ING = {w for c in T.get('emma', {}).values() for w in pal(c['t'])} | set('he she it they we you i has does do did is are am don\'t doesn\'t isn\'t aren\'t can\'t must should'.split())
ESP = {w for v in SID for c in T.get(v, {}).values() if not c.get('mezcla') for w in pal(c['t'])} | set('es son una uno el la los las de del al y o va van lleva usa usan con para que se ha dicho dice verbo delante plural solo otra otras acaba acaban igual pasado negar preguntar'.split())
# Con estas no hay duda, esté donde esté cada una
SOLO_ES = set('es son usa el la las los lo en del de que con y se al para por acaba pasado verbo delante frase muy voy tomo uno una unos casa familia quiere decir o no s e g x plan me un primero dicho estoy guardar gusta nunca'.split())
SOLO_EN = set("is are am an have has got there he she it they we you his i'm i'd i'll will so go went ate eat clear small big boil play can fish box boxes bigger better worse i blue jump do on of and to when in ing er est th ly ty teen trophy boxs man subjects stockings".split())
def tramos(t):
    W = re.findall(r"[^\W\d_]+(?:['’][^\W\d_]+)*[^\w]*|[\d][^\W]*[^\w]*|[^\w]+", t); m = []
    for w in W:
        p = pal(w); x = p[0] if p else ''; m.append(None if not x else 'es' if x in SOLO_ES else 'en' if x in SOLO_EN or x in ING and x not in ESP else 'es' if x not in ING else '?')
    for i, w in enumerate(W):   # con tilde es español; «has dicho» y «once» (11) también, aunque se escriban como en inglés
        sig = (pal(W[i + 1]) or [''])[0] if i + 1 < len(W) else ''; x = (pal(w) or [''])[0]
        if re.search('[áéíóúñ]', x) or x in ('has', 'he') and re.search('(ado|ido|cho|to)$', sig) or x == 'once' and sig != 'in': m[i] = 'es'
    for i, x in enumerate(m):
        if x == '?': m[i] = 'en' if (i and m[i - 1] == 'en' and not re.search(r'[.:]\s*$', W[i - 1])) or (i + 1 < len(m) and m[i + 1] == 'en' and not re.search(r'[.:]\s*$', W[i])) else 'es'
        elif x is None: m[i] = m[i - 1] if i else 'es'
    r = []
    for w, x in zip(W, m):
        if r and r[-1][0] == x: r[-1][1] += w
        else: r.append([x, w])
    return r

# Nombres y palabras de fuera, escritos como suenan. El nombre de la grabación no cambia: solo lo que lee el modelo español
SUENA = {'jane goodall': 'yein gúdol', 'neil armstrong': 'nil ármstrong', 'newton': 'niúton', 'marie curie': 'marí kiurí', 'graham bell': 'gréiam bel', 'berners lee': 'berners li', 'wright': 'rait', 'parks': 'parcs',
    'apartheid': 'apartjéid', 'cookie': 'cuqui', 'nuit': 'nuí', 'stop': 'estop', 'dj': 'diyéi', 'sándwich': 'sánduich', 'wombat': 'uómbat', 'wallada': 'ualada', 'david y pintó': 'davíd y pintó', 'unicef': 'únicef'}
def suena(t):  # en mayúsculas, el modelo deletrea o cambia las palabras («NO» sonaba «neo»)
    t = re.sub(r'[A-ZÁÉÍÓÚÑÜ]{2,}', lambda m: m[0].lower(), t)
    return re.sub(r'(?<!\w)(' + '|'.join(SUENA) + r')(?!\w)', lambda m: SUENA[m[0].lower()], t, flags=re.I)

def texto(n, t):  # con mayúscula y signos: así entona mejor
    fin = n[-1]; t = re.sub(r'[\s,:.…?!]+$', '', t).strip(); t = t.replace('…', ',')
    if fin == ',': return t + ','
    if fin == '?' and '¿' not in t: t = '¿' + t
    if fin == '!' and '¡' not in t: t = '¡' + t
    return t[0].upper() + t[1:] + fin

if __name__ == '__main__':
    trabajo = []; f = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../voces/indice.json')
    ya = {h for _, l in json.load(open(f))['archivos'] for h in l.split(' ')[::2]} if os.path.exists(f) else set()   # lo que ya va en la app no se repite
    for voz, l in T.items():
        for n, c in l.items():
            h = huella(voz, n); f = f'{salida}/{h}.op'
            if h not in ya and not os.path.exists(f): trabajo.append((voz, n, c, f))
    trabajo.sort(key=lambda x: (x[0] in KOKORO or bool(x[2].get('mezcla')), huella(x[0], x[1])))
    trabajo = trabajo[turno::total]; print(len(trabajo), 'por grabar', flush=True)
    for i, (voz, n, c, f) in enumerate(trabajo):
        t = texto(n, c['t'] if voz in KOKORO or c.get('mezcla') else suena(c['t']))
        if voz in KOKORO: t = t.lstrip('¿¡')
        try:
            if c.get('mezcla') and len(tr := tramos(t)) > 0 and any(x == 'en' for x, _ in tr):
                a = np.concatenate([np.concatenate([dice(voz if x == 'es' else 'emma', w.strip()), np.zeros(int(HZ * .05))]) for x, w in tr if re.search(r'\w', w)])
            else: a = dice(voz, t)
        except Exception as e: print('ERROR', voz, n, repr(e), flush=True); continue
        open(f + '.t', 'wb').write(opus(a)); os.rename(f + '.t', f)
        if i % 200 == 0: print(i, voz, t[:60], flush=True)
