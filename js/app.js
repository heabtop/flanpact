import { products, productMenuAssets, productMenuWidths, planIconSet, listColors, listIconLabels } from './assets.js';
import { installTouchHold, TOUCH_PICKUP_MS, HOLD_SLOP } from '../modules/touch-hold.js';
import { installMobileOverlayGuard } from '../modules/mobile-overlay.js';
import { createCalendar } from '../modules/calendar.js';
import { createTasks, taskDropZone } from '../modules/tasks.js';
import { QUICK_NOTE_LIMIT, taskQuickNotes, changeQuickNote, removeQuickNote, copyTaskQuickNote, quickNoteJournal, dayReportChanges, generateTaskDayReports } from '../modules/quick-notes.js';
import { maskTimeInput, normalizeTimeField, prepareTimeForm } from '../modules/time-input.js';
import { createNotes } from '../modules/notes.js';
import { createJournal } from '../modules/journal.js';
import { createSync } from '../modules/sync.js';
import { createSettings } from '../modules/settings.js';
import { createSearch } from '../modules/search.js';
import { createNavigation } from '../modules/navigation.js';
import { initEventActions } from '../modules/event-actions.js';
import { initStorage } from '../modules/storage.js';
import { initBackup } from '../modules/backup.js';
import { initTicker } from './ticker.js';
import { initToolbar } from './toolbar.js';
// Called only by the local vault after successful authentication.
export function startApp(memory) {
  initEventActions();
  initStorage(memory);
  initBackup();
/* Flan Fact 0.4 — numbered UX release; see CHANGES.md. */
(() => {
'use strict';
// Shared live application state; never put the vault/key into feature modules.
const context = {
  get $() { return $; },
  get $$() { return $$; },
  get CATS() { return CATS; },
  get E() { return E; },
  get M() { return M; },
  get PLAN_PREFS() { return PLAN_PREFS; },
  get S() { return S; },
  get SETTINGS_SECTIONS() { return SETTINGS_SECTIONS; },
  get ST() { return ST; },
  get SYSTEM_LISTS() { return SYSTEM_LISTS; },
  get activeEvent() { return activeEvent; }, set activeEvent(value) { activeEvent=value; },
  get ensureDayReports() { return ensureDayReports; },
  get activeModal() { return activeModal; }, set activeModal(value) { activeModal=value; },
  get btn() { return btn; },
  get categoryDraft() { return categoryDraft; }, set categoryDraft(value) { categoryDraft=value; },
  get categoryOptions() { return categoryOptions; },
  get categoryParent() { return categoryParent; }, set categoryParent(value) { categoryParent=value; },
  get categoryPlusIcon() { return categoryPlusIcon; },
  get categoryTrashIcon() { return categoryTrashIcon; },
  get change() { return change; },
  get closeContext() { return closeContext; },
  get closeModal() { return closeModal; },
  get creation() { return creation; }, set creation(value) { creation=value; },
  get dateText() { return dateText; },
  get dateTitle() { return dateTitle; },
  get dayTasks() { return dayTasks; },
  get drag() { return drag; }, set drag(value) { drag=value; },
  get duration() { return duration; },
  get find() { return find; },
  get glassObserver() { return glassObserver; }, set glassObserver(value) { glassObserver=value; },
  get glassResizeFrame() { return glassResizeFrame; }, set glassResizeFrame(value) { glassResizeFrame=value; },
  get gridStep() { return gridStep; },
  get inlineDraft() { return inlineDraft; }, set inlineDraft(value) { inlineDraft=value; },
  get inlineTimer() { return inlineTimer; }, set inlineTimer(value) { inlineTimer=value; },
  get input() { return input; },
  get linkDialog() { return linkDialog; },
  get linkPanel() { return linkPanel; },
  get linkify() { return linkify; },
  get measureTicker() { return measureTicker; },
  get memory() { return memory; },
  get note() { return note; },
  get noteDraft() { return noteDraft; }, set noteDraft(value) { noteDraft=value; },
  get notificationSettings() { return notificationSettings; },
  get notified() { return notified; }, set notified(value) { notified=value; },
  get openContext() { return openContext; },
  get openModal() { return openModal; },
  get pendingEventRequest() { return pendingEventRequest; }, set pendingEventRequest(value) { pendingEventRequest=value; },
  get pendingRemote() { return pendingRemote; }, set pendingRemote(value) { pendingRemote=value; },
  get persistInline() { return persistInline; },
  get persistNote() { return persistNote; },
  get planAudio() { return planAudio; }, set planAudio(value) { planAudio=value; },
  get planIconSet() { return planIconSet; },
  get pref() { return pref; },
  get products() { return products; },
  get queueSync() { return queueSync; },
  get realDay() { return realDay; }, set realDay(value) { realDay=value; },
  get refreshCalendarClip() { return refreshCalendarClip; },
  get refreshDuration() { return refreshDuration; },
  get render() { return render; },
  get resolvedTheme() { return resolvedTheme; },
  get searchFilters() { return searchFilters; }, set searchFilters(value) { searchFilters=value; },
  get searchFiltersOpen() { return searchFiltersOpen; }, set searchFiltersOpen(value) { searchFiltersOpen=value; },
  get searchIndex() { return searchIndex; }, set searchIndex(value) { searchIndex=value; },
  get searchRecent() { return searchRecent; }, set searchRecent(value) { searchRecent=value; },
  get select() { return select; },
  get settingsDialog() { return settingsDialog; },
  get settingsRow() { return settingsRow; },
  get settingsSection() { return settingsSection; },
  get snapStep() { return snapStep; },
  get syncBusy() { return syncBusy; }, set syncBusy(value) { syncBusy=value; },
  get syncStatus() { return syncStatus; }, set syncStatus(value) { syncStatus=value; },
  get syncTimer() { return syncTimer; }, set syncTimer(value) { syncTimer=value; },
  get syncViewport() { return syncViewport; },
  get systemDraft() { return systemDraft; }, set systemDraft(value) { systemDraft=value; },
  get systemDraftType() { return systemDraftType; }, set systemDraftType(value) { systemDraftType=value; },
  get systemIcon() { return systemIcon; },
  get systemRows() { return systemRows; },
  get systemThemeQuery() { return systemThemeQuery; },
  get timelineScale() { return timelineScale; },
  get toast() { return toast; },
  get ui() { return ui; }, set ui(value) { ui=value; },
  get view() { return view; }, set view(value) { view=value; },
  get visibleFolderSystems() { return visibleFolderSystems; },
  get visibleTaskOptions() { return visibleTaskOptions; },
  get weekOffset() { return weekOffset; }
};
const { dayTasks, weekCalendar, rollUnscheduled, calendar, track, multiCalendar, unplannedMissed, card, previewCard, updatePreviews, previewOptions, missedOptions, missedReschedule, confirmPreview, updateClock, refreshCalendarClip, nowScroll, creationMinute, cancelCreation, paintCreation, activateCreation, applyCalendarSplit, currentTickerTask, tickerClock, measureTicker, updateCurrentTicker, sessionEditor, saveSession, reschedule } = createCalendar(context);
const { startTaskList, normalizedSystemLists, visibleSystems, visibleTaskOptions, ensureTaskFilter, taskMatches, descendants, taskRows, listGlyph, listCatalog, taskLists, taskEditor, saveTask, quickAdd, quickTaskAllowed, completeDialog, deleteOccurrence, taskOptions, activeList, restoreTask, listOptions, moveTree, moveTaskByRow, showSwipe } = createTasks(context);
const { chosenFolder, folderSystemLabels, normalizedFolderSystems, visibleFolderSystems, folderSystemDialog, folderMarkup, richNoteHTML, richNoteBody, richNoteText, richNoteOffset, richNoteCaret, syncRichNote, richNoteLinkDialog, notePreviewText, richNoteInsertPlain, noteMarkdownMenu, noteMarkdownContext, parseNoteMarkdown, pickNoteMarkdown, mdDownload, mdSafeName, mdZip, exportNoteMarkdown, inlineEditor, persistInline, notes, noteGroup, notesColumns, renderSidebar, noteEditor, persistNote, noteOptions, folderOptions } = createNotes(context);
const { bounds, stats, reportDateControls, analytics, timeChart, reviewDialog, saveReview } = createJournal(context);
const { syncConfig, pushConfig, savePushConfig, notificationSettings, api, queueSync, saveSync, syncConflict, syncNow, resolveSync, selectedPushPreferences, enablePush, savePushPreferences, disablePush, openEventControls, performEventAction, retryPushActions, localReminderSound, checkReminders } = createSync(context);
const { applyPlanPreferences, categoryOptions, categoryRows, categoryManager, readCategoryDraft, refreshCategoryRows, editCategory, moveCategory, closeCategories, saveCategories, resolvedTheme, themeSegment, applyTheme, settingsRow, settingsSection, settingsSwitch, settingIcon, settingSelect, settingToggle, settingButton, settingsContent, backupInfo, makeLocalBackup, savePlanPref, saveCalendarSetting, settingsDialog } = createSettings(context);
const { searchDialog, renderSearch, moveSearchSelection } = createSearch(context);
const { updateNavigation, layoutPanels, layoutLists, enhanceNav, positionGlass, observeGlassGeometry, trackGlassDuringResize } = createNavigation(context);

const M=window.FlanModel,$=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const E=(x='')=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S=()=>M.state, find=(id)=>S().tasks.find(t=>t.id===id), note=id=>S().notes.find(n=>n.id===id);
const dateText=d=>new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'short'}).format(new Date(d+'T12:00:00'));
const duration=n=>`${Math.floor(n/60)?Math.floor(n/60)+' ч ':''}${n%60||!n?Math.round(n%60)+' мин':''}`.trim();
const dateTitle=d=>new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',weekday:'short'}).format(new Date(d+'T12:00:00'));
const CATS={work:'Работа',learning:'Обучение',personal:'Личное',sport:'Спорт',rest:'Отдых'};
const PLAN_PREFS={density:'standard',animations:true,startMode:'last',startScroll:'last',gridStep:'30',hourSize:'standard',weekStart:'mon',nowLine:true,preliminary:true,quickNoteVisibility:'hover',dayReports:true,taskDefault:'last',completedDefault:false,taskSort:'manual',parentComplete:'ask',noteDefault:'last',diaryDefault:'last',noteSort:'created',noteGrouping:true,notePreview:'2',noteFont:'standard',railStart:'last',restoreContext:true,combineHint:true,rememberSplit:true,reminderDefault:'',quietEnabled:false,quietFrom:'22:00',quietTo:'08:00',sound:false,backupInterval:'off'};
const pref=k=>k==='density'||k==='animations'?PLAN_PREFS[k]:(S().settings.planPrefs?.[k]??PLAN_PREFS[k]);
const timelineScale=()=> (innerWidth<=760?.85:1)*({compact:.8,standard:1,large:1.25}[pref('hourSize')]||1);
const gridStep=()=>Number(pref('gridStep'))||30;
const snapStep=()=>Math.min(15,gridStep());
const weekOffset=d=>(new Date(d+'T12:00:00').getDay()+(pref('weekStart')==='sun'?0:6))%7;
/* chosenFolder: modules/notes.js */
/* startTaskList: modules/tasks.js */
/* applyPlanPreferences: modules/settings.js */

const ST={pending:'Не завершено',done:'Выполнено',partial:'Частично',missed:'Не выполнено'};
let view={page:'calendar',date:M.day(),tasks:'today',folder:'all',sidebar:false,mode:'compare',week:false,selection:new Set(),selecting:false,search:'',searchType:'all',period:'day',showCompleted:false,analyticsExpanded:false,noteId:null,reportDate:M.day()};
// Keep navigation in this tab across reloads, including file:// usage.
const pageMemoryKey='flan-pact.page:'+location.pathname+':'+(new URLSearchParams(location.search).get('demo')||'app');
try{const savedPage=memory.getItem(pageMemoryKey);if(['calendar','tasks','notes','diary','analytics','settings'].includes(savedPage))view.page=savedPage;}catch(_){}
const uiKey='plan02.ui';let ui={expanded:false,combined:false,split:65,calendarMode:'day',taskList:'today',notes:{},scrolls:{}};try{Object.assign(ui,JSON.parse(memory.getItem(uiKey)||'{}'));}catch{};view.week=ui.calendarMode==='week';view.tasks=ui.taskList||'today';if(ui.date)view.date=ui.date;if(['notes','diary'].includes(view.page)){view.folder=ui.notes[view.page]?.folder||'all';view.noteId=ui.notes[view.page]?.noteId||null;}const saveUI=()=>{try{memory.setItem(uiKey,JSON.stringify(ui))}catch{}};
const SYSTEM_LISTS=[['today','Сегодня'],['upcoming','Предстоящие'],['undated','Без даты'],['active','Все задачи'],['archive','Архив'],['trash','Недавно удалённые']];
/* normalizedSystemLists: modules/tasks.js */
ui.systemLists=normalizedSystemLists();
/* visibleSystems: modules/tasks.js */
/* visibleTaskOptions: modules/tasks.js */
/* ensureTaskFilter: modules/tasks.js */
let systemDraft=null,systemDrag=null,systemDraftType='tasks';
/* folderSystemLabels: modules/notes.js */
/* normalizedFolderSystems: modules/notes.js */
/* visibleFolderSystems: modules/notes.js */
function systemDraftLabels(){return systemDraftType==='tasks'?SYSTEM_LISTS:folderSystemLabels(systemDraftType);}
/* folderSystemDialog: modules/notes.js */
function saveSystemSettings(){if(!systemDraft)return;const next=systemDraft.map(x=>({...x}));if(systemDraftType==='tasks'){ui.systemLists=next;ensureTaskFilter();}else{ui.folderSystems={...ui.folderSystems,[systemDraftType]:next};if(['notes','diary'].includes(view.page)&&next.some(x=>x.id===view.folder&&!x.visible)){const visible=visibleFolderSystems(systemDraftType),folders=S().folders.filter(f=>f.type===systemDraftType);view.folder=visible.find(x=>x[0]==='all')?.[0]||folders.find(f=>f.pinned)?.id||folders[0]?.id||visible[0]?.[0]||'all';view.noteId=null;inlineDraft=null;view.selection.clear();view.selecting=false;}}systemDraft=null;systemDraftType='tasks';saveUI();closeModal(true);render();}
const systemIcon=(key)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${({eye:'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',off:'M3 3l18 18M10 6a12 12 0 0 1 12 6 15 15 0 0 1-3 3M6 6a15 15 0 0 0-4 6s3.5 6 10 6a13 13 0 0 0 5-1',up:'m6 15 6-6 6 6',down:'m6 9 6 6 6-6',grip:'M9 5h.01M15 5h.01M9 12h.01M15 12h.01M9 19h.01M15 19h.01',lock:'M6 11h12v10H6zM9 11V7a3 3 0 0 1 6 0v4'})[key]}"/></svg>`;
function systemRows(){return systemDraft.map((x,i)=>`<div class="system-list-row" data-system-id="${x.id}" ${i?'draggable="true"':''}><span class="system-grip" title="${i?'Перетащить':'Фиксированное положение'}">${systemIcon(i?'grip':'lock')}</span><span class="system-name ${x.visible?'':'is-hidden'}">${systemDraftLabels().find(y=>y[0]===x.id)[1]}</span>${i?`${btn('system-up',systemIcon('up'),x.id,'system-control',`aria-label="Выше" ${i===1?'disabled':''}`)}${btn('system-down',systemIcon('down'),x.id,'system-control',`aria-label="Ниже" ${i===systemDraft.length-1?'disabled':''}`)}`:'<span class="system-fixed">Всегда сверху</span>'}${btn('system-eye',systemIcon(x.visible?'eye':'off'),x.id,'system-control',`aria-label="${x.visible?'Скрыть':'Показать'} ${systemDraftLabels().find(y=>y[0]===x.id)[1]}" aria-pressed="${x.visible}"`)}</div>`).join('');}
function systemDialog(){systemDraftType='tasks';systemDraft=ui.systemLists.map(x=>({...x}));openModal('Отображаемые списки','<p class="system-help">Выберите отображаемые списки и перетащите их, чтобы изменить порядок. «Сегодня» всегда находится сверху, если включён.</p><div class="system-list-rows">'+systemRows()+'</div>',btn('close','Отмена')+btn('save-system-lists','Сохранить','','primary-button'),'system-lists');}
function updateSystemRows(){const el=$('.system-list-rows');if(el)el.innerHTML=systemRows();}
function moveSystem(id,delta){const i=systemDraft.findIndex(x=>x.id===id),k=i+delta;if(i>0&&k>0&&k<systemDraft.length){[systemDraft[i],systemDraft[k]]=[systemDraft[k],systemDraft[i]];updateSystemRows();}}

/* assets: js/assets.js */
/* assets: js/assets.js */
/* assets: js/assets.js */
let quickDraft=null;
let activeModal=null,lastFocus=null,drag=null,swipe=null,suppressUntil=0,saveTimer=null,pickerMonth=view.date.slice(0,7),noteDraft=null;
const icon=(name)=>({left:'‹',right:'›',more:'···',add:'+',close:'×',search:'⌕',menu:'☰'})[name]||name;
const btn=(action,label,id='',cls='quiet-button',extra='')=>`<button type="button" class="${cls}" data-action="${action}" ${id?`data-id="${E(id)}"`:''} ${extra}>${label}</button>`;
const input=(label,name,value='',type='text',extra='')=>`<label class="form-field"><span class="form-label">${label}</span><input class="field" name="${name}" type="${['date','time'].includes(type)?'text':type}" ${type==='date'?'data-date-field readonly placeholder="дд.мм.гггг"':type==='time'?'data-time-field inputmode="numeric" maxlength="5" pattern="(?:[01][0-9]|2[0-3]):[0-5][0-9]" placeholder="чч:мм"':''} value="${E(value)}" ${extra}/></label>`;
const select=(label,name,options,value)=>`<label class="form-field"><span class="form-label">${label}</span><select class="field" name="${name}">${options.map(([v,l])=>`<option value="${E(v)}" ${v===value?'selected':''}>${E(l)}</option>`).join('')}</select></label>`;
function linkify(value){const text=String(value||''),re=/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>]+)/g;let out='',at=0;for(const m of text.matchAll(re)){out+=E(text.slice(at,m.index));const url=m[2]||m[3];out+=`<a class="plan-link" href="${E(url)}" target="_blank" rel="noopener noreferrer">${E(m[1]||url)}</a>`;at=m.index+m[0].length;}return out+E(text.slice(at));}
function linkPanel(value){const el=document.createElement('div');el.innerHTML=linkify(value);return [...el.querySelectorAll('a')].map(a=>a.outerHTML).join(' · ');}
function refreshLinks(field){if(field.matches('textarea[data-note-source]')){const editor=field.parentElement.querySelector('[data-rich-note]');if(editor)editor.innerHTML=richNoteHTML(field.value);return;}const wrap=field.closest('label,.notes-content')?.querySelector('.note-links');if(wrap)wrap.innerHTML=linkPanel(field.value)+(field.closest('#task-form')?'':btn('insert-link','+ Ссылка','','quiet-button'));}
let linkMenuState=null;function openLinkMenu(a){const row=a.closest('.task-row'),form=a.closest('form'),record=row?find(row.dataset.id):null;const field=a.closest('.title-links')?$('#dialog-title'):form?(form.elements.body||form.elements.comment):null;linkMenuState={url:a.getAttribute('href'),label:a.textContent,field,taskId:record?.id};menuAnchor=a;menuAnchorRect=a.getBoundingClientRect();openContext(`<div class="note-options">${btn('link-open','Открыть ссылку','','secondary-button')}${btn('link-copy','Копировать адрес','','secondary-button')}${btn('link-edit','Изменить ссылку…','','secondary-button')}${btn('link-remove','Удалить ссылку','','secondary-button')}</div>`);}
function linkRange(text,x){const md=`[${x.label}](${x.url})`,i=text.indexOf(md);if(i>=0)return[i,i+md.length];const j=text.indexOf(x.url);return j<0?null:[j,j+x.url.length];}
let pendingCopiedNoteId=null;let nestedTaskParent=null;let dirtyParent=null;function restoreDirty(){pendingCopiedNoteId=null;const p=dirtyParent;dirtyParent=null;$('#modal-root').replaceChildren(p);activeModal='task';$('#dialog-title')?.focus();return false;}
let linkParent=null,linkField=null,linkSelection=null;
function linkDialog(field,existing=null){if(!field||!('selectionStart'in field))return;linkField=field;linkSelection=[field.selectionStart||0,field.selectionEnd||0];const selected=field.value.slice(...linkSelection);linkParent={kind:activeModal,fragment:document.createDocumentFragment()};while($('#modal-root').firstChild)linkParent.fragment.append($('#modal-root').firstChild);activeModal=null;openModal('Вставить ссылку',`<form id="link-form">${input('Текст','label',existing?.label||selected)}${input('URL','url',existing?.url||'','url','required placeholder="https://"')}</form>`,btn('close','Отмена')+btn('save-link','Сохранить','','primary-button'),'link');}
function closeLink(){const p=linkParent;linkParent=null;$('#modal-root').replaceChildren(p.fragment);activeModal=p.kind;if(!activeModal)document.body.classList.remove('dialog-open');linkField?.focus();return true;}
// Keep mobile feedback out of the content and dialog action areas.
const toastRegion=$('#toast-region');
if(typeof ResizeObserver==='function'&&toastRegion){
 const toastLayoutObserver=new ResizeObserver(()=>{
  const height=Math.ceil(toastRegion.getBoundingClientRect().height);
  document.documentElement.style.setProperty('--mobile-toast-height',height+'px');
 });
 toastLayoutObserver.observe(toastRegion);
}
function toast(text,error=false,undo=false,link=null){if(!error)$$('#toast-region .toast:not(.error)').forEach(x=>x.remove());const el=document.createElement('div');el.className='toast'+(error?' error':'')+(link?' toast-with-link':'');const undoButton=undo&&M.canUndo?btn('undo','Отменить'):'';el.innerHTML=`<span>${E(text)}</span>${link?`<div class="toast-actions">${btn(link.action,E(link.label),link.id,'quiet-button toast-note-link')}${undoButton}</div>`:undoButton}`;$('#toast-region').append(el);setTimeout(()=>el.remove(),link?12000:error||undo?9000:3000);}
function change(label,fn,{close=true,history=true,notify=true}={}){if(!persistInline())return false;try{M.change(label,fn,{history});if(close)closeModal(true);render();if(history&&notify)toast(label,false,true);queueSync();return true;}catch(e){toast(e.message,true);return false;}}
function initTimeIntervals(){for(const f of $$('#modal-root form')){const a=f.elements.start,b=f.elements.end;if(a&&b){f.dataset.interval=String(f.id==='task-form'&&!f.dataset.id?60:(a.value&&b.value?Math.max(1,M.mins(b.value)-M.mins(a.value)):60));}}}
// Enter from the desktop note title enters the existing rich text editor.
document.addEventListener('keydown',e=>{
 if(mobilePlan()||e.key!=='Enter'||e.isComposing||e.keyCode===229||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 if(!e.target.matches('#inline-note [name=title],#note-form [name=title]'))return;
 const editor=e.target.form?.querySelector('[data-rich-note][contenteditable="true"]');
 if(!editor)return;e.preventDefault();e.stopImmediatePropagation();editor.focus({preventScroll:true});
 const sel=getSelection(),range=document.createRange();range.selectNodeContents(editor);range.collapse(false);sel.removeAllRanges();sel.addRange(range);
},true);
// Normalize before settings and duration change handlers consume the value.
document.addEventListener('change',e=>{if(e.target.matches('[data-time-field]'))normalizeTimeField(e.target);},true);
document.addEventListener('focusout',e=>{if(e.target.matches('[data-time-field]')){normalizeTimeField(e.target);refreshDuration();}});
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.matches('[data-time-field]')){
  if(!normalizeTimeField(e.target)){e.preventDefault();e.target.reportValidity();return;}
  e.target.dispatchEvent(new Event('change',{bubbles:true}));
 }
},true);
document.addEventListener('change',e=>{
 if(e.target.matches('select')&&e.target.dataset.pointerSelect==='1'){e.target.blur();delete e.target.dataset.pointerSelect;}
const f=e.target.form;if(!f||!f.elements.start||!f.elements.end)return;const a=f.elements.start,b=f.elements.end;if(e.target===a&&a.value&&a.validity.valid){const end=M.mins(a.value)+Number(f.dataset.interval||60);if(end>1439){b.value='';b.setCustomValidity('Интервал выходит за границу суток. Укажите окончание до 23:59 или выберите более раннее начало.');toast('Интервал выходит за границу суток. Укажите окончание вручную или перенесите начало.',true);}else{b.setCustomValidity('');b.value=M.clock(end);}}else if(e.target===b){if(!b.validity.valid)return;if(a.value&&b.value&&a.validity.valid)f.dataset.interval=String(Math.max(1,M.mins(b.value)-M.mins(a.value)));}});
function openModal(title,body,footer='',kind='generic'){
 if(activeModal==='note'&&!persistNote())return false;
 if(activeModal==='task'&&kind!=='task'&&kind!=='categories'&&kind!=='link'&&kind!=='dirty'){nestedTaskParent=document.createDocumentFragment();while($('#modal-root').firstChild)nestedTaskParent.append($('#modal-root').firstChild);}
 if(!activeModal)lastFocus=document.activeElement;
 activeModal=kind;
 $('#modal-root').innerHTML=`<div class="modal-backdrop"><section class="modal ux-dialog${kind==='dirty'?' dirty-dialog':''}" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><div class="modal-head"><h2 id="dialog-title">${E(title)}</h2>${btn('close','×','','modal-close','aria-label="Закрыть"')}</div>${body}${footer?`<div class="modal-actions">${footer}</div>`:''}</section></div>`;
 syncViewport();initTimeIntervals();decorateFields();refreshDuration();document.body.classList.add('dialog-open');const focus=kind==='task'?$('.ux-dialog'):$('input:not([type=hidden]):not([type=date]):not([type=time]),textarea', $('#modal-root'))||$('.ux-dialog');focus?.focus({preventScroll:true});return true;
}
function closeModal(force=false){if(linkParent)return closeLink();if(dateFieldParent)return closeFieldDate();if(dirtyParent){if(!force)return restoreDirty();dirtyParent=null;}if(!force&&activeModal==='task'&&$('#task-form')?.dataset.dirty==='true'){dirtyParent=document.createDocumentFragment();while($('#modal-root').firstChild)dirtyParent.append($('#modal-root').firstChild);activeModal=null;openModal('Есть несохранённые изменения','<p>Сохранить изменения перед закрытием?</p>',btn('dirty-back','Продолжить редактирование')+btn('dirty-discard','Не сохранять','','danger-button')+btn('dirty-save','Сохранить','','primary-button'),'dirty');return false;}if(activeModal==='categories')return closeCategories();if(nestedTaskParent){const p=nestedTaskParent;nestedTaskParent=null;if(!force){$('#modal-root').replaceChildren(p);activeModal='task';return true;}}if(activeModal==='note'&&!force&&!persistNote())return false;clearTimeout(saveTimer);activeModal=null;document.body.classList.remove('dialog-open');noteDraft=null;$('#modal-root').innerHTML='';lastFocus?.focus?.({preventScroll:true});return true;}
function header(){return `<div class="utility-bar"><div class="current-task-ticker" data-current-ticker><div class="ticker-window"><div class="ticker-track"><span data-ticker-title></span><span data-ticker-copy aria-hidden="true"></span></div></div><span class="ticker-time" data-ticker-time></span></div><div class="utility-right">${btn('undo','<svg viewBox="0 0.5 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-2"/></svg>','','utility-icon',`aria-label="Отменить последнее действие" title="Отменить" ${M.canUndo?'':'disabled'}`)}${btn('reload','<svg viewBox="0 -0.405 24 24" aria-hidden="true"><path d="M20 4v6h-6"/><path d="M20 10a8 8 0 1 0-.6 5"/></svg>','','utility-icon','aria-label="Обновить страницу" title="Обновить страницу"')}${btn('search','<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.7" cy="10.7" r="6.7"/><path d="m16 16 5 5"/></svg>','','utility-icon','aria-label="Поиск по всем записям" title="Поиск"')}</div></div>`;}
// The strip follows real time, independently of the day being browsed.
/* tickerClock: modules/calendar.js */
/* currentTickerTask: modules/calendar.js */
/* measureTicker: modules/calendar.js */
/* updateCurrentTicker: modules/calendar.js */
const systemThemeQuery=window.matchMedia('(prefers-color-scheme: dark)');
/* resolvedTheme: modules/settings.js */
/* themeSegment: modules/settings.js */
systemThemeQuery.addEventListener('change',()=>{if(S().settings.theme==='system'){applyTheme();enhanceNav();}});
/* applyTheme: modules/settings.js */
/* updateNavigation: modules/navigation.js */
function noteScrollKey(sel){
 const base=view.page+sel;
 if(sel==='.notes-list')return base+':'+view.folder;
 if(sel==='.notes-content')return base+':'+(view.noteId||'');
 return base;
}
function revealSettingsTab(){
 if(!mobilePlan())return;
 const catalog=$('.plan-settings-catalog'),active=catalog?.querySelector('.selected');
 if(active&&catalog)catalog.scrollLeft+=active.getBoundingClientRect().left-catalog.getBoundingClientRect().left-(catalog.clientWidth-active.offsetWidth)/2;
}
let settingsSwipe=null;
document.addEventListener('touchstart',e=>{
 settingsSwipe=null;
 if(!mobilePlan()||view.page!=='settings'||activeModal||mobileOverlayTop()||e.touches.length!==1||!e.target.closest('#settings-form')||e.target.closest('input,textarea,select,button,a,label,[contenteditable]')||window.visualViewport?.scale>1)return;
 const t=e.touches[0];settingsSwipe={x:t.clientX,y:t.clientY,id:t.identifier};
},{passive:true});
document.addEventListener('touchmove',e=>{if(settingsSwipe&&e.touches.length!==1)settingsSwipe=null;},{passive:true});
document.addEventListener('touchcancel',()=>{settingsSwipe=null;},{passive:true});
document.addEventListener('touchend',e=>{
 const g=settingsSwipe;settingsSwipe=null;if(!g||view.page!=='settings'||activeModal||mobileOverlayTop()||e.touches.length)return;
 const t=[...e.changedTouches].find(x=>x.identifier===g.id);if(!t)return;
 const dx=t.clientX-g.x,dy=t.clientY-g.y;
 if(Math.abs(dx)<55||Math.abs(dx)<Math.abs(dy)*1.5)return;
 const i=Math.max(0,SETTINGS_SECTIONS.findIndex(x=>x[0]===(ui.settingsSection||'appearance'))),next=SETTINGS_SECTIONS[i+(dx<0?1:-1)];
 if(next){if(e.cancelable)e.preventDefault();suppressUntil=Date.now()+450;ui.settingsSection=next[0];render();revealSettingsTab();}
},{passive:false});
function rememberNoteScreen(catalog=ui.notes[view.page]?.catalog??true){
 ui.notes[view.page]={folder:view.folder,noteId:view.noteId,catalog:!view.noteId&&catalog};
}
function mobilePlan(){return innerWidth<=760||document.documentElement.hasAttribute('data-plan-phone');}
function normalizeMobileCalendar(){
 if(mobilePlan()&&ui.calendarMode==='three'){ui.calendarMode='day';view.week=false;}
}
function render(){
 normalizeMobileCalendar();
 const draftField=$('#quick-task input'),draftFocus=draftField===document.activeElement;
 if(quickDraft&&draftField)quickDraft.title=draftField.value;
 rollUnscheduled();ensureTaskFilter();

 try{memory.setItem(pageMemoryKey,view.page);}catch(_){}
 closeContext();
 applyTheme();applyPlanPreferences();document.documentElement.dataset.fpProduct='plan';document.body.classList.toggle('rail-expanded',ui.expanded);document.body.classList.toggle('combined',ui.combined&&view.page==='calendar');
 $('#main').dataset.page=view.page;
 const scroll=$('#calendar-scroll')?.scrollTop??ui.scrolls.calendar??0,rs=$('.calendar-reminders')?.scrollTop||0;const sx=$('#calendar-scroll')?.scrollLeft??ui.scrolls.calendarX??0;
 $('#main').classList.toggle('calendar-page',view.page==='calendar');
 $('#main').classList.toggle('notes-page',['notes','diary'].includes(view.page));
 updateNavigation();
 let body=view.page==='calendar'?`<div class="calendar-workspace">${calendar()}${ui.combined&&innerWidth>760?`<div class="split-handle" role="separator" tabindex="0" aria-label="Ширина календаря" aria-orientation="vertical" aria-valuenow="${ui.split}"></div><aside class="calendar-reminders">${taskLists(true)}</aside>`:''}</div>`:view.page==='tasks'?taskLists():view.page==='settings'?`<section class="settings-page">${settingsContent()}<footer class="settings-footer"><a class="settings-author-link" href="http://flanpact.ru/" target="_blank" rel="noopener noreferrer" aria-label="Связаться с автором проекта — откроется в новой вкладке">Связаться с автором<span class="author-link-break"><br></span><span class="author-link-space"> </span>проекта <span aria-hidden="true">↗</span></a></footer></section>`:['notes','diary'].includes(view.page)?notes():analytics();
 $('#main').innerHTML=header()+body;$('#main').style.setProperty('--split',ui.split+'%');enhanceNav();decorateFields();ui.taskList=view.tasks;ui.date=view.date;if(['notes','diary'].includes(view.page))rememberNoteScreen();ui.calendarMode=view.week?'week':ui.calendarMode==='three'?'three':'day';saveUI();$$('#settings-form input[type=checkbox]').forEach(el=>el.setAttribute('role','switch'));
 // Keep analytics controls outside its scrolling report. On mobile the
 // wrapper uses display:contents, preserving the original document flow.
 if(view.page==='analytics'){
  const main=$('#main'),report=document.createElement('div');
  report.className='desktop-report-scroll';
  [...main.children].filter(el=>!el.matches('.utility-bar,.analytics-toolbar')).forEach(el=>report.append(el));
  main.append(report);
 }
 if($('#calendar-scroll')){$('#calendar-scroll').scrollTop=scroll;$('#calendar-scroll').scrollLeft=sx;}for(const sel of ['.v2-rows','.notes-list','.notes-content','.notes-folders-column']){const el=$(sel);if(el)el.scrollTop=ui.scrolls[noteScrollKey(sel)]||0;}if($('.calendar-reminders'))$('.calendar-reminders').scrollTop=rs;
 if(quickDraft){
  const rows=$('[data-quick-task-list]');
  if(rows&&rows.dataset.quickTaskList===quickDraft.filter)mountQuickTask(rows,draftFocus);
  else quickDraft=null;
 }
 if(view.sidebar)renderSidebar();if(view.page==='settings')revealSettingsTab();updateClock();refreshCalendarClip();requestAnimationFrame(layoutPanels);
}
/* layoutPanels: modules/navigation.js */
/* layoutLists: modules/navigation.js */
let lastTimelineScale=timelineScale();
window.addEventListener('resize',()=>{
 if(document.documentElement.hasAttribute('data-plan-landscape'))return;
 if(lastTimelineScale===timelineScale()){requestAnimationFrame(layoutPanels);return;}
 if(['notes','diary'].includes(view.page)){
  if(!persistInline())return;
  view.sidebar=false;$('#folder-layer')?.remove();
 }
 lastTimelineScale=timelineScale();render();
});
/* dayTasks: modules/calendar.js */
/* weekCalendar: modules/calendar.js */
/* rollUnscheduled: modules/calendar.js */
/* categoryOptions: modules/settings.js */
let categoryDraft=null,categoryParent=null,categoryDrag=null;
const categoryTrashIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 10v7M14 10v7"/></svg>';
const categoryPlusIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
/* categoryRows: modules/settings.js */
/* categoryManager: modules/settings.js */
/* readCategoryDraft: modules/settings.js */
/* refreshCategoryRows: modules/settings.js */
/* editCategory: modules/settings.js */
/* moveCategory: modules/settings.js */
// Dedicated category drag handles leave the editable text and task drag logic untouched.
document.addEventListener('dragstart',e=>{const h=e.target.closest?.('.category-grip');if(!h||!categoryDraft)return;categoryDrag=h.closest('[data-category-row]').dataset.categoryRow;e.dataTransfer.setData('text/plain',categoryDrag);e.dataTransfer.effectAllowed='move';e.stopImmediatePropagation();},true);
document.addEventListener('dragover',e=>{if(categoryDrag&&e.target.closest?.('[data-category-row]')){e.preventDefault();e.dataTransfer.dropEffect='move';e.stopImmediatePropagation();}},true);
document.addEventListener('drop',e=>{const row=e.target.closest?.('[data-category-row]');if(!categoryDrag||!row)return;e.preventDefault();e.stopImmediatePropagation();moveCategory(categoryDrag,0,row.dataset.categoryRow);categoryDrag=null;},true);
document.addEventListener('dragend',()=>{categoryDrag=null;},true);
document.addEventListener('keydown',e=>{if(activeModal==='categories'&&e.key==='Enter'&&e.target.id==='category-name'){e.preventDefault();e.stopImmediatePropagation();editCategory();}},true);
/* closeCategories: modules/settings.js */
/* saveCategories: modules/settings.js */

function syncViewport(){const v=window.visualViewport;document.documentElement.style.setProperty('--visible-height',(v?.height||innerHeight)+'px');document.documentElement.style.setProperty('--visible-top',(v?.offsetTop||0)+'px');}
window.visualViewport?.addEventListener('resize',()=>{syncViewport();if(!activeModal)layoutPanels();});window.visualViewport?.addEventListener('scroll',syncViewport);syncViewport();
/* calendar: modules/calendar.js */
/* track: modules/calendar.js */
/* multiCalendar: modules/calendar.js */

// Unplanned facts have an independent recorded outcome; old standalone facts fall back to task status.
/* unplannedMissed: modules/calendar.js */
/* card: modules/calendar.js */
/* previewCard: modules/calendar.js */
/* updatePreviews: modules/calendar.js */
/* previewOptions: modules/calendar.js */
/* missedOptions: modules/calendar.js */
/* missedReschedule: modules/calendar.js */
/* confirmPreview: modules/calendar.js */
let realDay=M.day();
/* updateClock: modules/calendar.js */
/* refreshCalendarClip: modules/calendar.js */
/* nowScroll: modules/calendar.js */
/* taskMatches: modules/tasks.js */
/* descendants: modules/tasks.js */
/* taskRows: modules/tasks.js */
/* assets: js/assets.js */
/* assets: js/assets.js */
/* assets: js/assets.js */
/* listGlyph: modules/tasks.js */

/* listCatalog: modules/tasks.js */

/* taskLists: modules/tasks.js */

let inlineDraft=null,inlineTimer=null;
/* folderMarkup: modules/notes.js */


/* richNoteHTML: modules/notes.js */
/* richNoteBody: modules/notes.js */
/* richNoteText: modules/notes.js */
/* richNoteOffset: modules/notes.js */
/* richNoteCaret: modules/notes.js */
/* syncRichNote: modules/notes.js */
/* richNoteLinkDialog: modules/notes.js */
/* notePreviewText: modules/notes.js */
document.addEventListener('input',e=>{const ed=e.target.closest('[data-rich-note]');if(ed)syncRichNote(ed,!e.isComposing&&(e.inputType==='insertFromPaste'||e.inputType==='insertParagraph'||e.data===' '||e.data===')'));},true);
/* richNoteInsertPlain: modules/notes.js */
document.addEventListener('beforeinput',e=>{const ed=e.target.closest('[data-rich-note]');if(ed&&ed.contentEditable==='true'&&(e.inputType==='insertParagraph'||e.inputType==='insertLineBreak')){e.preventDefault();richNoteInsertPlain(ed,'\n');}},true);
document.addEventListener('paste',e=>{const ed=e.target.closest('[data-rich-note]');if(!ed||ed.contentEditable!=='true')return;e.preventDefault();richNoteInsertPlain(ed,e.clipboardData.getData('text/plain').replace(/\r\n?/g,'\n'));});
document.addEventListener('drop',e=>{if(e.target.closest('[data-rich-note]'))e.preventDefault();},true);
document.addEventListener('focusout',e=>{const ed=e.target.closest('[data-rich-note]');if(ed){syncRichNote(ed);if(!e.relatedTarget?.closest('[data-rich-note]')){const html=richNoteHTML(ed.parentElement.querySelector('[data-note-source]').value);if(ed.innerHTML!==html)ed.innerHTML=html;}}});
document.addEventListener('click',e=>{const a=e.target.closest('[data-rich-note] a.plan-link');if(a){e.preventDefault();e.stopImmediatePropagation();if(/^https?:\/\//i.test(a.href))window.open(a.href,'_blank','noopener,noreferrer');}},true);
/* noteMarkdownMenu: modules/notes.js */
/* noteMarkdownContext: modules/notes.js */
/* parseNoteMarkdown: modules/notes.js */
/* pickNoteMarkdown: modules/notes.js */
/* mdDownload: modules/notes.js */
/* mdSafeName: modules/notes.js */
/* mdZip: modules/notes.js */
/* exportNoteMarkdown: modules/notes.js */

/* inlineEditor: modules/notes.js */
/* persistInline: modules/notes.js */
/* notes: modules/notes.js */
/* noteGroup: modules/notes.js */
/* notesColumns: modules/notes.js */
/* renderSidebar: modules/notes.js */

/* taskEditor: modules/tasks.js */
/* saveTask: modules/tasks.js */
/* quickAdd: modules/tasks.js */
/* completeDialog: modules/tasks.js */
/* sessionEditor: modules/calendar.js */
/* saveSession: modules/calendar.js */
/* reschedule: modules/calendar.js */
let menuAnchor=null,menuAnchorRect=null;
function closeContext(){document.getElementById('context-menu')?.remove();$('.product-switch')?.setAttribute('aria-expanded','false');$('.task-list-picker')?.setAttribute('aria-expanded','false');}
function openTaskPicker(target){
 const lists=S().lists.filter(l=>M.listBucket(l)==='active'),selected=S().lists.find(l=>l.id===view.tasks);
 const options=[...visibleTaskOptions(lists),...(selected&&M.listBucket(selected)!=='active'?[[selected.id,selected.name]]:[])];
 const menu=document.createElement('div');menu.id='context-menu';menu.className='context-menu plan-task-picker-menu';menu.setAttribute('role','menu');menu.setAttribute('aria-label','Список задач');
 menu.innerHTML=options.length?options.map(([id,name])=>`<button type="button" role="menuitemradio" aria-checked="${id===view.tasks}" data-action="task-filter" data-id="${E(id)}"><span>${E(name)}</span>${id===view.tasks?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>':''}</button>`).join(''):'<div class="picker-empty">Нет отображаемых списков</div>';
 document.body.append(menu);const r=target.getBoundingClientRect();menu.style.left=Math.max(8,r.left)+'px';menu.style.top=(r.bottom+5)+'px';menu.style.width=Math.max(0,Math.min(r.width,innerWidth-Math.max(8,r.left)-8))+'px';menu.style.maxHeight=Math.max(0,innerHeight-r.bottom-13)+'px';for(const [key,value] of [['left',menu.style.left],['top',menu.style.top],['width',menu.style.width],['height',menu.style.maxHeight]])menu.style.setProperty('--picker-'+key,value);target.setAttribute('aria-expanded','true');
 (menu.querySelector('[aria-checked=true]')||menu.querySelector('button'))?.focus({preventScroll:true});
}
window.addEventListener('resize',()=>{if($('#context-menu.plan-task-picker-menu'))closeContext();});

function openContext(body){
 closeContext();const menu=document.createElement('div');menu.id='context-menu';menu.className='context-menu';menu.setAttribute('role','menu');menu.innerHTML=body;if(innerWidth<=760&&!body.includes('product-menu')){const record=find(menuAnchor?.dataset.id)||note(menuAnchor?.dataset.id)||S().lists.find(l=>l.id===menuAnchor?.dataset.id)||S().folders.find(l=>l.id===menuAnchor?.dataset.id);menu.insertAdjacentHTML('afterbegin',`<div class="mobile-context-head">${E(record?.title||record?.name||'Действия')}</div>`);menu.insertAdjacentHTML('beforeend',btn('context-cancel','Отмена','','quiet-button'));}
 document.body.append(menu);if(menu.querySelector('.product-menu'))$('.product-switch')?.setAttribute('aria-expanded','true');for(const b of $$('button',menu)){const a=b.dataset.action||'';if(a==='set-task-priority')continue;const paths={delete:'M4 7h16M8 7v13h8V7M9 7V4h6v3',pin:'M9 3h6v6l3 3v2H6v-2l3-3zM12 14v7',archive:'M4 4h16v4H4zM6 8v12h12V8M10 12h4',move:'M3 6h7l2 3h9v11H3z',edit:'m4 20 4-1L20 7l-4-4L4 15z',done:'m4 12 5 5L20 6',time:'M12 3a9 9 0 1 0 .1 0M12 7v5l4 2'};const p=({'task':paths.edit,'session':paths.edit,'move-task':paths.move,'task-reschedule':paths.time,'reschedule':paths.time,'preview-confirm':paths.done,'preview-session':paths.time,'preview-missed':'M6 6l12 12M18 6L6 18','reopen-task':'M4 10a8 8 0 1 1 2 8M4 4v6h6','uncomplete':'M4 10a8 8 0 1 1 2 8M4 4v6h6','make-subtask':'M5 4v12h14M15 12l4 4-4 4','nest-task':'M5 4v12h14M15 12l4 4-4 4','unnest-task':'M19 4v12H5M9 12l-4 4 4 4','toggle-done':b.textContent.includes('Вернуть')?'M4 10a8 8 0 1 1 2 8M4 4v6h6':paths.done,'delete-folder':paths.delete,'rename-list':b.textContent.includes('Цвет')?'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h5a4 4 0 0 0 4-4c0-3-4-6-9-6M7 10h.01M10 6h.01M15 6h.01':paths.edit,'quick-note-edit':paths.edit,'quick-note-copy':'M8 8h12v12H8zM4 16V4h12','quick-note-export':paths.move,'quick-note-delete':paths.delete,'link-open':'M14 4h6v6M20 4l-9 9M10 4H4v16h16v-6','link-copy':'M8 8h12v12H8zM4 16V4h12','link-remove':'M3 3l18 18M10 7l2-2a5 5 0 0 1 7 7l-2 2M7 10l-2 2a5 5 0 0 0 7 7l2-2'}[a])||paths[a.split('-')[0]]|| (a.includes('task')||a.includes('name')?paths.edit:a.includes('shift')?paths.time:paths.move);b.insertAdjacentHTML('afterbegin',`<svg class="context-icon" viewBox="0 0 24 24"><path d="${p}"/></svg>`);}const rect=menuAnchor?.isConnected?menuAnchor.getBoundingClientRect():menuAnchorRect||{left:innerWidth/2,bottom:innerHeight/2,top:innerHeight/2};
 menu.style.left=Math.max(8,Math.min(innerWidth-menu.offsetWidth-8,rect.left))+'px';menu.style.top=Math.max(8,Math.min(innerHeight-menu.offsetHeight-8,rect.bottom+5+menu.offsetHeight<=innerHeight-8?rect.bottom+5:Math.max(8,rect.top-menu.offsetHeight-5)))+'px';
 $$('button',menu).forEach(b=>{if(!b.hasAttribute('role'))b.setAttribute('role','menuitem');});$('button',menu)?.focus({preventScroll:true});
}
/* deleteOccurrence: modules/tasks.js */
/* taskOptions: modules/tasks.js */

/* activeList: modules/tasks.js */
/* restoreTask: modules/tasks.js */
function nameDialog(kind,id=''){const isFolder=kind==='folder',r=(isFolder?S().folders:S().lists).find(x=>x.id===id),color=/^#[0-9a-f]{6}$/i.test(r?.color||'')?r.color:'#4C92FF',icon=r?.icon||'list',palette=[...new Set([...listColors,color])];openModal(r?'Переименовать':isFolder?'Новая папка':'Новый список',`<form id="name-form" data-kind="${kind}" data-id="${id}">${isFolder?'':`<div class="list-live-preview">${listGlyph({color,icon})}<span>${E(r?.name||'Новый список')}</span></div>`}${input('Название','name',r?.name||'','text','required maxlength="80" placeholder="Название"')}${isFolder?'':`<input type="hidden" name="color" value="${E(color)}"><input type="hidden" name="icon" value="${E(icon)}"><div class="list-choice-group"><div class="form-label">Цвет</div><div class="list-color-grid" role="group" aria-label="Цвет списка">${palette.map(c=>`<button type="button" class="list-color-choice" data-pick-color="${c}" style="--swatch:${c}" aria-label="Цвет ${c}" aria-pressed="${c===color}"><span></span></button>`).join('')}</div></div><div class="list-choice-group"><div class="form-label">Иконка</div><div class="list-icon-grid" role="group" aria-label="Иконка списка">${Object.entries(listIconLabels).map(([k,label])=>`<button type="button" data-pick-icon="${k}" class="list-icon-choice" aria-label="${E(label)}" title="${E(label)}" aria-pressed="${k===icon}" style="--choice-color:${color}">${planIconSet[k]}</button>`).join('')}</div></div>`}</form>`,btn('close','Отмена')+btn('save-name','Сохранить','','primary-button'));}
/* listOptions: modules/tasks.js */
function moveDialog(kind,ids){const isNote=kind==='note',source=isNote?note(ids[0]):null,choices=isNote?S().folders.filter(f=>f.type===source.type):S().lists.filter(l=>M.listBucket(l)==='active'&&(kind!=='list'||!ids.includes(l.id)));openModal(kind==='list'?'Переместить задачи списка':'Переместить…',`<form id="move-form" data-kind="${kind}" data-ids="${E(JSON.stringify(ids))}">${select(isNote?'Папка':'Список','target',[...(isNote?[['','Общий список']]:[]),...choices.map(x=>[x.id,x.name]),['new',isNote?'+ Создать папку':'+ Создать список']],choices[0]?.id||(isNote?'':'new'))}<div id="new-target" ${choices.length||isNote?'hidden':''}>${input('Название','name','','text','maxlength="80"')}</div>${kind==='list'?'<p class="form-help">Задачи будут перенесены. Исходный список останется пустым. Отдельно удалённые и архивные задачи сохранят своё состояние.</p>':''}</form>`,btn('confirm-move','Переместить','','primary-button'));}
function confirmMove(){const f=$('#move-form'),d=new FormData(f),kind=f.dataset.kind,ids=JSON.parse(f.dataset.ids),isNote=kind==='note';if(d.get('target')==='new'&&!String(d.get('name')).trim()){toast('Введите название',true);return;}change('Перемещено',s=>{let target=d.get('target');if(target==='new'){target=M.uid();(isNote?s.folders:s.lists).push({id:target,name:String(d.get('name')).trim(),...(isNote?{type:s.notes.find(n=>n.id===ids[0]).type}:{})});}if(isNote)s.notes.filter(n=>ids.includes(n.id)).forEach(n=>{n.folderId=target;delete n.archivedAt;delete n.deletedAt;});else s.tasks.filter(t=>kind==='list'?ids.includes(t.listId):ids.includes(t.id)).forEach(t=>{if(kind==='list'){t.listId=target;}else moveTree(s,t,target);});});view.selection.clear();}
/* noteEditor: modules/notes.js */
/* persistNote: modules/notes.js */
/* noteOptions: modules/notes.js */
/* folderOptions: modules/notes.js */
function bulkOptions(){const kind=['notes','diary'].includes(view.page)?'note':'task';openModal('Выбранные записи',`<p>${view.selection.size} выбрано</p><div class="note-options">${btn('bulk-move','Переместить…',kind,'secondary-button')}${btn('bulk-archive','В архив',kind,'secondary-button')}${btn('bulk-delete','Удалить',kind,'danger-button')}</div>`);}
let searchIndex=0,searchFiltersOpen=false,searchRecent=[];try{searchRecent=JSON.parse(memory.getItem('plan02.searchRecent')||'[]')}catch{};let searchFilters={from:'',to:'',folder:'',deleted:false};
/* searchDialog: modules/search.js */
/* renderSearch: modules/search.js */
/* moveSearchSelection: modules/search.js */
/* bounds: modules/journal.js */
/* stats: modules/journal.js */
/* reportDateControls: modules/journal.js */
/* analytics: modules/journal.js */
/* timeChart: modules/journal.js */
/* reviewDialog: modules/journal.js */
/* saveReview: modules/journal.js */
let dateFieldParent=null,dateFieldTarget=null,dateParentKind=null;
function openFieldDate(field){dateFieldTarget=field;dateParentKind=activeModal;dateFieldParent=document.createDocumentFragment();while($('#modal-root').firstChild)dateFieldParent.append($('#modal-root').firstChild);pickerMonth=(field.value||M.day()).slice(0,7);dateDialog();}
function closeFieldDate(){const parent=dateFieldParent,target=dateFieldTarget;dateFieldParent=null;dateFieldTarget=null;$('#modal-root').replaceChildren(parent);activeModal=dateParentKind;syncViewport();target?.focus({preventScroll:true});return true;}
function chooseFieldDate(value){const target=dateFieldTarget;closeFieldDate();target.value=value;target.dispatchEvent(new Event('change',{bubbles:true}));}
function dateDialog(){const [y,m]=pickerMonth.split('-').map(Number),first=new Date(y,m-1,1,12),off=(first.getDay()+6)%7;openModal(new Intl.DateTimeFormat('ru-RU',{month:'long',year:'numeric'}).format(first),`<div class="picker-nav">${btn('month-prev','‹','','date-arrow','aria-label="Предыдущий месяц"')}${btn('month-next','›','','date-arrow','aria-label="Следующий месяц"')}</div><div class="picker-week">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(x=>`<span>${x}</span>`).join('')}</div><div class="picker-days">${Array.from({length:42},(_,i)=>{const d=new Date(y,m-1,i-off+1,12),key=M.day(d);return btn('choose-day',d.getDate(),key,`picker-day ${key===(dateFieldTarget?.value||(view.page==='analytics'?view.reportDate:view.date))?'selected':''} ${d.getMonth()!==m-1?'outside':''}`,`aria-label="${E(dateTitle(key))}" aria-pressed="${key===(view.page==='analytics'?view.reportDate:view.date)}"`);}).join('')}</div>`,btn('today','Сегодня')+(dateFieldParent?btn('clear-field-date','Очистить'):''),'date');}
function download(data,name){const blob=new Blob([typeof data==='string'?data:JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
/* settingsRow: modules/settings.js */
/* settingsSection: modules/settings.js */
/* settingsSwitch: modules/settings.js */
const SETTINGS_SECTIONS=[['appearance','Основные','palette'],['calendar','Календарь','calendar'],['tasks','Напоминания','list'],['notes','Заметки и дневник','folder'],['navigation','Навигация','layout'],['notifications','Уведомления','bell'],['data','Данные и резервные копии','archive']];
/* settingIcon: modules/settings.js */
/* settingSelect: modules/settings.js */
/* settingToggle: modules/settings.js */
/* settingButton: modules/settings.js */
/* settingsContent: modules/settings.js */
/* backupInfo: modules/settings.js */
/* makeLocalBackup: modules/settings.js */
/* savePlanPref: modules/settings.js */
/* saveCalendarSetting: modules/settings.js */
/* settingsDialog: modules/settings.js */
function decorateFields(){for(const el of $$('select.field'))el.classList.add('crm-select');for(const el of $$('[data-date-field],[data-time-field]')){el.classList.add(el.hasAttribute('data-date-field')?'date-icon-field':'time-icon-field');}}
function refreshDuration(){const f=$('#task-form')||$('#session-form')||$('#unplanned-form'),out=$('#task-duration')||$('#session-duration');if(f&&out){const a=f.elements.start.value,b=f.elements.end.value;out.textContent=a&&b&&f.elements.start.validity.valid&&f.elements.end.validity.valid&&M.mins(b)>M.mins(a)?'Длительность: '+duration(M.mins(b)-M.mins(a)):'';}}
/* enhanceNav: modules/navigation.js */
/* moveTree: modules/tasks.js */
/* positionGlass: modules/navigation.js */
// A rail resize is geometry, not a navigation selection. Commit the new
// geometry without a second tween, retaining the original selection animation.
let glassObserver;
/* observeGlassGeometry: modules/navigation.js */
let combineReady=false,combineTimer=null,glassResizeFrame=0;
/* trackGlassDuringResize: modules/navigation.js */

// Quick notes stay separate from the task comment and from time tracking.
let quickNoteDraft=null;
function ensureDayReports(){
 if(!pref('dayReports')||!dayReportChanges(S(),M.day()).length)return;
 try{M.change('Отчёт дня сформирован',s=>generateTaskDayReports(s,M));queueSync();}
 catch(err){toast(err.message,true);}
}
function quickNoteRefresh(id,expand=false){
 const form=$('#task-form');if(!form||form.dataset.id!==id)return;
 const existing=$('#task-quick-journal-wrap'),markup=quickNoteJournal(context,find(id),expand||($('#task-quick-notes')?.open??false));
 if(existing){if(markup)existing.outerHTML=markup;else existing.remove();}
 else if(markup)form.querySelector('.task-details-form').insertAdjacentHTML('beforebegin',markup);
}
function openCopiedQuickNote(id){
 const n=note(id);if(!n||n.type!=='note'){toast('Исходная заметка больше недоступна',true);return false;}
 if(!persistInline())return false;
 // A toast must not bypass the existing unsaved-task confirmation.
 for(let i=0;activeModal&&i<4;i++){
  if(!closeModal()){if(activeModal==='dirty')pendingCopiedNoteId=id;return false;}
 }
 if(activeModal)return false;
 pendingCopiedNoteId=null;inlineDraft=null;ui.combined=false;view.page='notes';view.folder=n.deletedAt?'trash':n.archivedAt?'archive':n.folderId||'all';view.noteId=n.id;
 view.selecting=false;view.selection.clear();view.sidebar=false;$('#folder-layer')?.remove();
 render();return true;
}
function closeQuickNotePopover(){
 const focus=quickNoteDraft?.returnFocus;
 $('#quick-note-popover')?.remove();$('#quick-note-backdrop')?.remove();
 window.visualViewport?.removeEventListener('resize',positionQuickNotePopover);
 window.visualViewport?.removeEventListener('scroll',positionQuickNotePopover);
 window.removeEventListener('resize',positionQuickNotePopover);
 quickNoteDraft=null;if(focus?.isConnected)focus.focus({preventScroll:true});
}
function showQuickNotePopover(id,target,noteId=''){
 const t=find(id),n=taskQuickNotes(t).find(x=>x.id===noteId);if(!t||M.bucket(t)==='trash'||noteId&&!n)return;
 if(quickNoteDraft){$('#quick-note-popover textarea')?.focus();return;}
 quickNoteDraft={id,noteId,initialText:n?.text||'',returnFocus:target};
 const p=document.createElement('section');p.id='quick-note-popover';p.className='quick-note-popover';p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-label',noteId?'Редактировать быструю заметку':'Быстрая заметка');
 p.innerHTML=`<label class="quick-note-popover-label" for="quick-note-text">${noteId?'Редактировать заметку':'Быстрая заметка'}</label><textarea id="quick-note-text" class="field" rows="3" maxlength="${QUICK_NOTE_LIMIT}" placeholder="Текст заметки…" aria-label="Текст быстрой заметки">${E(n?.text||'')}</textarea><div class="quick-note-popover-actions">${btn('quick-note-cancel','Отмена')}${btn('quick-note-save','Сохранить','','primary-button')}</div>`;
 const backdrop=document.createElement('div');backdrop.id='quick-note-backdrop';backdrop.setAttribute('aria-hidden','true');
 document.body.append(backdrop,p);
 positionQuickNotePopover();window.visualViewport?.addEventListener('resize',positionQuickNotePopover);
 window.visualViewport?.addEventListener('scroll',positionQuickNotePopover);window.addEventListener('resize',positionQuickNotePopover);
 p.querySelector('textarea').focus({preventScroll:true});
}
function positionQuickNotePopover(){
 const p=$('#quick-note-popover');if(!p||!quickNoteDraft)return;
 const v=window.visualViewport,top=v?.offsetTop||0,left=v?.offsetLeft||0,width=v?.width||innerWidth,height=v?.height||innerHeight;
 p.style.maxHeight=Math.max(1,height-16)+'px';
 p.style.maxWidth=Math.max(1,width-16)+'px';
 p.style.left=(left+Math.max(8,(width-p.offsetWidth)/2))+'px';
 p.style.top=(top+Math.max(8,(height-p.offsetHeight)/2))+'px';
}
function quickNoteMenu(id,noteId,anchor){
 const n=taskQuickNotes(find(id)).find(x=>x.id===noteId);if(!n)return;
 menuAnchor=anchor;menuAnchorRect=anchor.getBoundingClientRect();
 const data='data-note-id="'+E(noteId)+'"';
 openContext('<div class="note-options">'+btn('quick-note-edit','Редактировать',id,'secondary-button',data)+btn('quick-note-copy','Скопировать текст',id,'secondary-button',data)+btn('quick-note-export','Создать копию в заметках',id,'secondary-button',data)+btn('quick-note-delete','Удалить заметку',id,'danger-button',data)+'</div>');
}
function saveQuickNote(){
 if(!quickNoteDraft)return;
 const {id,noteId}=quickNoteDraft,field=$('#quick-note-text'),value=field.value.trim();
 if(!value){field.focus();return;}
 if(change(noteId?'Заметка изменена':'Быстрая заметка добавлена',s=>changeQuickNote(s,M,id,noteId,value),{close:false})){
  closeQuickNotePopover();quickNoteRefresh(id,!noteId);
 }
}
async function copyQuickNoteText(id,noteId){
 const n=taskQuickNotes(find(id)).find(x=>x.id===noteId);if(!n)return;
 try{await navigator.clipboard.writeText(n.text);}
 catch{const f=document.createElement('textarea');f.value=n.text;f.style.position='fixed';f.style.opacity='0';document.body.append(f);f.select();try{if(!document.execCommand('copy'))throw Error('Не удалось скопировать');}catch(err){toast(err.message,true);f.remove();return;}f.remove();}
 toast('Текст заметки скопирован');
}
// A dirty quick-note draft uses explicit save/discard, like a dirty task.
function requestCloseQuickNotePopover(){
 const p=$('#quick-note-popover'),field=$('#quick-note-text');
 if(!p||!quickNoteDraft)return;
 if((field?.value.trim()||'')===quickNoteDraft.initialText.trim()){closeQuickNotePopover();return;}
 p.querySelector('.quick-note-popover-label').textContent='Сохранить изменения?';
 p.querySelector('[data-action="quick-note-cancel"]').textContent='Не сохранять';
 positionQuickNotePopover();
}
// Match the actual stacking order of the mobile UI.
function mobileOverlayTop(){
 const quick=$('#quick-note-popover');if(quick)return{element:quick,dismiss:requestCloseQuickNotePopover};
 const menu=$('#context-menu');if(menu)return{element:menu,dismiss:closeContext};
 const dialog=$('#modal-root .ux-dialog');if(dialog)return{element:dialog,dismiss:()=>closeModal()};
 const drawer=$('#folder-layer .notes-sidebar');if(drawer)return{element:drawer,dismiss:()=>{view.sidebar=false;$('#folder-layer')?.remove();}};
 const swipeMenu=$('.swipe-actions');if(swipeMenu)return{element:swipeMenu,dismiss:()=>{$$('.swipe-actions').forEach(x=>x.remove());$$('.swipe-open').forEach(x=>x.classList.remove('swipe-open'));}};
 return null;
}
// Exclude actual editors and explicit buttons; they keep normal touch behavior.
function holdContextTarget(el){
 if(!el?.closest||el.closest('input,textarea,select,[contenteditable="true"],#context-menu,[data-quick-note-controls],.source-note-link,.note-create-task,.task-check,.task-more,.note-menu,.list-actions,.pin-control,.quick-note-more,.swipe-actions'))return null;
 const target=el.closest('[data-quick-note-id],a.plan-link,[data-swipe],[data-list-drop],[data-folder-drop],.event-card,.week-event,.unscheduled-card');
 if(target?.hasAttribute('data-folder-drop')&&!S().folders.some(f=>f.id===target.dataset.folderDrop))return null;
 return target;
}
function clearHoldSelection(){
 const selection=window.getSelection?.();
 const anchor=selection?.anchorNode;
 if(selection&&!selection.isCollapsed&&!(anchor?.nodeType===1?anchor:anchor?.parentElement)?.closest('input,textarea,[contenteditable="true"]'))selection.removeAllRanges();
}
function showContextForTarget(row){
 if(row.matches('[data-quick-note-id]')){quickNoteMenu(row.dataset.id,row.dataset.quickNoteId,row);return;}
 if(row.matches('a.plan-link')){openLinkMenu(row);return;}
 menuAnchor=row;menuAnchorRect=row.getBoundingClientRect();
 if(row.dataset.swipe==='note')noteOptions(row.dataset.id);
 else if(row.dataset.listDrop)listOptions(row.dataset.listDrop);
 else if(row.dataset.folderDrop&&S().folders.some(f=>f.id===row.dataset.folderDrop))folderOptions(row.dataset.folderDrop);
 else if(row.dataset.id){if(row.classList.contains('fact-preview'))previewOptions(row.dataset.id,row.dataset.part);else taskOptions(row.dataset.id);}
}
installTouchHold(window,{
 getTarget:holdContextTarget,
 canStart:(target,origin)=>!view.selecting&&!document.documentElement.hasAttribute('data-vault-locked')&&(!mobileOverlayTop()||mobileOverlayTop().element.contains(origin)),
 openContext:target=>{stopDrag();swipe=null;cancelCreation();showContextForTarget(target);},
 clearSelection:clearHoldSelection
});
installMobileOverlayGuard(window,{isMobile:()=>innerWidth<=760&&!document.documentElement.hasAttribute('data-vault-locked'),getTop:mobileOverlayTop});
// Explicit save/cancel prevents accidental loss of typed text on outside click.
document.addEventListener('click',e=>{
 if(!quickNoteDraft||e.target.closest('#quick-note-popover'))return;
 e.preventDefault();e.stopImmediatePropagation();requestCloseQuickNotePopover();
},true);
document.addEventListener('keydown',e=>{
 if(!quickNoteDraft)return;
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();requestCloseQuickNotePopover();}
 else if(e.key==='Tab'){
  const controls=$$('#quick-note-popover textarea,#quick-note-popover button:not([disabled])'),i=controls.indexOf(document.activeElement);
  if(controls.length){e.preventDefault();e.stopImmediatePropagation();controls[(i+(e.shiftKey?-1:1)+controls.length)%controls.length].focus();}
 }
 else if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)&&e.target.closest('#quick-note-popover')){e.preventDefault();e.stopImmediatePropagation();saveQuickNote();}
},true);
async function action(a,id,target){
 if(document.documentElement.hasAttribute('data-plan-landscape')||!persistInline())return;
 if(!target.closest('#context-menu')){menuAnchor=target;const r=target.getBoundingClientRect();menuAnchorRect={left:r.left,right:r.right,top:r.top,bottom:r.bottom};}closeContext();
 switch(a){
 case 'quick-note-add':if(target.dataset.noteDay===M.day())showQuickNotePopover(id,target);break;
 case 'quick-note-add-from-task':if(activeModal==='task'&&$('#task-form')?.dataset.id===id)showQuickNotePopover(id,target);break;
 case 'quick-note-log':taskEditor(id,{part:target.closest('.event-card')?.dataset.part||''});if($('#task-quick-notes'))$('#task-quick-notes').open=true;break;
 case 'quick-note-menu':quickNoteMenu(id,target.dataset.noteId,target.closest('[data-quick-note-id]')||target);break;
 case 'quick-note-edit':showQuickNotePopover(id,menuAnchor,target.dataset.noteId);break;
 case 'quick-note-copy':await copyQuickNoteText(id,target.dataset.noteId);break;
 case 'quick-note-export':{let copy;const message='Копия сохранена в «Заметки из задач»';if(change(message,s=>{copy=copyTaskQuickNote(s,M,id,target.dataset.noteId);},{close:false,notify:false})){quickNoteRefresh(id);toast(message,false,true,{action:'open-copied-quick-note',label:'Перейти',id:copy.id});}break;}
 case 'open-copied-quick-note':if(openCopiedQuickNote(id))target.closest('.toast')?.remove();break;
 case 'quick-note-delete':if(change('Быстрая заметка удалена',s=>removeQuickNote(s,id,target.dataset.noteId),{close:false}))quickNoteRefresh(id);break;
 case 'quick-note-save':saveQuickNote();break;
 case 'quick-note-cancel':if(target.textContent==='Не сохранять')closeQuickNotePopover();else requestCloseQuickNotePopover();break;
 case 'clear-demo':openModal('Удалить демонстрационные задачи?','<p>Будут удалены только пять исходных демонстрационных задач, созданные вручную записи сохранятся.</p>',btn('close','Отмена')+btn('clear-demo-confirm','Удалить демоданные','','danger-button'));break;case 'clear-demo-confirm':change('Демонстрационные задачи удалены',s=>{s.tasks=s.tasks.filter(t=>!/^demo[0-4]$/.test(t.id));});break;

 case 'context-cancel':closeContext();menuAnchor?.focus();break;case 'dirty-back':restoreDirty();break;case 'dirty-discard':{const next=pendingCopiedNoteId;restoreDirty();closeModal(true);if(next)openCopiedQuickNote(next);break;}case 'dirty-save':{const next=pendingCopiedNoteId;restoreDirty();saveTask();if(next&&!activeModal)openCopiedQuickNote(next);break;}
 case 'home-calendar':{if(activeModal&&!closeModal())break;if(['notes','diary'].includes(view.page))rememberNoteScreen();view.page='calendar';view.date=M.day();ui.combined=false;view.week=ui.calendarMode==='week';view.sidebar=false;view.selection.clear();view.selecting=false;clearTimeout(combineTimer);combineTimer=null;combineReady=false;$('.glass-nav').classList.remove('combine-ready','combine-hint','combine-over-calendar');render();requestAnimationFrame(()=>{const el=$('#calendar-scroll');if(el){if(ui.calendarMode==='three'&&innerWidth<=760){const days=$$('.multi-day');if(days.length>1)el.scrollLeft=days[1].offsetLeft-days[0].offsetLeft;}else el.scrollLeft=0;nowScroll();}});break;}
 case 'rail-toggle':ui.expanded=!ui.expanded;render();trackGlassDuringResize();break;
 case 'products':{const theme=resolvedTheme();openContext(`<div class="product-menu">${['crm','data','plan'].map(k=>`<a href="${{crm:'https://crm.flanpact.ru/',data:'https://db.flanpact.ru/',plan:'https://app.flanpact.ru/'}[k]}" target="_blank" rel="noopener noreferrer" title="${k.toUpperCase()}"><img src="${productMenuAssets[k][theme]}" width="${productMenuWidths[k]}" style="width:${productMenuWidths[k]}px" alt="${k.toUpperCase()}"></a>`).join('')}</div>`);break;}
 case 'settings-section':ui.settingsSection=id;render();revealSettingsTab();break;case 'settings-categories':categoryManager();break;case 'settings-folders':folderSystemDialog(id);break;case 'local-backup-export':{const v=JSON.parse(memory.getItem('plan.local-backup')||'null');if(v?.state)FlanBackup.download(v.state,`flan-pact-local-${M.day()}.zip`);else toast('Снимок ещё не создан');break;}case 'system-lists':systemDialog();break;
 case 'system-folders':folderSystemDialog();break;
 case 'system-eye':{const x=systemDraft?.find(x=>x.id===id);if(x){x.visible=!x.visible;updateSystemRows();}break;}
 case 'system-up':case 'system-down':if(systemDraft)moveSystem(id,a==='system-up'?-1:1);break;
 case 'save-system-lists':saveSystemSettings();break;
 case 'catalog-back':ui.catalog=true;render();break;
 case 'pin-list':case 'pin-folder':change('Закрепление изменено',s=>{const x=(a==='pin-list'?s.lists:s.folders).find(x=>x.id===id);if(x)x.pinned=!x.pinned;},{close:false});break;
 case 'collapse-tree':change('Вид подзадач изменён',s=>{const t=s.tasks.find(x=>x.id===id);t.collapsed=!t.collapsed;},{close:false});break;
 case 'nest-task':{const t=find(id),bad=new Set([id,...descendants(S(),id).map(x=>x.id)]);openModal('Сделать подзадачей',`<form id="nest-form">${select('Родительская задача','parent',S().tasks.filter(x=>x.listId===t.listId&&!bad.has(x.id)&&M.bucket(x)==='active').map(x=>[x.id,x.title]),'')}</form>`,btn('save-nest','Сохранить',id,'primary-button'));break;}
 case 'save-nest':{const p=find($('#nest-form').elements.parent.value);if(p)change('Подзадача перемещена',s=>moveTree(s,s.tasks.find(x=>x.id===id),p.listId,p.id));break;}
 case 'unnest-task':change('Вложенность убрана',s=>{delete s.tasks.find(x=>x.id===id).parentId;});break;
 case 'parent-only':case 'parent-all':change('Задача завершена',s=>{const t=s.tasks.find(x=>x.id===id);if(a==='parent-all')descendants(s,id).filter(x=>!x.done).forEach(x=>M.complete(s,x));M.complete(s,t);});break;
 case 'clear-time':{const f=$('#task-form');for(const field of [f.elements.start,f.elements.end]){field.value='';field.setCustomValidity('');field.classList.remove('validation-attempted');}f.dataset.dirty='true';refreshDuration();break;}
 case 'link-open':if(linkMenuState)window.open(linkMenuState.url,'_blank','noopener,noreferrer');break;case 'link-copy':if(linkMenuState){try{await navigator.clipboard.writeText(linkMenuState.url);toast('Адрес скопирован');}catch{const t=document.createElement('textarea');t.value=linkMenuState.url;document.body.append(t);t.select();document.execCommand('copy');t.remove();toast('Адрес скопирован');}}break;case 'link-edit':case 'link-remove':{const x=linkMenuState;if(!x)break;if(x.taskId&&!x.field){taskEditor(x.taskId);x.field=$('#dialog-title');}const f=x.field;if(!f)break;const range=linkRange(f.value,x);if(!range)break;if(a==='link-remove'){f.setRangeText(x.label===x.url?'':x.label,...range,'end');f.dispatchEvent(new Event('input',{bubbles:true}));refreshLinks(f);}else{f.focus();f.setSelectionRange(...range);linkDialog(f,x);}break;}
 case 'insert-link':linkDialog($('#task-form [name=comment]')||$('#inline-note [name=body]')||$('#note-form [name=body]'));break;
 case 'save-link':{const f=$('#link-form');if(!f.reportValidity())break;const url=f.elements.url.value.trim();if(!/^https?:\/\//i.test(url)){toast('Укажите адрес http или https',true);break;}const value=f.elements.label.value.trim()?`[${f.elements.label.value.trim()}](${url})`:url;const field=linkField,[a,b]=linkSelection;closeLink();field.setRangeText(value,a,b,'end');field.dispatchEvent(new Event('input',{bubbles:true}));refreshLinks(field);if(field.closest('#inline-note')){persistInline();render();}if(field.matches('[data-note-source]')){const ed=document.querySelector('[data-rich-note]');if(ed){ed.focus();richNoteCaret(ed,a+value.length);}}break;}

 case 'close':closeModal();break;
 case 'vault-lock':case 'reload':if(persistInline())await window.FlanPlanVault.lock();break;
 case 'undo':try{const label=M.undoLast();if(label){closeModal(true);render();toast('Отменено: '+label);queueSync();}}catch(e){toast(e.message,true);}break;
 case 'search':searchDialog();break;
 case 'settings':settingsDialog();break;
 case 'report-prev':view.reportDate=M.shift(view.reportDate,-1);render();break;
 case 'report-next':view.reportDate=M.shift(view.reportDate,1);render();break;
 case 'prev':view.date=M.shift(view.date,view.week?-7:-1);render();if(ui.calendarMode==='three'&&innerWidth<=760){const a=$$('.multi-day');if(a.length>1)$('#calendar-scroll').scrollLeft=a[1].offsetLeft-a[0].offsetLeft;}break;
 case 'next':view.date=M.shift(view.date,view.week?7:1);render();if(ui.calendarMode==='three'&&innerWidth<=760){const a=$$('.multi-day');if(a.length>1)$('#calendar-scroll').scrollLeft=a[1].offsetLeft-a[0].offsetLeft;}break;
 case 'today':if(dateFieldParent){chooseFieldDate(M.day());break;}if(view.page==='analytics'){view.reportDate=M.day();closeModal();render();}else{view.date=M.day();closeModal();render();nowScroll();}break;
 case 'now':nowScroll();break;
 case 'week':view.week=!view.week;render();break;
 case 'clear-field-date':chooseFieldDate('');break;
 case 'date':pickerMonth=(view.page==='analytics'?view.reportDate:view.date).slice(0,7);dateDialog();break;
 case 'month-prev':case 'month-next':{const d=new Date(pickerMonth+'-01T12:00:00');d.setMonth(d.getMonth()+(a==='month-next'?1:-1));pickerMonth=M.day(d).slice(0,7);dateDialog();break;}
 case 'choose-day':if(dateFieldParent){chooseFieldDate(id);break;}if(view.page==='analytics')view.reportDate=id;else {view.date=id;}closeModal();render();break;
 case 'task-filter':ui.catalog=false;view.tasks=id;view.selection.clear();view.selecting=false;closeModal();render();break;
 case 'task-picker':openTaskPicker(target);break;
 case 'task-views':openContext(`<div class="note-options">${visibleSystems().filter(x=>['undated','archive','trash'].includes(x[0])).map(([k,l])=>btn('task-filter',l,k,'secondary-button')).join('')}${btn('select-mode','Выбрать задачи','','secondary-button')}</div>`);break;
 case 'task-from-note':{const n=note(id);if(!n||n.type!=='note'||n.deletedAt||view.page!=='notes'||view.selecting||activeModal)break;const l=S().lists.find(x=>x.id===view.tasks&&M.listBucket(x)==='active');taskEditor(null,{date:M.day(),listId:l?.id||'',sourceNote:n});break;}
 case 'open-source-note':{const t=find(id);if(t?.sourceNoteId)openCopiedQuickNote(t.sourceNoteId);break;}
 case 'new-task':taskEditor(null,{date:target.closest('.calendar-controls-capsule')?view.date:view.tasks==='today'?M.day():'',listId:id});break;
 case 'preview-options':previewOptions(id,target.dataset.part);break;
 case 'preview-session':sessionEditor(id,'',target.dataset.part);break;
 case 'preview-confirm':confirmPreview(id,target.dataset.part);break;
 case 'preview-save':change('Фактическое время подтверждено',s=>{const t=s.tasks.find(x=>x.id===id),p=t.plans.find(x=>x.id===target.dataset.part);if(!p)return;const end=target.dataset.end;if(M.mins(end)>M.mins(p.start)&&!t.sessions.some(x=>x.planId===p.id))t.sessions.push({id:M.uid(),planId:p.id,date:p.date,start:p.start,end,source:'manual'});p.outcome='done';if(t.plans.every(x=>x.outcome==='done'))M.complete(s,t);else if(t.plans.every(x=>['done','missed'].includes(x.outcome))){t.status='partial';t.done=false;}else{t.status='partial';t.done=false;}});break;
 case 'preview-missed':{const part=target.dataset.part;if(change('Событие не выполнено',s=>{const t=s.tasks.find(x=>x.id===id),p=t.plans.find(x=>x.id===part);if(p){p.outcome='missed';t.done=false;t.status=t.plans.every(x=>x.outcome==='missed')?'missed':'partial';}}))missedOptions(id,part);break;}
 case 'missed-reschedule':missedReschedule(id,target.dataset.part);break;
 case 'save-missed-reschedule':{const f=$('#missed-reschedule-form');if(!prepareTimeForm(f))break;const d=new FormData(f);change('Создана задача на другое время',s=>{const old=s.tasks.find(x=>x.id===f.dataset.id);if(M.mins(d.get('end'))<=M.mins(d.get('start')))throw Error('Окончание должно быть позже начала');const t={id:M.uid(),title:old.title,listId:old.listId,category:old.category,comment:old.comment,sourceNoteId:old.sourceNoteId,repeat:old.repeat,reminder:old.reminder,color:old.color,priority:old.priority,plans:[],sessions:[],history:[],status:'pending',done:false,createdAt:new Date().toISOString()};if(M.listBucket(s.lists.find(l=>l.id===t.listId)||{})!=='active')t.listId=activeList(s);M.schedule(s,t,d.get('date'),d.get('start'),d.get('end'));s.tasks.push(t);old.deletedAt=new Date().toISOString();if(s.timer?.taskId===old.id)s.timer=null;});break;}
 case 'task':if(view.selecting){view.selection.has(id)?view.selection.delete(id):view.selection.add(id);render();}else taskEditor(id,{part:target.dataset.part||''});break;
 case 'save-task':saveTask();break;
 case 'quick-task-new':openQuickTask(target.closest('.v2-task-content')?.querySelector('[data-quick-task-list]'));break;
 case 'task-options':taskOptions(id);break;
 case 'set-task-priority':{const n=Number(target.dataset.priority);if(![0,1,2,3].includes(n)||!find(id))break;change(n?'Приоритет установлен':'Приоритет снят',s=>{const t=s.tasks.find(x=>x.id===id);if(n)t.priority=n;else delete t.priority;},{close:false});break;}
 case 'toggle-done':if(find(id).done)change('Задача возвращена в работу',s=>M.complete(s,s.tasks.find(t=>t.id===id),'pending'));else completeDialog(id);break;
 case 'complete':completeDialog(id);break;
 case 'done-unknown':change('Завершено без добавления времени',s=>M.complete(s,s.tasks.find(t=>t.id===id)));break;
 case 'done-planned':change('Выполнено по плану',s=>{const t=s.tasks.find(t=>t.id===id);t.plans.forEach(p=>{if(!t.sessions.some(x=>x.date===p.date&&x.start===p.start&&x.end===p.end))t.sessions.push({...M.clone(p),id:M.uid(),source:'assumed'});});M.complete(s,t);});break;
 case 'session':sessionEditor(id,target.dataset.part||'');break;
 case 'save-session':saveSession();break;
 case 'delete-session':change('Сессия удалена',s=>{const t=s.tasks.find(t=>t.id===id);t.sessions=t.sessions.filter(p=>p.id!==target.dataset.part);});break;
 case 'reschedule':reschedule(id);break;
 case 'shift-30':case 'shift-tomorrow':case 'unschedule':{const t=find(id),old=t.plans[0];let date=old?.date||t.plannedDate||M.day(),start=old?.start||'',end=old?.end||'';if(a==='shift-tomorrow')date=M.shift(M.day(),1);if(a==='shift-30'){const d=new Date(Date.now()+30*60000);date=M.day(d);const n=d.getHours()*60+d.getMinutes();start=M.clock(n);end=M.clock(Math.min(1440,n+(old?M.mins(old.end)-M.mins(old.start):S().settings.defaultDuration)));}if(a==='unschedule')start=end='';change('Расписание изменено',s=>M.schedule(s,s.tasks.find(t=>t.id===id),date,start,end));break;}
 case 'archive-task':change(M.bucket(find(id))==='archive'?'Задача возвращена из архива':'Задача в архиве',s=>{const t=s.tasks.find(t=>t.id===id);if(M.bucket(t,s)==='archive')restoreTask(s,t);else t.archivedAt=new Date().toISOString();});break;
 case 'delete-task':{const t=find(id);if(t?.seriesId||t?.repeat&&t.repeat!=='none'){openModal('Удалить повторяющуюся задачу?',`<p>${E(t.title)}</p>`,btn('delete-occurrence','Только эту',id,'secondary-button')+btn('delete-series-after','Эту и все последующие',id,'danger-button')+btn('close','Отмена'));}else deleteOccurrence(id,false);break;}
 case 'delete-occurrence':deleteOccurrence(id,false);break;
 case 'delete-series-after':deleteOccurrence(id,true);break;
 case 'restore-task':moveDialog('task',[id]);break;
 case 'move-task':moveDialog('task',[id]);break;
 case 'move-list':moveDialog('list',[id]);break;
 case 'confirm-move':confirmMove();break;
 case 'save-categories':saveCategories();break;
 case 'add-category':editCategory();break;case 'delete-category':editCategory(id);break;
 case 'category-up':case 'category-down':moveCategory(id,a==='category-up'?-1:1);break;
 case 'new-list':nameDialog('list');break;
 case 'rename-list':nameDialog('list',id);break;
 case 'list-options':listOptions(id);break;
 case 'collapse-list':change('Вид списка изменён',s=>{const l=s.lists.find(l=>l.id===id);l.collapsed=!l.collapsed;},{history:false,close:false});break;
 case 'completed':if(!id){view.showCompleted=!view.showCompleted;render();break;}change('Вид списка изменён',s=>{const l=s.lists.find(l=>l.id===id);l.showCompleted=!l.showCompleted;},{history:false,close:false});break;
 case 'archive-list':case 'delete-list':case 'restore-list':change(a==='delete-list'?'Список в недавно удалённых':'Состояние списка изменено',s=>{const l=s.lists.find(l=>l.id===id);if(a==='delete-list')l.deletedAt=new Date().toISOString();else if(a==='restore-list'){delete l.deletedAt;delete l.archivedAt;}else if(l.archivedAt)delete l.archivedAt;else l.archivedAt=new Date().toISOString();});break;
 case 'save-name':{const f=$('#name-form');if(!f.reportValidity())break;const name=f.elements.name.value.trim();if(!name)break;change('Название сохранено',s=>{const arr=f.dataset.kind==='folder'?s.folders:s.lists;let r=arr.find(x=>x.id===f.dataset.id);const props=f.dataset.kind==='folder'?{type:view.page==='diary'?'diary':'note'}:{color:f.elements.color.value,icon:f.elements.icon.value};if(r)Object.assign(r,{name,...props});else{r={id:M.uid(),name,...props};arr.push(r);if(f.dataset.kind==='list'){view.tasks=r.id;ui.catalog=false;}}});break;}
 case 'folders':view.sidebar=!view.sidebar;if(view.sidebar)renderSidebar();else $('#folder-layer')?.remove();break;
 case 'note-catalog':
  if(!persistInline())break;
  inlineDraft=null;view.noteId=null;view.selecting=false;view.selection.clear();
  rememberNoteScreen(true);render();break;
 case 'folder':inlineDraft=null;view.noteId=null;view.folder=id;rememberNoteScreen(false);view.sidebar=false;$('#folder-layer')?.remove();view.selection.clear();render();break;
 case 'new-folder':nameDialog('folder');break;
 case 'rename-folder':nameDialog('folder',id);break;
 case 'folder-options':folderOptions(id);break;
 case 'delete-folder':change('Папка удалена; записи в общем списке',s=>{s.notes.forEach(n=>{if(n.folderId===id)n.folderId='';});s.folders=s.folders.filter(f=>f.id!==id);});if(view.folder===id)view.folder='all';render();break;
 case 'note-markdown-menu':noteMarkdownMenu();break;
 case 'note-md-import':pickNoteMarkdown();break;
 case 'note-md-export':exportNoteMarkdown();break;
 case 'new-note':noteEditor();break;
 case 'note':if(activeModal==='search'){const n=note(id);if(n){if(!persistInline())break;inlineDraft=null;closeModal(true);view.page=n.type==='diary'?'diary':'notes';view.folder=n.deletedAt?'trash':n.archivedAt?'archive':n.folderId||'all';view.noteId=id;render();break;}}if(view.selecting){view.selection.has(id)?view.selection.delete(id):view.selection.add(id);render();}else noteEditor(id);break;
 case 'note-back':if(persistInline()){inlineDraft=null;view.noteId=null;render();}break;
 case 'save-note':if(persistNote())closeModal(true);break;
 case 'note-options':noteOptions(id);break;
 case 'move-note':moveDialog('note',[id]);break;
 case 'pin-note':change('Закрепление изменено',s=>{const n=s.notes.find(n=>n.id===id);n.pinned=!n.pinned;});break;
 case 'archive-note':case 'delete-note':case 'restore-note':change(a==='delete-note'?'Запись в недавно удалённых':'Запись перемещена',s=>{const n=s.notes.find(n=>n.id===id);if(a==='delete-note')n.deletedAt=new Date().toISOString();else if(a==='restore-note'){delete n.deletedAt;delete n.archivedAt;}else if(n.archivedAt)delete n.archivedAt;else n.archivedAt=new Date().toISOString();});break;
 case 'select-mode':view.selecting=!view.selecting;view.selection.clear();render();break;
 case 'bulk-options':bulkOptions();break;
 case 'bulk-move':moveDialog(id,[...view.selection]);break;
 case 'bulk-delete':case 'bulk-archive':{const ids=[...view.selection];change(a==='bulk-delete'?'Выбранные записи удалены':'Выбранные записи в архиве',s=>{(id==='note'?s.notes:s.tasks).filter(x=>ids.includes(x.id)).forEach(x=>x[a==='bulk-delete'?'deletedAt':'archivedAt']=new Date().toISOString());});view.selection.clear();render();break;}
 case 'analytics-more':view.analyticsExpanded=!view.analyticsExpanded;render();break;
 case 'chart-more':view.chartExpanded=!view.chartExpanded;render();break;
 case 'period':view.period=id;render();break;
 case 'review':reviewDialog();break;
 case 'review-date':view.page='calendar';view.date=id;render();break;
 case 'review-roll':{const ids=$$('[name=review-task]:checked').map(x=>x.value);if(!ids.length){toast('Выберите задачи');break;}change('Выбранные задачи перенесены на завтра',s=>{s.tasks.filter(t=>ids.includes(t.id)).forEach(t=>M.schedule(s,t,M.shift(view.reportDate,1),'',''));});reviewDialog();break;}
 case 'save-review':saveReview();break;
 case 'unplanned':openModal('Работа вне плана',`<form id="unplanned-form" class="form-grid">${input('Название','title','','text','required')}${input('Дата','date',view.date,'date','required')}${input('Начало','start','09:00','time','required')}${input('Окончание','end','10:00','time','required')}</form>`,btn('save-unplanned','Сохранить','','primary-button'));break;
 case 'save-unplanned':{const f=$('#unplanned-form');if(!prepareTimeForm(f))break;const d=new FormData(f);change('Факт вне плана записан',s=>{if(M.mins(d.get('end'))<=M.mins(d.get('start')))throw Error('Проверьте время');const id=M.uid();s.tasks.push({id,title:String(d.get('title')).trim(),listId:activeList(s),plans:[],sessions:[{id:M.uid(),date:d.get('date'),start:d.get('start'),end:d.get('end'),source:'manual',unplanned:true,outcome:'done'}],status:'done',done:true,history:[],color:M.color(id),createdAt:new Date().toISOString()});});break;}
 case 'save-settings':{const f=$('#settings-form');if(!prepareTimeForm(f))break;const d=new FormData(f);change('Настройки сохранены',s=>{s.settings.startHour=M.mins(d.get('startHour'))/60;s.settings.endHour=M.mins(d.get('endHour'))/60;s.settings.defaultDuration=Number(d.get('defaultDuration'));s.settings.hidediary=!d.has('showdiary');s.settings.hideanalytics=!d.has('showanalytics');});break;}
 case 'export':FlanBackup.download(S(),`flan-fact-${M.day()}.zip`);break;
 case 'export-legacy':{const old=memory.getItem(M.OLD+'.before-ux')||memory.getItem(M.OLD);if(old)download(old,'flan-fact-before-ux.json');else toast('Данных прежней версии в этом браузере нет');break;}
 case 'enable-notifications':{if(!('Notification'in window)){toast('Системные уведомления недоступны в этом браузере',true);break;}const permission=await Notification.requestPermission();if(permission==='granted')change('Уведомления разрешены',s=>s.settings.notifications=true,{history:false,close:false});else toast('Разрешение не получено. Его можно изменить в настройках браузера.',true);break;}
 case 'sync-connect':{const f=$('#settings-form'),url=f.elements.syncUrl.value.trim().replace(/\/$/,''),token=f.elements.syncToken.value.trim();try{const u=new URL(url);if(u.protocol!=='https:'&&!['localhost','127.0.0.1'].includes(u.hostname))throw Error('Используйте HTTPS');if(!token)throw Error('Введите код доступа');memory.setItem('flan-pact.sync',JSON.stringify({url,token,revision:0,connected:false}));await syncNow(true);}catch(e){toast(e.message,true);}break;}
 case 'sync-now':await syncNow();break;
 case 'sync-disconnect':if(await disablePush()){memory.removeItem('flan-pact.sync');syncStatus='Отключено';settingsDialog();}break;
 case 'sync-push':await enablePush();break;
 case 'push-disable':await disablePush();settingsDialog();break;
 case 'push-preferences':await savePushPreferences();break;
 case 'event-controls':await openEventControls(id,target.dataset.plan||find(id)?.plans[0]?.id);break;
 case 'event-done':case 'event-missed':case 'event-extend':await performEventAction(a.slice(6));break;
 case 'sync-use-local':await resolveSync('local');break;
 case 'sync-use-remote':await resolveSync('remote');break;
 case 'import-confirm':if(pendingImport){try{M.restore(pendingImport);pendingImport=null;closeModal(true);render();toast('Копия восстановлена',false,true);}catch(e){toast(e.message,true);}}break;
 }
}
let pendingImport=null;
// Quick creation stays in the visible reminders list, not the calendar.
function quickTaskRows(el){
 return el.closest('[data-quick-task-list]')||el.closest('.v2-task-content')?.querySelector('[data-quick-task-list]');
}
function quickTaskBlank(el){
 return !!quickTaskRows(el)&&!el.closest('.v2-task-head,.selection-bar,.task-row,button,a,input,select,textarea,[data-action],[contenteditable]');
}
function mountQuickTask(rows,focus=true){
 if(!quickDraft||!rows)return;
 const existing=rows.querySelector('#quick-task');if(existing){if(focus)existing.elements.title.focus();return;}
 const form=document.createElement('form');form.id='quick-task';form.className='task-row quick-task-row';
 form.innerHTML='<span class="task-check quick-task-check" aria-hidden="true"></span><input class="quick-task-title" name="title" type="text" maxlength="180" aria-label="Название новой задачи" autocomplete="off" placeholder="Новая задача">';
 const empty=rows.querySelector('.empty-state');if(empty)empty.hidden=true;
 const completed=rows.querySelector('[data-action="completed"]');
 rows.insertBefore(form,completed||null);form.elements.title.value=quickDraft.title;
 if(focus){form.elements.title.focus({preventScroll:true});form.scrollIntoView({block:'nearest'});}
}
function openQuickTask(rows){
 if(!rows||activeModal||!quickTaskAllowed(rows.dataset.quickTaskList))return;
 if(!quickDraft)quickDraft={filter:rows.dataset.quickTaskList,title:''};
 mountQuickTask(rows);
}
function finishQuickTask(commit){
 if(!quickDraft)return true;
 const draft=quickDraft,form=$('#quick-task');
 draft.title=form?.elements.title.value??draft.title;const rows=form?.parentElement;
 quickDraft=null;form?.remove();
 if(rows){const empty=rows.querySelector('.empty-state');if(empty)empty.hidden=false;}
 if(commit&&draft.title.trim()&&!quickAdd(draft.filter,draft.title)){
  quickDraft=draft;if(rows?.isConnected)mountQuickTask(rows);return false;
 }
 return true;
}
function quickClickIdentity(el){
 return {tag:el.tagName,action:el.dataset.action,id:el.dataset.id,part:el.dataset.part,page:el.dataset.page,listDrop:el.dataset.listDrop,folderDrop:el.dataset.folderDrop,href:el.getAttribute('href')};
}
function quickClickMatches(identity){
 return $$('[data-action],.nav-item[data-page],.v2-list-row[data-list-drop],.v2-list-row[data-folder-drop],a[href]').filter(el=>{const current=quickClickIdentity(el);return Object.entries(identity).every(([k,v])=>current[k]===v);});
}
document.addEventListener('keydown',e=>{
 if(!e.target.closest('#quick-task'))return;
 if(e.key==='Enter'||e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();finishQuickTask(e.key==='Enter');}
},true);
document.addEventListener('click',e=>{
 let clickTarget=e.target;
 if(Date.now()<suppressUntil){e.preventDefault();return;}
 if(quickDraft&&!clickTarget.closest('#quick-task')){
  const blank=quickTaskBlank(clickTarget),plus=clickTarget.closest('[data-action="quick-task-new"]');
  // Model changes render the list. Re-identify the clicked control so its
  // original action still executes with a live anchor (e.g. the ellipsis).
  const anchor=clickTarget.closest('[data-action],.nav-item[data-page],.v2-list-row[data-list-drop],.v2-list-row[data-folder-drop],a[href]');
  const identity=anchor?quickClickIdentity(anchor):null;
  const occurrence=identity?quickClickMatches(identity).indexOf(anchor):-1;
  if(!finishQuickTask(true)){e.preventDefault();return;}
  if(blank||plus){e.preventDefault();return;}
  if(anchor&&!anchor.isConnected&&identity)clickTarget=quickClickMatches(identity)[occurrence]||clickTarget;
 }
 if(clickTarget.closest('#quick-task'))return;
 if(clickTarget.closest('a.plan-link,.product-menu a'))return;
 const filterToggle=clickTarget.closest('[data-search-filters]');if(filterToggle){searchFiltersOpen=!searchFiltersOpen;$('.plan-search-filters').hidden=!searchFiltersOpen;filterToggle.setAttribute('aria-expanded',String(searchFiltersOpen));return;}
 const choice=clickTarget.closest('[data-pick-color],[data-pick-icon]');if(choice){const f=choice.closest('#name-form'),isColor=choice.hasAttribute('data-pick-color'),field=f.elements[isColor?'color':'icon'];field.value=isColor?choice.dataset.pickColor:choice.dataset.pickIcon;$$(`[data-pick-${isColor?'color':'icon'}]`,f).forEach(b=>b.setAttribute('aria-pressed',String(b===choice)));$$('[data-pick-icon]',f).forEach(b=>b.style.setProperty('--choice-color',f.elements.color.value));field.dispatchEvent(new Event('input',{bubbles:true}));return;}
 const result=clickTarget.closest('.search-result');if(result){searchRecent=[result.dataset.id,...searchRecent.filter(id=>id!==result.dataset.id)].slice(0,20);try{memory.setItem('plan02.searchRecent',JSON.stringify(searchRecent))}catch{}}
 if(clickTarget.matches('[data-date-field]')){openFieldDate(clickTarget);return;}
 if(Date.now()<suppressUntil){e.preventDefault();return;}if(clickTarget.matches('[data-select]'))return;
 if(clickTarget.closest('.task-list-picker')&&$('#context-menu.plan-task-picker-menu')){e.preventDefault();closeContext();return;}
 if(clickTarget.closest('.product-switch')&&$('#context-menu .product-menu')){e.preventDefault();closeContext();return;}
 if($('#context-menu')&&!clickTarget.closest('#context-menu'))closeContext();
 const b=clickTarget.closest('[data-action]');if(b){e.preventDefault();action(b.dataset.action,b.dataset.id||'',b);return;}
 // A highlighted catalog row is one hit area; explicit controls above retain priority.
 const catalogRow=clickTarget.closest('div.v2-list-row[data-list-drop],div.v2-list-row[data-folder-drop]');
 if(catalogRow){const primary=catalogRow.querySelector('.v2-list-name[data-action]');if(primary){e.preventDefault();action(primary.dataset.action,primary.dataset.id||'',primary);return;}}
 const nav=clickTarget.closest('.nav-item[data-page]');if(nav){if(!persistInline())return;if(activeModal&&!closeModal())return;const old=view.page,next=nav.dataset.page;if(['notes','diary'].includes(old))rememberNoteScreen();if(next==='calendar'){ui.combined=innerWidth>760&&combineReady&&!ui.combined;}else ui.combined=false;combineReady=false;clearTimeout(combineTimer);combineTimer=null;$('.glass-nav').classList.remove('combine-ready','combine-hint','combine-over-calendar');$('.nav-item[data-page=calendar]').title='Календарь';inlineDraft=null;view.page=next;if(next==='tasks'&&innerWidth<=760&&old!=='tasks'&&!ui.mobileTaskVisited){ui.catalog=true;ui.mobileTaskVisited=true;}if(next==='tasks'&&pref('taskDefault')!=='last')view.tasks=startTaskList();if(['notes','diary'].includes(next)){view.folder=chosenFolder(next);view.noteId=ui.notes[next]?.folder===view.folder?ui.notes[next]?.noteId||null:null;}view.sidebar=false;view.selection.clear();view.selecting=false;$('#folder-layer')?.remove();render();return;}
 if(clickTarget.classList.contains('modal-backdrop'))closeModal();
 else if(!activeModal&&quickTaskBlank(clickTarget)){e.preventDefault();openQuickTask(quickTaskRows(clickTarget));}
});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='quick-task')finishQuickTask(true);if(e.target.id==='task-form')saveTask();if(e.target.id==='session-form')saveSession();});
document.addEventListener('input',e=>{if(e.target.closest('#quick-task')&&quickDraft)quickDraft.title=e.target.value;if(e.target.matches('#name-form [name=name],#name-form [name=color],#name-form [name=icon]')){const f=e.target.form,v=$('.list-live-preview');if(v){v.innerHTML=listGlyph({color:f.elements.color.value,icon:f.elements.icon.value})+`<span>${E(f.elements.name.value||'Новый список')}</span>`;}}if(e.target.matches('[data-time-field]')){e.target.value=maskTimeInput(e.target.value);e.target.setCustomValidity('');e.target.classList.remove('validation-attempted');refreshDuration();}if(e.target.matches('#inline-note [name=body],#task-form [name=comment]'))refreshLinks(e.target);if(e.target.closest('#inline-note')){clearTimeout(inlineTimer);$('#inline-status').textContent='Сохраняю…';inlineTimer=setTimeout(persistInline,400);}if(e.target.closest('#task-form')||e.target.form?.id==='task-form'){const taskForm=e.target.form?.id==='task-form'?e.target.form:e.target.closest('#task-form');if(taskForm)taskForm.dataset.dirty='true';}if(e.target.closest('#note-form')){clearTimeout(saveTimer);$('#save-status').textContent='Сохраняю…';saveTimer=setTimeout(persistNote,400);}if(e.target.closest('.search-controls'))renderSearch();});
document.addEventListener('change',e=>{
 if(e.target.closest('#settings-form')&&e.target.name.startsWith('pref-')){savePlanPref(e.target);return;}if(e.target.closest('#settings-form')&&['startHour','endHour','defaultDuration'].includes(e.target.name)){saveCalendarSetting(e.target);return;}if(e.target.name==='local-notifications'){try{M.change('Локальные уведомления',s=>s.settings.notifications=e.target.checked,{history:false});}catch(err){toast(err.message,true);}return;}if(e.target.matches('.calendar-mode')){ui.calendarMode=mobilePlan()&&e.target.value==='three'?'day':e.target.value;view.week=ui.calendarMode==='week';render();if(ui.calendarMode==='three'&&innerWidth<=760)requestAnimationFrame(()=>{const a=$$('.multi-day');if(a.length>1)$('#calendar-scroll').scrollLeft=a[1].offsetLeft-a[0].offsetLeft;});return;}if(e.target.matches('.task-list-picker')){view.tasks=e.target.value;render();return;}refreshDuration();
 if(['showdiary','showanalytics'].includes(e.target.name)){try{M.change('Настройки меню',s=>{s.settings['hide'+e.target.name.slice(4)]=!e.target.checked;});updateNavigation();queueSync();}catch(err){e.target.checked=!e.target.checked;toast(err.message,true);}return;}

 if(e.target.name==='repeat'){const f=e.target.form,field=f.elements.repeatUntil;field.disabled=e.target.value==='none';field.required=!field.disabled;if(!field.disabled&&!field.value)openFieldDate(field);}
 if(e.target.name==='category'){if(e.target.value==='__manage'){e.target.value=e.target.dataset.previous||'none';categoryManager();}else e.target.dataset.previous=e.target.value;}if(e.target.closest('#task-form')||e.target.form?.id==='task-form'){const taskForm=e.target.form?.id==='task-form'?e.target.form:e.target.closest('#task-form');if(taskForm)taskForm.dataset.dirty='true';}
 if(e.target.name==='theme'){try{M.change('Тема изменена',s=>{s.settings.theme=e.target.value;});applyTheme();enhanceNav();queueSync();}catch(err){for(const radio of $$('.plan-theme-segment input'))radio.checked=radio.value===(S().settings.theme||'dark');toast(err.message,true);}return;}
 if(e.target.matches('[data-select]')){if(e.target.checked)view.selection.add(e.target.dataset.select);else view.selection.delete(e.target.dataset.select);render();}
 if(e.target.name==='target'&&$('#move-form'))$('#new-target').hidden=e.target.value!=='new';
 if(e.target.name==='dateOnly'&&$('#task-form'))$$('[name=start],[name=end]',$('#task-form')).forEach(el=>el.disabled=e.target.checked);
 if(e.target.closest('.search-controls'))renderSearch();
 if(e.target.id==='restore-file'){const file=e.target.files[0];if(!file)return;if(file.size>20*1024*1024){toast('Файл слишком большой',true);return;}FlanBackup.read(file).then(data=>{if(data.version===3)data=M.migrate(data);pendingImport=M.validate(data);openModal('Восстановить резервную копию?',`<p>Задач: ${data.tasks.length}. Записей: ${data.notes.length}.</p><p>Текущие данные будут заменены. Перед заменой сохраняется локальная копия; действие можно отменить.</p>`,btn('close','Отмена')+btn('import-confirm','Восстановить','','primary-button'));}).catch(e=>toast('Не удалось прочитать копию: '+e.message,true));}
});
document.addEventListener('pointerdown',()=>{document.documentElement.classList.add('pointer-ui');},true);
document.addEventListener('keydown',e=>{if(e.key==='Tab'||['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key))document.documentElement.classList.remove('pointer-ui');},true);
document.addEventListener('dragstart',e=>{const row=e.target.closest('.system-list-row[draggable=true]');if(!row)return;systemDrag=row.dataset.systemId;e.dataTransfer.setData('text/plain',systemDrag);e.dataTransfer.effectAllowed='move';},true);
document.addEventListener('dragover',e=>{if(systemDrag&&e.target.closest('.system-list-row[draggable=true]')){e.preventDefault();e.dataTransfer.dropEffect='move';}},true);
document.addEventListener('drop',e=>{const row=e.target.closest('.system-list-row[draggable=true]');if(!systemDrag||!row||!systemDraft)return;e.preventDefault();e.stopImmediatePropagation();const a=systemDraft.findIndex(x=>x.id===systemDrag),b=systemDraft.findIndex(x=>x.id===row.dataset.systemId);if(a>0&&b>0&&a!==b){const [x]=systemDraft.splice(a,1);systemDraft.splice(b,0,x);updateSystemRows();}systemDrag=null;},true);
document.addEventListener('dragend',()=>{systemDrag=null;},true);
document.addEventListener('pointerdown',e=>{if(e.target.matches('select'))e.target.dataset.pointerSelect='1';},true);
document.addEventListener('keydown',e=>{if(e.target.matches('select'))delete e.target.dataset.pointerSelect;},true);
document.addEventListener('invalid',e=>{e.target.classList.add('validation-attempted');},true);
document.addEventListener('keydown',e=>{
 if($('#context-menu')&&['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();const bs=$$('button',$('#context-menu')),i=bs.indexOf(document.activeElement);bs[e.key==='Home'?0:e.key==='End'?bs.length-1:(i+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length]?.focus();return;}
 if(activeModal==='search'&&e.target.matches('#global-search,.search-result')&&['ArrowDown','ArrowUp','Enter'].includes(e.key)){e.preventDefault();if(e.target.matches('.search-result'))searchIndex=$$('.search-result').indexOf(e.target);if(e.key==='Enter')$$('.search-result')[searchIndex]?.click();else moveSearchSelection(e.key==='ArrowDown'?1:-1);return;}
 if(e.key==='Escape'){if($('#context-menu')){closeContext();menuAnchor?.focus();return;}closeModal();view.sidebar=false;$('#folder-layer')?.remove();$$('.swipe-actions').forEach(x=>x.remove());return;}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(e.target.closest('[data-rich-note]')){richNoteLinkDialog(e.target.closest('[data-rich-note]'));}else if(e.target.matches('#dialog-title,#task-form [name=comment],#inline-note [name=title],#inline-note [name=body],#note-form [name=title],#note-form [name=body]'))linkDialog(e.target);else{searchDialog();}return;}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&!e.target.closest('input,textarea,[contenteditable]')){e.preventDefault();action('undo','',e.target);return;}
 if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){if(activeModal==='note'){e.preventDefault();if(persistNote())closeModal(true);}else if(activeModal==='task'){e.preventDefault();saveTask();}}
 if(activeModal&&e.key==='Tab'){const list=$$('button:not([disabled]),input:not([hidden]):not([disabled]),textarea,select,a[href]', $('#modal-root')).filter(el=>el.getClientRects().length);if(list.length){const first=list[0],last=list.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}}
 if(['Enter',' '].includes(e.key)&&e.target.matches('article[data-action],.task-open[data-action]')){e.preventDefault();e.target.click();}
});
window.addEventListener('pagehide',()=>{persistInline();if(activeModal==='note')persistNote();});
window.addEventListener('beforeunload',e=>{persistInline();if(activeModal==='note')persistNote();if(activeModal==='task'&&$('#task-form')?.dataset.dirty==='true'){e.preventDefault();e.returnValue='';}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)persistInline();if(document.hidden&&activeModal==='note')persistNote();if(!document.hidden){updateClock();checkReminders();}});
window.addEventListener('storage',e=>{if(e.key==='PLAN02:'+M.KEY)toast('Данные обновились в другой вкладке. Сохраните текст отдельно и обновите страницу.',true);});
/* showSwipe: modules/tasks.js */
function clearDragTargets(){$$('.drop-target,.task-drop-nest,.task-drop-before,.task-drop-after').forEach(el=>el.classList.remove('drop-target','task-drop-nest','task-drop-before','task-drop-after'));}
function stopDrag(){if(drag){clearTimeout(drag.timer);clearTimeout(drag.selectTimer);drag.highlight?.classList.remove('drag-ready');drag.preview?.remove();drag.calendarPreview?.remove();drag.sourceTrack?.classList.remove('drag-source');}drag=null;clearDragTargets();}
function readyTouchDrag(g){
 if(drag!==g||!g.el.isConnected)return;
 g.ready=true;g.highlight=g.el.closest('[data-swipe]')||g.el;g.highlight.classList.add('drag-ready');
 swipe=null;clearHoldSelection();
}
function activateDrag(g){if(drag!==g)return;g.active=true;g.preview=document.createElement('div');g.preview.className='drag-preview';g.preview.textContent=g.title;document.body.append(g.preview);g.sourceTrack=g.el.closest('[data-timeline]');g.sourceTrack?.classList.add('drag-source');try{g.el.setPointerCapture(g.pointerId);}catch(_){}positionDrag(g,g.x,g.y);}
function positionDrag(g,x,y){
 g.x=x;g.y=y;g.preview.style.left=x+12+'px';g.preview.style.top=y+12+'px';g.target=null;g.calendarPreview?.remove();g.calendarPreview=null;
 clearDragTargets();g.preview.textContent=g.title;
 const hit=document.elementFromPoint(x,y);
 if(g.kind==='list'){const l=hit?.closest('[data-list-drop]');if(l&&l.dataset.listDrop!==g.id){g.target={list:l.dataset.listDrop};l.classList.add('drop-target');}return;}
 if(g.kind==='note'){
  if(innerWidth<=760&&hit?.closest('[data-action="note-catalog"]')){
   // Keep the source mounted so the same pointer can finish the drag.
   $('.notes-columns')?.classList.add('note-catalog-open');
   rememberNoteScreen(true);saveUI();return;
  }
  const catalog=hit?.closest('.note-catalog-open > .note-folder-catalog');
  if(catalog&&innerWidth<=760){
   const rect=catalog.getBoundingClientRect();
   if(y>rect.bottom-32)catalog.scrollTop+=10;
   if(y<rect.top+32)catalog.scrollTop-=10;
  }
  const f=hit?.closest('[data-folder-drop]');if(f){g.target={folder:f.dataset.folderDrop};f.classList.add('drop-target');}return;}
 if(hit?.closest('.catalog-back')&&innerWidth<=760){ui.catalog=true;$('.v2-reminders')?.classList.add('catalog-open');return;}
 const row=hit?.closest('[data-row-drop]');
 if(row){
  // The target may never be the dragged task, a descendant, or an inactive task.
  const excluded=new Set([g.id,...descendants(S(),g.id).map(t=>t.id)]);
  const valid=el=>{const t=el&&find(el.dataset.rowDrop);return t&&!excluded.has(t.id)&&M.bucket(t)==='active';};
  const source=find(g.id);if(!valid(row)||!source||M.bucket(source)!=='active')return;
  const zone=taskDropZone(y,row.getBoundingClientRect());
  if(zone==='inside'){g.target={parent:row.dataset.rowDrop};row.classList.add('task-drop-nest');return;}
  let anchor=row,after=zone==='after';
  // If the visible next row is at a different depth, the boundary before it
  // is the real insertion position (never draw a marker before an expanded
  // subtree and then insert after the subtree).
  const next=after?row.nextElementSibling:null;
  if(next?.matches('[data-row-drop]')&&valid(next)){
   const current=find(row.dataset.rowDrop),following=find(next.dataset.rowDrop);
   if(current.parentId!==following.parentId||current.listId!==following.listId){anchor=next;after=false;}
  }
  g.target={row:anchor.dataset.rowDrop,after};
  anchor.classList.add(after?'task-drop-after':'task-drop-before');return;
 }
 const list=hit?.closest('[data-list-drop]');if(list){const l=S().lists.find(l=>l.id===list.dataset.listDrop);if(l&&M.listBucket(l)==='active'){g.target={list:l.id};list.classList.add('drop-target');}return;}
 const track=hit?.closest('[data-timeline="plan"]');
 if(!track||!(g.planId||g.fromTray||innerWidth>=1200))return;
 const rect=track.getBoundingClientRect(),from=S().settings.startHour*60,to=S().settings.endHour*60;
 const minute=Math.max(from,Math.min(to-snapStep(),Math.round(((y-rect.top)/timelineScale()+from)/snapStep())*snapStep()));
 const task=find(g.id),plan=task.plans.find(p=>p.id===g.planId);
 const length=plan?M.mins(plan.end)-M.mins(plan.start):task.duration||S().settings.defaultDuration;
 const start=g.resize&&plan?M.mins(plan.start):Math.max(from,Math.min(to-length,minute-g.offset));
 const end=g.resize?Math.min(to,Math.max(start+snapStep(),minute)):Math.min(to,start+length);
 g.target={date:track.dataset.date||view.date,start:M.clock(start),end:M.clock(end)};
 const label=`${g.target.start}–${g.target.end}`;
 g.preview.textContent=`${g.title} · ${label}`;
 g.calendarPreview=document.createElement('div');g.calendarPreview.className='calendar-drop-preview';
 g.calendarPreview.style.top=((start-from)*timelineScale())+'px';g.calendarPreview.style.height=(Math.max(15,end-start)*timelineScale())+'px';
 g.calendarPreview.style.setProperty('--card-color',task.color||M.color(task.id));
 g.calendarPreview.innerHTML=`<span>${E(g.title)}</span><strong>${label}</strong>`;
 track.append(g.calendarPreview);track.classList.add('drop-target');
 const scroll=$('#calendar-scroll'),sr=scroll.getBoundingClientRect();
 if(y>sr.bottom-40)scroll.scrollTop+=10;if(y<sr.top+40)scroll.scrollTop-=10;
}
document.addEventListener('pointerdown',e=>{
 if(activeModal||e.button>0||view.selecting||e.isPrimary===false||e.target.closest('[data-quick-note-controls],#quick-note-popover,.source-note-link,.note-create-task,.swipe-actions,input,textarea,select,[contenteditable="true"]'))return;
 const row=e.target.closest('[data-swipe]');
 const el=e.target.closest('[data-drag-task],[data-list-drag],[data-note-drag]')||row;if(!el||e.target.closest('input,a,.task-more,.note-menu,.list-actions,.task-check,.pin-control'))return;
 const kind=el.dataset.listDrag?'list':(el.dataset.noteDrag||row?.dataset.swipe==='note')?'note':'task',id=el.dataset.listDrag||el.dataset.noteDrag||el.dataset.dragTask||row?.dataset.id,record=kind==='task'?find(id):kind==='note'?note(id):S().lists.find(l=>l.id===id);
 if(!record)return;if(e.pointerType==='touch'&&row)swipe={row,x:e.clientX,y:e.clientY,id:e.pointerId};const planId=el.dataset.dragPlan||null,p=record.plans?.find(p=>p.id===planId),rect=el.getBoundingClientRect();drag={el,kind,id,planId,fromTray:el.classList.contains('unscheduled-card'),resize:!!e.target.closest('[data-resize]'),offset:p?Math.round((e.clientY-rect.top)/timelineScale()/snapStep())*snapStep():0,title:record.title||record.name||record.body.slice(0,70),pointerId:e.pointerId,touch:e.pointerType==='touch',downX:e.clientX,downY:e.clientY,x:e.clientX,y:e.clientY,active:false};const g=drag;if(g.touch)g.timer=setTimeout(()=>readyTouchDrag(g),TOUCH_PICKUP_MS);if(!g.touch&&(row||kind==='list'))g.selectTimer=setTimeout(()=>{if(drag!==g||Math.hypot(g.x-g.downX,g.y-g.downY)>8)return;stopDrag();swipe=null;suppressUntil=Date.now()+700;menuAnchor=row||el;menuAnchorRect=menuAnchor.getBoundingClientRect();if(kind==='note')noteOptions(id);else if(kind==='task')taskOptions(id);else if(kind==='list')listOptions(id);},700);
});
document.addEventListener('pointermove',e=>{
 if(swipe&&swipe.id===e.pointerId&&!drag?.active&&!drag?.ready){const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){swipe=null;stopDrag();return;}if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)*1.5){e.preventDefault();showSwipe(swipe.row);stopDrag();suppressUntil=Date.now()+600;swipe=null;return;}}
 const g=drag;if(!g||g.pointerId!==e.pointerId)return;const dist=Math.hypot(e.clientX-g.downX,e.clientY-g.downY);if(!g.active&&dist>HOLD_SLOP){if(g.touch&&!g.ready){stopDrag();return;}activateDrag(g);}if(g.active){if(dist>HOLD_SLOP)clearTimeout(g.selectTimer);e.preventDefault();positionDrag(g,e.clientX,e.clientY);}
},{passive:false});
document.addEventListener('touchmove',e=>{if(drag?.active||drag?.ready)e.preventDefault();},{passive:false});
document.addEventListener('pointerup',e=>{swipe=null;const g=drag;if(!g||g.pointerId!==e.pointerId)return;if(g.ready&&!g.active)suppressUntil=Date.now()+500;if(g.active){suppressUntil=Date.now()+500;positionDrag(g,e.clientX,e.clientY);const dest=g.target;if(dest)change(dest.parent?'Создана подзадача':dest.row?(pref('taskSort')==='manual'?'Порядок задач изменён':'Порядок задач изменён · ручная сортировка'):'Перемещено',s=>{if(g.kind==='list'){const from=s.lists.findIndex(l=>l.id===g.id),to=s.lists.findIndex(l=>l.id===dest.list);if(!!s.lists[from].pinned!==!!s.lists[to].pinned)throw Error('Сначала измените закрепление списка');s.lists.splice(to,0,s.lists.splice(from,1)[0]);}else if(g.kind==='note'){const n=s.notes.find(n=>n.id===g.id);if(dest.folder==='archive'){delete n.deletedAt;n.archivedAt=new Date().toISOString();}else if(dest.folder==='trash')n.deletedAt=new Date().toISOString();else{n.folderId=dest.folder==='all'?'':dest.folder;delete n.archivedAt;delete n.deletedAt;}}else{const t=s.tasks.find(t=>t.id===g.id);if(dest.parent||dest.row){moveTaskByRow(s,g.id,dest);}else if(dest.list){moveTree(s,t,dest.list);}else{if(M.bucket(t,s)!=='active')throw Error('Верните задачу из архива перед планированием');M.schedule(s,t,dest.date,dest.start,dest.end,{planId:g.planId});}}},{close:false});}stopDrag();});
document.addEventListener('pointercancel',()=>{swipe=null;stopDrag();});
window.addEventListener('blur',()=>{swipe=null;stopDrag();});
// Empty-track creation: tap/click = one hour, hold then drag = chosen interval.
let creation=null;
/* creationMinute: modules/calendar.js */
/* cancelCreation: modules/calendar.js */
/* paintCreation: modules/calendar.js */
/* activateCreation: modules/calendar.js */
document.addEventListener('pointerdown',e=>{
 if(creation){cancelCreation();return;}
 const track=e.target.closest('[data-timeline]');if(activeModal||e.button>0||e.isPrimary===false||!track||e.target.closest('[data-action],button,input'))return;
 const g={track,id:e.pointerId,touch:e.pointerType==='touch',x:e.clientX,y:e.clientY,active:false,moved:false};g.anchor=Math.min(S().settings.endHour*60-snapStep(),creationMinute(g,e.clientY));creation=g;if(g.touch)g.timer=setTimeout(()=>activateCreation(g),400);
});
document.addEventListener('pointermove',e=>{
 const g=creation;if(!g||g.id!==e.pointerId)return;
 const dist=Math.hypot(e.clientX-g.x,e.clientY-g.y);
 if(!g.active&&dist>8){if(g.touch){cancelCreation();return;}g.moved=true;activateCreation(g);}
 if(g.active){e.preventDefault();if(dist>8)g.moved=true;paintCreation(g,e.clientY);}
},{passive:false});
// A non-passive touch listener preserves native scrolling before the hold,
// and prevents the browser from taking over the selection after the hold.
document.addEventListener('touchmove',e=>{if(creation?.active)e.preventDefault();},{passive:false});
document.addEventListener('pointerup',e=>{
 const g=creation;if(!g||g.id!==e.pointerId)return;
 if(g.active)paintCreation(g,e.clientY);
 const start=g.active?g.start:g.anchor,end=g.active?g.end:Math.min(S().settings.endHour*60,g.anchor+S().settings.defaultDuration),track=g.track;
 cancelCreation();suppressUntil=Date.now()+500;
 if(track.dataset.timeline==='plan')taskEditor(null,{date:track.dataset.date||view.date,start:M.clock(start),end:M.clock(end)});
 else {action('unplanned','',track);const f=$('#unplanned-form');if(f){if(f.elements.date)f.elements.date.value=track.dataset.date||view.date;f.elements.start.value=M.clock(start);f.elements.end.value=M.clock(end===1440?1439:end);}}
});
document.addEventListener('pointercancel',cancelCreation);
window.addEventListener('blur',cancelCreation);
document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-swipe]')||creation?.active)e.preventDefault();});

let notified=new Set();try{notified=new Set(JSON.parse(memory.getItem('flan-pact.notified')||'[]'));}catch(_){}
let planAudio=null;document.addEventListener('pointerdown',()=>{if(pref('sound'))try{planAudio||=new (window.AudioContext||window.webkitAudioContext)();if(planAudio.state==='suspended')planAudio.resume().catch(()=>{});}catch{};});
/* localReminderSound: modules/sync.js */
/* checkReminders: modules/sync.js */
let syncStatus='Не подключено',syncBusy=false,syncTimer=null,pendingRemote=null;
let activeEvent=null,pendingEventRequest=null;
/* syncConfig: modules/sync.js */
/* pushConfig: modules/sync.js */
/* savePushConfig: modules/sync.js */
/* notificationSettings: modules/sync.js */
/* api: modules/sync.js */
/* queueSync: modules/sync.js */
/* saveSync: modules/sync.js */
/* syncConflict: modules/sync.js */
/* syncNow: modules/sync.js */
/* resolveSync: modules/sync.js */
/* selectedPushPreferences: modules/sync.js */
/* enablePush: modules/sync.js */
/* savePushPreferences: modules/sync.js */
/* disablePush: modules/sync.js */
/* openEventControls: modules/sync.js */
/* performEventAction: modules/sync.js */
/* retryPushActions: modules/sync.js */
if('serviceWorker'in navigator&&location.protocol.startsWith('http')){
 Promise.resolve().then(()=>retryPushActions()).catch(()=>{});
 navigator.serviceWorker.addEventListener('message',async e=>{if(e.data?.type==='EVENT_UPDATED'){if(activeModal==='event-controls')closeModal(true);await syncNow();}if(e.data?.type==='OPEN_EVENT')await openEventControls(e.data.taskId,e.data.planId);});
}
window.addEventListener('online',()=>{if(syncConfig().connected)syncNow();retryPushActions();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(syncConfig().connected)syncNow();retryPushActions();}});
// Rail tab: click/keyboard toggles; a directional drag commits one snap state.
let railDragClick=0;
document.addEventListener('pointerdown',e=>{
 const tab=e.target.closest('.rail-toggle');if(!tab||innerWidth<=760||e.button!==0)return;
 const start=e.clientX,expanded=ui.expanded;let dx=0;
 tab.setPointerCapture(e.pointerId);
 const move=ev=>{dx=ev.clientX-start;tab.classList.toggle('is-dragging',Math.abs(dx)>10);};
 const clean=()=>{tab.removeEventListener('pointermove',move);tab.removeEventListener('pointerup',up);tab.removeEventListener('pointercancel',clean);tab.classList.remove('is-dragging');};
 const up=ev=>{dx=ev.clientX-start;clean();if(Math.abs(dx)>14){railDragClick=Date.now()+450;const next=dx>0;if(next!==expanded){action('rail-toggle','',tab);}}};
 tab.addEventListener('pointermove',move);tab.addEventListener('pointerup',up);tab.addEventListener('pointercancel',clean);
});
document.addEventListener('click',e=>{if(e.target.closest('.rail-toggle')&&Date.now()<railDragClick){e.preventDefault();e.stopImmediatePropagation();railDragClick=0;}},true);
document.addEventListener('pointerover',e=>{if(innerWidth<=760)return;const b=e.target.closest('.nav-item[data-page=tasks]');if(b&&!ui.combined&&!combineTimer){combineTimer=setTimeout(()=>{combineReady=true;const nav=$('.glass-nav');nav?.classList.add('combine-ready');if(view.page==='calendar'&&pref('combineHint')){nav.classList.add('combine-hint');setTimeout(()=>nav.classList.remove('combine-hint'),900);}positionGlass();$('.nav-item[data-page=calendar]').title='Объединить с календарём';},300);}});
document.addEventListener('pointerover',e=>{const nav=e.target.closest('.glass-nav');if(!nav||innerWidth<=760)return;nav.classList.toggle('combine-over-calendar',!!e.target.closest('[data-page=calendar]'));if(e.target.closest('[data-page=calendar]'))nav.classList.remove('combine-hint');if(e.target.closest('.nav-item:not([data-page=calendar]):not([data-page=tasks]),.rail-search,.rail-footer,.rail-toggle')){clearTimeout(combineTimer);combineTimer=null;combineReady=false;nav.classList.remove('combine-ready','combine-hint');$('.nav-item[data-page=calendar]').title='Календарь';}});
document.addEventListener('pointerout',e=>{const nav=e.target.closest('.glass-nav');if(nav&&(!nav.contains(e.relatedTarget)||(!combineReady&&e.target.closest('.nav-item[data-page=tasks]')&&!e.relatedTarget?.closest?.('.nav-item[data-page=tasks]')))){clearTimeout(combineTimer);combineTimer=null;combineReady=false;nav.classList.remove('combine-ready','combine-hint');positionGlass();$('.nav-item[data-page=calendar]').title='Календарь';}});
/* applyCalendarSplit: modules/calendar.js */
document.addEventListener('keydown',e=>{if(e.target.matches('.split-handle')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const w=e.target.closest('.calendar-workspace');const current=$('.calendar-shell',w).getBoundingClientRect().width/w.clientWidth*100;applyCalendarSplit(current+(e.key==='ArrowLeft'?-3:3),e.target);saveUI();}});
document.addEventListener('pointerdown',e=>{const h=e.target.closest('.split-handle');if(!h)return;e.preventDefault();h.setPointerCapture(e.pointerId);const workspace=h.closest('.calendar-workspace');const startOffset=e.clientX-h.getBoundingClientRect().left;const move=ev=>{const box=workspace.getBoundingClientRect();applyCalendarSplit((ev.clientX-box.left+workspace.scrollLeft-startOffset)/workspace.clientWidth*100,h);};h.addEventListener('pointermove',move);h.addEventListener('pointerup',()=>{h.removeEventListener('pointermove',move);saveUI();},{once:true});});
document.addEventListener('contextmenu',e=>{const row=e.target.closest('[data-quick-note-id],a.plan-link,[data-swipe],[data-list-drop],[data-folder-drop],.event-card,.week-event,.unscheduled-card');if(!row)return;e.preventDefault();showContextForTarget(row);});
document.addEventListener('scroll',e=>{if(e.target.id==='calendar-scroll'){refreshCalendarClip();ui.scrolls.calendar=e.target.scrollTop;ui.scrolls.calendarX=e.target.scrollLeft;saveUI();}else if(e.target.matches?.('.v2-rows,.notes-list,.notes-content,.notes-folders-column')){for(const sel of ['.v2-rows','.notes-list','.notes-content','.notes-folders-column'])if(e.target.matches(sel))ui.scrolls[noteScrollKey(sel)]=e.target.scrollTop;saveUI();}},true);
if(!pref('restoreContext')){view.page='calendar';view.date=M.day();ui.combined=false;}if((view.page==='diary'&&S().settings.hidediary)||(view.page==='analytics'&&S().settings.hideanalytics))view.page='calendar';if(pref('startMode')!=='last'){ui.calendarMode=pref('startMode');view.week=ui.calendarMode==='week';}if(pref('railStart')!=='last')ui.expanded=pref('railStart')==='expanded';if(!pref('rememberSplit'))ui.split=65;view.showCompleted=!!pref('completedDefault');if(view.page==='tasks')view.tasks=startTaskList();if(['notes','diary'].includes(view.page)){const folder=chosenFolder(view.page);if(folder!==view.folder)view.noteId=null;view.folder=folder;}if(pref('startScroll')==='now'&&view.page==='calendar'){view.date=M.day();delete ui.scrolls.calendar;}document.body.classList.add('glass-boot');ensureDayReports();render();positionGlass();observeGlassGeometry();requestAnimationFrame(()=>{positionGlass();void getComputedStyle($('.glass-nav'),'::before').width;document.body.classList.remove('glass-boot');});if(view.page==='calendar'){if(ui.scrolls.calendar!=null){$('#calendar-scroll').scrollTop=ui.scrolls.calendar;$('#calendar-scroll').scrollLeft=ui.scrolls.calendarX||0;}else if(view.date===M.day())nowScroll();}setInterval(updateClock,1000);setInterval(checkReminders,15000);makeLocalBackup();setInterval(makeLocalBackup,60000);setInterval(()=>{if(syncConfig().connected&&!activeModal)syncNow();},15000);
const route=new URLSearchParams(location.search);if(route.has('event'))openEventControls(route.get('event'),route.get('plan'));else if(syncConfig().connected)syncNow();
if(M.loadError)toast('Ошибка чтения данных: '+M.loadError,true);
})();

  initTicker();
  initToolbar();
}
