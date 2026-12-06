"""Build the corpus manifest and the source-grouped split. Deterministic."""
import json, csv, os, hashlib, glob
m=json.load(open('meta/fs_meta.json'))
# Curation after reading each clip's own description (see notes column).
RECAT={
 # wind on the mic, not a mouth: outdoor/vent wind category
 '382591':'wind','20108':'wind','718030':'wind','170439':'wind','152980':'wind','554273':'wind','259648':'wind',
 # candle blown at a distance from the recorder
 '656818':'blow_far','585864':'blow_close','573035':'blow_far','863300':'blow_far','406648':'blow_far','382667':'blow_far',
 '488644':'blow_far','242867':'blow_far','558946':'blow_far','166126':'blow_far',
}
DROP={'826338':'spliced with a synthetic flicker','204531':'candle in a breeze, no breath','240262':'compressed-air can, not a person',
 '370227':'lens blower, not a person','533883':'trumpet','533884':'trumpet','533885':'trumpet','533886':'trumpet',
 '853727':'synthesised click','640365':'homemade synthetic keypress','760256':'mixed with another recording',
 '381375':'crowd in a hall, not near a phone'}
LIC={'http://creativecommons.org/publicdomain/zero/1.0/':'CC0-1.0','https://creativecommons.org/licenses/by/4.0/':'CC-BY-4.0',
     'http://creativecommons.org/licenses/by/3.0/':'CC-BY-3.0','https://creativecommons.org/licenses/by/3.0/':'CC-BY-3.0','http://creativecommons.org/licenses/by/4.0/':'CC-BY-4.0'}
rows=[]
for sid,v in m.items():
    if sid in DROP or not os.path.exists(f'raw/fs/{sid}.mp3'): continue
    lic=LIC.get(v.get('license') or '', None)
    if not lic: print('skip licence',sid,v.get('license')); continue
    cat=RECAT.get(sid, v['cat'])
    if cat=='blow': cat='blow_close'
    user=v['url'].split('/')[4]
    rows.append(dict(id='fs'+sid,file=f'raw/fs/{sid}.mp3',category=cat,group='fs:'+user,source='Freesound',
        author=user,title=v['title'],license=lic,url=v['url'],synthetic='no'))
# Coswara: recorded by participants on their own devices through a web page.
for d in sorted(glob.glob('raw/coswara/20200424/*/')):
    pid=d.rstrip('/').split('/')[-1]
    for f,cat in [('breathing-deep','breath_deep'),('breathing-shallow','breath_shallow'),('cough-heavy','cough'),
                  ('counting-normal','speech'),('counting-fast','speech'),('vowel-a','vowel'),('vowel-o','vowel')]:
        p=f'{d}{f}.wav'
        if os.path.exists(p) and os.path.getsize(p)>20000:
            rows.append(dict(id=f'cw{pid[:6]}-{f}',file=p,category=cat,group='coswara:'+pid,source='Coswara (IISc LEAP Lab)',
                author='Coswara participant '+pid[:6],title=f,license='CC-BY-4.0',url='https://github.com/iiscleap/Coswara-Data',synthetic='no'))
for f in sorted(glob.glob('raw/say/*.aiff')):
    n=os.path.basename(f)[:-5]
    rows.append(dict(id='say-'+n,file=f,category='speech',group='say:'+n,source='macOS say',author='Apple TTS voice',
        title='Make a wish / Happy birthday sentence',license='own output',url='',synthetic='yes'))
# Split by group, before any scoring: greedy towards 50/30/20 per category.
H=lambda g: hashlib.sha256(('wishpuff-split-v1:'+g).encode()).hexdigest()
target={'tune':.5,'test':.3,'reserve':.2}
assign={}
cats={}
for r in rows: cats.setdefault(r['category'],set()).add(r['group'])
for cat in sorted(cats,key=lambda c:len(cats[c])):
    gs=sorted(cats[cat],key=H)
    cnt={k:0 for k in target}
    for g in gs:
        if g in assign: cnt[assign[g]]+=1
    for g in gs:
        if g in assign: continue
        tot=sum(cnt.values())+1
        k=max(target,key=lambda k:(target[k]*tot-cnt[k], target[k]))
        assign[g]=k; cnt[k]+=1
for r in rows: r['split']=assign[r['group']]
rows.sort(key=lambda r:(r['category'],r['split'],r['id']))
with open('meta/manifest.csv','w',newline='') as fh:
    w=csv.DictWriter(fh,fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
from collections import Counter
c=Counter((r['category'],r['split']) for r in rows)
for cat in sorted(cats): print(f"{cat:15s}",' '.join(f"{k}={c[(cat,k)]}" for k in target), ' groups',len(cats[cat]))
json.dump(DROP,open('meta/dropped.json','w'),indent=1)
