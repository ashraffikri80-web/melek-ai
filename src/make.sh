set -e
cd /home/user/b
python3 svgfill.py m1 >/dev/null
[ -f m2_body.new.html ] && python3 svgfill.py m2 >/dev/null
cat m1.css extra.css > m1.full.css; cat m2.css extra.css > m2.full.css
python3 build.py
