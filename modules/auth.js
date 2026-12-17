/* Local password gate and encrypted vault; not a remote account system. */
import { startApp } from '../js/app.js';
(() => {
  'use strict';
  const root=document.documentElement, gate=document.querySelector('#fp-vault-gate'), form=gate.querySelector('form'), password=form.elements.password, repeat=form.elements.repeat, submit=form.querySelector('button[type=submit]'), err=gate.querySelector('#fp-vault-error'), title=gate.querySelector('h1'), description=gate.querySelector('#fp-vault-description'), status=document.querySelector('#fp-vault-status');
  const filePreview=location.protocol==='file:';
  const path=location.pathname.replace(/\/index\.html$/,'/');
  const storageKey='FlanPact.PLAN.encrypted.v1:'+path;
  const enc=new TextEncoder(), dec=new TextDecoder('utf-8',{fatal:true}), aad=enc.encode('FlanPact PLAN local vault v1'), rounds=600000;
  let key=null,salt=null,raw=null,items=Object.create(null),pending=false,working=null,failure=null,releaseLock=null,unlocked=false,busy=false;
  const b64=bytes=>{let s='';for(let i=0;i<bytes.length;i+=16384)s+=String.fromCharCode(...bytes.subarray(i,i+16384));return btoa(s);};
  const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  async function derive(pw,s,iterations){const material=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:s,iterations},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);}
  async function seal(data,k,s){const iv=crypto.getRandomValues(new Uint8Array(12));const ciphertext=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad,tagLength:128},k,enc.encode(JSON.stringify(data)));return JSON.stringify({v:1,kdf:'PBKDF2-SHA256',iterations:rounds,salt:b64(s),iv:b64(iv),ciphertext:b64(new Uint8Array(ciphertext))});}
  async function open(record,pw){const e=JSON.parse(record);if(e.v!==1||e.kdf!=='PBKDF2-SHA256'||e.iterations!==rounds||typeof e.salt!=='string'||typeof e.iv!=='string'||typeof e.ciphertext!=='string')throw Error('format');const s=bytes(e.salt),iv=bytes(e.iv);if(s.length!==16||iv.length!==12)throw Error('format');const k=await derive(pw,s,e.iterations);const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:aad,tagLength:128},k,bytes(e.ciphertext));const data=JSON.parse(dec.decode(plain));if(!data||Array.isArray(data)||typeof data!=='object'||Object.values(data).some(v=>typeof v!=='string'))throw Error('format');return {s,k,data:Object.assign(Object.create(null),data)};}
  function readRaw(){return localStorage.getItem(storageKey);}
  function commit(value){if(readRaw()!==raw)throw Error('Хранилище изменилось в другой вкладке.');localStorage.setItem(storageKey,value);raw=value;}
  function showFailure(e){failure=e instanceof Error?e:Error(String(e));status.textContent='Данные не сохранены. '+failure.message+' Не закрывайте страницу; экспортируйте резервную копию в настройках.';status.hidden=false;}
  function schedule(){pending=true;if(working)return;working=(async()=>{while(pending){pending=false;const snapshot=Object.assign(Object.create(null),items);const next=await seal(snapshot,key,salt);commit(next);}})().catch(e=>{pending=true;showFailure(e);}).finally(()=>{working=null;if(pending&&!failure)schedule();});}
  const storage={getItem:k=>Object.hasOwn(items,k)?items[k]:null,setItem:(k,v)=>{if(!unlocked)throw Error('Хранилище заблокировано');if(failure)throw failure;v=String(v);if(items[k]===v)return;items[k]=v;schedule();},removeItem:k=>{if(failure)throw failure;if(Object.hasOwn(items,k)){delete items[k];schedule();}}};
  async function flush(){while(working)await working;if(failure)throw failure;if(pending){schedule();return flush();}}
  async function lock(){try{await flush();location.reload();}catch(e){showFailure(e);}}
  async function acquire(){if(filePreview||!navigator.locks?.request)return true;return new Promise((resolve,reject)=>{navigator.locks.request(storageKey,{ifAvailable:true},async l=>{if(!l){resolve(false);return;}resolve(true);await new Promise(r=>releaseLock=r);}).catch(reject);});}
  function release(){releaseLock?.();releaseLock=null;}
  function mode(){let record;try{record=readRaw();}catch(e){description.textContent='Локальное хранилище недоступно.';err.textContent=filePreview?'Браузер ограничил локальное хранилище. Откройте PLAN через localhost по инструкции README.':'Хранилище браузера недоступно. Разрешите локальное хранение данных.';password.disabled=true;repeat.disabled=true;submit.disabled=true;return;}const first=record===null;title.textContent=first?'Создать пароль':'Вход в PLAN';description.textContent=first?'Пароль шифрует данные в этом браузере. Используйте длинную уникальную парольную фразу.':'Введите пароль от локального хранилища этого браузера.';gate.querySelector('#fp-vault-repeat').hidden=!first;repeat.required=first;password.autocomplete=first?'new-password':'current-password';submit.textContent=first?'Создать и открыть':'Войти';password.disabled=false;repeat.disabled=false;if(!busy)submit.disabled=false;gate.querySelector('#fp-vault-note').textContent=first?'Не менее 12 символов. Восстановить забытый пароль невозможно.':'Данные хранятся на этом устройстве. Серверного аккаунта нет.';if(filePreview)gate.querySelector('#fp-vault-note').textContent+=' Локальный предпросмотр: данные отдельны от опубликованного сайта. Используйте одну вкладку.';}
  function boot(){
    unlocked=true;
    window.FlanPlanVault=Object.freeze({storage,flush,lock});
    root.removeAttribute('data-vault-locked');
    try { startApp(storage); } catch (e) {
      root.setAttribute('data-vault-locked','');
      err.textContent='Не удалось запустить PLAN. Перезагрузите страницу.';
      throw e;
    }
    gate.hidden=true;
    window.addEventListener('beforeunload',e=>{if(pending||working||failure){e.preventDefault();e.returnValue='';}});
    window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
    window.addEventListener('storage',e=>{if(e.key===storageKey&&e.newValue!==raw){showFailure(Error('Хранилище изменилось в другой вкладке.'));}});
  }
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(busy)return;err.textContent='';let pw=password.value;
    busy=true;submit.disabled=true;form.setAttribute('aria-busy','true');
    try{
      if(!await acquire())throw Error('PLAN уже открыт в другой вкладке. Закройте её и попробуйте снова.');
      raw=readRaw();
      if(raw===null){if(pw.length<12)throw Error('Пароль должен содержать не менее 12 символов.');if(pw!==repeat.value)throw Error('Пароли не совпадают.');salt=crypto.getRandomValues(new Uint8Array(16));key=await derive(pw,salt,rounds);items=Object.create(null);commit(await seal(items,key,salt));}
      else{try{const result=await open(raw,pw);salt=result.s;key=result.k;items=result.data;}catch(e){throw Error('Неверный пароль или повреждено локальное хранилище.');}}
      password.value='';repeat.value='';pw='';boot();await flush();
    }catch(e){if(!unlocked){key=null;salt=null;release();err.textContent=e.message||'Не удалось открыть хранилище.';mode();password.focus();}else showFailure(e);}
    finally{pw='';busy=false;form.removeAttribute('aria-busy');if(!unlocked&&!password.disabled)submit.disabled=false;}
  });
  gate.querySelector('#fp-vault-show').addEventListener('click',e=>{const show=password.type==='password';password.type=repeat.type=show?'text':'password';e.currentTarget.setAttribute('aria-pressed',String(show));e.currentTarget.textContent=show?'Скрыть':'Показать';});
  gate.dataset.vaultReady='true';
  err.textContent='';
  gate.querySelector('#fp-vault-show').disabled=false;
  if(!window.isSecureContext||!globalThis.crypto?.subtle){
    description.textContent='Запуск недоступен в этом браузере.';
    err.textContent='Для шифрования необходим HTTPS (или localhost для проверки).';
    submit.disabled=true;
  }else{mode();if(!password.disabled)password.focus();}
})();
