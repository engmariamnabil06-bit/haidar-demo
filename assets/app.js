// cross-section layer reveal
document.querySelectorAll('.ly').forEach(function(l){
  l.addEventListener('click',function(){l.classList.toggle('open')});
});
// single-choice questions
document.querySelectorAll('.qa[data-mcq]').forEach(function(q){
  var opts=q.querySelectorAll('.opt');
  opts.forEach(function(o){
    o.addEventListener('click',function(){
      if(q.dataset.done==='1')return;
      opts.forEach(function(x){x.classList.remove('on')});
      o.classList.add('on');
      var ok=o.dataset.ok==='1';
      o.classList.add(ok?'correct':'wrong');
      if(!ok){q.querySelectorAll('.opt').forEach(function(x){if(x.dataset.ok==='1')x.classList.add('correct')});}
      q.dataset.done='1';
      var fb=q.querySelector('.fb');
      if(fb){fb.textContent=ok?'إجابة صحيحة ✓':'الإجابة الصحيحة مظللة ✓';fb.style.display='block';}
    });
  });
});
// model answer reveal
document.querySelectorAll('[data-model]').forEach(function(b){
  b.addEventListener('click',function(){
    var m=document.getElementById(b.dataset.model);
    m.classList.toggle('show');
    b.textContent=m.classList.contains('show')?'اخفي الإجابة النموذجية':'اعرض الإجابة النموذجية';
  });
});
// exam timer
var t=document.getElementById('timer');
if(t){
  var total=parseInt(t.dataset.min||'15',10)*60;
  setInterval(function(){
    if(total<=0){t.querySelector('span').textContent='00:00';return;}
    total--;
    var m=String(Math.floor(total/60)).padStart(2,'0'),s=String(total%60).padStart(2,'0');
    t.querySelector('span').textContent=m+':'+s;
  },1000);
}
