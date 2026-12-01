import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const E=c=>({e:c}),I=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',D=864e5,Z=Date.UTC(1899,11,30);
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tk=s=>{const o=[];let a=0;TR.lastIndex=0;while(a<s.length){if(/^\s*$/.test(s.slice(a)))break;TR.lastIndex=a;const m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;if(m[1]!==undefined)o.push([0,+m[1]]);else if(m[2]!==undefined)o.push([0,m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]!==undefined)o.push([1,m[3]]);else if(m[4]!==undefined)o.push([2,m[4].toUpperCase()]);else o.push([3,m[5]]);}return o;};
let Q=[],j=0,NL=[];
const op=v=>j<Q.length&&Q[j][0]===3&&Q[j][1]===v;
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
function B(l){let a=l===4?P():B(l+1);const o=LV[l];while(j<Q.length&&Q[j][0]===3&&o.includes(Q[j][1])){const p=Q[j++][1];a=[5,p,a,l===4?P():B(l+1)];}return a;}
function P(){let a=S();while(op('%')){j++;a=[7,a];}return a;}
function S(){if(op('-')||op('+')){const o=Q[j++][1];return[6,o,S()];}return R();}
function R(){
 const t=Q[j++];
 if(!t)throw 0;
 if(t[0]===0)return[0,t[1]];
 if(t[0]===1){const q=t[1].replaceAll('$','').split(':'),g=s=>[s.charCodeAt(0)-64,+s.slice(1)];if(q.length===1){const v=g(q[0]),n=[1,v[0],v[1]];NL.push(n);return n;}const a=g(q[0]),b=g(q[1]),n=[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];NL.push(n);return n;}
 if(t[0]===2){if(op('(')){j++;const a=[];if(!op(')')){a.push(B(0));while(op(',')){j++;a.push(B(0));}}if(!op(')'))throw 0;j++;return[4,t[1],a];}if(t[1]==='TRUE')return[0,true];if(t[1]==='FALSE')return[0,false];return[3,t[1]];}
 if(t[1]==='('){const e=B(0);if(!op(')'))throw 0;j++;return e;}
 throw 0;
}
const PF=s=>{Q=tk(s);j=0;NL=[];const t=B(0);if(j<Q.length)throw 0;return t;};
function run(x){
 const L=[];
 for(const l of x.split('\n')){
  if(!l)continue;
  const t=l.indexOf('\t'),m=/^([A-Z])([1-9]\d{0,2})$/.exec(l.slice(0,t));
  if(t<0||!m)throw 0;
  const c=m[1].charCodeAt(0)-64,r=+m[2],ref=m[0],s=l.slice(t+1),f=s[0]==='=';
  const a=f?PF(s.slice(1)):null,g=NL;
  const v=f?undefined:s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  L.push({c,r,ref,f,a,g,v});
 }
 const at=new Map();
 for(const c of L)at.set(c.r*32+c.c,c);
 const fs=L.filter(c=>c.f),dp=new Map();
 for(const f of fs){
  const o=new Set();
  for(const n of f.g)if(n[0]===1){const z=at.get(n[2]*32+n[1]);if(z&&z.f)o.add(z);}else for(const z of fs)if(z.c>=n[1]&&z.c<=n[3]&&z.r>=n[2]&&z.r<=n[4])o.add(z);
  dp.set(f,[...o]);
 }
 const ci=new Set();
 for(const f of fs){const sn=new Set([f]),st=[...dp.get(f)];let y=false;while(st.length){const w=st.pop();if(w===f){y=true;break;}if(sn.has(w))continue;sn.add(w);for(const u of dp.get(w))st.push(u);}if(y)ci.add(f);}
 const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const tn=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(I(v))return v;if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);if(!m)return E('#VALUE!');return m[2]==='%'?+m[1]/100:+m[1];};
 const tt=v=>{if(typeof v==='string')return v;if(v===null)return'';if(I(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return v===0?'0':String(+v.toPrecision(15));};
 const tb=v=>{if(typeof v==='boolean')return v;if(I(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();if(u==='TRUE')return true;if(u==='FALSE')return false;return E('#VALUE!');};
 const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
 const od=(a,b)=>{const x=a===null?(typeof b==='number'?0:typeof b==='string'?'':false):a,y=b===null?(typeof a==='number'?0:typeof a==='string'?'':false):b,p=rk(x),q=rk(y);if(p!==q)return p<q?-1:1;if(p===1){const s=x.toLowerCase(),t=y.toLowerCase();return s<t?-1:s>t?1:0;}const u=Number(x),w=Number(y);return u<w?-1:u>w?1:0;};
 const sm=(a,b)=>a!==null&&b!==null&&!I(a)&&!I(b)&&rk(a)===rk(b);
 const rc=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
 const cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return E('#CIRC!');if(x.v===undefined){x.v=ev(x.a);if(x.v===null)x.v=0;}return x.v;};
 const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
 const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q)){if(I(v))return v;if(typeof v==='number')o.push(v);}}else{const v=tn(ev(x));if(I(v))return v;o.push(v);}}return o;};
 const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!sm(x,v))continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
 const wh=v=>I(v)?v:Math.trunc(v);
 const ct=(a,l,h)=>a.length>=l&&a.length<=h;
 const fi=x=>Number.isFinite(x)?x:E('#NUM!');
 const gv=(a,i)=>wh(tn(ev(a[i])));
 const ag=a=>{const x=ns(a);if(I(x))return x;let s=0;for(const v of x)s+=v;return[s,x.length];};
 const mm=(a,g)=>{const x=ns(a);if(I(x))return x;let m=x.length?x[0]:0;for(const v of x)if(g?v>m:v<m)m=v;return m;};
 const sd=(a,l)=>{if(!ct(a,1,2))return E('#VALUE!');const t=tt(ev(a[0]));if(I(t))return t;const n=a.length===2?gv(a,1):1;if(I(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n);};
 const pt=(a,k)=>{if(!ct(a,1,1))return E('#VALUE!');let n=tn(ev(a[0]));if(I(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E('#NUM!');const d=new Date(Z+n*D);return k===0?d.getUTCFullYear():k===1?d.getUTCMonth()+1:d.getUTCDate();};
 const F={
  SUM:a=>{const r=ag(a);return I(r)?r:fi(r[0]);},
  AVERAGE:a=>{const r=ag(a);return I(r)?r:r[1]?fi(r[0]/r[1]):E('#DIV/0!');},
  MIN:a=>mm(a,0),
  MAX:a=>mm(a,1),
  COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(typeof v==='number')n++;continue;}const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&!I(tn(v))))n++;}return n;},
  IF:a=>{if(!ct(a,2,3))return E('#VALUE!');const c=tb(ev(a[0]));if(I(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
  VLOOKUP:a=>{if(!ct(a,3,4))return E('#VALUE!');const v=ev(a[0]);if(I(v))return v;if(v===null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');const col=gv(a,2);if(I(col))return col;const ap=a.length===4?tb(ev(a[3])):true;if(I(ap))return ap;if(col<1)return E('#VALUE!');if(col>q[3]-q[1]+1)return E('#REF!');const k=lk(v,cs([2,q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return E('#N/A');return cv(q[1]+col-1,q[2]+k);},
  INDEX:a=>{if(!ct(a,2,3))return E('#VALUE!');const q=rc(a[0]);if(!q)return E('#VALUE!');let row=gv(a,1);if(I(row))return row;let col=1;if(a.length===3){col=gv(a,2);if(I(col))return col;}else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)return E('#VALUE!');if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return E('#REF!');return cv(q[1]+col-1,q[2]+row-1);},
  MATCH:a=>{if(!ct(a,2,3))return E('#VALUE!');const v=ev(a[0]);if(I(v))return v;if(v===null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length===3){t=gv(a,2);if(I(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return E('#N/A');const k=lk(v,cs(q),t);return k<0?E('#N/A'):k+1;},
  CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=tt(v);if(I(t))return t;s+=t;}}return s;},
  LEFT:a=>sd(a,true),
  RIGHT:a=>sd(a,false),
  LEN:a=>{if(!ct(a,1,1))return E('#VALUE!');const t=tt(ev(a[0]));return I(t)?t:t.length;},
  DATE:a=>{if(!ct(a,3,3))return E('#VALUE!');const y=gv(a,0),m=gv(a,1),d=gv(a,2);if(I(y))return y;if(I(m))return m;if(I(d))return d;if(y<1900||y>9999)return E('#NUM!');const s=(Date.UTC(y,m-1,1)-Z)/D+(d-1);if(!(s>=61&&s<=2958465))return E('#NUM!');return s;},
  YEAR:a=>pt(a,0),
  MONTH:a=>pt(a,1),
  DAY:a=>pt(a,2)
 };
 const ev=n=>{switch(n[0]){
  case 0:return n[1];
  case 1:return cv(n[1],n[2]);
  case 2:return E('#VALUE!');
  case 3:return E('#NAME?');
  case 6:{const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return I(x)?x:x===0?0:-x;}
  case 7:{const x=tn(ev(n[1]));return I(x)?x:x/100;}
  case 4:{const f=F[n[1]];return f?f(n[2]):E('#NAME?');}
  case 5:return bn(n[1],ev(n[2]),ev(n[3]));
 }};
 const bn=(op,a,b)=>{
  if(op==='&'){const s=tt(a);if(I(s))return s;const t=tt(b);return I(t)?t:s+t;}
  if(op==='='||op==='<>'||op[0]==='<'||op[0]==='>'){if(I(a))return a;if(I(b))return b;const o=od(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}
  const x=tn(a);if(I(x))return x;
  const y=tn(b);if(I(y))return y;
  if(op==='+')return fi(x+y);
  if(op==='-')return fi(x-y);
  if(op==='*')return fi(x*y);
  if(op==='/')return y===0?E('#DIV/0!'):fi(x/y);
  if(x===0&&y===0)return E('#NUM!');
  if(x===0&&y<0)return E('#DIV/0!');
  const q=Math.pow(x,y);
  return Number.isNaN(q)?E('#NUM!'):fi(q);
 };
 const fm=v=>I(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':String(v===0?0:v);
 return L.filter(x=>x.f).map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n').join('');
}
const I2=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of readdirSync(I2).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',run(readFileSync(I2+'/'+id+'/workbook.txt','utf8')));}
