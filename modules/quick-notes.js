import { sourceNoteButton, newNoteGlyph } from './note-task.js';
/* Quick task notes: independent journal entries, explicit copies and daily reports. */
export const QUICK_NOTE_LIMIT=12000;
export function taskQuickNotes(t){
 return Array.isArray(t?.quickNotes)?t.quickNotes.filter(n=>n&&typeof n.text==='string'&&typeof n.id==='string'&&typeof n.createdAt==='string'&&typeof n.day==='string'&&typeof n.time==='string'):[];
}
export function localQuickStamp(date=new Date()){
 const day=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0');
 return {createdAt:date.toISOString(),day,time:String(date.getHours()).padStart(2,'0')+':'+String(date.getMinutes()).padStart(2,'0')};
}
export function quickDateLabel(day){return String(day||'').split('-').reverse().join('.');}
export function changeQuickNote(s,M,taskId,noteId,text,now=new Date()){
 const t=s.tasks.find(t=>t.id===taskId);if(!t||M.bucket(t,s)==='trash')throw Error('Задача недоступна');
 const value=String(text??'').trim();
 if(!value)throw Error('Введите текст заметки');
 if(value.length>QUICK_NOTE_LIMIT)throw Error('Заметка слишком длинная');
 t.quickNotes ||= [];
 if(noteId){const n=t.quickNotes.find(n=>n.id===noteId);if(!n)throw Error('Заметка не найдена');n.text=value;n.editedAt=now.toISOString();return n;}
 const n={id:M.uid(),text:value,...localQuickStamp(now)};t.quickNotes.push(n);return n;
}
export function removeQuickNote(s,taskId,noteId){
 const t=s.tasks.find(t=>t.id===taskId);if(!t||!taskQuickNotes(t).some(n=>n.id===noteId))throw Error('Заметка не найдена');
 t.quickNotes=t.quickNotes.filter(n=>n.id!==noteId);
}
function generatedFolder(s,M,type,name,source){
 let folder=s.folders.find(f=>f.type===type&&!f.deletedAt&&!f.archivedAt&&f.source===source)
   ||s.folders.find(f=>f.type===type&&!f.deletedAt&&!f.archivedAt&&f.name===name);
 if(!folder){folder={id:M.uid(),type,name,source};s.folders.push(folder);}
 return folder;
}
export function copyTaskQuickNote(s,M,taskId,noteId,now=new Date()){
 const t=s.tasks.find(t=>t.id===taskId),n=taskQuickNotes(t).find(n=>n.id===noteId);if(!n)throw Error('Заметка не найдена');
 const f=generatedFolder(s,M,'note','Заметки из задач','task-quick-notes');
 const record={id:M.uid(),type:'note',folderId:f.id,title:t.title,body:n.text,date:n.day,createdAt:now.toISOString(),source:'task-quick-note-copy',sourceTaskId:t.id,sourceQuickNoteId:n.id};
 s.notes.push(record);return record;
}
function reportGroups(s,today){
 const days=new Map();
 for(const t of s.tasks)for(const n of taskQuickNotes(t)){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(n.day)||n.day>=today)continue;
  if(!days.has(n.day))days.set(n.day,[]);
  days.get(n.day).push({taskId:t.id,title:t.title,note:n});
 }
 return days;
}
function reportText(entries){
 const groups=new Map();
 for(const e of [...entries].sort((a,b)=>a.note.createdAt.localeCompare(b.note.createdAt))){if(!groups.has(e.taskId))groups.set(e.taskId,{title:e.title,notes:[]});groups.get(e.taskId).notes.push(e.note);}
 return [...groups.values()].map(g=>g.title+'\n'+g.notes.map(n=>n.time+' — '+n.text).join('\n\n')).join('\n\n────────────────\n\n');
}
export function dayReportChanges(s,today){
 if(s.settings.planPrefs?.dayReports===false)return [];
 const generated=new Set(Array.isArray(s.settings.taskReportDays)?s.settings.taskReportDays:[]);
 const changes=[];
 for(const [day,entries] of reportGroups(s,today)){
  const existing=s.notes.find(n=>n.type==='diary'&&n.source==='task-day-report'&&n.date===day);
  const body=reportText(entries);
  if(!existing&&!generated.has(day))changes.push({day,body});
 }
 return changes;
}
export function generateTaskDayReports(s,M,today=M.day(),now=new Date()){
 const changes=dayReportChanges(s,today);
 for(const ch of changes){
  const f=generatedFolder(s,M,'diary','Отчеты дня','task-day-reports');
  s.notes.push({id:M.uid(),type:'diary',folderId:f.id,title:'Отчёт за '+quickDateLabel(ch.day),body:ch.body,date:ch.day,createdAt:now.toISOString(),source:'task-day-report'});
  s.settings.taskReportDays=[...new Set([...(Array.isArray(s.settings.taskReportDays)?s.settings.taskReportDays:[]),ch.day])];
 }
 return changes.length;
}
// Calendar: source navigation is independent from today's quick-note preference.
export function quickNoteControls(ctx,t,date){
 const source=sourceNoteButton(ctx,t,'calendar');
 const visibility=ctx.pref('quickNoteVisibility');
 const quick=innerWidth>760&&!document.documentElement.hasAttribute('data-plan-phone')&&date===ctx.M.day()&&!t.deletedAt&&ctx.M.bucket(t)!=='trash'&&visibility!=='hidden';
 if(!source&&!quick)return '';
 const count=quick?taskQuickNotes(t).length:0,id=ctx.E(t.id);
 return `<span class="quick-note-controls" data-quick-note-controls data-visibility="${quick&&visibility==='always'?'always':'hover'}">${source}${quick?(count?`<button type="button" class="quick-note-count" data-action="quick-note-log" data-id="${id}" data-note-day="${date}" aria-label="Быстрые заметки: ${count}" title="Открыть журнал заметок">${count}</button>`:'')+`<button type="button" class="quick-note-add" data-action="quick-note-add" data-id="${id}" data-note-day="${date}" aria-label="Быстрая заметка" title="Создать быструю заметку">${newNoteGlyph}</button>`:''}</span>`;
}
export function quickNoteJournal(ctx,t,open=false){
 if(!t)return '';
 const entries=[...taskQuickNotes(t)].sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
 const canAdd=!t.deletedAt&&ctx.M.bucket?.(t)!=='trash';
 if(!canAdd&&!entries.length)return '';
 return `<section id="task-quick-journal-wrap" class="task-quick-journal-wrap span-2"><details id="task-quick-notes" class="task-quick-journal" ${open?'open':''}><summary class="task-advanced-summary"><span>Быстрые заметки${entries.length?` <span class="quick-note-total">${entries.length}</span>`:''}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></summary><div class="quick-note-items">${entries.map(n=>`<div class="quick-note-entry" data-quick-note-id="${ctx.E(n.id)}" data-id="${ctx.E(t.id)}" tabindex="0"><div class="quick-note-text">${ctx.E(n.text)}</div><div class="quick-note-info"><time datetime="${ctx.E(n.createdAt)}"><span>${ctx.E(n.time)}</span><span>${ctx.E(quickDateLabel(n.day))}</span></time><button type="button" class="quick-note-more" data-action="quick-note-menu" data-id="${ctx.E(t.id)}" data-note-id="${ctx.E(n.id)}" aria-label="Действия с заметкой" title="Действия с заметкой">···</button></div></div>`).join('')}</div></details>${canAdd?`<button type="button" class="quick-journal-add quiet-button" data-action="quick-note-add-from-task" data-id="${ctx.E(t.id)}" aria-label="Добавить быструю заметку" title="Добавить быструю заметку"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>`:''}</section>`;
}
