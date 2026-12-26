set -e
V=1.0.${GITHUB_RUN_NUMBER:-0}
npm version $V --no-git-tag-version --allow-same-version
echo "const CFG={repo:'$GITHUB_REPOSITORY',version:'$V'};" > www/config.js
cp node_modules/adhan/lib/bundles/adhan.umd.min.js www/adhan.js
curl -fL -A Mozilla/5.0 -o www/adhan.mp3 https://www.islamcan.com/audio/adhan/azan1.mp3
