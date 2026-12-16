// Static, shop-authored document. Keep all user input outside the HTML source.
export default String.raw`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>NORP · WarmTone | Manifold readings</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#edf1f3;color:#182832;font:14px -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;--accent:#075e62;--line:#d6e0e5;--muted:#526471}button,select,input,textarea{font:inherit;color:inherit}button,select{cursor:pointer;border:1px solid var(--line);background:white;border-radius:7px;font-weight:600;padding:9px 12px}button:hover,select:hover{background:#ecf5f5;border-color:#96bfc0}button:active{transform:translateY(1px)}button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #13b59b}button.on{color:#fff;background:var(--accent);border-color:var(--accent)}header{display:flex;height:66px;background:#15242e;color:white;align-items:center;gap:16px;padding:0 22px}header b{font-size:17px;letter-spacing:1.5px}header strong{font-size:19px;letter-spacing:-.5px}header small{color:#bfced3;font-size:13px}header i{height:25px;width:1px;background:#49606c}header button{background:#253944;color:#e7f0f2;border-color:#455a64;font-size:13px}header button:hover{background:#34505c}.brand{display:flex;align-items:center;gap:9px}.record{height:34px;width:34px;border-radius:50%;background:radial-gradient(circle,#17242e 1px,#ff814b 2px 6px,transparent 7px),repeating-radial-gradient(circle,#cdd6d9 0 1px,transparent 1.6px 3.4px);border:1px solid white}.push{margin-left:auto}main{display:grid;grid-template-columns:minmax(0,1fr) 356px;height:calc(100dvh - 66px)}section{display:flex;min-height:0;flex-direction:column;min-width:0}nav,.foot{display:flex;align-items:center;gap:6px;padding:12px 16px;background:#fff;border-bottom:1px solid var(--line);overflow:auto;flex-shrink:0;white-space:nowrap}nav button,nav select{font-size:13px;padding:9px 11px;border-color:transparent;background:#edf2f4}nav select{max-width:160px}#stage{flex:1;position:relative;min-height:0;overflow:hidden;background:radial-gradient(ellipse at center,#fbfcfd88,#e5ecefa6),radial-gradient(#b2c3cf 1px,transparent 1px);background-size:100% 100%,19px 19px;user-select:none;-webkit-user-select:none}#stage canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab;outline-offset:-3px}#stage canvas:active{cursor:grabbing}.tools,.badge,.viewname,.direction{position:absolute;display:flex;align-items:center;gap:5px}.viewname{top:15px;left:18px;pointer-events:none;color:#44596a}.caps,.viewname,h4{font:600 11px ui-monospace,Menlo,monospace;letter-spacing:1.3px;text-transform:uppercase}h4{margin:21px 0 9px;color:#526574}.tools{right:14px;bottom:15px;box-shadow:0 2px 8px #172e3b10;border-radius:8px;background:white;padding:3px}.tools button{padding:6px 10px;border:0;font-size:17px}.tools #fit{font-size:13px}.tools output{font:12px monospace;min-width:40px;text-align:center}.badge{bottom:18px;left:17px;pointer-events:none;font-size:12px;font-weight:600;color:#704624;background:#fff3e4;padding:7px 9px;border:1px solid #eedac0;border-radius:6px}.direction{right:15px;top:11px}.direction select{font-size:12px;padding:6px}.foot{border-top:1px solid var(--line);border-bottom:none;justify-content:space-between;gap:14px;font-size:12px;color:var(--muted);min-height:49px}.foot label{font-weight:600;display:flex;align-items:center;gap:4px}.foot input{accent-color:var(--accent)}aside{background:#fff;border-left:1px solid var(--line);overflow-y:auto;padding:23px 21px 30px}h1,h2,p{margin:0}h1{font-size:24px;letter-spacing:-.7px;margin:7px 0 10px}h2{font-size:18px;letter-spacing:-.4px}p{line-height:1.5;color:#475b68;font-size:14px}.caps{color:#0a706d}button.row{display:flex;width:100%;text-align:left;gap:11px;align-items:center;margin:7px 0;padding:12px 11px}.row span:nth-child(2){flex:1}.row small{display:block;font-size:12px;font-weight:400;color:var(--muted);line-height:1.4;margin-top:3px}.row em{font:18px Arial;color:#58717d}.num{display:grid;place-items:center;border-radius:6px;width:36px;height:36px;background:#e7f2f2;color:#075e62;font:700 12px ui-monospace,monospace}.row.chosen{border-color:#128581;background:#eff9f8}.hint{border-left:3px solid #ee8c43;background:#fff6ea;padding:11px 12px;margin:17px 0 14px;color:#714329;font-size:13px;line-height:1.5}.hint b{display:block;margin-bottom:3px}hr{border:0;border-top:1px solid var(--line);margin:18px 0}.mini,details p{font-size:12px;color:var(--muted);line-height:1.52}summary{font-weight:600;cursor:pointer;padding:10px 0}a{color:var(--accent)}.wide{width:100%;margin:7px 0;font-size:13px;padding:10px}dialog{width:min(700px,94vw);color:inherit;border:0;border-radius:14px;padding:22px;box-shadow:0 18px 55px #17232a44;max-height:90dvh}dialog::backdrop{background:#0c1b28a6}.line{display:flex;align-items:center;gap:10px;flex-wrap:wrap}input:not([type=checkbox]),textarea{border:1px solid #c7d5dc;padding:9px;border-radius:5px;min-width:0;width:100%;font-size:13px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0}dialog label{font:600 12px system-ui;color:#41545e}dialog input,textarea{display:block;margin-top:5px;font-weight:400}dialog p{margin:10px 0}dialog h4{margin:18px 0 5px}.common{padding:10px 0 0}.common p{font-size:12px}#saved{font-size:12px;color:var(--accent)}[hidden]{display:none!important}
@media(max-width:1100px){main{grid-template-columns:minmax(0,1fr) 310px}aside{padding:18px 15px}nav{padding:10px}nav button,nav select{font-size:12px;padding:9px}.foot{flex-wrap:wrap;gap:4px 12px}.foot span{flex-basis:100%}header small{display:none}.badge{font-size:11px;max-width:45%}}
@media(max-width:840px){header{height:54px;padding:0 12px;gap:10px}header b{font-size:14px}header strong{font-size:16px}.record{width:26px;height:26px}header button{padding:7px;font-size:12px}main{display:block;height:auto}section{height:66dvh;min-height:420px}aside{border-top:1px solid var(--line);overflow:visible;padding:18px}.foot{padding:8px 12px}.badge{bottom:11px;left:9px;max-width:46%;font-size:10px}.tools{bottom:10px;right:9px}.tools button{padding:5px 8px}.viewname{font-size:10px;letter-spacing:.5px;top:17px;left:10px}.direction{top:9px;right:9px}nav{flex-wrap:wrap;gap:4px;padding:6px 8px}nav button,nav select{padding:7px;font-size:12px}aside h1{font-size:22px}#export{display:none}.foot span{font-size:11px}}
@media(max-width:470px){header .brand,header i{display:none}header{gap:6px;padding:0 8px}header strong{font-size:15px}.foot{gap:3px 6px} .badge{max-width:41%}.tools button{padding:5px 6px}}

#trace{width:min(1020px,96vw);padding:24px;max-height:94dvh}
#trace .line{justify-content:space-between}#trace h2{font-size:24px;margin-top:5px}
#trace .layout{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:24px;margin:18px 0 12px}
#trace .pick{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 12px}
#trace .pick button{font-weight:700;padding:11px 4px}
#trace button.active{background:var(--ink);color:white;border-color:var(--ink)}
#trace .screen{position:relative;isolation:isolate;background:#838383;border-radius:6px;overflow:hidden;}
#trace img{width:100%;display:block}
#trace .screen button{position:absolute;padding:0;border:2px solid white;box-shadow:0 0 0 2px #1119;background:#ffffff0e;border-radius:3px}
#trace .screen .active{box-shadow:0 0 0 4px var(--ink),0 0 0 999px #10222b55;background:transparent;z-index:1}
#trace .screen button:focus-visible{outline:3px solid #ffc62a;outline-offset:4px}
#trace .switch{display:flex;padding:4px;gap:4px;background:#edf2f4;border-radius:7px}
#trace .switch button{flex:1;font-size:12px;border-color:transparent;background:transparent}
#trace .switch button[aria-pressed=true]{color:var(--accent);background:white;box-shadow:0 1px 3px #10222b20}
#trace h3{font-size:20px;margin:7px 0}
#trace .hint{margin:9px 0 11px}
#trace #bound{padding:0 0 0 12px;border-left:4px solid var(--ink);margin:2px 0 15px}
#trace .mini{font-size:12px;margin:7px 0}
#trace .mini strong{color:#234456}#trace .meta{border-top:1px solid var(--line);padding-top:6px}
#trace summary{color:var(--accent)}
#trace select{font-size:13px;padding:6px}
#trace .wide{margin:4px 0}#trace #observed{overflow-wrap:anywhere}
#trace .request{background:#eef4f6;padding:12px;border-radius:7px;user-select:text}
#traceBtn{color:#065e5e;background:#dbf2ef;border-color:#b3d9d5}
@media(max-width:800px){#trace{padding:15px} #trace .layout{grid-template-columns:1fr;gap:10px;margin:13px 0 10px}#trace h2{font-size:19px}#trace .pick{margin-bottom:8px}#trace .pick button{padding:8px 3px}#trace .switch button{padding:8px 1px}#trace .line{gap:3px}#trace #bound{margin-bottom:8px}}
</style></head>
<body><header><div class="brand"><div class="record"></div><b>NORP</b></div><i></i><strong>WarmTone</strong><small>Maintenance model</small><button class="push" id="export">Save view</button><button id="log">Field notes</button><button id="info">Guide</button></header>
<main><section><nav id="nav"><button id="traceBtn">Thermocouples</button><button data-v="all">Overview</button><button data-v="man">Press top</button><button data-v="barrel">Barrel</button><button data-v="port">Mould elbows</button><select aria-label="Other assemblies" id="more"><option value="">Assemblies</option><option value="cart">Pre-plasticizer</option><option value="press">Hydraulic press</option><option value="trim">Trimmer & stackers</option><option value="hmi">Controls</option></select></nav>
<div id="stage"><canvas id="scene" tabindex="0" aria-label="WarmTone 3D model. Use arrow keys to orbit, plus and minus to zoom, and Home to reset."></canvas><div class="viewname" id="viewname"></div><div class="direction"><select id="angle" aria-label="Camera direction"><option value="">View angle</option><option value="default">Default angle</option><option value="0">Operator side</option><option value="1">Trimmer side</option><option value="2">Rear</option><option value="3">Hopper side</option><option value="4">From above</option><option value="5">From below</option></select></div>
<div class="badge" id="badge"></div><div class="tools"><button id="minus" aria-label="Zoom out">−</button><output id="mag">100%</output><button id="plus" aria-label="Zoom in">+</button><button id="fit">Reset view</button></div></div>
<div class="foot"><span>Drag to orbit · Scroll or pinch to zoom · Shift + drag to pan</span><label><input type="checkbox" id="labels" checked> Labels</label><label id="opt"><input type="checkbox" id="isolate" checked> <b id="layer">Guard frame</b></label><label id="colorOpt" hidden><input type="checkbox" id="color" checked> Colors</label></div></section>
<aside><div id="panel"></div><div class="common"><hr><p><b>Before access</b> · Follow the press-specific lockout procedure. Authorized personnel must isolate energy, control stored pressure and motion, verify isolation and allow hot parts to cool. Keep interlocks intact.</p><details><summary>Sources & limits</summary><p>Viryl MAN-00016, Rev. 3.00 (2017), pp. 14–18, 23–34, 44–48, 71, 82–84, 108, 158–159. Approximate geometry based on the manual, NORP photos and public machine photos. No serial-specific electrical drawing or measurements. Never use for fabrication, clearance checks or wiring assignments.</p><p><a target="_blank" rel="noopener" href="https://www.viryltech.com/warmtone">Viryl WarmTone</a> · <a target="_blank" rel="noopener" href="https://images.squarespace-cdn.com/content/v1/5ae9d708b40b9d739375594d/1534864262879-YUZAMKXEDM77H493UBF3/Viryl%2BTechnologies-26.jpg">Mould photo</a> · <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147" target="_blank" rel="noopener">OSHA 1910.147</a></p></details></div></aside></main>

<dialog id="trace" aria-labelledby="traceTitle">
<div class="line"><div><div class="caps">NORP / Process manifold</div><h2 id="traceTitle">Three thermocouples</h2></div><button id="closeTrace">Close</button></div>
<div class="layout">
<div>
<div class="pick" id="pick"></div>
<div class="screen"><img id="example" alt="Temperature reading diagram"><div id="spots"></div></div>
<p class="mini" id="caption"></p>
<div class="switch"><button id="runExample">Run screen · p. 66</button><button id="detailExample">Heat/Cool Valves · p. 82</button></div>
<p class="mini"><strong>On the press</strong> &nbsp; Run Screen → Heat/Cool Valves → Temperature Trend shows the last 20 minutes. Calibrate saves a new baseline. Leave it alone when viewing readings.</p>
</div>
<div>
<div id="bound"><div class="caps" id="which"></div><h3 id="what"></h3><p id="meaning"></p></div>
<div class="hint"><b>Where does the wire end?</b>Viryl identifies the measurement. The exact probe fitting, cable path, panel and terminal numbers are missing from this manual. The model highlights the related plumbing only.</div>
<button id="jumpPipe" class="wide on">View process piping in 3D</button>
<button id="jumpElbow" class="wide">Highlight fluid fittings in 3D</button>
<div class="line" style="margin-top:12px"><b>Field notes</b><select id="pressPick" aria-label="Press for notes"><option>Press 1</option><option>Press 2</option></select></div>
<div id="observed" class="mini"></div><button id="writeNote" class="wide">Record connections</button>
</div></div>
<div class="meta"><details><summary>What to request from Viryl</summary>
<p class="request" id="askViryl"></p>
<button id="copyText">Copy request</button><span id="copyStatus" role="status"></span>
</details>
<p class="mini"><strong>Before physical access</strong> &nbsp; Authorized staff must follow the press-specific lockout procedure, control stored energy and pressure, verify isolation and allow hot parts to cool. Leave unidentified wires connected.</p>
<p class="mini">NORP diagrams based on Viryl WarmTone MAN-00016, Rev. 3.00 · pp. 14–15, 30, 66–67, 82–84, 108 and 200</p></div>
</dialog>
<dialog id="guide"><div class="line"><h2>Using the model</h2><button class="push" onclick="this.closest('dialog').close()">Close</button></div>
<p>Click a label or assembly to focus. Drag freely through a full turn in either direction. Scroll, pinch or use + and − to zoom. Pan with Shift-drag, right-drag or two fingers. Reset returns to the selected view. Arrow keys rotate when the canvas has focus.</p>
<h4>Identifying a set of three</h4><p>Start with the Viryl order line, part marking and press serial number. Match the reading to its group on the HMI. A quantity of three alone cannot identify the leads. Other sensors include feedthroat, die, premould, melt, hydraulic oil, press panel and knife.</p>
<p>Mould elbow colors indicate fluid direction and return group. The process manifold view uses NORP photographs for orientation. The barrel colors identify heater zones. All marker positions and routes are schematic. No electrical pinout, wire color, polarity, insertion depth or sensor type is inferred.</p>
<h4>Record the actual connections</h4><p>Use Field notes for each press. Have qualified staff compare existing cable IDs and both ends to the correct Viryl drawing. Record the tag, connector, input and drawing revision. If any part is uncertain, leave it connected and ask Viryl for the thermocouple termination schedule for that serial number.</p>
<p><a href="https://www.viryltech.com/after-sales-service" target="_blank" rel="noopener">Viryl after-sales service ↗</a></p><button class="wide" id="mobileSave">Save labeled view as PNG</button></dialog>
<dialog id="notes"><div class="line"><h2>Field notes</h2><button class="push" onclick="this.closest('dialog').close()">Close</button></div><p class="mini">Keep a separate record for each press. These entries are crew observations. Verify against the electrical drawing before any disconnection.</p><div class="line"><select id="machine" aria-label="Press"><option>Press 1</option><option>Press 2</option></select><select id="channel" aria-label="Reading"></select></div>
<div id="fields"></div><div class="line"><button class="on" id="download">Export notes</button><span id="saved"></span></div><p class="mini">Field notes stay in this browser when local storage is available. They are separate from the shared shop thread. Export a copy before moving the file or changing browsers. Photos and drawings stay with your shop records.</p></dialog>
<script>
'use strict';
const pi=Math.PI, sin=Math.sin,cos=Math.cos,add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,k)=>add(a,mul(sub(b,a),k));
let G='base',T=[],part='';
const iron=0x404b55,black=0x232c36,steel=0xa3b0bf,light=0xced6dd,enamel=0xe8edec,shiny=0xe0ebf3,blue=0x1476bf,orange=0xfa682e,gold=0xcca260,red=0xd0392c,green=0x17aa81,yellow=0xffc731,soft=0x748291;
function tri(a,b,c,m){let N=unit(cross(sub(b,a),sub(c,a)));if(dot(N,N)>.1)T.push({a,b,c,N,m,G,part})}
function quad(a,b,c,d,m){tri(a,b,c,m);tri(a,c,d,m)}
function prism(bot,top,m){
 for(let i=0;i<4;i++){let j=(i+1)%4;quad(bot[i],bot[j],top[j],top[i],m)}
 quad(...bot.slice().reverse(),m);quad(...top,m)
}
function square(x,y,z,w,d){return [[x-w/2,y,z-d/2],[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2]]}
function box(x,y,z,w,h,d,m){prism(square(x,y-h/2,z,w,d),square(x,y+h/2,z,w,d),m)}
function axis(a,b){let w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[2])<.95?[0,0,1]:[0,1,0]));return [u,cross(w,u)]}
function beam(a,b,w,d,m){let [u,v]=axis(a,b),s=p=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>add(p,add(mul(u,w*i/2),mul(v,d*j/2))));prism(s(a),s(b),m)}
function rod(a,b,r,m,n=16,r2=r){
 let [u,v]=axis(a,b),l,h;
 for(let i=0;i<=n;i++){let q=i*2*pi/n,e=add(mul(u,cos(q)),mul(v,sin(q))),A=add(a,mul(e,r)),B=add(b,mul(e,r2));
 if(i){quad(l,A,B,h,m);tri(a,A,l,m);tri(b,h,B,m)}l=A;h=B}
}
function cy(x,y,z,r,h,m,n=24){rod([x,y-h/2,z],[x,y+h/2,z],r,m,n)}
function cz(x,y,z,r,h,m,n=16){rod([x,y,z-h/2],[x,y,z+h/2],r,m,n)}
function cx(x,y,z,r,h,m,n=16){rod([x-h/2,y,z],[x+h/2,y,z],r,m,n)}
function hose(p,r,m,n=10){let pts=p;for(let k=0;k<2;k++){let v=[pts[0]];for(let i=1;i<pts.length;i++){v.push(mix(pts[i-1],pts[i],.25),mix(pts[i-1],pts[i],.75))}v.push(pts.at(-1));pts=v}
 for(let i=1;i<pts.length;i++)rod(pts[i-1],pts[i],r,m,n)}
function bolt(x,y,z,r=.46){cy(x,y,z,r*1.3,.14,iron,10);cy(x,y+.23,z,r,.48,shiny,6);cy(x,y+.48,z,r*.5,.03,black,6)}
function deck(x,y,z,w,h,d,m){box(x,y,z,w,h,d,m);for(let i of [-1,1])for(let j of [-1,1])bolt(x+i*(w/2-1),y+h/2,z+j*(d/2-1))}
function wheel(x,z){cz(x,2,z,2,1.65,black);cz(x,2,z,1.22,1.75,steel);for(let i of [-1,1])beam([x,2,z+i],[x+.9,4.6,z+i],1.1,.3,steel);cz(x,2,z,.47,2.6,iron,6);cy(x+.9,4.7,z,1.5,.7,iron)}
function cabinet(x,y,z,w,h,d){
 box(x,y,z,w,h,d,light);box(x,y,z+d/2,w-.4,h-.35,.3,iron);box(x,y,z+d/2+.24,w-.52,h-.48,.54,enamel);
 for(let j of [-1,1]){for(let i=0;i<7;i++)box(x+w*.23,y+j*h*.31+(i-3)*.48,z+d/2+.63,w*.29,.2,.38,soft);box(x-w*.45,y+j*h*.3,z+d/2+.62,.48,2,.34,iron)}
 box(x-w*.36,y,z+d/2+.7,.5,3.1,.65,black)}
function motor(x,y,z,r,h){cz(x,y,z,r,h,iron,28);for(let j=0;j<18;j++){let q=j*pi/9;cz(x+cos(q)*r,y+sin(q)*r,z,.25,h-1,black,6)}
 for(let i of [-1,1])cz(x,y,z+i*h/2,r+.18,.8,black,28);cz(x,y,z+h/2+.5,r*.81,.4,soft,24);for(let i=-4;i<=4;i++)box(x+i*r*.15,y,z+h/2+.74,.2,1.38*Math.sqrt(r*r-(i*r*.15)**2),.15,iron)}
const sides=[-1,1];
G='cart';
for(let z of [-11,11]){box(-49,6.45,z,58,2.9,3,light);for(let x of [-75,-26])wheel(x,z)}
for(let x of [-70,-49,-26])box(x,6.5,0,3,2.8,22,enamel);
deck(-50,8.2,0,49,1,24,light);
for(let z of [-9,9]){
 box(-58,41,z,1.8,65,1.8,enamel);box(-43,21,z,2,24,1.8,light);
 beam([-68,12,z],[-18,40,z],2.6,2.1,light);beam([-39,9,z],[-22,38,z],2.1,2,light);beam([-68,9,z],[-68,14,z],2,2,light)
}
cabinet(-54,50,-15,30,39,8);
let bar=(s,u=0,z=0)=>[-56+.874*s-.486*u,29+.486*s+.874*u,z],ring=(s,l,r,m,n=26)=>rod(bar(s-l/2),bar(s+l/2),r,m,n);
beam(bar(-17),bar(-6),13,16,iron);beam(bar(-19),bar(-16),14,17,yellow);rod(bar(-19),bar(-16),7,yellow,24);
ring(-4,6,4.3,black);ring(-1,2,5.1,steel);ring(2,6,3.9,shiny);
G='hopper';
prism(square(-53,34,0,4,4),square(-53,52,0,21,17),steel);box(-53,63,0,21,22,17,light);
deck(-53,74.5,0,22,.9,18,enamel);box(-53,75.6,0,6,.75,1,black);
for(let i of sides){box(-53+i*10.2,63,8.6,.55,22,.58,shiny);box(-53+i*10.2,63,-8.6,.55,22,.58,shiny)}
box(-51,60,8.58,2.1,12,.35,iron);box(-51,60,8.8,1.45,11,.2,soft);box(-51,57,8.94,1.4,5,.2,black);
beam([-53,37,2.9],[-49,46,6.2],1,.8,iron);cz(-49,46,6.4,.75,2,black);
G='barrel';
ring(24,42,3.18,iron);ring(4.5,1.2,4.28,black);
for(let j=0;j<3;j++){
 part='z'+(j+1);let s=11+j*11.6;ring(s,11.25,4.16,light,36);
 for(let i of sides){ring(s+5.34*i,.42,4.38,iron);ring(s+4.78*i,.45,4.31,shiny)}
 for(let i of [-2.8,0,2.8])ring(s+i,.12,4.2,steel);
 beam(bar(s-4,-1,4.1),bar(s+4,-1,4.1),.62,.66,soft);
 for(let i of sides){let [x,y,z]=bar(s+i*3.5,-1,4.65);cz(x,y,z,.42,.65,iron,6)}
 part='';let [x,y]=bar(s,-8.2);beam(bar(s,-4),bar(s,-9),4.8,5,soft);motor(x,y,3,3.75,6);
}
part='';ring(41,3.6,4,iron);ring(43,1.35,3.4,steel);ring(45,3.4,2.55,black);
G='feed';
box(-15,51.2,0,5.7,5.2,6,steel);cy(-15,49,0,2,3,gold);cy(-15,47,0,3.45,2,shiny);cy(-15,45,0,2,2.3,iron);
for(let z of sides){box(-17,45,z*6,9,.86,2,iron);box(-10,49,z*7,27,.8,1.2,steel);for(let x of [-21,-16])cy(x,47,z*4,.53,7,shiny,10)}
for(let y of [40,54]){cy(-15,y,9,3.7,2.4,iron);cy(-15,y+1.3,9,3.45,.4,enamel);cy(-15,y,9,.2,4,steel,8)}
G='base';
deck(0,1.55,-4,41,2.9,49,soft);deck(0,4.15,-4,38,2.3,46,light);
box(0,12,-19,34,13,15,iron);motor(-13,11.2,2,5.9,16);
cabinet(0,32,-23,31,26,9);
for(let s of sides){hose([[s*9,10,-14],[s*17,13,-14],[s*16,27,-5],[s*10,28,0]],.73,black)}
G='frame';
for(let x of [-10,10])for(let z of [-10,10]){
 cy(x,37,z,1.88,63,shiny,32);
 for(let y of [7.4,35,58,66]){cy(x,y,z,2.45,2.5,iron);cy(x,y+1.25,z,2.62,.29,steel)}
 cy(x,68,z,2.13,2,steel,6);bolt(x,69,z,.7)
}
deck(0,7,0,26,3,26,light);cy(0,19,0,8.3,21,steel,40);cy(0,29,0,8.65,2,iron,40);cy(0,32,0,6.7,5,shiny,40);
for(let y of [36.5,59.5]){deck(0,y,0,26,5.8,26,light);box(0,y-3,0,21,.55,21,iron);
 for(let x of [-11.1,11.1]){box(x,y,13.05,3.8,5.45,.42,iron);for(let k of sides)for(let i of sides)cz(x+k,y+i*1.7,13.4,.37,.48,shiny,6)}}
cy(0,65,0,3.3,5,iron);cy(0,69,0,1.5,4,shiny);
G='mould';
for(let i of sides){let y=48+i*5.35;
 cy(0,y+i*2.1,0,7.95,2,iron,48);cy(0,y,0,7.05,2.44,steel,52);cy(0,y-i*1.25,0,7.24,.36,black,56);
 cy(0,y-i*1.53,0,6.9,.26,shiny,56);cy(0,y-i*1.69,0,6.04,.12,soft,56);cy(0,y-i*1.8,0,1.94,.24,shiny,32);
 for(let j=0;j<12;j++){let q=j*pi/6;cy(6.55*cos(q),y-1.74*i,6.55*sin(q),.185,.17,iron,6)}
 for(let z of [-7.6,7.6]){box(0,y+i*1.1,z,15,1.5,1.22,iron);for(let x of [-6,6])bolt(x,y+i*1.1+.78,z)}
}
cy(0,49.4,0,.24,5.8,shiny,10);
const ports=[];
G='manifold';
const oxide=0x86573a,cast=0x3e454b,teal=0x285260;
box(0,61,-20.4,37,24,1.2,light);
box(0,71,-19.5,37,1.45,1.4,soft);
box(-13,63,-17.5,7,9,4.8,black);
for(let i=0;i<4;i++){
 let x=[-10,-3.5,3,10][i],z=-16.4,h=[69,69,70,68][i];
 cy(x,h+10,z,.7,20,cast);
 for(let d of [2,6,13]){cy(x,h+d,z,1.02,1.52,d===6?soft:cast,8);cy(x,h+d-.84,z,.77,.24,blue,12)}
 cy(x,h+10,z,1.18,2,oxide,8);cz(x,h+10,z+1,.38,1,gold,12);box(x,h+11.5,z+1.6,.55,4,.23,i===2?red:yellow);
 cy(x,h-2,z,.82,5.5,oxide);cy(x,h-4,z,1.25,1.8,oxide,10);
 if(i==3){cy(x,h+5,z,1.91,3.95,teal);cy(x,h+7,z,2.18,.72,teal);cx(x-3,h+5,z,.71,6,cast);cy(x-6,h+6,z,.91,2,cast)}
 let a=[x,h-1,z],q=[x-2.2,h-4,z+4.7],e=mix(a,q,1.45);
 rod(a,q,.92,gold,8);rod(mix(a,q,.35),mix(a,q,.59),1.25,steel,8);rod(mix(a,q,.6),e,1.71,i===0||i===3?black:shiny,28);
 rod(mix(a,q,.65),mix(a,q,.76),1.88,i===0||i===3?iron:steel,24);rod(e,mix(a,q,1.52),1.37,iron,24);
}
for(let j of [-1,1]){
 let x=j*6.5;cx(x,65,-16.4,.75,6.7,cast);cx(x,65,-16.4,.98,1.15,oxide,8);
}
G='pneumatics';
cy(0,71.5,0,1.65,18,shiny,32);cy(0,65,0,1.8,4,steel);cy(0,80,0,1.75,1.2,light);cy(0,81,0,.66,1.1,iron);
box(-3,63.15,7,4.4,1.35,8,iron);
for(let i=0;i<8;i++){let z=3.9+i*.87;
 box(-3,64.62,z,3.95,2.4,.81,enamel);box(-3.4,65.87,z,1.7,.18,.72,0x7695b2);cy(-3.5,66,z,.16,.18,i%2?gold:shiny,8);
 cx(-5.28,64.2,z,.35,.95,iron,10);
 hose([[-5.7,64.2,z],[-8,63.6,z-.7],[-10,63.3,z-3],[-12.6,64,z-6],[-14,61,z-6],[-14.4,58,z-5]],.153,[0x6288aa,0x545d61,0x8dac61,0x6786ab][i%4],7)
}
box(-3,64.3,11.2,4,3,1.7,light);box(-3,64.3,3,4,3,1,light);
hose([[0,81.6,0],[-2,82,-1],[-4,73,-1],[-6,66,2],[-5,65,3]],.17,black,7);
for(let i=0;i<3;i++)hose([[-12,64,i-2],[-11-i,65,-6],[-8,67,-8],[-10+i*6,65,-10]],.14,0x7c9dce,8);
G='pipes';
for(let i of sides)for(let j of sides){
 let y=48+5.35*i,z=2.42*j,k=i*j<0?0:i>0?1:2;
 part='p'+k;ports.push({p:[13.5,y,z],k,i,j});
 cx(10.2,y,z,.55,7.3,steel,12);cx(7.45,y,z,.82,.68,gold,6);
 rod([13.6,y,z],[14.32,y+i*1.45,z*1.22],.62,shiny,12);
 cy(14.32,y+i*1.91,z*1.22,.76,1.23,gold,6);
 let a=[14.32,y+i*2.48,z*1.22],b=[14.7,y+i*4.1,z*1.32];
 rod(a,b,.77,iron,10);part='';
 if(i>0){
 G='hose';
 hose([b,[15,62,z*1.4],[16,72+j*3,z*1.6],[16,72+j*3,-9],[16,67,-15],[15,64,-15]],.62,black,14);
 cy(15,64,-15,.81,1.32,steel,12);
 G='pipes';
 }
}
G='frame';
for(let i of sides)for(let j of sides){cy(i*10,65,j*10,2.56,3.9,enamel,6);cy(i*10,67,j*10,1.68,.2,steel)}
box(0,44,12.99,23,6,.74,orange);cz(0,44,13.45,1.12,.23,black);cz(0,44,13.59,.86,.16,enamel);
G='feed';
for(let yy of [36,56]){
 for(let h of [-4,4])cy(-17,yy+h,0,3.9,.6,light,32);
 for(let i=0;i<5;i++){let th=i*2*pi/5;cy(-17+3.55*cos(th),yy,3.55*sin(th),.19,8.4,shiny,8)}
 for(let i=0;i<72;i++){let th=i*pi/6,pt=t=>[-17+2.62*cos(t),yy-3.5+7*t/(12*pi),2.62*sin(t)];rod(pt(th),pt(th+pi/6),.14,iron,6)}
}
G='trim';
for(let x of [25,54])for(let z of [-16,16])wheel(x,z);
for(let z of [-16,16]){box(40,6.4,z,37,2.7,3,light);for(let x of [26,54])box(x,24,z,2.6,34,2.6,light)}
for(let x of [26,54])box(x,6.4,0,2.8,2.8,32,steel);
deck(39,40,0,38,1.45,38,enamel);
for(let z of [-11,11]){box(29,49,z,2.4,17,1.8,enamel);box(29,56,z,16,1.5,1.9,light)}
deck(29,57,0,17,1.4,23,enamel);
for(let i of sides){cy(29,48+i*3,0,6.55,1.5,steel,44);cy(29,48+i*2.2,0,6.57,.3,black,44);cy(29,48+i*6,0,2.49,5,iron);cy(29,48+i*10,0,3.28,4,soft)}
box(29,47,7.2,4.2,4,1.5,iron);box(29,48.5,6.36,3,.81,.27,shiny);
for(let z of [-7,7]){cy(16,47,z,.8,23,shiny);cy(16,55,z,1.4,3,black)}
box(20.8,51,-7,10,1.2,1.5,iron);box(23,51,-3,2,1.18,8,light);
G='stack';
for(let [x,z,k] of [[49,-10,10],[49,10,16],[32,11,7]]){
 let y=k==7?31:26;
 deck(x,y,z,13.1,.62,13.1,steel);cy(x,y-4,z,1.64,7.6,iron);cy(x,y+8,z,.21,17,shiny,10);
 for(let j=0;j<k;j++){cy(x,y+.65+j*.51,z,6,.42,k==7?light:j%6==0?soft:0xc53258,40)}
 if(k!=7)cy(x,y+.45+k*.51,z,2,.08,enamel,28);
}
cy(41,46,0,1.28,16,shiny);cy(41,52,0,2,3.5,iron);beam([41,50,0],[49,50,10],1.7,1.5,light);cy(49,49,10,2.9,1,iron);
for(let t=0;t<4;t++)cy(49+cos(t*pi/2)*2.2,48,10+sin(t*pi/2)*2.2,.57,1.3,black,10)
G='trim'; // The deck surrounds the stacking spindles.
T=T.filter(t=>!(t.G=='trim'&&[t.a,t.b,t.c].every(v=>v[1]>=39.26&&v[1]<=40.74)&&[t.a,t.b,t.c].some(v=>v[0]==58||v[0]==20)));
box(29,40,-6.4,18,1.4,24,enamel);box(39,40,0,2,1.4,37,light);box(49,40,0,18,1.4,3,light);box(57,40,0,2,1.4,37,light);
G='guard';
function post(x,z,h=68){box(x,3+h/2,z,1.45,h,1.45,light);box(x,3+h/2,z+.74,.25,h,.05,soft);box(x+.74,3+h/2,z,.05,h,.22,soft);box(x,3,z,2.2,2,2.2,iron)}
for(let z of [-21,21]){
 for(let x of [-21,19,40,59])post(x,z);
 for(let y of [4.4,39,70]){box(19,y,z,81,1.48,1.48,light);box(19,y,z+.75,81,.25,.04,soft)}
 for(let x of [-20,20,58])for(let y of [9,34,45,65])box(x,y,z+Math.sign(z),2.6,1.7,.5,black)
}
for(let x of [-21,19,59])for(let y of [4.4,70])box(x,y,0,1.48,1.48,42,light);
for(let y of [23,39,55])box(59,y,0,1.45,1.45,42,light);
for(let x of [-17,36,55]){box(x,48,22.6,.75,7,.9,black);for(let y of [44.7,51.3])box(x,y,21.9,.8,.7,2,iron)}
for(let i=0;i<=17;i++){box(-21,48,8+i*.7,.17,34,.14,iron);box(-21,31+i*2,14,.17,.14,12,iron)}
G='controls';
cabinet(5,26,24,23,30,6);box(5,56,23,1.43,30,1.55,iron);
box(5,60,25,16,12,4,light);box(5,60,27.2,14.9,11,.7,black);box(5,60,27.61,13.5,9.5,.17,0x233e52);
for(let i=0;i<3;i++){box(5,63-i*2.1,27.73,11,.9,.12,0x42657a);box(2,63-i*2.1,27.81,4,.5,.13,i?green:orange)}
for(let i=0;i<5;i++)box(1+i*2,56.9,27.78,1.5,.9,.17,steel);
for(let j=0;j<4;j++){cz(-2+j*3,37,27.72,1.15,.38,black);cz(-2+j*3,37,28,.86,.67,[green,yellow,green,yellow][j])}
cz(13,37,27.95,1.65,.5,yellow);cz(13,37,28.65,1.07,1.42,red);
let last=[-11,10,21];for(let j=1;j<=156;j++){let a=j*pi/6,p=[-12.7+1.7*cos(a),10+j*.232,21+1.7*sin(a)];rod(last,p,.19,blue,6);last=p}
hose([last,[-13,53,21],[-12,59,18],[-10,64,15],[-6,66,8]],.24,blue,7)
G='loom';for(let j=0;j<2;j++){hose([bar(10+j*11,-9,0),[-38,10+j*2,3],[-54,10,0],[-55,19,-6],[-56,34,-14]],.67,black)}

G='trim';cabinet(41,16,0,29,20,26);
G='guard';
for(let z of [-17,17]){
 for(let x of [-47,-23])post(x,z,64);
 for(let y of [5,67])box(-35,y,z,24,1.45,1.45,light)
}
G='controls';
box(5,20,24,28,26,8,light);box(5,20,28.1,27.6,25.5,.4,enamel);
for(let x of [-4,14])for(let y of [14,28]){box(x,y,28.7,6,6,.8,light);for(let k=0;k<7;k++)box(x,y-2.35+k*.73,29.3,5,.32,.72,soft)}
let yaw=.54,pitch=.34,zoom=1,pan=[0,0],center=[-8,38,0],span=185,view="all",sel="",guards=true,tags=true,alone=true,readout=true;
let W,H,scale,X,Y,Z,buf,dep,ids,im,ratio;
const modes={
 all:['Whole machine',[-8,38,0],175,.15,.18,1.55,''],
 man:['Press top',[-2,68,-3],69,-1.28,.71,1.37,'manifold pneumatics hose frame pipes mould feed'],
 port:['Mould elbows',[5,48,0],38,pi/2,0,1.43,'mould pipes frame'],
 barrel:['Barrel zones',[-36,40,0],74,-.12,.21,1.48,'barrel feed'],
 cart:['Pre-plasticizer',[-46,38,0],101,-.52,.24,1.06,'cart hopper feed barrel loom'],
 press:['Hydraulic press',[0,39,0],99,.86,.25,.99,'base frame manifold mould pipes hose feed pneumatics'],
 trim:['Trimmer & stackers',[39,33,0],85,1.05,.41,1.07,'trim stack'],
 hmi:['Controls',[4,40,25],80,.36,.15,1,'controls']
};
const hot=[0x008eac,0xf1772e,0x8157c3];
function visible(g){
 if(g==='guard'&&!guards)return false;
 return view==='all'||!alone||modes[view][6].split(' ').includes(g)
}
function camera(w,h,r){
 W=w;H=h;ratio=r;scale=Math.min(W/span,(H-80*r)*modes[view][5]/span)*zoom;
 X=[cos(yaw),0,-sin(yaw)];Y=[-sin(yaw)*sin(pitch),cos(pitch),-cos(yaw)*sin(pitch)];Z=cross(X,Y)
}
function px(p){return [W*.5+pan[0]*ratio+(dot(p,X)-dot(center,X))*scale,H*.5+pan[1]*ratio-(dot(p,Y)-dot(center,Y))*scale]}
function render(ctx,w,h,r,fast=false){
 camera(w,h,r);
 if(!im||im.width!==W||im.height!==H){im=ctx.createImageData(W,H);buf=new Uint32Array(im.data.buffer);dep=new Float32Array(W*H);ids=new Int32Array(W*H)}
 buf.fill(0);dep.fill(-1e5);ids.fill(-1);
 let x0=W*.5+pan[0]*r-dot(center,X)*scale,y0=H*.5+pan[1]*r+dot(center,Y)*scale;
 let lightdir=unit(add(add(mul(X,-.45),mul(Y,.71)),add(mul(Z,.5),[0,.45,0]))),half=unit(add(lightdir,Z)),incl=Object.fromEntries([...new Set(T.map(t=>t.G))].map(g=>[g,visible(g)]));
 for(let i=0;i<T.length;i++){
 let {a,b,c,m,N,G,part}=T[i];if(!incl[G])continue;
 let f=dot(N,Z);if(f<.00001)continue;
 let ax=dot(a,X)*scale+x0,bx=dot(b,X)*scale+x0,cx=dot(c,X)*scale+x0;
 let left=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),right=Math.min(W-1,Math.floor(Math.max(ax,bx,cx)));if(left>right)continue;
 let ay=y0-dot(a,Y)*scale,by=y0-dot(b,Y)*scale,cy=y0-dot(c,Y)*scale;
 let top=Math.max(0,Math.ceil(Math.min(ay,by,cy))),bottom=Math.min(H-1,Math.floor(Math.max(ay,by,cy)));if(top>bottom)continue;
 let A=dot(a,Z),B=dot(b,Z)-A,C=dot(c,Z)-A;
 let D=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);if(Math.abs(D)<1e-7)continue;
 let dx=(cy-ay)/D,dy=(ax-cx)/D,ex=(ay-by)/D,ey=(bx-ax)/D;
 let k=.49+.47*Math.max(0,dot(N,lightdir))+.1*N[1]+.13*f;
 let metal=m==shiny||m===steel||m==soft||m==gold;
 let sp=Math.pow(Math.max(0,dot(N,half)),metal?19:30)*(metal?88:18);
 if(metal){k+=.11*Math.sin(dot(N,X)*11+N[1]*7)+.05*Math.cos(f*6);sp+=Math.pow(1-f,4)*39}
 if(part&&part[0]==='p'&&view==='port'&&readout){let n=+part[1];if(!sel||sel==part){m=hot[n];k=.75+.4*k;sp*=.33}else m=steel}
 if(part&&part[0]==='z'&&view==='barrel'&&readout&&(!sel||sel==part)){m=hot[+part[1]-1];k=.73+.4*k;sp*=.7}
 let R=Math.min(255,((m>>16)*k+sp)|0),F=Math.min(255,(((m>>8)&255)*k+sp)|0),L=Math.min(255,((m&255)*k+sp)|0);
 let col=0xff000000|(L<<16)|(F<<8)|R;
 for(let y=top;y<=bottom;y++){
 let u=(left-ax)*dx+(y-ay)*dy,v=(left-ax)*ex+(y-ay)*ey;
 let start=0,end=right-left;
 if(dx>0)start=Math.max(start,Math.ceil((-u-1e-6)/dx));else if(dx<0)end=Math.min(end,Math.floor((-u-1e-6)/dx));else if(u<0)continue;
 if(ex>0)start=Math.max(start,Math.ceil((-v-1e-6)/ex));else if(ex<0)end=Math.min(end,Math.floor((-v-1e-6)/ex));else if(v<0)continue;
 let s=dx+ex;if(s>0)end=Math.min(end,Math.floor((1.000001-u-v)/s));else if(s<0)start=Math.max(start,Math.ceil((1.000001-u-v)/s));else if(u+v>1.000001)continue;
 let j=y*W+left+start,inc=B*dx+C*ex,z=A+u*B+v*C+inc*start;
 for(let a=start;a<=end;a++,j++,z+=inc){if(z>dep[j]){dep[j]=z;buf[j]=col;ids[j]=i}}
 }
 }
 if(!fast){
 let n=Math.ceil(2.7*r),m=n*W;
 for(let j=m+1;j<dep.length-m-1;j++){
 if(!buf[j])continue;let z=dep[j],k=1,lim=2.1/scale;
 if(Math.abs(z-dep[j+1])>lim||Math.abs(z-dep[j-1])>lim||Math.abs(z-dep[j+W])>lim||Math.abs(z-dep[j-W])>lim)k-=.16;
 if(dep[j-n]>z+lim)k-=.07;if(dep[j+n]>z+lim)k-=.055;if(dep[j-m]>z+lim)k-=.1;if(dep[j+m]>z+lim)k-=.04;
 if(k<1){let b=4*j;im.data[b]*=k;im.data[b+1]*=k;im.data[b+2]*=k}
 }}
 ctx.putImageData(im,0,0);
}
function focus(v,id=''){
 view=v;sel=id;pan=[0,0];zoom=1;[,center,span,yaw,pitch]=modes[view];alone=true;readout=true;
 if(v==='barrel'&&id){center=bar(11+(+id[1]-1)*11.6);span=34}
 if(v==='man'&&id){center=[0,70,-14];span=47;yaw=-1.08;pitch=.45}
}

const $=id=>document.getElementById(id),can=$('scene'),ctx=can.getContext('2d'),panel=$('panel');
const names=['Common inlet','Top mould outlet','Bottom mould outlet','Barrel zone 1','Barrel zone 2','Barrel zone 3'],keys=['p0','p1','p2','z1','z2','z3'],colors=['#007992','#c04b12','#7245ac'],short=['IN','TOP','BTM','Z1','Z2','Z3'];
const descriptions=[
'One reading for the supply to both moulds. Follow the two branches to the upper-right and lower-left inlets in the trimmer-side view.',
'Return from the upper mould. In the trimmer-side view, its outlet is the upper-left elbow.',
'Return from the lower mould. In the trimmer-side view, its outlet is the lower-right elbow.',
'First heated section after the hopper feedthroat. The feedthroat has its own sensor, fault 1219.',
'Middle heated section of the inclined barrel, between zones 1 and 3.',
'Last barrel section before the die. The die, premould and melt have separate sensors, faults 1223–1225.'];
const details={
 cart:['Pre-plasticizer','The hopper feeds the low end of the inclined barrel. Follow the three heated sections uphill toward the die and puck premould.','24–25, 71','barrel','Inspect barrel zones'],
 press:['Hydraulic press','The ram lifts the lower mould between four columns. The process manifold sits above the upper mould. The nearby air manifold serves pneumatic equipment.','28–31, 200','man','Inspect manifold'],
 trim:['Trimmer & stackers','The swing arm delivers the record between two platters. The stacking arm distributes trimmed records to two spindles and adds cooling plates. The heated knife has a separate thermocouple, fault 6203.','31–34, 44–45, 184','port','Look toward the moulds'],
 hmi:['Operator controls','The screen and switches here are simplified. On the actual HMI, use Heat/Cool Valves Details for the mould circuit or Pre-Plasticizer Details for the barrel.','48, 71, 82–84','man','Compare manifold readings']
};
function row(code,title,subtitle,v,id='',c=''){
 return '<button class="row '+(id&&sel===id?'chosen':'')+'" data-v="'+v+'" data-id="'+id+'"><span class="num" '+(c?'style="color:white;background:'+c+'"':'')+'>'+code+'</span><span>'+title+'<small>'+subtitle+'</small></span><em>›</em></button>'}
function note(t,b){return '<div class="hint"><b>'+t+'</b>'+b+'</div>'}
function wide(t,v,id=''){return '<button class="wide" data-v="'+v+'" data-id="'+id+'">'+t+'</button>'}
function refs(s){return '<p class="mini">MAN-00016 · pp. '+s+'</p>'}
function updatePanel(){
 let i=keys.indexOf(sel),b=view==='barrel',port=view==='port',m=view==='man',sensor=m||port||b;
 let html='<div class="caps">'+(sensor?'Thermocouples / '+(b?'Barrel':'Heat & cool'):view==='all'?'New Orleans Record Press':'Assembly reference')+'</div>';
 if(m){
 html='<div class="caps">NORP / Press top</div><h1>Process manifold</h1><p>View from the barrel end, looking toward the trimmer. Find the rigid pipes by the brick wall, left of the tall cylinder. The cream valve bank to the right operates air lines.</p>';
 html+=wide('Zoom to process piping','man','detail')+wide('Reset to overhead view','man')+'<h4>Heat/Cool Valves Details</h4><p class="mini">Select a reading to see the associated fluid elbows from the trimmer side. Colors show fluid connections only.</p>';
 for(let n=0;n<3;n++)html+=row(short[n],names[n],['Two mould inlets','Upper return','Lower return'][n],'port',keys[n],colors[n]);
 html+=note('Probe locations still unknown','No lead is positively identified. A fitting on the side of a pipe is not enough to identify a sensor. Confirm the Viryl part number, wire tags and drawing before disconnecting anything.')+refs('30, 82–84, 108, 200');
 }else  if(view==='all'){
 html+='<h1>Viryl WarmTone</h1><p>Select a station on the model or start with one of the two groups of three temperature readings.</p><h4>Locate thermocouples</h4>'+
 row('01','Mould manifold','Common inlet and two outlets','man')+row('02','Barrel zones 1–3','Pre-plasticizer · faults 1220–1222','barrel')+
 '<h4>Check orientation</h4>'+row('03','Mould elbows','View from the trimmer toward the barrel','port')+
 note('Which leads did Viryl send?','Match the part number and press serial to the order or wiring drawing. Both groups have three sensors. The model cannot identify the shipment.')+refs('23–34, 71, 84, 108, 158');
 }else if(sensor){
 html+='<h1>'+(port?'Mould elbows':b?'Barrel zones':'Mould manifold')+'</h1><p>'+(port?'Reset for the view from the trimmer toward the pre-plasticizer. Upper right and lower left are inlets. Confirm the IN engravings and arrows.':b?'Follow the inclined barrel from the hopper toward the die. Select a heater zone to see its HMI fault number.':'Look on top of the hydraulic press for the steam and water manifold. The three readings track fluid moving through the moulds.')+'</p>';
 html+='<h4>'+(b?'Pre-Plasticizer Details':port?'Fluid connections':'Heat/Cool Valves Details')+'</h4>';
 for(let n=b?3:0;n<(b?6:3);n++)html+=row(short[n],names[n],b?'Fault '+(1217+n)+' · '+['Hopper end','Middle section','Die end'][n-3]:['Feeds both moulds','Upper mould return','Lower mould return'][n],view,keys[n],colors[n%3]);
 if(i>=0)html+='<p style="margin:12px 0">'+descriptions[i]+'</p>'+wide(b?'Show all three zones':port?'Show all four elbows':'Show all three paths',view);
 else if(!b&&!port)html+='<p class="mini">On the HMI, each pair shows steam or condensate above and cooling water below. The colors here identify fluid paths only.</p>';
 if(!b)html+='<button id="showRead" class="wide on">Match to temperature reading</button>'+wide('Back to press top','man');
 html+=note(b?'Zone location only':port?'Hose fittings only':'Schematic fluid paths',b?'The colored sleeves identify sections. Probe holes, lead routing and terminals require machine-specific verification.':port?'These are fluid connections. Page 108 identifies flow direction. The temperature sensors are on the manifold.':'Line colors show which mould each reading serves. Exact tap locations, hose routes and electrical terminations are unverified.');
 html+='<button class="wide" id="record">Record physical connections</button>'+refs(b?'24, 71, 158–159':'30, 82–84, 108');
 }else{let d=details[view];html+='<h1>'+d[0]+'</h1><p>'+d[1]+'</p>'+wide(d[4],d[3])+wide('Whole machine','all')+refs(d[2])}
 panel.innerHTML=html;panel.parentNode.scrollTop=0;
 if($('showRead'))$('showRead').onclick=openTrace;
 if($('record'))$('record').onclick=()=>openNotes(i<0?b?3:0:i);
 $('viewname').textContent=modes[view][0]+' / 3D';$('badge').textContent=port?'Fluid fittings · Reset for IN / OUT':m?'Piping only · Probe positions unknown':b?'Zone areas · Probe holes unverified':'Approximate layout · No wiring shown';
 document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x.dataset.v===view));$('more').value=details[view]?view:'';
 $('layer').textContent=view==='all'?'Guard frame':'Isolate';$('isolate').checked=view==='all'?guards:alone;
 $('colorOpt').hidden=!sensor||m;$('color').checked=readout;$('angle').value='';
}
let hit=[],pending=0,lastFast=false,timer;
function annotate(c,r){
 hit=[];let w=W/r,h=H/r;
 c.save();c.scale(r,r);
 function tag(p,txt,dx,dy,v,id='',color='#193b49'){
 let [x,y]=px(p).map(n=>n/r);if(x<0||y<0||x>w||y>h)return;
 let f=w<500?10:12;c.font='600 '+f+'px Arial';let width=Math.ceil(c.measureText(txt).width)+22,height=f+14;
 let xx=Math.max(6,Math.min(w-width-6,x+dx-width/2)),yy=Math.max(46,Math.min(h-82,y+dy-height/2));
 for(let k=0;k<8&&hit.some(t=>xx<t.x+t.w+3&&xx+width+3>t.x&&yy<t.y+t.h+3&&yy+height+3>t.y);k++){yy+=height+5;if(yy>h-78)yy=46;}
 c.beginPath();c.moveTo(x,y);c.lineTo(xx+width/2,yy+height/2);c.lineWidth=3;c.strokeStyle='#ffffffe0';c.stroke();c.lineWidth=1.25;c.strokeStyle=color;c.stroke();
 c.beginPath();c.arc(x,y,4.6,0,2*pi);c.fillStyle=color;c.fill();c.strokeStyle='#fff';c.lineWidth=1.7;c.stroke();
 c.fillStyle=color;c.beginPath();c.roundRect(xx,yy,width,height,5);c.fill();c.fillStyle='white';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,xx+width/2,yy+height/2+.4);
 hit.push({x:xx,y:yy,w:width,h:height,v,id,tx:x,ty:y})
 }
 let narrow=w<520,dx=narrow?55:111;
 if(tags){
 if(view==='all'){
 tag([-10,76,-16.4],'Process piping',-dx,-42,'man');tag(bar(19,0,4),'Barrel',-dx,51,'barrel');tag([-2,44,13],'Press',-dx,36,'press');tag([49,39,10],narrow?'Stackers':'Trim & stack',dx*.75,-76,'trim');
 }else if(view==='man'){
 tag([-4,73,-16.4],narrow?'Process':'Process piping',-dx,-26,'man','detail','#126a64');
 tag([.6,66.5,-11.4],narrow?'Valve':'Angled valve',-dx,48,'man','detail','#126a64');
 if(!sel){
 tag([0,76,0],narrow?'Cylinder':'Tall cylinder',dx*.77,-44,'man');
 tag([-3,65,7],narrow?'Air bank':'Pneumatic valve bank',dx,47,'man');
 tag([-17,59,0],narrow?'Labels':'Label cartridge',dx,-15,'man');
 }
 }else if(view==='port'){
 for(let {p,k,i,j} of ports)if(!sel||sel==='p'+k)tag(p,(narrow?'':(i>0?'Top ':'Bottom '))+(k?'OUT':'IN'),-j*dx,-i*25,'port','p'+k,colors[k]);
 }else if(view==='barrel'){
 for(let i=0;i<3;i++)if(!sel||sel==='z'+(i+1))tag(bar(11+i*11.6,1,4),'Z'+(i+1)+' · '+(1220+i),-dx*.48,-68,'barrel','z'+(i+1),colors[i]);
 }else if(view==='press'){tag([3,75,-16],'Manifold',-dx,-47,'man');tag([8,48,0],'Moulds',dx,0,'port');tag([6,22,2],'Ram',-dx,29,'press')}
 else if(view==='cart'){tag(bar(24,1,4),'Barrel zones',-dx,67,'barrel');tag([-53,67,6],'Hopper',-dx,0,'cart');tag([-15,51,0],'Die end',dx*.6,-43,'barrel','z3')}
 else if(view==='trim'){tag([29,48,1],'Trimmer',-dx,-52,'trim');tag([49,32,9],'Spindles',dx,32,'trim')}
 else tag([5,60,27],'HMI',dx,-25,'hmi');
 }
 c.restore();
}
function draw(fast=false){
 let w=can.clientWidth,h=can.clientHeight;if(!w||!h)return;
 let r=Math.min(fast?1:Math.max(1.6,devicePixelRatio),Math.sqrt((fast?1100000:4600000)/(w*h)));
 let a=Math.round(w*r),b=Math.round(h*r);
 if(can.width!==a||can.height!==b){can.width=a;can.height=b}
 render(ctx,a,b,r,fast);annotate(ctx,r);$('mag').textContent=Math.round(zoom*100)+'%';
}
function request(fast=false){lastFast=fast;if(!pending)pending=requestAnimationFrame(()=>{pending=0;draw(lastFast)});clearTimeout(timer);if(fast)timer=setTimeout(()=>request(),140)}
function go(v,id=''){focus(v,id);updatePanel();request()}
document.addEventListener('click',e=>{let b=e.target.closest('[data-v]');if(b)go(b.dataset.v,b.dataset.id||'')});
$('more').onchange=e=>{if(e.target.value)go(e.target.value)};
$('labels').onchange=e=>{tags=e.target.checked;request()};
$('isolate').onchange=e=>{if(view==='all')guards=e.target.checked;else alone=e.target.checked;request()};
$('color').onchange=e=>{readout=e.target.checked;request()};
$('angle').onchange=e=>{let a=e.target.value;if(!a)return;if(a==='default'){go(view,sel);return}yaw=a>=4?0:+a*pi/2;pitch=a==4?pi/2:a==5?-pi/2:0;pan=[0,0];zoom=1;request()};
function magnify(k,x=0,y=0){let z=Math.min(16,Math.max(.25,zoom*k));pan=[x+(pan[0]-x)*z/zoom,y+(pan[1]-y)*z/zoom];zoom=z;request(true)}
$('fit').onclick=()=>go(view,sel);$('plus').onclick=()=>magnify(1.3);$('minus').onclick=()=>magnify(1/1.3);
can.onwheel=e=>{e.preventDefault();let b=can.getBoundingClientRect();magnify(Math.exp(-Math.max(-250,Math.min(250,e.deltaY*(e.deltaMode?16:1)))*(e.ctrlKey?.01:.00165)),e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2)};
let pointers=new Map(),moved=false,start,dragpan;
can.oncontextmenu=e=>e.preventDefault();
can.onpointerdown=e=>{can.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY];pointers.set(e.pointerId,start);moved=pointers.size>1;dragpan=e.shiftKey||e.button!==0};
let at=(x,y)=>hit.find(t=>(x>=t.x&&x<=t.x+t.w&&y>=t.y&&y<=t.y+t.h)||Math.hypot(x-t.tx,y-t.ty)<8);
function orbit(x,y){yaw-=x;pitch+=y;$('angle').value='';request(true)}
can.onpointermove=e=>{
 let now=[e.clientX,e.clientY],old=pointers.get(e.pointerId);
 if(!old){can.style.cursor=at(e.offsetX,e.offsetY)?'pointer':'grab';return}
 can.style.cursor='grabbing';let [dx,dy]=sub(now,old);if(Math.hypot(...sub(now,start))>4)moved=true;
 if(pointers.size===2){let other=[...pointers.values()].find(p=>p!==old);let k=Math.hypot(...sub(now,other))/Math.max(1,Math.hypot(...sub(old,other)));let rect=can.getBoundingClientRect();magnify(k,(other[0]+old[0]-rect.width)/2-rect.left,(other[1]+old[1]-rect.height)/2-rect.top);pan=add(pan,[dx/2,dy/2])}
 else if(dragpan){pan=add(pan,[dx,dy]);request(true)}else if(moved)orbit(dx*.009,dy*.009);
 pointers.set(e.pointerId,now)
};
can.onpointercancel=can.onlostpointercapture=e=>{pointers.delete(e.pointerId);request()};
can.onpointerup=e=>{
 pointers.delete(e.pointerId);can.style.cursor='grab';request();
 if(moved||dragpan||pointers.size)return;
 let x=e.offsetX,y=e.offsetY,t=at(x,y);if(t){go(t.v,t.id);return}
 let f=T[ids[Math.floor(x*ratio)+W*Math.floor(y*ratio)]];if(!f)return;
 if(f.part){go(f.part[0]==='p'?'port':'barrel',f.part);return}
 let v=({base:'press',frame:'press',manifold:'man',pneumatics:'man',hose:'man',mould:'port',hopper:'cart',feed:'cart',cart:'cart',controls:'hmi',stack:'trim',trim:'trim',barrel:'barrel'})[f.G];if(v&&view==='all')go(v)
};
can.onkeydown=e=>{let k=e.key;if(k.startsWith('Arrow')){e.preventDefault();orbit((k==='ArrowLeft'?1:k==='ArrowRight'?-1:0)*.16,(k==='ArrowUp'?1:k==='ArrowDown'?-1:0)*.16)}if(k==='Home')go(view,sel);if(k==='+'||k==='=')magnify(1.3);if(k==='-')magnify(1/1.3)};

const machine=$('machine'),channel=$('channel'),fields=$('fields'),storageKey='norp-wt-field-1';
channel.innerHTML=names.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('');
let data={};try{data=JSON.parse(localStorage.getItem(storageKey)||'{}')||{}}catch{}
function form(){
 let key=machine.value+' / '+names[channel.value],a=machine.value+' serial';
 fields.innerHTML='<div class="grid">'+['Press serial','Viryl part number','Sensor end / tag','Connector / cable ID','Panel / module / input','Drawing number & revision'].map((t,i)=>'<label>'+t+'<input id="n'+i+'" autocomplete="off"></label>').join('')+'</div><label>Observed routing, photo references and open questions<textarea id="n6" rows="4"></textarea></label><br>';
 $('saved').textContent='';
 for(let i=0;i<7;i++){let el=$('n'+i),k=i===0?a:key+' / '+el.parentNode.textContent;el.value=data[k]||'';el.oninput=()=>{data[k]=el.value;try{localStorage.setItem(storageKey,JSON.stringify(data));$('saved').textContent='Saved in this browser'}catch{$('saved').textContent='Session only · export before closing'}}}
}
function openNotes(i){channel.value=String(i);form();$('notes').showModal()}
machine.onchange=channel.onchange=form;
$('log').onclick=()=>openNotes(keys.includes(sel)?keys.indexOf(sel):view==='barrel'?3:choice);
$('info').onclick=()=>$('guide').showModal();
function save(blob,name){let a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
$('download').onclick=()=>save(new Blob(['NORP / WarmTone field notes — verify against serial-specific drawings\n'+new Date().toLocaleString()+'\n\n'+Object.keys(data).sort().map(k=>k+' — '+data[k]).join('\n')],{type:'text/plain'}),'WarmTone-notes.txt');
$('mobileSave').onclick=$('export').onclick=()=>{
 draw();let pic=document.createElement('canvas');pic.width=W;pic.height=H+Math.round(88*ratio);let c=pic.getContext('2d');c.fillStyle='#edf2f4';c.fillRect(0,0,pic.width,pic.height);c.drawImage(can,0,0);c.scale(ratio,ratio);let h=H/ratio,w=W/ratio;c.fillStyle='#192932';c.fillRect(0,h,w,90);c.fillStyle='white';c.font='bold 16px Arial';c.fillText('NORP    /    WarmTone    /    '+modes[view][0]+(keys.includes(sel)?'   ·   '+names[keys.indexOf(sel)]:''),15,h+27,w-30);c.font='13px Arial';c.fillText('Schematic only. Colors identify fluid paths or zones. Verify on the press.',15,h+50,w-30);c.fillText('No wiring assignments. Follow press-specific lockout procedures.',15,h+70,w-30);
 pic.toBlob(b=>save(b,'WarmTone-'+view+(sel?'-'+sel:'')+'.png'))
};
new ResizeObserver(()=>request()).observe($('stage'));go('man');


const tr=$('trace'),labelsTC=['Input','Top','Bottom'],pictures=['data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4MDAgNDgwIiB3aWR0aD0iODAwIiBoZWlnaHQ9IjQ4MCI+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjgwMCIgaGVpZ2h0PSI0ODAiIGZpbGw9IiNlZGYzZjUiIHJ4PSIwIi8+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjgwMCIgaGVpZ2h0PSI3NCIgZmlsbD0iIzE1MjQyZSIgcng9IjAiLz48dGV4dCB4PSIyOCIgeT0iNDciIHRleHQtYW5jaG9yPSJzdGFydCIgZm9udC13ZWlnaHQ9IjcwMCIgZm9udC1zaXplPSIyOCIgZm9udC1mYW1pbHk9IkFyaWFsLHNhbnMtc2VyaWYiIGZpbGw9IndoaXRlIj5SVU4gU0NSRUVOPC90ZXh0Pjx0ZXh0IHg9Ijc3MCIgeT0iNDYiIHRleHQtYW5jaG9yPSJlbmQiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtc2l6ZT0iMjEiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjODllNWNkIj5FWEFNUExFPC90ZXh0Pjx0ZXh0IHg9IjQwIiB5PSIxMzQiIHRleHQtYW5jaG9yPSJzdGFydCIgZm9udC13ZWlnaHQ9IjY1MCIgZm9udC1zaXplPSIzMCIgZm9udC1mYW1pbHk9IkFyaWFsLHNhbnMtc2VyaWYiIGZpbGw9IiMxNjMyM2EiPkhlYXQgLyBDb29sIFZhbHZlczwvdGV4dD48dGV4dCB4PSI0MCIgeT0iMjY3IiB0ZXh0LWFuY2hvcj0ic3RhcnQiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtc2l6ZT0iMjQiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjOTc0MDIzIj5TdGVhbTwvdGV4dD48dGV4dCB4PSI0MCIgeT0iMzQ3IiB0ZXh0LWFuY2hvcj0ic3RhcnQiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtc2l6ZT0iMjQiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjMTU2Mjg0Ij5XYXRlcjwvdGV4dD48dGV4dCB4PSIyODciIHk9IjIwMSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjY1MCIgZm9udC1zaXplPSIyNiIgZm9udC1mYW1pbHk9IkFyaWFsLHNhbnMtc2VyaWYiIGZpbGw9IiMxNjMyM2EiPklucHV0PC90ZXh0PjxyZWN0IHg9IjIwMiIgeT0iMjIyIiB3aWR0aD0iMTcwIiBoZWlnaHQ9IjczIiBmaWxsPSIjZmZlMWNkIiByeD0iOSIvPjxyZWN0IHg9IjIwMiIgeT0iMzAyIiB3aWR0aD0iMTcwIiBoZWlnaHQ9IjczIiBmaWxsPSIjY2JlOWY4IiByeD0iOSIvPjx0ZXh0IHg9IjI4NyIgeT0iMjY5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjUwIiBmb250LXNpemU9IjMwIiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgZmlsbD0iIzE2MzIzYSI+MzIzwrBGPC90ZXh0Pjx0ZXh0IHg9IjI4NyIgeT0iMzQ5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjUwIiBmb250LXNpemU9IjMwIiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgZmlsbD0iIzE2MzIzYSI+ODXCsEY8L3RleHQ+PHRleHQgeD0iNDc4IiB5PSIyMDEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2NTAiIGZvbnQtc2l6ZT0iMjYiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjMTYzMjNhIj5Ub3A8L3RleHQ+PHJlY3QgeD0iMzkzIiB5PSIyMjIiIHdpZHRoPSIxNzAiIGhlaWdodD0iNzMiIGZpbGw9IiNmZmUxY2QiIHJ4PSI5Ii8+PHJlY3QgeD0iMzkzIiB5PSIzMDIiIHdpZHRoPSIxNzAiIGhlaWdodD0iNzMiIGZpbGw9IiNjYmU5ZjgiIHJ4PSI5Ii8+PHRleHQgeD0iNDc4IiB5PSIyNjkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2NTAiIGZvbnQtc2l6ZT0iMzAiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjMTYzMjNhIj4yNDbCsEY8L3RleHQ+PHRleHQgeD0iNDc4IiB5PSIzNDkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2NTAiIGZvbnQtc2l6ZT0iMzAiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjMTYzMjNhIj4xMTHCsEY8L3RleHQ+PHRleHQgeD0iNjY5IiB5PSIyMDEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2NTAiIGZvbnQtc2l6ZT0iMjYiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjMTYzMjNhIj5Cb3R0b208L3RleHQ+PHJlY3QgeD0iNTg0IiB5PSIyMjIiIHdpZHRoPSIxNzAiIGhlaWdodD0iNzMiIGZpbGw9IiNmZmUxY2QiIHJ4PSI5Ii8+PHJlY3QgeD0iNTg0IiB5PSIzMDIiIHdpZHRoPSIxNzAiIGhlaWdodD0iNzMiIGZpbGw9IiNjYmU5ZjgiIHJ4PSI5Ii8+PHRleHQgeD0iNjY5IiB5PSIyNjkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2NTAiIGZvbnQtc2l6ZT0iMzAiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjMTYzMjNhIj4yMjnCsEY8L3RleHQ+PHRleHQgeD0iNjY5IiB5PSIzNDkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2NTAiIGZvbnQtc2l6ZT0iMzAiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjMTYzMjNhIj4xMjDCsEY8L3RleHQ+PHRleHQgeD0iNDAwIiB5PSI0MzgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2NTAiIGZvbnQtc2l6ZT0iMjMiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjMTYzMjNhIj5TZWxlY3QgYSBjb2x1bW4gdG8gbWF0Y2ggYSBzZW5zb3IuPC90ZXh0Pjwvc3ZnPg==','data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4MDAgNDgwIiB3aWR0aD0iODAwIiBoZWlnaHQ9IjQ4MCI+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjgwMCIgaGVpZ2h0PSI0ODAiIGZpbGw9IiNlZGYzZjUiIHJ4PSIwIi8+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjgwMCIgaGVpZ2h0PSI3NCIgZmlsbD0iIzE1MjQyZSIgcng9IjAiLz48dGV4dCB4PSIyOCIgeT0iNDciIHRleHQtYW5jaG9yPSJzdGFydCIgZm9udC13ZWlnaHQ9IjcwMCIgZm9udC1zaXplPSIyOCIgZm9udC1mYW1pbHk9IkFyaWFsLHNhbnMtc2VyaWYiIGZpbGw9IndoaXRlIj5IRUFUIC8gQ09PTCBWQUxWRVM8L3RleHQ+PHRleHQgeD0iNzcwIiB5PSI0NiIgdGV4dC1hbmNob3I9ImVuZCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1zaXplPSIyMSIgZm9udC1mYW1pbHk9IkFyaWFsLHNhbnMtc2VyaWYiIGZpbGw9IiM4OWU1Y2QiPkVYQU1QTEU8L3RleHQ+PHBhdGggZD0iTSA0MiAyODUgSCAzMDAgViAxNzIgSCA3NTUgTSAzMDAgMjg1IFYgMzkzIEggNzU1IiBmaWxsPSJub25lIiBzdHJva2U9IiM3MDg5OTYiIHN0cm9rZS13aWR0aD0iMTIiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48dGV4dCB4PSIxMzkiIHk9IjE5MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjY1MCIgZm9udC1zaXplPSIyNyIgZm9udC1mYW1pbHk9IkFyaWFsLHNhbnMtc2VyaWYiIGZpbGw9IiMxNjMyM2EiPklucHV0PC90ZXh0Pjx0ZXh0IHg9IjQ1MCIgeT0iMTU2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjUwIiBmb250LXNpemU9IjI4IiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgZmlsbD0iIzE2MzIzYSI+VG9wIG1vdWxkPC90ZXh0Pjx0ZXh0IHg9IjQ1MCIgeT0iMzc3IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iNjUwIiBmb250LXNpemU9IjI4IiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgZmlsbD0iIzE2MzIzYSI+Qm90dG9tIG1vdWxkPC90ZXh0PjxyZWN0IHg9IjUyIiB5PSIyMDkiIHdpZHRoPSIxNzIiIGhlaWdodD0iNzIiIGZpbGw9IiNmZmUxY2QiIHJ4PSI5Ii8+PHJlY3QgeD0iNTIiIHk9IjI4OSIgd2lkdGg9IjE3MiIgaGVpZ2h0PSI3MiIgZmlsbD0iI2NiZTlmOCIgcng9IjkiLz48dGV4dCB4PSIxMzgiIHk9IjI1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjY1MCIgZm9udC1zaXplPSIzMiIgZm9udC1mYW1pbHk9IkFyaWFsLHNhbnMtc2VyaWYiIGZpbGw9IiMxNjMyM2EiPjMyNcKwRjwvdGV4dD48dGV4dCB4PSIxMzgiIHk9IjMzNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9IjY1MCIgZm9udC1zaXplPSIzMiIgZm9udC1mYW1pbHk9IkFyaWFsLHNhbnMtc2VyaWYiIGZpbGw9IiMxNjMyM2EiPjg1wrBGPC90ZXh0PjxyZWN0IHg9IjU3NSIgeT0iOTYiIHdpZHRoPSIxNzIiIGhlaWdodD0iNzIiIGZpbGw9IiNmZmUxY2QiIHJ4PSI5Ii8+PHJlY3QgeD0iNTc1IiB5PSIxNzYiIHdpZHRoPSIxNzIiIGhlaWdodD0iNzIiIGZpbGw9IiNjYmU5ZjgiIHJ4PSI5Ii8+PHRleHQgeD0iNjYxIiB5PSIxNDMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2NTAiIGZvbnQtc2l6ZT0iMzIiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjMTYzMjNhIj4yNjXCsEY8L3RleHQ+PHRleHQgeD0iNjYxIiB5PSIyMjMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2NTAiIGZvbnQtc2l6ZT0iMzIiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjMTYzMjNhIj4xMTXCsEY8L3RleHQ+PHJlY3QgeD0iNTc1IiB5PSIzMTciIHdpZHRoPSIxNzIiIGhlaWdodD0iNzIiIGZpbGw9IiNmZmUxY2QiIHJ4PSI5Ii8+PHJlY3QgeD0iNTc1IiB5PSIzOTciIHdpZHRoPSIxNzIiIGhlaWdodD0iNzIiIGZpbGw9IiNjYmU5ZjgiIHJ4PSI5Ii8+PHRleHQgeD0iNjYxIiB5PSIzNjQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2NTAiIGZvbnQtc2l6ZT0iMzIiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjMTYzMjNhIj4yNDjCsEY8L3RleHQ+PHRleHQgeD0iNjYxIiB5PSI0NDQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2NTAiIGZvbnQtc2l6ZT0iMzIiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjMTYzMjNhIj4xMzjCsEY8L3RleHQ+PHRleHQgeD0iNDQ2IiB5PSIyNTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2NTAiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjOTc0MDIzIj5TdGVhbSAvIGNvbmRlbnNhdGU8L3RleHQ+PHRleHQgeD0iNDQ2IiB5PSIyOTQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSI2NTAiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmaWxsPSIjMTU2Mjg0Ij5Db29saW5nIHdhdGVyPC90ZXh0Pjwvc3ZnPg=='];
let choice=0,detailShown=true;
const places=[[[202,222,170,153],[393,222,170,153],[584,222,170,153]],[[52,209,172,152],[575,96,172,152],[575,317,172,152]]];
function observed(){
 const pref=machine.value+' / '+names[choice]+' / ';
 $('observed').replaceChildren();
 for(const [title,key] of [['Probe','Sensor end / tag'],['Cable','Connector / cable ID'],['Panel / input','Panel / module / input']]){
  const line=document.createElement('div'),b=document.createElement('strong');
  b.textContent=title+' · ';line.append(b, (data[pref+key]||'').trim()||'Unverified');$('observed').append(line);
 }
 $('askViryl').textContent='Hi Viryl, we received three replacement leads for our WarmTone, serial '+(data[machine.value+' serial']||'[press serial]')+'. Can you confirm which sensors these parts fit? For the process manifold, please send a marked photo or assembly drawing identifying the common inlet, top mould outlet and bottom mould outlet probes. For each one, please include the cable tag, connector or junction, panel, input module, channel, terminal numbers and polarity for this serial. We have MAN-00016 Rev. 3.00. Thank you, New Orleans Record Press.';
 $('copyStatus').textContent='';
}
function pickTC(i){
 choice=i;
 const mode=+detailShown;
 tr.style.setProperty('--ink',colors[i]);
 $('which').textContent='Run screen / '+labelsTC[i];
 $('what').textContent=names[i];
 $('meaning').textContent=[ 'One sensor measures the supply before it splits between the moulds. The upper value is steam and the lower value is cooling water.', 'This sensor measures the return from the upper mould. The upper value is condensate and the lower value is cooling water.', 'This sensor measures the return from the lower mould. The upper value is condensate and the lower value is cooling water.'][i];
 $('example').src=pictures[mode];$('example').alt=detailShown?'Heat/Cool Valves Details, sample values from page 82':'Run screen, sample values from page 66';
 $('caption').textContent='Simplified example · '+(detailShown?['Left pair, before the split.','Upper-right pair, beside Top Mould.','Lower-right pair, beside Bottom Mould.'][i]:labelsTC[i]+' column under Heat/Cool Valves.')+' Select another pair to compare.';
 $('runExample').setAttribute('aria-pressed',!detailShown);$('detailExample').setAttribute('aria-pressed',detailShown);
 for(let k=0;k<3;k++){
  let [x,y,w,h]=places[mode][k];
  for(let parent of [$('pick'),$('spots')]){
   let button=parent.children[k];button.setAttribute('aria-pressed',k===i);button.classList.toggle('active',k===i);
   if(parent.id==='spots')button.style.cssText='left:'+x/8+'%;top:'+y/4.8+'%;width:'+w/8+'%;height:'+h/4.8+'%';
  }
 }
 $('writeNote').textContent='Record '+labelsTC[i]+' connections';
 observed();
}
for(let k=0;k<3;k++)for(let id of ['pick','spots']){
 let b=document.createElement('button');b.onclick=()=>pickTC(k);b.setAttribute('aria-label',labelsTC[k]+' · '+names[k]);if(id==='pick')b.textContent=labelsTC[k];$(id).append(b);
}
function openTrace(){let i=keys.indexOf(sel);$('pressPick').value=machine.value;pickTC(i>=0&&i<3?i:choice);tr.showModal();tr.scrollTop=0}
$('pressPick').onchange=()=>{machine.value=$('pressPick').value;observed()};
$('closeTrace').onclick=()=>tr.close();
$('traceBtn').onclick=openTrace;
$('jumpPipe').onclick=()=>{tr.close();go('man','detail');window.scrollTo(0,0)};
$('jumpElbow').onclick=()=>{tr.close();go('port',keys[choice]);window.scrollTo(0,0)};
$('writeNote').onclick=()=>openNotes(choice);
$('notes').addEventListener('close',()=>{if(tr.open){$('pressPick').value=machine.value;pickTC(+channel.value<3?+channel.value:choice)}});
$('copyText').onclick=async()=>{try{await navigator.clipboard.writeText($('askViryl').textContent);$('copyStatus').textContent=' Copied'}catch{let r=document.createRange();r.selectNodeContents($('askViryl'));window.getSelection().removeAllRanges();window.getSelection().addRange(r);$('copyStatus').textContent=' Use Copy on the selected text'}};
$('runExample').onclick=()=>{detailShown=false;pickTC(choice)};
$('detailExample').onclick=()=>{detailShown=true;pickTC(choice)};
openTrace();
</script></body></html>
`;
