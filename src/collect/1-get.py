import re,json,subprocess,sys,html
from concurrent.futures import ThreadPoolExecutor
A=[('Tinder','com.tinder','tinder'),('Bumble','com.bumble.app','bumble dating'),('Hinge','co.hinge.app','hinge dating'),('Aisle','com.aisle.app','aisle dating'),('TrulyMadly','com.trulymadly.android.app','trulymadly'),('QuackQuack','com.quackquack','quackquack'),('happn','com.ftw_and_co.happn','happn'),('OkCupid','com.okcupid.okcupid','okcupid'),('Badoo','com.badoo.mobile','badoo'),('Boo','enterprises.dating.boo','boo dating friends'),('Schmooze','com.schmoozeapps.schmooze','schmooze dating')]
def cu(u): return subprocess.run(['curl','-sL','--max-time','25','-A','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36','-H','Accept-Language: en-IN',u],capture_output=True).stdout.decode('utf8','ignore')
def one(a):
    n,p,q=a; h=cu(f'https://play.google.com/store/apps/details?id={p}&hl=en_IN&gl=IN'); open(p+'.html','w',encoding='utf8').write(h)
    r={'app':n,'pkg':p}
    m=re.search(r'"ratingValue":"([^"]*)","ratingCount":"([^"]*)"',h); r['rating']=m and (round(float(m[1]),2),int(m[2]))
    m=re.search(r'\[\[null,\[null,(\d+)\],',h)
    m=re.search(r'\[null,\[null,(\d+)(?:,[^\]]*)?\],\[null,(\d+)[^\]]*\],\[null,(\d+)[^\]]*\],\[null,(\d+)[^\]]*\],\[null,(\d+)[^\]]*\]\]',h)
    r['hist']=[int(x) for x in m.groups()] if m else None
    # raw hist fallback sample
    i=h.find(str(r['rating'][1])) if r['rating'] else -1
    r['iap']=re.findall(r'₹[0-9,.]+(?: – ₹[0-9,.]+)? per item',h)[:1]
    m=re.search(r'"([\d,]+\+)",\d+,(\d+),"([^"]*)"',h); r['installs']=m and m.groups()
    m=re.search(r'Updated on</div><div[^>]*>([^<]*)',h); r['updated']=m and m[1]
    s=json.loads(cu(f'https://itunes.apple.com/search?term={q.replace(" ","+")}&country=in&entity=software&limit=5') or '{}')
    r['ios']=[(x['trackName'],x['trackId'],round(x.get('averageUserRating',0),2),x.get('userRatingCount'),x['sellerName']) for x in s.get('results',[])][:3]
    return r
with ThreadPoolExecutor(4) as e: R=list(e.map(one,A))
json.dump(R,open('play.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
for r in R: print(json.dumps(r,ensure_ascii=False))
