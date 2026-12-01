import fs from'node:fs';
const eV={e:'#VALUE!'},eD={e:'#DIV/0!'},eR={e:'#REF!'},eN={e:'#NAME?'},eA={e:'#N/A'},eU={e:'#NUM!'},eC={e:'#CIRC!'},D=864e5,Z=Date.UTC(1899,11,30);
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const tk=s=>[...s.matchAll(TR)].map(m=>m[1]!==undefined?[0,+m[1]]:m[2]!==undefined?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]!==undefined?[1,m[3]]:m[4]!==undefined?[2,m[4].toUpperCase()]:[3,m[5]]);
let Q=[],j=0,NL=[];
const op=v=>j<Q.length&&Q[j][0]===3&&Q[j][1]===v;
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
function B(l){let a=l===4?P():B(l+1);while(j<Q.length&&Q[j][0]===3&&LV[l].includes(Q[j][1])){const p=Q[j++][1];a=[5,p,a,l===4?P():B(l+1)];}return a;}
function P(){let a=R();while(op('%')){j++;a=[7,a];}return a;}
function R(){
 if(op('-')||op('+')){const o=Q[j++][1];return[6,o,R()];}
 const t=Q[j++];
 if(!t)throw 0;
 if(t[0]===0)return[0,t[1]];
 if(t[0]===1){const q=t[1].replaceAll('$','').split(':'),g=s=>[s.charCodeAt(0)-64,+s.slice(1)];if(q.length===1){const v=g(q[0]),n=[1,v[0],v[1]];NL.push(n);return n;}const a=g(q[0]),b=g(q[1]),n=[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];NL.push(n);return n;}
 if(t[0]===2){if(op('(')){j++;const a=[];for(;!op(')');){a.push(B(0));if(op(','))j++;else break;}if(!op(')'))throw 0;j++;return[4,t[1],a];}if(t[1]==='TRUE')return[0,true];if(t[1]==='FALSE')return[0,false];return[3,t[1]];}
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
 const at=[];
 for(const c of L)at[c.r*32+c.c]=c;
 const fs=L.filter(c=>c.f),dp=new Map();
 for(const f of fs){const o=[];for(const g of fs)for(const n of f.g){if(n[0]===1?g.c===n[1]&&g.r===n[2]:g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]){o.push(g);break;}}dp.set(f,o);}
 const ci=new Set();
 for(const f of fs){const sn=new Set([f]),st=[...dp.get(f)];while(st.length){const w=st.pop();if(w===f){ci.add(f);break;}if(sn.has(w))continue;sn.add(w);st.push(...dp.get(w));}}
 const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const tn=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);if(!m)throw eV;return m[2]==='%'?+m[1]/100:+m[1];};
 const tt=v=>typeof v==='string'?v:v===null?'':typeof v==='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15));
 const tb=v=>{if(typeof v==='boolean')return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();if(u==='TRUE')return true;if(u==='FALSE')return false;throw eV;};
 const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
 const od=(a,b)=>{let x=a===null?(typeof b==='number'?0:typeof b==='string'?'':false):a,y=b===null?(typeof a==='number'?0:typeof a==='string'?'':false):b;const p=rk(x),q=rk(y);if(p!==q)return p<q?-1:1;if(p===1){x=x.toLowerCase();y=y.toLowerCase();}return x<y?-1:x>y?1:0;};
 const sm=(a,b)=>a!==null&&b!==null&&rk(a)===rk(b);
 const rc=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
 const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(ci.has(x))throw eC;if(x.v===undefined){try{x.v=ev(x.a)}catch(e){x.v=e}if(x.v===null)x.v=0}if(typeof x.v==='object')throw x.v;return x.v;};
 const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
 const cq=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){let v=null;try{v=cv(c,r)}catch{}o.push(v);}return o;};
 const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(typeof v==='number')o.push(v);}else o.push(tn(ev(x)));}return o;};
 const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!sm(x,v))continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
 const fi=x=>{if(!Number.isFinite(x))throw eU;return x;};
 const gv=(a,i)=>Math.trunc(tn(ev(a[i])));
 const ag=a=>{const x=ns(a);let s=0;for(const v of x)s+=v;return[s,x.length];};
 const mm=(a,g)=>{const x=ns(a);let m=x.length?x[0]:0;for(const v of x)if(g?v>m:v<m)m=v;return m;};
 const sd=(a,l)=>{const t=tt(ev(a[0]));const n=a.length===2?gv(a,1):1;if(n<0)throw eV;return l?t.slice(0,n):n===0?'':t.slice(-n);};
 const pt=(a,k)=>{let n=Math.floor(tn(ev(a[0])));if(n<61||n>2958465)throw eU;const d=new Date(Z+n*D);return k===0?d.getUTCFullYear():k===1?d.getUTCMonth()+1:d.getUTCDate();};
 const AR={IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]};
 const F={
  SUM:a=>fi(ag(a)[0]),
  AVERAGE:a=>{const r=ag(a);if(!r[1])throw eD;return fi(r[0]/r[1]);},
  MIN:a=>mm(a,0),
  MAX:a=>mm(a,1),
  COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cq(q))if(typeof v==='number')n++;continue;}let v=null;try{v=ev(x)}catch{}if(typeof v==='number'||typeof v==='boolean')n++;else if(typeof v==='string')try{tn(v);n++}catch{}}return n;},
  IF:a=>{const c=tb(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false;},
  VLOOKUP:a=>{const v=ev(a[0]);if(v===null)throw eA;const q=rc(a[1]);if(!q)throw eV;const col=gv(a,2);const ap=a.length===4?tb(ev(a[3])):true;if(col<1)throw eV;if(col>q[3]-q[1]+1)throw eR;const k=lk(v,cq([2,q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)throw eA;return cv(q[1]+col-1,q[2]+k);},
  INDEX:a=>{const q=rc(a[0]);if(!q)throw eV;let row=gv(a,1);let col=1;if(a.length===3)col=gv(a,2);else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)throw eV;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)throw eR;return cv(q[1]+col-1,q[2]+row-1);},
  MATCH:a=>{const v=ev(a[0]);if(v===null)throw eA;const q=rc(a[1]);if(!q)throw eV;let t=1;if(a.length===3)t=Math.sign(gv(a,2));if(q[2]!==q[4]&&q[1]!==q[3])throw eA;const k=lk(v,cq(q),t);if(k<0)throw eA;return k+1;},
  CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)])s+=tt(v);}return s;},
  LEFT:a=>sd(a,1),
  RIGHT:a=>sd(a,0),
  LEN:a=>tt(ev(a[0])).length,
  DATE:a=>{const y=gv(a,0),m=gv(a,1),d=gv(a,2);if(y<1900||y>9999)throw eU;const s=(Date.UTC(y,m-1,1)-Z)/D+(d-1);if(!(s>=61&&s<=2958465))throw eU;return s;},
  YEAR:a=>pt(a,0),
  MONTH:a=>pt(a,1),
  DAY:a=>pt(a,2)
 };
 const ev=n=>{switch(n[0]){
  case 0:return n[1];
  case 1:return cv(n[1],n[2]);
  case 2:throw eV;
  case 3:throw eN;
  case 6:{const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return x===0?0:-x;}
  case 7:return tn(ev(n[1]))/100;
  case 4:{const f=F[n[1]];if(!f)throw eN;const r=AR[n[1]];if(r&&(n[2].length<r[0]||n[2].length>r[1]))throw eV;return f(n[2]);}
  case 5:return bn(n[1],ev(n[2]),ev(n[3]));
 }};
 const bn=(op,a,b)=>{
  if(op==='&')return tt(a)+tt(b);
  if(op==='='||op==='<>'||op[0]==='<'||op[0]==='>'){const o=od(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}
  const x=tn(a),y=tn(b);
  if(op==='/'){if(y===0)throw eD;return fi(x/y);}
  if(op==='^'){if(x===0&&y===0)throw eU;if(x===0&&y<0)throw eD;const q=Math.pow(x,y);if(Number.isNaN(q))throw eU;return fi(q);}
  return fi(op==='+'?x+y:op==='-'?x-y:x*y);
 };
 const fm=v=>typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':''+v;
 return L.filter(x=>x.f).map(x=>{try{return x.ref+'\t'+fm(cv(x.c,x.r))+'\n'}catch(e){return x.ref+'\t'+e.e+'\n'}}).join('');
}
const I2=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I2).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',run(fs.readFileSync(I2+'/'+id+'/workbook.txt','utf8')));}
