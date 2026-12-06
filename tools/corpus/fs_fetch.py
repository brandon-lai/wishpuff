import re, json, time, urllib.request, html, os, sys
UA={"User-Agent":"Mozilla/5.0 (research; wishpuff corpus)"}
SEL={
'blow':"861711 403623 867047 727945 198452 825880 187816 215850 382591 656818 585864 573035 863300 406648 382667 826338 488644 671503 242867 558946 803296 204531 812294 432170 166126 240262 875162 831946 128898 370227 618864 272018 533883 533884 533885 533886 720065 720066 720067 177278 689639 20108 718030 170439 152980 554273 259648",
'speech':"805918 369908 257045 863803 852810 778245 778247 778251 778277 778279 341507 434596 411542",
'singing':"770327 770323 746785 770325 521217 338178 574342 500145 245781 322438 405560 256994 442571 853098 403908 759392 816120 625246",
'whisper':"193812 541677 277382 446580 838061 811272 369913 620041 364972 832743 832742 53240 255881 93937",
'shh':"360590 491965 790619 701175 412673 431140 854462 429881 420649 418370 735706 151224 432599 155411 243374 760256 700250",
'cough':"19124 41387 151217 266019 650914 743360 45578 722623 210010",
'laugh':"433921 439667 650912 389594 152997 244526 241505 50917 381375 848268 857085",
'tap':"704862 586923 853727 544371 326728 631822 640365 850807 171424 469297 531501 741035 148901 687140 222510 486110 863267",
'music':"423446 371779 671542 49536 321146 528026 426916 74504 863199",
'wind':"138294 809835 772663 339943 17339 721326 787541 215952 664252 655510",
'fan':"336387 437343 572941 345230 170870 761929 553745 410290 34389 198436 861015 370742 608940 651209 483573 235509 573034 625224 776264",
'room_loud':"394678 488055 474740 342368 504900 736754 478137 407195 516435 99632 823831 509950 437461 482990",
'room_quiet':"146435 744447 454170 637808 451104 579571 565536 569010 329569 427838 329533 641306 837886 164735 735342 751329",
}
meta={}
if os.path.exists('meta/fs_meta.json'): meta=json.load(open('meta/fs_meta.json'))
os.makedirs('raw/fs',exist_ok=True)
for cat,ids in SEL.items():
    for sid in ids.split():
        if sid in meta and os.path.exists(f'raw/fs/{sid}.mp3'): continue
        try:
            s=urllib.request.urlopen(urllib.request.Request(f'https://freesound.org/s/{sid}/',headers=UA),timeout=30)
            url=s.geturl(); s=s.read().decode('utf8','replace')
        except Exception as e:
            print('ERR',sid,e); continue
        lic=re.search(r'href="(https?://creativecommons.org/[^"]+)"',s)
        desc=re.search(r'<div id="soundDescriptionSection"[^>]*>(.*?)</div>',s,re.S) or re.search(r'class="[^"]*sound-description[^"]*"[^>]*>(.*?)</div>',s,re.S)
        title=re.search(r'data-title="([^"]*)"',s)
        user=re.search(r'data-username="([^"]*)"',s)
        mp3=re.search(r'data-mp3="([^"]*)"',s)
        tags=re.findall(r'href="/browse/tags/([^/"]+)/"',s)
        d=dict(id=sid,cat=cat,url=url,title=html.unescape(title.group(1)) if title else '',user=user.group(1) if user else '',
               license=lic.group(1) if lic else None,desc=re.sub(r'<[^>]+>',' ',html.unescape(desc.group(1))).strip()[:600] if desc else '',tags=sorted(set(tags))[:20])
        if mp3:
            hq=mp3.group(1).replace('-lq.mp3','-hq.mp3')
            try:
                open(f'raw/fs/{sid}.mp3','wb').write(urllib.request.urlopen(urllib.request.Request(hq,headers=UA),timeout=60).read())
                d['preview']=hq
            except Exception as e: print('DLERR',sid,e)
        meta[sid]=d
        json.dump(meta,open('meta/fs_meta.json','w'),indent=1)
        time.sleep(0.5)
    print(cat,'done',flush=True)
