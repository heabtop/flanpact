/* FlanPact PLAN — sync. Feature functions, no initialization side effects.
 * Dependencies: $, $$, E, M, S, ST, activeEvent, activeModal, btn, change, closeModal, dateText, find, memory, notified, openModal, pendingEventRequest, pendingRemote, persistInline, persistNote, planAudio, pref, render, settingsDialog, settingsRow, settingsSection, syncBusy, syncStatus, syncTimer, toast, view.
 */
export function createSync(__planContext) {
function syncConfig(){return {};}

function pushConfig(){try{return JSON.parse(__planContext.memory.getItem('flan-pact.push-device')||'{}');}catch(_){return {};}}

function savePushConfig(c){__planContext.memory.setItem('flan-pact.push-device',JSON.stringify(c));}

function notificationSettings(){const c=pushConfig(),permission=typeof Notification==='undefined'?'unsupported':Notification.permission;return __planContext.settingsSection('Уведомления',__planContext.settingsRow('Фоновые уведомления',c.enabled?'Подключены на этом устройстве.':'Не подключены на этом устройстве.',c.enabled?__planContext.btn('push-disable','Отключить на этом устройстве','','secondary-button'):__planContext.btn('sync-push','Разрешить уведомления','','secondary-button'))+(permission==='denied'?'<p class="plan-settings-footnote">Отправка запрещена в настройках браузера или телефона.</p>':'')+__planContext.settingsRow('Начало события','Уведомлять о начале запланированного события.',`<input id="push-start" type="checkbox" aria-label="Уведомлять о начале события" ${c.preferences?.start!==false?'checked':''}>`)+__planContext.settingsRow('Завершение события','Уведомлять об окончании события.',`<input id="push-end" type="checkbox" aria-label="Уведомлять о завершении события" ${c.preferences?.end!==false?'checked':''}>`)+(c.enabled?`<div class="plan-settings-save-row">${__planContext.btn('push-preferences','Сохранить выбор','','secondary-button')}</div>`:'')+`<details class="plan-settings-help"><summary>Как подключить уведомления</summary><p>На iPhone: Safari → Поделиться → На экран «Домой». Откройте установленный Flan Fact и разрешите уведомления. Для работы при закрытом приложении нужен подключённый HTTPS-сервер. Доставка зависит от сети и настроек телефона.</p><p>Нажатие на уведомление открывает событие. Android показывает доступные браузеру кнопки действий; все три действия доступны в карточке.</p></details>`);}

async function api(path,options={}){const c=syncConfig();if(!c.url||!c.token)throw Error('Сначала укажите HTTPS-сервер и код доступа');const response=await fetch(c.url+path,{...options,headers:{'Content-Type':'application/json','Authorization':'Bearer '+c.token,...options.headers},signal:AbortSignal.timeout(15000)});if(!response.ok){let message='Сервер недоступен или код доступа неверен ('+response.status+')';try{message=(await response.json()).error||message;}catch(_){}const error=new Error(message);error.status=response.status;throw error;}return response.json();}

function queueSync(){clearTimeout(__planContext.syncTimer);if(syncConfig().connected)__planContext.syncTimer=setTimeout(()=>syncNow(),1500);}

function saveSync(c,revision,localRevision){__planContext.memory.setItem('flan-pact.sync',JSON.stringify({...c,revision,localRevision,connected:true}));}

function syncConflict(remote){__planContext.pendingRemote=remote;__planContext.syncStatus='Есть изменения на обоих устройствах';if(__planContext.activeModal)return;__planContext.openModal('Выберите версию данных',`<p>На устройстве и сервере есть изменения. Перед заменой экспортируйте нужную копию.</p><p>На устройстве: ${__planContext.S().tasks.length} задач. На сервере: ${remote.data.tasks.length} задач.</p><div class="note-options">${__planContext.btn('export','Экспортировать локальную копию','','secondary-button')}${__planContext.btn('sync-use-remote','Использовать серверную версию','','secondary-button')}${__planContext.btn('sync-use-local','Отправить версию этого устройства','','secondary-button')}</div>`);}

async function syncNow(initial=false){
 if(!__planContext.persistInline())return false;
 if(__planContext.syncBusy)return false;if(__planContext.activeModal==='note'&&!__planContext.persistNote())return false;__planContext.syncBusy=true;
 try{const c=syncConfig(),localRevision=__planContext.S().revision,remote=await api('/api/state');
  // Edits made while waiting for the network must not be replaced.
  if(__planContext.S().revision!==localRevision){queueSync();return false;}
  const dirty=c.localRevision!==localRevision;
  if(remote.data&&(initial||remote.revision!==(c.revision||0))){
   if(dirty&&(__planContext.S().tasks.length||__planContext.S().notes.length)){syncConflict(remote);return false;}
   if(__planContext.activeModal&&__planContext.activeModal!=='event-controls'){__planContext.syncStatus='Обновление ожидает закрытия редактора';return false;}
   __planContext.M.receive(remote.data);saveSync(c,remote.revision,__planContext.S().revision);__planContext.pendingRemote=null;__planContext.render();
  }else if(!remote.data||dirty){
   const data=__planContext.M.clone(__planContext.S());data.settings.timeZone||=Intl.DateTimeFormat().resolvedOptions().timeZone;
   for(const t of data.tasks)for(const p of t.plans)p.timeZone||=data.settings.timeZone;
   const result=await api('/api/state',{method:'PUT',body:JSON.stringify({revision:remote.revision,data})});saveSync(c,result.revision,localRevision);if(__planContext.S().revision!==localRevision)queueSync();
  }
  __planContext.syncStatus='Синхронизировано '+new Date().toLocaleTimeString('ru-RU');if(__planContext.$('#sync-status'))__planContext.$('#sync-status').textContent=__planContext.syncStatus;return true;
 }catch(e){__planContext.syncStatus=e.status===409?'Сервер обновился. Повторите синхронизацию.':e.message;if(__planContext.$('#sync-status'))__planContext.$('#sync-status').textContent=__planContext.syncStatus;if(initial)__planContext.toast(__planContext.syncStatus,true);return false;}finally{__planContext.syncBusy=false;}
}

async function resolveSync(direction){if(!__planContext.pendingRemote)return;try{const c=syncConfig();if(direction==='remote'){__planContext.M.restore(__planContext.pendingRemote.data);saveSync(c,__planContext.pendingRemote.revision,__planContext.S().revision);}else{const result=await api('/api/state',{method:'PUT',body:JSON.stringify({revision:__planContext.pendingRemote.revision,data:__planContext.S()})});saveSync(c,result.revision,__planContext.S().revision);}__planContext.pendingRemote=null;__planContext.syncStatus='Синхронизировано';__planContext.closeModal(true);__planContext.render();__planContext.toast('Версия выбрана');}catch(e){__planContext.toast(e.message,true);}}

function selectedPushPreferences(){return {start:__planContext.$('#push-start')?.checked??true,end:__planContext.$('#push-end')?.checked??true};}

async function enablePush(){const preferences=selectedPushPreferences();try{
 const c=syncConfig();if(!c.connected)throw Error('Push станет доступен после подключения HTTPS-сервера.');
 if(new URL(c.url).origin!==location.origin)throw Error('Для push откройте Flan Fact по адресу подключённого сервера.');
 if(!('PushManager'in window)||!('serviceWorker'in navigator))throw Error('На iPhone откройте установленное приложение с экрана «Домой» (iOS 16.4 или новее).');
 // Request permission directly in the user's click, before any network await.
 const permission=await Notification.requestPermission();if(permission!=='granted')throw Error('Разрешите уведомления в настройках браузера или телефона.');
 if(!await syncNow())throw Error('Сначала завершите синхронизацию данных.');
 const info=await api('/api/push-key');if(!info.publicKey)throw Error(info.error||'На сервере не настроена отправка уведомлений');
 const reg=await navigator.serviceWorker.ready,key=Uint8Array.from(atob(info.publicKey.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const subscription=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
 const name=/iPhone|iPad/.test(navigator.userAgent)?'iPhone / iPad':/Android/.test(navigator.userAgent)?'Android':'Компьютер';
 const result=await api('/api/subscribe',{method:'POST',body:JSON.stringify({subscription:subscription.toJSON(),preferences,name})});savePushConfig({id:result.id,enabled:true,preferences});__planContext.toast('Push подключён на этом устройстве');__planContext.settingsDialog();
 }catch(e){__planContext.toast(e.message,true);}}

async function savePushPreferences(){try{const c=pushConfig(),preferences=selectedPushPreferences();await api('/api/device',{method:'POST',body:JSON.stringify({id:c.id,preferences})});savePushConfig({...c,preferences});__planContext.toast('Настройки уведомлений сохранены');}catch(e){__planContext.toast(e.message,true);}}

async function disablePush(){const c=pushConfig();if(!c.enabled)return true;try{await api('/api/device',{method:'POST',body:JSON.stringify({id:c.id,enabled:false})});const reg=await navigator.serviceWorker.getRegistration();const sub=await reg?.pushManager.getSubscription();await sub?.unsubscribe();savePushConfig({...c,enabled:false});__planContext.toast('Push отключён на этом устройстве');return true;}catch(e){__planContext.toast('Не удалось отключить push: '+e.message,true);return false;}}

async function openEventControls(taskId,planId){
 if(__planContext.$('#task-form')?.dataset.dirty==='true'){__planContext.toast('Сначала сохраните изменения открытой задачи.',true);return;}
 if(__planContext.activeModal==='note'&&!__planContext.persistNote())return;
 if(__planContext.activeModal==='task')__planContext.closeModal(true);
 if(syncConfig().connected)await syncNow();
 const task=__planContext.find(taskId),plan=task?.plans.find(p=>p.id===planId)||task?.plans[0];
 if(!task||!plan||__planContext.M.bucket(task)!=='active'){__planContext.toast('Событие удалено или недоступно. Подключитесь к серверу для обновления.',true);return;}
 __planContext.view.page='calendar';__planContext.view.date=plan.date;__planContext.render();__planContext.activeEvent={taskId,planId:plan.id,expected:FlanEvents.signature(plan)};__planContext.pendingEventRequest=null;
 const ended=plan.outcome||task.done||task.status==='missed';
 __planContext.openModal(task.title,`<p>${__planContext.E(__planContext.dateText(plan.date))} · ${plan.start}–${plan.end}</p>${ended?`<p>${__planContext.ST[plan.outcome||task.status]}</p>`:'<p class="form-help">Отметка выполнения не добавляет фактическое время автоматически.</p>'}<div class="event-action-buttons">${['done','extend','missed'].map((v,i)=>__planContext.btn('event-'+v,['✓ Выполнено','Продлить на 15 минут','Не выполнено'][i],taskId,i===0?'primary-button':'secondary-button',ended?'disabled':'')).join('')}</div>`,__planContext.btn('task','Открыть карточку',taskId),'event-controls');
}

async function performEventAction(action){if(!__planContext.activeEvent)return;const event={...__planContext.activeEvent,action,source:'app'};__planContext.$$('.event-action-buttons button').forEach(b=>b.disabled=true);
 try{if(syncConfig().connected){if(!await syncNow())throw Error('Дождитесь синхронизации и повторите действие.');__planContext.pendingEventRequest||={action,id:crypto.randomUUID()};if(__planContext.pendingEventRequest.action!==action)throw Error('Сначала повторите предыдущее действие, чтобы проверить его результат.');await api('/api/event-action',{method:'POST',body:JSON.stringify({command:event,requestId:__planContext.pendingEventRequest.id})});await syncNow();if(__planContext.activeModal==='event-controls')__planContext.closeModal(true);__planContext.render();}
 else{if(!__planContext.change('Событие обновлено',s=>FlanEvents.apply(s,event)))return;}
 __planContext.pendingEventRequest=null;__planContext.toast(action==='extend'?'Продлено на 15 минут':action==='done'?'Выполнено':'Отмечено как невыполненное');
 }catch(e){__planContext.toast(e.message,true);__planContext.$$('.event-action-buttons button').forEach(b=>b.disabled=false);}}

async function retryPushActions(){const reg=await navigator.serviceWorker?.getRegistration();reg?.active?.postMessage({type:'RETRY_ACTIONS'});}

function localReminderSound(){if(!__planContext.pref('sound')||__planContext.planAudio?.state!=='running')return;try{const o=__planContext.planAudio.createOscillator(),g=__planContext.planAudio.createGain(),t=__planContext.planAudio.currentTime;o.type='sine';o.frequency.value=660;g.gain.setValueAtTime(.055,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g);g.connect(__planContext.planAudio.destination);o.start();o.stop(t+.2);}catch{}}

function checkReminders(){if(!__planContext.S().settings.notifications||pushConfig().enabled)return;const now=Date.now();if(__planContext.pref('quietEnabled')){const d=new Date(now),m=d.getHours()*60+d.getMinutes(),a=__planContext.M.mins(__planContext.pref('quietFrom')),b=__planContext.M.mins(__planContext.pref('quietTo'));if(a===b|| (a<b?m>=a&&m<b:m>=a||m<b))return;}for(const t of __planContext.S().tasks){if(t.done||__planContext.M.bucket(t)!=='active'||t.reminder==null)continue;for(const p of t.plans){const due=new Date(`${p.date}T${p.start}`).getTime()-t.reminder*60000,key=`${t.id}/${p.date}/${p.start}/${t.reminder}`;if(now>=due&&now-due<10*60000&&!__planContext.notified.has(key)){__planContext.notified.add(key);try{__planContext.memory.setItem('flan-pact.notified',JSON.stringify([...__planContext.notified].slice(-500)));}catch(_){}__planContext.toast(`${t.title} · ${p.start}`);localReminderSound();if('Notification'in window&&Notification.permission==='granted'){navigator.serviceWorker?.ready.then(reg=>reg.showNotification(t.title,{body:`Запланировано на ${p.start}`,tag:key,icon:'./icons/plan-white-192.png',data:{taskId:t.id}})).catch(()=>{});}}}}}

return { syncConfig, pushConfig, savePushConfig, notificationSettings, api, queueSync, saveSync, syncConflict, syncNow, resolveSync, selectedPushPreferences, enablePush, savePushPreferences, disablePush, openEventControls, performEventAction, retryPushActions, localReminderSound, checkReminders };
}
