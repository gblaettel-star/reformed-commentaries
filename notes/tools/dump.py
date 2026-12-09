import sys,re
ns={}; exec(open(sys.argv[1]).read(),ns)
for e in ns['EDITS']:
    ch,ref,anc,op,new=e
    if isinstance(new,tuple): new=' >>> '.join(new)
    t=re.sub(r'<[^>]+>','',str(new))
    print(f'--- {ch} {ref} [{op}] @{str(anc)[:50]}\n{t}\n')
