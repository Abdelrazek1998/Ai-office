/* FIELDNOTES offline WebGL factory scene. No CDN, trackers or external runtime. */
(()=>{"use strict";
 const host=document.querySelector(".hero-art");if(!host)return;
 const canvas=document.createElement("canvas");canvas.className="fieldnotes-webgl";canvas.setAttribute("role","group");canvas.setAttribute("tabindex","0");canvas.setAttribute("aria-roledescription","نموذج ثلاثي الأبعاد تفاعلي");canvas.width=960;canvas.height=620;host.prepend(canvas);
 const gl=canvas.getContext("webgl",{alpha:true,antialias:true,powerPreference:"low-power",preserveDrawingBuffer:true});
 if(!gl){canvas.remove();return}
 const vertex=`
 attribute vec3 aPosition; attribute vec3 aNormal; attribute vec3 aColor;
 uniform mat4 uProjection; uniform mat4 uView; uniform mat4 uModel;
 varying vec3 vColor; varying float vLight;
 void main(){vec3 n=normalize(mat3(uModel)*aNormal);vec3 light=normalize(vec3(-.45,.85,.65));vLight=.42+max(dot(n,light),0.0)*.72;vColor=aColor;gl_Position=uProjection*uView*uModel*vec4(aPosition,1.0);}
 `;
 const fragment=`
 precision mediump float; varying vec3 vColor; varying float vLight;
 void main(){gl_FragColor=vec4(vColor*vLight,1.0);}
 `;
 function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
 let program;
 try{program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));}catch(e){canvas.remove();return}
 gl.useProgram(program);
 const verts=[];
 const colors={wall:[.18,.43,.39],wall2:[.11,.31,.31],roof:[.57,.79,.69],roof2:[.31,.58,.51],glass:[.35,.78,.69],metal:[.34,.52,.49],belt:[.09,.22,.24],gold:[.91,.66,.34],glow:[.43,.91,.72],dark:[.06,.15,.17]};
 const tri=(a,b,c,color)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;for(const p of [a,b,c])verts.push(...p,n[0]/l,n[1]/l,n[2]/l,...color)};
 const quad=(a,b,c,d,col)=>{tri(a,b,c,col);tri(a,c,d,col)};
 function box(x,y,z,w,h,d,col){const x0=x-w/2,x1=x+w/2,y0=y-h/2,y1=y+h/2,z0=z-d/2,z1=z+d/2,c=colors[col]||col;
 quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],c);
 quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],c);
 quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],c);
 quad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],c);
 quad([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],c);
 quad([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],c);}
 function prismRoof(){const a=[-2.5,1.15,-1.35],b=[0,2.45,-1.35],c=[2.5,1.15,-1.35],d=[-2.5,1.15,1.35],e=[0,2.45,1.35],f=[2.5,1.15,1.35];quad(a,d,e,b,colors.roof);quad(b,e,f,c,colors.roof2);quad(a,b,c,[2.5,.95,-1.35],colors.roof2);quad(d,[2.5,.95,1.35],f,e,colors.roof);}
 // Main hygienic production building and contrasting roof.
 box(0,-.1,0,5,2.25,2.7,"wall");prismRoof();
 // glazed front windows and door frames
 for(let x=-1.95;x<=1.96;x+=.78){box(x,.18,1.37,.53,.76,.055,"glass");box(x,.58,1.415,.57,.055,.07,"metal");}
 box(-2.13,-.52,1.41,.48,1.12,.08,"metal");
 // intake and exhaust stacks
 box(-1.75,1.65,-.65,.35,1.1,.38,"metal");box(-1.75,2.22,-.65,.48,.13,.5,"gold");
 box(1.65,1.48,-.65,.3,.76,.3,"wall2");
 // conveyor frame, belt, supports
 box(0,-1.18,2.0,5.8,.16,.55,"belt");
 for(let x=-2.65;x<=2.66;x+=.42){box(x,-1.28,2,.07,.42,.1,"metal");box(x,-1.08,1.73,.13,.13,.13,"gold");}
 // product cartons
 for(let i=0;i<5;i++){const x=-2.1+i*1.03;box(x,-.88,2,.48,.48,.42,i%2?"gold":"roof");box(x,-.62,2,.23,.035,.43,"glow");}
 // elevated hygiene / quality beacons and sensor pillars
 for(const [x,y,z] of [[-2.8,1.2,.2],[2.8,1.25,.25],[0,2.8,-.4]]){box(x,y,z,.09,.55,.09,"glow");box(x,y+.34,z,.34,.22,.34,"gold");}
 // floor grid, platform
 box(0,-1.52,.05,7.1,.12,4.5,"dark");
 for(let x=-3;x<=3;x+=.5)box(x,-1.448,.05,.012,.012,4.2,"metal");
 for(let z=-2;z<=2;z+=.5)box(0,-1.447,z,6.8,.012,.012,"metal");
 const data=new Float32Array(verts),buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
 const stride=9*4,loc=(name,size,offset)=>{const p=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,size,gl.FLOAT,false,stride,offset*4)};
 loc("aPosition",3,0);loc("aNormal",3,3);loc("aColor",3,6);
 const uniform=n=>gl.getUniformLocation(program,n),uProjection=uniform("uProjection"),uView=uniform("uView"),uModel=uniform("uModel");
 function perspective(fovy,aspect,near,far){const f=1/Math.tan(fovy/2),nf=1/(near-far);return new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,(far+near)*nf,-1,0,0,2*far*near*nf,0])}
 function lookAt(eye,center,up){const z=norm(sub(eye,center)),x=norm(cross(up,z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1])}
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
 function model(yaw,pitch){const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch);return new Float32Array([cy,sx*sy,-cx*sy,0,0,cx,sx,0,sy,-sx*cy,cx*cy,0,0,0,0,1])}
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;let frame=0,last=-1,visible=true,dragYaw=0,dragPitch=0,pointer=null;
 canvas.style.pointerEvents="auto";canvas.style.zIndex="3";canvas.style.touchAction="pan-y";canvas.style.cursor="grab";canvas.title="اسحب لتدوير النموذج، أو استخدم الأسهم من لوحة المفاتيح، وHome لإعادة الضبط";canvas.setAttribute("aria-label","نموذج ثلاثي الأبعاد لمصنع غذائي. استخدم مفاتيح الأسهم لتدوير النموذج وHome لإعادة الضبط.");canvas.dataset.dragEnabled="true";
 canvas.addEventListener("pointerdown",e=>{if(e.button!==0&&e.pointerType==="mouse")return;pointer={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);canvas.style.cursor="grabbing";});
 canvas.addEventListener("pointermove",e=>{if(!pointer||pointer.id!==e.pointerId)return;dragYaw=Math.max(-.9,Math.min(.9,dragYaw+(e.clientX-pointer.x)*.009));dragPitch=Math.max(-.28,Math.min(.28,dragPitch+(e.clientY-pointer.y)*.004));pointer.x=e.clientX;pointer.y=e.clientY;canvas.dataset.userRotation=dragYaw.toFixed(3)+","+dragPitch.toFixed(3);if(reduce)last=-1;if(!frame)frame=requestAnimationFrame(draw);});
 const endDrag=e=>{if(pointer&&pointer.id===e.pointerId){pointer=null;canvas.style.cursor="grab";}};
 canvas.addEventListener("pointerup",endDrag);canvas.addEventListener("pointercancel",endDrag);canvas.addEventListener("lostpointercapture",()=>{pointer=null;canvas.style.cursor="grab";});
 canvas.addEventListener("dblclick",()=>{dragYaw=0;dragPitch=0;canvas.dataset.userRotation="0.000,0.000";if(reduce)last=-1;if(!frame)frame=requestAnimationFrame(draw)});
 canvas.addEventListener("keydown",e=>{const step=.07,pitchStep=.045;let handled=true;
  if(e.key==="ArrowLeft")dragYaw=Math.max(-.9,Math.min(.9,dragYaw-step));
  else if(e.key==="ArrowRight")dragYaw=Math.max(-.9,Math.min(.9,dragYaw+step));
  else if(e.key==="ArrowUp")dragPitch=Math.max(-.28,Math.min(.28,dragPitch+pitchStep));
  else if(e.key==="ArrowDown")dragPitch=Math.max(-.28,Math.min(.28,dragPitch-pitchStep));
  else if(e.key==="Home"){dragYaw=0;dragPitch=0}
  else handled=false;
  if(handled){e.preventDefault();canvas.dataset.userRotation=dragYaw.toFixed(3)+","+dragPitch.toFixed(3);if(reduce)last=-1;if(!frame)frame=requestAnimationFrame(draw)}
 });
 canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();if(svg)svg.hidden=false;canvas.dataset.renderer="fallback";},{passive:false});
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible&&!reduce&&!frame)frame=requestAnimationFrame(draw)});observer.observe(host);
 function resize(){const r=host.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.7),w=Math.max(1,Math.round(r.width*dpr)),h=Math.max(1,Math.round(r.height*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}}
 function draw(now=0){frame=0;if(reduce&&last>=0)return;if(now-last<30&&!reduce){frame=requestAnimationFrame(draw);return}last=now;resize();gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 const aspect=canvas.width/canvas.height;gl.uniformMatrix4fv(uProjection,false,perspective(.72,aspect,.1,100));gl.uniformMatrix4fv(uView,false,lookAt([7.4,5.4,9.6],[0,0,0],[0,1,0]));const t=reduce?0:now*.00018;gl.uniformMatrix4fv(uModel,false,model(Math.sin(t)*.12-.13+dragYaw,.05+Math.sin(t*.7)*.025+dragPitch));gl.drawArrays(gl.TRIANGLES,0,data.length/9);canvas.dataset.rendered="true";if(!reduce&&visible)frame=requestAnimationFrame(draw)}
 const svg=host.querySelector(".factory-art");if(svg)svg.hidden=true;canvas.dataset.renderer="webgl";canvas.setAttribute("aria-label","نموذج ثلاثي الأبعاد لمصنع غذائي. استخدم مفاتيح الأسهم لتدوير النموذج وHome لإعادة الضبط.");
 if(reduce)draw(0);else frame=requestAnimationFrame(draw);
 addEventListener("resize",resize,{passive:true});
})();
