// node verify.mjs (no dependencies)
import assert from 'node:assert/strict';
const gcd=(a,b)=>b?gcd(b,a%b):a;
function f(a,b){a=BigInt(a);b=BigInt(b);let c=gcd(a,b);return (a/c)+'/'+(b/c);}
const pair=s=>s.split('/').map(BigInt);
function det(m){
  let n=m.length,d=1n;
  for(let k=0;k<n-1;k++){
    let p=m[k][k];assert(p>0n);
    for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){
      let x=p*m[i][j]-m[i][k]*m[k][j];assert(x%d===0n);m[i][j]=x/d;
    }
    d=p;
  }
  return n?m[n-1][n-1]:1n;
}
function resistance(v,E,w=E.map(()=>[1n,1n])){
  const l=w.reduce((a,[b])=>a*b,1n), M=Array.from({length:v},()=>Array(v).fill(0n));
  for(let i=0;i<E.length;i++){
    let [a,b]=E[i], [p,q]=w[i], c=(l/p)*q;
    M[a][a]+=c;M[b][b]+=c;M[a][b]-=c;M[b][a]-=c;
  }
  return f(l*det(M.slice(2).map(r=>r.slice(2))),det(M.slice(1).map(r=>r.slice(1))));
}
function expressionSets(templates,limit){
  const S=[new Set(),new Set(['1/1'])];
  for(let n=2;n<=limit;n++){
    const result=S[n]=new Set();
    for(let k=1;2*k<=n;k++)for(const A of S[k])for(const B of S[n-k]){
      const [a,b]=pair(A),[c,d]=pair(B);
      result.add(f(a*d+b*c,b*d));result.add(f(a*c,a*d+b*c));
    }
    for(let [v,E] of templates){
      const w=[];
      function gen(left,k){
        if(k===E.length){if(left===0)result.add(resistance(v,E,w));return;}
        for(let j=1;j<=left+k+1-E.length;j++)for(const r of S[j]){
          w.push(pair(r));gen(left-j,k+1);w.pop();
        }
      }
      gen(n,0);
    }
  }
  return S;
}
function coreValues(n) {
  const found=new Set();
  // When v=m the minimum-degree bound forces a cycle (including two parallel edges at m=2).
  for(let a=1;2*a<=n;a++)found.add(f(a*(n-a),n));
  for(let v=2;v<n;v++){
    const E=[],d=Array(v).fill(0),selected=[];
    for(let a=0;a<v;a++)for(let b=a+1;b<v;b++)E.push([a,b]);
    function visit() {
      const mask=(1<<n)-1,adj=Array.from({length:v},()=>[]);
      for(let i=0;i<n;i++){
        let [a,b]=E[selected[i]];
        adj[a].push([b,1<<i]);adj[b].push([a,1<<i]);
      }
      let union=0, inter=mask;
      function paths(i,verts,edges){
        if(i===1){union|=edges;inter&=edges;return;}
        for(let [j,id] of adj[i])if(!(verts&(1<<j)))paths(j,verts|(1<<j),edges|id);
      }
      paths(0,1,0);
      if(union===mask && inter===0)found.add(resistance(v,selected.map(i=>E[i])));
    }
    // 'need' is the sum over vertices of max(0, 2-degree).
    function gen(s,k,need){
      if(need>2*(n-k))return;
      if(k===n){visit();return;}
      for(let j=s;j<E.length;j++){
        const [a,b]=E[j], x=Number(d[a]<2)+Number(d[b]<2);
        if(need-x>2*(n-k-1))continue;
        d[a]++;d[b]++;selected.push(j);gen(j,k+1,need-x);selected.pop();d[a]--;d[b]--;
      }
    }
    gen(0,0,2*v);
  }
  return found;
}
const templates=[
 [4,[[0,2],[0,3],[1,2],[1,3],[2,3]]],
 [5,[[0,2],[0,3],[1,2],[1,4],[2,3],[2,4],[3,4]]]
];
const sp=expressionSets([],9), spbf=expressionSets(templates,8);
assert.deepEqual(sp.map(x=>x.size).slice(1),[1,2,4,9,22,53,131,337,869]);
assert.deepEqual(spbf.map(x=>x.size).slice(1),[1,2,4,9,23,57,151,421]);
assert(!sp[9].has('33/16'));
const cores=Array.from({length:9},(_,n)=>n>=2?coreValues(n):new Set());
for(let n=1;n<=8;n++){
  const full=new Set([f(n,1)]);
  for(let m=2;m<=n;m++)for(const r of cores[m]){
    const [a,b]=pair(r);full.add(f(a+BigInt(n-m)*b,b));
  }
  assert.equal(full.size,[0,1,2,4,9,23,57,151,427][n]);
  assert([...spbf[n]].every(x=>full.has(x)));
  const missing=[...full].filter(x=>!spbf[n].has(x));
  assert.deepEqual(missing.sort(),n<8?[]:['17/16','29/37','29/40','31/35','32/37','34/35']);
  console.log(n,cores[n].size,full.size,spbf[n].size,missing.join(','));
}
assert.equal(resistance(6,[[0,4],[0,5],[1,2],[1,3],[1,5],[2,3],[2,5],[3,4]]),'17/16');
console.log('Exact checks passed.');
