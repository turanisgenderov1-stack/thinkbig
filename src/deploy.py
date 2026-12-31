"""Saytı qurur və thinkbig reposunun surətinə köçürür: python3 deploy.py /home/user/thinkbig
Panelin yazdığı data/ və pf/u-* fayllarına, həmçinin mekteb/ qovluğuna (Tibi məktəbi, başqa iş axını yazır, sitemap-a əlavə etmə) toxunmur. Əvvəl `git pull`, sonra commit və push əl ilə."""
import os,sys,shutil,subprocess
S=os.path.dirname(os.path.abspath(__file__))+'/'; R=os.path.abspath(sys.argv[1])+'/'
assert os.path.isdir(R+'.git'),'repo deyil: '+R
subprocess.run([sys.executable,S+'build.py'],check=True)
for r in ('src','kim'): shutil.rmtree(R+r,ignore_errors=True)
for n in os.listdir(R):
    if os.path.isfile(R+n) and n not in ('README.md','.gitignore','CNAME'): os.remove(R+n)
if os.path.isdir(R+'pf'):
    for n in os.listdir(R+'pf'):
        if not n.startswith('u-'): os.remove(R+'pf/'+n)
shutil.copytree(S+'dist/github',R,dirs_exist_ok=True)
skip=shutil.ignore_patterns('_arxiv','dist','__pycache__','index.html','cut-money.py','make-portfolio.py','crop.py')
shutil.copytree(S,R+'src',ignore=skip)
lp=S+'../thinkbig-brand/logo_paths.py'
if os.path.exists(lp): shutil.copy(lp,R+'src/')
os.makedirs(R+'data',exist_ok=True)
if not os.path.exists(R+'data/data.json'): open(R+'data/data.json','w').write('{}\n')
