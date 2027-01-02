set -e
# الإصدار يبدأ من 1.2.0 (آخر إصدار 1.0.61 كان البناء رقم 61)
N=${GITHUB_RUN_NUMBER:-62}
V=1.2.$((N>62?N-62:0))
npm version $V --no-git-tag-version --allow-same-version
echo "const CFG={repo:'$GITHUB_REPOSITORY',version:'$V'};" > www/config.js
cp node_modules/adhan/lib/bundles/adhan.umd.min.js www/adhan.js
for i in 1 2 3 4; do
  n=$i; [ $i = 1 ] && n=
  curl -fL -A Mozilla/5.0 -o www/adhan$n.mp3 https://www.islamcan.com/audio/adhan/azan$i.mp3
done
# أذان السعودية (مكة والمدينة) والأذان المصري
curl -fL -o www/adhan5.mp3 'https://raw.githubusercontent.com/Kiwifu/adhan-mp3/main/Ali_Ibn_Ahmad_Mala_1_-_Al_Haram_Al_Maki_(%D8%B9%D9%84%D9%8A_%D8%A8%D9%86_%D8%A3%D8%AD%D9%85%D8%AF_%D9%85%D9%84%D8%A7_-_%D8%A7%D9%84%D8%AD%D8%B1%D9%85_%D8%A7%D9%84%D9%85%D9%83%D9%8A).mp3'
curl -fL -o www/adhan6.mp3 'https://raw.githubusercontent.com/Kiwifu/adhan-mp3/main/Adhan_Al_Haram_Al_Madani_-_Al_Madinah_1_(%D8%A3%D8%B0%D8%A7%D9%86_%D8%A7%D9%84%D8%AD%D8%B1%D9%85_%D8%A7%D9%84%D9%85%D8%AF%D9%86%D9%8A_-_%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%A7%D9%84%D9%85%D9%86%D9%88%D8%B1%D8%A9).mp3'
curl -fL -o www/adhan7.mp3 'https://raw.githubusercontent.com/Kiwifu/adhan-mp3/main/Muhammad_Refaat_-_Cairo_(%D9%85%D8%AD%D9%85%D8%AF_%D8%B1%D9%81%D8%B9%D8%AA_-_%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9).mp3'
curl -fL -o www/adhan8.mp3 'https://raw.githubusercontent.com/Kiwifu/adhan-mp3/main/Abdulbasit_Abdusamad_5_-_Cairo_(%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%A8%D8%A7%D8%B3%D8%B7_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B5%D9%85%D8%AF_-_%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9).mp3'
# أصوات تنبيه الأذكار (تبدأ بـ adhan عشان build.yml ينسخها للأندرويد)
for i in 91 96 98 241 245; do
  curl -fL -o www/adhan_zikr$i.mp3 https://raw.githubusercontent.com/rn0x/Adhkar-json/main/audio/$i.mp3
done
# صوت تنبيه الصلاة على النبي: لو ما رفعتش www/adhan_zikr_salah.mp3 بصوت الشيخ، يتنسخ الصوت القديم
[ -f www/adhan_zikr_salah.mp3 ] || cp www/adhan_zikr98.mp3 www/adhan_zikr_salah.mp3
