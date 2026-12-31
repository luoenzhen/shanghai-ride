// Runs in the page (see README): rides blindly into things and watches the pedestrians.
(async()=>{const g=__game,s=g.S,b=s.bike,w=b.w,out={places:0,rideSteps:0,falls:0,riderThroughWall:0,pedSamples:0,pedOnRoad:0,pedThroughWall:0,where:[]};
let sd=7;const key=(c,d)=>dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,key:c.slice(-1).toLowerCase(),bubbles:true}));const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
for(const pl of ['nanjing','jingan','wukang','yuyuan','hengshan']){try{await g.goPlace(pl)}catch(e){}await g.settle?.();out.places++;let pf=false,last=new Map();
 for(let k=0;k<1500;k++){if(k%25===0){const t=rnd();key('KeyW',true);key('ShiftLeft',rnd()<.6);key('KeyA',t<.33);key('KeyD',t>.67);}
  const x=b.x,z=b.z,st0=b.mode;g.tick(1/30);g.frameInc();out.rideSteps++;out.metres=(out.metres||0)+Math.min(2,Math.hypot(b.x-x,b.z-z));out.top=Math.max(out.top||0,b.v);const mv=Math.hypot(b.x-x,b.z-z);if(mv<2&&w.cross(x,z,b.x,b.z)){out.riderThroughWall++;out.where.push([pl,+b.x.toFixed(1),+b.z.toFixed(1),b.mode])}if(b.mode==='fall'&&st0!=='fall')out.falls++;
  if(k%6===0)for(const p of s.peds.list){if(p.x===undefined)continue;if(p.lead)out.companionSamples=(out.companionSamples||0)+1;if(p.gap>1)out.straying=(out.straying||0)+1;const o=last.get(p);out.pedSamples++;if(s.ground.kindAt(p.x,p.z)===0)out.pedOnRoad++;if(o&&Math.hypot(p.x-o[0],p.z-o[1])<1.5&&w.cross(o[0],o[1],p.x,p.z))out.pedThroughWall++;last.set(p,[p.x,p.z])}
 }}
out.where=out.where.slice(0,6);return out})()
