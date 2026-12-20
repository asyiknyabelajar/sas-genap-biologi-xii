(function(){'use strict';
const ROOT=document.getElementById('sasbio12x');if(!ROOT||ROOT.dataset.ready==='yes')return;ROOT.dataset.ready='yes';
const $=(id)=>document.getElementById(id), K='SAS_BIO12_PA_GITHUB_V1', R={bank:[],images:{},session:null,interval:null,done:false};
const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));

function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function norm(s){return String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,' ').trim().replace(/\s+(poin|salinan|individu|nukleotida|atp|cm)$/,'').replace(/\s*%$/,'').replace(/^kelompok\s+/,'').replace(/^kondisi\s+/,'').replace(/^(data\s+)/,'').replace(/,(?=\d)/g,'.')}
function correct(q,answer){if(q[3]==='pg')return answer===q[8];const variants=[q[8],...(q[9]||[])].map(norm);return variants.includes(norm(answer))}
function alloc(total,ratios){const raw=ratios.map(v=>v*total),base=raw.map(Math.floor);let rem=total-base.reduce((a,b)=>a+b,0);const order=raw.map((x,i)=>[i,x-base[i]]).sort((a,b)=>b[1]-a[1]);for(let i=0;i<rem;i++)base[order[i][0]]++;return base}
function selectSet(){let total=+$('sas12-total').value;let nIsian=total===30?5:total===40?5:10;let nPG=total-nIsian;let bab=$('sas12-bab').value;let diff=$('sas12-diff').value;let ratios=diff==='hots'?[.15,.25,.30,.30]:diff==='mudah'?[.40,.35,.20,.05]:[.25,.35,.25,.15];let result=[];['pg','isian'].forEach((kind,idx)=>{let n=idx===0?nPG:nIsian;let tar=alloc(n,ratios);let levels=['C2','C3','C4','C5'];for(let j=0;j<4;j++){let avail=shuffle(R.bank.filter(q=>q[3]===kind && q[2]===levels[j] && bab.includes(String(q[1]))));if(avail.length<tar[j])throw Error('Bank belum cukup pada '+levels[j]);result.push(...avail.slice(0,tar[j]))}});return shuffle(result)}
function save(){try{sessionStorage.setItem(K,JSON.stringify(R.session))}catch(e){}}
function getImage(q){
  if(!q[4])return '';
  const id=String(q[0]);
  if(!/^[A-Za-z0-9_-]+$/.test(id))return '<p class="note">ID gambar tidak dikenal.</p>';
  return '<img class="qimg" alt="Foto atau ilustrasi realistis untuk: '+escapeHtml(q[5])+' (data simulasi jika bergrafik)" loading="lazy" decoding="async" src="./gambar/'+id+'.jpg">';
}

function start(){if(!R.bank.length)return;try{R.session={ids:selectSet().map(q=>q[0]),answers:{},end:Date.now()+(+$('sas12-time').value*60000),duration:+$('sas12-time').value,total:+$('sas12-total').value,done:false};save();render()}catch(e){$('sas12-loading').textContent='Gagal memilih soal: '+e.message}}
function render(){let s=R.session;if(!s)return;const byId=new Map(R.bank.map(q=>[q[0],q]));let records=s.ids.map(id=>byId.get(id)).filter(Boolean);$('sasbio12x-setup').classList.add('hidden');$('sas12-results').classList.add('hidden');$('sas12-exam').classList.remove('hidden');let content=[];records.forEach((q,i)=>{let val=s.answers[q[0]]||'';let input;if(q[3]==='pg'){input=q[7].map((v,k)=>{let letter='ABCDE'[k];return '<label class="choice"><input type="radio" name="s12q'+i+'" data-qid="'+escapeHtml(q[0])+'" value="'+letter+'" '+(val===letter?'checked':'')+'><span><b>'+letter+'.</b> '+escapeHtml(v)+'</span></label>'}).join('')}else{input='<div class="qform"><label for="s12is'+i+'">Jawaban singkat</label><input type="text" autocomplete="off" id="s12is'+i+'" data-qid="'+escapeHtml(q[0])+'" value="'+escapeHtml(val)+'" placeholder="Isi angka / istilah tanpa kalimat panjang"></div>'}content.push('<article class="question" id="s12n'+i+'"><div class="qmeta">SOAL '+(i+1)+' · '+(q[3]==='pg'?'PILIHAN GANDA':'ISIAN')+' · '+escapeHtml(q[2])+' · BAB '+q[1]+' · '+escapeHtml(q[5])+'</div><p class="qtitle">'+escapeHtml(q[6])+'</p>'+getImage(q)+input+'</article>')});$('sas12-questions').innerHTML=content.join('');$('sas12-exam').scrollIntoView({behavior:'smooth',block:'start'});update();if(R.interval)clearInterval(R.interval);R.interval=setInterval(tick,1000);tick()}
function tick(){if(!R.session||R.session.done)return;let rem=Math.max(0,R.session.end-Date.now());let m=Math.floor(rem/60000),s=Math.floor((rem%60000)/1000);$('sas12-timer').textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');$('sas12-timer').style.color=rem<300000?'#a54438':'#103f32';if(rem===0)finish(true)}
function update(){if(!R.session)return;const ans=R.session.answers;let n=R.session.ids.filter(id=>String(ans[id]??'').trim()!=='').length;let total=R.session.ids.length;$('sas12-progresslabel').textContent='Terjawab '+n+' dari '+total;$('sas12-bar').style.width=(n/total*100)+'%'}
function finish(auto){if(!R.session||R.session.done)return;let s=R.session;let done=s.ids.filter(x=>String(s.answers[x]||'').trim()!=='').length;if(!auto && done<s.ids.length && !confirm('Masih ada '+(s.ids.length-done)+' soal kosong. Tetap kumpulkan sekarang?'))return;if(!auto && !confirm('Selesai mengerjakan dan tampilkan nilai?'))return;s.done=true;save();if(R.interval)clearInterval(R.interval);const byId=new Map(R.bank.map(x=>[x[0],x]));let rows=s.ids.map(id=>byId.get(id)).filter(Boolean);let p=rows.filter(x=>x[3]==='pg'),t=rows.filter(x=>x[3]==='isian');let cp=p.filter(x=>correct(x,s.answers[x[0]]||'')).length,ci=t.filter(x=>correct(x,s.answers[x[0]]||'')).length;let weighted=(cp/(p.length||1)*80)+(ci/(t.length||1)*20);$('sas12-exam').classList.add('hidden');$('sas12-results').classList.remove('hidden');$('sas12-score').textContent=weighted.toFixed(1).replace('.',',')+' / 100';$('sas12-summary').textContent='Pilihan ganda benar '+cp+' dari '+p.length+' (bobot 80%); isian cocok '+ci+' dari '+t.length+' (bobot 20%). '+(auto?'Waktu habis; latihan dikumpulkan otomatis.':'Latihan selesai.')+' Periksa pembahasan di bawah.';let r=[];rows.forEach((q,i)=>{let answer=s.answers[q[0]]||'(kosong)',ok=correct(q,s.answers[q[0]]||'');let key=q[3]==='pg'?q[8]:q[8];r.push('<div class="qreview '+(ok?'ok':'bad')+'"><details><summary>Soal '+(i+1)+' · '+(ok?'BENAR':'PERLU DIPERIKSA')+' · '+escapeHtml(q[2])+' · '+escapeHtml(q[5])+'</summary><p><strong>Pertanyaan:</strong> '+escapeHtml(q[6])+'</p><p><strong>Jawaban Anda:</strong> '+escapeHtml(answer)+'</p><p><strong>Kunci / model:</strong> '+escapeHtml(key)+'</p><p><strong>Pembahasan:</strong> '+escapeHtml(q[10])+'</p></details></div>')});$('sas12-reviews').innerHTML=r.join('');$('sas12-results').scrollIntoView({behavior:'smooth',block:'start'})}
function reset(){if(R.interval)clearInterval(R.interval);R.session=null;try{sessionStorage.removeItem(K)}catch(e){};$('sas12-results').classList.add('hidden');$('sas12-exam').classList.add('hidden');$('sasbio12x-setup').classList.remove('hidden');$('sasbio12x-setup').scrollIntoView({behavior:'smooth'})}
ROOT.addEventListener('change',e=>{let el=e.target,id=el.dataset?.qid;if(id&&R.session&&!R.session.done){R.session.answers[id]=el.value;save();update()}});ROOT.addEventListener('input',e=>{let el=e.target,id=el.dataset?.qid;if(id&&R.session&&!R.session.done){R.session.answers[id]=el.value;save();update()}});
$('sas12-start').addEventListener('click',start);$('sas12-finish').addEventListener('click',()=>finish(false));$('sas12-finish2').addEventListener('click',()=>finish(false));$('sas12-restart').addEventListener('click',reset);$('sas12-print').addEventListener('click',()=>window.print());
(async()=>{
  try {
    const response=await fetch('./data/bank.json', {cache:'default'});
    if(!response.ok)throw Error('Gagal mengunduh bank soal (HTTP '+response.status+').');
    R.bank=await response.json();
    if(!Array.isArray(R.bank)||R.bank.length!==1000)throw Error('Bank soal tidak lengkap.');
    $('sas12-loading').textContent='Bank siap: '+R.bank.length+' soal; 157 soal bergambar.';
    $('sas12-start').disabled=false;
    try{
      const old=JSON.parse(sessionStorage.getItem(K)||'null');
      if(old&&Array.isArray(old.ids)&&old.ids.length&&!old.done){R.session=old;render()}
    }catch(e){}
  }catch(e){
    $('sas12-loading').innerHTML='<span class="error">'+escapeHtml(e.message)+' Periksa file data/bank.json dan jalankan melalui GitHub Pages atau server lokal, bukan dengan membuka index.html langsung.</span>';
  }
})();
})();

