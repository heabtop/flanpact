/* Note-to-task links store only the stable note ID, never a folder or URL. */
export const noteNavGlyph='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><path d="m9 15 2.5-.5L20 6a2 2 0 0 0-2.8-2.8l-8.5 8.5L8 14z"/></svg>';
export const newNoteGlyph='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>';
export function noteTaskDraft(n){
 if(!n||n.type!=='note'||n.deletedAt||typeof n.id!=='string'||!n.id)return null;
 const body=String(n.body||'');
 const title=String(n.title||'').trim()||body.split('\n').find(line=>line.trim())?.trim()||'Без названия';
 return {sourceNoteId:n.id,title:title.replace(/\s*\n\s*/g,' ').slice(0,180),comment:body};
}
export function sourceNoteButton(ctx,t,placement='row'){
 if(typeof t?.sourceNoteId!=='string'||!t.sourceNoteId)return '';
 return `<button type="button" class="source-note-link source-note-${placement}" data-action="open-source-note" data-id="${ctx.E(t.id)}" aria-label="Перейти к исходной заметке" title="Перейти к исходной заметке">${noteNavGlyph}</button>`;
}
