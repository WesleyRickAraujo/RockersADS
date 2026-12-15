/* Barra fixa "Relatórios anteriores" (direção visual 15/12/2026: preto da marca, mostarda, Archivo, sem emoji). Lê relatorios/lista.json. */
(function(){
  var BASE='/RockersADS/';
  var css='#rk-bar{position:fixed;top:0;left:0;right:0;z-index:9999;display:flex;justify-content:center;background:#141414;border-bottom:1px solid #2a2a2a;font-family:Archivo,system-ui,sans-serif}'+
  '#rk-bar .in{width:100%;max-width:520px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:2px 20px;box-sizing:border-box;min-height:48px}'+
  '#rk-bar .t{font-size:14px;font-weight:600;color:#d8d8d4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '#rk-bar button{font-family:inherit;font-size:14px;font-weight:700;color:#f2f2f0;background:none;border:0;border-radius:0;padding:0;min-height:44px;cursor:pointer;white-space:nowrap;text-decoration:underline;text-decoration-color:#ffbd59;text-decoration-thickness:2px;text-underline-offset:5px}'+
  '#rk-bar button:active{color:#ffbd59}'+
  '#rk-bar button:focus-visible,#rk-ov a:focus-visible,#rk-ov .x:focus-visible{outline:2px solid #ffbd59;outline-offset:2px}'+
  '#rk-ov{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.55);display:none;align-items:flex-start;justify-content:center;padding-top:60px}'+
  '#rk-ov.on{display:flex}'+
  '#rk-ov .p{width:calc(100% - 24px);max-width:480px;background:#fff;color:#151515;border-radius:0;border-top:3px solid #ffbd59;padding:8px 18px 12px;font-family:Archivo,system-ui,sans-serif;max-height:70vh;overflow:auto}'+
  '#rk-ov .h{display:flex;justify-content:space-between;align-items:center;font-size:18px;font-weight:800;font-stretch:115%;padding:10px 0}'+
  '#rk-ov .x{background:none;border:0;font:inherit;font-size:15px;font-weight:600;color:#6e6e6b;min-height:44px;cursor:pointer}'+
  '#rk-ov a{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:10px;align-items:baseline;padding:14px 0;border-top:1px solid #e2e2df;text-decoration:none;color:#3d3d3d;font-size:15px}'+
  '#rk-ov a b{font-weight:700;color:#151515;font-variant-numeric:tabular-nums}'+
  '#rk-ov a.cur{color:#151515;font-weight:700}'+
  '#rk-ov a i{font-style:normal;font-size:13px;font-weight:700;color:#9a5b00}';
  function go(lista){
    if(!lista||!lista.length)return;
    var path=location.pathname, cur=null;
    lista.forEach(function(r){ if(path.indexOf(r.arquivo)>-1) cur=r; });
    if(!cur) cur=lista[0];
    var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
    var bar=document.createElement('div'); bar.id='rk-bar';
    bar.innerHTML='<div class="in"><div class="t">Rocker\'s Burger, '+cur.data.slice(0,5)+'</div><button type="button">Relatórios anteriores</button></div>';
    var ov=document.createElement('div'); ov.id='rk-ov';
    var h='<div class="p"><div class="h">Relatórios <button type="button" class="x">Fechar</button></div>';
    lista.forEach(function(r,i){
      var href=(i===0)?BASE:BASE+'relatorios/'+r.arquivo;
      h+='<a href="'+href+'"'+(r===cur?' class="cur"':'')+'><b>'+r.data.slice(0,5)+'</b><span>'+r.titulo+'</span>'+(i===0?'<i>atual</i>':'<i></i>')+'</a>';
    });
    ov.innerHTML=h+'</div>';
    document.body.appendChild(bar); document.body.appendChild(ov);
    document.body.style.paddingTop=(parseFloat(getComputedStyle(document.body).paddingTop)||0)+48+'px';
    bar.querySelector('button').onclick=function(){ov.classList.add('on')};
    ov.querySelector('.x').onclick=function(){ov.classList.remove('on')};
    ov.onclick=function(e){if(e.target===ov)ov.classList.remove('on')};
  }
  fetch(BASE+'relatorios/lista.json',{cache:'no-store'}).then(function(r){return r.json()}).then(go).catch(function(){});
})();
