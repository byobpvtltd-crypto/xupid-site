import re,json,subprocess
from concurrent.futures import ThreadPoolExecutor
R=json.load(open('play.json',encoding='utf8'))
ID=dict(Tinder=547702041,Bumble=930441707,Hinge=595287172,Aisle=1001481078,TrulyMadly=964395424,QuackQuack=1118643347,happn=489185828,OkCupid=338701294,Badoo=351331194,Boo=1498407272,Schmooze=1551217274)
def cu(u): return subprocess.run(['curl','-sL','--max-time','25','-A','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36',u],capture_output=True).stdout.decode('utf8','ignore')
def f(r):
    h=open(r['pkg']+'.html',encoding='utf8').read()
    m=re.search(r'\[\["[\d.]+",[\d.]+\],\[null,((?:\["[\d,]+",\d+\],?){5})\],\["[\d,]+",(\d+)\]',h)
    r['hist']=[int(x) for x in re.findall(r'",(\d+)\]',m[1])] if m else None
    r['iap']=re.findall(r'"([^"]*₹[^"]*per item)"',h)[:1] or re.findall(r'₹[^"<]{0,60}per item',h)[:2]
    x=cu(f"https://apps.apple.com/in/app/id{ID[r['app']]}"); open(r['app']+'-ios.html','w',encoding='utf8').write(x); r['len']=len(x)
    i=x.find('In-App Purchases'); r['ctx']=[re.sub(r'\s+',' ',re.sub('<[^>]+>','|',x[m.start()-140:m.end()+10])) for m in re.finditer(r'₹\s?[\d,.]+',x)][:30]
    return r
with ThreadPoolExecutor(4) as e: R=list(e.map(f,R))
json.dump(R,open('all.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
for r in R:
    h=r['hist']; print(r['app'],h,h and sum(h),r['rating'], '1star %.1f'%(100*h[0]/sum(h)) if h else '',r['iap'],r['len'],len(r['ctx']))
print(json.dumps(R[0]['ctx'],ensure_ascii=False)[:3500])
