# ny.js = loqo (mark.js) + geyimli Tibi (moroz.py-nin yaratdığı moroz.js) + ny-play.js. İşlətmək: python3 -I make-ny.py <mark.js və moroz.js olan qovluq>
import re,sys,os
D=os.path.dirname(os.path.abspath(__file__))+'/';M=sys.argv[1]+'/'
t=open(M+'mark.js').read().strip()+'\n'+open(M+'moroz.js').read()
t=re.sub(r'^\s*//.*\n','',t,flags=re.M);t=re.sub(r"^const (star|puff)=.*\n",'',t,flags=re.M)
open(D+'ny.js','w').write("(()=>{'use strict';\n"+t+'{\n'+open(D+'ny-play.js').read()+'}})();\n')
