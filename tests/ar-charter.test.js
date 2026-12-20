/* Arabic speech charter — regression tests for Dominola's reading layer (DomiAr).   run: node tests/ar-charter.test.js */
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const a=html.indexOf('/* DomiAr'),m=html.indexOf('module.exports = api;',a),e=html.indexOf(';',html.indexOf('})(',m))+1;
const w={};new Function('window',html.slice(a,e))(w);const D=w.DomiAr;
const C=[
 ['الله خالق كل شيء.','اللاه'],['بسم الله.','بِسْمِ اللّاه'.replace('بِسْمِ ','')],['الحمد لله.','لِلّاه'],['اللهم احفظنا.','اللاهُمَّ'],['له بيت كبير.','له'],
 ['قال تعالى: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾',null],['أُمّ.','أُمْ'],['أَحْسَنْتَ!','أَحْسَنْتَ'],['الْبَقَرَةُ.','الْبَقَرَةْ'],['بَابَا.','بابا'],['رسول الله ﷺ','صَلَّى']];
C.push(['رَسَمَتْ بِأَلْوَانٍ زَاهِيَةٍ وَمُبْهِجَةٍ.','بِأَلْوَانن زَاهِيَتن وَمُبْهِجَتن.'],['هَذَا كِتَابٌ مُفِيدٌ','كِتَابٌ، مُفِيدٌ'],['رَأَيْتُ كِتَابًا مُفِيدًا.','كِتَابًا'],['مَرْيَمُ تُحِبُّ النَّبَاتَاتِ وَالْوَرْدَ.','وَالْوَرْدُ.'],['نَسْبَحُ فِي الْبَحْرِ.','الْبَحْرِ.'],['جَلَسَ يُوسُفُ يَرْسُمُ طَائِرَتَهُ','طَائِرَتَهُ']);
let f=0;C.forEach(([t,want])=>{const o=D.prep(t);const ok=want===null?!/قُلْ|أَحَد/.test(o):o.includes(want);if(!ok){f++;console.log('FAIL',t,'→',o,'| want',want)}else console.log('ok  ',t,'→',o)});
console.log(f?f+' failed':'all charter checks passed');process.exit(f?1:0);
