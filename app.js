/* 食光轮盘 · 本地持久化响应式应用 */
(function(){
'use strict';

/* ---------- 图标（全 SVG，不使用表情） ---------- */
const P={
 home:'<path d="M3 10.7 12 3l9 7.7V21H3z"/><path d="M9.5 21v-7h5v7"/>',
 search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m20 20-4-4"/>',
 wheel:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/>',
 chart:'<path d="M3 21h18"/><path d="M6 21v-6M11 21V7M16 21v-9M21 21V4"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
 back:'<path d="m15 5-7 7 7 7"/>',
 edit:'<path d="M4 20h4L18 10l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
 settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
 pin:'<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
 download:'<path d="M12 3v12m0 0 4-4m-4 4-4-4M4 20h16"/>',
 upload:'<path d="M12 21V9m0 0 4 4m-4-4-4 4M4 4h16"/>',
 swap:'<path d="M4 8h13m0 0-3-3m3 3-3 3M20 16H7m0 0 3-3m-3 3 3 3"/>',
 share:'<path d="M12 16V3m0 0L8 7m4-4 4 4M5 14v6h14v-6"/>',
 thumbs:'<path d="M7 10v10H4V10zM7 10l4-7c1.6 0 2.5 1 2.2 2.6L12.8 9H19c1.3 0 2 1 1.7 2.2l-2 7c-.2.8-1 1.3-1.8 1.3H7"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
 refresh:'<path d="M20 11a8 8 0 1 0-2 6M20 5v6h-6"/>',
 minus:'<path d="M5 12h14"/>'
};
function ic(n,s){s=s||18;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||'')+'</svg>'}
function star(on,s){s=s||14;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="'+(on?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true">'+P.star+'</svg>'}
function starsHTML(n,s){let h='<span class="stars">';for(let i=1;i<=5;i++)h+=star(i<=Math.round(n),s);return h+'</span>'}
function installIcons(root){root.querySelectorAll('[data-icon]').forEach(e=>{e.innerHTML=ic(e.dataset.icon,e.dataset.size?Number(e.dataset.size):18)})}

/* ---------- 种子数据 ---------- */
const SEED=[
 ['d02','香辣鸡腿饭','二食堂','B1 盖饭',16,'香辣','招牌,下饭','鸡腿肉足，辣度适中，米饭管够',4.7,98,6],
 ['d03','麻辣香锅','二食堂','B3 风味',18,'特辣','可选辣度,重口','自选配菜，高峰排队较长',4.6,75,9],
 ['d05','酸辣粉','一食堂','A2 小吃',8,'微辣','酸爽,便宜','酸辣开胃，分量偏小',4.4,152,7],
 ['d06','牛肉拉面','一食堂','A1 面食',13,'不辣','汤头好','清汤配牛肉，常年稳定',4.7,110,6],
 ['d07','轻食鸡胸碗','一食堂','C1 轻食',19,'不辣','低卡,清爽','鸡胸肉配时蔬，适合控卡',4.3,42,3],
 ['d08','糖醋里脊','二食堂','B1 盖饭',15,'不辣','甜口','外酥里嫩，甜口爱好者优选',4.6,88,5],
 ['d09','手工水饺','一食堂','A4 饺子',12,'不辣','手工,管饱','皮薄馅足，蘸料自取',4.5,71,4],
 ['d10','烤肠','一食堂','A2 小吃',5,'微辣','快手','赶时间的快速选择',4.2,203,2],
 ['d11','咖喱鸡饭','二食堂','B2 简餐',15,'微辣','浓郁','咖喱味足，配米饭刚好',4.4,56,5],
 ['d13','炸鸡块','二食堂','B2 简餐',17,'不辣','酥脆','现炸鸡块，等待时间略长',4.6,91,6],
 ['d15','蛋炒饭','一食堂','A3 盖饭',10,'不辣','不踩雷','基础款，价格友好',4.1,143,3],
 ['d16','关东煮','一食堂','A2 小吃',7,'不辣','暖胃','汤底清淡，适合加餐',4.3,118,2],
 ['d18','凉皮','一食堂','A2 小吃',8,'微辣','夏天必备','爽口筋道，辣度可调',4.4,97,3],
 ['d19','红烧肉','二食堂','B1 盖饭',18,'不辣','硬菜,肥而不腻','五花肉炖得软糯，酱汁拌饭一绝',4.7,96,6],
 ['d20','意大利面','一食堂','C3 西式',16,'不辣','西式,肉酱','肉酱浓郁，面条弹牙',4.5,61,5],
 ['d21','豆浆油条','一食堂','A5 早餐',5,'不辣','早八救星','经典早餐组合',4.4,82,1],
 ['d22','双皮奶','一食堂','C2 甜品',9,'不辣','饭后甜点','甜度适中，冷藏更佳',4.6,54,2],
 ['d23','披萨','一食堂','C3 西式',20,'不辣','西式,现烤','现烤芝士拉丝，适合两人分食',4.6,78,7],
 ['d24','汉堡薯条','二食堂','B5 快餐',15,'不辣','快餐,快手','现煎肉饼配薯条，赶时间的选择',4.4,88,3],
 ['d25','小笼包','一食堂','A5 早餐',8,'不辣','蒸点,趁热','皮薄汁多，一笼六个，早餐常点',4.5,88,3],
 ['d26','方便面','一食堂','A2 小吃',6,'微辣','快手,便宜','开水一冲就好，赶时间或夜宵首选',4.0,124,1],
 ['d27','锅贴','一食堂','A4 饺子',10,'不辣','现煎,配醋','底面煎得焦脆，配醋更香',4.5,76,4]
].map(r=>({id:r[0],name:r[1],canteen:r[2],window:r[3],price:r[4],spicy:r[5],tags:r[6].split(','),desc:r[7],baseScore:r[8],baseVotes:r[9],baseQueue:r[10],theme:Number(r[0].slice(1))%8,image:'images/'+r[0]+'.jpg'}));

const SEED_REVIEWS=[
 ['d02','鸡腿大块，辣度可接受，配米饭刚好',5,'好吃','香辣','足',1],
 ['d03','好吃但高峰排队久，建议错峰',3,'一般','特辣','足',3],
 ['d05','酸辣粉永远的神，不能吃辣慎选',5,'好吃','微辣','偏少',1],
 ['d19','肥而不腻，酱汁拌饭一绝',5,'好吃','不辣','足',2],
 ['d20','肉酱给得足，面条弹牙',4,'好吃','不辣','足',3],
 ['d23','现烤芝士拉丝，两人分刚好',4,'好吃','不辣','足',5],
 ['d24','出餐快，薯条现炸，赶课首选',4,'好吃','不辣','足',1],
 ['d25','皮薄汁多，趁热吃最香',5,'好吃','不辣','足',1],
 ['d26','夜宵救急，加个蛋更好吃',4,'一般','微辣','足',2],
 ['d27','底脆，蘸醋很下饭',5,'好吃','不辣','足',2]
].map((r,i)=>({id:'sr'+(i+1),dishId:r[0],userId:'sys',stars:r[2],taste:r[3],spice:r[4],portion:r[5],text:r[1],image:'',createdAt:Date.now()-r[6]*3600e3,helpful:[]}));

const THEMES=[['#FFE7CC','#FFC79B'],['#FBE0CC','#F7B98F'],['#F7E6C9','#EFC388'],['#FFE2D4','#F6B49D'],['#F4E8D2','#E8C68E'],['#E8F0D8','#BCD69B'],['#F9DFD6','#E9AE9B'],['#F0E6DA','#D8BFA4']];
const SEED_VERSION=6;
const SEED_IDS=SEED.map(d=>d.id);
const STORE='sgwl_v2';
const VIEWS={home:['首页','让每一餐都有依据'],discover:['找吃的','按价格、口味、排队筛选'],wheel:['轮盘助选','有约束的随机'],stats:['运营数据','评价、排队与决策统计'],me:['我的','记录、身份与备份'],detail:['菜品详情',''],manage:['数据管理','菜品库与备份']};

/* ---------- 数据层 ---------- */
function freshDB(){
  return {version:2,seedVersion:SEED_VERSION,createdAt:Date.now(),users:[{id:'u1',name:'同学',createdAt:Date.now(),points:0}],current:'u1',
    dishes:SEED.map(d=>Object.assign({},d)),reviews:SEED_REVIEWS.map(r=>Object.assign({},r)),
    queues:[],spins:[],exclusions:{u1:[]},errors:[],checkins:[]};
}
function syncSeedVersion(d){
  if(!d||d.seedVersion===SEED_VERSION)return false;
  const valid=new Set(SEED_IDS);
  const gone=new Set((d.dishes||[]).filter(x=>/^d\d{1,2}$/.test(x.id)&&!valid.has(x.id)).map(x=>x.id));
  if(gone.size){
    d.dishes=d.dishes.filter(x=>!gone.has(x.id));
    ['reviews','queues','spins'].forEach(k=>{if(Array.isArray(d[k]))d[k]=d[k].filter(x=>!gone.has(x.dishId))});
    if(d.exclusions)Object.keys(d.exclusions).forEach(u=>{d.exclusions[u]=(d.exclusions[u]||[]).filter(id=>!gone.has(id))});
  }
  // 同 id 的种子菜按新种子刷新静态字段（菜名/价格/图片等可能已更换）
  const seedMap=new Map(SEED.map(x=>[x.id,x]));
  d.dishes=(d.dishes||[]).map(x=>{
    const sd=seedMap.get(x.id);
    if(!sd)return x;
    return Object.assign({},x,{name:sd.name,canteen:sd.canteen,window:sd.window,price:sd.price,spicy:sd.spicy,tags:sd.tags.slice(),desc:sd.desc,baseScore:sd.baseScore,baseVotes:sd.baseVotes,baseQueue:sd.baseQueue,theme:sd.theme,image:sd.image});
  });
  // 新增的种子菜（旧数据里没有）追加进去
  const have=new Set(d.dishes.map(x=>x.id));
  SEED.forEach(sd=>{if(!have.has(sd.id))d.dishes.push(Object.assign({},sd))});
  // 旧版种子评价字段错位（stars 存成文字），整批重建，保留用户自己写的评价
  d.reviews=(d.reviews||[]).filter(r=>r.userId!=='sys').concat(SEED_REVIEWS.map(r=>Object.assign({},r)));
  d.seedVersion=SEED_VERSION;
  return true;
}
function ensureDishImages(d){
  if(!d||!Array.isArray(d.dishes))return d;
  d.dishes.forEach(x=>{
    if(!x.image&&/^d\d{1,2}$/.test(x.id))x.image='images/d'+x.id.slice(1).padStart(2,'0')+'.jpg';
  });
  return d;
}
function loadDB(){
  try{
    const raw=localStorage.getItem(STORE);
    if(raw){const d=JSON.parse(raw);if(d&&d.version===2&&Array.isArray(d.dishes)&&Array.isArray(d.reviews)){ensureDishImages(d);if(syncSeedVersion(d)){try{localStorage.setItem(STORE,JSON.stringify(d))}catch(e){}}return d}}
  }catch(e){}
  const d=freshDB();try{localStorage.setItem(STORE,JSON.stringify(d))}catch(e){}return d;
}
let DB=loadDB();
function saveDB(){
  try{localStorage.setItem(STORE,JSON.stringify(DB));return true}
  catch(e){toast('保存失败：浏览器存储空间不足，请导出备份后删除部分图片评价');return false}
}
function uid(p){return p+'_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function dayKey(ts){const d=new Date(ts||Date.now());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function ago(ts){const m=Math.floor((Date.now()-ts)/60000);if(m<1)return '刚刚';if(m<60)return m+' 分钟前';const h=Math.floor(m/60);if(h<24)return h+' 小时前';const d=new Date(ts);return (d.getMonth()+1)+'/'+d.getDate()}
function median(a){if(!a.length)return 0;const b=a.slice().sort((x,y)=>x-y),m=Math.floor(b.length/2);return b.length%2?b[m]:Math.round((b[m-1]+b[m])/2)}
function user(){return DB.users.find(u=>u.id===DB.current)||DB.users[0]}
function dish(id){return DB.dishes.find(d=>d.id===id)}

function dishStat(d){
  const rv=DB.reviews.filter(r=>r.dishId===d.id);
  const mine=rv.filter(r=>r.userId!=='sys');
  const n=d.baseVotes+rv.length;
  const rating=(d.baseScore*d.baseVotes+rv.reduce((s,r)=>s+r.stars,0))/n;
  const now=Date.now(),qs=DB.queues.filter(q=>q.dishId===d.id&&now-q.createdAt<=15*60000);
  const queue=qs.length?median(qs.map(q=>q.minutes)):d.baseQueue;
  return {rating:rating.toFixed(1),count:n,real:rv.length,mine:mine.length,queue,fresh:qs.length>0,reports:qs.length,
    dist:[5,4,3,2,1].map(s=>rv.filter(r=>r.stars===s).length)};
}
function spinLeft(){
  const k=dayKey(),id=DB.current;
  const earned=DB.reviews.filter(r=>r.userId===id&&dayKey(r.createdAt)===k).length+DB.queues.filter(q=>q.userId===id&&dayKey(q.createdAt)===k).length;
  const used=DB.spins.filter(s=>s.userId===id&&dayKey(s.createdAt)===k).length;
  return Math.max(0,3+earned-used);
}
function level(pts){
  const lv=[[0,'积极尝鲜'],[60,'就餐达人'],[150,'食堂通'],[300,'轮盘大师']];
  let i=0;lv.forEach((v,j)=>{if(pts>=v[0])i=j});
  const cur=lv[i],next=lv[i+1];
  return {name:cur[1],next:next?next[1]:'已满级',progress:next?Math.min(100,Math.round((pts-cur[0])/(next[0]-cur[0])*100)):100,toNext:next?next[0]-pts:0};
}
function addPoints(n){user().points+=n;saveDB()}

/* ---------- 页面状态 ---------- */
const S={view:'home',prev:'home',detailId:null,detailFrom:'home',detailScroll:0,meTab:'records',rotation:0,spinning:false,result:null,confirmFn:null,qDraft:'',
  filters:{price:99,spicy:[],canteen:'全部',queue:99,high:false,excluded:false,sort:'default',q:''}};
const SCROLL={};
function $(s){return document.querySelector(s)}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2400)}
function go(v){if(v===S.view&&v!=='detail'){window.scrollTo(0,0);return}if(v!=='detail')S.prev=S.view;S.view=v;SCROLL[v]=0;render();window.scrollTo(0,0)}
function refresh(){SCROLL[S.view]=window.scrollY;render();window.scrollTo(0,SCROLL[S.view])}
// 应用内返回：菜品详情回到进入它的栏目，并恢复该栏目的滚动位置
function backToOrigin(){
  if(S.view!=='detail'){go(S.view==='manage'?'me':'home');return}
  const from=S.detailFrom||'home',y=S.detailScroll||0;
  S.view=from;SCROLL[from]=y;render();window.scrollTo(0,y);
}
function render(){
  const meta=VIEWS[S.view]||VIEWS.home;
  $('#pageTitle').textContent=meta[0];
  $('#pageSub').textContent=S.view==='detail'?(dish(S.detailId)?dish(S.detailId).window:''):meta[1];
  $('#backBtn').hidden=!(S.view==='detail'||S.view==='manage');
  document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('on',b.dataset.view===S.view));
  $('#sideUser').textContent=user().name;
  const html=({home:viewHome,discover:viewDiscover,wheel:viewWheel,stats:viewStats,me:viewMe,detail:viewDetail,manage:viewManage})[S.view]();
  $('#main').innerHTML=html;installIcons($('#main'));
  if(S.view==='wheel')drawWheel();
}

/* ---------- 视图 ---------- */
function thumb(d,cls){
  const hasImg=!!(d&&d.image);
  const img=hasImg?('<img src="'+esc(d.image)+'" alt="'+esc(d.name)+'" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'grid\'">'):'';
  const fb='<span class="thumb-fallback"'+(hasImg?' style="display:none"':'')+'>'+esc(d?d.name.slice(0,1):'')+'</span>';
  return '<div class="thumb '+(cls||'')+'" aria-hidden="true">'+img+fb+'</div>'
}
function dishCard(d){
  const s=dishStat(d);
  return '<button class="dish-card" data-act="detail" data-id="'+d.id+'">'+thumb(d)+
   '<div class="info"><div class="nm"><b>'+esc(d.name)+'</b><span class="price">¥'+d.price+'</span></div>'+
   '<div class="tagline"><span>'+esc(d.spicy)+'</span>'+d.tags.slice(0,2).map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>'+
   '<div class="meta-line">'+starsHTML(s.rating)+'<b class="small">'+s.rating+'</b><span>'+esc(d.canteen+' · '+d.window)+'</span></div>'+
   '<div class="meta-line"><span class="badge">'+ic('clock',11)+' 排队 '+s.queue+' 分钟'+(s.fresh?' · 实时':' · 参考')+'</span><span>'+s.count+' 人评价</span></div></div></button>';
}
function viewHome(){
  const u=user(),lv=level(u.points),left=spinLeft();
  const top=DB.dishes.slice().sort((a,b)=>Number(dishStat(b).rating)-Number(dishStat(a).rating)).slice(0,4);
  const acts=DB.reviews.slice().sort((a,b)=>b.createdAt-a.createdAt).slice(0,3);
  const qs=DB.queues.slice().sort((a,b)=>b.createdAt-a.createdAt).slice(0,2);
  const feed=acts.map(r=>'<div class="feed-item"><i class="feed-dot"></i><div><p><b>'+esc(r.userId==='sys'?'种子数据':(DB.users.find(x=>x.id===r.userId)||{name:'同学'}).name)+'</b> 评价了 '+esc((dish(r.dishId)||{name:'菜品'}).name)+' · '+r.stars+' 星</p><small>'+esc(r.text||'')+' · '+ago(r.createdAt)+'</small></div></div>').join('')
    +qs.map(q=>'<div class="feed-item"><i class="feed-dot q"></i><div><p><b>'+esc((DB.users.find(x=>x.id===q.userId)||{name:'同学'}).name)+'</b> 上报 '+esc((dish(q.dishId)||{name:'菜品'}).name)+' 排队 '+q.minutes+' 分钟</p><small>'+ago(q.createdAt)+' · 15 分钟内有效</small></div></div>').join('');
  return '<div class="page"><div class="stats-layout"><div>'+
   '<div class="hero"><div class="eyebrow">校园食堂决策助手</div><h1>今天吃什么，别再纠结。</h1><p>先看同学的真实评价和实时排队，再让轮盘从你认可的选择里抽一个。把「随便」变成有依据的决定。</p><div class="row wrap"><button class="btn primary" data-act="nav" data-view="wheel">'+ic('wheel',16)+'开始轮盘</button><button class="btn" data-act="nav" data-view="discover">浏览菜品</button></div></div>'+
   '<div class="section"><h2>高分菜品</h2><button class="link" data-act="nav" data-view="discover">查看全部 '+ic('arrow',13)+'</button></div>'+
   '<div class="dish-row">'+top.map(d=>'<button class="mini" data-act="detail" data-id="'+d.id+'">'+thumb(d,'lg')+'<div class="nm">'+esc(d.name)+'</div><div class="meta">'+starsHTML(dishStat(d).rating)+'<span class="price">¥'+d.price+'</span></div></button>').join('')+'</div>'+
   '<div class="section"><h2>快捷操作</h2></div><div class="card"><div class="row wrap"><button class="btn sm" data-act="nav" data-view="wheel">去轮盘</button><button class="btn sm" data-act="openReview">写评价 +10 分</button><button class="btn sm" data-act="openQueue">报排队 +5 分</button></div></div>'+
   '</div><div><div class="card"><div class="row between"><div><b>你的决策状态</b><div class="muted">'+esc(u.name)+' · '+lv.name+'</div></div><span class="badge brand">今日 '+left+' 次</span></div>'+
   '<div class="divider"></div><div class="state-line"><span>今日可转轮盘</span><b>'+left+' / 3 起 + 评价奖励</b></div>'+
   '<div class="state-line"><span>累计积分</span><b>'+u.points+' 分</b></div>'+
   '<div class="level-bar"><i style="width:'+lv.progress+'%"></i></div><div class="muted" style="margin-top:8px">距离「'+lv.next+'」还差 '+lv.toNext+' 积分</div></div>'+
   '<div class="section"><h2>最近动态</h2></div><div class="card">'+(feed||'<div class="empty">还没有动态，来写第一条评价</div>')+'</div>'+
   '</div></div></div>';
}
function filteredDishes(){
  const f=S.filters,q=f.q.trim();
  return DB.dishes.filter(d=>{
    if(d.price>f.price)return false;
    if(f.spicy.length&&!f.spicy.includes(d.spicy))return false;
    if(f.canteen!=='全部'&&d.canteen!==f.canteen)return false;
    const s=dishStat(d);if(d.queue>f.queue&&s.queue>f.queue)return false;
    if(f.high&&Number(s.rating)<4.5)return false;
    if(f.excluded&&(DB.exclusions[DB.current]||[]).includes(d.id))return false;
    if(q&&!(d.name+d.window+d.canteen+d.tags.join('')+d.desc).toLowerCase().includes(q.toLowerCase()))return false;
    return true;
  }).sort((a,b)=>{
    if(S.filters.sort==='rating')return Number(dishStat(b).rating)-Number(dishStat(a).rating);
    if(S.filters.sort==='price')return a.price-b.price;
    if(S.filters.sort==='queue')return dishStat(a).queue-dishStat(b).queue;
    return b.baseVotes-a.baseVotes;
  });
}
function filterChips(key,opts){
  const cur=S.filters[key];
  return opts.map(o=>{const v=typeof o==='object'?o.v:o,t=typeof o==='object'?o.t:o,on=Array.isArray(cur)?cur.includes(v):cur===v;
    return '<button class="chip '+(on?'on':'')+'" data-act="filter" data-key="'+key+'" data-val="'+esc(v)+'">'+esc(t)+'</button>'}).join('');
}
function viewDiscover(){
  const list=filteredDishes();
  return '<div class="page"><div class="search">'+ic('search',17)+'<input id="searchInput" placeholder="搜索菜品、窗口或口味，回车确认" value="'+esc(S.qDraft)+'"><button data-act="clearSearch" aria-label="清空搜索">'+ic('close',14)+'清空</button></div>'+
   '<div class="filters"><div class="filter-line"><span>价格</span>'+filterChips('price',[{v:99,t:'不限'},{v:10,t:'¥10 内'},{v:15,t:'¥15 内'},{v:20,t:'¥20 内'},{v:30,t:'¥30 内'}])+'</div>'+
   '<div class="filter-line"><span>口味</span>'+filterChips('spicy',['不辣','微辣','香辣','特辣'])+'</div>'+
   '<div class="filter-line"><span>排队</span>'+filterChips('queue',[{v:99,t:'不限'},{v:5,t:'≤5 分钟'},{v:10,t:'≤10 分钟'}])+'</div>'+
   '<div class="filter-line"><span>食堂</span>'+filterChips('canteen',['全部','一食堂','二食堂'])+'</div>'+
   '<div class="filter-line"><span>更多</span><button class="chip '+(S.filters.high?'on':'')+'" data-act="filter" data-key="high" data-val="1">仅看高分 ≥4.5</button><button class="chip '+(S.filters.excluded?'on':'')+'" data-act="filter" data-key="excluded" data-val="1">隐藏我的黑名单</button><button class="chip" data-act="clearFilters">重置筛选</button></div></div>'+
   '<div class="toolbar"><span class="muted">共 <b class="b">'+list.length+'</b> 道菜符合条件</span><select id="sortSelect">'+[['default','综合排序'],['rating','评分最高'],['price','价格最低'],['queue','排队最短']].map(o=>'<option value="'+o[0]+'" '+(S.filters.sort===o[0]?'selected':'')+'>'+o[1]+'</option>').join('')+'</select></div>'+
   (list.length?'<div class="dish-grid">'+list.map(dishCard).join('')+'</div>':'<div class="empty">没有符合条件的菜品，放宽筛选条件试试</div>')+
   '<div class="float-cta"><button class="btn accent block" data-act="nav" data-view="wheel">'+ic('wheel',16)+'从这 '+list.length+' 道菜里转一个</button></div></div>';
}
function viewWheel(){
  const pool=filteredDishes(),u=user(),left=spinLeft();
  const hist=DB.spins.filter(s=>s.userId===u.id).slice().sort((a,b)=>b.createdAt-a.createdAt).slice(0,8);
  return '<div class="page"><div class="wheel-layout"><div><div class="card" style="text-align:center"><div class="wheel-wrap"><canvas id="wheelCanvas"></canvas><div class="wheel-hub">SPIN</div></div>'+
   '<button class="btn primary block" data-act="spin" style="margin-top:14px" '+(!left||S.spinning?'disabled':'')+'>'+ic('wheel',17)+(S.spinning?'转动中…':'转一次，决定今天吃什么')+'</button>'+
   '<div class="spin-meta" style="margin-top:9px">当前可转 <b>'+left+'</b> 次 · 每日 3 次，写评价或报排队各 +1</div></div></div>'+
   '<div><div class="card"><div class="row between"><b>当前筛选条件</b><button class="link" data-act="nav" data-view="discover">修改 '+ic('arrow',13)+'</button></div>'+
   '<div class="cond-list"><span class="chip sm">¥'+(S.filters.price===99?'不限':S.filters.price+' 内')+'</span><span class="chip sm">'+(S.filters.spicy.length?S.filters.spicy.join('/'):'不限口味')+'</span><span class="chip sm">'+(S.filters.queue===99?'排队不限':'≤'+S.filters.queue+' 分钟')+'</span><span class="chip sm">'+S.filters.canteen+'</span></div>'+
   '<div class="divider"></div><div class="row between small"><span>参与菜品</span><b>'+pool.length+' 道</b></div>'+
   '<div class="row between small"><span>我的黑名单</span><b>'+(DB.exclusions[u.id]||[]).length+' 道</b></div>'+
   '<div class="notice" style="margin-top:12px">轮盘只从符合条件的菜品中抽取，抽到的结果一定可以接受。黑名单里的菜不会被抽中。</div></div>'+
   '<div class="section"><h2>我的抽取记录</h2></div><div class="card">'+(hist.length?'<table class="table"><thead><tr><th>时间</th><th>菜品</th><th class="num">价格</th></tr></thead><tbody>'+hist.map(h=>'<tr><td>'+ago(h.createdAt)+'</td><td>'+esc((dish(h.dishId)||{name:'已删除'}).name)+'</td><td class="num">¥'+esc((dish(h.dishId)||{price:'-'}).price)+'</td></tr>').join('')+'</tbody></table>':'<div class="empty">还没有抽取记录</div>')+'</div></div></div></div>';
}
function viewDetail(){
  const d=dish(S.detailId);if(!d)return '<div class="empty">菜品不存在或已删除</div>';
  const s=dishStat(d),rv=DB.reviews.filter(r=>r.dishId===d.id).sort((a,b)=>b.createdAt-a.createdAt),max=Math.max(1,...s.dist);
  const excluded=(DB.exclusions[DB.current]||[]).includes(d.id),u=user();
  const helpful=rv.find(r=>r.helpful&&r.helpful.includes(u.id));
  return '<div class="page"><div class="detail-layout"><div><div class="card">'+thumb(d,'lg')+
   '<div class="detail-info" style="margin-top:14px"><h1>'+esc(d.name)+'</h1><div class="row wrap"><span class="badge">¥'+d.price+'</span><span class="badge">'+esc(d.canteen+' · '+d.window)+'</span><span class="badge">'+ic('clock',11)+' 排队 '+s.queue+' 分钟'+(s.fresh?' · 实时':' · 参考')+'</span></div>'+
   '<div class="score-row">'+starsHTML(s.rating,17)+'<b>'+s.rating+'</b><span class="muted">'+s.count+' 人评价 · '+s.real+' 条真实评价</span></div>'+
   '<div class="dist">'+[5,4,3,2,1].map((n,i)=>'<div class="dist-row"><span>'+n+' 星</span><div class="dist-bar"><i style="width:'+(s.dist[i]/max*100)+'%"></i></div><span>'+s.dist[i]+'</span></div>').join('')+'</div>'+
   '<div class="tagline" style="margin-top:14px">'+[d.spicy].concat(d.tags).map(t=>'<span>'+esc(t)+'</span>').join('')+'</div><p class="muted">'+esc(d.desc)+'</p>'+
   '<div class="detail-actions"><button class="btn primary" data-act="openReview" data-id="'+d.id+'">'+ic('edit',15)+'写评价</button><button class="btn" data-act="openQueue" data-id="'+d.id+'">'+ic('clock',15)+'报排队</button><button class="btn ghost" data-act="toggleBlacklist" data-id="'+d.id+'">'+(excluded?ic('check',15)+'移出黑名单':ic('minus',15)+'不想吃')+'</button><button class="btn ghost" data-act="openError" data-id="'+d.id+'">'+ic('info',15)+'纠错</button></div>'+
   '</div></div></div><div><div class="section"><h2>同学评价</h2><button class="link" data-act="openReview" data-id="'+d.id+'">写一条 '+ic('arrow',13)+'</button></div>'+
   '<div class="card">'+(rv.length?rv.map(r=>'<div class="review-item"><div class="who"><span class="av">'+(r.userId==='sys'?'种':esc((DB.users.find(x=>x.id===r.userId)||{name:'同'}).name.slice(0,1)))+'</span>'+esc(r.userId==='sys'?'种子数据':(DB.users.find(x=>x.id===r.userId)||{name:'同学'}).name)+starsHTML(r.stars)+'<time>'+ago(r.createdAt)+'</time></div>'+
   '<p>'+esc(r.text||('口味：'+r.taste+' / 辣度：'+r.spice))+'</p>'+(r.image?'<img src="'+r.image+'" alt="评价图片">':'')+
   '<div class="row"><span class="badge">'+esc(r.taste||'')+'</span><span class="badge">'+esc(r.spice||'')+'</span><span class="badge">分量 '+esc(r.portion||'—')+'</span>'+
   '<button class="helpful '+(r.helpful&&r.helpful.includes(u.id)?'on':'')+'" data-act="helpful" data-id="'+r.id+'">'+ic('thumbs',12)+' 有用 '+(r.helpful?r.helpful.length:0)+'</button></div></div>').join(''):'<div class="empty">还没有评价，来写第一条</div>')+'</div></div></div></div>';
}
function viewStats(){
  const days=[];for(let i=6;i>=0;i--){const k=dayKey(Date.now()-i*864e5);days.push({k,label:k.slice(5).replace('-','/'),r:DB.reviews.filter(x=>dayKey(x.createdAt)===k).length,s:DB.spins.filter(x=>dayKey(x.createdAt)===k).length,q:DB.queues.filter(x=>dayKey(x.createdAt)===k).length})}
  const max=Math.max(1,...days.map(d=>Math.max(d.r,d.s)));
  const top=DB.dishes.slice().sort((a,b)=>Number(dishStat(b).rating)-Number(dishStat(a).rating)).slice(0,5);
  const contrib=DB.users.map(u=>({u,r:DB.reviews.filter(x=>x.userId===u.id).length,q:DB.queues.filter(x=>x.userId===u.id).length})).sort((a,b)=>(b.r+b.q)-(a.r+a.q)).slice(0,5);
  const noReview=DB.dishes.filter(d=>dishStat(d).real===0).length;
  return '<div class="page"><div class="kpi-grid"><div class="kpi"><b>'+DB.reviews.length+'</b><span>评价总数</span></div><div class="kpi"><b>'+DB.queues.length+'</b><span>排队上报</span></div><div class="kpi"><b>'+DB.spins.length+'</b><span>轮盘决策</span></div><div class="kpi"><b>'+DB.users.length+'</b><span>就餐者档案</span></div></div>'+
   '<div class="stats-layout" style="margin-top:16px"><div><div class="card"><div class="row between"><b>近 7 天活跃趋势</b><span class="muted">柱高按当日最大值归一化</span></div>'+
   '<div class="chart">'+days.map(d=>'<div class="col"><div class="row" style="align-items:flex-end;height:100%;gap:3px"><i class="bar" style="height:'+(d.r/max*100)+'%" title="评价 '+d.r+'"></i><i class="bar alt" style="height:'+(d.s/max*100)+'%" title="轮盘 '+d.s+'"></i></div><small>'+d.label+'</small></div>').join('')+'</div>'+
   '<div class="legend"><span><i></i>评价</span><span><i class="a"></i>轮盘</span></div></div>'+
   '<div class="section"><h2>评分最高菜品</h2></div><div class="card">'+top.map((d,i)=>'<button class="rank" data-act="detail" data-id="'+d.id+'" style="width:100%;text-align:left"><span class="n '+(i<3?'top':'')+'">'+(i+1)+'</span>'+thumb(d,'sm')+'<span class="grow"><b class="small">'+esc(d.name)+'</b><span class="muted" style="display:block">'+sCount(d)+'</span></span><b>'+dishStat(d).rating+'</b></button>').join('')+'</div></div>'+
   '<div><div class="card"><b>贡献榜</b><div class="divider"></div>'+contrib.map((c,i)=>'<div class="rank"><span class="n">'+(i+1)+'</span><span class="grow"><b class="small">'+esc(c.u.name)+'</b><span class="muted" style="display:block">'+c.r+' 条评价 · '+c.q+' 次上报</span></span><b>'+c.u.points+'</b></div>').join('')+'</div>'+
   '<div class="card" style="margin-top:14px"><b>数据质量</b><div class="divider"></div><div class="row between small"><span>尚无真实评价的菜品</span><b>'+noReview+' / '+DB.dishes.length+'</b></div><div class="row between small"><span>15 分钟内有效排队</span><b>'+DB.queues.filter(q=>Date.now()-q.createdAt<=15*60000).length+'</b></div><div class="row between small"><span>待处理纠错</span><b>'+DB.errors.filter(e=>e.status==='待处理').length+'</b></div><div class="notice" style="margin-top:12px">评分由种子参考值与真实评价加权计算；排队时长取最近 15 分钟上报的中位数，超时后自动回退到参考值。</div></div></div></div></div>';
}
function sCount(d){const s=dishStat(d);return s.canteen+' · '+s.count+' 人评价'}
function viewMe(){
  const u=user(),lv=level(u.points),myR=DB.reviews.filter(r=>r.userId===u.id).sort((a,b)=>b.createdAt-a.createdAt),
    myQ=DB.queues.filter(q=>q.userId===u.id).sort((a,b)=>b.createdAt-a.createdAt),myS=DB.spins.filter(s=>s.userId===u.id).sort((a,b)=>b.createdAt-a.createdAt);
  return '<div class="page"><div class="me-layout"><div><div class="card"><div class="row"><div class="avatar-btn" style="width:52px;height:52px;font-size:20px">'+esc(u.name.slice(0,1))+'</div><div><b style="font-size:17px">'+esc(u.name)+'</b><div class="muted">'+lv.name+' · '+u.points+' 积分</div></div></div>'+
   '<div class="level-bar"><i style="width:'+lv.progress+'%"></i></div><div class="muted" style="margin-top:6px">距离「'+lv.next+'」还差 '+lv.toNext+' 积分</div>'+
   '<div class="divider"></div><div class="row between small"><span>今日可转轮盘</span><b>'+spinLeft()+' 次</b></div><div class="row between small"><span>我的评价</span><b>'+myR.length+'</b></div><div class="row between small"><span>我的上报</span><b>'+myQ.length+'</b></div>'+
   '<div class="row wrap" style="margin-top:14px"><button class="btn sm soft" data-act="openUserModal" data-mode="switch">切换就餐者</button><button class="btn sm ghost" data-act="openUserModal" data-mode="new">新建档案</button></div></div></div>'+
   '<div><div class="filter-line" style="margin-bottom:12px"><button class="chip '+(S.meTab==='records'?'on':'')+'" data-act="meTab" data-val="records">我的记录</button><button class="chip '+(S.meTab==='settings'?'on':'')+'" data-act="meTab" data-val="settings">设置与备份</button></div>'+
   (S.meTab==='records'?'<div class="card"><div class="section" style="margin-top:0"><h2>我的评价</h2></div>'+(myR.length?myR.slice(0,10).map(r=>'<div class="review-item"><div class="who">'+starsHTML(r.stars)+'<time>'+ago(r.createdAt)+'</time></div><p>'+esc((dish(r.dishId)||{name:'已删除菜品'}).name)+' · '+esc(r.text||r.taste)+'</p></div>').join(''):'<div class="empty">还没有评价记录</div>')+
   '<div class="section"><h2>排队上报</h2></div>'+(myQ.length?myQ.slice(0,10).map(q=>'<div class="row between small" style="padding:8px 0;border-bottom:1px solid var(--line)"><span>'+esc((dish(q.dishId)||{name:'已删除菜品'}).name)+'</span><span>'+q.minutes+' 分钟 · '+ago(q.createdAt)+'</span></div>').join(''):'<div class="empty">还没有上报记录</div>')+
   '<div class="section"><h2>轮盘记录</h2></div>'+(myS.length?myS.slice(0,10).map(s=>'<div class="row between small" style="padding:8px 0;border-bottom:1px solid var(--line)"><span>'+esc((dish(s.dishId)||{name:'已删除菜品'}).name)+'</span><span>'+ago(s.createdAt)+'</span></div>').join(''):'<div class="empty">还没有轮盘记录</div>')+'</div>'
   : '<div class="card menu-list"><button data-act="nav" data-view="manage"><span>'+ic('settings',17)+'</span>数据管理<span class="tail">菜品库 / 备份</span>'+ic('arrow',15)+'</button>'+
   '<button data-act="exportData"><span>'+ic('download',17)+'</span>导出备份<span class="tail">JSON</span>'+ic('arrow',15)+'</button>'+
   '<button data-act="importData"><span>'+ic('upload',17)+'</span>导入备份<span class="tail">合并或替换</span>'+ic('arrow',15)+'</button>'+
   '<button data-act="openUserModal" data-mode="switch"><span>'+ic('swap',17)+'</span>切换就餐者'+ic('arrow',15)+'</button>'+
   '<button data-act="clearAll"><span>'+ic('trash',17)+'</span>清空全部数据<span class="tail danger">不可恢复</span>'+ic('arrow',15)+'</button></div>'+
   '')+'</div></div></div>';
}
function viewManage(){
  const errs=DB.errors.slice().sort((a,b)=>b.createdAt-a.createdAt);
  return '<div class="page"><div class="section" style="margin-top:0"><h2>菜品库（'+DB.dishes.length+'）</h2><button class="btn sm primary" data-act="openDishForm">'+ic('plus',14)+'新增菜品</button></div>'+
   '<div class="card"><div style="overflow-x:auto"><table class="table"><thead><tr><th>菜品</th><th>食堂 / 窗口</th><th class="num">价格</th><th>参考评分</th><th class="num">操作</th></tr></thead><tbody>'+
   DB.dishes.map(d=>'<tr><td><b class="small">'+esc(d.name)+'</b></td><td class="muted">'+esc(d.canteen+' · '+d.window)+'</td><td class="num">¥'+d.price+'</td><td>'+d.baseScore+'</td><td class="num"><button class="btn sm ghost" data-act="openDishForm" data-id="'+d.id+'">编辑</button> <button class="btn sm danger" data-act="deleteDish" data-id="'+d.id+'">删除</button></td></tr>').join('')+
   '</tbody></table></div></div>'+
   '<div class="section"><h2>纠错建议（'+errs.filter(e=>e.status==='待处理').length+' 条待处理）</h2></div><div class="card">'+(errs.length?errs.map(e=>'<div class="review-item"><div class="who"><b>'+esc((dish(e.dishId)||{name:'已删除'}).name)+'</b><span class="badge">'+esc(e.status)+'</span><time>'+ago(e.createdAt)+'</time></div><p>'+esc(e.field)+'：'+esc(e.suggestion)+'</p>'+(e.status==='待处理'?'<button class="btn sm soft" data-act="resolveError" data-id="'+e.id+'">标记已处理</button>':'')+'</div>').join(''):'<div class="empty">暂无纠错建议</div>')+'</div>'+
   '<div class="section"><h2>备份与清理</h2></div><div class="card"><div class="row wrap"><button class="btn soft" data-act="exportData">'+ic('download',15)+'导出 JSON</button><button class="btn" data-act="importData">'+ic('upload',15)+'导入 JSON</button><button class="btn danger" data-act="clearSeed">清除种子评价</button><button class="btn danger" data-act="clearAll">清空全部</button></div>'+
   '<div class="notice" style="margin-top:12px">导出文件包含菜品、评价、排队、轮盘记录和所有就餐者档案，可用于迁移到另一台设备。删除操作不可撤销，建议先导出备份。</div></div></div>';
}

/* ---------- 轮盘绘制与转动 ---------- */
function drawWheel(){
  const c=$('#wheelCanvas');if(!c)return;
  const pool=filteredDishes(),size=c.clientWidth||300,dpr=window.devicePixelRatio||1;
  c.width=size*dpr;c.height=size*dpr;
  const ctx=c.getContext('2d');ctx.scale(dpr,dpr);
  const R=size/2,n=Math.max(pool.length,1),seg=Math.PI*2/n;
  for(let i=0;i<n;i++){
    const a0=-Math.PI/2+i*seg,a1=a0+seg,d=pool[i]||{name:'暂无菜品'};
    ctx.beginPath();ctx.moveTo(R,R);ctx.arc(R,R,R-5,a0,a1);ctx.closePath();
    const pastels=['#FFE3C4','#FFDCC0','#FFF1E6','#FFE9D2','#FFD8BE','#FFE0C8','#FFF6DF','#FFD2B0'];
    ctx.fillStyle=pastels[i%pastels.length];ctx.fill();
    ctx.strokeStyle='#E3C9B0';ctx.lineWidth=1;ctx.stroke();
    ctx.save();ctx.translate(R,R);ctx.rotate(a0+seg/2);ctx.textAlign='right';ctx.textBaseline='middle';
    ctx.fillStyle='#5A4638';ctx.font='500 '+Math.max(10,Math.min(13,150/n+6))+'px "Noto Sans SC Sub",sans-serif';
    const nm=d.name.length>6?d.name.slice(0,6)+'…':d.name;ctx.fillText(nm,R-26,0);ctx.restore();
  }
  c.style.transition='none';c.style.transform='rotate('+S.rotation+'deg)';
}
function spin(){
  if(S.spinning)return;
  const pool=filteredDishes();
  if(!pool.length){toast('当前条件下没有菜品，请放宽筛选');go('discover');return}
  const left=spinLeft();if(left<=0){showModal('<h3>今日次数已用完</h3><p class="sub">写一条评价或上报一次排队，即可获得 1 次额外机会</p><div class="row wrap"><button class="btn primary" data-act="openReview">写评价 +1 次</button><button class="btn" data-act="openQueue">报排队 +1 次</button></div><div class="sheet-foot"><button class="btn ghost" data-act="closeModal">关闭</button></div>');return}
  const c=$('#wheelCanvas'),idx=Math.floor(Math.random()*pool.length),d=pool[idx];
  S.spinning=true;const btn=$('[data-act="spin"]');if(btn)btn.disabled=true;
  const seg=360/pool.length,base=-(idx+0.5)*seg,cur=((S.rotation%360)+360)%360,delta=((base-cur+540)%360)-180,target=S.rotation+360*5+delta;
  c.style.transition='none';c.style.transform='rotate('+S.rotation+'deg)';void c.offsetWidth;
  c.style.transition='transform 4s cubic-bezier(.12,.78,.12,1)';c.style.transform='rotate('+target+'deg)';
  S.rotation=target;
  DB.spins.push({id:uid('sp'),userId:DB.current,dishId:d.id,createdAt:Date.now()});saveDB();
  let done=false;
  const finish=()=>{
    if(done)return;done=true;S.spinning=false;S.result=d;
    const meta=$('.spin-meta');if(meta)meta.innerHTML='当前可转 <b>'+spinLeft()+'</b> 次 · 每日 3 次，写评价或报排队各 +1';
    const b=$('[data-act="spin"]');if(b){const can=spinLeft()>0;b.disabled=!can;b.innerHTML=ic('wheel',17)+(can?'再转一次':'今日次数已用完')}
    openResult(d);
  };
  c.addEventListener('transitionend',finish,{once:true});setTimeout(finish,4300);
}
function openResult(d){
  const s=dishStat(d),rv=DB.reviews.filter(r=>r.dishId===d.id).sort((a,b)=>b.createdAt-a.createdAt)[0];
  showModal('<h3>今天吃这个</h3><p class="sub">从当前 '+filteredDishes().length+' 道符合条件的菜品中抽出</p>'+
   '<div class="result-card">'+thumb(d)+'<b>'+esc(d.name)+'</b><p>'+esc(d.canteen+' · '+d.window)+' ｜ ¥'+d.price+' ｜ 评分 '+s.rating+'</p></div>'+
   (rv?'<div class="card tight"><span class="muted">同学说：</span><span class="small">'+esc(rv.text||rv.taste)+'</span></div>':'<div class="notice">这道菜还没有真实评价，吃完来写第一条。</div>')+
   '<div class="sheet-foot"><button class="btn ghost" data-act="closeModal">关闭</button><button class="btn" data-act="detail" data-id="'+d.id+'">看详情</button></div>'+
   '<div class="row" style="margin-top:10px"><button class="btn soft grow" data-act="shareResult" data-id="'+d.id+'">'+ic('share',15)+'复制分享文案</button><button class="btn primary grow" data-act="openReview" data-id="'+d.id+'">写评价 +1 次</button></div>');
}

/* ---------- 弹层 ---------- */
let _scrollLock={y:0,on:false};
function lockBodyScroll(){
  if(_scrollLock.on)return;
  _scrollLock={y:window.scrollY||document.documentElement.scrollTop||0,on:true};
  document.body.style.position='fixed';document.body.style.top=(-_scrollLock.y)+'px';document.body.style.left='0';document.body.style.right='0';document.body.style.width='100%';
}
function unlockBodyScroll(){
  if(!_scrollLock.on)return;
  document.body.style.position='';document.body.style.top='';document.body.style.left='';document.body.style.right='';document.body.style.width='';
  window.scrollTo(0,_scrollLock.y);_scrollLock.on=false;
}
function showModal(html){
  lockBodyScroll();
  $('#modal').innerHTML='<div class="mask" data-act="maskClose"><div class="sheet">'+html+'</div></div>';$('#modal').classList.add('open');
}
function closeModal(){
  const cancel=S.confirmCancel;S.confirmFn=null;S.confirmCancel=null;
  $('#modal').classList.remove('open');$('#modal').innerHTML='';unlockBodyScroll();
  if(cancel){const html=cancel();if(html)showModal(html)}
}
function confirmDo(msg,fn,cancelFn){S.confirmFn=fn;S.confirmCancel=cancelFn||null;showModal('<h3>请确认</h3><p class="sub">'+esc(msg)+'</p><div class="sheet-foot"><button class="btn" data-act="closeModal">返回修改</button><button class="btn primary" data-act="confirmYes">确认提交</button></div>')}
function openReview(id){
  const d=id?dish(id):null;
  showModal('<h3>写评价'+(d?' · '+esc(d.name):'')+'</h3><p class="sub">提交后获得 10 积分，并增加 1 次轮盘机会</p>'+
   '<form data-form="review" data-id="'+(id||'')+'">'+
   (d?'':'<div class="field"><label>选择菜品</label><select name="dishId" required>'+DB.dishes.map(x=>'<option value="'+x.id+'">'+esc(x.name)+' · '+esc(x.window)+'</option>').join('')+'</select></div>')+
   '<div class="field"><label>总体评分</label><div class="star-pick" id="starPick">'+[1,2,3,4,5].map(n=>'<button type="button" data-act="pickStar" data-n="'+n+'" class="'+(n===5?'on':'')+'">'+star(true,28)+'</button>').join('')+'</div><input type="hidden" name="stars" id="starVal" value="5"></div>'+
   '<div class="field"><label>口味标签</label><div class="opts">'+['好吃','一般','踩雷'].map((v,i)=>'<button type="button" class="chip '+(i===0?'on':'')+'" data-act="pickOpt" data-key="taste" data-val="'+v+'">'+v+'</button>').join('')+'</div><input type="hidden" name="taste" id="tasteVal" value="好吃"></div>'+
   '<div class="grid2"><div class="field"><label>辣度</label><select name="spice">'+['不辣','微辣','香辣','特辣'].map(v=>'<option>'+v+'</option>').join('')+'</select></div>'+
   '<div class="field"><label>分量</label><select name="portion">'+['足','偏少','偏多'].map(v=>'<option>'+v+'</option>').join('')+'</select></div></div>'+
   '<div class="field"><label>一句话评价（选填，最多 200 字）</label><textarea name="text" maxlength="200" placeholder="例如：鸡腿大块，辣度刚好，值得排队"></textarea></div>'+
   '<div class="field"><label>图片（选填，自动压缩）</label><input type="file" name="image" accept="image/*"></div>'+
   '<div class="sheet-foot"><button type="button" class="btn ghost" data-act="closeModal">取消</button><button type="submit" class="btn primary">提交评价</button></div></form>');
}
function openQueue(id){
  const d=id?dish(id):null;
  showModal('<h3>上报排队时长'+(d?' · '+esc(d.name):'')+'</h3><p class="sub">数据 15 分钟内有效，同一菜品取中位数 · 获得 5 积分与 1 次轮盘机会</p>'+
   '<form data-form="queue" data-id="'+(id||'')+'">'+
   (d?'':'<div class="field"><label>选择菜品</label><select name="dishId" required>'+DB.dishes.map(x=>'<option value="'+x.id+'">'+esc(x.name)+' · '+esc(x.window)+'</option>').join('')+'</select></div>')+
   '<div class="field"><label>预计等待</label><div class="opts" id="minOpts">'+[1,3,5,8,10,15].map((v,i)=>'<button type="button" class="chip '+(i===2?'on':'')+'" data-act="pickMin" data-v="'+v+'">约 '+v+' 分钟</button>').join('')+'</div><input type="hidden" name="minutes" id="minVal" value="5"></div>'+
   '<div class="sheet-foot"><button type="button" class="btn ghost" data-act="closeModal">取消</button><button type="submit" class="btn primary">提交上报</button></div></form>');
}
function openDishForm(id){
  const d=id?dish(id):null;
  showModal('<h3>'+(d?'编辑菜品':'新增菜品')+'</h3><p class="sub">修改会立即保存到本机数据，并影响筛选与轮盘</p>'+
   '<form data-form="dish" data-id="'+(id||'')+'"><div class="grid2">'+
   '<div class="field"><label>菜品名称</label><input name="name" value="'+esc(d?d.name:'')+'" required></div>'+
   '<div class="field"><label>价格（元）</label><input name="price" type="number" min="1" max="99" value="'+(d?d.price:12)+'" required></div>'+
   '<div class="field"><label>食堂</label><select name="canteen">'+['一食堂','二食堂','三食堂'].map(v=>'<option '+(d&&d.canteen===v?'selected':'')+'>'+v+'</option>').join('')+'</select></div>'+
   '<div class="field"><label>窗口</label><input name="window" value="'+esc(d?d.window:'')+'" placeholder="如 A1 面食" required></div>'+
   '<div class="field"><label>辣度</label><select name="spicy">'+['不辣','微辣','香辣','特辣'].map(v=>'<option '+(d&&d.spicy===v?'selected':'')+'>'+v+'</option>').join('')+'</select></div>'+
   '<div class="field"><label>参考排队（分钟）</label><input name="baseQueue" type="number" min="0" max="60" value="'+(d?d.baseQueue:5)+'"></div>'+
   '<div class="field"><label>标签（逗号分隔）</label><input name="tags" value="'+esc(d?d.tags.join(','):'')+'" placeholder="热乎,下饭"></div>'+
   '<div class="field"><label>参考评分（1-5）</label><input name="baseScore" type="number" min="1" max="5" step="0.1" value="'+(d?d.baseScore:4.5)+'"></div>'+
   '<div class="field"><label>参考评价数</label><input name="baseVotes" type="number" min="0" value="'+(d?d.baseVotes:0)+'"></div></div>'+
   '<div class="field"><label>简介</label><textarea name="desc">'+esc(d?d.desc:'')+'</textarea></div>'+
   '<div class="field"><label>图片地址（选填，留空用默认图）</label><input name="image" value="'+esc(d&&d.image&&!/^images\/d\d+\.jpg$/.test(d.image)?d.image:'')+'" placeholder="如 images/xxx.jpg 或图片网址"></div>'+
   '<div class="sheet-foot"><button type="button" class="btn ghost" data-act="closeModal">取消</button><button type="submit" class="btn primary">保存菜品</button></div></form>');
}
function openError(id){
  showModal('<h3>提交菜品纠错</h3><p class="sub">例如价格变化、窗口调整、菜品下架</p><form data-form="error" data-id="'+id+'">'+
   '<div class="field"><label>需要修正的内容</label><select name="field">'+['价格','窗口位置','辣度','菜品已下架','其他'].map(v=>'<option>'+v+'</option>').join('')+'</select></div>'+
   '<div class="field"><label>建议</label><textarea name="suggestion" required placeholder="请写明正确信息"></textarea></div>'+
   '<div class="sheet-foot"><button type="button" class="btn ghost" data-act="closeModal">取消</button><button type="submit" class="btn primary">提交</button></div></form>');
}
function openUserModal(mode){
  if(mode==='switch'){
    showModal('<h3>切换就餐者</h3><p class="sub">本机可以有多个档案，各自记录评价、积分和轮盘次数</p><div class="menu-list">'+
      DB.users.map(u=>'<button data-act="chooseUser" data-id="'+u.id+'"><span class="av">'+esc(u.name.slice(0,1))+'</span>'+esc(u.name)+(u.id===DB.current?'<span class="tail">当前</span>':'')+(u.id===DB.current?ic('check',15):'')+'</button>').join('')+
      '</div><div class="sheet-foot"><button class="btn ghost" data-act="closeModal">关闭</button><button class="btn primary" data-act="openUserModal" data-mode="new">新建档案</button></div>');
  }else{
    showModal('<h3>新建就餐者</h3><p class="sub">用于多人共用一台设备时区分记录</p><form data-form="user"><div class="field"><label>昵称</label><input name="name" maxlength="12" required placeholder="如：小橙"></div><div class="sheet-foot"><button type="button" class="btn ghost" data-act="closeModal">取消</button><button type="submit" class="btn primary">创建并切换</button></div></form>');
  }
}
function readImage(file){
  return new Promise((resolve,reject)=>{
    if(!file||!file.type.startsWith('image/'))return resolve('');
    if(file.size>8*1024*1024)return reject(new Error('图片过大'));
    const fr=new FileReader();fr.onload=()=>{
      const img=new Image();img.onload=()=>{
        const max=420,ratio=Math.min(1,max/Math.max(img.width,img.height)),w=Math.round(img.width*ratio),h=Math.round(img.height*ratio);
        const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').drawImage(img,0,0,w,h);
        resolve(cv.toDataURL('image/jpeg',.72));
      };img.onerror=()=>reject(new Error('图片读取失败'));img.src=fr.result;
    };fr.onerror=()=>reject(new Error('图片读取失败'));fr.readAsDataURL(file);
  });
}

/* ---------- 事件 ---------- */
const ACT={
 nav:el=>go(el.dataset.view),
 back:()=>backToOrigin(),
 detail:el=>{
   if($('#modal').classList.contains('open'))closeModal();
   if(S.view!=='detail'){S.detailFrom=S.view;S.detailScroll=window.scrollY}
   S.detailId=el.dataset.id;go('detail')
 },
 maskClose:el=>{if(el.classList.contains('mask'))closeModal()},
 closeModal:()=>closeModal(),
 clearSearch:()=>{S.filters.q='';S.qDraft='';refresh()},
 clearFilters:()=>{S.filters={price:99,spicy:[],canteen:'全部',queue:99,high:false,excluded:false,sort:'default',q:''};S.qDraft='';refresh()},
 filter:el=>{
   const k=el.dataset.key,v=el.dataset.val;
   if(k==='spicy'){const a=S.filters.spicy,i=a.indexOf(v);i>=0?a.splice(i,1):a.push(v)}
   else if(k==='high'||k==='excluded')S.filters[k]=!S.filters[k];
   else S.filters[k]=(k==='price'||k==='queue')?Number(v):v;
   refresh();
 },
 spin,
 shareResult:async el=>{
   const d=dish(el.dataset.id),s=dishStat(d),txt='食光轮盘｜今天吃：'+d.name+'（'+d.canteen+' '+d.window+'，¥'+d.price+'，评分'+s.rating+'）。让每一餐都有依据。';
   try{await navigator.clipboard.writeText(txt);toast('分享文案已复制')}
   catch(e){const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast('分享文案已复制')}
 },
 openReview:el=>openReview(el&&el.dataset.id),
 openQueue:el=>openQueue(el&&el.dataset.id),
 openDishForm:el=>openDishForm(el&&el.dataset.id),
 openError:el=>openError(el.dataset.id),
 openUserModal:el=>openUserModal(el.dataset.mode),
 pickStar:el=>{const n=Number(el.dataset.n);$('#starVal').value=n;document.querySelectorAll('#starPick button').forEach((b,i)=>b.classList.toggle('on',i<n))},
 pickOpt:el=>{el.parentNode.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===el));if(el.dataset.key==='taste'&&$('#tasteVal'))$('#tasteVal').value=el.dataset.val},
 pickMin:el=>{const v=Number(el.dataset.v);$('#minVal').value=v;document.querySelectorAll('#minOpts .chip').forEach(c=>c.classList.toggle('on',c===el))},
 meTab:el=>{S.meTab=el.dataset.val;refresh()},
 helpful:el=>{
   const r=DB.reviews.find(x=>x.id===el.dataset.id);if(!r)return;
   r.helpful=r.helpful||[];const i=r.helpful.indexOf(DB.current);i>=0?r.helpful.splice(i,1):r.helpful.push(DB.current);saveDB();refresh();
 },
 toggleBlacklist:el=>{
   const id=el.dataset.id,a=DB.exclusions[DB.current]=DB.exclusions[DB.current]||[],i=a.indexOf(id);
   if(i>=0){a.splice(i,1);toast('已移出黑名单')}else{a.push(id);toast('已加入黑名单，轮盘不会抽到它')}
   saveDB();refresh();
 },
 deleteDish:el=>confirmDo('删除后相关评价与记录仍会保留，但菜品不再显示。确定删除吗？',()=>{
   DB.dishes=DB.dishes.filter(d=>d.id!==el.dataset.id);saveDB();closeModal();refresh();toast('菜品已删除');
 }),
 resolveError:el=>{const e=DB.errors.find(x=>x.id===el.dataset.id);if(e){e.status='已处理';saveDB();refresh()}},
 chooseUser:el=>{DB.current=el.dataset.id;saveDB();closeModal();toast('已切换就餐者');render()},
 exportData:()=>{
   const blob=new Blob([JSON.stringify({...DB,exportedAt:new Date().toISOString()},null,2)],{type:'application/json'});
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='食光轮盘备份_'+dayKey()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('备份已导出');
 },
 importData:()=>$('#importFile').click(),
 clearSeed:()=>confirmDo('将删除所有种子评价（由「种子数据」发布），自己写的评价不受影响。',()=>{
   DB.reviews=DB.reviews.filter(r=>r.userId!=='sys');saveDB();closeModal();refresh();toast('种子评价已清除');
 }),
 clearAll:()=>confirmDo('将清空全部菜品、评价、排队、轮盘记录和就餐者档案，且不可恢复。建议先导出备份。',()=>{
   localStorage.removeItem(STORE);DB=freshDB();S.rotation=0;saveDB();closeModal();go('home');toast('已恢复初始数据');
 }),
 confirmYes:()=>{const f=S.confirmFn;S.confirmFn=null;S.confirmCancel=null;if(f)f()}
};
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');if(!el)return;
  if(el.dataset.act==='maskClose'&&e.target!==el)return;
  const a=ACT[el.dataset.act];if(a){e.preventDefault();a(el,e)}
});
let composing=false;
document.addEventListener('compositionstart',e=>{if(e.target.id==='searchInput')composing=true});
document.addEventListener('compositionend',e=>{if(e.target.id==='searchInput'){composing=false;S.qDraft=e.target.value}});
document.addEventListener('input',e=>{
  if(e.target.id==='searchInput')S.qDraft=e.target.value;
});
document.addEventListener('change',e=>{
  if(e.target.id==='sortSelect'){S.filters.sort=e.target.value;refresh()}
  if(e.target.id==='importFile'){
    const f=e.target.files[0];if(!f)return;
    const fr=new FileReader();fr.onload=()=>{
      let data;try{data=JSON.parse(fr.result)}catch(err){toast('文件格式错误，请选择本应用导出的 JSON');return}
      if(!data||data.version!==2||!Array.isArray(data.dishes)||!Array.isArray(data.reviews)){toast('不是有效的食光轮盘备份文件');return}
      S.importData=data;
      showModal('<h3>导入备份</h3><p class="sub">文件包含 '+data.dishes.length+' 道菜、'+data.reviews.length+' 条评价、'+(data.users?data.users.length:0)+' 个档案</p>'+
       '<div class="notice">替换：清空当前数据后恢复备份；合并：保留当前数据并补充备份中没有的记录。</div>'+
       '<div class="sheet-foot"><button class="btn ghost" data-act="closeModal">取消</button><button class="btn" data-act="importMerge">合并</button><button class="btn primary" data-act="importReplace">替换</button></div>');
    };fr.readAsText(f);e.target.value='';
  }
});
ACT.importMerge=()=>{
  const d=S.importData;if(!d)return;
  ['dishes','reviews','queues','spins','errors','users','checkins'].forEach(k=>{
    if(!Array.isArray(d[k]))return;const ids=new Set(DB[k].map(x=>x.id));d[k].forEach(x=>{if(x&&x.id&&!ids.has(x.id)){DB[k].push(x);ids.add(x.id)}});
  });
  ensureDishImages(DB);
  saveDB();closeModal();refresh();toast('已合并备份数据');
};
ACT.importReplace=()=>{
  const d=S.importData;if(!d)return;
  DB={version:2,createdAt:d.createdAt||Date.now(),users:d.users||freshDB().users,current:d.current||'u1',dishes:d.dishes,reviews:d.reviews,
      queues:d.queues||[],spins:d.spins||[],exclusions:d.exclusions||{},errors:d.errors||[],checkins:d.checkins||[]};
  ensureDishImages(DB);
  if(!DB.users.some(u=>u.id===DB.current))DB.current=DB.users[0].id;
  saveDB();closeModal();go('home');toast('已恢复备份数据');
};
document.addEventListener('submit',async e=>{
  const form=e.target.closest('form[data-form]');if(!form)return;e.preventDefault();
  const kind=form.dataset.form,fd=new FormData(form),id=form.dataset.id;
  const formHTML=$('#modal').innerHTML,back=()=>formHTML;
  const nameOf=did=>{const d=dish(did);return d?d.name:'该菜品'};
  if(kind==='review'){
    let image='';
    try{const im=form.querySelector('[name=image]').files[0];image=await readImage(im)}catch(err){toast(err.message||'图片读取失败，请重试');return}
    const stars=Number(fd.get('stars')||5),dishId=id||fd.get('dishId'),taste=fd.get('taste')||'好吃',spice=fd.get('spice'),portion=fd.get('portion'),text=(fd.get('text')||'').trim();
    confirmDo('确认提交对「'+nameOf(dishId)+'」的评价？提交后获得 10 积分与 1 次轮盘机会。',()=>{
      DB.reviews.push({id:uid('rv'),dishId,userId:DB.current,stars,taste,spice,portion,text,image,createdAt:Date.now(),helpful:[]});
      addPoints(10);closeModal();refresh();toast('评价已提交，获得 10 积分与 1 次轮盘机会');
    },back);
  }
  if(kind==='queue'){
    const dishId=id||fd.get('dishId'),minutes=Number(fd.get('minutes')||5);
    confirmDo('确认上报「'+nameOf(dishId)+'」排队约 '+minutes+' 分钟？提交后获得 5 积分与 1 次轮盘机会。',()=>{
      DB.queues.push({id:uid('q'),dishId,userId:DB.current,minutes,createdAt:Date.now()});
      addPoints(5);closeModal();refresh();toast('已上报 '+minutes+' 分钟，获得 5 积分与 1 次轮盘机会');
    },back);
  }
  if(kind==='dish'){
    const imgInput=(fd.get('image')||'').trim();
    const data={name:(fd.get('name')||'').trim(),window:(fd.get('window')||'').trim(),canteen:fd.get('canteen'),price:Number(fd.get('price')),spicy:fd.get('spicy'),baseQueue:Number(fd.get('baseQueue')||5),tags:String(fd.get('tags')||'').split(/[,，]/).map(x=>x.trim()).filter(Boolean),baseScore:Number(fd.get('baseScore')||4.5),baseVotes:Number(fd.get('baseVotes')||0),desc:(fd.get('desc')||'').trim()};
    if(imgInput)data.image=imgInput;
    else if(id&&dish(id))data.image=dish(id).image;
    else data.image='';
    if(!data.name||!data.window||!data.price){toast('请填写菜品名称、窗口和价格');return}
    confirmDo((id?'确认保存对「'+nameOf(id)+'」的修改？':'确认新增菜品「'+data.name+'」？')+'保存后会立即影响筛选与轮盘。',()=>{
      if(id){Object.assign(dish(id),data)}else{DB.dishes.push(Object.assign({id:uid('d'),theme:DB.dishes.length%8},data))}
      saveDB();closeModal();refresh();toast('菜品已保存');
    },back);
  }
  if(kind==='error'){
    const suggestion=(fd.get('suggestion')||'').trim();if(!suggestion){toast('请填写建议内容');return}
    confirmDo('确认提交这条纠错建议？',()=>{
      DB.errors.push({id:uid('e'),dishId:id,userId:DB.current,field:fd.get('field'),suggestion,status:'待处理',createdAt:Date.now()});
      saveDB();closeModal();toast('纠错建议已提交');
    },back);
  }
  if(kind==='user'){
    const name=(fd.get('name')||'').trim();if(!name){toast('请填写昵称');return}
    confirmDo('确认创建档案「'+name+'」并切换过去？之后的操作都会记录在这个档案下。',()=>{
      const u={id:uid('u'),name,createdAt:Date.now(),points:0};DB.users.push(u);DB.current=u.id;DB.exclusions[u.id]=[];
      saveDB();closeModal();render();toast('已创建并切换到 '+name);
    },back);
  }
});
window.addEventListener('resize',()=>{if(S.view==='wheel')drawWheel()});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeModal();return}
  if(e.target.id==='searchInput'&&e.key==='Enter'&&!composing&&!e.isComposing){
    e.preventDefault();S.filters.q=S.qDraft;SCROLL.discover=window.scrollY;refresh();
    const i=$('#searchInput');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}
  }
});

/* ---------- 启动 ---------- */
installIcons(document);
render();
window.__sgwl={S:S,DB:()=>DB,go:go,backToOrigin:backToOrigin,render:render,saveDB:saveDB,dishStat:dishStat,spinLeft:spinLeft,filteredDishes:filteredDishes,spin:spin};
})();
