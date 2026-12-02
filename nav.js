(function(){
  var BASE='/RockersADS/';
  var css='#rk-bar{position:fixed;top:0;left:0;right:0;z-index:9999;display:flex;justify-content:center;background:rgba(6,8,7,.82);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid rgba(255,255,255,.08);font-family:Manrope,sans-serif}'+
  '#rk-bar .in{width:100%;max-width:440px;display:flex;align-items:center;justify-content:space-between;padding:10px 16px;box-sizing:border-box}'+
  '#rk-bar .t{font-size:12px;font-weight:800;color:rgba(255,255,255,.75);letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '#rk-bar button{font-family:Manrope,sans-serif;font-size:12px;font-weight:800;color:#3ecf8e;background:rgba(62,207,142,.1);border:1px solid rgba(62,207,142,.35);border-radius:999px;padding:6px 12px;cursor:pointer;white-space:nowrap}'+
  '#rk-ov{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.6);display:none;align-items:flex-start;justify-content:center;padding-top:56px}'+
  '#rk-ov.on{display:flex}'+
  '#rk-ov .p{width:calc(100% - 24px);max-width:416px;background:#141816;border:1px solid rgba(255,255,255,.11);border-radius:20px;padding:14px;font-family:Manrope,sans-serif;max-height:70vh;overflow:auto}'+
  '#rk-ov .h{display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:800;letter-spacing:.12em;color:rgba(255,255,255,.38);text-transform:uppercase;padding:2px 4px 10px}'+
  '#rk-ov .h span{cursor:pointer;font-size:16px;color:rgba(255,255,255,.6);letter-spacing:0}'+
  '#rk-ov a{display:flex;gap:10px;align-items:center;padding:12px 10px;border-radius:12px;text-decoration:none;color:rgba(255,255,255,.75);font-size:13px;font-weight:600}'+
  '#rk-ov a:hover{background:rgba(255,255,255,.05)}'+
  '#rk-ov a.cur{background:rgba(62,207,142,.08);color:#fff}'+
  '#rk-ov a b{font-weight:800;color:#fff;min-width:44px}'+
  '#rk-ov a i{font-style:normal;margin-left:auto;font-size:10px;font-weight:800;color:#3ecf8e;text-transform:uppercase;letter-spacing:.08em}';
  function go(lista){
    if(!lista||!lista.length)return;
    var path=location.pathname, cur=null;
    lista.forEach(function(r){ if(path.indexOf(r.arquivo)>-1) cur=r; });
    var naRaiz=!cur; if(naRaiz) cur=lista[0];
    var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
    var bar=document.createElement('div'); bar.id='rk-bar';
    bar.innerHTML='<div class="in"><div class="t">🎸 Rocker\'s · '+cur.data.slice(0,5)+' · '+cur.titulo+'</div><button type="button">📂 Anteriores ▾</button></div>';
    var ov=document.createElement('div'); ov.id='rk-ov';
    var h='<div class="p"><div class="h">Relatórios <span>✕</span></div>';
    lista.forEach(function(r,i){
      var href=(i===0)?BASE:BASE+'relatorios/'+r.arquivo;
      h+='<a href="'+href+'"'+(r===cur?' class="cur"':'')+'><b>'+r.data.slice(0,5)+'</b>'+r.titulo+(i===0?'<i>atual</i>':'')+'</a>';
    });
    ov.innerHTML=h+'</div>';
    document.body.appendChild(bar); document.body.appendChild(ov);
    document.body.style.paddingTop=(parseFloat(getComputedStyle(document.body).paddingTop)||0)+48+'px';
    bar.querySelector('button').onclick=function(){ov.classList.add('on')};
    ov.querySelector('.h span').onclick=function(){ov.classList.remove('on')};
    ov.onclick=function(e){if(e.target===ov)ov.classList.remove('on')};
  }
  fetch(BASE+'relatorios/lista.json',{cache:'no-store'}).then(function(r){return r.json()}).then(go).catch(function(){});
})();
