import re,json,collections,difflib,os
D=os.path.dirname(os.path.abspath(__file__))
TAGS=['V;NFIN','V.MSDR','V;SG;PRS;MASC','V;SG;PRS;FEM','V;PL;PRS;MASC','V;PL;PRS;FEM',
'V;1;SG;PST','V;2;SG;PST;MASC','V;2;SG;PST;FEM','V;3;SG;PST;MASC','V;3;SG;PST;FEM','V;1;PL;PST','V;2;PL;PST;MASC','V;2;PL;PST;FEM','V;3;PL;PST',
'V;1;SG;FUT','V;2;SG;FUT;MASC','V;2;SG;FUT;FEM','V;3;SG;FUT;MASC','V;3;SG;FUT;FEM','V;1;PL;FUT','V;2;PL;FUT;MASC','V;3;PL;FUT;MASC',
'V;2;SG;IMP;MASC','V;2;SG;IMP;FEM','V;2;PL;IMP;MASC']
def load(f):
    L=collections.OrderedDict()
    for l in open(f'{D}/{f}',encoding='utf8'):
        p=l.rstrip('\n').split('\t')
        if len(p)==3 and p[2].startswith('V'): L.setdefault(p[0],{}).setdefault(p[2],[]).append(p[1])
    return L
SH,DG,SHIN,SIN='\u05b0','\u05bc','\u05c1','\u05c2'
HI,TS,SE,PA,KA,HO,KU='\u05b4','\u05b5','\u05b6','\u05b7','\u05b8','\u05b9','\u05bb'
HS,HP,HK='\u05b1','\u05b2','\u05b3'
VOW={HI:'i',TS:'e',SE:'e',PA:'a',KA:'a',HO:'o',KU:'u',HS:'e',HP:'a',HK:'o'}
FIN=dict(zip('כמנפצ','ךםןףץ')); UNF={v:k for k,v in FIN.items()}
def letters(w):
    out=[]
    for c in w:
        if '\u05d0'<=c<='\u05ea': out.append([c,set()])
        elif out: out[-1][1].add(c)
    return out
def order(w):  # canonical mark order: shin dot, dagesh, vowel
    o=[SHIN,SIN,DG]
    return ''.join(c+''.join(sorted(m,key=lambda x:(o.index(x) if x in o else 9,x))) for c,m in letters(w))
def finals(w):
    L=letters(w); s=[]
    for i,(c,m) in enumerate(L):
        c=UNF.get(c,c)
        if i==len(L)-1 and c in FIN: 
            c=FIN[c]
            if c=='ך' and not(m&set(VOW)): m=m|{SH}
            elif c!='ך': m=m-{SH}
        s.append(c+''.join(m))
    return order(''.join(s))
raw=load('heb_voc.tsv'); V={}
for i,(k,f) in enumerate(raw.items()): V[i]={t:order(f[t][0]) if t in f else '' for t in TAGS}
name=list(raw)
# source fixes
for i in V:
    for t in TAGS: V[i][t]=re.sub('^תּ(?=[א-ת]ְי)','תִּ',V[i][t])
V[202]['V;NFIN']=''
V[768].update({TAGS[0]:order('לָקַחַת'),TAGS[23]:order('קַח'),TAGS[24]:order('קְחִי'),TAGS[25]:order('קְחוּ')})
byl={k:i for i,k in enumerate(name)}
def L(src): return V[byl[src]]
def mk(src,*subs,**over):
    r={}
    for t,f in L(src).items():
        x=''.join(UNF.get(c,c) for c in f)
        for a,b in subs: x=re.sub(order(a) if not any(q in a for q in '([?') else a,b,x)
        if t=='V;1;PL;PST': x=re.sub('נְנוּ$','נּוּ',order(x))
        r[t]=finals(x) if x else ''
        if x and t in('V;PL;PRS;MASC','V;2;PL;PST;MASC'): r[t]=re.sub('.$','ם',r[t].rstrip('\u05b0'))
    for k,v in over.items(): r[{'inf':TAGS[0],'msdr':TAGS[1],'i1':TAGS[23],'i2':TAGS[24],'i3':TAGS[25]}[k]]=order(v) if v else ''
    return r
A=[
('* travel, go (by vehicle)',mk('נָגַע',('ג','ס'),inf='לִנְסֹעַ',i1='סַע',i2='סְעִי',i3='סְעוּ')),
('* go for a walk, hike, travel',mk('צִיֵּר',('צ','ט'),('ר','ל'))),
('* get married',mk('הִתְעַצֵּל',('ע','ח'),('צ','ת'),('ל(?!ְה)','נ'))),
('* be interested in',mk('הִתְאַרְגֵּן',('ר','נ'),('א(?!ֶת)','ע'),('גּ?','י'))),
('* change, replace, switch',mk('הֶחְלִיט',('ט','פ'))),
('* hold',mk('הֶחְזִיר',('ר','ק'))),
('* mean, intend',mk('הִתְקַבֵּל',('ל(?!ְה)','נ'),('ב','ו'),('ק','כּ'),msdr='')),
('* leave (something)',mk('הִרְחִיק',('ר','שׁ'),('ח','א'),('ק','ר'))),
('* need, have to',mk('הִצְטָרֵף',('פ','כ'))),
('* earn, profit',mk('הִצְלִיחַ',('צְל','רְו'),msdr='')),
('* turn around, wander around',mk('הִתְבּוֹדֵד',('תְבּ','סְתּ'),('ד','ב'))),
('* deliberate, hesitate',mk('הִתְלַבֵּשׁ',('שׁ','ט'))),
('* solve',mk('פָּגַשׁ',('ג','ת'),('שׁ','ר'),msdr='פִּתְרוֹן')),
('enlist, be drafted',mk('הִתְעַצֵּל',('ע','גּ'),('צ','י'),('ל(?!ְה)','ס'),msdr='')),
('* continue',mk('הִשְׁלִיךְ',('שְׁל','מְשׁ'),msdr='הֶמְשֵׁךְ')),
('* record',mk('הִדְלִיק',('ק','ט'),('ד','ק'))),
('* hope',mk('חִכָּה',('ח','ק'),('כ','ו'),msdr='')),
('* manage in time, be enough',mk('הִסְמִיק',('סְמ','סְפּ'),msdr='')),
('* present, introduce',mk('הִצִּיל',('ל(?!ְה)','ג'))),
('* serve (food), submit',mk('הִכִּיר',('כ','ג'),('ר','שׁ'),msdr='הַגָּשָׁה')),
('* print',mk('הִדְלִיק',('דְל','דְפּ'),('ק','ס'))),
('* get along, manage',mk('הִסְתַּגֵּר',('ג','ד'))),
('invest',mk('הִשְׁפִּיעַ',('פּ','ק'))),
('* plan',mk('תִּרְגֵּם',('(?<!^)מ','נ'),('רְגּ','כְנ'),msdr='תִּכְנוּן')),
('* rent, hire',mk('שָׁבַר',('שׁ','שׂ'),('ב','כ'),msdr='')),
('rent out',mk('הִזְכִּיר',('ז','שׂ'),msdr='')),
('move away, get farther',mk('הִתְרַחֵץ',('צ','ק'))),
('employ, keep busy',mk('הֶעֱמִיק',('(ע[ֱֲ])מ','\\1ס'))),
('* get healthy, recover',mk('הִקְרִיא',('ק','ב'),msdr='')),
('* get annoyed',mk('הִתְאַרְגֵּן',('ר','צ'),('א(?!ֶת)','ע'),('ג','ב'))),
]
def fix(i,**o):
    K=dict(inf=0,msdr=1,i1=23,i2=24,i3=25)
    for k,v in o.items(): V[i][TAGS[K[k]]]=order(v) if v else ''
def full(s): return dict(zip(TAGS,[order(x) if x!='-' else '' for x in s.split()]))
A+=[
('* be born',full('לְהִוָּלֵד - נוֹלָד נוֹלֶדֶת נוֹלָדִים נוֹלָדוֹת נוֹלַדְתִּי נוֹלַדְתָּ נוֹלַדְתְּ נוֹלַד נוֹלְדָה נוֹלַדְנוּ נוֹלַדְתֶּם נוֹלַדְתֶּן נוֹלְדוּ אֶוָּלֵד תִּוָּלֵד תִּוָּלְדִי יִוָּלֵד תִּוָּלֵד נִוָּלֵד תִּוָּלְדוּ יִוָּלְדוּ הִוָּלֵד הִוָּלְדִי הִוָּלְדוּ')),
('* fall asleep',full('לְהֵרָדֵם הֵרָדְמוּת נִרְדָּם נִרְדֶּמֶת נִרְדָּמִים נִרְדָּמוֹת נִרְדַּמְתִּי נִרְדַּמְתָּ נִרְדַּמְתְּ נִרְדַּם נִרְדְּמָה נִרְדַּמְנוּ נִרְדַּמְתֶּם נִרְדַּמְתֶּן נִרְדְּמוּ אֵרָדֵם תֵּרָדֵם תֵּרָדְמִי יֵרָדֵם תֵּרָדֵם נֵרָדֵם תֵּרָדְמוּ יֵרָדְמוּ הֵרָדֵם הֵרָדְמִי הֵרָדְמוּ')),
]
G={}
A.append(('* celebrate',mk('חָפַר',('פ','ג'),('ר','ג'))))
A+=[
('* race, compete',full('לְהִתְחָרוֹת הִתְחָרוּת מִתְחָרֶה מִתְחָרָה מִתְחָרִים מִתְחָרוֹת הִתְחָרֵיתִי הִתְחָרֵיתָ הִתְחָרֵית הִתְחָרָה הִתְחָרְתָה הִתְחָרֵינוּ הִתְחָרֵיתֶם הִתְחָרֵיתֶן הִתְחָרוּ אֶתְחָרֶה תִּתְחָרֶה תִּתְחָרִי יִתְחָרֶה תִּתְחָרֶה נִתְחָרֶה תִּתְחָרוּ יִתְחָרוּ הִתְחָרֵה הִתְחָרִי הִתְחָרוּ')),
('* surf',full('לִגְלֹשׁ גְּלִישָׁה גּוֹלֵשׁ גּוֹלֶשֶׁת גּוֹלְשִׁים גּוֹלְשׁוֹת גָּלַשְׁתִּי גָּלַשְׁתָּ גָּלַשְׁתְּ גָּלַשׁ גָּלְשָׁה גָּלַשְׁנוּ גְּלַשְׁתֶּם גְּלַשְׁתֶּן גָּלְשׁוּ אֶגְלֹשׁ תִּגְלֹשׁ תִּגְלְשִׁי יִגְלֹשׁ תִּגְלֹשׁ נִגְלֹשׁ תִּגְלְשׁוּ יִגְלְשׁוּ גְּלֹשׁ גִּלְשִׁי גִּלְשׁוּ')),
('* jump',full('לִקְפֹּץ קְפִיצָה קוֹפֵץ קוֹפֶצֶת קוֹפְצִים קוֹפְצוֹת קָפַצְתִּי קָפַצְתָּ קָפַצְתְּ קָפַץ קָפְצָה קָפַצְנוּ קְפַצְתֶּם קְפַצְתֶּן קָפְצוּ אֶקְפֹּץ תִּקְפֹּץ תִּקְפְּצִי יִקְפֹּץ תִּקְפֹּץ נִקְפֹּץ תִּקְפְּצוּ יִקְפְּצוּ קְפֹץ קִפְצִי קִפְצוּ')),
]
V[860]=mk('נָשַׁם',('מ','כ'))
fix(8,msdr='בִּטּוּי'); fix(36,msdr='דִּכּוּי'); fix(239,msdr='נִבּוּי'); fix(322,msdr='רִפּוּי')
fix(332,msdr='רִקּוּד'); fix(834,inf='לֵהָנוֹת'); fix(742,inf='לִיצֹר',i1='',i2='',i3='')
fix(432,msdr='גְּאֻלָּה'); fix(844,inf='לָגַעַת',i1='גַּע',i2='גְּעִי',i3='גְּעוּ'); fix(748,msdr='שֵׁנָה')
fix(171,msdr='תְּזוּזָה'); fix(18,msdr='בְּדָיָה'); fix(1022,msdr='שִׂנְאָה'); fix(257,inf='לִנְבֹּחַ')
fix(849,inf='לָטַעַת'); fix(846,msdr='מְנוּחָה')
for m in re.finditer(r'(\d+)(\*?) ([^|\n]+)',open(f'{D}/glosses.txt',encoding='utf8').read()): G[int(m[1])]=(bool(m[2]),m[3])
for n,(g,f) in enumerate(A): V[2000+n]=f; G[2000+n]=(g[0]=='*',g.lstrip('* '))
for k in(801,699,861,843,758,855,842): G.pop(k,None)

def binyan(f):
    l,p,inf=f[TAGS[9]],f[TAGS[2]] ,f[TAGS[0]]
    if l[0]=='ה':
        if re.match('הֻ|הוּ',l): return "huf'al"
        if p.startswith('מְ'): return "pi'el"
        if p.startswith('מִ'): return "hitpa'el"
        if p.startswith('מ'): return "hif'il"
    if l[0]=='נ' and (inf.startswith('לְה') or p[:1]=='נ' and re.match('נִ|נֶ|נַ',p)): return "nif'al"
    if p.startswith('מְ') and not inf and re.search('^.[ּׁׂ]*[ֹֻ]',l): return "pu'al"
    if p.startswith('מְ') and inf.startswith('לְ') : return "pi'el"
    return "pa'al"
ROOT={261:'מסס',536:'שחה',546:'שוח',658:'יצע',91:'כון',94:'לון',112:'עור',128:'רום',124:'קום',336:'רום',762:'כון',289:'עור',236:'מוט',355:'שוט',98:'מדד',627:'פוץ',0:'אבטח',5:'אוץ',15:'בוא',58:'נסע',72:'נקף',135:'סבב',186:'חיה',223:'מות',511:'יצע',512:'יצת',571:'גרש',610:'נתר',614:'גנן',617:'חלל',619:'יטב',620:'ימן',621:'ינק',628:'פרר',629:'צלל',631:'קלל',635:'רעע',129:'אטט',136:'עזז',477:'נטה',482:'נכה',656:'נכה',659:'ראה',815:'יצב',829:'נשא',830:'נתן',794:'נטל',467:'זעזע',2030:'ילד',2008:'צרך',242:'נגש',801:'נכר',791:'היה',435:'גזז',1024:'שוש',424:'בוש',548:'נשג',618:'טוב',152:'תפל',130:'בוא',471:'יזע',476:'טנף',474:'טגן',475:'טהר',667:'אוץ',611:'אוץ',668:'אור',670:'יטב',673:'יצא',672:'סבב',235:'מקש',699:'חגג'}
def root(i,f,b):
    if i in ROOT: r=ROOT[i]
    else:
        l=f[TAGS[9]]; Ls=letters(l); inf=letters(f[TAGS[0]]); c=[UNF.get(x,x) for x,_ in Ls]
        mater=[not m and x in 'וי' or x=='ו' and (m=={HO} or m=={DG}) and not(j and Ls[j-1][1]&set(VOW)) for j,(x,m) in enumerate(Ls)]
        if b=="pa'al":
            if len(c)==2: c=[c[0],(inf[2][0] if len(inf)==4 and inf[2][0] in 'וי' else 'ו'),c[1]]
        elif b in("pi'el","pu'al"): c=[x for x,m in zip(c,mater) if not m]
        elif b=="hitpa'el":
            if c[1]=='ת': c=[x for x,m in zip(c[2:],mater[2:]) if not m]
            elif c[2] in 'תטד': c=[x for x,m in zip([c[1]]+c[3:],[False]+mater[3:]) if not m]
            else: c=c[1:]
        elif b in("hif'il","huf'al"):
            two=Ls[1][0]=='ו' and mater[1]
            d=[x for x,m in zip(c[1:],mater[1:]) if not m]
            if two: d=(['י']+d) if len(d)==2 and b=="hif'il" else [d[0],'ו',d[1]] if i in(669,671,674,675) else ['י']+d
            elif len(d)==2: d=(['נ']+d) if DG in Ls[1][1] else [d[0],'ו',d[1]]
            c=d
            if i==131: c=list('בינ')
        else:
            d=[x for x,m in zip(c[1:],mater[1:]) if not m]
            if len(d)==2: d=(['י'] if Ls[1][0]=='ו' else ['נ'])+d
            c=d
        r=''.join(c)
    r=''.join(UNF.get(x,x) for x in r)
    return r[:-1]+FIN.get(r[-1],r[-1])

CON=dict(zip('אבגדהוזחטיכלמנסעפצקרשת',["'",'v','g','d','h','v','z','ch','t','y','ch','l','m','n','s',"'",'f','tz','k','r','sh','t']))
def translit(w,tag,b):
    Ls=letters(w); n=len(Ls); syl=[]; cur=''  # list of [text, vowel?]
    out=[] # tokens: (str,isvowel)
    for j,(c,m) in enumerate(Ls):
        c=UNF.get(c,c); v=next((x for x in m if x in VOW),None); prev=Ls[j-1][1] if j else set()
        pv=bool(prev&set(VOW))
        if c=='ו' and v is None and DG in m and not pv and j: out.append(('u',1)); continue
        if c=='ו' and v==HO and DG not in m and not pv and j and SH not in prev: out.append(('o',1)); continue
        if c=='י' and not m and pv and j and prev&{HI,TS,SE}: continue
        if c=='ו' and not m and pv and prev&{HO}: continue
        if c in 'אע' and not v:
            q=Ls[j+1] if j+1<n else None
            if not(q and q[0]=='ו' and ((HO in q[1]) or (q[1]=={DG})) and not(pv and c=='א' and 0)): continue
            out.append(("'",0) if j else ('',0)); continue
        if c=='א' and j and not v: continue
        if c=='ה' and j==n-1 and DG not in m and not v: continue
        k=CON[c]
        if DG in m: k={'ב':'b','כ':'k','פ':'p'}.get(c,k)
        if c=='ש' and SIN in m: k='s'
        nxt=Ls[j+1] if j+1<n else None
        if j==n-1 and v==PA and c in 'חעה' and out and out[-1][1]:
            out.append(('a',2)); 
            if c=='ח': out.append(('ch',0))
            if c=='ה': out.append(('h',0))
            continue
        if k=="'" and (j==0): k=''
        if k: out.append((k,0))
        if v: 
            out.append((VOW[v],1))
        elif SH in m and nxt:
            say=False
            if j==0: say= c in 'מנלרי' or nxt[0] in 'אעה' or (tag.endswith('NFIN')) or ('FUT' in tag)
            elif SH in prev: say=True
            elif UNF.get(nxt[0],nxt[0])==c and SH not in nxt[1]: say=True
            if say: out.append(('e',1))
    vi=[k for k,(s,x) in enumerate(out) if x==1]
    if not vi: return ''.join(s for s,_ in out)
    pen=False
    last=Ls[-1]; 
    if 'PST' in tag and re.search(';(1|2)',tag) and len(vi)>1:
        pen = tag!='V;2;SG;PST;FEM'
    if tag in('V;2;PL;PST;MASC','V;2;PL;PST;FEM'): pen=True
    if tag=='V;SG;PRS;FEM' and re.search('[ֶַ].[ּׁׂ]*[ֶַ]ת$',w): pen=True
    if tag=='V;NFIN' and re.search('[ֶַ].[ּׁׂ]*[ֶַ]ת$',w): pen=True
    sfx={'V;3;SG;PST;FEM','V;3;PL;PST'}; sf2={'V;2;SG;FUT;FEM','V;2;PL;FUT;MASC','V;3;PL;FUT;MASC','V;2;SG;IMP;FEM','V;2;PL;IMP;MASC'}
    if tag in sfx|sf2 and len(vi)>1:
        # stress stays on the stem when the stem vowel is not reduced
        base=w
        ls=letters(w); 
        stemi = b=="hif'il" and len(vi)>1
        hollow= b=="pa'al" and ((tag in sfx and len([1 for x in ls if x[0]])<=3 and HK not in ls[0][1] and len(vi)==2 and not re.search('ְ',w) and ls[-1][0] in 'הו' and HOLL) or (tag in sf2 and HOLL))
        lamedhe = LH
        if (stemi and not lamedhe) or hollow: pen=True
    if MS and re.search('ֶ.[ּׁׂ]*ֶ.$|ֶ.[ּׁׂ]*[ַ].$',w): pen=True
    s=vi[-2] if pen and len(vi)>1 else vi[-1]
    # syllable onset: last single consonant before the vowel
    a=s
    if a and out[a-1][1]==0: a-=1
    if a==1 and out[0][1]==0: a=0
    e=s+1
    # coda
    nv=next((k for k in range(s+1,len(out)) if out[k][1]==1),None)
    if nv is None: e=len(out)
    else: e=max(s+1,nv-1) if out[nv-1][1]==0 else nv
    t=''.join(x for x,_ in out[:a]),''.join(x for x,_ in out[a:e]),''.join(x for x,_ in out[e:])
    if t[1].startswith("'") : t=(t[0]+"'",t[1][1:],t[2])
    return t[0]+'*'+t[1]+'*'+t[2] if len(vi)>1 else ''.join(t)

def plain(w,b,tag):
    Ls=letters(w); o=''; n=len(Ls)
    for j,(c,m) in enumerate(Ls):
        nx=Ls[j+1] if j+1<n else None; pv=j and bool(Ls[j-1][1]&set(VOW))
        cons_v= c=='ו' and (pv or (j and SH in Ls[j-1][1])) and (m&(set(VOW)|{SH}) or (DG in m and pv))
        o+=c
        if cons_v and j<n-1 and nx and not (nx[0]=='ו'): o+='ו'
        if c=='י' and DG in m and 0<j<n-1 and nx[0] not in 'יו' : o+='י'
        v=m&set(VOW)
        if KU in v and nx: o+='ו'
        if HO in v and c!='ו' and nx and nx[0] not in 'או': o+='ו'
        if HI in v and nx and nx[0]!='י' and DG in nx[1] and not(SH in nx[1] and False): o+='י'
        if TS in v and j==0 and b=="pi'el" and 'PST' in tag and nx and nx[0]!='י': o+='י'
    return o
PL=load('heb_plain.tsv')
PF=collections.defaultdict(set)
for l,f in PL.items():
    for t,fs in f.items():
        for x in fs: PF[(t,x)].add(l)
rows=[];seen=set();rep=0
for i in sorted(G,key=lambda i:(not G[i][0],i)):
    f=V[i]; b=binyan(f); r=root(i,f,b)
    HOLL=len([1 for x in letters(f[TAGS[9]])])==2 or i in(15,)
    LH=f[TAGS[9]].endswith('ה') and b in("hif'il","pa'al") and not HOLL
    P={t:plain(f[t],b,t) if f[t] else '' for t in TAGS}
    c=collections.Counter(l for t in TAGS if P[t] for l in PF.get((t,P[t]),()))
    if i<2000 and c:
        l,k=c.most_common(1)[0]
        if k>=12:
            for t in TAGS:
                if P[t] and t in PL[l] and P[t] not in PL[l][t]:
                    x=max(PL[l][t],key=lambda q:difflib.SequenceMatcher(None,q,P[t]).ratio())
                    sk=lambda s:re.sub('[וי]','',s)
                    if sk(x)==sk(P[t]): P[t]=x; rep+=1
    T=[]
    for t in TAGS:
        MS=t=='V.MSDR'
        T.append(translit(f[t],t,b) if f[t] else '')
    if i==202: T=T
    if len(r)==4 and b=="pi'el":
        for t in TAGS:
            x=letters(f[t])
            if P[t] and ('PST' in t or t=='V.MSDR') and HI in x[0][1] and len(x)>1 and x[1][0]!='י' and P[t][1:2]=='י': P[t]=P[t][0]+P[t][2:]
    if b in("hif'il","hitpa'el"):
        for t in TAGS:
            if P[t] and re.match('(ה|ל|מ|לה)יט[^י]',P[t]) and b=="hitpa'el" or b=="hif'il" and re.match('הי',P[t]) and 'הֵי' not in f[t]: P[t]=re.sub('^(ל?[המ])י','\\1',P[t])
    if i==2031: P={t:(re.sub('^(ל?ה|[אתינ])רד',r'\1ירד',x) if t in('V;NFIN','V.MSDR') or 'FUT' in t or 'IMP' in t else x) for t,x in P.items()}
    if i==2003: P={t:re.sub('ני+נ','ניינ',re.sub('ני+ן','ניין',x)) for t,x in P.items()}
    rows.append(dict(id=i,en=G[i][1],c=int(G[i][0]),b=b,r=r,f=[[f[t],P[t],x] if f[t] else 0 for t,x in zip(TAGS,T)]))
open(f'{D}/../verbs.json','w',encoding='utf8').write('[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in rows)+'\n]\n')
print(len(rows),sum(r['c'] for r in rows),collections.Counter(r['b'] for r in rows),'spelling taken from source:',rep)
