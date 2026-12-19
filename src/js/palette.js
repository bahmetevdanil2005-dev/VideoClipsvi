// Палитра бренда по фотографии: цвета берутся из самых заметных кластеров изображения,
// затем распределяются по ролям (фон, субтитры, иконки, инфографика) с проверкой контраста,
// чтобы текст, акценты и фоны не сливались между собой.
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lin=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4;
const gam=c=>c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055;
export function hexToRgb(hex){const n=parseInt(String(hex).replace("#",""),16);return [(n>>16)&255,(n>>8)&255,n&255];}
export function rgbToHex(r,g,b){return "#"+[r,g,b].map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,"0")).join("");}
export function rgbToOklab(r,g,b){
 const R=lin(r/255),G=lin(g/255),B=lin(b/255);
 const l=Math.cbrt(.4122214708*R+.5363325363*G+.0514459929*B),m=Math.cbrt(.2119034982*R+.6806995451*G+.1073969566*B),s=Math.cbrt(.0883024619*R+.2817188376*G+.6299787005*B);
 return [.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s];
}
function oklabToRgbRaw(L,a,b){
 const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
 return [4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];
}
export const hexToLab=hex=>rgbToOklab(...hexToRgb(hex));
export function lchToHex(L,C,h){
 // Если цвет не помещается в sRGB, уменьшаем насыщенность, сохраняя тон и светлоту.
 L=clamp(L,0,1);let lo=0,hi=C,best=[0,0,0];
 const test=c=>oklabToRgbRaw(L,c*Math.cos(h),c*Math.sin(h));
 const ok=v=>v.every(x=>x>=-.0005&&x<=1.0005);
 if(ok(test(C)))best=test(C);else{for(let i=0;i<18;i++){const mid=(lo+hi)/2;if(ok(test(mid))){lo=mid;best=test(mid);}else hi=mid;}}
 return rgbToHex(...best.map(v=>gam(clamp(v,0,1))*255));
}
export const labToLch=([L,a,b])=>[L,Math.hypot(a,b),Math.atan2(b,a)];
export const hexToLch=hex=>labToLch(hexToLab(hex));
export function luminance(hex){const [r,g,b]=hexToRgb(hex).map(v=>lin(v/255));return .2126*r+.7152*g+.0722*b;}
export function contrast(a,b){const x=luminance(a),y=luminance(b),hi=Math.max(x,y),lo=Math.min(x,y);return (hi+.05)/(lo+.05);}
export function deltaE(a,b){const x=hexToLab(a),y=hexToLab(b);return 100*Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2]);}
// Двигаем светлоту, пока контраст с фоном не станет достаточным; тон сохраняем.
export function ensureContrast(hex,bg,min,prefer=0){
 if(contrast(hex,bg)>=min)return hex;
 let [L,C,h]=hexToLch(hex);const bgDark=luminance(bg)<.4;
 const dir=prefer||(bgDark?1:-1);
 for(let i=0;i<60;i++){L=clamp(L+dir*.015,0,1);const c=lchToHex(L,C,h);if(contrast(c,bg)>=min)return c;}
 // Не вышло в выбранную сторону — пробуем в противоположную, затем нейтральный вариант.
 [L,C,h]=hexToLch(hex);
 for(let i=0;i<60;i++){L=clamp(L-dir*.015,0,1);const c=lchToHex(L,C,h);if(contrast(c,bg)>=min)return c;}
 return bgDark?"#f5f7fb":"#10131a";
}
export function tint(L,C,h){return lchToHex(L,C,h);}
// Разводим цвета, если два из них слишком похожи: сдвигаем тон второго.
function separate(hex,others,min=16,step=.55){
 let [L,C,h]=hexToLch(hex);let out=hex;
 for(let i=0;i<10&&others.some(o=>deltaE(out,o)<min);i++){h+=step*(i%2?-1:1)*(1+Math.floor(i/2)*.6);out=lchToHex(L,Math.max(C,.07),h);}
 return out;
}
// Из кандидатов берём тот, что после подгонки контраста сильнее всего отличается от заданного цвета.
function pickDistinct(cands,from,bg,minContrast,dir){
 const fixed=cands.map(c=>ensureContrast(c,bg,minContrast,dir));
 fixed.sort((a,b)=>deltaE(b,from)-deltaE(a,from));
 let best=fixed[0];
 if(deltaE(best,from)<16)best=ensureContrast(separate(best,[from],18),bg,minContrast,dir);
 return best;
}
function kmeans(points,weights,k,iterations=14){
 // Детерминированная инициализация: k-means++ с фиксированным «случайным» числом.
 let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
 const centers=[points[Math.floor(rnd()*points.length)].slice()];
 while(centers.length<k){
  const d=points.map((p,i)=>weights[i]*Math.min(...centers.map(c=>(p[0]-c[0])**2+(p[1]-c[1])**2+(p[2]-c[2])**2)));
  const sum=d.reduce((a,b)=>a+b,0)||1;let r=rnd()*sum,idx=0;
  for(;idx<d.length-1;idx++){r-=d[idx];if(r<=0)break;}
  centers.push(points[idx].slice());
 }
 let assign=new Int16Array(points.length);
 for(let it=0;it<iterations;it++){
  for(let i=0;i<points.length;i++){let best=0,bd=1e9;for(let c=0;c<k;c++){const d=(points[i][0]-centers[c][0])**2+(points[i][1]-centers[c][1])**2+(points[i][2]-centers[c][2])**2;if(d<bd){bd=d;best=c;}}assign[i]=best;}
  const acc=centers.map(()=>[0,0,0,0]);
  for(let i=0;i<points.length;i++){const a=acc[assign[i]],w=weights[i];a[0]+=points[i][0]*w;a[1]+=points[i][1]*w;a[2]+=points[i][2]*w;a[3]+=w;}
  acc.forEach((a,c)=>{if(a[3]>0){centers[c]=[a[0]/a[3],a[1]/a[3],a[2]/a[3]];}});
 }
 const mass=new Float64Array(k);for(let i=0;i<points.length;i++)mass[assign[i]]+=weights[i];
 const total=mass.reduce((a,b)=>a+b,0)||1;
 return centers.map((c,i)=>({lab:c,share:mass[i]/total})).filter(c=>c.share>0);
}
// Шаг 1: цвета фото -> бренд-цвета (основной, дополнительный, акцентный) и средняя светлота.
export function extractBrand(imageData){
 const {data,width,height}=imageData,points=[],weights=[];let sumL=0,n=0;
 const step=Math.max(1,Math.floor(Math.sqrt(width*height/9000)));
 for(let y=0;y<height;y+=step)for(let x=0;x<width;x+=step){
  const i=(y*width+x)*4;if(data[i+3]<180)continue;
  const lab=rgbToOklab(data[i],data[i+1],data[i+2]);
  // Центр кадра важнее краёв: там обычно объект, а не фон.
  const dx=(x/width-.5)*2,dy=(y/height-.5)*2,center=1-.45*Math.min(1,Math.hypot(dx,dy));
  points.push(lab);weights.push(center);sumL+=lab[0];n++;
 }
 if(!points.length)throw new Error("В изображении нет непрозрачных пикселей");
 const clusters=kmeans(points,weights,Math.min(10,Math.max(3,points.length>200?10:3))).map(c=>{
  const [L,C,h]=labToLch(c.lab);
  // Оценка заметности: насыщенные средние тона выигрывают у серого фона и у почти чёрного/белого.
  const mid=1-Math.abs(L-.62)*1.3;
  return {L,C,h,share:c.share,score:Math.sqrt(c.share)*(.25+C*5)*clamp(mid,.15,1)};
 }).sort((a,b)=>b.score-a.score);
 const vivid=clusters.filter(c=>c.C>.045&&c.L>.2&&c.L<.9);
 const toHex=c=>lchToHex(clamp(c.L,.38,.78),Math.max(c.C,.06),c.h);
 const picks=[];
 for(const c of vivid){const hex=toHex(c);if(picks.every(p=>deltaE(p,hex)>14))picks.push(hex);if(picks.length===3)break;}
 // Для монохромных фото достраиваем недостающие цвета соседними тонами основного.
 if(!picks.length){const base=clusters[0]||{L:.55,C:.05,h:4.2};picks.push(lchToHex(clamp(base.L,.4,.7),.1,base.h));}
 const [bl,bc,bh]=hexToLch(picks[0]);
 if(picks.length<2)picks.push(lchToHex(clamp(bl+.12,.4,.8),Math.max(bc*.85,.08),bh+.9));
 if(picks.length<3)picks.push(lchToHex(clamp(bl-.06,.4,.8),Math.max(bc,.1),bh-.9));
 return {colors:picks.slice(0,3),avgL:sumL/n,clusters:clusters.slice(0,8).map(c=>lchToHex(c.L,c.C,c.h))};
}
// Шаг 2: бренд-цвета + режим схемы -> четыре палитры для видео.
// opts: {mode:'dark'|'light', saturation:-50..50, lightness:-30..30}
export function buildPalettes(brand,opts={}){
 const mode=opts.mode==="light"?"light":"dark",sat=(opts.saturation||0)/100,lig=(opts.lightness||0)/100;
 const adj=hex=>{const [L,C,h]=hexToLch(hex);return lchToHex(clamp(L+lig*.5,.12,.92),Math.max(0,C*(1+sat*1.6)),h);};
 let [c1,c2,c3]=brand.map(adj);
 c2=separate(c2,[c1],16);c3=separate(c3,[c1,c2],14);
 const [,c1c,c1h]=hexToLch(c1);const neutralC=Math.min(.03,c1c*.28);
 const dark=lchToHex(.17,neutralC,c1h),darkAlt=lchToHex(.24,neutralC*1.1,c1h);
 const light=lchToHex(.975,neutralC*.3,c1h),lightAlt=lchToHex(.93,neutralC*.5,c1h);
 let backgrounds,subtitles,icons,infographic;
 if(mode==="dark"){
  const base=lchToHex(.3,Math.max(.05,c1c*.55),c1h);
  backgrounds={base,deep:lchToHex(.2,Math.max(.04,c1c*.4),c1h),soft:lchToHex(.38,hexToLch(c2)[1]*.7,hexToLch(c2)[2]),glow:lchToHex(.62,Math.min(.2,hexToLch(c3)[1]*1.1),hexToLch(c3)[2]),light:lchToHex(.9,.03,c1h)};
  const text="#f6f8fc",outline=dark;
  const accent=ensureContrast(c1,backgrounds.base,4.5,1),highlight=pickDistinct([c2,c3],accent,backgrounds.base,3.2,1);
  subtitles={text,accent,outline,highlight,background:dark};
  icons={primary:ensureContrast(c1,backgrounds.base,3.2,1),secondary:ensureContrast(separate(c2,[c1],18),backgrounds.base,3.2,1),accent:ensureContrast(separate(c3,[c1,c2],16),backgrounds.base,3.2,1),outline:text,contrast:dark};
  const surface=dark;
  infographic={surface,surfaceAlt:darkAlt,title:"#ffffff",text:"#e9eef7",accent:ensureContrast(c1,surface,4.5,1),data:ensureContrast(separate(c2,[c1],20),surface,4,1),line:ensureContrast(separate(c3,[c1,c2],18),surface,3,1),muted:ensureContrast(lchToHex(.7,.015,c1h),surface,4.5,1)};
 }else{
  const base=lchToHex(.93,Math.max(.015,c1c*.18),c1h);
  backgrounds={base,deep:lchToHex(.84,Math.max(.03,c1c*.4),c1h),soft:lchToHex(.89,Math.max(.03,hexToLch(c2)[1]*.4),hexToLch(c2)[2]),glow:lchToHex(.78,Math.min(.16,hexToLch(c3)[1]*.8),hexToLch(c3)[2]),light:"#ffffff"};
  const text=lchToHex(.2,neutralC,c1h),outline=light;
  const accent=ensureContrast(c1,backgrounds.base,4.5,-1),highlight=pickDistinct([c2,c3],accent,backgrounds.base,3.2,-1);
  subtitles={text,accent,outline,highlight,background:light};
  icons={primary:ensureContrast(c1,backgrounds.base,3.2,-1),secondary:ensureContrast(separate(c2,[c1],18),backgrounds.base,3.2,-1),accent:ensureContrast(separate(c3,[c1,c2],16),backgrounds.base,3.2,-1),outline:text,contrast:light};
  const surface=light;
  infographic={surface,surfaceAlt:lightAlt,title:lchToHex(.16,neutralC,c1h),text:lchToHex(.26,neutralC,c1h),accent:ensureContrast(c1,surface,4.5,-1),data:ensureContrast(separate(c2,[c1],20),surface,4,-1),line:ensureContrast(separate(c3,[c1,c2],18),surface,3,-1),muted:ensureContrast(lchToHex(.5,.015,c1h),surface,4.5,-1)};
 }
 return {backgrounds,icons,subtitles,infographic};
}
// Список проверок читаемости для отображения в настройках.
export function auditPalettes(p){
 const rows=[
  ["Субтитры на фоне",p.subtitles.text,p.backgrounds.base,4.5],
  ["Акцентное слово на фоне",p.subtitles.accent,p.backgrounds.base,3],
  ["Иконки на фоне",p.icons.primary,p.backgrounds.base,3],
  ["Заголовок инфографики",p.infographic.title,p.infographic.surface,4.5],
  ["Текст инфографики",p.infographic.text,p.infographic.surface,4.5],
  ["Акцент инфографики",p.infographic.accent,p.infographic.surface,3],
  ["Данные инфографики",p.infographic.data,p.infographic.surface,3]
 ];
 const similar=[["акцент и данные",p.infographic.accent,p.infographic.data],["акцент и подсветка слова",p.subtitles.accent,p.subtitles.highlight]];
 return {contrast:rows.map(([label,a,b,min])=>({label,ratio:contrast(a,b),min,ok:contrast(a,b)>=min})),
  distinct:similar.map(([label,a,b])=>({label,delta:deltaE(a,b),ok:deltaE(a,b)>=14}))};
}
