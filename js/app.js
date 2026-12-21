(function(){
var S=window.STORE,P=window.PRODUCTS,$=function(i){return document.getElementById(i)};
var cat="All",cart={};
try{cart=JSON.parse(localStorage.getItem("pt_cart")||"{}")}catch(e){}
var money=function(v){return S.currency+v.toFixed(2)};
var wa=function(t){return "https://wa.me/"+S.whatsapp+"?text="+encodeURIComponent(t)};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var find=function(sku){return P.filter(function(x){return x.sku===sku})[0]};
var cats=["All"].concat(P.map(function(x){return x.cat}).filter(function(v,i,a){return a.indexOf(v)===i}));
$("banner").textContent=S.previewBanner;$("city").textContent=S.city;$("fab").href=wa("Hi "+S.name+", I have a question about your products.");
function chips(){$("chips").innerHTML=cats.map(function(c){return '<button class="chip" aria-pressed="'+(c===cat)+'" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join("")}
function grid(){
  var q=$("q").value.trim().toLowerCase(),o=$("sort").value;
  var L=P.filter(function(x){return (cat==="All"||x.cat===cat)&&(x.name+" "+x.brand+" "+x.sub+" "+x.desc).toLowerCase().indexOf(q)>-1});
  if(o==="lo")L.sort(function(a,b){return a.price-b.price});if(o==="hi")L.sort(function(a,b){return b.price-a.price});
  $("count").textContent=L.length+" products";
  $("grid").innerHTML=L.length?L.map(function(x){return '<article class="card"><img src="'+esc(x.image)+'" alt="'+esc(x.name)+'" loading="lazy" data-v="'+x.sku+'"><div class="info"><span class="cat">'+esc(x.cat)+' / '+esc(x.sub)+'</span><span class="name">'+esc(x.name)+'</span><span class="sku">'+x.sku+'</span><span class="price">'+money(x.price)+'</span><div class="row"><button class="add" data-a="'+x.sku+'">Add to cart</button><a class="ask" target="_blank" rel="noopener" href="'+wa("Hi "+S.name+", is the "+x.name+" ("+money(x.price)+") available?")+'">Ask</a></div></div></article>'}).join(""):'<div class="empty">No products match. Try another word or category.</div>';
}
function items(){return Object.keys(cart).map(function(k){return {x:find(k),q:cart[k]}}).filter(function(i){return i.x})}
function sum(){return items().reduce(function(s,i){return s+i.x.price*i.q},0)}
function save(){try{localStorage.setItem("pt_cart",JSON.stringify(cart))}catch(e){}}
function render(){
  var L=items();$("count2").textContent=L.reduce(function(s,i){return s+i.q},0);
  $("lines").innerHTML=L.length?L.map(function(i){return '<div class="line"><img src="'+esc(i.x.image)+'" alt=""><div class="n">'+esc(i.x.name)+'<br><b>'+money(i.x.price*i.q)+'</b></div><div class="qty"><button data-m="'+i.x.sku+'" aria-label="Remove one">-</button> '+i.q+' <button data-p="'+i.x.sku+'" aria-label="Add one">+</button></div></div>'}).join(""):'<p style="color:var(--mute)">Your cart is empty. Add something from the shop.</p>';
  $("total").textContent=money(sum());save();
}
function text(){var f=$("f");return "New order from "+S.name+" store\n"+items().map(function(i){return i.q+" x "+i.x.name+" ("+i.x.sku+") - "+money(i.x.price*i.q)}).join("\n")+"\nTotal: "+money(sum())+"\nName: "+f.name.value+"\nPhone: "+f.phone.value+"\nNote: "+(f.note.value||"-")}
function ready(){if(!items().length){$("msg").textContent="Add at least one item first.";return false}return $("f").reportValidity()}
function open(on){$("drawer").classList.toggle("open",on);$("shade").classList.toggle("on",on)}
function view(sku){var x=find(sku);$("modal").innerHTML='<div class="box"><img src="'+esc(x.image)+'" alt="'+esc(x.name)+'"><div class="t"><span class="cat">'+esc(x.cat)+' / '+esc(x.sub)+'</span><h2 style="margin:0">'+esc(x.name)+'</h2><span class="sku">'+x.sku+' - '+esc(x.brand)+'</span><p style="color:var(--mute);margin:0">'+esc(x.desc)+'</p><span class="price">'+money(x.price)+'</span><button class="add" data-a="'+x.sku+'">Add to cart</button><a class="ask" target="_blank" rel="noopener" href="'+wa("Hi "+S.name+", is the "+x.name+" available?")+'">Ask on WhatsApp</a><button class="chip" data-x="1">Close</button></div></div>';$("modal").classList.add("on");$("shade").classList.add("on")}
document.addEventListener("click",function(e){var t=e.target;
  if(t.dataset.c){cat=t.dataset.c;chips();grid()}
  if(t.dataset.a){cart[t.dataset.a]=(cart[t.dataset.a]||0)+1;render();$("modal").classList.remove("on");open(true)}
  if(t.dataset.p){cart[t.dataset.p]++;render()}
  if(t.dataset.m){if(--cart[t.dataset.m]<=0)delete cart[t.dataset.m];render()}
  if(t.dataset.v)view(t.dataset.v);
  if(t.dataset.x||t.id==="shade"){$("modal").classList.remove("on");open(false)}
});
["q","sort"].forEach(function(i){$(i).oninput=grid});
$("open").onclick=function(){open(true)};$("close").onclick=function(){open(false)};
$("wa").onclick=function(){if(ready())window.open(wa(text()),"_blank","noopener")};
function post(data,m,ok,done){m.textContent="Sending...";
  fetch(S.formspree,{method:"POST",headers:{"Accept":"application/json","Content-Type":"application/json"},body:JSON.stringify(data)})
  .then(function(r){if(!r.ok)throw 0;m.textContent=ok;done()}).catch(function(){m.textContent="Could not send the form. Use the WhatsApp button instead."})}
$("f").onsubmit=function(e){e.preventDefault();if(!ready())return;post({name:this.name.value,phone:this.phone.value,order:text()},$("msg"),"Order sent. We will contact you soon.",function(){cart={};render();$("f").reset()})};
$("cf").onsubmit=function(e){e.preventDefault();var f=this;post({name:f.name.value,phone:f.phone.value,message:f.message.value},$("cm"),"Message sent. We will reply soon.",function(){f.reset()})};
$("cw").onclick=function(){var f=$("cf");window.open(wa("Hi "+S.name+", I'm "+(f.name.value||"a customer")+". "+f.message.value),"_blank","noopener")};
chips();grid();render();
})();
