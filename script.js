/* =====================================================================
   ПОДКЛЮЧЕНИЕ SUPABASE — впиши 2 значения (одни и те же в основном сайте и в админке)
   Supabase → Project Settings → API:  url = Project URL,  key = anon public key
   Никогда не вставляй сюда service_role key!
   ===================================================================== */
window.RV_CONFIG={url:'https://vlkwavhzujcrnrwoejyc.supabase.co',key:'sb_publishable_3xigkNqFMl6GdOTIQ6TXdg_9vuKclzz'};

/* RaevYoU admin panel — vanilla JS + Supabase */
(()=>{
const $=s=>document.querySelector(s),app=$('#app');
const h=(tag,p,...kids)=>{const e=document.createElement(tag);for(const k in(p||{})){const v=p[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v)}kids.flat(9).forEach(c=>{if(c==null||c===false)return;e.append(c.nodeType?c:document.createTextNode(String(c)))});return e};
const P={send:'M22 2 11 13M22 2l-7 20-4-9-9-4z',img:'M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM9 10a1.5 1.5 0 1 0 0-.01M4 18l5-5 4 4 3-3 4 4',back:'m15 18-6-6 6-6',x:'M18 6 6 18M6 6l12 12',chat:'M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.4A8 8 0 1 1 21 12z',star:'m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',users:'M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M21 20v-1a4 4 0 0 0-3-3.9M16 4.1a3.5 3.5 0 0 1 0 6.8',bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0',out:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',copy:'M9 9h11v11H9zM5 15H4V4h11v1',trash:'M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14',heart:'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',reply:'M9 14 4 9l5-5M4 9h10a6 6 0 0 1 6 6v3',smile:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01',plus:'M12 5v14M5 12h14'};
const ic=n=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.8');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',P[n]);s.append(p);return s};
const toast=m=>{const t=h('div',{class:'toast',text:m});$('#toasts').append(t);setTimeout(()=>t.remove(),2600)};
const uuid=()=>crypto.randomUUID?crypto.randomUUID():'x'+Date.now().toString(36)+Math.random().toString(36).slice(2);
const pad=n=>String(n).padStart(2,'0');
const hm=iso=>{const d=new Date(iso);return pad(d.getHours())+':'+pad(d.getMinutes())};
const dm=iso=>{const d=new Date(iso);return pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear()};
const rel=iso=>{const d=new Date(iso);return d.toDateString()===new Date().toDateString()?hm(iso):pad(d.getDate())+'.'+pad(d.getMonth()+1)};
const initials=s=>(String(s).replace(/[^\p{L}\p{N}]/gu,'').slice(0,2)||'?').toUpperCase();
const stars=n=>'★'.repeat(n)+'☆'.repeat(5-n);
const EX={'Invalid login credentials':'Неверный логин или пароль','User already registered':'Эта почта уже зарегистрирована — войди','Email not confirmed':'Подтверди почту (письмо от Supabase) и войди снова',bad_code:'Неверный или просроченный код',owner_exists:'Владелец уже создан. Используй вход или приглашение',already_admin:'Ты уже админ',not_allowed:'Нет доступа',forbidden:'Недостаточно прав',rate_limited:'Слишком часто, подожди минуту','Unable to validate email':'Неверный формат почты','Password should be at least':'Пароль слишком короткий (минимум 8 символов)',owner_not_configured:'В Supabase ещё не создан владелец. Сначала выполни первый запуск.',invalid_credentials:'Неверный логин или пароль',server_configuration:'Ошибка настройки серверной авторизации'};
const explain=e=>{const m=(e&&e.message)||String(e);for(const k in EX)if(m.includes(k))return EX[k];return m};

/* ---------- config / sdk ---------- */
const C=window.RV_CONFIG;
const cfgOk=!!(C&&(C.demo||(C.url&&C.key&&!/YOUR|xxxx|example/i.test(C.url+C.key))));
const SDK='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
const loadSdk=()=>new Promise((res,rej)=>{if(window.supabase)return res();const s=document.createElement('script');s.src=SDK;s.onload=res;s.onerror=()=>rej(new Error('sdk'));document.head.append(s)});
let sb=null;
const st={user:null,me:null,view:'overview',convs:[],active:null,rev:[],rfilter:'all',admins:[],invites:[],closed:false,sound:localStorage.getItem('rv_sound')!=='0',urls:{},rt:null,att:null};

/* ---------- image helpers ---------- */
function compress(file,max=1600,q=.82){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),w=Math.max(1,Math.round(im.width*k)),hh=Math.max(1,Math.round(im.height*k)),c=document.createElement('canvas');c.width=w;c.height=hh;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,hh);x.drawImage(im,0,0,w,hh);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(new Error('img')),'image/jpeg',q)};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('img'))};im.src=u})}
async function signed(p){if(st.urls[p])return st.urls[p];const{data}=await sb.storage.from('chat-images').createSignedUrl(p,3600);if(data&&data.signedUrl){st.urls[p]=data.signedUrl;return data.signedUrl}return null}
function zoom(u){const o=h('div',{class:'ov lb',onclick:()=>o.remove()},h('img',{src:u,alt:''}));document.body.append(o)}
function modal(title,...body){const o=h('div',{class:'ov',onclick:e=>{if(e.target===o)o.remove()}},h('div',{class:'mo'},h('h3',{},title,h('button',{class:'ibtn',onclick:()=>o.remove(),'aria-label':'Закрыть'},ic('x'))),...body));document.body.append(o);return o}

/* ---------- notifications ---------- */
function beep(){if(!st.sound)return;try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.type='sine';o.frequency.value=880;g.gain.setValueAtTime(.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(.15,a.currentTime+.02);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+.3);o.start();o.stop(a.currentTime+.32);setTimeout(()=>a.close(),600)}catch(e){}}
function notify(t,b){beep();try{if(document.hidden&&window.Notification&&Notification.permission==='granted')new Notification(t,{body:b})}catch(e){}}
const unreadTotal=()=>st.convs.reduce((a,c)=>a+(c.unread_count||0),0);
const pendingRev=()=>0;
function updTitle(){const n=unreadTotal();document.title=(n?'('+n+') ':'')+'RaevYoU · Admin'}

/* ---------- auth screens ---------- */
function authScreen(mode,note){
 const q=new URLSearchParams(location.search),inv=q.get('invite');
 mode=mode||(inv?'invite':'login');
 const username=h('input',{class:'inp',placeholder:'Логин',autocomplete:'username',maxlength:24,required:true}),
  pw=h('input',{class:'inp',type:'password',placeholder:'Пароль',autocomplete:'current-password',required:true}),
  name=h('input',{class:'inp',placeholder:'Твоё имя (его увидят в ответах)',maxlength:40,autocomplete:'nickname'}),
  code=h('input',{class:'inp',placeholder:mode==='owner'?'Секретный код первого запуска':'Код приглашения',autocomplete:'off',spellcheck:'false'});
 if(inv)code.value=inv;
 const msg=h('div'),go=h('button',{class:'btn pri',type:'submit'},mode==='login'?'Войти':mode==='owner'?'Создать владельца':'Принять приглашение');
 const fields=mode==='login'?[username,pw]:[name,code];
 const form=h('form',{class:'form',onsubmit:async e=>{e.preventDefault();msg.replaceChildren();go.disabled=true;
   try{
    if(mode==='login'){
     const response=await fetch(C.url+'/functions/v1/owner-login',{method:'POST',headers:{'Content-Type':'application/json','apikey':C.key},body:JSON.stringify({username:username.value.trim(),password:pw.value})});
     const result=await response.json().catch(()=>({}));
     if(!response.ok||!result.session)throw new Error(result.error||'Неверный логин или пароль');
     const{error}=await sb.auth.setSession(result.session);if(error)throw error;
    }else{
     if(!name.value.trim())throw new Error('Укажи имя');
     const{data:sessionData,error:sessionError}=await sb.auth.signInAnonymously();
     if(sessionError)throw sessionError;
     const{error}=await sb.rpc(mode==='owner'?'claim_owner':'redeem_invite',{p_code:code.value.trim(),p_name:name.value.trim()});
     if(error)throw error;
    }
    try{history.replaceState(null,'',location.pathname)}catch(_){}await boot()
   }catch(err){msg.replaceChildren(h('div',{class:'err',text:explain(err)}));go.disabled=false}
 }},...fields,msg,go);
 const tab=(m,t)=>h('button',{class:'chip'+(mode===m?' on':''),type:'button',onclick:()=>authScreen(m)},t);
 app.replaceChildren(h('div',{class:'auth'},h('div',{class:'card'},h('div',{class:'logo'},'RaevYoU',h('small',{text:'admin'})),
  h('h1',{text:mode==='login'?'Вход':mode==='owner'?'Первый запуск':'Вход по приглашению'}),
  h('p',{text:mode==='login'?'Введи свой логин и пароль. Почта не нужна.':mode==='owner'?'Укажи имя и секретный код первого запуска.':'Укажи имя и код приглашения от владельца.'}),
  note?h('div',{class:'err',text:note,style:'margin-bottom:12px'}):null,
  h('div',{class:'tabs2'},tab('login','Вход'),tab('invite','По приглашению'),tab('owner','Первый запуск')),form,
  h('p',{class:'mut',style:'margin:12px 0 0',text:'Для входа по приглашению почта и регистрация не требуются.'}))))}

function noAccess(note,kind){
 kind=kind||'invite';
 const code=h('input',{class:'inp',placeholder:kind==='owner'?'Секретный код первого запуска':'Код приглашения',autocomplete:'off',spellcheck:'false'}),name=h('input',{class:'inp',placeholder:'Твоё имя',maxlength:40}),msg=h('div');
 const tab=(k,t)=>h('button',{class:'chip'+(kind===k?' on':''),type:'button',onclick:()=>noAccess(null,k)},t);
 app.replaceChildren(h('div',{class:'auth'},h('div',{class:'card'},h('div',{class:'logo'},'RaevYoU',h('small',{text:'admin'})),
  h('h1',{text:'Нет доступа'}),h('p',{text:'Этот аккаунт пока не администратор. Введи код приглашения, чтобы получить доступ.'}),
  note?h('div',{class:'err',text:note,style:'margin-bottom:12px'}):null,
  h('div',{class:'tabs2'},tab('invite','Код приглашения'),tab('owner','Я владелец (первый запуск)')),
  h('form',{class:'form',onsubmit:async e=>{e.preventDefault();msg.replaceChildren();
   if(!name.value.trim())return msg.append(h('div',{class:'err',text:'Укажи имя'}));
   const{error}=await sb.rpc(kind==='owner'?'claim_owner':'redeem_invite',{p_code:code.value.trim(),p_name:name.value.trim()});
   if(error)return msg.append(h('div',{class:'err',text:explain(error)}));await boot()}},name,code,msg,h('button',{class:'btn pri',type:'submit'},'Получить доступ')),
  h('p',{style:'margin:16px 0 0'},h('button',{class:'link',onclick:signOut},'Выйти')))))}
async function signOut(){if(st.rt)sb.removeChannel(st.rt);st.rt=null;await sb.auth.signOut();Object.assign(st,{user:null,me:null,convs:[],active:null,rev:[],admins:[],invites:[]});updTitle();authScreen('login')}

/* ---------- boot / data ---------- */
async function boot(){
 const{data:{session}}=await sb.auth.getSession();if(!session){authScreen();return}
 st.user=session.user;
 const{data:me,error:meErr}=await sb.from('admins').select('*').eq('user_id',st.user.id).maybeSingle();
 if(meErr&&/relation|schema cache|Could not find|does not exist/i.test(meErr.message||'')){setupScreen();return}
 if(!me){let p=null;try{p=JSON.parse(localStorage.getItem('rv_pending')||'null')}catch(e){}
  if(p){localStorage.removeItem('rv_pending');const{error}=await sb.rpc(p.kind==='owner'?'claim_owner':'redeem_invite',{p_code:p.code,p_name:p.name});if(error){noAccess(explain(error),p.kind==='owner'?'owner':'invite');return}return boot()}
  noAccess();return}
 localStorage.removeItem('rv_pending');st.me=me;
 await loadAll();renderApp();subscribe()}
async function loadAll(){
 const[c,r,a]=await Promise.all([sb.from('conversations').select('*').order('last_message_at',{ascending:false}).limit(300),sb.from('admin_reviews').select('*').order('created_at',{ascending:false}).limit(500),sb.from('admins').select('*').order('created_at',{ascending:true})]);
 const failed=[c,r,a].find(x=>x.error);
 if(failed)throw failed.error;
 st.convs=c.data||[];st.rev=r.data||[];st.admins=a.data||[];
 const pendingIds=st.rev.filter(x=>x.status==='pending').map(x=>x.id);
 if(pendingIds.length){const{error}=await sb.from('admin_reviews').update({status:'published'}).in('id',pendingIds);if(!error)st.rev.forEach(x=>{if(pendingIds.includes(x.id))x.status='published'});else console.warn('Auto-publish pending reviews:',error.message)}
 if(st.me.role==='owner'){const i=await sb.from('invites').select('*').order('created_at',{ascending:false}).limit(50);if(i.error)throw i.error;st.invites=i.data||[]}}
function subscribe(){if(st.rt)sb.removeChannel(st.rt);
 st.rt=sb.channel('admin-rt')
  .on('postgres_changes',{event:'*',schema:'public',table:'conversations'},onConv)
  .on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},p=>onMsg(p.new))
  .on('postgres_changes',{event:'UPDATE',schema:'public',table:'messages'},p=>onMsgUpd(p.new))
  .on('postgres_changes',{event:'DELETE',schema:'public',table:'messages'},p=>onMsgDel(p.old.id))
  .on('postgres_changes',{event:'*',schema:'public',table:'admin_reviews'},onRev).subscribe()}
function onConv(p){const row=p.new,old=p.old;
 if(p.eventType==='DELETE'){st.convs=st.convs.filter(c=>c.id!==old.id);if(st.active===old.id)st.active=null}
 else{const i=st.convs.findIndex(c=>c.id===row.id);if(i<0)st.convs.push(row);else st.convs[i]=row;
  if(row.id===st.active&&row.unread_count>0&&st.view==='chats'&&!document.hidden)markRead(row.id)}
 st.convs.sort((a,b)=>b.last_message_at.localeCompare(a.last_message_at));updBadges();if(st.view==='chats')renderList()}
function onMsg(m){
 if(m.conversation_id===st.active&&st.view==='chats'){appendMsg(m);if(m.sender==='visitor'){if(document.hidden)notify('Новое сообщение',m.body||(m.sticker?'Стикер':'📷 Фото'));else markRead(m.conversation_id)}}
 else if(m.sender==='visitor'){const c=st.convs.find(c=>c.id===m.conversation_id);notify((c?c.alias:'Аноним')+' пишет',m.body||(m.sticker?'Стикер':'📷 Фото'))}}
function onRev(p){const row=p.new;
 if(p.eventType==='DELETE')st.rev=st.rev.filter(r=>r.id!==p.old.id);
 else{const i=st.rev.findIndex(r=>r.id===row.id);if(i<0){st.rev.unshift(row);if(p.eventType==='INSERT')notify('Новый отзыв',row.author_name+': '+row.body.slice(0,80))}else st.rev[i]=row;
  if(p.eventType==='INSERT'&&row.status==='pending')sb.from('admin_reviews').update({status:'published'}).eq('id',row.id).then(({error})=>{if(error)toast('Не удалось автоматически опубликовать отзыв: '+explain(error));else{row.status='published';if(st.view==='reviews')renderReviews()}})}
 st.rev.sort((a,b)=>b.created_at.localeCompare(a.created_at));updBadges();if(st.view==='reviews')renderReviews()}
async function markRead(id){const c=st.convs.find(c=>c.id===id);if(!c||!c.unread_count)return;c.unread_count=0;updBadges();renderList();await sb.from('conversations').update({unread_count:0}).eq('id',id)}

/* ---------- shell ---------- */
function updBadges(){updTitle();const u=unreadTotal(),r=0,a=$('#bc'),b=$('#br');if(a){a.textContent=u;a.hidden=!u}if(b){b.textContent=r;b.hidden=!r}}
function renderApp(){
 const tabBtn=(v,icn,label,id)=>h('button',{class:'tab'+(st.view===v?' on':''),'data-v':v,onclick:()=>setView(v)},ic(icn),h('span',{text:label}),id?h('span',{class:'nb',id,hidden:true}):null);
 app.replaceChildren(h('div',{class:'app'},
  h('aside',{class:'bar'},h('div',{class:'brand'},'RaevYoU',h('small',{text:'ADMIN CONSOLE'})),
   h('nav',{class:'tabs'},tabBtn('overview','users','Обзор'),tabBtn('chats','chat','Сообщения','bc'),tabBtn('reviews','star','Отзывы','br'),tabBtn('admins','users','Администраторы')),
   h('div',{class:'me'},h('div',{class:'me-tools'},h('small',{text:'WORKSPACE / PRIVATE'}),h('button',{class:'ibtn'+(st.sound?' on':''),id:'snd',title:'Звук и уведомления','aria-label':'Звук',onclick:toggleSound},ic('bell'))),
    h('button',{class:'who',onclick:profile},h('i',{text:initials(st.me.display_name)}),h('span',{text:st.me.display_name})))),
  h('section',{class:'workspace'},h('div',{class:'workbar'},h('span',{text:'raevyou'}),h('span',{text:'/'}),h('span',{class:'path',id:'crumb',text:'overview'}),h('span',{class:'spacer'}),h('span',{class:'connection',text:'SUPABASE CONNECTED'})),h('main',{id:'main'}))));
 updBadges();renderView()}
function setView(v){st.view=v;document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.v===v));const c=$('#crumb');if(c)c.textContent=({overview:'overview',chats:'messages',reviews:'reviews',admins:'administrators'})[v]||v;renderView()}
function renderView(){({overview:renderOverview,chats:renderChats,reviews:renderReviews,admins:renderAdmins})[st.view]()}
function renderOverview(){
 const main=$('#main'),published=st.rev.filter(r=>r.status==='published').length,pending=pendingRev(),unread=unreadTotal();
 const recent=st.rev.slice().sort((a,b)=>b.created_at.localeCompare(a.created_at)).slice(0,4);
 const stat=(label,value,note,icon)=>h('div',{class:'stat'},h('div',{class:'stat-top'},h('span',{text:label}),h('span',{class:'stat-icon'},ic(icon))),h('div',{class:'stat-value',text:String(value)}),h('div',{class:'stat-note',text:note}));
 main.replaceChildren(h('div',{class:'page overview'},h('div',{class:'eyebrow',text:'SYSTEM / DASHBOARD'}),h('h1',{class:'hero-title',text:'Рабочее пространство'}),h('p',{class:'hero-sub',text:'Управление сообщениями, отзывами и доступом к панели RaevYoU.'}),
  h('div',{class:'stat-grid'},stat('Непрочитанные',unread,'Сообщения посетителей','chat'),stat('Всего отзывов',st.rev.length,'Отзывы посетителей','star'),stat('Опубликовано',published,'Видны на основном сайте','star')),
  h('div',{class:'section-head'},h('h3',{text:'Быстрые действия'}),h('span',{text:'COMMANDS'})),
  h('div',{class:'quick-grid'},h('button',{class:'quick',onclick:()=>setView('chats')},h('span',{class:'quick-icon'},ic('chat')),h('span',{},h('b',{text:'Открыть сообщения'}),h('small',{text:unread?unread+' непрочитанных':'Перейти к анонимным диалогам'}))),h('button',{class:'quick',onclick:()=>{st.rfilter='pending';setView('reviews')}},h('span',{class:'quick-icon'},ic('star')),h('span',{},h('b',{text:'Открыть отзывы'}),h('small',{text:st.rev.length+' отзывов · ответы и удаление'})))),
  h('div',{class:'section-head'},h('h3',{text:'Последние отзывы'}),h('span',{text:'LATEST ACTIVITY'})),
  recent.length?h('div',{class:'box'},...recent.map(r=>h('div',{class:'recent-item'},h('span',{class:'av',text:initials(r.author_name)}),h('div',{class:'grow'},h('b',{text:r.author_name+' · '+stars(r.rating)}),h('p',{text:r.body})),h('small',{text:dm(r.created_at)})))):h('div',{class:'box empty',text:'Отзывы пока не поступали.'})
  ));
}

function toggleSound(){st.sound=!st.sound;localStorage.setItem('rv_sound',st.sound?'1':'0');$('#snd').classList.toggle('on',st.sound);
 if(st.sound&&window.Notification&&Notification.permission==='default')Notification.requestPermission();toast(st.sound?'Звук включён':'Звук выключен')}
function profile(){const nm=h('input',{class:'inp',value:st.me.display_name,maxlength:40});
 const m=modal('Профиль',h('p',{class:'mut',style:'margin:0 0 12px',text:st.me.role==='owner'?'владелец':'админ'}),nm,
  h('div',{class:'acts'},h('button',{class:'btn pri',onclick:async()=>{if(!nm.value.trim())return;const{error}=await sb.rpc('set_display_name',{p_name:nm.value.trim()});if(error)return toast(explain(error));st.me.display_name=nm.value.trim().slice(0,40);m.remove();renderApp();toast('Сохранено')}},'Сохранить'),
   h('button',{class:'btn',onclick:()=>{m.remove();signOut()}},ic('out'),'Выйти')))}

/* ---------- chats ---------- */
function renderChats(){
 const main=$('#main');main.replaceChildren(h('div',{class:'chats'+(st.active?' has-active':''),id:'chats'},
  h('aside',{class:'clist'},h('div',{class:'clh'},h('span',{class:'grow mut',id:'cnt'}),h('button',{class:'chip'+(st.closed?' on':''),onclick:e=>{st.closed=!st.closed;e.currentTarget.classList.toggle('on',st.closed);renderList()}},'Закрытые')),h('div',{class:'cl',id:'cl'})),
  h('section',{class:'thread',id:'thread'})));
 renderList();renderThread()}
function convItem(c){
 return h('button',{class:'ci'+(c.id===st.active?' on':'')+(c.unread_count?' un':'')+(c.status==='closed'?' cls':''),onclick:()=>openConv(c.id)},
  h('div',{class:'av',text:initials(c.alias.replace('Аноним #','A'))}),
  h('div',{class:'cb2'},
   h('div',{class:'cr1'},h('b',{text:c.alias}),h('small',{text:rel(c.last_message_at)})),
   h('div',{class:'cr2'},h('span',{text:c.last_message_preview||'—'}),c.unread_count?h('span',{class:'nb',text:c.unread_count}):null)))}
function renderList(){const box=$('#cl');if(!box)return;const list=st.convs.filter(c=>st.closed||c.status==='open');
 $('#cnt').textContent=list.length?list.length+' диалог(ов)':'';
 if(!list.length){box.replaceChildren(h('div',{class:'empty',text:'Пока нет диалогов. Когда кто-то напишет в анонимный чат на сайте — он появится здесь.'}));return}
 box.replaceChildren(...list.map(convItem))}
function openConv(id){st.active=id;const ch=$('#chats');if(ch)ch.classList.add('has-active');renderList();renderThread()}
async function loadMsgs(id){
 const{data}=await sb.from('messages').select('*').eq('conversation_id',id).order('id',{ascending:false}).limit(300);
 if(st.active!==id)return;const box=$('#msgs');if(!box)return;box.replaceChildren();lastDay='';for(const k in MM)delete MM[k];(data||[]).reverse().forEach(m=>appendMsg(m,1));box.scrollTop=box.scrollHeight;markRead(id)}
let lastDay='';
/* ---------- chat v2: стикеры, сердечко, ответы, удаление ---------- */
const MM={};st.reply=null;
const who=m=>m.sender==='admin'?(m.admin_name||'Админ'):'Посетитель';
const snip=m=>m?(m.body?m.body.slice(0,70):m.sticker?'Стикер':m.image_path?'Фото':''):'Сообщение удалено';
function stkEl(u,cls){const e=/\.webm(\?|$)/i.test(u)?h('video',{src:u,class:cls||'stk',autoplay:true,loop:true,playsinline:true}):h('img',{src:u,class:cls||'stk',alt:'',loading:'lazy',draggable:'false'});if(e.tagName==='VIDEO')e.muted=true;return e}
const msgEl=id=>document.querySelector('.m[data-id="'+id+'"]');
function closeMenu(){const m=$('#mmenu');if(m)m.remove();document.querySelectorAll('.m.sel').forEach(e=>e.classList.remove('sel'))}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#mmenu')&&!e.target.closest('.m'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
function openMenu(el,m){closeMenu();el.classList.add('sel');
 const mn=h('div',{class:'mmenu',id:'mmenu'},
  h('button',{class:'mh'+(m.liked?' on':''),'aria-label':'Сердечко',onclick:()=>{closeMenu();like(m.id)}},ic('heart')),
  h('button',{class:'ma',onclick:()=>{closeMenu();setReply(m)}},ic('reply'),'Ответить'),
  h('button',{class:'ma dg',onclick:()=>{closeMenu();delMsg(m.id)}},ic('trash'),'Удалить'));
 document.body.append(mn);
 const r=(el.querySelector('.bb,.stk,img')||el).getBoundingClientRect(),w=mn.offsetWidth,hh=mn.offsetHeight;
 let x=m.sender==='admin'?r.right-w:r.left,y=r.bottom+8;if(y+hh>innerHeight-8)y=Math.max(8,r.top-hh-8);
 mn.style.left=Math.max(8,Math.min(x,innerWidth-w-8))+'px';mn.style.top=y+'px'}
function paintLike(m){const el=msgEl(m.id);if(!el)return;let b=el.querySelector('.hrt');
 if(m.liked&&!b)el.querySelector('.mw').append(h('span',{class:'hrt'},ic('heart')));
 else if(!m.liked&&b){b.classList.add('out');setTimeout(()=>b.remove(),160)}}
async function like(id){const m=MM[id];if(!m)return;m.liked=!m.liked;paintLike(m);
 const{error}=await sb.rpc('toggle_like',{p_id:id});if(error){m.liked=!m.liked;paintLike(m);toast(explain(error))}}
function dropMsg(id){const el=msgEl(id);if(el&&!el.classList.contains('gone')){el.classList.add('gone');setTimeout(()=>el.remove(),200)}delete MM[id]}
async function delMsg(id){dropMsg(id);const{error}=await sb.rpc('delete_message',{p_id:id});if(error){toast(explain(error));if(st.active)loadMsgs(st.active)}}
const onMsgDel=id=>dropMsg(id);
function onMsgUpd(m){const o=MM[m.id];if(!o)return;o.liked=m.liked;paintLike(o)}
function setReply(m){st.reply=m;const b=$('#rbar');if(!b)return;b.hidden=!m;b.replaceChildren();if(!m)return;
 b.append(h('div',{class:'rt'},h('b',{text:who(m)}),h('span',{text:snip(m)})),h('button',{class:'ibtn','aria-label':'Отменить ответ',onclick:()=>setReply(null)},ic('x')));
 const t=$('.crow textarea');if(t)t.focus()}
function appendMsg(m,quiet){const box=$('#msgs');if(!box)return;if(msgEl(m.id))return;MM[m.id]=m;
 const d=dm(m.created_at);if(d!==lastDay){lastDay=d;box.append(h('div',{class:'day',text:d===dm(new Date().toISOString())?'Сегодня':d}))}
 const mine=m.sender==='admin',near=box.scrollHeight-box.scrollTop-box.clientHeight<160,mw=h('div',{class:'mw'});
 if(m.reply_to){const o=MM[m.reply_to];mw.append(h('button',{class:'rq',onclick:e=>{e.stopPropagation();const t=o&&msgEl(o.id);if(t){t.scrollIntoView({behavior:'smooth',block:'center'});t.classList.add('flash');setTimeout(()=>t.classList.remove('flash'),1100)}}},h('b',{text:o?who(o):'—'}),h('span',{text:snip(o)})))}
 if(m.image_path){const im=h('img',{alt:'',class:'pic'});mw.append(im);signed(m.image_path).then(u=>{if(u){im.src=u;im.onclick=e=>{e.stopPropagation();zoom(u)}}})}
 if(m.sticker)mw.append(stkEl(m.sticker));
 if(m.body)mw.append(h('div',{class:'bb',text:m.body}));
 const el=h('div',{class:'m '+(mine?'a':'v')+(quiet?'':' new'),'data-id':m.id},mine?h('span',{class:'nx',text:m.admin_name||'Админ'}):null,mw,h('span',{class:'tx',text:hm(m.created_at)}));
 let last=0;el.addEventListener('click',()=>{const t=Date.now();if(t-last<320){last=0;closeMenu();like(m.id)}else{last=t;openMenu(el,MM[m.id]||m)}});
 box.append(el);if(m.liked)paintLike(m);
 if(!quiet&&(near||mine))box.scrollTo({top:box.scrollHeight,behavior:'smooth'})}

/* стикерпаки */
let packs=null,packI=0;
async function loadPacks(){const{data,error}=await sb.from('sticker_packs').select('*').order('created_at');if(error)toast(explain(error));packs=data||[]}
async function togglePanel(){const p=$('#spanel');if(!p)return;if(!p.hidden){p.hidden=true;return}p.hidden=false;if(!packs){p.replaceChildren(h('div',{class:'empty',text:'Загрузка…'}));await loadPacks()}drawPanel()}
function drawPanel(){const p=$('#spanel');if(!p||!packs)return;const cur=packs[packI]||packs[0];
 p.replaceChildren(h('div',{class:'ptabs'},...packs.map((k,i)=>h('button',{class:'pt'+(k===cur?' on':''),title:k.title,onclick:()=>{packI=i;drawPanel()}},stkEl(k.items[0],'pti'))),h('button',{class:'pt','aria-label':'Добавить набор',onclick:addPack},ic('plus'))),
  cur?h('div',{class:'pgrid'},...cur.items.map(u=>h('button',{class:'ps',onclick:()=>sendSticker(u)},stkEl(u)))):h('div',{class:'empty',text:'Наборов пока нет. Нажми + и вставь ссылку на набор из Telegram.'}))}
function addPack(){const inp=h('input',{class:'inp',placeholder:'https://t.me/addstickers/название',autocomplete:'off',spellcheck:'false'}),msg=h('div');
 const ERR={bad_link:'Это не ссылка на набор стикеров',not_found:'Набор не найден',empty:'В наборе нет подходящих стикеров',no_bot_token:'В Supabase не задан TELEGRAM_BOT_TOKEN',forbidden:'Нет доступа'};
 const go=h('button',{class:'btn pri',onclick:async()=>{const v=inp.value.trim();if(!v)return;go.disabled=true;msg.replaceChildren(h('div',{class:'mut',text:'Загружаю стикеры, это может занять до минуты…'}));
  let{data,error}=await sb.functions.invoke('import-sticker-pack',{body:{link:v}});
  if(error&&error.context&&error.context.json)data=await error.context.json().catch(()=>null);
  go.disabled=false;if(!data||data.error){msg.replaceChildren(h('div',{class:'err',text:ERR[data&&data.error]||'Не удалось добавить набор'}));return}
  m.remove();await loadPacks();packI=packs.length-1;drawPanel();toast('Набор добавлен: '+data.count)}},'Добавить');
 const m=modal('Новый набор стикеров',h('p',{class:'mut',style:'margin:0 0 10px',text:'Скопируй ссылку на набор в Telegram и вставь сюда.'}),inp,msg,h('div',{class:'acts'},go));inp.focus()}
async function sendSticker(u){const c=st.convs.find(c=>c.id===st.active);if(!c)return;const p=$('#spanel');if(p)p.hidden=true;
 const{data,error}=await sb.from('messages').insert({conversation_id:c.id,sender:'admin',sticker:u,reply_to:st.reply?st.reply.id:null}).select().single();
 if(error)return toast(explain(error));appendMsg(data);setReply(null)}
function renderThread(){const t=$('#thread');if(!t)return;const c=st.convs.find(c=>c.id===st.active);
 if(!c){t.replaceChildren(h('div',{class:'empty',text:'Выбери диалог слева'}));return}
 st.att=null;st.reply=null;
 const ta=h('textarea',{rows:1,placeholder:'Ответить анонимно…',maxlength:4000}),file=h('input',{type:'file',accept:'image/*',hidden:true}),prev=h('div',{class:'cprev',hidden:true}),send=h('button',{class:'ibtn send','aria-label':'Отправить',onclick:doSend},ic('send'));
 ta.oninput=()=>{ta.style.height='auto';ta.style.height=Math.min(ta.scrollHeight,160)+'px'};
 ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(hover:hover)').matches){e.preventDefault();doSend()}};
 function showAtt(){prev.replaceChildren();prev.hidden=!st.att;if(!st.att)return;prev.append(h('img',{src:st.att.url,alt:''}),h('button',{class:'ibtn',onclick:()=>{URL.revokeObjectURL(st.att.url);st.att=null;showAtt()}},ic('x')))}
 file.onchange=async()=>{const f=file.files[0];file.value='';if(!f)return;if(!/^image\//.test(f.type))return toast('Выбери изображение');try{const b=await compress(f);if(st.att)URL.revokeObjectURL(st.att.url);st.att={blob:b,url:URL.createObjectURL(b)};showAtt()}catch(e){toast('Не удалось прочитать фото')}};
 let busy=0;async function doSend(){const text=ta.value.trim();if((!text&&!st.att)||busy)return;busy=1;send.disabled=true;
  try{let path=null;if(st.att){path=c.id+'/'+uuid()+'.jpg';const r=await sb.storage.from('chat-images').upload(path,st.att.blob,{contentType:'image/jpeg',cacheControl:'3600'});if(r.error)throw r.error}
   const{data,error}=await sb.from('messages').insert({conversation_id:c.id,sender:'admin',body:text||null,image_path:path,reply_to:st.reply?st.reply.id:null}).select().single();if(error)throw error;
   appendMsg(data);setReply(null);ta.value='';ta.style.height='';if(st.att){URL.revokeObjectURL(st.att.url);st.att=null;showAtt()}}
  catch(e){toast(explain(e))}busy=0;send.disabled=false;ta.focus()}
 const isOwner=st.me.role==='owner';
 t.replaceChildren(
  h('div',{class:'th'},h('button',{class:'ibtn back',onclick:()=>{st.active=null;$('#chats').classList.remove('has-active');renderList();renderThread()},'aria-label':'Назад'},ic('back')),
   h('div',{class:'tt'},h('b',{text:c.alias}),h('small',{text:'анонимный посетитель · с '+dm(c.created_at)})),
   h('button',{class:'btn sm',onclick:async()=>{const ns=c.status==='open'?'closed':'open';const{error}=await sb.from('conversations').update({status:ns}).eq('id',c.id);if(error)return toast(explain(error));c.status=ns;renderList();renderThread()}},c.status==='open'?'Закрыть':'Открыть снова'),
   isOwner?h('button',{class:'ibtn',title:'Удалить диалог','aria-label':'Удалить',onclick:async()=>{if(!confirm('Удалить диалог и все сообщения?'))return;const{error}=await sb.from('conversations').delete().eq('id',c.id);if(error)return toast(explain(error));st.convs=st.convs.filter(x=>x.id!==c.id);st.active=null;updBadges();renderChats()}},ic('trash')):null),
  h('div',{class:'msgs',id:'msgs'}),
  h('div',{class:'comp'},h('div',{class:'rbar',id:'rbar',hidden:true}),h('div',{class:'spanel',id:'spanel',hidden:true}),prev,h('div',{class:'crow'},h('button',{class:'ibtn','aria-label':'Фото',onclick:()=>file.click()},ic('img')),h('button',{class:'ibtn','aria-label':'Стикеры',onclick:togglePanel},ic('smile')),ta,send,file)));
 if(matchMedia('(hover:hover)').matches)ta.focus();loadMsgs(c.id)}

/* ---------- reviews ---------- */
function renderReviews(){const main=$('#main'),list=st.rev.slice().sort((a,b)=>b.created_at.localeCompare(a.created_at));
 main.replaceChildren(h('div',{class:'page'},h('div',{class:'ph'},h('h2',{text:'Отзывы'})),
  h('div',{class:'console-note'},h('span',{class:'console-dot'}),'PUBLIC FEED ',h('b',{text:'//'}),' отзывы публикуются автоматически; здесь доступны только ответы и удаление'),
  list.length?list.map(revBox):h('div',{class:'empty',text:'Новых отзывов пока нет.'})))}
function revBox(r){const canDelete=!!st.me;
 const box=h('div',{class:'box'},h('div',{class:'rh'},h('b',{text:r.author_name}),h('span',{class:'st',text:stars(r.rating)}),h('small',{text:dm(r.created_at)+' '+hm(r.created_at)})),h('p',{class:'rb',text:r.body}));
 if(r.reply)box.append(h('div',{class:'rrep'},h('small',{text:'Ответ · '+(r.reply_admin_name||'')}),h('p',{text:r.reply})));
 const acts=h('div',{class:'acts'});
 acts.append(h('button',{class:'btn sm pri',onclick:()=>replyBox(r,box)},r.reply?'Изменить ответ':'Ответить'));
 if(canDelete)acts.append(h('button',{class:'btn sm dng',onclick:async()=>{if(!confirm('Удалить отзыв навсегда?'))return;const{data,error}=await sb.from('admin_reviews').delete().eq('id',r.id).select('id');if(error)return toast(explain(error));if(!data||data.length===0)return toast('Отзыв не удалён: Supabase не подтвердил удаление. Проверь права администратора.');st.rev=st.rev.filter(x=>x.id!==r.id);updBadges();renderReviews();toast('Отзыв удалён')}},'Удалить'));
 box.append(acts);return box}
function replyBox(r,box){if(box.querySelector('.rform'))return;const ta=h('textarea',{class:'inp',maxlength:1500,placeholder:'Ответ на отзыв (виден всем на сайте)'});ta.value=r.reply||'';
 const f=h('div',{class:'rform',style:'margin-top:12px'},ta,h('div',{class:'acts'},h('button',{class:'btn sm pri',onclick:async()=>{const v=ta.value.trim();if(!v)return;const{data,error}=await sb.from('admin_reviews').update({reply:v}).eq('id',r.id).select().single();if(error)return toast(explain(error));Object.assign(r,data||{reply:v});renderReviews();toast('Ответ сохранён')}},'Отправить ответ'),h('button',{class:'btn sm',onclick:()=>f.remove()},'Отмена')));
 box.append(f);ta.focus()}
function addManual(){let rate=5;const nm=h('input',{class:'inp',placeholder:'Имя автора',maxlength:40}),tx=h('textarea',{class:'inp',placeholder:'Текст отзыва',maxlength:1500}),dt=h('input',{class:'inp',type:'date'}),
  row=h('div',{class:'rh',style:'margin:8px 0'}),paint=()=>row.replaceChildren(...[1,2,3,4,5].map(n=>h('button',{class:'chip'+(n<=rate?' on':''),type:'button',onclick:()=>{rate=n;paint()}},n+' ★')));paint();
 const m=modal('Добавить отзыв',h('p',{class:'mut',style:'margin:0 0 10px',text:'Например, чтобы перенести старые отзывы. Публикуется сразу.'}),nm,row,tx,h('label',{class:'mut',style:'font-size:13px;display:block;margin:10px 0 4px'},'Дата (необязательно)'),dt,
  h('div',{class:'acts'},h('button',{class:'btn pri',onclick:async()=>{if(!tx.value.trim())return toast('Напиши текст');const row={author_name:nm.value.trim()||'Аноним',rating:rate,body:tx.value.trim(),status:'published'};if(dt.value)row.created_at=new Date(dt.value+'T12:00:00').toISOString();const{data,error}=await sb.from('admin_reviews').insert(row).select().single();if(error)return toast(explain(error));if(!st.rev.some(r=>r.id===data.id))st.rev.push(data);st.rev.sort((a,b)=>b.created_at.localeCompare(a.created_at));m.remove();st.rfilter='published';renderReviews();updBadges();toast('Добавлено')}},'Добавить')))}

/* ---------- admins ---------- */
function renderAdmins(){const isOwner=st.me.role==='owner',main=$('#main');
 const invLink=c=>location.origin+location.pathname+'?invite='+c;
 const copy=async t=>{try{await navigator.clipboard.writeText(t);toast('Скопировано')}catch(e){toast('Скопируй вручную')}};
 const status=i=>i.used_by?'использован':Date.parse(i.expires_at)<Date.now()?'истёк':'активен';
 main.replaceChildren(h('div',{class:'page'},h('div',{class:'ph'},h('h2',{text:'Админы'}),isOwner?h('button',{class:'btn pri sm',onclick:async()=>{const{data,error}=await sb.rpc('create_invite');if(error)return toast(explain(error));
   const i={code:data,created_at:new Date().toISOString(),expires_at:new Date(Date.now()+6048e5).toISOString(),used_by:null};st.invites.unshift(i);
   modal('Приглашение создано',h('p',{class:'mut',style:'margin:0 0 10px',text:'Отправь человеку ссылку или код. Действует 7 дней, один раз. Человек регистрируется на этой странице и сразу становится админом.'}),h('div',{class:'code',text:invLink(data)}),h('div',{class:'acts'},h('button',{class:'btn sm pri',onclick:()=>copy(invLink(data))},ic('copy'),'Копировать ссылку'),h('button',{class:'btn sm',onclick:()=>copy(data)},'Копировать код')));renderAdmins()}},'+ Пригласить админа'):null),
  h('div',{},st.admins.map(a=>h('div',{class:'box'},h('div',{class:'row'},h('div',{class:'av',text:initials(a.display_name)}),h('div',{class:'grow'},h('b',{text:a.display_name+(a.user_id===st.user.id?' (ты)':'')}),h('div',{class:'mut',text:a.username?'@'+a.username:'Без логина — вход по сохранённой сессии'})),h('span',{class:'pill'+(a.role==='owner'?' w':''),text:a.role==='owner'?'владелец':'админ'}),
    isOwner&&a.role!=='owner'?h('button',{class:'btn sm dng',onclick:async()=>{if(!confirm('Убрать '+a.display_name+' из админов?'))return;const{error}=await sb.rpc('remove_admin',{p_user:a.user_id});if(error)return toast(explain(error));st.admins=st.admins.filter(x=>x.user_id!==a.user_id);renderAdmins()}},'Убрать'):null)))),
  isOwner?h('div',{},h('h3',{style:'margin:26px 0 10px',text:'Приглашения'}),st.invites.length?st.invites.map(i=>h('div',{class:'box'},h('div',{class:'row'},h('span',{class:'code grow',text:i.code}),h('span',{class:'pill'+(status(i)==='активен'?' w':''),text:status(i)}),
    status(i)==='активен'?h('button',{class:'btn sm',onclick:()=>copy(invLink(i.code))},'Ссылка'):null,
    !i.used_by?h('button',{class:'btn sm dng',onclick:async()=>{const{error}=await sb.from('invites').delete().eq('code',i.code);if(error)return toast(explain(error));st.invites=st.invites.filter(x=>x.code!==i.code);renderAdmins()}},'Отозвать'):null))):h('div',{class:'mut',text:'Приглашений пока нет.'})):h('p',{class:'mut',text:'Приглашать и удалять админов может только владелец.'})))}


const SQL_TEXT="-- =====================================================================\n--  RaevYoU \u00b7 Supabase schema  (\u0430\u043d\u043e\u043d\u0438\u043c\u043d\u044b\u0439 \u0447\u0430\u0442 + \u043e\u0442\u0437\u044b\u0432\u044b + \u0430\u0434\u043c\u0438\u043d\u044b)\n--  Supabase \u2192 SQL Editor \u2192 New query \u2192 \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044c \u0412\u0421\u0401 \u2192 Run.\n--  \u0421\u043a\u0440\u0438\u043f\u0442 \u043c\u043e\u0436\u043d\u043e \u0437\u0430\u043f\u0443\u0441\u043a\u0430\u0442\u044c \u043f\u043e\u0432\u0442\u043e\u0440\u043d\u043e \u2014 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u0441\u043b\u043e\u043c\u0430\u0435\u0442\u0441\u044f.\n-- =====================================================================\n\n-- ---------- 0. \u0421\u0435\u043a\u0440\u0435\u0442\u043d\u044b\u0439 \u043a\u043e\u0434 \u043f\u0435\u0440\u0432\u043e\u0433\u043e \u0437\u0430\u043f\u0443\u0441\u043a\u0430 (\u0434\u043b\u044f \u0441\u043e\u0437\u0434\u0430\u043d\u0438\u044f \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0430) ----------\ncreate table if not exists public.app_config (\n  key   text primary key,\n  value text not null\n);\nalter table public.app_config enable row level security;      -- \u0431\u0435\u0437 \u043f\u043e\u043b\u0438\u0442\u0438\u043a = \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u043d\u043e \u0447\u0435\u0440\u0435\u0437 API\ninsert into public.app_config (key, value)\nvalues ('owner_setup_code', '__SETUP_CODE__')\non conflict (key) do nothing;\n-- \u0421\u043c\u0435\u043d\u0438\u0442\u044c \u043a\u043e\u0434 \u043f\u043e\u0437\u0436\u0435:  update public.app_config set value='\u041d\u041e\u0412\u042b\u0419-\u041a\u041e\u0414' where key='owner_setup_code';\n\n-- ---------- 1. \u0422\u0430\u0431\u043b\u0438\u0446\u044b ----------\ncreate table if not exists public.admins (\n  user_id      uuid primary key references auth.users (id) on delete cascade,\n  email        text        not null default '',\n  display_name text        not null check (char_length(display_name) between 1 and 40),\n  role         text        not null default 'admin' check (role in ('owner', 'admin')),\n  created_at   timestamptz not null default now()\n);\ncreate unique index if not exists one_owner on public.admins ((true)) where role = 'owner';\n\ncreate table if not exists public.invites (\n  code       text primary key,\n  created_by uuid        not null references auth.users (id) on delete cascade,\n  created_at timestamptz not null default now(),\n  expires_at timestamptz not null default (now() + interval '7 days'),\n  used_by    uuid references auth.users (id) on delete set null,\n  used_at    timestamptz\n);\n\ncreate table if not exists public.conversations (\n  id                   uuid primary key default gen_random_uuid(),\n  visitor_id           uuid        not null unique references auth.users (id) on delete cascade,\n  alias                text        not null default '\u0410\u043d\u043e\u043d\u0438\u043c',\n  status               text        not null default 'open' check (status in ('open', 'closed')),\n  unread_count         int         not null default 0,\n  last_message_at      timestamptz not null default now(),\n  last_message_preview text        not null default '',\n  created_at           timestamptz not null default now()\n);\ncreate index if not exists conversations_last_idx on public.conversations (last_message_at desc);\n\ncreate table if not exists public.messages (\n  id              bigint generated always as identity primary key,\n  conversation_id uuid        not null references public.conversations (id) on delete cascade,\n  sender          text        not null check (sender in ('visitor', 'admin')),\n  admin_id        uuid references auth.users (id) on delete set null,\n  admin_name      text,\n  body            text check (body is null or char_length(body) <= 4000),\n  image_path      text,\n  created_at      timestamptz not null default now(),\n  check (body is not null or image_path is not null)\n);\ncreate index if not exists messages_conv_idx on public.messages (conversation_id, id);\n\ncreate table if not exists public.admin_reviews (\n  id               uuid primary key default gen_random_uuid(),\n  author_id        uuid references auth.users (id) on delete set null,\n  author_name      text        not null default '\u0410\u043d\u043e\u043d\u0438\u043c' check (char_length(author_name) between 1 and 40),\n  rating           int         not null check (rating between 1 and 5),\n  body             text        not null check (char_length(body) between 1 and 1500),\n  status           text        not null default 'pending' check (status in ('pending', 'published', 'hidden')),\n  reply            text check (reply is null or char_length(reply) <= 1500),\n  reply_admin_name text,\n  replied_at       timestamptz,\n  created_at       timestamptz not null default now()\n);\ncreate index if not exists reviews_status_idx on public.admin_reviews (status, created_at desc);\ncreate unique index if not exists admin_reviews_one_per_author on public.admin_reviews (author_id) where author_id is not null;\n\n-- ---------- 2. \u0412\u0441\u043f\u043e\u043c\u043e\u0433\u0430\u0442\u0435\u043b\u044c\u043d\u044b\u0435 \u0444\u0443\u043d\u043a\u0446\u0438\u0438 ----------\ncreate or replace function public.is_admin() returns boolean\nlanguage sql stable security definer set search_path = public as\n$$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;\n\ncreate or replace function public.is_owner() returns boolean\nlanguage sql stable security definer set search_path = public as\n$$ select exists (select 1 from public.admins where user_id = auth.uid() and role = 'owner') $$;\n\ncreate or replace function public.is_anon_user() returns boolean\nlanguage sql stable as\n$$ select coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) $$;\n\ncreate or replace function public.owns_conversation(cid uuid) returns boolean\nlanguage sql stable security definer set search_path = public as\n$$ select exists (select 1 from public.conversations c where c.id = cid and c.visitor_id = auth.uid()) $$;\n\n-- \u0434\u043b\u044f Storage: \u043f\u0435\u0440\u0432\u0430\u044f \u043f\u0430\u043f\u043a\u0430 \u0432 \u043f\u0443\u0442\u0438 \u0444\u0430\u0439\u043b\u0430 = id \u0434\u0438\u0430\u043b\u043e\u0433\u0430\ncreate or replace function public.can_access_conversation(cid text) returns boolean\nlanguage plpgsql stable security definer set search_path = public as\n$$\ndeclare u uuid;\nbegin\n  begin u := cid::uuid; exception when others then return false; end;\n  return public.is_admin()\n      or exists (select 1 from public.conversations c where c.id = u and c.visitor_id = auth.uid());\nend\n$$;\n\n-- ---------- 3. \u0422\u0440\u0438\u0433\u0433\u0435\u0440\u044b ----------\ncreate or replace function public.trg_conv_alias() returns trigger\nlanguage plpgsql as\n$$\nbegin\n  new.alias := '\u0410\u043d\u043e\u043d\u0438\u043c #' || upper(substr(replace(new.id::text, '-', ''), 1, 5));\n  return new;\nend\n$$;\ndrop trigger if exists conv_alias on public.conversations;\ncreate trigger conv_alias before insert on public.conversations\n  for each row execute function public.trg_conv_alias();\n\ncreate or replace function public.trg_msg_before() returns trigger\nlanguage plpgsql security definer set search_path = public as\n$$\ndeclare n int; nm text;\nbegin\n  if new.sender = 'admin' then\n    select display_name into nm from public.admins where user_id = auth.uid();\n    new.admin_id   := auth.uid();\n    new.admin_name := coalesce(nm, 'Admin');\n  else\n    new.admin_id   := null;\n    new.admin_name := null;\n    select count(*) into n from public.messages\n      where conversation_id = new.conversation_id and sender = 'visitor'\n        and created_at > now() - interval '1 minute';\n    if n >= 20 then raise exception 'rate_limited'; end if;      -- \u0437\u0430\u0449\u0438\u0442\u0430 \u043e\u0442 \u0441\u043f\u0430\u043c\u0430\n  end if;\n  return new;\nend\n$$;\ndrop trigger if exists msg_before on public.messages;\ncreate trigger msg_before before insert on public.messages\n  for each row execute function public.trg_msg_before();\n\ncreate or replace function public.trg_msg_after() returns trigger\nlanguage plpgsql security definer set search_path = public as\n$$\nbegin\n  update public.conversations set\n    last_message_at      = new.created_at,\n    last_message_preview = left(coalesce(nullif(new.body, ''), '\ud83d\udcf7 \u0424\u043e\u0442\u043e'), 80),\n    unread_count         = case when new.sender = 'visitor' then unread_count + 1 else 0 end,\n    status               = case when new.sender = 'visitor' then 'open' else status end\n  where id = new.conversation_id;\n  return new;\nend\n$$;\ndrop trigger if exists msg_after on public.messages;\ncreate trigger msg_after after insert on public.messages\n  for each row execute function public.trg_msg_after();\n\ncreate or replace function public.trg_review_before() returns trigger\nlanguage plpgsql security definer set search_path = public as\n$$\ndeclare nm text;\nbegin\n  if tg_op = 'INSERT' then\n    if not public.is_admin() then\n      if auth.uid() is null then raise exception 'auth_required'; end if;\n      new.author_id := auth.uid();\n      new.status := 'published';\n      new.reply := null;\n      new.reply_admin_name := null;\n      new.replied_at := null;\n      if exists (select 1 from public.admin_reviews where author_id = new.author_id) then\n        raise exception 'one_review_per_user';\n      end if;\n    end if;\n  else\n    if not public.is_admin() then\n      if old.author_id is distinct from auth.uid() then raise exception 'not_owner'; end if;\n      new.author_id := old.author_id;\n      new.status := old.status;\n      new.reply := old.reply;\n      new.reply_admin_name := old.reply_admin_name;\n      new.replied_at := old.replied_at;\n      new.created_at := old.created_at;\n    elsif new.reply is distinct from old.reply then\n      if new.reply is null then\n        new.reply_admin_name := null; new.replied_at := null;\n      else\n        select display_name into nm from public.admins where user_id = auth.uid();\n        new.reply_admin_name := coalesce(nm, 'Admin');\n        new.replied_at := now();\n      end if;\n    end if;\n  end if;\n  return new;\nend\n$$;\n-- ---------- 4. \u0424\u0443\u043d\u043a\u0446\u0438\u0438 \u0434\u043b\u044f \u0430\u0434\u043c\u0438\u043d-\u043f\u0430\u043d\u0435\u043b\u0438 (RPC) ----------\ncreate or replace function public.claim_owner(p_code text, p_name text) returns void\nlanguage plpgsql security definer set search_path = public as\n$$\ndeclare v text;\nbegin\n  if auth.uid() is null then raise exception 'not_allowed'; end if;\n  if exists (select 1 from public.admins where role = 'owner') then raise exception 'owner_exists'; end if;\n  select value into v from public.app_config where key = 'owner_setup_code';\n  if v is null or v = '' or v like 'CHANGE-ME%' or p_code is distinct from v then raise exception 'bad_code'; end if;\n  insert into public.admins (user_id, email, display_name, role, username)\n  values (auth.uid(), coalesce(nullif(auth.jwt() ->> 'email',''), 'anon-' || replace(auth.uid()::text,'-','') || '@login.invalid'), left(trim(p_name), 40), 'owner', null);\nend\n$$;\n\ncreate or replace function public.create_invite() returns text\nlanguage plpgsql security definer set search_path = public as\n$$\ndeclare c text;\nbegin\n  if not public.is_owner() then raise exception 'forbidden'; end if;\n  c := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 16));\n  insert into public.invites (code, created_by) values (c, auth.uid());\n  return c;\nend\n$$;\n\ncreate or replace function public.redeem_invite(p_code text, p_name text) returns void\nlanguage plpgsql security definer set search_path = public as\n$$\ndeclare inv public.invites;\nbegin\n  if auth.uid() is null then raise exception 'not_allowed'; end if;\n  if exists (select 1 from public.admins where user_id = auth.uid()) then raise exception 'already_admin'; end if;\n  select * into inv from public.invites\n    where code = upper(trim(p_code)) and used_by is null and expires_at > now() for update;\n  if not found then raise exception 'bad_code'; end if;\n  insert into public.admins (user_id, email, display_name, role, username)\n  values (auth.uid(), coalesce(nullif(auth.jwt() ->> 'email',''), 'anon-' || replace(auth.uid()::text,'-','') || '@login.invalid'), left(trim(p_name), 40), 'admin', null);\n  update public.invites set used_by = auth.uid(), used_at = now() where code = inv.code;\nend\n$$;\n\ncreate or replace function public.remove_admin(p_user uuid) returns void\nlanguage plpgsql security definer set search_path = public as\n$$\nbegin\n  if not public.is_owner() then raise exception 'forbidden'; end if;\n  delete from public.admins where user_id = p_user and role <> 'owner';\nend\n$$;\n\ncreate or replace function public.set_display_name(p_name text) returns void\nlanguage plpgsql security definer set search_path = public as\n$$\nbegin\n  if not public.is_admin() then raise exception 'forbidden'; end if;\n  update public.admins set display_name = left(trim(p_name), 40) where user_id = auth.uid();\nend\n$$;\n\n-- ---------- 5. \u041f\u0440\u0430\u0432\u0430 \u0434\u043e\u0441\u0442\u0443\u043f\u0430 ----------\ngrant usage on schema public to anon, authenticated;\ngrant execute on function public.is_admin(), public.is_owner(), public.is_anon_user(),\n  public.owns_conversation(uuid), public.can_access_conversation(text) to anon, authenticated;\n\nrevoke all on function public.claim_owner(text, text), public.create_invite(),\n  public.redeem_invite(text, text), public.remove_admin(uuid), public.set_display_name(text) from public, anon;\ngrant execute on function public.claim_owner(text, text), public.create_invite(),\n  public.redeem_invite(text, text), public.remove_admin(uuid), public.set_display_name(text) to authenticated;\n\ngrant select on public.admin_reviews to anon;\ngrant select, insert, update, delete on public.conversations, public.messages, public.admin_reviews to authenticated;\ngrant select on public.admins to authenticated;\ngrant select, delete on public.invites to authenticated;\n\n-- ---------- 6. Row Level Security (\u043a\u0442\u043e \u0447\u0442\u043e \u0432\u0438\u0434\u0438\u0442) ----------\nalter table public.admins        enable row level security;\nalter table public.invites       enable row level security;\nalter table public.conversations enable row level security;\nalter table public.messages      enable row level security;\nalter table public.admin_reviews       enable row level security;\n\ndrop policy if exists admins_select on public.admins;\ncreate policy admins_select on public.admins for select to authenticated\n  using (public.is_admin());\n\ndrop policy if exists invites_select on public.invites;\ncreate policy invites_select on public.invites for select to authenticated using (public.is_owner());\ndrop policy if exists invites_delete on public.invites;\ncreate policy invites_delete on public.invites for delete to authenticated using (public.is_owner());\n\n-- \u0434\u0438\u0430\u043b\u043e\u0433\u0438: \u043f\u043e\u0441\u0435\u0442\u0438\u0442\u0435\u043b\u044c \u0432\u0438\u0434\u0438\u0442 \u0442\u043e\u043b\u044c\u043a\u043e \u0441\u0432\u043e\u0439, \u0430\u0434\u043c\u0438\u043d \u2014 \u0432\u0441\u0435\ndrop policy if exists conv_select on public.conversations;\ncreate policy conv_select on public.conversations for select to authenticated\n  using (visitor_id = auth.uid() or public.is_admin());\ndrop policy if exists conv_insert on public.conversations;\ncreate policy conv_insert on public.conversations for insert to authenticated\n  with check (visitor_id = auth.uid());\ndrop policy if exists conv_update on public.conversations;\ncreate policy conv_update on public.conversations for update to authenticated\n  using (public.is_admin()) with check (public.is_admin());\ndrop policy if exists conv_delete on public.conversations;\ncreate policy conv_delete on public.conversations for delete to authenticated using (public.is_owner());\n\n-- \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u044f\ndrop policy if exists msg_select on public.messages;\ncreate policy msg_select on public.messages for select to authenticated\n  using (public.is_admin() or public.owns_conversation(conversation_id));\ndrop policy if exists msg_insert_visitor on public.messages;\ncreate policy msg_insert_visitor on public.messages for insert to authenticated\n  with check (sender = 'visitor' and public.owns_conversation(conversation_id)\n              and (image_path is null or image_path like conversation_id::text || '/%'));\ndrop policy if exists msg_insert_admin on public.messages;\ncreate policy msg_insert_admin on public.messages for insert to authenticated\n  with check (sender = 'admin' and public.is_admin()\n              and (image_path is null or image_path like conversation_id::text || '/%'));\ndrop policy if exists msg_delete on public.messages;\ncreate policy msg_delete on public.messages for delete to authenticated using (public.is_owner());\n\n-- \u043e\u0442\u0437\u044b\u0432\u044b: \u0432\u0441\u0435 \u0432\u0438\u0434\u044f\u0442 \u043e\u043f\u0443\u0431\u043b\u0438\u043a\u043e\u0432\u0430\u043d\u043d\u044b\u0435; \u0430\u0432\u0442\u043e\u0440 \u0432\u0438\u0434\u0438\u0442 \u0441\u0432\u043e\u0438; \u0430\u0434\u043c\u0438\u043d \u2014 \u0432\u0441\u0451\ndrop policy if exists rev_select on public.admin_reviews;\ncreate policy rev_select on public.admin_reviews for select to anon, authenticated\n  using (status = 'published' or author_id = auth.uid() or public.is_admin());\ndrop policy if exists rev_insert_visitor on public.admin_reviews;\ncreate policy rev_insert_visitor on public.admin_reviews for insert to authenticated\n  with check (author_id = auth.uid() and status = 'published');\ndrop policy if exists rev_insert_admin on public.admin_reviews;\ncreate policy rev_insert_admin on public.admin_reviews for insert to authenticated\n  with check (public.is_admin());\ndrop policy if exists rev_update on public.admin_reviews;\ncreate policy rev_update on public.admin_reviews for update to authenticated\n  using (public.is_admin()) with check (public.is_admin());\ndrop policy if exists rev_update_visitor on public.admin_reviews;\ncreate policy rev_update_visitor on public.admin_reviews for update to authenticated\n  using (author_id = auth.uid()) with check (author_id = auth.uid());\ndrop policy if exists rev_delete on public.admin_reviews;\ncreate policy rev_delete on public.admin_reviews for delete to authenticated using (public.is_admin());\n\n-- ---------- 7. \u0425\u0440\u0430\u043d\u0438\u043b\u0438\u0449\u0435 \u0444\u043e\u0442\u043e (\u043f\u0440\u0438\u0432\u0430\u0442\u043d\u043e\u0435) ----------\ninsert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)\nvalues ('chat-images', 'chat-images', false, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])\non conflict (id) do update\n  set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;\n\ndrop policy if exists chat_img_select on storage.objects;\ncreate policy chat_img_select on storage.objects for select to authenticated\n  using (bucket_id = 'chat-images' and public.can_access_conversation((storage.foldername(name))[1]));\ndrop policy if exists chat_img_insert on storage.objects;\ncreate policy chat_img_insert on storage.objects for insert to authenticated\n  with check (bucket_id = 'chat-images' and public.can_access_conversation((storage.foldername(name))[1]));\ndrop policy if exists chat_img_delete on storage.objects;\ncreate policy chat_img_delete on storage.objects for delete to authenticated\n  using (bucket_id = 'chat-images' and public.is_owner());\n\n-- ---------- 8. Realtime (\u043c\u0433\u043d\u043e\u0432\u0435\u043d\u043d\u044b\u0435 \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u044f \u0431\u0435\u0437 \u043e\u0431\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u044f \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u044b) ----------\ndo $$\nbegin\n  begin alter publication supabase_realtime add table public.messages;      exception when duplicate_object then null; end;\n  begin alter publication supabase_realtime add table public.conversations; exception when duplicate_object then null; end;\n  begin alter publication supabase_realtime add table public.admin_reviews;       exception when duplicate_object then null; end;\nend\n$$;\n";
function sqlModal(){
 const code=h('input',{class:'inp',placeholder:'Придумай секретный код владельца (длинный, случайный)',autocomplete:'off',spellcheck:'false'}),ta=h('textarea',{class:'inp',readonly:true,style:'min-height:280px;font-family:ui-monospace,Menlo,monospace;font-size:12px;margin-top:10px'});
 const upd=()=>{ta.value=SQL_TEXT.replace('__SETUP_CODE__',code.value.trim().replace(/'/g,"''")||'CHANGE-ME-BEFORE-RUNNING')};code.oninput=upd;upd();
 modal('SQL для Supabase',h('p',{class:'mut',style:'margin:0 0 10px',text:'1) Придумай секретный код — он понадобится один раз, чтобы стать владельцем. 2) Скопируй SQL. 3) Supabase → SQL Editor → New query → вставь → Run.'}),code,ta,
  h('div',{class:'acts'},h('button',{class:'btn pri',onclick:async()=>{try{await navigator.clipboard.writeText(ta.value);toast('Скопировано')}catch(e){ta.removeAttribute('readonly');ta.select();toast('Выделено — нажми Ctrl+C')}}},'Копировать SQL')))}
function setupScreen(){app.replaceChildren(h('div',{class:'auth'},h('div',{class:'card'},h('div',{class:'logo'},'RaevYoU',h('small',{text:'admin'})),h('h1',{text:'База ещё не настроена'}),h('p',{text:'Ключи подключены, но в Supabase нет таблиц. Запусти SQL один раз, потом обнови страницу.'}),h('button',{class:'btn pri',onclick:sqlModal},'SQL для настройки Supabase'))))}

/* ---------- start ---------- */
(async()=>{
 if(!cfgOk){app.replaceChildren(h('div',{class:'auth'},h('div',{class:'card'},h('div',{class:'logo'},'RaevYoU',h('small',{text:'admin'})),h('h1',{text:'Supabase не подключён'}),h('p',{text:'Открой script.js и впиши Project URL и anon key в самом верху файла (две строки). Затем настрой базу — кнопка ниже.'}),h('button',{class:'btn pri',onclick:sqlModal},'SQL для настройки Supabase'))));return}
 try{await loadSdk();sb=window.supabase.createClient(C.url||'demo',C.key||'demo',{auth:{storageKey:'rv-admin-auth',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}})}
 catch(e){app.replaceChildren(h('div',{class:'auth'},h('div',{class:'card'},h('h1',{text:'Нет соединения'}),h('p',{text:'Не удалось загрузить библиотеку Supabase. Проверь интернет и обнови страницу.'}))));return}
 try{await boot()}catch(e){authScreen('login','Ошибка: '+explain(e))}
})();
})();
