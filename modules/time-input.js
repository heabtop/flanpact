/* FlanPact — shorthand time entry, adapted from CRM. Empty is optional in PLAN. */
export function normalizeTimeInput(value, allowMidnight=false){
 const v=String(value??'').trim();
 if(!v)return '';
 let h,m;
 if(/^\d{1,2}$/.test(v)){h=v;m='00';}
 else if(/^\d{3,4}$/.test(v)){h=v.slice(0,-2);m=v.slice(-2);}
 else if(/^\d{1,2}:\d{0,2}$/.test(v)){[h,m]=v.split(':');m=m.padStart(2,'0');}
 else return null;
 if(allowMidnight&&+h===24&&+m===0)return '24:00';
 return +h<24&&+m<60?h.padStart(2,'0')+':'+m.padStart(2,'0'):null;
}
export function maskTimeInput(value){
 const v=String(value??'').replace(/[^0-9:]/g,'');
 return /^\d{4}$/.test(v)?v.slice(0,2)+':'+v.slice(2):v;
}
export function normalizeTimeField(el){
 const value=normalizeTimeInput(el.value,el.name==='endHour');
 if(value===null){el.setCustomValidity('Укажите корректное время (например, 09:00).');el.classList.add('validation-attempted');return false;}
 el.value=value;
 if(value)el.setCustomValidity('');
 return el.validity.valid;
}
export function prepareTimeForm(form){
 if(!form)return false;
 for(const el of form.querySelectorAll('[data-time-field]:not(:disabled)'))normalizeTimeField(el);
 return form.reportValidity();
}
