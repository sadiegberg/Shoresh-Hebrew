import json,re
R=json.load(open('../verbs.json')); n=0
end={6:'תי',7:'ת',8:'ת',11:'נו',12:'תם',13:'תן',14:'ו',17:'י',21:'ו',22:'ו',24:'י',25:'ו'}
pre={0:'ל',15:'א',16:'ת',17:'ת',18:'י',19:'ת',20:'נ',21:'ת',22:'י'}
for r in R:
    for k,x in enumerate(r['f']):
        if not x:
            if k not in(0,1,23,24,25): print('MISSING',r['id'],r['en'],k)
            continue
        v,p,t=x; n+=1; e=[]
        if not re.search('[\u05b0-\u05bb]',v): e.append('novowel')
        if k in end and not p.endswith(end[k]): e.append('end')
        if k in pre and not p.startswith(pre[k]): e.append('start')
        if len(t)<2 or re.search('[aeiou]{3}|[bdfghklmnprstvz]{5}',t.replace('*','')): e.append('tr')
        if not re.search('[aeiou]',t): e.append('notr')
        # letter skeleton of niqqud and plain agree
        sk=lambda s:re.sub('[^א-ת]|[וי]','',s)
        if sk(v)!=sk(p): e.append('sk')
        if re.search('[א-ת]ּ[ְ]?$',v) and v[-1]!='ְ' and not re.search('[וה]ּ$',v): e.append('dag')
        if e: print(r['id'],r['en'],k,v,p,t,e)
    if r['f'][16]and r['f'][16][0]!=r['f'][19][0]: print('2m/3f fut differ',r['id'],r['en'],r['f'][16],r['f'][19])
print(n,'forms')
