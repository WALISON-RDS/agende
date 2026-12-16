(function(){
var WHATS="5561998051477";
var SERVICOS=["Elétrica","Eletrônica","Molejos e suspensão","Solda","Outro / não sei"];
var st={s:null,d:null,t:null};
var I=function(p){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>'};
var ICO={"Elétrica":I("M13 2 4 14h7l-1 8 9-12h-7z"),"Eletrônica":I("M7 7h10v10H7zM10 2v5M14 2v5M10 17v5M14 17v5M2 10h5M2 14h5M17 10h5M17 14h5"),"Molejos e suspensão":I("M12 2v3l-6 2.5 12 3-12 3 12 3-6 2.5v3"),"Solda":I("M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"),"Outro / não sei":I("M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7 6.3 21l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4z")};
var $=function(i){return document.getElementById(i)};
function pad(n){return String(n).padStart(2,"0")}
function iso(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
function horarios(d){var w=d.getDay(),h=[];if(w===0)return h;var ult=w===6?11:17;for(var x=8;x<=ult;x++){h.push(x)}return h}
function chip(txt,pressed,fn,cls){var b=document.createElement("button");b.type="button";b.className="chip"+(cls?" "+cls:"");b.setAttribute("aria-pressed",pressed?"true":"false");if(typeof txt==="string")b.textContent=txt;else b.appendChild(txt);b.addEventListener("click",fn);return b}
var dias=[];var hoje=new Date();
var dw=hoje.getDay(),fim=(dw===0?6:6-dw)+7;for(var i=0;i<=fim;i++){var d=new Date(hoje.getFullYear(),hoje.getMonth(),hoje.getDate()+i);if(d.getDay()!==0)dias.push(d)}
function renderServ(){var c=$("services");c.textContent="";SERVICOS.forEach(function(n){var w=document.createElement("span");w.className="svc";w.innerHTML=ICO[n]||"";var x=document.createElement("span");x.textContent=n;w.appendChild(x);c.appendChild(chip(w,st.s===n,function(){st.s=n;renderServ();update()}))})}
function renderDias(){var c=$("days");c.textContent="";["Seg","Ter","Qua","Qui","Sex","Sáb"].forEach(function(n){var h=document.createElement("div");h.className="dh";h.textContent=n;c.appendChild(h)});
for(var k=0;k<dias[0].getDay()-1;k++){c.appendChild(document.createElement("div"))}
dias.forEach(function(d){var k=iso(d),w=document.createElement("div");var b=document.createElement("b");b.textContent=pad(d.getDate());var s2=document.createElement("span");s2.textContent=k===iso(hoje)?"hoje":d.toLocaleDateString("pt-BR",{month:"short"}).replace(".","");w.className="day";w.append(b,s2);var bt=chip(w,st.d===k,function(){st.d=k;st.t=null;renderDias();renderSlots();update()});bt.className="chip day";c.appendChild(bt)})}
function renderSlots(){var c=$("slots"),e=$("slotsEmpty");c.textContent="";if(!st.d){e.hidden=false;e.textContent="Escolha um dia para ver os horários.";return}
var p=st.d.split("-"),d=new Date(+p[0],+p[1]-1,+p[2]),now=new Date(),lim=now.getHours()+1;var hs=horarios(d).filter(function(h){return iso(d)!==iso(now)||h>lim});
if(!hs.length){e.hidden=false;e.textContent="Não há mais horários neste dia. Escolha outro dia.";return}
e.hidden=true;hs.forEach(function(h){var t=pad(h)+":00";c.appendChild(chip(t,st.t===t,function(){st.t=t;renderSlots();update()}))})}
function dataTxt(){var p=st.d.split("-"),d=new Date(+p[0],+p[1]-1,+p[2]);return d.toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long"})}
function faltando(){var f=[];if(!st.s)f.push("o serviço");if(!st.d)f.push("o dia");if(!st.t)f.push("o horário");if(!$("nome").value.trim())f.push("seu nome");if($("tel").value.replace(/\D/g,"").length<10)f.push("seu telefone com DDD");if($("placa").value.trim().length<7)f.push("a placa");if(!$("veiculo").value.trim())f.push("o veículo");return f}
function update(){var f=faltando(),a=$("send");a.setAttribute("aria-disabled",f.length?"true":"false");var m=$("msg");m.className="msg";m.textContent=f.length?"Falta informar: "+f.join(", ")+".":"Tudo pronto. Toque no botão para abrir o WhatsApp."}
function link(){var t="Olá, Master Truck Peças e Serviços! Quero agendar um serviço na oficina.\n\nServiço: "+st.s+"\nDia: "+dataTxt()+"\nHorário: "+st.t+"\n\nNome: "+$("nome").value.trim()+"\nTelefone: "+$("tel").value.trim()+"\nPlaca: "+$("placa").value.trim().toUpperCase()+"\nVeículo: "+$("veiculo").value.trim();var o=$("obs").value.trim();if(o)t+="\nObservação: "+o;return"https://wa.me/"+WHATS+"?text="+encodeURIComponent(t)}
$("send").addEventListener("click",function(e){var f=faltando();if(f.length){e.preventDefault();var m=$("msg");m.className="msg err";m.textContent="Antes de enviar, informe: "+f.join(", ")+".";return}this.href=link()});
["nome","tel","placa","veiculo","obs"].forEach(function(i){$(i).addEventListener("input",update)});
renderServ();renderDias();renderSlots();update();
})();
