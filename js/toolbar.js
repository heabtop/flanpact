export function initToolbar() {

// Keep header actions aligned with the actual row edge on systems with classic scrollbars.
(()=>{let observed=null;const ro=new ResizeObserver(sync);function sync(){const rows=document.querySelector('.v2-task-content .v2-rows');if(rows!==observed){if(observed)ro.unobserve(observed);observed=rows;if(rows)ro.observe(rows);}if(rows){const host=rows.closest('.v2-task-content');const width=rows.offsetWidth-rows.clientWidth;const value=Math.max(0,width)+'px';if(host.style.getPropertyValue('--task-scrollbar-width')!==value)host.style.setProperty('--task-scrollbar-width',value);}}const main=document.querySelector('#main');if(main)new MutationObserver(sync).observe(main,{childList:true,subtree:true});sync();})();

}
