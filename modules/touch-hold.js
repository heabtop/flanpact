// One touch gesture: 400 ms pickup feedback, 1400 ms stationary context hold.
// Native mobile context menus must not race the application's own timer.
export const TOUCH_PICKUP_MS=400;
export const TOUCH_CONTEXT_MS=1400;
export const HOLD_SLOP=8;

export function installTouchHold(eventTarget,{getTarget,canStart,openContext,clearSelection,isCoarse=()=>globalThis.matchMedia?.('(any-pointer:coarse)').matches===true,now=()=>Date.now(),schedule=setTimeout,cancel=clearTimeout}){
 let hold=null,recent=null,blockUntil=0;
 const options={capture:true,passive:false};
 const on=(type,fn)=>eventTarget.addEventListener(type,fn,options);
 const stop=e=>{if(e.cancelable)e.preventDefault();e.stopImmediatePropagation();};
 const clearTimer=()=>{if(hold?.timer!=null){cancel(hold.timer);hold.timer=null;}};
 const end=()=>{
  if(!hold)return;
  clearTimer();
  recent={target:hold.target,until:now()+800};
  if(hold.opened)blockUntil=now()+800;
  hold=null;
 };
 const same=e=>hold&&e.pointerId===hold.id;
 on('pointerdown',e=>{
  if(hold?.opened){stop(e);return;}
  end();recent=null;blockUntil=0;
  if(e.pointerType!=='touch'||e.isPrimary===false||e.button>0)return;
  const target=getTarget(e.target);
  if(!target||!canStart(target,e.target))return;
  const g=hold={target,id:e.pointerId,x:e.clientX,y:e.clientY,timer:null,opened:false};
  g.timer=schedule(()=>{
   if(hold!==g||!target.isConnected||!canStart(target,target))return;
   g.timer=null;
   clearSelection();
   // An open menu owns the remainder of this same physical touch.
   g.opened=true;
   openContext(target);
   clearSelection();
  },TOUCH_CONTEXT_MS);
 });
 on('pointermove',e=>{
  if(!same(e))return;
  if(hold.opened){stop(e);return;}
  if(Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>HOLD_SLOP)clearTimer();
 });
 on('pointerup',e=>{
  if(same(e)){const opened=hold.opened;end();if(opened)stop(e);}
  else if(blockUntil>now())stop(e);
 });
 on('pointercancel',e=>{
  if(same(e)){const opened=hold.opened;end();if(opened)stop(e);}
 });
 on('touchend',e=>{
  if(hold?.opened){stop(e);if(!e.touches?.length)end();}
  else if(blockUntil>now())stop(e);
 });
 on('touchcancel',e=>{if(hold){const opened=hold.opened;end();if(opened)stop(e);}});
 on('click',e=>{if(hold?.opened||blockUntil>now())stop(e);});
 on('contextmenu',e=>{
  const target=getTarget(e.target);
  const related=target&&(hold?.target===target||(recent?.target===target&&recent.until>now()));
  if(hold?.opened||blockUntil>now()||related||((target||e.target.closest?.('#context-menu'))&&(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents))){
   stop(e);clearSelection();
  }
 });
 on('selectstart',e=>{
  // Do not interfere with text entry or selecting actual note content.
  if((hold||recent?.until>now()||isCoarse())&&(getTarget(e.target)||e.target.closest?.('#context-menu')))stop(e);
 });
 on('blur',end);
}
