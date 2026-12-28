import json,sys
R={r['id']:r for r in json.load(open('../verbs.json'))}
for i in map(int,sys.argv[1:]):
    r=R[i]; print(i,r['en'],r['r'],'/'.join(f"{x[1]} {x[2]}".replace('*','.') if x else '-' for x in r['f']))
