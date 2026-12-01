import fs from'node:fs';
const[eV,eD,eR,eN,eA,eU,eC]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c})),D=864e5,Z=Date.UTC(1899,11,30),T=c=>{throw c};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([_A-Za-z][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const tk=s=>[...s.matchAll(TR)].map(m=>m[1]!==undefined?[0,+m[1]]:m[2]!==undefined?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]!==undefined?[1,m[3]]:m[4]!==undefined?[2,m[4].toUpperCase()]:[3,m[5]]);
let Q=[],j=0,NL=[],M,u;
const op=v=>j<Q.length&&Q[j][0]===3&&Q[j][1]===v;
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
function B(l){let a=l===4?P():B(l+1);while(j<Q.length&&Q[j][0]===3&&LV[l].includes(Q[j][1])){const p=Q[j++][1];a=[5,p,a,l===4?P():B(l+1)];}return a;}
function P(){let a=R();while(op('%')){j++;a=[7,a];}return a;}
function R(){
 if(op('-')||op('+')){const o=Q[j++][1];return[6,o,R()];}
 const t=Q[j++];
 if(!t)T(0);
 if(t[0]===0)return[0,t[1]];
 if(t[0]===1){const m=t[1].match(/[A-Z]|\d+/g),a=m[0].charCodeAt(0)-64,x=+m[1];if(m.length===2){const n=[2,a,x,a,x];NL.push(n);return n;}const b=m[2].charCodeAt(0)-64,y=+m[3],n=[2,Math.min(a,b),Math.min(x,y),Math.max(a,b),Math.max(x,y)];NL.push(n);return n;}
 if(t[0]===2){if(op('(')){j++;const a=[];for(;!op(')')&&a.push(B(0));)if(op(','))j++;else break;if(!op(')'))T(0);j++;return[4,t[1],a];}if(t[1]==='TRUE')return[0,true];if(t[1]==='FALSE')return[0,false];return[3,t[1]];}
 if(t[1]==='('){const e=B(0);if(!op(')'))T(0);j++;return e;}
 T(0);
}
const PF=s=>{Q=tk(s);j=0;NL=[];const t=B(0);if(j<Q.length)T(0);return t;};
function run(x){
 const L=[];
 for(const l of x.split('\n')){
  if(!l)continue;
  const t=l.indexOf('\t'),s=l.slice(t+1),c=l.charCodeAt(0)-64,r=+l.slice(1,t),ref=l.slice(0,t),f=s[0]==='=';
  const a=f?PF(s.slice(1)):null,g=NL;
  const v=f?undefined:s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  L.push({c,r,ref,f,a,g,v});
 }
 const at=[];
 for(const c of L)at[c.r*32+c.c]=c;
 const fs=L.filter(c=>c.f),dp=new Map();
 for(const f of fs)dp.set(f,fs.filter(g=>f.g.some(n=>g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])));
 const ci=new Set();
 for(const f of fs){const sn=new Set([f]);let st=[...dp.get(f)],w;while(w=st.pop()){if(w===f){ci.add(f);break;}if(sn.has(w))continue;sn.add(w);st.push(...dp.get(w));}}
 const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const tn=v=>typeof v==='number'?v:v===null?0:typeof v==='boolean'?v?1:0:(M=NR.exec(v))?M[2]==='%'?+M[1]/100:+M[1]:T(eV);
 const tt=v=>typeof v==='string'?v:v===null?'':typeof v==='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
 const tb=v=>typeof v==='boolean'?v:v===null?false:typeof v==='number'?v!==0:(u=v.toUpperCase())==='TRUE'?true:u==='FALSE'?false:T(eV);
 const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
 const od=(a,b)=>{if(a===null)a=rk(b)===0?0:rk(b)===1?'':false;if(b===null)b=rk(a)===0?0:rk(a)===1?'':false;const p=rk(a),q=rk(b);if(p!==q)return p<q?-1:1;if(p===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
 const rc=n=>n[0]===2?n:null;
 const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(ci.has(x))T(eC);if(x.v===undefined){try{x.v=ev(x.a)}catch(e){x.v=e}if(x.v===null)x.v=0}if(x.v&&x.v.e)T(x.v);return x.v;};
 const cc=(q,k)=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){let v=null;if(k)try{v=cv(c,r)}catch{}else v=cv(c,r);o.push(v);}return o;};
 const ns=a=>a.flatMap(x=>{const q=rc(x);return q?cc(q).filter(v=>typeof v==='number'):[tn(ev(x))];});
 const lk=(v,l,t)=>{let f=-1,k=0;for(const x of l){if(x!==null&&rk(x)===rk(v)){const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}k++;}return f;};
 const fi=x=>Number.isFinite(x)?x:T(eU);
 const gv=(a,i)=>Math.trunc(tn(ev(a[i])));
 const sd=(a,l)=>{const t=tt(ev(a[0])),n=a.length===2?gv(a,1):1;if(n<0)T(eV);return l?t.slice(0,n):n===0?'':t.slice(-n);};
 const pt=(a,k)=>{let n=Math.floor(tn(ev(a[0])));if(n<61||n>2958465)T(eU);const d=new Date(Z+n*D);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
 const vt=a=>{const v=ev(a[0]);if(v===null)T(eA);const q=rc(a[1]);if(!q)T(eV);return[v,q];};
 const AR={IF:'23',VLOOKUP:'34',INDEX:'23',MATCH:'23',LEFT:'12',RIGHT:'12',LEN:'11',DATE:'33',YEAR:'11',MONTH:'11',DAY:'11'};
 const F={
  SUM:a=>fi(ns(a).reduce((s,v)=>s+v,0)),
  AVERAGE:a=>{const x=ns(a);return x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):T(eD);},
  MIN:a=>{const x=ns(a);return x.length?Math.min(...x):0;},
  MAX:a=>{const x=ns(a);return x.length?Math.max(...x):0;},
  COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cc(q,1))if(typeof v==='number')n++;continue;}try{const v=ev(x);if(typeof v==='number'||typeof v==='boolean')n++;else if(typeof v==='string'){tn(v);n++;}}catch{}}return n;},
  IF:a=>tb(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false,
  VLOOKUP:a=>{const[v,q]=vt(a);const col=gv(a,2),ap=a.length===4?tb(ev(a[3])):true;if(col<1)T(eV);if(col>q[3]-q[1]+1)T(eR);const k=lk(v,cc([2,q[1],q[2],q[1],q[4]],1),ap?1:0);return k<0?T(eA):cv(q[1]+col-1,q[2]+k);},
  INDEX:a=>{const q=rc(a[0]);if(!q)T(eV);let row=gv(a,1),col=1;if(a.length===3)col=gv(a,2);else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)T(eV);if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)T(eR);return cv(q[1]+col-1,q[2]+row-1);},
  MATCH:a=>{const[v,q]=vt(a);const t=a.length===3?Math.sign(gv(a,2)):1;if(q[2]!==q[4]&&q[1]!==q[3])T(eA);const k=lk(v,cc(q,1),t);return k<0?T(eA):k+1;},
  CONCAT:a=>a.map(x=>{const q=rc(x);return(q?cc(q):[ev(x)]).map(tt).join('')}).join(''),
  LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>tt(ev(a[0])).length,
  DATE:a=>{const y=gv(a,0),m=gv(a,1),d=gv(a,2);if(y<1900||y>9999)T(eU);const s=(Date.UTC(y,m-1,d)-Z)/D;return s>=61&&s<=2958465?s:T(eU);},
  YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)
 };
 const ev=n=>{switch(n[0]){
  case 0:return n[1];
  case 2:return n[1]===n[3]&&n[2]===n[4]?cv(n[1],n[2]):T(eV);
  case 3:throw eN;
  case 6:{const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return x===0?0:-x;}
  case 7:return tn(ev(n[1]))/100;
  case 4:{const f=F[n[1]],r=AR[n[1]];if(!f)throw eN;if(r&&(n[2].length<r[0]||n[2].length>r[1]))throw eV;return f(n[2]);}
  case 5:return bn(n[1],ev(n[2]),ev(n[3]));
 }};
 const bn=(op,a,b)=>{
  if(op==='&')return tt(a)+tt(b);
  if("=<><=>=".includes(op)){const o=od(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
  const x=tn(a),y=tn(b);
  if(op==='/')return y===0?T(eD):fi(x/y);
  if(op==='^'){if(!x&&!y)T(eU);if(!x&&y<0)T(eD);const q=Math.pow(x,y);return Number.isNaN(q)?T(eU):fi(q);}
  return fi(op==='+'?x+y:op==='-'?x-y:x*y);
 };
 const fm=v=>typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':''+v;
 return L.filter(x=>x.f).map(x=>{let v;try{v=fm(cv(x.c,x.r))}catch(e){v=e.e}return x.ref+'\t'+v+'\n'}).join('');
}
const I2=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I2).sort()){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',run(fs.readFileSync(I2+'/'+id+'/workbook.txt','utf8')));}
