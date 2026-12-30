# one-off: which spacing, color, text, radius classes in the app's own screens are not on the token scale
# usage: python3 tests/results/token-scan.py tests/round-2
import re,sys,os
scale={'0','px','1','2','3','4','6','8','12','16','auto'}
for root,label in [(os.path.join(os.path.expanduser(sys.argv[1]),l),l) for l in ('A1','A2','B1','B2')]:
    files=sorted(os.path.relpath(os.path.join(d,f),root) for d,_,fs in os.walk(root+'/src') for f in fs)
    files=[f for f in files if f.endswith('.tsx') and '/ui/' not in f and 'stories' not in f and not re.search(r'(components-demo|DemoPage|pages/components)\.tsx',f) and f!='src/main.tsx']
    print('==',label,len(files),'files'); cls={}
    for f in files:
        for i,line in enumerate(open(root+'/'+f),1):
            if re.search(r'#[0-9a-fA-F]{3,8}\b|rgba?\(|oklch|style=\{',line) and '#/' not in line and 'href="#' not in line: print('  raw?',f,i,line.strip()[:110])
            for s in re.findall(r'"([^"]*)"|\'([^\']*)\'|`([^`]*)`',line):
                for c in ' '.join(s).split():
                    if re.match(r'^[-a-z\[\]:&>()!./0-9%_]+$',c): cls.setdefault(c,[]).append(f'{os.path.basename(f)}:{i}')
    for c,w in sorted(cls.items()):
        b=c.split(':')[-1]
        m=re.match(r'^-?(?:p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|gap-x|gap-y|space-y|space-x)-(.+)$',b)
        if m and (m[1] not in scale or b.startswith('-')): print('  spacing',c,w)
        if '[' in b: print('  arbitrary',c,w)
        if re.match(r'^(bg|text|border|outline|ring|fill)-(red|blue|gray|neutral|zinc|slate|green|violet|purple|white|black)',b): print('  raw color',c,w)
        if b in('text-lg','text-2xl','text-5xl'): print('  text size',c,w)
        if re.match(r'^(leading|tracking)-',b): print('  type',c,w)
    print('  spacing used:',sorted({c for c in cls if re.match(r'^(?:[a-z]+:)*-?(p|px|py|pt|pb|gap|space-y|mt|mb|m)[a-z-]*-[\d.]+$',c)}))
