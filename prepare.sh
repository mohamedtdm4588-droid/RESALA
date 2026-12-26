set -e
V=1.0.${GITHUB_RUN_NUMBER:-0}
npm version $V --no-git-tag-version --allow-same-version
echo "const CFG={repo:'$GITHUB_REPOSITORY',version:'$V'};" > www/config.js
cp node_modules/adhan/lib/bundles/adhan.umd.min.js www/adhan.js
for i in 1 2 3 4; do
  n=$i; [ $i = 1 ] && n=
  curl -fL -A Mozilla/5.0 -o www/adhan$n.mp3 https://www.islamcan.com/audio/adhan/azan$i.mp3
done
# أصوات تنبيه الأذكار (تبدأ بـ adhan عشان build.yml ينسخها للأندرويد)
for i in 91 96 98 241 245; do
  curl -fL -o www/adhan_zikr$i.mp3 https://raw.githubusercontent.com/rn0x/Adhkar-json/main/audio/$i.mp3
done
