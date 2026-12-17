// Mobile overlays own the entire outside gesture, not just its final click.
// A new physical tap may interact normally; a compatibility click from a
// dismissed overlay must never reach the layer that was beneath it.
export function installMobileOverlayGuard(eventTarget,{isMobile,getTop,now=()=>Date.now()}){
 let gesture=null,suppressUntil=0;
 const options={capture:true,passive:false};
 const stop=e=>{if(e.cancelable)e.preventDefault();e.stopImmediatePropagation();};
 const enabled=()=>{if(isMobile())return true;gesture=null;suppressUntil=0;return false;};
 const outside=(top,e)=>top&&!top.element.contains(e.target);
 const pending=()=>now()<suppressUntil;
 const point=e=>e.changedTouches?.[0]||e.touches?.[0]||e;
 const begin=(e,top)=>{
  const p=point(e);
  gesture={element:top.element,x:p.clientX,y:p.clientY,moved:false,pointerId:e.pointerId};
  stop(e);
 };
 const move=e=>{
  const p=point(e);
  if(e.touches?.length>1||Math.hypot(p.clientX-gesture.x,p.clientY-gesture.y)>12)gesture.moved=true;
  stop(e);
 };
 const finish=(e,cancel=false)=>{
  const g=gesture;
  if(!g)return;
  move(e);gesture=null;suppressUntil=now()+800;
  const top=getTop();
  if(!cancel&&!g.moved&&top?.element===g.element)top.dismiss();
 };
 const on=(type,fn)=>eventTarget.addEventListener(type,fn,options);
 on('pointerdown',e=>{
  if(!enabled())return;
  if(gesture){if(e.pointerId!==gesture.pointerId&&gesture.pointerId!==undefined)gesture.moved=true;stop(e);return;}
  suppressUntil=0;
  const top=getTop();
  if(outside(top,e)){begin(e,top);if(e.isPrimary===false||e.button>0)gesture.moved=true;}
 });
 on('pointermove',e=>{if(enabled()&&gesture)move(e);});
 on('pointerup',e=>{
  if(!enabled())return;
  if(gesture){if(e.pointerId!==gesture.pointerId&&gesture.pointerId!==undefined){gesture.moved=true;stop(e);return;}finish(e);}
  else if(pending()||outside(getTop(),e)){stop(e);suppressUntil=now()+800;}
 });
 on('pointercancel',e=>{if(enabled()&&gesture)finish(e,true);});
 on('touchstart',e=>{
  if(!enabled())return;
  if(gesture){if(e.touches.length>1)gesture.moved=true;stop(e);return;}
  suppressUntil=0;
  const top=getTop();
  if(outside(top,e)){begin(e,top);if(e.touches.length>1)gesture.moved=true;}
 });
 on('touchmove',e=>{if(enabled()&&gesture)move(e);});
 on('touchend',e=>{if(!enabled())return;if(gesture){if(e.touches.length)gesture.moved=true;finish(e);}else if(pending()||outside(getTop(),e)){stop(e);suppressUntil=now()+800;}});
 on('touchcancel',e=>{if(enabled()&&gesture)finish(e,true);});
 on('click',e=>{
  if(!enabled())return;
  if(gesture){finish(e);return;}
  if(pending()){stop(e);return;}
  const top=getTop();if(outside(top,e)){stop(e);suppressUntil=now()+800;top.dismiss();}
 });
 for(const type of ['contextmenu','wheel'])on(type,e=>{if(enabled()&&(gesture||pending()||outside(getTop(),e)))stop(e);});
}
