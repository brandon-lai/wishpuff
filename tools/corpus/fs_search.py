import re, json, sys, time, urllib.request, urllib.parse, html, os
UA={"User-Agent":"Mozilla/5.0 (research; wishpuff corpus)"}
def get(u):
    for i in range(3):
        try:
            return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30).read().decode('utf8','replace')
        except Exception as e:
            time.sleep(2)
    return ''
Q={
 'blow':["blow microphone","blowing on mic","blow into mic","blowing into microphone","blow phone","blowing candle","blow out candles","blow candles","exhale microphone","puff blow","mic blow","blowing air","candle blow out","blowing out birthday candles","blow on phone","blowing iphone"],
 'speech':["talking","speech male","speech female","conversation","man speaking","woman speaking","reading aloud","counting numbers","speech phone"],
 'singing':["happy birthday singing","happy birthday song","singing voice","humming","a cappella"],
 'whisper':["whisper","whispering","shh","shush"],
 'cough':["cough","coughing"],
 'laugh':["laugh","laughter","giggle"],
 'tap':["tapping phone","phone handling","mic handling","tapping microphone","handling noise","touch screen tap","phone in pocket","tap on mic"],
 'music':["music in room","radio playing","music playing in room","piano","guitar strumming","music from speaker","song playing"],
 'wind':["outdoor wind","wind microphone","wind noise","windy day","wind gust"],
 'fan':["fan","air conditioner","desk fan","hvac","ceiling fan"],
 'room':["restaurant ambience","cafe ambience","quiet room tone","room tone","bedroom ambience","party crowd","living room ambience","kitchen ambience"],
 'breathing':["breathing","breath close","exhale","sigh"],
}
out={}
if os.path.exists('meta/fs_candidates.json'): out=json.load(open('meta/fs_candidates.json'))
for cat,qs in Q.items():
    for q in qs:
        for page in (1,2):
            key=f'{cat}|{q}|{page}'
            if key in out: continue
            u='https://freesound.org/search/?'+urllib.parse.urlencode({'q':q,'page':page})
            s=get(u); res=[]
            for blk in s.split('class="bw-search__result"')[1:]:
                g=lambda a: (re.search(a+r'="([^"]*)"',blk) or [None,None])[1]
                lic=re.search(r'License: ([^"]+)"',blk)
                res.append(dict(id=g('data-sound-id'),user=g('data-username'),title=html.unescape(g('data-title') or ''),dur=float(g('data-duration') or 0),sr=g('data-samplerate'),lic=lic.group(1).strip() if lic else None,mp3=g('data-mp3')))
            out[key]=res
            json.dump(out,open('meta/fs_candidates.json','w'),indent=0)
            time.sleep(0.7)
        print(cat,q,len(out.get(f'{cat}|{q}|1',[])),flush=True)
