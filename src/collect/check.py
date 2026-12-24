import re,csv,io,sys
P=sys.argv[1]; t=io.open('dating-app-prices-india.html',encoding='utf8').read(); ok=bad=0
for r in csv.DictReader(io.open('assets/dating-apps-india-2026-12.csv',encoding='utf8')):
    if r['type']=='price':
        x=io.open(f"{P}/{r['app']}-ios.html",encoding='utf8').read(); i=x.find('"title":"In-App Purchases"'); c=(r['item as listed on App Store India'] in x[i:i+4000]) and ('₹\xa0'+format(int(r['price INR']),',')) in x[i:i+4000]
    else:
        h=[int(r[f'{k} star']) for k in range(1,6)]; c=f'{100*h[0]/sum(h):.1f}%' in t
    ok+=c; bad+=not c
    if not c: print('BAD',r)
print('data checks',ok,'bad',bad)
