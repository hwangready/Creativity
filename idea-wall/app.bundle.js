(()=>{var zm=Object.create;var Iu=Object.defineProperty;var Gm=Object.getOwnPropertyDescriptor;var Hm=Object.getOwnPropertyNames;var Vm=Object.getPrototypeOf,Wm=Object.prototype.hasOwnProperty;var Lu=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var xe=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var Xm=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Hm(t))!Wm.call(n,s)&&s!==e&&Iu(n,s,{get:()=>t[s],enumerable:!(i=Gm(t,s))||i.enumerable});return n};var qm=(n,t,e)=>(e=n!=null?zm(Vm(n)):{},Xm(t||!n||!n.__esModule?Iu(e,"default",{value:n,enumerable:!0}):e,n));var Cf=xe((DE,uh)=>{var hh=function(n){"use strict";var t=Object.prototype,e=t.hasOwnProperty,i=Object.defineProperty||function(R,U,I){R[U]=I.value},s,r=typeof Symbol=="function"?Symbol:{},a=r.iterator||"@@iterator",o=r.asyncIterator||"@@asyncIterator",l=r.toStringTag||"@@toStringTag";function c(R,U,I){return Object.defineProperty(R,U,{value:I,enumerable:!0,configurable:!0,writable:!0}),R[U]}try{c({},"")}catch{c=function(U,I,V){return U[I]=V}}function d(R,U,I,V){var W=U&&U.prototype instanceof p?U:p,ot=Object.create(W.prototype),it=new L(V||[]);return i(ot,"_invoke",{value:D(R,I,it)}),ot}n.wrap=d;function h(R,U,I){try{return{type:"normal",arg:R.call(U,I)}}catch(V){return{type:"throw",arg:V}}}var u="suspendedStart",f="suspendedYield",_="executing",M="completed",m={};function p(){}function S(){}function C(){}var w={};c(w,a,function(){return this});var A=Object.getPrototypeOf,T=A&&A(A($([])));T&&T!==t&&e.call(T,a)&&(w=T);var g=C.prototype=p.prototype=Object.create(w);S.prototype=C,i(g,"constructor",{value:C,configurable:!0}),i(C,"constructor",{value:S,configurable:!0}),S.displayName=c(C,l,"GeneratorFunction");function b(R){["next","throw","return"].forEach(function(U){c(R,U,function(I){return this._invoke(U,I)})})}n.isGeneratorFunction=function(R){var U=typeof R=="function"&&R.constructor;return U?U===S||(U.displayName||U.name)==="GeneratorFunction":!1},n.mark=function(R){return Object.setPrototypeOf?Object.setPrototypeOf(R,C):(R.__proto__=C,c(R,l,"GeneratorFunction")),R.prototype=Object.create(g),R},n.awrap=function(R){return{__await:R}};function k(R,U){function I(ot,it,B,nt){var rt=h(R[ot],R,it);if(rt.type==="throw")nt(rt.arg);else{var St=rt.arg,lt=St.value;return lt&&typeof lt=="object"&&e.call(lt,"__await")?U.resolve(lt.__await).then(function(Pt){I("next",Pt,B,nt)},function(Pt){I("throw",Pt,B,nt)}):U.resolve(lt).then(function(Pt){St.value=Pt,B(St)},function(Pt){return I("throw",Pt,B,nt)})}}var V;function W(ot,it){function B(){return new U(function(nt,rt){I(ot,it,nt,rt)})}return V=V?V.then(B,B):B()}i(this,"_invoke",{value:W})}b(k.prototype),c(k.prototype,o,function(){return this}),n.AsyncIterator=k,n.async=function(R,U,I,V,W){W===void 0&&(W=Promise);var ot=new k(d(R,U,I,V),W);return n.isGeneratorFunction(U)?ot:ot.next().then(function(it){return it.done?it.value:ot.next()})};function D(R,U,I){var V=u;return function(ot,it){if(V===_)throw new Error("Generator is already running");if(V===M){if(ot==="throw")throw it;return j()}for(I.method=ot,I.arg=it;;){var B=I.delegate;if(B){var nt=F(B,I);if(nt){if(nt===m)continue;return nt}}if(I.method==="next")I.sent=I._sent=I.arg;else if(I.method==="throw"){if(V===u)throw V=M,I.arg;I.dispatchException(I.arg)}else I.method==="return"&&I.abrupt("return",I.arg);V=_;var rt=h(R,U,I);if(rt.type==="normal"){if(V=I.done?M:f,rt.arg===m)continue;return{value:rt.arg,done:I.done}}else rt.type==="throw"&&(V=M,I.method="throw",I.arg=rt.arg)}}}function F(R,U){var I=U.method,V=R.iterator[I];if(V===s)return U.delegate=null,I==="throw"&&R.iterator.return&&(U.method="return",U.arg=s,F(R,U),U.method==="throw")||I!=="return"&&(U.method="throw",U.arg=new TypeError("The iterator does not provide a '"+I+"' method")),m;var W=h(V,R.iterator,U.arg);if(W.type==="throw")return U.method="throw",U.arg=W.arg,U.delegate=null,m;var ot=W.arg;if(!ot)return U.method="throw",U.arg=new TypeError("iterator result is not an object"),U.delegate=null,m;if(ot.done)U[R.resultName]=ot.value,U.next=R.nextLoc,U.method!=="return"&&(U.method="next",U.arg=s);else return ot;return U.delegate=null,m}b(g),c(g,l,"Generator"),c(g,a,function(){return this}),c(g,"toString",function(){return"[object Generator]"});function X(R){var U={tryLoc:R[0]};1 in R&&(U.catchLoc=R[1]),2 in R&&(U.finallyLoc=R[2],U.afterLoc=R[3]),this.tryEntries.push(U)}function Z(R){var U=R.completion||{};U.type="normal",delete U.arg,R.completion=U}function L(R){this.tryEntries=[{tryLoc:"root"}],R.forEach(X,this),this.reset(!0)}n.keys=function(R){var U=Object(R),I=[];for(var V in U)I.push(V);return I.reverse(),function W(){for(;I.length;){var ot=I.pop();if(ot in U)return W.value=ot,W.done=!1,W}return W.done=!0,W}};function $(R){if(R){var U=R[a];if(U)return U.call(R);if(typeof R.next=="function")return R;if(!isNaN(R.length)){var I=-1,V=function W(){for(;++I<R.length;)if(e.call(R,I))return W.value=R[I],W.done=!1,W;return W.value=s,W.done=!0,W};return V.next=V}}return{next:j}}n.values=$;function j(){return{value:s,done:!0}}return L.prototype={constructor:L,reset:function(R){if(this.prev=0,this.next=0,this.sent=this._sent=s,this.done=!1,this.delegate=null,this.method="next",this.arg=s,this.tryEntries.forEach(Z),!R)for(var U in this)U.charAt(0)==="t"&&e.call(this,U)&&!isNaN(+U.slice(1))&&(this[U]=s)},stop:function(){this.done=!0;var R=this.tryEntries[0],U=R.completion;if(U.type==="throw")throw U.arg;return this.rval},dispatchException:function(R){if(this.done)throw R;var U=this;function I(nt,rt){return ot.type="throw",ot.arg=R,U.next=nt,rt&&(U.method="next",U.arg=s),!!rt}for(var V=this.tryEntries.length-1;V>=0;--V){var W=this.tryEntries[V],ot=W.completion;if(W.tryLoc==="root")return I("end");if(W.tryLoc<=this.prev){var it=e.call(W,"catchLoc"),B=e.call(W,"finallyLoc");if(it&&B){if(this.prev<W.catchLoc)return I(W.catchLoc,!0);if(this.prev<W.finallyLoc)return I(W.finallyLoc)}else if(it){if(this.prev<W.catchLoc)return I(W.catchLoc,!0)}else if(B){if(this.prev<W.finallyLoc)return I(W.finallyLoc)}else throw new Error("try statement without catch or finally")}}},abrupt:function(R,U){for(var I=this.tryEntries.length-1;I>=0;--I){var V=this.tryEntries[I];if(V.tryLoc<=this.prev&&e.call(V,"finallyLoc")&&this.prev<V.finallyLoc){var W=V;break}}W&&(R==="break"||R==="continue")&&W.tryLoc<=U&&U<=W.finallyLoc&&(W=null);var ot=W?W.completion:{};return ot.type=R,ot.arg=U,W?(this.method="next",this.next=W.finallyLoc,m):this.complete(ot)},complete:function(R,U){if(R.type==="throw")throw R.arg;return R.type==="break"||R.type==="continue"?this.next=R.arg:R.type==="return"?(this.rval=this.arg=R.arg,this.method="return",this.next="end"):R.type==="normal"&&U&&(this.next=U),m},finish:function(R){for(var U=this.tryEntries.length-1;U>=0;--U){var I=this.tryEntries[U];if(I.finallyLoc===R)return this.complete(I.completion,I.afterLoc),Z(I),m}},catch:function(R){for(var U=this.tryEntries.length-1;U>=0;--U){var I=this.tryEntries[U];if(I.tryLoc===R){var V=I.completion;if(V.type==="throw"){var W=V.arg;Z(I)}return W}}throw new Error("illegal catch attempt")},delegateYield:function(R,U,I){return this.delegate={iterator:$(R),resultName:U,nextLoc:I},this.method==="next"&&(this.arg=s),m}},n}(typeof uh=="object"?uh.exports:{});try{regeneratorRuntime=hh}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=hh:Function("r","regeneratorRuntime = r")(hh)}});var nl=xe((UE,Rf)=>{Rf.exports=(n,t)=>`${n}-${t}-${Math.random().toString(16).slice(3,8)}`});var dh=xe((OE,If)=>{var by=nl(),Pf=0;If.exports=({id:n,action:t,payload:e={}})=>{let i=n;return typeof i>"u"&&(i=by("Job",Pf),Pf+=1),{id:i,action:t,payload:e}}});var il=xe(kr=>{var fh=!1;kr.logging=fh;kr.setLogging=n=>{fh=n};kr.log=(...n)=>fh?console.log.apply(kr,n):null});var Uf=xe((Nf,Df)=>{var wy=dh(),{log:sl}=il(),Ey=nl(),Lf=0;Df.exports=()=>{let n=Ey("Scheduler",Lf),t={},e={},i=[];Lf+=1;let s=()=>i.length,r=()=>Object.keys(t).length,a=()=>{if(i.length!==0){let h=Object.keys(t);for(let u=0;u<h.length;u+=1)if(typeof e[h[u]]>"u"){i[0](t[h[u]]);break}}},o=(h,u)=>new Promise((f,_)=>{let M=wy({action:h,payload:u});i.push(async m=>{i.shift(),e[m.id]=M;try{f(await m[h].apply(Nf,[...u,M.id]))}catch(p){_(p)}finally{delete e[m.id],a()}}),sl(`[${n}]: Add ${M.id} to JobQueue`),sl(`[${n}]: JobQueue length=${i.length}`),a()});return{addWorker:h=>(t[h.id]=h,sl(`[${n}]: Add ${h.id}`),sl(`[${n}]: Number of workers=${r()}`),a(),h.id),addJob:async(h,...u)=>{if(r()===0)throw Error(`[${n}]: You need to have at least one worker before adding jobs`);return o(h,u)},terminate:async()=>{Object.keys(t).forEach(async h=>{await t[h].terminate()}),i=[]},getQueueLen:s,getNumWorkers:r}}});var Ff=xe((BE,Of)=>{function Ty(){return!!(typeof window<"u"&&typeof window.process=="object"&&window.process.type==="renderer"||typeof process<"u"&&typeof process.versions=="object"&&process.versions.electron||typeof navigator=="object"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Electron")>=0)}Of.exports=Ty});var kf=xe((kE,Bf)=>{var Ay=Ff();Bf.exports=n=>{let t={};return typeof WorkerGlobalScope<"u"?t.type="webworker":Ay()?t.type="electron":typeof document=="object"?t.type="browser":typeof process=="object"&&typeof Lu=="function"&&(t.type="node"),typeof n>"u"?t:t[n]}});var Gf=xe((GE,zf)=>{var Cy=kf()("type")==="browser",Ry=Cy?n=>new URL(n,window.location.href).href:n=>n;zf.exports=n=>{let t={...n};return["corePath","workerPath","langPath"].forEach(e=>{n[e]&&(t[e]=Ry(t[e]))}),t}});var Vf=xe((HE,Hf)=>{Hf.exports=n=>{let t=[],e=[],i=[],s=[],r=[];return n.blocks&&n.blocks.forEach(a=>{a.paragraphs.forEach(o=>{o.lines.forEach(l=>{l.words.forEach(c=>{c.symbols.forEach(d=>{r.push({...d,page:n,block:a,paragraph:o,line:l,word:c})}),s.push({...c,page:n,block:a,paragraph:o,line:l})}),i.push({...l,page:n,block:a,paragraph:o})}),e.push({...o,page:n,block:a})}),t.push({...a,page:n})}),{...n,blocks:t,paragraphs:e,lines:i,words:s,symbols:r}}});var ph=xe((VE,Wf)=>{Wf.exports={TESSERACT_ONLY:0,LSTM_ONLY:1,TESSERACT_LSTM_COMBINED:2,DEFAULT:3}});var Xf=xe((WE,Py)=>{Py.exports={name:"tesseract.js",version:"5.1.1",description:"Pure Javascript Multilingual OCR",main:"src/index.js",types:"src/index.d.ts",unpkg:"dist/tesseract.min.js",jsdelivr:"dist/tesseract.min.js",scripts:{start:"node scripts/server.js",build:"rimraf dist && webpack --config scripts/webpack.config.prod.js && rollup -c scripts/rollup.esm.mjs","profile:tesseract":"webpack-bundle-analyzer dist/tesseract-stats.json","profile:worker":"webpack-bundle-analyzer dist/worker-stats.json",prepublishOnly:"npm run build",wait:"rimraf dist && wait-on http://localhost:3000/dist/tesseract.min.js",test:"npm-run-all -p -r start test:all","test:all":"npm-run-all wait test:browser:* test:node:all","test:node":"nyc mocha --exit --bail --require ./scripts/test-helper.js","test:node:all":"npm run test:node -- ./tests/*.test.js","test:browser-tpl":"mocha-headless-chrome -a incognito -a no-sandbox -a disable-setuid-sandbox -a disable-logging -t 300000","test:browser:detect":"npm run test:browser-tpl -- -f ./tests/detect.test.html","test:browser:recognize":"npm run test:browser-tpl -- -f ./tests/recognize.test.html","test:browser:scheduler":"npm run test:browser-tpl -- -f ./tests/scheduler.test.html","test:browser:FS":"npm run test:browser-tpl -- -f ./tests/FS.test.html",lint:"eslint src","lint:fix":"eslint --fix src",postinstall:"opencollective-postinstall || true"},browser:{"./src/worker/node/index.js":"./src/worker/browser/index.js"},author:"",contributors:["jeromewu"],license:"Apache-2.0",devDependencies:{"@babel/core":"^7.21.4","@babel/eslint-parser":"^7.21.3","@babel/preset-env":"^7.21.4","@rollup/plugin-commonjs":"^24.1.0",acorn:"^8.8.2","babel-loader":"^9.1.2",buffer:"^6.0.3",cors:"^2.8.5",eslint:"^7.32.0","eslint-config-airbnb-base":"^14.2.1","eslint-plugin-import":"^2.27.5","expect.js":"^0.3.1",express:"^4.18.2",mocha:"^10.2.0","mocha-headless-chrome":"^4.0.0","npm-run-all":"^4.1.5",nyc:"^15.1.0",rimraf:"^5.0.0",rollup:"^3.20.7","wait-on":"^7.0.1",webpack:"^5.79.0","webpack-bundle-analyzer":"^4.8.0","webpack-cli":"^5.0.1","webpack-dev-middleware":"^6.0.2","rollup-plugin-sourcemaps":"^0.6.3"},dependencies:{"bmp-js":"^0.1.0","idb-keyval":"^6.2.0","is-electron":"^2.2.2","is-url":"^1.2.4","node-fetch":"^2.6.9","opencollective-postinstall":"^2.0.3","regenerator-runtime":"^0.13.3","tesseract.js-core":"^5.1.1","wasm-feature-detect":"^1.2.11",zlibjs:"^0.3.1"},overrides:{"@rollup/pluginutils":"^5.0.2"},repository:{type:"git",url:"https://github.com/naptha/tesseract.js.git"},bugs:{url:"https://github.com/naptha/tesseract.js/issues"},homepage:"https://github.com/naptha/tesseract.js",collective:{type:"opencollective",url:"https://opencollective.com/tesseractjs"}}});var Yf=xe((XE,qf)=>{qf.exports={workerBlobURL:!0,logger:()=>{}}});var Jf=xe((qE,$f)=>{var Iy=Xf().version,Ly=Yf();$f.exports={...Ly,workerPath:`https://cdn.jsdelivr.net/npm/tesseract.js@v${Iy}/dist/worker.min.js`}});var Kf=xe((YE,Zf)=>{Zf.exports=({workerPath:n,workerBlobURL:t})=>{let e;if(Blob&&URL&&t){let i=new Blob([`importScripts("${n}");`],{type:"application/javascript"});e=new Worker(URL.createObjectURL(i))}else e=new Worker(n);return e}});var Qf=xe(($E,jf)=>{jf.exports=n=>{n.terminate()}});var ep=xe((JE,tp)=>{tp.exports=(n,t)=>{n.onmessage=({data:e})=>{t(e)}}});var ip=xe((ZE,np)=>{np.exports=async(n,t)=>{n.postMessage(t)}});var rp=xe((KE,sp)=>{var mh=n=>new Promise((t,e)=>{let i=new FileReader;i.onload=()=>{t(i.result)},i.onerror=({target:{error:{code:s}}})=>{e(Error(`File could not be read! Code=${s}`))},i.readAsArrayBuffer(n)}),gh=async n=>{let t=n;if(typeof n>"u")return"undefined";if(typeof n=="string")/data:image\/([a-zA-Z]*);base64,([^"]*)/.test(n)?t=atob(n.split(",")[1]).split("").map(e=>e.charCodeAt(0)):t=await(await fetch(n)).arrayBuffer();else if(typeof HTMLElement<"u"&&n instanceof HTMLElement)n.tagName==="IMG"&&(t=await gh(n.src)),n.tagName==="VIDEO"&&(t=await gh(n.poster)),n.tagName==="CANVAS"&&await new Promise(e=>{n.toBlob(async i=>{t=await mh(i),e()})});else if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let e=await n.convertToBlob();t=await mh(e)}else(n instanceof File||n instanceof Blob)&&(t=await mh(n));return new Uint8Array(t)};sp.exports=gh});var op=xe((jE,ap)=>{var Ny=Jf(),Dy=Kf(),Uy=Qf(),Oy=ep(),Fy=ip(),By=rp();ap.exports={defaultOptions:Ny,spawnWorker:Dy,terminateWorker:Uy,onMessage:Oy,send:Fy,loadImage:By}});var _h=xe((QE,up)=>{var ky=Gf(),zy=Vf(),Bn=dh(),{log:lp}=il(),Gy=nl(),os=ph(),{defaultOptions:Hy,spawnWorker:Vy,terminateWorker:Wy,onMessage:Xy,loadImage:cp,send:qy}=op(),hp=0;up.exports=async(n="eng",t=os.LSTM_ONLY,e={},i={})=>{let s=Gy("Worker",hp),{logger:r,errorHandler:a,...o}=ky({...Hy,...e}),l={},c={},d=typeof n=="string"?n.split("+"):n,h=t,u=i,f=[os.DEFAULT,os.LSTM_ONLY].includes(t)&&!o.legacyCore,_,M,m=new Promise((it,B)=>{M=it,_=B}),p=it=>{_(it.message)},S=Vy(o);S.onerror=p,hp+=1;let C=(it,B)=>{l[it]=B},w=(it,B)=>{c[it]=B},A=({id:it,action:B,payload:nt})=>new Promise((rt,St)=>{lp(`[${s}]: Start ${it}, action=${B}`);let lt=`${B}-${it}`;C(lt,rt),w(lt,St),qy(S,{workerId:s,jobId:it,action:B,payload:nt})}),T=()=>console.warn("`load` is depreciated and should be removed from code (workers now come pre-loaded)"),g=it=>A(Bn({id:it,action:"load",payload:{options:{lstmOnly:f,corePath:o.corePath,logging:o.logging}}})),b=(it,B,nt)=>A(Bn({id:nt,action:"FS",payload:{method:"writeFile",args:[it,B]}})),k=(it,B)=>A(Bn({id:B,action:"FS",payload:{method:"readFile",args:[it,{encoding:"utf8"}]}})),D=(it,B)=>A(Bn({id:B,action:"FS",payload:{method:"unlink",args:[it]}})),F=(it,B,nt)=>A(Bn({id:nt,action:"FS",payload:{method:it,args:B}})),X=()=>console.warn("`loadLanguage` is depreciated and should be removed from code (workers now come with language pre-loaded)"),Z=(it,B)=>A(Bn({id:B,action:"loadLanguage",payload:{langs:it,options:{langPath:o.langPath,dataPath:o.dataPath,cachePath:o.cachePath,cacheMethod:o.cacheMethod,gzip:o.gzip,lstmOnly:[os.DEFAULT,os.LSTM_ONLY].includes(h)&&!o.legacyLang}}})),L=()=>console.warn("`initialize` is depreciated and should be removed from code (workers now come pre-initialized)"),$=(it,B,nt,rt)=>A(Bn({id:rt,action:"initialize",payload:{langs:it,oem:B,config:nt}})),j=(it="eng",B,nt,rt)=>{if(f&&[os.TESSERACT_ONLY,os.TESSERACT_LSTM_COMBINED].includes(B))throw Error("Legacy model requested but code missing.");let St=B||h;h=St;let lt=nt||u;u=lt;let me=(typeof it=="string"?it.split("+"):it).filter(Lt=>!d.includes(Lt));return d.push(...me),me.length>0?Z(me,rt).then(()=>$(it,St,lt,rt)):$(it,St,lt,rt)},R=(it={},B)=>A(Bn({id:B,action:"setParameters",payload:{params:it}})),U=async(it,B={},nt={blocks:!0,text:!0,hocr:!0,tsv:!0},rt)=>A(Bn({id:rt,action:"recognize",payload:{image:await cp(it),options:B,output:nt}})),I=(it="Tesseract OCR Result",B=!1,nt)=>(console.log("`getPDF` function is depreciated. `recognize` option `savePDF` should be used instead."),A(Bn({id:nt,action:"getPDF",payload:{title:it,textonly:B}}))),V=async(it,B)=>{if(f)throw Error("`worker.detect` requires Legacy model, which was not loaded.");return A(Bn({id:B,action:"detect",payload:{image:await cp(it)}}))},W=async()=>(S!==null&&(Wy(S),S=null),Promise.resolve());Xy(S,({workerId:it,jobId:B,status:nt,action:rt,data:St})=>{let lt=`${rt}-${B}`;if(nt==="resolve"){lp(`[${it}]: Complete ${B}`);let Pt=St;rt==="recognize"?Pt=zy(St):rt==="getPDF"&&(Pt=Array.from({...St,length:Object.keys(St).length})),l[lt]({jobId:B,data:Pt})}else if(nt==="reject")if(c[lt](St),rt==="load"&&_(St),a)a(St);else throw Error(St);else nt==="progress"&&r({...St,userJobId:B})});let ot={id:s,worker:S,setResolve:C,setReject:w,load:T,writeText:b,readText:k,removeFile:D,FS:F,loadLanguage:X,initialize:L,reinitialize:j,setParameters:R,recognize:U,getPDF:I,detect:V,terminate:W};return g().then(()=>Z(n)).then(()=>$(n,t,i)).then(()=>M(ot)).catch(()=>{}),m}});var pp=xe((tT,fp)=>{var dp=_h(),Yy=async(n,t,e)=>{let i=await dp(t,1,e);return i.recognize(n).finally(async()=>{await i.terminate()})},$y=async(n,t)=>{let e=await dp("osd",0,t);return e.detect(n).finally(async()=>{await e.terminate()})};fp.exports={recognize:Yy,detect:$y}});var gp=xe((eT,mp)=>{mp.exports={AFR:"afr",AMH:"amh",ARA:"ara",ASM:"asm",AZE:"aze",AZE_CYRL:"aze_cyrl",BEL:"bel",BEN:"ben",BOD:"bod",BOS:"bos",BUL:"bul",CAT:"cat",CEB:"ceb",CES:"ces",CHI_SIM:"chi_sim",CHI_TRA:"chi_tra",CHR:"chr",CYM:"cym",DAN:"dan",DEU:"deu",DZO:"dzo",ELL:"ell",ENG:"eng",ENM:"enm",EPO:"epo",EST:"est",EUS:"eus",FAS:"fas",FIN:"fin",FRA:"fra",FRK:"frk",FRM:"frm",GLE:"gle",GLG:"glg",GRC:"grc",GUJ:"guj",HAT:"hat",HEB:"heb",HIN:"hin",HRV:"hrv",HUN:"hun",IKU:"iku",IND:"ind",ISL:"isl",ITA:"ita",ITA_OLD:"ita_old",JAV:"jav",JPN:"jpn",KAN:"kan",KAT:"kat",KAT_OLD:"kat_old",KAZ:"kaz",KHM:"khm",KIR:"kir",KOR:"kor",KUR:"kur",LAO:"lao",LAT:"lat",LAV:"lav",LIT:"lit",MAL:"mal",MAR:"mar",MKD:"mkd",MLT:"mlt",MSA:"msa",MYA:"mya",NEP:"nep",NLD:"nld",NOR:"nor",ORI:"ori",PAN:"pan",POL:"pol",POR:"por",PUS:"pus",RON:"ron",RUS:"rus",SAN:"san",SIN:"sin",SLK:"slk",SLV:"slv",SPA:"spa",SPA_OLD:"spa_old",SQI:"sqi",SRP:"srp",SRP_LATN:"srp_latn",SWA:"swa",SWE:"swe",SYR:"syr",TAM:"tam",TEL:"tel",TGK:"tgk",TGL:"tgl",THA:"tha",TIR:"tir",TUR:"tur",UIG:"uig",UKR:"ukr",URD:"urd",UZB:"uzb",UZB_CYRL:"uzb_cyrl",VIE:"vie",YID:"yid"}});var xp=xe((nT,_p)=>{_p.exports={OSD_ONLY:"0",AUTO_OSD:"1",AUTO_ONLY:"2",AUTO:"3",SINGLE_COLUMN:"4",SINGLE_BLOCK_VERT_TEXT:"5",SINGLE_BLOCK:"6",SINGLE_LINE:"7",SINGLE_WORD:"8",CIRCLE_WORD:"9",SINGLE_CHAR:"10",SPARSE_TEXT:"11",SPARSE_TEXT_OSD:"12",RAW_LINE:"13"}});var yp=xe((iT,vp)=>{Cf();var Jy=Uf(),Zy=_h(),Ky=pp(),jy=gp(),Qy=ph(),tM=xp(),{setLogging:eM}=il();vp.exports={languages:jy,OEM:Qy,PSM:tM,createScheduler:Jy,createWorker:Zy,setLogging:eM,...Ky}});var Ym="\u3131\u3132\u3134\u3137\u3138\u3139\u3141\u3142\u3143\u3145\u3146\u3147\u3148\u3149\u314A\u314B\u314C\u314D\u314E",Uu="\u314F\u3150\u3151\u3152\u3153\u3154\u3155\u3156\u3157\u3158\u3159\u315A\u315B\u315C\u315D\u315E\u315F\u3160\u3161\u3162\u3163",Nu=["","\u3131","\u3132","\u3133","\u3134","\u3135","\u3136","\u3137","\u3139","\u313A","\u313B","\u313C","\u313D","\u313E","\u313F","\u3140","\u3141","\u3142","\u3144","\u3145","\u3146","\u3147","\u3148","\u314A","\u314B","\u314C","\u314D","\u314E"],Du={\u3131\u3145:"\u3133",\u3134\u3148:"\u3135",\u3134\u314E:"\u3136",\u3139\u3131:"\u313A",\u3139\u3141:"\u313B",\u3139\u3142:"\u313C",\u3139\u3145:"\u313D",\u3139\u314C:"\u313E",\u3139\u314D:"\u313F",\u3139\u314E:"\u3140",\u3142\u3145:"\u3144"};var zl={\u3157\u314F:"\u3158",\u3157\u3150:"\u3159",\u3157\u3163:"\u315A",\u315C\u3153:"\u315D",\u315C\u3154:"\u315E",\u315C\u3163:"\u315F",\u3161\u3163:"\u3162"},$m=Object.fromEntries(Object.entries(zl).map(([n,t])=>[t,n[0]])),Jm=n=>Uu.includes(n),sa=class{constructor(){this.reset()}reset(){this.done="",this.cur=null,this.last=null}render(t=this.cur){if(!t)return"";if(t.cho&&t.jung){let e=t.jong.length===2?Du[t.jong.join("")]:t.jong[0]||"";return String.fromCharCode(44032+(Ym.indexOf(t.cho)*21+Uu.indexOf(t.jung))*28+Nu.indexOf(e))}return(t.cho||"")+(t.jung||"")}text(){return this.done+this.render()}commit(){this.done+=this.render(),this.cur=null}key(t){Jm(t)?this.vowel(t):this.consonant(t)}consonant(t){let e=this.cur;if(e&&e.cho&&e.jung){if(e.jong.length===0&&Nu.includes(t)){e.jong=[t],this.last="jong";return}if(e.jong.length===1&&Du[e.jong[0]+t]){e.jong.push(t),this.last="jong";return}}this.commit(),this.cur={cho:t,jung:"",jong:[]},this.last="cho"}vowel(t){let e=this.cur;if(e&&e.jong.length){let i=e.jong.pop();this.commit(),this.cur={cho:i,jung:t,jong:[]},this.last="vowel";return}if(e&&e.jung&&this.last==="vowel"&&zl[e.jung+t]){e.jung=zl[e.jung+t];return}if(e&&e.cho&&!e.jung){e.jung=t,this.last="vowel";return}this.commit(),this.cur={cho:null,jung:t,jong:[]},this.last="vowel"}space(){this.commit(),this.done+=" ",this.last=null}back(){let t=this.cur;if(t){if(t.jong.length){t.jong.pop(),this.last=t.jong.length?"jong":"vowel";return}if(t.jung){t.jung=$m[t.jung]||"",this.last=t.jung?"vowel":"cho",!t.jung&&!t.cho&&(this.cur=null);return}this.cur=null,this.last=null;return}this.done=this.done.slice(0,-1),this.last=null}set(t){this.reset(),this.done=t}};var oo="187";var rd=0,gc=1,ad=2;var Tr=1,od=2,Hs=3,Oi=0,je=1,bn=2,ns=0,Vs=1,_c=2,xc=3,vc=4,ld=5;var is=100,cd=101,hd=102,ud=103,dd=104,fd=200,pd=201,md=202,gd=203,yc=204,Mc=205,_d=206,xd=207,vd=208,yd=209,Md=210,Sd=211,bd=212,wd=213,Ed=214,Aa=0,Ca=1,Ra=2,Ls=3,Pa=4,Ia=5,La=6,Na=7,Sc=0,Td=1,Ad=2,Yn=0,bc=1,wc=2,Ec=3,Tc=4,Ac=5,Cc=6,Rc=7;var Pc=300,ss=301,Ws=302,lo=303,co=304,Da=1e3,Hn=1001,Ua=1002,Be=1003,Cd=1004;var Ar=1005;var Je=1006,ho=1007;var fi=1008;var rn=1009,Ic=1010,Lc=1011,Xs=1012,uo=1013,Dn=1014,Un=1015,On=1016,fo=1017,po=1018,rs=1020,Nc=35902,Dc=35899,Uc=1021,Oc=1022,Fn=1023,hi=1026,pi=1027,Fc=1028,mo=1029,Fi=1030,go=1031;var _o=1033,Cr=33776,Rr=33777,Pr=33778,Ir=33779,xo=35840,vo=35841,yo=35842,Mo=35843,So=36196,bo=37492,wo=37496,Eo=37488,To=37489,Lr=37490,Ao=37491,Co=37808,Ro=37809,Po=37810,Io=37811,Lo=37812,No=37813,Do=37814,Uo=37815,Oo=37816,Fo=37817,Bo=37818,ko=37819,zo=37820,Go=37821,Ho=36492,Vo=36494,Wo=36495,Xo=36283,qo=36284,Nr=36285,Yo=36286;var cr=2300,Oa=2301,Ea=2302,cc=2303,hc=2400,uc=2401,dc=2402;var Rd=3200;var $o=0,Pd=1,mi="",$e="srgb",hr="srgb-linear",ur="linear",se="srgb";var Ta=7680;var Id=519,Ld=512,Nd=513,Dd=514,Bc=515,Ud=516,Od=517,kc=518,zc=519,Fd=35044;var Gc="300 es",yn=2e3,Ns=2001;function Zm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Km(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bd(){let n=dr("canvas");return n.style.display="block",n}var Ou={},Ds=null;function Hc(...n){let t="THREE."+n.shift();Ds?Ds("log",t,...n):console.log(t,...n)}function kd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Dt(...n){n=kd(n);let t="THREE."+n.shift();if(Ds)Ds("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ut(...n){n=kd(n);let t="THREE."+n.shift();if(Ds)Ds("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function lr(...n){let t=n.join(" ");t in Ou||(Ou[t]=!0,Dt(...n))}function zd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Gd={[Aa]:Aa,[Ra]:La,[Pa]:Pa,[Ls]:Ia,[Ca]:Ca,[La]:Ra,[Na]:Na,[Ia]:Ls},Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,Fa=180/Math.PI;function Dr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function jm(n,t){return(n%t+t)%t}function Hl(n,t,e){return(1-e)*n+e*t}function Hd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qm(n,t){if(t.constructor===Float32Array)return n;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function tg(n,t){if(t.constructor===Float32Array)return n;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var $c=class $c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$c.prototype.isVector2=!0;var Jt=$c,Xn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3],u=r[a+0],f=r[a+1],_=r[a+2],M=r[a+3];if(h!==M||l!==u||c!==f||d!==_){let m=l*u+c*f+d*_+h*M;m<0&&(u=-u,f=-f,_=-_,M=-M,m=-m);let p=1-o;if(m<.9995){let S=Math.acos(m),C=Math.sin(S);p=Math.sin(p*S)/C,o=Math.sin(o*S)/C,l=l*p+u*o,c=c*p+f*o,d=d*p+_*o,h=h*p+M*o}else{l=l*p+u*o,c=c*p+f*o,d=d*p+_*o,h=h*p+M*o;let S=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=S,c*=S,d*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+d*h+l*f-c*u,t[e+1]=l*_+d*u+c*h-o*f,t[e+2]=c*_+d*f+o*u-l*h,t[e+3]=d*_-o*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),h=o(r/2),u=l(i/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*d*h+c*f*_,this._y=c*f*h-u*d*_,this._z=c*d*_+u*f*h,this._w=c*d*h-u*f*_;break;case"YXZ":this._x=u*d*h+c*f*_,this._y=c*f*h-u*d*_,this._z=c*d*_-u*f*h,this._w=c*d*h+u*f*_;break;case"ZXY":this._x=u*d*h-c*f*_,this._y=c*f*h+u*d*_,this._z=c*d*_+u*f*h,this._w=c*d*h-u*f*_;break;case"ZYX":this._x=u*d*h-c*f*_,this._y=c*f*h+u*d*_,this._z=c*d*_-u*f*h,this._w=c*d*h+u*f*_;break;case"YZX":this._x=u*d*h+c*f*_,this._y=c*f*h+u*d*_,this._z=c*d*_-u*f*h,this._w=c*d*h-u*f*_;break;case"XZY":this._x=u*d*h-c*f*_,this._y=c*f*h-u*d*_,this._z=c*d*_+u*f*h,this._w=c*d*h+u*f*_;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Jc=class Jc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),d=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*d,this.y=i+l*d+o*c-r*h,this.z=s+l*h+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jc.prototype.isVector3=!0;var Y=Jc,Vl=new Y,Fu=new Xn,Zc=class Zc{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],_=i[8],M=s[0],m=s[3],p=s[6],S=s[1],C=s[4],w=s[7],A=s[2],T=s[5],g=s[8];return r[0]=a*M+o*S+l*A,r[3]=a*m+o*C+l*T,r[6]=a*p+o*w+l*g,r[1]=c*M+d*S+h*A,r[4]=c*m+d*C+h*T,r[7]=c*p+d*w+h*g,r[2]=u*M+f*S+_*A,r[5]=u*m+f*C+_*T,r[8]=u*p+f*w+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*a-o*c,u=o*l-d*r,f=c*r-a*l,_=e*h+i*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=h*M,t[1]=(s*c-d*i)*M,t[2]=(o*i-s*a)*M,t[3]=u*M,t[4]=(d*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(i*l-c*e)*M,t[8]=(a*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zc.prototype.isMatrix3=!0;var Ot=Zc,Wl=new Ot,Bu=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let n={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hr]:{primaries:t,whitePoint:i,transfer:ur,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:se,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}var Xt=eg();function ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xs,Ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xs===void 0&&(xs=dr("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ci(e[i]/255)*255):e[i]=ci(e[i]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ng=0,Us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xl(s[a].image)):r.push(Xl(s[a]))}else r=Xl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Xl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ba.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var ig=0,ql=new Y,Ze=class n extends Wn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Hn,s=Hn,r=Je,a=fi,o=Fn,l=rn,c=n.DEFAULT_ANISOTROPY,d=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Dr(),this.name="",this.source=new Us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Da:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Da:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Pc;Ze.DEFAULT_ANISOTROPY=1;var Kc=class Kc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],_=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,w=(f+1)/2,A=(p+1)/2,T=(d+u)/4,g=(h+M)/4,b=(_+m)/4;return C>w&&C>A?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=T/i,r=g/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=T/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=g/r,s=b/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-_)*(m-_)+(h-M)*(h-M)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(h-M)/S,this.z=(u-d)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kc.prototype.isVector4=!0;var ye=Kc,ka=class extends Wn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Us(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends ka{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fr=class extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ao=class ao{constructor(t,e,i,s,r,a,o,l,c,d,h,u,f,_,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,d,h,u,f,_,M,m)}set(t,e,i,s,r,a,o,l,c,d,h,u,f,_,M,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=_,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ao().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*d,f=a*h,_=o*d,M=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+_*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*d,f=l*h,_=c*d,M=c*h;e[0]=u+M*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*d,e[9]=-o,e[2]=f*o-_,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*d,f=l*h,_=c*d,M=c*h;e[0]=u-M*o,e[4]=-a*h,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*d,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*d,f=a*h,_=o*d,M=o*h;e[0]=l*d,e[4]=_*c-f,e[8]=u*c+M,e[1]=l*h,e[5]=M*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,_=o*l,M=o*c;e[0]=l*d,e[4]=M-u*h,e[8]=_*h+f,e[1]=h,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=f*h+_,e[10]=u-M*h}else if(t.order==="XZY"){let u=a*l,f=a*c,_=o*l,M=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+M,e[5]=a*d,e[9]=f*h-_,e[2]=_*h-f,e[6]=o*d,e[10]=M*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sg,t,rg)}lookAt(t,e,i){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),bi.crossVectors(i,hn),bi.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),bi.crossVectors(i,hn)),bi.normalize(),ra.crossVectors(hn,bi),s[0]=bi.x,s[4]=ra.x,s[8]=hn.x,s[1]=bi.y,s[5]=ra.y,s[9]=hn.y,s[2]=bi.z,s[6]=ra.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],_=i[2],M=i[6],m=i[10],p=i[14],S=i[3],C=i[7],w=i[11],A=i[15],T=s[0],g=s[4],b=s[8],k=s[12],D=s[1],F=s[5],X=s[9],Z=s[13],L=s[2],$=s[6],j=s[10],R=s[14],U=s[3],I=s[7],V=s[11],W=s[15];return r[0]=a*T+o*D+l*L+c*U,r[4]=a*g+o*F+l*$+c*I,r[8]=a*b+o*X+l*j+c*V,r[12]=a*k+o*Z+l*R+c*W,r[1]=d*T+h*D+u*L+f*U,r[5]=d*g+h*F+u*$+f*I,r[9]=d*b+h*X+u*j+f*V,r[13]=d*k+h*Z+u*R+f*W,r[2]=_*T+M*D+m*L+p*U,r[6]=_*g+M*F+m*$+p*I,r[10]=_*b+M*X+m*j+p*V,r[14]=_*k+M*Z+m*R+p*W,r[3]=S*T+C*D+w*L+A*U,r[7]=S*g+C*F+w*$+A*I,r[11]=S*b+C*X+w*j+A*V,r[15]=S*k+C*Z+w*R+A*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],_=t[3],M=t[7],m=t[11],p=t[15],S=l*f-c*u,C=o*f-c*h,w=o*u-l*h,A=a*f-c*d,T=a*u-l*d,g=a*h-o*d;return e*(M*S-m*C+p*w)-i*(_*S-m*A+p*T)+s*(_*C-M*A+p*g)-r*(_*w-M*T+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],_=t[12],M=t[13],m=t[14],p=t[15],S=e*o-i*a,C=e*l-s*a,w=e*c-r*a,A=i*l-s*o,T=i*c-r*o,g=s*c-r*l,b=d*M-h*_,k=d*m-u*_,D=d*p-f*_,F=h*m-u*M,X=h*p-f*M,Z=u*p-f*m,L=S*Z-C*X+w*F+A*D-T*k+g*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/L;return t[0]=(o*Z-l*X+c*F)*$,t[1]=(s*X-i*Z-r*F)*$,t[2]=(M*g-m*T+p*A)*$,t[3]=(u*T-h*g-f*A)*$,t[4]=(l*D-a*Z-c*k)*$,t[5]=(e*Z-s*D+r*k)*$,t[6]=(m*w-_*g-p*C)*$,t[7]=(d*g-u*w+f*C)*$,t[8]=(a*X-o*D+c*b)*$,t[9]=(i*D-e*X-r*b)*$,t[10]=(_*T-M*w+p*S)*$,t[11]=(h*w-d*T-f*S)*$,t[12]=(o*k-a*F-l*b)*$,t[13]=(e*F-i*k+s*b)*$,t[14]=(M*C-_*A-m*S)*$,t[15]=(d*A-h*C+u*S)*$,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,h=o+o,u=r*c,f=r*d,_=r*h,M=a*d,m=a*h,p=o*h,S=l*c,C=l*d,w=l*h,A=i.x,T=i.y,g=i.z;return s[0]=(1-(M+p))*A,s[1]=(f+w)*A,s[2]=(_-C)*A,s[3]=0,s[4]=(f-w)*T,s[5]=(1-(u+p))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(_+C)*g,s[9]=(m-S)*g,s[10]=(1-(u+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),l=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,d=1/o,h=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=d,Pn.elements[5]*=d,Pn.elements[6]*=d,Pn.elements[8]*=h,Pn.elements[9]*=h,Pn.elements[10]*=h,e.setFromRotationMatrix(Pn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=yn,l=!1){let c=this.elements,d=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),_,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===yn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ns)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=yn,l=!1){let c=this.elements,d=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),_,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===yn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ns)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ao.prototype.isMatrix4=!0;var ve=ao,vs=new Y,Pn=new ve,sg=new Y(0,0,0),rg=new Y(1,1,1),bi=new Y,ra=new Y,hn=new Y,zu=new ve,Gu=new Xn,ui=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ag=0,Hu=new Y,ys=new Xn,si=new ve,aa=new Y,sr=new Y,og=new Y,lg=new Xn,Vu=new Y(1,0,0),Wu=new Y(0,1,0),Xu=new Y(0,0,1),qu={type:"added"},cg={type:"removed"},Ms={type:"childadded",child:null},Yl={type:"childremoved",child:null},Ke=class n extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Y,e=new ui,i=new Xn,s=new Y(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Ot}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Wu,t)}rotateZ(t){return this.rotateOnAxis(Xu,t)}translateOnAxis(t,e){return Hu.copy(t).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Wu,t)}translateZ(t){return this.translateOnAxis(Xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?aa.copy(t):aa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(sr,aa,this.up):si.lookAt(aa,sr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(si),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qu),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cg),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qu),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,og),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,lg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),h=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ke.DEFAULT_UP=new Y(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qi=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},hg={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,i),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},oa={h:0,s:0,l:0};function $l(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Xt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Xt.workingColorSpace){if(t=jm(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=$l(a,r,t+1/3),this.g=$l(a,r,t),this.b=$l(a,r,t-1/3)}return Xt.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=Vd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Xt.workingToColorSpace(Xe.copy(this),t),Math.round($t(Xe.r*255,0,255))*65536+Math.round($t(Xe.g*255,0,255))*256+Math.round($t(Xe.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.workingToColorSpace(Xe.copy(this),e);let i=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Xt.workingColorSpace){return Xt.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=$e){Xt.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,i=Xe.g,s=Xe.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(oa);let i=Hl(wi.h,oa.h,e),s=Hl(wi.s,oa.s,e),r=Hl(wi.l,oa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new qt;qt.NAMES=Vd;var mr=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},In=new Y,ri=new Y,Jl=new Y,ai=new Y,Ss=new Y,bs=new Y,Yu=new Y,Zl=new Y,Kl=new Y,jl=new Y,Ql=new ye,tc=new ye,ec=new ye,Ci=class n{constructor(t=new Y,e=new Y,i=new Y){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){In.subVectors(s,e),ri.subVectors(i,e),Jl.subVectors(t,e);let a=In.dot(In),o=In.dot(ri),l=In.dot(Jl),c=ri.dot(ri),d=ri.dot(Jl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(c*l-o*d)*u,_=(a*d-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ql.setScalar(0),tc.setScalar(0),ec.setScalar(0),Ql.fromBufferAttribute(t,e),tc.fromBufferAttribute(t,i),ec.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ql,r.x),a.addScaledVector(tc,r.y),a.addScaledVector(ec,r.z),a}static isFrontFacing(t,e,i,s){return In.subVectors(i,e),ri.subVectors(t,e),In.cross(ri).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),In.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,i),bs.subVectors(r,i),Zl.subVectors(t,i);let l=Ss.dot(Zl),c=bs.dot(Zl);if(l<=0&&c<=0)return e.copy(i);Kl.subVectors(t,s);let d=Ss.dot(Kl),h=bs.dot(Kl);if(d>=0&&h<=d)return e.copy(s);let u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(i).addScaledVector(Ss,a);jl.subVectors(t,r);let f=Ss.dot(jl),_=bs.dot(jl);if(_>=0&&f<=_)return e.copy(r);let M=f*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector(bs,o);let m=d*_-f*h;if(m<=0&&h-d>=0&&f-_>=0)return Yu.subVectors(r,s),o=(h-d)/(h-d+(f-_)),e.copy(s).addScaledVector(Yu,o);let p=1/(m+M+u);return a=M*p,o=u*p,e.copy(i).addScaledVector(Ss,a).addScaledVector(bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),ca.subVectors(this.max,rr),ws.subVectors(t.a,rr),Es.subVectors(t.b,rr),Ts.subVectors(t.c,rr),Ei.subVectors(Es,ws),Ti.subVectors(Ts,Es),Ji.subVectors(ws,Ts);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Ji.z,Ji.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Ji.z,0,-Ji.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Ji.y,Ji.x,0];return!nc(e,ws,Es,Ts,ca)||(e=[1,0,0,0,1,0,0,0,1],!nc(e,ws,Es,Ts,ca))?!1:(ha.crossVectors(Ei,Ti),e=[ha.x,ha.y,ha.z],nc(e,ws,Es,Ts,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ln=new Y,la=new Ri,ws=new Y,Es=new Y,Ts=new Y,Ei=new Y,Ti=new Y,Ji=new Y,rr=new Y,ca=new Y,ha=new Y,Zi=new Y;function nc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Zi.fromArray(n,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),d=i.dot(Zi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Ee=new Y,ua=new Jt,ug=0,Vn=class extends Wn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ug++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fd,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?Vc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ua.fromBufferAttribute(this,e),ua.applyMatrix3(t),this.setXY(e,ua.x,ua.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tg(t,this.array)}};var gr=class extends Vn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _r=class extends Vn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Mn=class extends Vn{constructor(t,e,i){super(new Float32Array(t),e,i)}},dg=new Ri,ar=new Y,ic=new Y,Fs=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):dg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ar,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(ic)),this.expandByPoint(ar.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fg=0,vn=new ve,sc=new Ke,As=new Y,un=new Ri,or=new Ri,Fe=new Y,Pi=class n extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zm(t)?_r:gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,i){return vn.makeTranslation(t,e,i),this.applyMatrix4(vn),this}scale(t,e,i){return vn.makeScale(t,e,i),this.applyMatrix4(vn),this}lookAt(t){return sc.lookAt(t),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(un.min,or.min),un.expandByPoint(Fe),Fe.addVectors(un.max,or.max),un.expandByPoint(Fe)):(un.expandByPoint(or.min),un.expandByPoint(or.max))}un.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Fe.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(t,c),Fe.add(As)),s=Math.max(s,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let k=0;k<i.count;k++)o[k]=new Y,l[k]=new Y;let d=new Y,h=new Y,u=new Y,f=new Jt,_=new Jt,M=new Jt,m=new Y,p=new Y;function S(k,D,F){c[k]=c[D]=c[F]=1,d.fromBufferAttribute(i,k),h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,F),f.fromBufferAttribute(r,k),_.fromBufferAttribute(r,D),M.fromBufferAttribute(r,F),h.sub(d),u.sub(d),_.sub(f),M.sub(f);let X=1/(_.x*M.y-M.x*_.y);isFinite(X)&&(m.copy(h).multiplyScalar(M.y).addScaledVector(u,-_.y).multiplyScalar(X),p.copy(u).multiplyScalar(_.x).addScaledVector(h,-M.x).multiplyScalar(X),o[k].add(m),o[D].add(m),o[F].add(m),l[k].add(p),l[D].add(p),l[F].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let k=0,D=C.length;k<D;++k){let F=C[k],X=F.start,Z=F.count;for(let L=X,$=X+Z;L<$;L+=3)S(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let w=new Y,A=new Y,T=new Y,g=new Y;function b(k){T.fromBufferAttribute(s,k),g.copy(T);let D=o[k];w.copy(D),w.sub(T.multiplyScalar(T.dot(D))).normalize(),A.crossVectors(g,D);let X=A.dot(l[k])<0?-1:1;a.setXYZW(k,w.x,w.y,w.z,X)}for(let k=0,D=i.count;k<D;++k)c[k]&&b(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Vn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,d=new Y,h=new Y;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),M=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d),f=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*d;for(let p=0;p<d;p++)u[_++]=c[f++]}return new Vn(u,d,h)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){let u=c[d],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){let f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],h=r[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rc=new Y,pg=new Y,mg=new Ot,Nn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=rc.subVectors(i,e).cross(pg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||mg.getNormalMatrix(t),s=this.coplanarPoint(rc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gg=0,Ii=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Vs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Mc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Nn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var li=new Y,ac=new Y,da=new Y,fa=new Y,Ga=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ac.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),fa.copy(this.origin).sub(ac);let r=t.distanceTo(e)*.5,a=-this.direction.dot(da),o=fa.dot(this.direction),l=-fa.dot(da),c=fa.lengthSq(),d=Math.abs(1-a*a),h,u,f,_;if(d>0)if(h=a*l-o,u=a*o-l,_=r*d,h>=0)if(u>=-_)if(u<=_){let M=1/d;h*=M,u*=M,f=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-_?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c):u<=_?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ac).addScaledVector(da,u),f}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);let i=li.dot(this.direction),s=li.dot(li)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(r=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,M=e.y-a.y,m=e.z-a.z,p=i.x-a.x,S=i.y-a.y,C=i.z-a.z,w=Math.abs(l),A=Math.abs(c),T=Math.abs(d),g,b,k,D,F,X,Z,L,$,j,R,U;if(w>=A&&w>=T?(k=l,X=h,$=_,U=p,l>=0?(g=c,b=d,D=u,F=f,Z=M,L=m,j=S,R=C):(g=d,b=c,D=f,F=u,Z=m,L=M,j=C,R=S)):A>=T?(k=c,X=u,$=M,U=S,c>=0?(g=d,b=l,D=f,F=h,Z=m,L=_,j=C,R=p):(g=l,b=d,D=h,F=f,Z=_,L=m,j=p,R=C)):(k=d,X=f,$=m,U=C,d>=0?(g=l,b=c,D=h,F=u,Z=_,L=M,j=p,R=S):(g=c,b=l,D=u,F=h,Z=M,L=_,j=S,R=p)),k===0)return null;let I=g/k,V=b/k,W=1/k,ot=D-I*X,it=F-V*X,B=Z-I*$,nt=L-V*$,rt=j-I*U,St=R-V*U,lt=rt*nt-St*B,Pt=ot*St-it*rt,me=B*it-nt*ot;if(s){if(lt<0||Pt<0||me<0)return null}else if((lt<0||Pt<0||me<0)&&(lt>0||Pt>0||me>0))return null;let Lt=lt+Pt+me;if(Lt===0)return null;let ae=W*(lt*X+Pt*$+me*U);return(Lt>0?ae<0:ae>0)?null:this.at(ae/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ha=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$u=new ve,Ki=new Ga,pa=new Fs,Ju=new Y,ma=new Y,ga=new Y,_a=new Y,oc=new Y,xa=new Y,Zu=new Y,va=new Y,Sn=class extends Ke{constructor(t=new Pi,e=new Ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],h=r[l];d!==0&&(oc.fromBufferAttribute(h,t),a?xa.addScaledVector(oc,d):xa.addScaledVector(oc.sub(e),d))}e.add(xa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(pa.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(pa,Ju)===null||Ki.origin.distanceToSquared(Ju)>(t.far-t.near)**2))&&($u.copy(r).invert(),Ki.copy(t.ray).applyMatrix4($u),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let m=u[_],p=a[m.materialIndex],S=Math.max(m.start,f.start),C=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=S,A=C;w<A;w+=3){let T=o.getX(w),g=o.getX(w+1),b=o.getX(w+2);s=ya(this,p,t,i,c,d,h,T,g,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=_,p=M;m<p;m+=3){let S=o.getX(m),C=o.getX(m+1),w=o.getX(m+2);s=ya(this,a,t,i,c,d,h,S,C,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let m=u[_],p=a[m.materialIndex],S=Math.max(m.start,f.start),C=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=S,A=C;w<A;w+=3){let T=w,g=w+1,b=w+2;s=ya(this,p,t,i,c,d,h,T,g,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=_,p=M;m<p;m+=3){let S=m,C=m+1,w=m+2;s=ya(this,a,t,i,c,d,h,S,C,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _g(n,t,e,i,s,r,a,o){let l;if(t.side===je?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Oi,o),l===null)return null;va.copy(o),va.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:n}}function ya(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ma),n.getVertexPosition(l,ga),n.getVertexPosition(c,_a);let d=_g(n,t,e,i,ma,ga,_a,Zu);if(d){let h=new Y;Ci.getBarycoord(Zu,ma,ga,_a,h),s&&(d.uv=Ci.getInterpolatedAttribute(s,o,l,c,h,new Jt)),r&&(d.uv1=Ci.getInterpolatedAttribute(r,o,l,c,h,new Jt)),a&&(d.normal=Ci.getInterpolatedAttribute(a,o,l,c,h,new Y),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Y,materialIndex:0};Ci.getNormal(ma,ga,_a,u.normal),d.face=u,d.barycoord=h}return d}var Va=class extends Ze{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Be,d=Be,h,u){super(null,a,o,l,c,d,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=new Fs,xg=new Jt(.5,.5),Ma=new Y,Li=class{constructor(t=new Nn,e=new Nn,i=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],h=r[5],u=r[6],f=r[7],_=r[8],M=r[9],m=r[10],p=r[11],S=r[12],C=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-a,f-d,p-_,A-S).normalize(),s[1].setComponents(c+a,f+d,p+_,A+S).normalize(),s[2].setComponents(c+o,f+h,p+M,A+C).normalize(),s[3].setComponents(c-o,f-h,p-M,A-C).normalize(),i)s[4].setComponents(l,u,m,w).normalize(),s[5].setComponents(c-l,f-u,p-m,A-w).normalize();else if(s[4].setComponents(c-l,f-u,p-m,A-w).normalize(),e===yn)s[5].setComponents(c+l,f+u,p+m,A+w).normalize();else if(e===Ns)s[5].setComponents(l,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);let e=xg.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ma.x=s.normal.x>0?t.max.x:t.min.x,Ma.y=s.normal.y>0?t.max.y:t.min.y,Ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ku=new ve,Wa=class n{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ku.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Li),i[s].setFromProjectionMatrix(Ku,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Li),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var xr=class extends Ze{constructor(t=[],e=ss,i,s,r,a,o,l,c,d){super(t,e,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bs=class extends Ze{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends Ze{constructor(t,e,i=Dn,s,r,a,o=Be,l=Be,c,d=hi,h=1){if(d!==hi&&d!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vr=class extends di{constructor(t,e=Dn,i=ss,s,r,a=Be,o=Be,l,c=hi){let d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yr=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ks=class n extends Pi{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],h=[],u=0,f=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Mn(c,3)),this.setAttribute("normal",new Mn(d,3)),this.setAttribute("uv",new Mn(h,2));function _(M,m,p,S,C,w,A,T,g,b,k){let D=w/g,F=A/b,X=w/2,Z=A/2,L=T/2,$=g+1,j=b+1,R=0,U=0,I=new Y;for(let V=0;V<j;V++){let W=V*F-Z;for(let ot=0;ot<$;ot++){let it=ot*D-X;I[M]=it*S,I[m]=W*C,I[p]=L,c.push(I.x,I.y,I.z),I[M]=0,I[m]=0,I[p]=T>0?1:-1,d.push(I.x,I.y,I.z),h.push(ot/g),h.push(1-V/b),R+=1}}for(let V=0;V<b;V++)for(let W=0;W<g;W++){let ot=u+W+$*V,it=u+W+$*(V+1),B=u+(W+1)+$*(V+1),nt=u+(W+1)+$*V;l.push(ot,it,nt),l.push(it,B,nt),U+=6}o.addGroup(f,U,k),f+=U,u+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ts=class n extends Pi{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,h=t/o,u=e/l,f=[],_=[],M=[],m=[];for(let p=0;p<d;p++){let S=p*u-a;for(let C=0;C<c;C++){let w=C*h-r;_.push(w,-S,0),M.push(0,0,1),m.push(C/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let C=S+c*p,w=S+c*(p+1),A=S+1+c*(p+1),T=S+1+c*p;f.push(C,w,T),f.push(w,A,T)}this.setIndex(f),this.setAttribute("position",new Mn(_,3)),this.setAttribute("normal",new Mn(M,3)),this.setAttribute("uv",new Mn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function as(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ju(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ju(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function qe(n){let t={};for(let e=0;e<n.length;e++){let i=as(n[e]);for(let s in i)t[s]=i[s]}return t}function ju(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function vg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Wc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var Wd={clone:as,merge:qe},yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yg,this.fragmentShader=Mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xa=class extends qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mr=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qa=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Sa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ni=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends Ni{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uc:r=t,o=2*e-i;break;case dc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uc:a=t,l=2*i-e;break;case dc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(i-e)/(s-e),M=_*_,m=M*_,p=-u*m+2*u*M-u*_,S=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*_+1,C=(-1-f)*m+(1.5+f)*M+.5*_,w=f*m-f*M;for(let A=0;A!==o;++A)r[A]=p*a[d+A]+S*a[c+A]+C*a[l+A]+w*a[h+A];return r}},Ja=class extends Ni{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(i-e)/(s-e),h=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*d;return r}},Za=class extends Ni{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ka=class extends Ni{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let _=(i-e)/(s-e),M=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let M=a[c+_],m=a[l+_],p=f*u+_*2,S=h[p],C=h[p+1],w=t*u+_*2,A=d[w],T=d[w+1],g=bg(i,e,S,A,s);r[_]=Xd(g,M,C,T,m)}return r}};function Xd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Sg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function bg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Xd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Sg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cs(e,this.TimeBufferType),this.values=Cs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Cs(t.times,Array),values:Cs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Sa(t.settings)&&(i.settings={inTangents:Cs(t.settings.inTangents,Array),outTangents:Cs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case cr:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case Ea:e=this.InterpolantFactoryMethodSmooth;break;case cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Dt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Ea;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Sa(this.settings)&&(Qu(this.settings.inTangents,t),Qu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Sa(this.settings)&&(td(this.settings.inTangents,t),td(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Km(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ea,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,u=h-i,f=h+i;for(let _=0;_!==i;++_){let M=e[h+_];if(M!==e[u+_]||M!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function td(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Oa;var Di=class extends pn{constructor(t,e,i){super(t,e,i)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=cr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends pn{constructor(t,e,i,s){super(t,e,i,s)}};ja.prototype.ValueTypeName="color";var Qa=class extends pn{constructor(t,e,i,s){super(t,e,i,s)}};Qa.prototype.ValueTypeName="number";var to=class extends Ni{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)Xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sr=class extends pn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends pn{constructor(t,e,i){super(t,e,i)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=cr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends pn{constructor(t,e,i,s){super(t,e,i,s)}};eo.prototype.ValueTypeName="vector";var no=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){let f=c[h],_=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qd=new no,io=class{constructor(t){this.manager=t!==void 0?t:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var lc=new ve,ed=new Y,nd=new Y,so=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(lc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ba=new Y,wa=new Xn,Gn=new Y,wr=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ba,wa,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,wa,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ba,wa,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,wa,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ai=new Y,id=new Jt,sd=new Jt,dn=class extends wr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,id,sd),e.subVectors(sd,id)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var es=class extends wr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fc=class extends so{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new fc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Er=class extends br{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Rs=-90,Ps=1,Gs=class extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Rs,Ps,t,e);s.layers=this.layers,this.add(s);let r=new dn(Rs,Ps,t,e);r.layers=this.layers,this.add(r);let a=new dn(Rs,Ps,t,e);a.layers=this.layers,this.add(a);let o=new dn(Rs,Ps,t,e);o.layers=this.layers,this.add(o);let l=new dn(Rs,Ps,t,e);l.layers=this.layers,this.add(l);let c=new dn(Rs,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ns)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},ro=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Xc="\\[\\]\\.:\\/",wg=new RegExp("["+Xc+"]","g"),qc="[^"+Xc+"]",Eg="[^"+Xc.replace("\\.","")+"]",Tg=/((?:WC+[\/:])*)/.source.replace("WC",qc),Ag=/(WCOD+)?/.source.replace("WCOD",Eg),Cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),Pg=new RegExp("^"+Tg+Ag+Cg+Rg+"$"),Ig=["material","materials","bones","map"],pc=class{constructor(t,e,i){let s=i||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wg,"")}static parseTrackName(t){let e=Pg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ig.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=pc;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JM=new Float32Array(1);var jc=class jc{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};jc.prototype.isMatrix2=!0;var mc=jc;function Yc(n,t,e,i){let s=Lg(i);switch(e){case Uc:return n*t;case Fc:return n*t/s.components*s.byteLength;case mo:return n*t/s.components*s.byteLength;case Fi:return n*t*2/s.components*s.byteLength;case go:return n*t*2/s.components*s.byteLength;case Oc:return n*t*3/s.components*s.byteLength;case Fn:return n*t*4/s.components*s.byteLength;case _o:return n*t*4/s.components*s.byteLength;case Cr:case Rr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Ir:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vo:case Mo:return Math.max(n,16)*Math.max(t,8)/4;case xo:case yo:return Math.max(n,8)*Math.max(t,8)/2;case So:case bo:case Eo:case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wo:case Lr:case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ho:case Vo:case Wo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xo:case qo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Nr:case Yo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lg(n){switch(n){case rn:case Ic:return{byteLength:1,components:1};case Xs:case Lc:case On:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case Dn:case uo:case Un:return{byteLength:4,components:1};case Nc:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oo}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oo);function mf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ng(n){let t=new WeakMap;function e(o,l){let c=o.array,d=o.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let d=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,d);else{h.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<h.length;f++){let _=h[u],M=h[f];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,h[u]=M)}h.length=u+1;for(let f=0,_=h.length;f<_;f++){let M=h[f];n.bufferSubData(c,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$g=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,i0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,s0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",h0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,g0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,E0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,I0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,L0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,D0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,V0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,i_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,c_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,__=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,x_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,M_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,b_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,A_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,C_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,L_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,z_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,G_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,H_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,q_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Y_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,j_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,tx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ex=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ix=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ax=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,lx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ux=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gt={alphahash_fragment:Dg,alphahash_pars_fragment:Ug,alphamap_fragment:Og,alphamap_pars_fragment:Fg,alphatest_fragment:Bg,alphatest_pars_fragment:kg,aomap_fragment:zg,aomap_pars_fragment:Gg,batching_pars_vertex:Hg,batching_vertex:Vg,begin_vertex:Wg,beginnormal_vertex:Xg,bsdfs:qg,iridescence_fragment:Yg,bumpmap_pars_fragment:$g,clipping_planes_fragment:Jg,clipping_planes_pars_fragment:Zg,clipping_planes_pars_vertex:Kg,clipping_planes_vertex:jg,color_fragment:Qg,color_pars_fragment:t0,color_pars_vertex:e0,color_vertex:n0,common:i0,defaultnormal_vertex:s0,displacementmap_pars_vertex:r0,displacementmap_vertex:a0,emissivemap_fragment:o0,emissivemap_pars_fragment:l0,colorspace_fragment:c0,colorspace_pars_fragment:h0,envmap_fragment:u0,envmap_common_pars_fragment:d0,envmap_pars_fragment:f0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:E0,envmap_vertex:m0,fog_vertex:g0,fog_pars_vertex:_0,fog_fragment:x0,fog_pars_fragment:v0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:M0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:b0,lights_pars_begin:w0,lights_toon_fragment:T0,lights_toon_pars_fragment:A0,lights_phong_fragment:C0,lights_phong_pars_fragment:R0,lights_physical_fragment:P0,lights_physical_pars_fragment:I0,lights_fragment_begin:L0,lights_fragment_maps:N0,lights_fragment_end:D0,lightprobes_pars_fragment:U0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:F0,logdepthbuf_pars_vertex:B0,logdepthbuf_vertex:k0,map_fragment:z0,map_pars_fragment:G0,map_particle_fragment:H0,map_particle_pars_fragment:V0,metalnessmap_fragment:W0,metalnessmap_pars_fragment:X0,morphinstance_vertex:q0,morphcolor_vertex:Y0,morphnormal_vertex:$0,morphtarget_pars_vertex:J0,morphtarget_vertex:Z0,normal_fragment_begin:K0,normal_fragment_maps:j0,normal_pars_fragment:Q0,normal_pars_vertex:t_,normal_vertex:e_,normalmap_pars_fragment:n_,clearcoat_normal_fragment_begin:i_,clearcoat_normal_fragment_maps:s_,clearcoat_pars_fragment:r_,iridescence_pars_fragment:a_,opaque_fragment:o_,packing:l_,premultiplied_alpha_fragment:c_,project_vertex:h_,dithering_fragment:u_,dithering_pars_fragment:d_,roughnessmap_fragment:f_,roughnessmap_pars_fragment:p_,shadowmap_pars_fragment:m_,shadowmap_pars_vertex:g_,shadowmap_vertex:__,shadowmask_pars_fragment:x_,skinbase_vertex:v_,skinning_pars_vertex:y_,skinning_vertex:M_,skinnormal_vertex:S_,specularmap_fragment:b_,specularmap_pars_fragment:w_,tonemapping_fragment:E_,tonemapping_pars_fragment:T_,transmission_fragment:A_,transmission_pars_fragment:C_,uv_pars_fragment:R_,uv_pars_vertex:P_,uv_vertex:I_,worldpos_vertex:L_,background_vert:N_,background_frag:D_,backgroundCube_vert:U_,backgroundCube_frag:O_,cube_vert:F_,cube_frag:B_,depth_vert:k_,depth_frag:z_,distance_vert:G_,distance_frag:H_,equirect_vert:V_,equirect_frag:W_,linedashed_vert:X_,linedashed_frag:q_,meshbasic_vert:Y_,meshbasic_frag:$_,meshlambert_vert:J_,meshlambert_frag:Z_,meshmatcap_vert:K_,meshmatcap_frag:j_,meshnormal_vert:Q_,meshnormal_frag:tx,meshphong_vert:ex,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:ax,points_vert:ox,points_frag:lx,shadow_vert:cx,shadow_frag:hx,sprite_vert:ux,sprite_frag:dx},yt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Jn={basic:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:qe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:qe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:qe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:qe([yt.points,yt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:qe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:qe([yt.common,yt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:qe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:qe([yt.sprite,yt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:qe([yt.common,yt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:qe([yt.lights,yt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Jn.physical={uniforms:qe([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Jo={r:0,b:0,g:0},fx=new ve,gf=new Ot;gf.set(-1,0,0,0,1,0,0,0,1);function px(n,t,e,i,s,r){let a=new qt(0),o=s===!0?0:1,l,c,d=null,h=0,u=null;function f(S){let C=S.isScene===!0?S.background:null;if(C&&C.isTexture){let w=S.backgroundBlurriness>0;C=t.get(C,w)}return C}function _(S){let C=!1,w=f(S);w===null?m(a,o):w&&w.isColor&&(m(w,1),C=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(S,C){let w=f(C);w&&w.isCubeTexture?(c===void 0&&(c=new Sn(new ks(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:as(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(C.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gf),c.material.toneMapped=Xt.getTransfer(w.colorSpace)!==se,(d!==w||h!==w.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=w,h=w.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Sn(new ts(2,2),new qn({name:"BackgroundMaterial",uniforms:as(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(w.colorSpace)!==se,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||h!==w.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=w,h=w.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,C){S.getRGB(Jo,Wc(n)),e.buffers.color.setClear(Jo.r,Jo.g,Jo.b,C,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,C=1){a.set(S),o=C,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:_,addToRenderList:M,dispose:p}}function mx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(F,X,Z,L,$){let j=!1,R=h(F,L,Z,X);r!==R&&(r=R,c(r.object)),j=f(F,L,Z,$),j&&_(F,L,Z,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,w(F,X,Z,L),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function d(F){return n.deleteVertexArray(F)}function h(F,X,Z,L){let $=L.wireframe===!0,j=i[X.id];j===void 0&&(j={},i[X.id]=j);let R=F.isInstancedMesh===!0?F.id:0,U=j[R];U===void 0&&(U={},j[R]=U);let I=U[Z.id];I===void 0&&(I={},U[Z.id]=I);let V=I[$];return V===void 0&&(V=u(l()),I[$]=V),V}function u(F){let X=[],Z=[],L=[];for(let $=0;$<e;$++)X[$]=0,Z[$]=0,L[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:Z,attributeDivisors:L,object:F,attributes:{},index:null}}function f(F,X,Z,L){let $=r.attributes,j=X.attributes,R=0,U=Z.getAttributes();for(let I in U)if(U[I].location>=0){let W=$[I],ot=j[I];if(ot===void 0&&(I==="instanceMatrix"&&F.instanceMatrix&&(ot=F.instanceMatrix),I==="instanceColor"&&F.instanceColor&&(ot=F.instanceColor)),W===void 0||W.attribute!==ot||ot&&W.data!==ot.data)return!0;R++}return r.attributesNum!==R||r.index!==L}function _(F,X,Z,L){let $={},j=X.attributes,R=0,U=Z.getAttributes();for(let I in U)if(U[I].location>=0){let W=j[I];W===void 0&&(I==="instanceMatrix"&&F.instanceMatrix&&(W=F.instanceMatrix),I==="instanceColor"&&F.instanceColor&&(W=F.instanceColor));let ot={};ot.attribute=W,W&&W.data&&(ot.data=W.data),$[I]=ot,R++}r.attributes=$,r.attributesNum=R,r.index=L}function M(){let F=r.newAttributes;for(let X=0,Z=F.length;X<Z;X++)F[X]=0}function m(F){p(F,0)}function p(F,X){let Z=r.newAttributes,L=r.enabledAttributes,$=r.attributeDivisors;Z[F]=1,L[F]===0&&(n.enableVertexAttribArray(F),L[F]=1),$[F]!==X&&(n.vertexAttribDivisor(F,X),$[F]=X)}function S(){let F=r.newAttributes,X=r.enabledAttributes;for(let Z=0,L=X.length;Z<L;Z++)X[Z]!==F[Z]&&(n.disableVertexAttribArray(Z),X[Z]=0)}function C(F,X,Z,L,$,j,R){R===!0?n.vertexAttribIPointer(F,X,Z,$,j):n.vertexAttribPointer(F,X,Z,L,$,j)}function w(F,X,Z,L){M();let $=L.attributes,j=Z.getAttributes(),R=X.defaultAttributeValues;for(let U in j){let I=j[U];if(I.location>=0){let V=$[U];if(V===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(V=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(V=F.instanceColor)),V!==void 0){let W=V.normalized,ot=V.itemSize,it=t.get(V);if(it===void 0)continue;let B=it.buffer,nt=it.type,rt=it.bytesPerElement,St=nt===n.INT||nt===n.UNSIGNED_INT||V.gpuType===uo;if(V.isInterleavedBufferAttribute){let lt=V.data,Pt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,me=V.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Lt=0;Lt<I.locationSize;Lt++)p(I.location+Lt,lt.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Lt=0;Lt<I.locationSize;Lt++)m(I.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,B);for(let Lt=0;Lt<I.locationSize;Lt++)C(I.location+Lt,ot/I.locationSize,nt,W,Pt*rt,(me+ot/I.locationSize*Lt)*rt,St)}else{if(V.isInstancedBufferAttribute){for(let lt=0;lt<I.locationSize;lt++)p(I.location+lt,V.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let lt=0;lt<I.locationSize;lt++)m(I.location+lt);n.bindBuffer(n.ARRAY_BUFFER,B);for(let lt=0;lt<I.locationSize;lt++)C(I.location+lt,ot/I.locationSize,nt,W,ot*rt,ot/I.locationSize*lt*rt,St)}}else if(R!==void 0){let W=R[U];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(I.location,W);break;case 3:n.vertexAttrib3fv(I.location,W);break;case 4:n.vertexAttrib4fv(I.location,W);break;default:n.vertexAttrib1fv(I.location,W)}}}}S()}function A(){k();for(let F in i){let X=i[F];for(let Z in X){let L=X[Z];for(let $ in L){let j=L[$];for(let R in j)d(j[R].object),delete j[R];delete L[$]}}delete i[F]}}function T(F){if(i[F.id]===void 0)return;let X=i[F.id];for(let Z in X){let L=X[Z];for(let $ in L){let j=L[$];for(let R in j)d(j[R].object),delete j[R];delete L[$]}}delete i[F.id]}function g(F){for(let X in i){let Z=i[X];for(let L in Z){let $=Z[L];if($[F.id]===void 0)continue;let j=$[F.id];for(let R in j)d(j[R].object),delete j[R];delete $[F.id]}}}function b(F){for(let X in i){let Z=i[X],L=F.isInstancedMesh===!0?F.id:0,$=Z[L];if($!==void 0){for(let j in $){let R=$[j];for(let U in R)d(R[U].object),delete R[U];delete $[j]}delete Z[L],Object.keys(Z).length===0&&delete i[X]}}}function k(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:D,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function gx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _x(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Fn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==rn&&g!==Un&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Dt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:w,maxSamples:A,samples:T}}function xx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Nn,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){let _=h.clippingPlanes,M=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||_===null||_.length===0||r&&!m)r?d(null):c();else{let S=r?0:i,C=S*4,w=p.clippingState||null;l.value=w,w=d(_,u,C,f);for(let A=0;A!==C;++A)w[A]=e[A];p.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,_){let M=h!==null?h.length:0,m=null;if(M!==0){if(m=l.value,_!==!0||m===null){let p=f+M*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let C=0,w=f;C!==M;++C,w+=4)a.copy(h[C]).applyMatrix4(S,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var Fr=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ks(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:as(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:ns});r.uniforms.tEquirect.value=e;let a=new Sn(s,r),o=e.minFilter;return e.minFilter===fi&&(e.minFilter=Je),new Gs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Yd=256,vx=3,yx=20,_f=256,xf=16,Mx=3,Sx=new Y,bx=new qt,Ko=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new Sn(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Sx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(bx));let m=new Gs(i,s,d);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=M,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yd,Hd(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===Ws?this._setSize(t.image.length===0?Yd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=$d(t,!1,!1),i=Math.log2(t)-vx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$d(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ss||t.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wx(),this._integrationMaterial=Ex());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/xf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Mx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(_f*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Tx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function $d(n,t,e){return new Fr(n,{minFilter:fi,generateMipmaps:t,type:On,colorSpace:hr,depthBuffer:e})}function Br(n,t,e){return new qn({name:n,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:je,blending:ns,depthTest:!1,depthWrite:!1})}function wx(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_f}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ex(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tx(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jd(){return Br("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Zd(){return Br("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ax(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===lo||f===co)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let M=new Fr(_.height);return M.fromEquirectangularTexture(n,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===lo||f===co,M=f===ss||f===Ws;if(_||M){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Ko(n)),m=_?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return _&&S&&S.height>0||M&&S&&l(S)?(i===null&&(i=new Ko(n)),m=_?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,f){return f===lo?u.mapping=ss:f===co&&(u.mapping=Ws),u}function l(u){let f=0,_=6;for(let M=0;M<_;M++)u[M]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Cx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&lr("WebGLRenderer: "+i+" extension not supported."),s}}}function Rx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(t.remove(M),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function d(_){let M=_.attributes;for(let m in M)t.update(M[m],n.ARRAY_BUFFER)}function h(_){let M=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let S=M!==null?M.array.length:m.array.length/3-1,C=m.count>=65535?_r:gr,w=new C(Math.ceil(S/3)*6,1),A=w.array;if(M!==null){let g=M.array;p=M.version;for(let b=0,k=0;b<S;b+=3){let D=g[b+0],F=g[b+1],X=g[b+2];A[k++]=D,A[k++]=F,A[k++]=F,A[k++]=X,A[k++]=X,A[k++]=D}}else{p=m.version;for(let g=0,b=0;g<S;g+=3){let k=g+0,D=g+1,F=g+2;A[b++]=k,A[b++]=D,A[b++]=D,A[b++]=F,A[b++]=F,A[b++]=k}}w.version=p;let T=r.get(_);T&&t.remove(T),r.set(_,w)}function u(_){let M=r.get(_);if(M){let m=_.index;m!==null&&M.version<m.version&&h(_)}else h(_);return r.get(_)}function f(){for(let _ in s){let M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:d,getWireframeAttribute:u,dispose:f}}function Px(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){n.drawElements(i,u,r,h*a),e.update(u,i,1)}function c(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,h*a,f),e.update(u,i,f))}function d(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,f);let M=0;for(let m=0;m<f;m++)M+=u[m];e.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Ix(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Lx(n,t,e){let i=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==h){let k=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;f===!0&&(C=1),_===!0&&(C=2),M===!0&&(C=3);let w=o.attributes.position.count*C,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let T=new Float32Array(w*A*4*h),g=new fr(T,w,A,h);g.type=Un,g.needsUpdate=!0;let b=C*4;for(let D=0;D<h;D++){let F=m[D],X=p[D],Z=S[D],L=w*A*4*D;for(let $=0;$<F.count;$++){let j=$*b;f===!0&&(s.fromBufferAttribute(F,$),T[L+j+0]=s.x,T[L+j+1]=s.y,T[L+j+2]=s.z,T[L+j+3]=0),_===!0&&(s.fromBufferAttribute(X,$),T[L+j+4]=s.x,T[L+j+5]=s.y,T[L+j+6]=s.z,T[L+j+7]=0),M===!0&&(s.fromBufferAttribute(Z,$),T[L+j+8]=s.x,T[L+j+9]=s.y,T[L+j+10]=s.z,T[L+j+11]=Z.itemSize===4?s.w:1)}}u={count:h,texture:g,size:new Jt(w,A)},i.set(o,u),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Nx(n,t,e,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var Dx={[bc]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Tc]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Rc]:"NEUTRAL_TONE_MAPPING",[Ac]:"CUSTOM_TONE_MAPPING"};function Ux(n,t,e,i,s,r){let a=new fn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Pi;d.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Mn([0,2,0,0,2,0],2));let h=new Xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Sn(d,h),f=new es(-1,1,1,-1,0,1),_=null,M=null,m=!1,p,S=null,C=[],w=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let g=0;g<C.length;g++){let b=C[g];b.setSize&&b.setSize(A,T)}},this.setEffects=function(A){C=A,w=C.length>0&&C[0].isRenderPass===!0;let T=a.width,g=a.height;C.length>0&&o===null&&(o=new fn(T,g,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new fn(T,g,{type:On,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&C.some(k=>k.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new di(T,g),r===!0&&(c.format=pi,c.type=rs)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let k=0;k<C.length;k++){let D=C[k];D.setSize&&D.setSize(T,g),b&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(A,T){if(m||A.toneMapping===Yn&&C.length===0)return!1;if(S=T,T!==null){let g=T.width,b=T.height;(a.width!==g||a.height!==b)&&this.setSize(g,b)}return w===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Yn,!0},this.hasRenderPass=function(){return w},this.end=function(A,T){A.toneMapping=p,m=!0;let g=a,b=o;for(let k=0;k<C.length;k++){let D=C[k];D.enabled!==!1&&(D.render(A,b,g,T),D.needsSwap!==!1&&(g=b,b=b===o?l:o))}if(_!==A.outputColorSpace||M!==A.toneMapping){_=A.outputColorSpace,M=A.toneMapping,h.defines={},Xt.getTransfer(_)===se&&(h.defines.SRGB_TRANSFER="");let k=Dx[M];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(S),A.render(u,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),h.dispose()}}var vf=new Ze,yf=new di(1,1),Mf=new vr(1),Sf=new fr,bf=new za,wf=new xr,Kd=[],jd=[],Qd=new Float32Array(16),tf=new Float32Array(9),ef=new Float32Array(4);function Ys(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Re(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Pe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qo(n,t){let e=jd[t];e===void 0&&(e=new Int32Array(t),jd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ox(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2fv(this.addr,t),Pe(e,t)}}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;n.uniform3fv(this.addr,t),Pe(e,t)}}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4fv(this.addr,t),Pe(e,t)}}function zx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;ef.set(i),n.uniformMatrix2fv(this.addr,!1,ef),Pe(e,i)}}function Gx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;tf.set(i),n.uniformMatrix3fv(this.addr,!1,tf),Pe(e,i)}}function Hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;Qd.set(i),n.uniformMatrix4fv(this.addr,!1,Qd),Pe(e,i)}}function Vx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2iv(this.addr,t),Pe(e,t)}}function Xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3iv(this.addr,t),Pe(e,t)}}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4iv(this.addr,t),Pe(e,t)}}function Yx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2uiv(this.addr,t),Pe(e,t)}}function Jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3uiv(this.addr,t),Pe(e,t)}}function Zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4uiv(this.addr,t),Pe(e,t)}}function tl(n){return n.version===0&&(n.compareFunction=zc,n.needsUpdate=!0),n}function Kx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=tl(yf):r=vf,e.setTexture2D(t||r,s)}function jx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||bf,s)}function Qx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=tl(Mf):r=wf,e.setTextureCube(t||r,s)}function tv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Sf,s)}function ev(n){switch(n){case 5126:return Ox;case 35664:return Fx;case 35665:return Bx;case 35666:return kx;case 35674:return zx;case 35675:return Gx;case 35676:return Hx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return $x;case 36295:return Jx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return tv}}function nv(n,t){n.uniform1fv(this.addr,t)}function iv(n,t){let e=Ys(t,this.size,2);n.uniform2fv(this.addr,e)}function sv(n,t){let e=Ys(t,this.size,3);n.uniform3fv(this.addr,e)}function rv(n,t){let e=Ys(t,this.size,4);n.uniform4fv(this.addr,e)}function av(n,t){let e=Ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ov(n,t){let e=Ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function lv(n,t){let e=Ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function cv(n,t){n.uniform1iv(this.addr,t)}function hv(n,t){n.uniform2iv(this.addr,t)}function uv(n,t){n.uniform3iv(this.addr,t)}function dv(n,t){n.uniform4iv(this.addr,t)}function fv(n,t){n.uniform1uiv(this.addr,t)}function pv(n,t){n.uniform2uiv(this.addr,t)}function mv(n,t){n.uniform3uiv(this.addr,t)}function gv(n,t){n.uniform4uiv(this.addr,t)}function _v(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=tl(yf):a=vf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function xv(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bf,r[a])}function vv(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=tl(Mf):a=wf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function yv(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sf,r[a])}function Mv(n){switch(n){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return av;case 35675:return ov;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return yv}}var eh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ev(e.type)}},nh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mv(e.type)}},ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function nf(n,t){n.seq.push(t),n.map[t.id]=t}function Sv(n,t,e){let i=n.name,s=i.length;for(Qc.lastIndex=0;;){let r=Qc.exec(i),a=Qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nf(e,c===void 0?new eh(o,n,t):new nh(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new ih(o),nf(e,h)),e=h}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Sv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function sf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var bv=37297,wv=0;function Ev(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var rf=new Ot;function Tv(n){Xt._getMatrix(rf,Xt.workingColorSpace,n);let t=`mat3( ${rf.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(n)){case ur:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function af(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ev(n.getShaderSource(t),o)}else return r}function Av(n,t){let e=Tv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cv={[bc]:"Linear",[wc]:"Reinhard",[Ec]:"Cineon",[Tc]:"ACESFilmic",[Cc]:"AgX",[Rc]:"Neutral",[Ac]:"Custom"};function Rv(n,t){let e=Cv[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zo=new Y;function Pv(){Xt.getLuminanceCoefficients(Zo);let n=Zo.x.toFixed(4),t=Zo.y.toFixed(4),e=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Lv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Nv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Or(n){return n!==""}function of(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(n){return n.replace(Dv,Uv)}function Uv(n,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sh(e)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(n){return n.replace(Ov,Fv)}function Fv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Bv={[Tr]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function kv(n){return Bv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zv={[Ws]:"ENVMAP_MODE_REFRACTION"};function Gv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hv={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[Td]:"ENVMAP_BLENDING_MIX",[Ad]:"ENVMAP_BLENDING_ADD"};function Vv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Hv[n.combine]||"ENVMAP_BLENDING_NONE"}function Wv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=kv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Gv(e),h=Vv(e),u=Iv(e),f=Lv(r),_=s.createProgram(),M,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Or).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Or).join(`
`),m.length>0&&(m+=`
`)):(M=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),m=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?Rv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Av("linearToOutputTexel",e.outputColorSpace),Pv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=sh(a),a=of(a,e),a=lf(a,e),o=sh(o),o=of(o,e),o=lf(o,e),a=cf(a),o=cf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=p+M+a,C=p+m+o,w=sf(s,s.VERTEX_SHADER,S),A=sf(s,s.FRAGMENT_SHADER,C);s.attachShader(_,w),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(D){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(w)||"",Z=s.getShaderInfoLog(A)||"",L=F.trim(),$=X.trim(),j=Z.trim(),R=!0,U=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,A);else{let I=af(s,w,"vertex"),V=af(s,A,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+L+`
`+I+`
`+V)}else L!==""?Dt("WebGLProgram: Program Info Log:",L):($===""||j==="")&&(U=!1);U&&(D.diagnostics={runnable:R,programLog:L,vertexShader:{log:$,prefix:M},fragmentShader:{log:j,prefix:m}})}s.deleteShader(w),s.deleteShader(A),g=new qs(s,_),b=Nv(s,_)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(_,bv)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}var Xv=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ah(t),e.set(t,i)),i}},ah=class{constructor(t){this.id=Xv++,this.code=t,this.usedTimes=0}};function qv(n){return n===Fi||n===Lr||n===Nr}function Yv(n,t,e,i,s,r){let a=new pr,o=new rh,l=new Set,c=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,k,D,F,X){let Z=D.fog,L=F.geometry,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?D.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,R=t.get(g.envMap||$,j),U=u[g.type],I=i.precision;g.precision!==null&&(I=i.getMaxPrecision(g.precision),I!==g.precision&&Dt("WebGLProgram.getParameters:",g.precision,"not supported, using",I,"instead."));let V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=V!==void 0?V.length:0,ot=0;L.morphAttributes.position!==void 0&&(ot=1),L.morphAttributes.normal!==void 0&&(ot=2),L.morphAttributes.color!==void 0&&(ot=3);let it,B,nt,rt;if(U){let vt=Jn[U];it=vt.vertexShader,B=vt.fragmentShader}else{it=g.vertexShader,B=g.fragmentShader;let vt=o.getVertexShaderStage(g),oe=o.getFragmentShaderStage(g);o.update(g,vt,oe),nt=vt.id,rt=oe.id}let St=n.getRenderTarget(),lt=n.state.buffers.depth.getReversed(),Pt=F.isInstancedMesh===!0,me=F.isBatchedMesh===!0,Lt=!!g.map,ae=!!g.matcap,ce=!!R,Ht=ce&&R.isPMREMTexture===!0,ze=!!g.aoMap,Ae=!!g.lightMap,sn=!!g.bumpMap&&g.wireframe===!1,Me=!!g.normalMap,zn=!!g.displacementMap,De=!!g.emissiveMap,mn=!!g.metalnessMap,gn=!!g.roughnessMap,_n=g.anisotropy>0,O=g.clearcoat>0,xn=g.diffuseRoughness>0,ge=g.dispersion>0,_e=g.retroreflectivity>0,xt=g.iridescence>0,Ce=g.sheen>0,Nt=g.transmission>0,Ft=_n&&!!g.anisotropyMap,E=O&&!!g.clearcoatMap,x=O&&!!g.clearcoatNormalMap,G=O&&!!g.clearcoatRoughnessMap,st=xn&&!!g.diffuseRoughnessMap,et=xt&&!!g.iridescenceMap,ht=xt&&!!g.iridescenceThicknessMap,gt=Ce&&!!g.sheenColorMap,K=Ce&&!!g.sheenRoughnessMap,Q=!!g.specularMap,ft=!!g.specularColorMap,P=!!g.specularIntensityMap,tt=Nt&&!!g.transmissionMap,J=Nt&&!!g.thicknessMap,pt=!!g.gradientMap,ct=!!g.alphaMap,ut=g.alphaTest>0,Rt=!!g.alphaHash,zt=!!g.extensions,at=Yn;g.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(at=n.toneMapping);let It=Ht?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,kt={shaderID:U,shaderType:g.type,shaderName:g.name,vertexShader:it,fragmentShader:B,defines:g.defines,customVertexShaderID:nt,customFragmentShaderID:rt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:I,batching:me,batchingColor:me&&F._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&F.instanceColor!==null,instancingMorph:Pt&&F.morphTexture!==null,outputColorSpace:St===null?n.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Xt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Lt,matcap:ae,envMap:ce,envMapMode:ce&&R.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?It.length-1:null,envMapSize:Ht?It[0].width:null,aoMap:ze,lightMap:Ae,bumpMap:sn,normalMap:Me,displacementMap:zn,emissiveMap:De,normalMapObjectSpace:Me&&g.normalMapType===Pd,normalMapTangentSpace:Me&&g.normalMapType===$o,packedNormalMap:Me&&g.normalMapType===$o&&qv(g.normalMap.format),metalnessMap:mn,roughnessMap:gn,anisotropy:_n,anisotropyMap:Ft,clearcoat:O,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:xn,diffuseRoughnessMap:st,dispersion:ge,retroreflection:_e,iridescence:xt,iridescenceMap:et,iridescenceThicknessMap:ht,sheen:Ce,sheenColorMap:gt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:ft,specularIntensityMap:P,transmission:Nt,transmissionMap:tt,thicknessMap:J,gradientMap:pt,opaque:g.transparent===!1&&g.blending===Vs&&g.alphaToCoverage===!1,alphaMap:ct,alphaTest:ut,alphaHash:Rt,combine:g.combine,mapUv:Lt&&f(g.map.channel),aoMapUv:ze&&f(g.aoMap.channel),lightMapUv:Ae&&f(g.lightMap.channel),bumpMapUv:sn&&f(g.bumpMap.channel),normalMapUv:Me&&f(g.normalMap.channel),displacementMapUv:zn&&f(g.displacementMap.channel),emissiveMapUv:De&&f(g.emissiveMap.channel),metalnessMapUv:mn&&f(g.metalnessMap.channel),roughnessMapUv:gn&&f(g.roughnessMap.channel),anisotropyMapUv:Ft&&f(g.anisotropyMap.channel),clearcoatMapUv:E&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(g.sheenRoughnessMap.channel),specularMapUv:Q&&f(g.specularMap.channel),specularColorMapUv:ft&&f(g.specularColorMap.channel),specularIntensityMapUv:P&&f(g.specularIntensityMap.channel),transmissionMapUv:tt&&f(g.transmissionMap.channel),thicknessMapUv:J&&f(g.thicknessMap.channel),alphaMapUv:ct&&f(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Me||_n),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(Lt||ct),fog:!!Z,useFog:g.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&Me===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:lt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ot,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:X.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Lt&&g.map.isVideoTexture===!0&&Xt.getTransfer(g.map.colorSpace)===se,decodeVideoTextureEmissive:De&&g.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(g.emissiveMap.colorSpace)===se,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===bn,flipSided:g.side===je,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:zt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&g.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function M(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let k in g.defines)b.push(k),b.push(g.defines[k]);return g.isRawShaderMaterial===!1&&(m(b,g),p(b,g),b.push(n.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){let b=u[g.type],k;if(b){let D=Jn[b];k=Wd.clone(D.uniforms)}else k=g.uniforms;return k}function C(g,b){let k=d.get(b);return k!==void 0?++k.usedTimes:(k=new Wv(n,b,g,s),c.push(k),d.set(b,k)),k}function w(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),d.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:S,acquireProgram:C,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:T}}function $v(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Jv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function uf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function df(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,M,m,p){let S=n[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:p},n[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=_,S.materialVariant=a(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=m,S.group=p),t++,S}function l(u,f,_,M,m,p,S){S.reversedDepth===!0&&(m=-m);let C=o(u,f,_,M,m,p);_.transmission>0?i.push(C):_.transparent===!0?s.push(C):e.push(C)}function c(u,f,_,M,m,p){let S=o(u,f,_,M,m,p);_.transmission>0?i.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function d(u,f){e.length>1&&e.sort(u||Jv),i.length>1&&i.sort(f||uf),s.length>1&&s.sort(f||uf)}function h(){for(let u=t,f=n.length;u<f;u++){let _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function Zv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new df,n.set(i,[a])):s>=r.length?(a=new df,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Kv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new qt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[t.id]=e,e}}}function jv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Qv=0;function ty(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ey(n){let t=new Kv,e=jv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);let s=new Y,r=new ve,a=new ve;function o(c){let d=0,h=0,u=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let f=0,_=0,M=0,m=0,p=0,S=0,C=0,w=0,A=0,T=0,g=0,b=0,k=0,D=0;c.sort(ty);for(let X=0,Z=c.length;X<Z;X++){let L=c[X],$=L.color,j=L.intensity,R=L.distance,U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Fi?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=$.r*j,h+=$.g*j,u+=$.b*j;else if(L.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(L.sh.coefficients[I],j);D++}else if(L.isSunLight){let I=t.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,W=e.get(L);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[_]=W,i.sunShadowMap[_]=U;let ot=V.getViewportCount();for(let it=0;it<ot;it++)i.sunShadowMatrix[M+it]=V.getMatrix(it),i.sunShadowCascade[M+it]=V._cascadeData[it];M+=ot,_++}i.sun[f]=I,f++}else if(L.isDirectionalLight){let I=t.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,W=e.get(L);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=L.shadow.matrix,A++}i.directional[m]=I,m++}else if(L.isSpotLight){let I=t.get(L);I.position.setFromMatrixPosition(L.matrixWorld),I.color.copy($).multiplyScalar(j),I.distance=R,I.coneCos=Math.cos(L.angle),I.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),I.decay=L.decay,i.spot[S]=I;let V=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,V.updateMatrices(L),L.castShadow&&k++),i.spotLightMatrix[S]=V.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.spotShadow[S]=W,i.spotShadowMap[S]=U,g++}S++}else if(L.isRectAreaLight){let I=t.get(L);I.color.copy($).multiplyScalar(j),I.halfWidth.set(L.width*.5,0,0),I.halfHeight.set(0,L.height*.5,0),i.rectArea[C]=I,C++}else if(L.isPointLight){let I=t.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),I.distance=L.distance,I.decay=L.decay,L.castShadow){let V=L.shadow,W=e.get(L);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=U,i.pointShadowMatrix[p]=L.shadow.matrix,T++}i.point[p]=I,p++}else if(L.isHemisphereLight){let I=t.get(L);I.skyColor.copy(L.color).multiplyScalar(j),I.groundColor.copy(L.groundColor).multiplyScalar(j),i.hemi[w]=I,w++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;let F=i.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==S||F.rectAreaLength!==C||F.hemiLength!==w||F.numSunShadows!==_||F.numDirectionalShadows!==A||F.numPointShadows!==T||F.numSpotShadows!==g||F.numSpotMaps!==b||F.numLightProbes!==D)&&(i.sun.length=f,i.directional.length=m,i.spot.length=S,i.rectArea.length=C,i.point.length=p,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-k,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=D,F.sunLength=f,F.directionalLength=m,F.pointLength=p,F.spotLength=S,F.rectAreaLength=C,F.hemiLength=w,F.numSunShadows=_,F.numDirectionalShadows=A,F.numPointShadows=T,F.numSpotShadows=g,F.numSpotMaps=b,F.numLightProbes=D,i.version=Qv++)}function l(c,d){let h=0,u=0,f=0,_=0,M=0,m=0,p=d.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let w=c[S];if(w.isSunLight){let A=i.sun[h];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),h++}else if(w.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(w.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),_++}else if(w.isRectAreaLight){let A=i.rectArea[M];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(w.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function ff(n){let t=new ey(n),e=[],i=[],s=[];function r(h){d.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ny(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ff(n),t.set(s,[o])):r>=a.length?(o=new ff(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ry=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],ay=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],pf=new ve,Ur=new Y,th=new Y;function oy(n,t,e){let i=new Li,s=new Jt,r=new Jt,a=new ye,o=new qa,l=new Ya,c={},d=e.maxTextureSize,h={[Oi]:je,[je]:Oi,[bn]:bn},u=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:iy,fragmentShader:sy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new Pi;_.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Sn(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let p=this.type;this.render=function(T,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===od&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let k=n.getRenderTarget(),D=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),X=n.state;X.setBlending(ns),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let Z=p!==this.type;Z&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach($=>$.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,$=T.length;L<$;L++){let j=T[L],R=j.shadow;if(R===void 0){Dt("WebGLShadowMap:",j,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let U=R.getFrameExtents();s.multiply(U),r.copy(R.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/U.x),s.x=r.x*U.x,R.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/U.y),s.y=r.y*U.y,R.mapSize.y=r.y));let I=n.state.buffers.depth.getReversed();if(R.camera._reversedDepth=I,R.map===null||Z===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Hs){if(j.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new fn(s.x,s.y,{format:Fi,type:On,minFilter:Je,magFilter:Je,generateMipmaps:!1}),R.map.texture.name=j.name+".shadowMap",R.map.depthTexture=new di(s.x,s.y,Un),R.map.depthTexture.name=j.name+".shadowMapDepth",R.map.depthTexture.format=hi,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Be,R.map.depthTexture.magFilter=Be}else j.isPointLight?(R.map=new Fr(s.x),R.map.depthTexture=new vr(s.x,Dn)):(R.map=new fn(s.x,s.y),R.map.depthTexture=new di(s.x,s.y,Dn)),R.map.depthTexture.name=j.name+".shadowMap",R.map.depthTexture.format=hi,this.type===Tr?(R.map.depthTexture.compareFunction=I?kc:Bc,R.map.depthTexture.minFilter=Je,R.map.depthTexture.magFilter=Je):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Be,R.map.depthTexture.magFilter=Be);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let V=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();j.isPointLight!==!0&&R.updateMatrices(j,b);let W=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:b.layers;for(let ot=0;ot<V;ot++){let it=R.getCamera(ot);if(j.isPointLight){let B=R.camera,nt=R.matrix,rt=j.distance||B.far;rt!==B.far&&(B.far=rt,B.updateProjectionMatrix()),Ur.setFromMatrixPosition(j.matrixWorld),B.position.copy(Ur),th.copy(B.position),th.add(ry[ot]),B.up.copy(ay[ot]),B.lookAt(th),B.updateMatrixWorld(),nt.makeTranslation(-Ur.x,-Ur.y,-Ur.z),pf.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),R._frustum.setFromProjectionMatrix(pf,B.coordinateSystem,B.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)n.setRenderTarget(R.map,ot),n.clear();else{ot===0&&(n.setRenderTarget(R.map),n.clear());let B=R.getViewport(ot);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),X.viewport(a)}i=R.getFrustum(ot),w(g,b,it,j,W,this.type)}R.isPointLightShadow!==!0&&this.type===Hs&&S(R,b),R.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(k,D,F)};function S(T,g){let b=t.update(M);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new fn(s.x,s.y,{format:Fi,type:On}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(g,null,b,u,M,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(g,null,b,f,M,null)}function C(T,g,b,k){let D=null,F=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)D=F;else if(D=b.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let X=D.uuid,Z=g.uuid,L=c[X];L===void 0&&(L={},c[X]=L);let $=L[Z];$===void 0&&($=D.clone(),L[Z]=$,g.addEventListener("dispose",A)),D=$}if(D.visible=g.visible,D.wireframe=g.wireframe,k===Hs?D.side=g.shadowSide!==null?g.shadowSide:g.side:D.side=g.shadowSide!==null?g.shadowSide:h[g.side],D.alphaMap=g.alphaMap,D.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,D.map=g.map,D.clipShadows=g.clipShadows,D.clippingPlanes=g.clippingPlanes,D.clipIntersection=g.clipIntersection,D.displacementMap=g.displacementMap,D.displacementScale=g.displacementScale,D.displacementBias=g.displacementBias,D.wireframeLinewidth=g.wireframeLinewidth,D.linewidth=g.linewidth,b.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let X=n.properties.get(D);X.light=b}return D}function w(T,g,b,k,D,F){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Hs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let L=t.update(T),$=T.material;if(Array.isArray($)){let j=L.groups;for(let R=0,U=j.length;R<U;R++){let I=j[R],V=$[I.materialIndex];if(V&&V.visible){let W=C(T,V,k,F);T.onBeforeShadow(n,T,g,b,L,W,I),n.renderBufferDirect(b,null,L,W,T,I),T.onAfterShadow(n,T,g,b,L,W,I)}}}else if($.visible){let j=C(T,$,k,F);T.onBeforeShadow(n,T,g,b,L,j,null),n.renderBufferDirect(b,null,L,j,T,null),T.onAfterShadow(n,T,g,b,L,j,null)}}let Z=T.children;for(let L=0,$=Z.length;L<$;L++)w(Z[L],g,b,k,D,F)}function A(T){T.target.removeEventListener("dispose",A);for(let b in c){let k=c[b],D=T.target.uuid;D in k&&(k[D].dispose(),delete k[D])}}}function ly(n,t){function e(){let P=!1,tt=new ye,J=null,pt=new ye(0,0,0,0);return{setMask:function(ct){J!==ct&&!P&&(n.colorMask(ct,ct,ct,ct),J=ct)},setLocked:function(ct){P=ct},setClear:function(ct,ut,Rt,zt,at){at===!0&&(ct*=zt,ut*=zt,Rt*=zt),tt.set(ct,ut,Rt,zt),pt.equals(tt)===!1&&(n.clearColor(ct,ut,Rt,zt),pt.copy(tt))},reset:function(){P=!1,J=null,pt.set(-1,0,0,0)}}}function i(){let P=!1,tt=!1,J=null,pt=null,ct=null;return{setReversed:function(ut){if(tt!==ut){let Rt=t.get("EXT_clip_control");ut?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),tt=ut;let zt=ct;ct=null,this.setClear(zt)}},getReversed:function(){return tt},setTest:function(ut){ut?lt(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(ut){J!==ut&&!P&&(n.depthMask(ut),J=ut)},setFunc:function(ut){if(tt&&(ut=Gd[ut]),pt!==ut){switch(ut){case Aa:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case Ls:n.depthFunc(n.LEQUAL);break;case Pa:n.depthFunc(n.EQUAL);break;case Ia:n.depthFunc(n.GEQUAL);break;case La:n.depthFunc(n.GREATER);break;case Na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=ut}},setLocked:function(ut){P=ut},setClear:function(ut){ct!==ut&&(ct=ut,tt&&(ut=1-ut),n.clearDepth(ut))},reset:function(){P=!1,J=null,pt=null,ct=null,tt=!1}}}function s(){let P=!1,tt=null,J=null,pt=null,ct=null,ut=null,Rt=null,zt=null,at=null;return{setTest:function(It){P||(It?lt(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(It){tt!==It&&!P&&(n.stencilMask(It),tt=It)},setFunc:function(It,kt,vt){(J!==It||pt!==kt||ct!==vt)&&(n.stencilFunc(It,kt,vt),J=It,pt=kt,ct=vt)},setOp:function(It,kt,vt){(ut!==It||Rt!==kt||zt!==vt)&&(n.stencilOp(It,kt,vt),ut=It,Rt=kt,zt=vt)},setLocked:function(It){P=It},setClear:function(It){at!==It&&(n.clearStencil(It),at=It)},reset:function(){P=!1,tt=null,J=null,pt=null,ct=null,ut=null,Rt=null,zt=null,at=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,d={},h={},u={},f=new WeakMap,_=[],M=null,m=!1,p=null,S=null,C=null,w=null,A=null,T=null,g=null,b=new qt(0,0,0),k=0,D=!1,F=null,X=null,Z=null,L=null,$=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,U=0,I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(I)[1]),R=U>=1):I.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),R=U>=2);let V=null,W={},ot=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),B=new ye().fromArray(ot),nt=new ye().fromArray(it);function rt(P,tt,J,pt){let ct=new Uint8Array(4),ut=n.createTexture();n.bindTexture(P,ut),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<J;Rt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(tt+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return ut}let St={};St[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),St[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),St[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(n.DEPTH_TEST),a.setFunc(Ls),sn(!1),Me(gc),lt(n.CULL_FACE),ze(ns);function lt(P){d[P]!==!0&&(n.enable(P),d[P]=!0)}function Pt(P){d[P]!==!1&&(n.disable(P),d[P]=!1)}function me(P,tt){return u[P]!==tt?(n.bindFramebuffer(P,tt),u[P]=tt,P===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=tt),P===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=tt),!0):!1}function Lt(P,tt){let J=_,pt=!1;if(P){J=f.get(tt),J===void 0&&(J=[],f.set(tt,J));let ct=P.textures;if(J.length!==ct.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Rt=ct.length;ut<Rt;ut++)J[ut]=n.COLOR_ATTACHMENT0+ut;J.length=ct.length,pt=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,pt=!0);pt&&n.drawBuffers(J)}function ae(P){return M!==P?(n.useProgram(P),M=P,!0):!1}let ce={[is]:n.FUNC_ADD,[cd]:n.FUNC_SUBTRACT,[hd]:n.FUNC_REVERSE_SUBTRACT};ce[ud]=n.MIN,ce[dd]=n.MAX;let Ht={[fd]:n.ZERO,[pd]:n.ONE,[md]:n.SRC_COLOR,[yc]:n.SRC_ALPHA,[Md]:n.SRC_ALPHA_SATURATE,[vd]:n.DST_COLOR,[_d]:n.DST_ALPHA,[gd]:n.ONE_MINUS_SRC_COLOR,[Mc]:n.ONE_MINUS_SRC_ALPHA,[yd]:n.ONE_MINUS_DST_COLOR,[xd]:n.ONE_MINUS_DST_ALPHA,[Sd]:n.CONSTANT_COLOR,[bd]:n.ONE_MINUS_CONSTANT_COLOR,[wd]:n.CONSTANT_ALPHA,[Ed]:n.ONE_MINUS_CONSTANT_ALPHA};function ze(P,tt,J,pt,ct,ut,Rt,zt,at,It){if(P===ns){m===!0&&(Pt(n.BLEND),m=!1);return}if(m===!1&&(lt(n.BLEND),m=!0),P!==ld){if(P!==p||It!==D){if((S!==is||A!==is)&&(n.blendEquation(n.FUNC_ADD),S=is,A=is),It)switch(P){case Vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFunc(n.ONE,n.ONE);break;case xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ut("WebGLState: Invalid blending: ",P);break}else switch(P){case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",P);break}C=null,w=null,T=null,g=null,b.set(0,0,0),k=0,p=P,D=It}return}ct=ct||tt,ut=ut||J,Rt=Rt||pt,(tt!==S||ct!==A)&&(n.blendEquationSeparate(ce[tt],ce[ct]),S=tt,A=ct),(J!==C||pt!==w||ut!==T||Rt!==g)&&(n.blendFuncSeparate(Ht[J],Ht[pt],Ht[ut],Ht[Rt]),C=J,w=pt,T=ut,g=Rt),(zt.equals(b)===!1||at!==k)&&(n.blendColor(zt.r,zt.g,zt.b,at),b.copy(zt),k=at),p=P,D=!1}function Ae(P,tt){P.side===bn?Pt(n.CULL_FACE):lt(n.CULL_FACE);let J=P.side===je;tt&&(J=!J),sn(J),P.blending===Vs&&P.transparent===!1?ze(ns):ze(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let pt=P.stencilWrite;o.setTest(pt),pt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),De(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?lt(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function sn(P){F!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),F=P)}function Me(P){P!==rd?(lt(n.CULL_FACE),P!==X&&(P===gc?n.cullFace(n.BACK):P===ad?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),X=P}function zn(P){P!==Z&&(R&&n.lineWidth(P),Z=P)}function De(P,tt,J){P?(lt(n.POLYGON_OFFSET_FILL),(L!==tt||$!==J)&&(L=tt,$=J,a.getReversed()&&(tt=-tt,J=-J),n.polygonOffset(tt,J))):Pt(n.POLYGON_OFFSET_FILL)}function mn(P){P?lt(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function gn(P){P===void 0&&(P=n.TEXTURE0+j-1),V!==P&&(n.activeTexture(P),V=P)}function _n(P,tt,J){J===void 0&&(V===null?J=n.TEXTURE0+j-1:J=V);let pt=W[J];pt===void 0&&(pt={type:void 0,texture:void 0},W[J]=pt),(pt.type!==P||pt.texture!==tt)&&(V!==J&&(n.activeTexture(J),V=J),n.bindTexture(P,tt||St[P]),pt.type=P,pt.texture=tt)}function O(){let P=W[V];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function xn(){try{n.compressedTexImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function ge(){try{n.compressedTexImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function _e(){try{n.texSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function xt(){try{n.texSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Ce(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Ft(){try{n.texStorage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function E(){try{n.texStorage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function x(){try{n.texImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function G(){try{n.texImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function st(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function et(P,tt){h[P]!==tt&&(n.pixelStorei(P,tt),h[P]=tt)}function ht(P){B.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),B.copy(P))}function gt(P){nt.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),nt.copy(P))}function K(P,tt){let J=c.get(tt);J===void 0&&(J=new WeakMap,c.set(tt,J));let pt=J.get(P);pt===void 0&&(pt=n.getUniformBlockIndex(tt,P.name),n.uniformBlockBinding(tt,pt,pt),J.set(P,pt))}function Q(P,tt,J){let ct=c.get(tt).get(P);l[ct]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,ct,J),l[ct]=J)}function ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},V=null,W={},u={},l={},f=new WeakMap,_=[],M=null,m=!1,p=null,S=null,C=null,w=null,A=null,T=null,g=null,b=new qt(0,0,0),k=0,D=!1,F=null,X=null,Z=null,L=null,$=null,B.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Pt,bindFramebuffer:me,drawBuffers:Lt,useProgram:ae,setBlending:ze,setMaterial:Ae,setFlipSided:sn,setCullFace:Me,setLineWidth:zn,setPolygonOffset:De,setScissorTest:mn,activeTexture:gn,bindTexture:_n,unbindTexture:O,compressedTexImage2D:xn,compressedTexImage3D:ge,texImage2D:x,texImage3D:G,pixelStorei:et,getParameter:st,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:Ft,texStorage3D:E,texSubImage2D:_e,texSubImage3D:xt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Nt,scissor:ht,viewport:gt,reset:ft}}function cy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,d=new WeakMap,h=new Set,u,f=new WeakMap,_=new Set,M=new FinalizationRegistry(E=>_.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,x){return m?new OffscreenCanvas(E,x):dr("canvas")}function S(E,x,G){let st=1,et=Ft(E);if((et.width>G||et.height>G)&&(st=G/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ht=Math.floor(st*et.width),gt=Math.floor(st*et.height);u===void 0&&(u=p(ht,gt));let K=x?p(ht,gt):u;return K.width=ht,K.height=gt,K.getContext("2d").drawImage(E,0,0,ht,gt),Dt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ht+"x"+gt+")."),K}else return"data"in E&&Dt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function C(E){return E.generateMipmaps}function w(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(E,x,G,st,et,ht=!1){if(E!==null){if(n[E]!==void 0)return n[E];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let gt;st&&(gt=t.get("EXT_texture_norm16"),gt||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8),G===n.UNSIGNED_SHORT&&gt&&(K=gt.R16_EXT),G===n.SHORT&&gt&&(K=gt.R16_SNORM_EXT)),x===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),x===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8),G===n.UNSIGNED_SHORT&&gt&&(K=gt.RG16_EXT),G===n.SHORT&&gt&&(K=gt.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),x===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),x===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),x===n.RGB&&(G===n.UNSIGNED_SHORT&&gt&&(K=gt.RGB16_EXT),G===n.SHORT&&gt&&(K=gt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),x===n.RGBA){let Q=ht?ur:Xt.getTransfer(et);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=Q===se?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&gt&&(K=gt.RGBA16_EXT),G===n.SHORT&&gt&&(K=gt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(E,x){let G;return E?x===null||x===Dn||x===rs?G=n.DEPTH24_STENCIL8:x===Un?G=n.DEPTH32F_STENCIL8:x===Xs&&(G=n.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Dn||x===rs?G=n.DEPTH_COMPONENT24:x===Un?G=n.DEPTH_COMPONENT32F:x===Xs&&(G=n.DEPTH_COMPONENT16),G}function b(E,x){return C(E)===!0||E.isFramebufferTexture&&E.minFilter!==Be&&E.minFilter!==Je?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function k(E){let x=new WeakRef(E);i.get(E).__ref=x,_.add(x),M.register(E,x,x)}function D(E){let x=i.get(E).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function F(E){Z(E.target)}function X(E){L(E.target)}function Z(E){E.removeEventListener("dispose",F),D(E),j(E),E.isVideoTexture&&d.delete(E),E.isHTMLTexture&&h.delete(E)}function L(E){E.removeEventListener("dispose",X),D(E),U(E)}function $(){for(let E of _){let x=E.deref();x!==void 0&&(x.isRenderTarget===!0?L(x):Z(x))}_.clear(),h.clear()}function j(E){let x=i.get(E);if(x.__webglInit===void 0)return;let G=E.source,st=f.get(G);if(st){let et=st[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&R(E),Object.keys(st).length===0&&f.delete(G)}i.remove(E)}function R(E){let x=i.get(E);n.deleteTexture(x.__webglTexture);let G=E.source,st=f.get(G);delete st[x.__cacheKey],a.memory.textures--}function U(E){let x=i.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();let G=E.depthTexture;if(G&&G.renderTarget===E&&Z(G),E.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(x.__webglFramebuffer[et]))for(let ht=0;ht<x.__webglFramebuffer[et].length;ht++)n.deleteFramebuffer(x.__webglFramebuffer[et][ht]);else n.deleteFramebuffer(x.__webglFramebuffer[et]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[et])}else{if(Array.isArray(x.__webglFramebuffer))for(let et=0;et<x.__webglFramebuffer.length;et++)n.deleteFramebuffer(x.__webglFramebuffer[et]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let et=0;et<x.__webglColorRenderbuffer.length;et++)x.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[et]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let st=E.textures;for(let et=0,ht=st.length;et<ht;et++){let gt=i.get(st[et]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(st[et])}i.remove(E)}let I=0;function V(){I=0}function W(){return I}function ot(E){I=E}function it(){let E=I;return E>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function B(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function nt(E,x){let G=i.get(E);if(E.isVideoTexture&&Ce(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let st=E.image;if(st===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(G,E,x);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+x)}function rt(E,x){let G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){Ae(G,E,x);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+x)}function St(E,x){let G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){Ae(G,E,x);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+x)}function lt(E,x){let G=i.get(E);if(E.version>0&&G.__version!==E.version){sn(G,E,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+x)}let Pt={[Da]:n.REPEAT,[Hn]:n.CLAMP_TO_EDGE,[Ua]:n.MIRRORED_REPEAT},me={[Be]:n.NEAREST,[Cd]:n.NEAREST_MIPMAP_NEAREST,[Ar]:n.NEAREST_MIPMAP_LINEAR,[Je]:n.LINEAR,[ho]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},Lt={[Ld]:n.NEVER,[zc]:n.ALWAYS,[Nd]:n.LESS,[Bc]:n.LEQUAL,[Dd]:n.EQUAL,[kc]:n.GEQUAL,[Ud]:n.GREATER,[Od]:n.NOTEQUAL};function ae(E,x){if(x.type===Un&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Je||x.magFilter===ho||x.magFilter===Ar||x.magFilter===fi||x.minFilter===Je||x.minFilter===ho||x.minFilter===Ar||x.minFilter===fi)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,Pt[x.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Pt[x.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Pt[x.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,me[x.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,me[x.minFilter]),x.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Lt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Be||x.minFilter!==Ar&&x.minFilter!==fi||x.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ce(E,x){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",F),k(x));let st=x.source,et=f.get(st);et===void 0&&(et={},f.set(st,et));let ht=B(x);if(ht!==E.__cacheKey){et[ht]===void 0&&(et[ht]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),et[ht].usedTimes++;let gt=et[E.__cacheKey];gt!==void 0&&(et[E.__cacheKey].usedTimes--,gt.usedTimes===0&&R(x)),E.__cacheKey=ht,E.__webglTexture=et[ht].texture}return G}function Ht(E,x,G){return Math.floor(Math.floor(E/G)/x)}function ze(E,x,G,st){let ht=E.updateRanges;if(ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,G,st,x.data);else{ht.sort((P,tt)=>P.start-tt.start);let gt=0;for(let P=1;P<ht.length;P++){let tt=ht[gt],J=ht[P],pt=tt.start+tt.count,ct=Ht(J.start,x.width,4),ut=Ht(tt.start,x.width,4);J.start<=pt+1&&ct===ut&&Ht(J.start+J.count-1,x.width,4)===ct?tt.count=Math.max(tt.count,J.start+J.count-tt.start):(++gt,ht[gt]=J)}ht.length=gt+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),ft=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let P=0,tt=ht.length;P<tt;P++){let J=ht[P],pt=Math.floor(J.start/4),ct=Math.ceil(J.count/4),ut=pt%x.width,Rt=Math.floor(pt/x.width),zt=ct,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(n.TEXTURE_2D,0,ut,Rt,zt,at,G,st,x.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft)}}function Ae(E,x,G){let st=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(st=n.TEXTURE_3D);let et=ce(E,x),ht=x.source;e.bindTexture(st,E.__webglTexture,n.TEXTURE0+G);let gt=i.get(ht);if(ht.version!==gt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let at=Xt.getPrimaries(Xt.workingColorSpace),It=x.colorSpace===mi?null:Xt.getPrimaries(x.colorSpace),kt=x.colorSpace===mi||at===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=S(x.image,!1,s.maxTextureSize);Q=Nt(x,Q);let ft=r.convert(x.format,x.colorSpace),P=r.convert(x.type),tt=T(x.internalFormat,ft,P,x.normalized,x.colorSpace,x.isVideoTexture);ae(st,x);let J,pt=x.mipmaps,ct=x.isVideoTexture!==!0,ut=gt.__version===void 0||et===!0,Rt=ht.dataReady,zt=b(x,Q);if(x.isDepthTexture)tt=g(x.format===pi,x.type),ut&&(ct?e.texStorage2D(n.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,tt,Q.width,Q.height,0,ft,P,null));else if(x.isDataTexture)if(pt.length>0){ct&&ut&&e.texStorage2D(n.TEXTURE_2D,zt,tt,pt[0].width,pt[0].height);for(let at=0,It=pt.length;at<It;at++)J=pt[at],ct?Rt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,ft,P,J.data):e.texImage2D(n.TEXTURE_2D,at,tt,J.width,J.height,0,ft,P,J.data);x.generateMipmaps=!1}else ct?(ut&&e.texStorage2D(n.TEXTURE_2D,zt,tt,Q.width,Q.height),Rt&&ze(x,Q,ft,P)):e.texImage2D(n.TEXTURE_2D,0,tt,Q.width,Q.height,0,ft,P,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ct&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,tt,pt[0].width,pt[0].height,Q.depth);for(let at=0,It=pt.length;at<It;at++)if(J=pt[at],x.format!==Fn)if(ft!==null)if(ct){if(Rt)if(x.layerUpdates.size>0){let kt=Yc(J.width,J.height,x.format,x.type);for(let vt of x.layerUpdates){let oe=J.data.subarray(vt*kt/J.data.BYTES_PER_ELEMENT,(vt+1)*kt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,vt,J.width,J.height,1,ft,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,Q.depth,ft,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,tt,J.width,J.height,Q.depth,0,J.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,Q.depth,ft,P,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,tt,J.width,J.height,Q.depth,0,ft,P,J.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ct&&ut&&e.texStorage2D(n.TEXTURE_2D,zt,tt,pt[0].width,pt[0].height);for(let at=0,It=pt.length;at<It;at++)J=pt[at],x.format!==Fn?ft!==null?ct?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,ft,J.data):e.compressedTexImage2D(n.TEXTURE_2D,at,tt,J.width,J.height,0,J.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Rt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,ft,P,J.data):e.texImage2D(n.TEXTURE_2D,at,tt,J.width,J.height,0,ft,P,J.data)}else if(x.isDataArrayTexture)if(ct){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,tt,Q.width,Q.height,Q.depth),Rt)if(x.layerUpdates.size>0){let at=Yc(Q.width,Q.height,x.format,x.type);for(let It of x.layerUpdates){let kt=Q.data.subarray(It*at/Q.data.BYTES_PER_ELEMENT,(It+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,It,Q.width,Q.height,1,ft,P,kt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,P,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,ft,P,Q.data);else if(x.isData3DTexture)ct?(ut&&e.texStorage3D(n.TEXTURE_3D,zt,tt,Q.width,Q.height,Q.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,P,Q.data)):e.texImage3D(n.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,ft,P,Q.data);else if(x.isFramebufferTexture){if(ut)if(ct)e.texStorage2D(n.TEXTURE_2D,zt,tt,Q.width,Q.height);else{let at=Q.width,It=Q.height;for(let kt=0;kt<zt;kt++)e.texImage2D(n.TEXTURE_2D,kt,tt,at,It,0,ft,P,null),at>>=1,It>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let at=n.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),Q.parentNode!==at){at.appendChild(Q),h.add(x),at.onpaint=It=>{let kt=It.changedElements;for(let vt of h)kt.includes(vt.image)&&(vt.needsUpdate=!0)},at.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let kt=n.RGBA,vt=n.RGBA,oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,kt,vt,oe,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ct&&ut){let at=Ft(pt[0]);e.texStorage2D(n.TEXTURE_2D,zt,tt,at.width,at.height)}for(let at=0,It=pt.length;at<It;at++)J=pt[at],ct?Rt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,ft,P,J):e.texImage2D(n.TEXTURE_2D,at,tt,ft,P,J);x.generateMipmaps=!1}else if(ct){if(ut){let at=Ft(Q);e.texStorage2D(n.TEXTURE_2D,zt,tt,at.width,at.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,P,Q)}else e.texImage2D(n.TEXTURE_2D,0,tt,ft,P,Q);C(x)&&x.mipmapsAutoUpdate===!0&&w(st),gt.__version=ht.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function sn(E,x,G){if(x.image.length!==6)return;let st=ce(E,x),et=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+G);let ht=i.get(et);if(et.version!==ht.__version||st===!0){e.activeTexture(n.TEXTURE0+G);let gt=Xt.getPrimaries(Xt.workingColorSpace),K=x.colorSpace===mi?null:Xt.getPrimaries(x.colorSpace),Q=x.colorSpace===mi||gt===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ft=x.isCompressedTexture||x.image[0].isCompressedTexture,P=x.image[0]&&x.image[0].isDataTexture,tt=[];for(let vt=0;vt<6;vt++)!ft&&!P?tt[vt]=S(x.image[vt],!0,s.maxCubemapSize):tt[vt]=P?x.image[vt].image:x.image[vt],tt[vt]=Nt(x,tt[vt]);let J=tt[0],pt=r.convert(x.format,x.colorSpace),ct=r.convert(x.type),ut=T(x.internalFormat,pt,ct,x.normalized,x.colorSpace),Rt=x.isVideoTexture!==!0,zt=ht.__version===void 0||st===!0,at=et.dataReady,It=b(x,J);ae(n.TEXTURE_CUBE_MAP,x);let kt;if(x.isDepthTexture){if(ut=g(x.format===pi,x.type),zt)if(Rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,J.width,J.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,J.width,J.height,0,pt,ct,null)}else if(ft){Rt&&zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ut,J.width,J.height);for(let vt=0;vt<6;vt++){kt=tt[vt].mipmaps;for(let oe=0;oe<kt.length;oe++){let Ue=kt[oe];x.format!==Fn?pt!==null?Rt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe,0,0,Ue.width,Ue.height,pt,Ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe,ut,Ue.width,Ue.height,0,Ue.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe,0,0,Ue.width,Ue.height,pt,ct,Ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe,ut,Ue.width,Ue.height,0,pt,ct,Ue.data)}}}else{if(kt=x.mipmaps,Rt&&zt){kt.length>0&&It++;let vt=Ft(tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ut,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(P){Rt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,tt[vt].width,tt[vt].height,pt,ct,tt[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,tt[vt].width,tt[vt].height,0,pt,ct,tt[vt].data);for(let oe=0;oe<kt.length;oe++){let Mi=kt[oe].image[vt].image;Rt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe+1,0,0,Mi.width,Mi.height,pt,ct,Mi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe+1,ut,Mi.width,Mi.height,0,pt,ct,Mi.data)}}else{Rt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,pt,ct,tt[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,pt,ct,tt[vt]);for(let oe=0;oe<kt.length;oe++){let Ue=kt[oe];Rt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe+1,0,0,pt,ct,Ue.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,oe+1,ut,pt,ct,Ue.image[vt])}}}C(x)&&x.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ht.__version=et.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Me(E,x,G,st,et,ht){let gt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=T(G.internalFormat,gt,K,G.normalized,G.colorSpace),ft=i.get(x),P=i.get(G);if(P.__renderTarget=x,!ft.__hasExternalTextures){let tt=Math.max(1,x.width>>ht),J=Math.max(1,x.height>>ht);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,ht,Q,tt,J,x.depth,0,gt,K,null):e.texImage2D(et,ht,Q,tt,J,0,gt,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),xt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,P.__webglTexture,0,_e(x)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,et,P.__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function zn(E,x,G){if(n.bindRenderbuffer(n.RENDERBUFFER,E),x.depthBuffer){let st=x.depthTexture,et=st&&st.isDepthTexture?st.type:null,ht=g(x.stencilBuffer,et),gt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(x),ht,x.width,x.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(x),ht,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ht,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,E)}else{let st=x.textures;for(let et=0;et<st.length;et++){let ht=st[et],gt=r.convert(ht.format,ht.colorSpace),K=r.convert(ht.type),Q=T(ht.internalFormat,gt,K,ht.normalized,ht.colorSpace);xt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(x),Q,x.width,x.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(x),Q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Q,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(E,x,G){let st=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(x.depthTexture);et.__renderTarget=x;let ht=st?x.depthTexture.image[0]:x.depthTexture.image;(!et.__webglTexture||ht.width!==x.width||ht.height!==x.height)&&(ht.width=x.width,ht.height=x.height,x.depthTexture.needsUpdate=!0),st?lt(x.depthTexture,0):nt(x.depthTexture,0);let gt=et.__webglTexture,K=_e(x),Q=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ft=x.depthTexture.format===pi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===hi)xt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,Q,gt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ft,Q,gt,0);else if(x.depthTexture.format===pi)xt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,Q,gt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ft,Q,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mn(E){let x=i.get(E),G=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let st=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),st){let et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=st}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)De(x.__webglFramebuffer[st],E,st);else E.texture.mipmaps.length>0?De(x.__webglFramebuffer[0],E,0):De(x.__webglFramebuffer,E,0);else if(G){x.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[st]),x.__webglDepthbuffer[st]===void 0)x.__webglDepthbuffer[st]=n.createRenderbuffer(),zn(x.__webglDepthbuffer[st],E,!1);else{let et=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ht)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),zn(x.__webglDepthbuffer,E,!1);else{let et=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function gn(E,x,G){let st=i.get(E);x!==void 0&&Me(st.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&mn(E)}function _n(E){let x=E.texture,G=i.get(E),st=i.get(x);E.addEventListener("dispose",X),k(E);let et=E.textures,ht=E.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=x.version,a.memory.textures++),ht){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<x.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=n.createFramebuffer()}else G.__webglFramebuffer[K]=n.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)G.__webglFramebuffer[K]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(gt)for(let K=0,Q=et.length;K<Q;K++){let ft=i.get(et[K]);ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&xt(E)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<et.length;K++){let Q=et[K];G.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let ft=r.convert(Q.format,Q.colorSpace),P=r.convert(Q.type),tt=T(Q.internalFormat,ft,P,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),J=_e(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,tt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,G.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),zn(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),ae(n.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Me(G.__webglFramebuffer[K][Q],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Me(G.__webglFramebuffer[K],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);C(x)?w(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let K=0,Q=et.length;K<Q;K++){let ft=et[K],P=i.get(ft),tt=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(tt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,P.__webglTexture),ae(tt,ft),Me(G.__webglFramebuffer,E,ft,n.COLOR_ATTACHMENT0+K,tt,0),C(ft)&&w(tt)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,st.__webglTexture),ae(K,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Me(G.__webglFramebuffer[Q],E,x,n.COLOR_ATTACHMENT0,K,Q);else Me(G.__webglFramebuffer,E,x,n.COLOR_ATTACHMENT0,K,0);C(x)?w(K):x.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&mn(E)}function O(E){let x=E.textures;for(let G=0,st=x.length;G<st;G++){let et=x[G];if(C(et)&&et.mipmapsAutoUpdate===!0){let ht=A(E),gt=i.get(et).__webglTexture;e.bindTexture(ht,gt),w(ht),e.unbindTexture()}}}let xn=[];function ge(E){if(E.samples>0){if(xt(E)===!1){let x=E.textures,G=E.width,st=E.height,et=n.COLOR_BUFFER_BIT,ht=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(E),K=x.length>1;if(K)for(let ft=0;ft<x.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ft=0;ft<x.length;ft++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let P=i.get(x[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,G,st,0,0,G,st,et,n.NEAREST),l===!0&&(xn.length=0,xn.push(n.COLOR_ATTACHMENT0+ft),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&xn.push(ht),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let ft=0;ft<x.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let P=i.get(x[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,P,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let x=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function _e(E){return Math.min(s.maxSamples,E.samples)}function xt(E){let x=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ce(E){let x=a.render.frame;d.get(E)!==x&&(d.set(E,x),E.update())}function Nt(E,x){let G=E.colorSpace,st=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==hr&&G!==mi&&(Xt.getTransfer(G)===se?(st!==Fn||et!==rn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",G)),x}function Ft(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=V,this.getTextureUnits=W,this.setTextureUnits=ot,this.setTexture2D=nt,this.setTexture2DArray=rt,this.setTexture3D=St,this.setTextureCube=lt,this.rebindTextures=gn,this.setupRenderTarget=_n,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=mn,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=xt,this.dispose=$}function hy(n,t){function e(i,s=mi){let r,a=Xt.getTransfer(s);if(i===rn)return n.UNSIGNED_BYTE;if(i===fo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===po)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ic)return n.BYTE;if(i===Lc)return n.SHORT;if(i===Xs)return n.UNSIGNED_SHORT;if(i===uo)return n.INT;if(i===Dn)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===Uc)return n.ALPHA;if(i===Oc)return n.RGB;if(i===Fn)return n.RGBA;if(i===hi)return n.DEPTH_COMPONENT;if(i===pi)return n.DEPTH_STENCIL;if(i===Fc)return n.RED;if(i===mo)return n.RED_INTEGER;if(i===Fi)return n.RG;if(i===go)return n.RG_INTEGER;if(i===_o)return n.RGBA_INTEGER;if(i===Cr||i===Rr||i===Pr||i===Ir)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xo||i===vo||i===yo||i===Mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===So||i===bo||i===wo||i===Eo||i===To||i===Lr||i===Ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===So||i===bo)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Eo)return r.COMPRESSED_R11_EAC;if(i===To)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Lr)return r.COMPRESSED_RG11_EAC;if(i===Ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Co||i===Ro||i===Po||i===Io||i===Lo||i===No||i===Do||i===Uo||i===Oo||i===Fo||i===Bo||i===ko||i===zo||i===Go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Co)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ro)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Po)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Io)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===No)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Do)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ko)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Go)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ho||i===Vo||i===Wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ho)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xo||i===qo||i===Nr||i===Yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qn({vertexShader:uy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Sn(new ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends Wn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,_=null,M=typeof XRWebGLBinding<"u",m=new oh,p={},S=e.getContextAttributes(),C=null,w=null,A=[],T=[],g=new Jt,b=null,k=null,D=new dn;D.viewport=new ye;let F=new dn;F.viewport=new ye;let X=[D,F],Z=new ro,L=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let nt=A[B];return nt===void 0&&(nt=new Os,A[B]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(B){let nt=A[B];return nt===void 0&&(nt=new Os,A[B]=nt),nt.getGripSpace()},this.getHand=function(B){let nt=A[B];return nt===void 0&&(nt=new Os,A[B]=nt),nt.getHandSpace()};function j(B){let nt=T.indexOf(B.inputSource);if(nt===-1)return;let rt=A[nt];rt!==void 0&&(rt.update(B.inputSource,B.frame,c||a),rt.dispatchEvent({type:B.type,data:B.inputSource}))}function R(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",U);for(let B=0;B<A.length;B++){let nt=T[B];nt!==null&&(T[B]=null,A[B].disconnect(nt))}L=null,$=null,m.reset();for(let B in p)delete p[B];if(t.setRenderTarget(C),f=null,u=null,h=null,s=null,w=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),k!==null){let B=k.camera;B.fov=k.fov,B.zoom=k.zoom,B.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",R),s.addEventListener("inputsourceschange",U),S.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,St=null,lt=null;S.depth&&(lt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=S.stencil?pi:hi,St=S.stencil?rs:Dn);let Pt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new fn(u.textureWidth,u.textureHeight,{format:Fn,type:rn,depthTexture:new di(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let rt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new fn(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(B){for(let nt=0;nt<B.removed.length;nt++){let rt=B.removed[nt],St=T.indexOf(rt);St>=0&&(T[St]=null,A[St].disconnect(rt))}for(let nt=0;nt<B.added.length;nt++){let rt=B.added[nt],St=T.indexOf(rt);if(St===-1){for(let Pt=0;Pt<A.length;Pt++)if(Pt>=T.length){T.push(rt),St=Pt;break}else if(T[Pt]===null){T[Pt]=rt,St=Pt;break}if(St===-1)break}let lt=A[St];lt&&lt.connect(rt)}}function I(B,nt){nt===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(nt.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let nt=B.near,rt=B.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(rt=m.depthFar)),Z.near=F.near=D.near=nt,Z.far=F.far=D.far=rt,(L!==Z.near||$!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),L=Z.near,$=Z.far),Z.layers.mask=B.layers.mask|6,D.layers.mask=Z.layers.mask&-5,F.layers.mask=Z.layers.mask&-3;let St=B.parent,lt=Z.cameras;I(Z,St);for(let Pt=0;Pt<lt.length;Pt++)I(lt[Pt],St);Z.projectionMatrix.copy(D.projectionMatrix),Z.projectionMatrixInverse.copy(D.projectionMatrixInverse),k===null&&B.isPerspectiveCamera&&(k={camera:B,fov:B.fov,zoom:B.zoom}),V(B,Z,St)};function V(B,nt,rt){rt===null?B.matrix.copy(nt.matrixWorld):(B.matrix.copy(rt.matrixWorld),B.matrix.invert(),B.matrix.multiply(nt.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(nt.projectionMatrix),B.projectionMatrixInverse.copy(nt.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Fa*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(B){return p[B]};let W=null;function ot(B,nt){if(d=nt.getViewerPose(c||a),_=nt,d!==null){let rt=d.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let St=!1;rt.length!==Z.cameras.length&&(Z.cameras.length=0,St=!0);for(let Lt=0;Lt<rt.length;Lt++){let ae=rt[Lt],ce=null;if(f!==null)ce=f.getViewport(ae);else{let ze=h.getViewSubImage(u,ae);ce=ze.viewport,Lt===0&&(t.setRenderTargetTextures(w,ze.colorTexture,ze.depthStencilTexture),t.setRenderTarget(w))}let Ht=X[Lt];Ht===void 0&&(Ht=new dn,Ht.layers.enable(Lt),Ht.viewport=new ye,X[Lt]=Ht),Ht.matrix.fromArray(ae.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(ae.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(ce.x,ce.y,ce.width,ce.height),Lt===0&&(Z.matrix.copy(Ht.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),St===!0&&Z.cameras.push(Ht)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=i.getBinding();let Lt=h.getDepthInformation(rt[0]);Lt&&Lt.isValid&&Lt.texture&&m.init(Lt,s.renderState)}if(lt&&lt.includes("camera-access")&&M){t.state.unbindTexture(),h=i.getBinding();for(let Lt=0;Lt<rt.length;Lt++){let ae=rt[Lt].camera;if(ae){let ce=p[ae];ce||(ce=new yr,p[ae]=ce);let Ht=h.getCameraImage(ae);ce.sourceTexture=Ht}}}}for(let rt=0;rt<A.length;rt++){let St=T[rt],lt=A[rt];St!==null&&lt!==void 0&&lt.update(St,nt,c||a)}W&&W(B,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),_=null}let it=new mf;it.setAnimationLoop(ot),this.setAnimationLoop=function(B){W=B},this.dispose=function(){}}},fy=new ve,Ef=new Ot;Ef.set(-1,0,0,0,1,0,0,0,1);function py(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Wc(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,C,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,C):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),C=S.envMap,w=S.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ef),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,C){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=C*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function my(n,t,e,i){let s={},r={};function a(S,C){let w=C.program;i.uniformBlockBinding(S,w,s[S.id])}function o(S,C){let w=s[S.id];w===void 0&&(_(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",m));let A=C.program;i.updateUBOMapping(S,A);let T=t.render.frame;r[S.id]!==T&&(c(S),r[S.id]=T)}function l(S){let C=n.createBuffer(),w=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(S){let C=s[S.id],w=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let T=0,g=w.length;T<g;T++){let b=w[T];if(Array.isArray(b))for(let k=0,D=b.length;k<D;k++)d(b[k],T,k,A);else d(b,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,C,w,A){if(u(S,C,w,A)===!0){let T=S.__offset,g=S.value;if(Array.isArray(g)){let b=0;for(let k=0;k<g.length;k++){let D=g[k],F=M(D,!0);h(D,S.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,S.__data)}}function h(S,C,w){typeof S=="number"||typeof S=="boolean"?C[w]=S:S.isMatrix3?(C[w]=S.elements[0],C[w+1]=S.elements[1],C[w+2]=S.elements[2],C[w+3]=0,C[w+4]=S.elements[3],C[w+5]=S.elements[4],C[w+6]=S.elements[5],C[w+7]=0,C[w+8]=S.elements[6],C[w+9]=S.elements[7],C[w+10]=S.elements[8],C[w+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-w),w):S.toArray(C,w)}function u(S,C,w,A){let T=S.value,g=C+"_"+w;if(Array.isArray(T)){A[g]===void 0&&(A[g]=[]);let b=A[g],k=!1;for(let D=0;D<T.length;D++)f(T[D],b,D)===!0&&(k=!0);return k}return f(T,A,g)}function f(S,C,w){if(C[w]===void 0)return typeof S=="number"||typeof S=="boolean"?C[w]=S:ArrayBuffer.isView(S)?C[w]=S.slice():C[w]=S.clone(),!0;{let A=C[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return C[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function _(S){let C=S.uniforms,w=0,A=16;for(let g=0,b=C.length;g<b;g++){let k=Array.isArray(C[g])?C[g]:[C[g]];for(let D=0,F=k.length;D<F;D++){let X=k[D],Z=Array.isArray(X.value)?X.value:[X.value],L=Array.isArray(C[g])||Array.isArray(X.value),$=w;for(let R=0,U=Z.length;R<U;R++){let I=Z[R],V=M(I,L),W=w%A,ot=W%V.boundary,it=W+ot;w+=ot,it!==0&&A-it<V.storage&&(w+=A-it),R===0&&($=w),w+=V.storage}let j=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new j((w-$)/Float32Array.BYTES_PER_ELEMENT),X.__offset=$}}let T=w%A;return T>0&&(w+=A-T),S.__size=w,S.__cache={},this}function M(S,C){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(S){let C=S.target;C.removeEventListener("dispose",m),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function _y(){return $n===null&&($n=new Va(gy,16,16,Fi,On),$n.name="DFG_LUT",$n.minFilter=Je,$n.magFilter=Je,$n.wrapS=Hn,$n.wrapT=Hn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var jo=class{constructor(t={}){let{canvas:e=Bd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=rn}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let M=f,m=new Set([_o,go,mo]),p=new Set([rn,Dn,Xs,rs,fo,po]),S=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},A=null,T=null,g=[],b=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,F=!1,X=null,Z=null,L=null,$=null;this._outputColorSpace=$e;let j=0,R=0,U=null,I=-1,V=null,W=new ye,ot=new ye,it=null,B=new qt(0),nt=0,rt=e.width,St=e.height,lt=1,Pt=null,me=null,Lt=new ye(0,0,rt,St),ae=new ye(0,0,rt,St),ce=!1,Ht=new Li,ze=new Wa,Ae=!1,sn=!1,Me=new ve,zn=new Y,De=new ye,mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function _n(){return U===null?lt:1}let O=i;function xn(v,N){return e.getContext(v,N)}let ge,_e,xt,Ce,Nt,Ft,E,x,G,st,et,ht,gt,K,Q,ft,P,tt,J,pt,ct,ut,Rt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oo}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),O===null){let N="webgl2";if(O=xn(N,v),O===null)throw xn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(v){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ut("WebGLRenderer: "+v.message),v}function zt(){ge=new Cx(O),ge.init(),ct=new hy(O,ge),_e=new _x(O,ge,t,ct),xt=new ly(O,ge),_e.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),Z=O.createFramebuffer(),L=O.createFramebuffer(),$=O.createFramebuffer(),Ce=new Ix(O),Nt=new $v,Ft=new cy(O,ge,xt,Nt,_e,ct,Ce),E=new Ax(D),x=new Ng(O),ut=new mx(O,x),G=new Rx(O,x,Ce,ut),st=new Nx(O,G,x,ut,Ce),tt=new Lx(O,_e,Ft),Q=new xx(Nt),et=new Yv(D,E,ge,_e,ut,Q),ht=new py(D,Nt),gt=new Zv,K=new ny(ge),P=new px(D,E,xt,st,_,l),ft=new oy(D,st,_e),Rt=new my(O,Ce,_e,xt),J=new gx(O,ge,Ce),pt=new Px(O,ge,Ce),Ce.programs=et.programs,D.capabilities=_e,D.extensions=ge,D.properties=Nt,D.renderLists=gt,D.shadowMap=ft,D.state=xt,D.info=Ce}M!==rn&&(k=new Ux(M,e.width,e.height,o,s,r));let at=new lh(D,O);this.xr=at,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let v=ge.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ge.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(v){v!==void 0&&(lt=v,this.setSize(rt,St,!1))},this.getSize=function(v){return v.set(rt,St)},this.setSize=function(v,N,q=!0){if(at.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=v,St=N,e.width=Math.floor(v*lt),e.height=Math.floor(N*lt),q===!0&&(e.style.width=v+"px",e.style.height=N+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(rt*lt,St*lt).floor()},this.setDrawingBufferSize=function(v,N,q){rt=v,St=N,lt=q,e.width=Math.floor(v*q),e.height=Math.floor(N*q),this.setViewport(0,0,v,N)},this.setEffects=function(v){if(M===rn){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let N=0;N<v.length;N++)if(v[N].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(W)},this.getViewport=function(v){return v.copy(Lt)},this.setViewport=function(v,N,q,z){v.isVector4?Lt.set(v.x,v.y,v.z,v.w):Lt.set(v,N,q,z),xt.viewport(W.copy(Lt).multiplyScalar(_n()).round())},this.getScissor=function(v){return v.copy(ae)},this.setScissor=function(v,N,q,z){v.isVector4?ae.set(v.x,v.y,v.z,v.w):ae.set(v,N,q,z),xt.scissor(ot.copy(ae).multiplyScalar(_n()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(v){xt.setScissorTest(ce=v)},this.setOpaqueSort=function(v){Pt=v},this.setTransparentSort=function(v){me=v},this.getClearColor=function(v){return v.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,q=!0){let z=0;if(v){let H=!1;if(U!==null){let _t=U.texture.format;H=m.has(_t)}if(H){let _t=U.texture.type,Et=p.has(_t),mt=P.getClearColor(),Mt=P.getClearAlpha(),Ct=mt.r,Bt=mt.g,Vt=mt.b;Et?(S[0]=Ct,S[1]=Bt,S[2]=Vt,S[3]=Mt,O.clearBufferuiv(O.COLOR,0,S)):(C[0]=Ct,C[1]=Bt,C[2]=Vt,C[3]=Mt,O.clearBufferiv(O.COLOR,0,C))}else z|=O.COLOR_BUFFER_BIT}N&&(z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),X=v},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),P.dispose(),gt.dispose(),K.dispose(),Ft.dispose(),Nt.dispose(),E.dispose(),st.dispose(),G.dispose(),ut.dispose(),Rt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",Mu),at.removeEventListener("sessionend",Su),qi.stop()};function It(v){v.preventDefault(),Hc("WebGLRenderer: Context Lost."),F=!0}function kt(){Hc("WebGLRenderer: Context Restored."),F=!1;let v=Ce.autoReset,N=ft.enabled,q=ft.autoUpdate,z=ft.needsUpdate,H=ft.type;zt(),Ce.autoReset=v,ft.enabled=N,ft.autoUpdate=q,ft.needsUpdate=z,ft.type=H}function vt(v){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function oe(v){let N=v.target;N.removeEventListener("dispose",oe),Ue(N)}function Ue(v){Mi(v),Nt.remove(v)}function Mi(v){let N=Nt.get(v).programs;N!==void 0&&(N.forEach(function(q){et.releaseProgram(q)}),v.isShaderMaterial&&et.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,q,z,H,_t){N===null&&(N=mn);let Et=H.isMesh&&H.matrixWorld.determinantAffine()<0,mt=Fm(v,N,q,z,H);xt.setMaterial(z,Et);let Mt=q.index,Ct=1;if(z.wireframe===!0){if(Mt=G.getWireframeAttribute(q),Mt===void 0)return;Ct=2}let Bt=q.drawRange,Vt=q.attributes.position,Tt=Bt.start*Ct,Wt=(Bt.start+Bt.count)*Ct;_t!==null&&(Tt=Math.max(Tt,_t.start*Ct),Wt=Math.min(Wt,(_t.start+_t.count)*Ct)),Mt!==null?(Tt=Math.max(Tt,0),Wt=Math.min(Wt,Mt.count)):Vt!=null&&(Tt=Math.max(Tt,0),Wt=Math.min(Wt,Vt.count));let we=Wt-Tt;if(we<0||we===1/0)return;ut.setup(H,z,mt,q,Mt);let de,he=J;if(Mt!==null&&(de=x.get(Mt),he=pt,he.setIndex(de)),H.isMesh)z.wireframe===!0?(xt.setLineWidth(z.wireframeLinewidth*_n()),he.setMode(O.LINES)):he.setMode(O.TRIANGLES);else if(H.isLine){let He=z.linewidth;He===void 0&&(He=1),xt.setLineWidth(He*_n()),H.isLineSegments?he.setMode(O.LINES):H.isLineLoop?he.setMode(O.LINE_LOOP):he.setMode(O.LINE_STRIP)}else H.isPoints?he.setMode(O.POINTS):H.isSprite&&he.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))he.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let He=H._multiDrawStarts,At=H._multiDrawCounts,Ye=H._multiDrawCount,Qt=Mt?x.get(Mt).bytesPerElement:1,Yi=Nt.get(z).currentProgram.getUniforms();for(let Ve=0;Ve<Ye;Ve++)Yi.setValue(O,"_gl_DrawID",Ve),he.render(He[Ve]/Qt,At[Ve])}else if(H.isInstancedMesh)he.renderInstances(Tt,we,H.count);else if(q.isInstancedBufferGeometry){let He=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,At=Math.min(q.instanceCount,He);he.renderInstances(Tt,we,At)}else he.render(Tt,we)};function yu(v,N,q,z){X!==null&&v.isNodeMaterial&&X.setObject(z,v),Ae===!0&&Q.setState(v,q,!1),v.transparent===!0&&v.side===bn&&v.forceSinglePass===!1?(v.side=je,v.needsUpdate=!0,ir(v,N,z),v.side=Oi,v.needsUpdate=!0,ir(v,N,z),v.side=bn):ir(v,N,z)}this.compile=function(v,N,q=null){q===null&&(q=v),X!==null&&X.renderStart(v,N,q),T=K.get(q),T.init(N),b.push(T),q.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),v!==q&&v.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),X!==null&&X.updateLights(T.state.lightsArray),sn=this.localClippingEnabled,Ae=Q.init(this.clippingPlanes,sn),Ae===!0&&Q.setGlobalState(this.clippingPlanes,N),X!==null&&ft.render(T.state.shadowsArray,q,N);let z=new Set;return v.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _t=H.material;if(_t)if(Array.isArray(_t))for(let Et=0;Et<_t.length;Et++){let mt=_t[Et];yu(mt,q,N,H),z.add(mt)}else yu(_t,q,N,H),z.add(_t)}),T=b.pop(),X!==null&&X.renderEnd(),z},this.compileAsync=function(v,N,q=null){let z=this.compile(v,N,q);return new Promise(H=>{function _t(){if(z.forEach(function(Et){let Mt=Nt.get(Et).currentProgram;(Mt===void 0||Mt.isReady())&&z.delete(Et)}),z.size===0){H(v);return}setTimeout(_t,10)}ge.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Bl=null;function Um(v){Bl&&Bl(v)}function Mu(){qi.stop()}function Su(){qi.start()}let qi=new mf;qi.setAnimationLoop(Um),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(v){Bl=v,at.setAnimationLoop(v),v===null?qi.stop():qi.start()},at.addEventListener("sessionstart",Mu),at.addEventListener("sessionend",Su),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;X!==null&&X.renderStart(v,N);let q=at.enabled===!0&&at.isPresenting===!0,z=k!==null&&(U===null||q)&&k.begin(D,U);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),v.isScene===!0&&v.onBeforeRender(D,v,N,U),T=K.get(v,b.length),T.init(N),T.state.textureUnits=Ft.getTextureUnits(),b.push(T),Me.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ze.setFromArrayCamera(N):Ht.setFromProjectionMatrix(Me,yn,N.reversedDepth),sn=this.localClippingEnabled,Ae=Q.init(this.clippingPlanes,sn),A=gt.get(v,g.length),A.init(),g.push(A),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Et=D.xr.getDepthSensingMesh();Et!==null&&kl(Et,N,-1/0,D.sortObjects)}kl(v,N,0,D.sortObjects),A.finish(),X!==null&&X.updateLights(T.state.lightsArray),D.sortObjects===!0&&A.sort(Pt,me),gn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,gn&&P.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&Q.beginShadows();let H=T.state.shadowsArray;if(ft.render(H,v,N),Ae===!0&&Q.endShadows(),(z&&k.hasRenderPass())===!1){let Et=A.opaque,mt=A.transmissive;if(T.setupLights(),N.isArrayCamera){let Mt=N.cameras;if(mt.length>0)for(let Ct=0,Bt=Mt.length;Ct<Bt;Ct++){let Vt=Mt[Ct];wu(Et,mt,v,Vt)}gn&&P.render(v);for(let Ct=0,Bt=Mt.length;Ct<Bt;Ct++){let Vt=Mt[Ct];bu(A,v,Vt,Vt.viewport)}}else mt.length>0&&wu(Et,mt,v,N),gn&&P.render(v),bu(A,v,N)}U!==null&&R===0&&(Ft.updateMultisampleRenderTarget(U),Ft.updateRenderTargetMipmap(U)),z&&k.end(D),v.isScene===!0&&v.onAfterRender(D,v,N),ut.resetDefaultState(),I=-1,V=null,b.pop(),b.length>0?(T=b[b.length-1],Ft.setTextureUnits(T.state.textureUnits),Ae===!0&&Q.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,X!==null&&X.renderEnd()};function kl(v,N,q,z){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)q=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let Et=N.isArrayCamera?ze:Ht;if(!v.frustumCulled||v.intersectsFrustum(Et)){z&&De.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Me);let mt=st.update(v),Mt=v.material;Mt.visible&&A.push(v,mt,Mt,q,De.z,null,N)}}else if(v.isMesh||v.isLine||v.isPoints){let Et=N.isArrayCamera?ze:Ht;if(!v.frustumCulled||v.intersectsFrustum(Et)){let mt=st.update(v),Mt=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),De.copy(v.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),De.copy(mt.boundingSphere.center)),De.applyMatrix4(v.matrixWorld).applyMatrix4(Me)),Array.isArray(Mt)){let Ct=mt.groups;for(let Bt=0,Vt=Ct.length;Bt<Vt;Bt++){let Tt=Ct[Bt],Wt=Mt[Tt.materialIndex];Wt&&Wt.visible&&A.push(v,mt,Wt,q,De.z,Tt,N)}}else Mt.visible&&A.push(v,mt,Mt,q,De.z,null,N)}}}let _t=v.children;for(let Et=0,mt=_t.length;Et<mt;Et++)kl(_t[Et],N,q,z)}function bu(v,N,q,z){let{opaque:H,transmissive:_t,transparent:Et}=v;T.setupLightsView(q),Ae===!0&&Q.setGlobalState(D.clippingPlanes,q),z&&xt.viewport(W.copy(z)),H.length>0&&na(H,N,q),_t.length>0&&na(_t,N,q),Et.length>0&&na(Et,N,q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function wu(v,N,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Tt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new fn(1,1,{generateMipmaps:!0,type:Tt?On:rn,minFilter:fi,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xt.workingColorSpace})}let _t=T.state.transmissionRenderTarget[z.id],Et=z.viewport||W;_t.setSize(Et.z*D.transmissionResolutionScale,Et.w*D.transmissionResolutionScale);let mt=D.getRenderTarget(),Mt=D.getActiveCubeFace(),Ct=D.getActiveMipmapLevel();D.setRenderTarget(_t),D.getClearColor(B),nt=D.getClearAlpha(),nt<1&&D.setClearColor(16777215,.5),D.clear(),gn&&P.render(q);let Bt=D.toneMapping;D.toneMapping=Yn;let Vt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),Ae===!0&&Q.setGlobalState(D.clippingPlanes,z),na(v,q,z),Ft.updateMultisampleRenderTarget(_t),Ft.updateRenderTargetMipmap(_t),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Wt=0,we=N.length;Wt<we;Wt++){let de=N[Wt],{object:he,geometry:He,material:At,group:Ye}=de;if(At.side===bn&&he.layers.test(z.layers)){let Qt=At.side;At.side=je,At.needsUpdate=!0,Eu(he,q,z,He,At,Ye),At.side=Qt,At.needsUpdate=!0,Tt=!0}}Tt===!0&&(Ft.updateMultisampleRenderTarget(_t),Ft.updateRenderTargetMipmap(_t))}D.setRenderTarget(mt,Mt,Ct),D.setClearColor(B,nt),Vt!==void 0&&(z.viewport=Vt),D.toneMapping=Bt}function na(v,N,q){let z=N.isScene===!0?N.overrideMaterial:null;for(let H=0,_t=v.length;H<_t;H++){let Et=v[H],{object:mt,geometry:Mt,group:Ct}=Et,Bt=Et.material;Bt.allowOverride===!0&&z!==null&&(Bt=z),mt.layers.test(q.layers)&&Eu(mt,N,q,Mt,Bt,Ct)}}function Eu(v,N,q,z,H,_t){X!==null&&H.isNodeMaterial&&X.setObject(v,H),v.onBeforeRender(D,N,q,z,H,_t),v.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),H.onBeforeRender(D,N,q,z,v,_t),H.transparent===!0&&H.side===bn&&H.forceSinglePass===!1?(H.side=je,H.needsUpdate=!0,D.renderBufferDirect(q,N,z,H,v,_t),H.side=Oi,H.needsUpdate=!0,D.renderBufferDirect(q,N,z,H,v,_t),H.side=bn):D.renderBufferDirect(q,N,z,H,v,_t),v.onAfterRender(D,N,q,z,H,_t)}function Tu(v){let N=0;for(let q of v)q.texture!==null&&N++;return N}function ir(v,N,q){N.isScene!==!0&&(N=mn);let z=Nt.get(v),H=T.state.lights,_t=T.state.shadowsArray,Et=H.state.version,mt=et.getParameters(v,H.state,_t,N,q,T.state.lightProbeGridArray),Mt=et.getProgramCacheKey(mt),Ct=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Bt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;z.envMap=E.get(v.envMap||z.environment,Bt),z.envMapRotation=z.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,Ct===void 0&&(v.addEventListener("dispose",oe),Ct=new Map,z.programs=Ct,z.programVariants=new Map);let Vt=Ct.get(Mt);if(Vt!==void 0){if(z.currentProgram===Vt&&z.lightsStateVersion===Et)return Cu(v,mt),Vt}else mt.uniforms=et.getUniforms(v),X!==null&&v.isNodeMaterial&&X.build(v,q,mt),v.onBeforeCompile(mt,D),Vt=et.acquireProgram(mt,Mt),Ct.set(Mt,Vt),z.uniforms=mt.uniforms;let Tt=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Tt.clippingPlanes=Q.uniform),Cu(v,mt),z.needsLights=km(v),z.lightsStateVersion=Et,z.needsLights&&(Tt.ambientLightColor.value=H.state.ambient,Tt.lightProbe.value=H.state.probe,Tt.sunLights.value=H.state.sun,Tt.sunLightShadows.value=H.state.sunShadow,Tt.directionalLights.value=H.state.directional,Tt.directionalLightShadows.value=H.state.directionalShadow,Tt.spotLights.value=H.state.spot,Tt.spotLightShadows.value=H.state.spotShadow,Tt.rectAreaLights.value=H.state.rectArea,Tt.ltc_1.value=H.state.rectAreaLTC1,Tt.ltc_2.value=H.state.rectAreaLTC2,Tt.pointLights.value=H.state.point,Tt.pointLightShadows.value=H.state.pointShadow,Tt.hemisphereLights.value=H.state.hemi,Tt.sunShadowMatrix.value=H.state.sunShadowMatrix,Tt.sunShadowCascade.value=H.state.sunShadowCascade,Tt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Tt.spotLightMatrix.value=H.state.spotLightMatrix,Tt.spotLightMap.value=H.state.spotLightMap,Tt.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Tu(T.state.lightProbeGridArray),z.currentProgram=Vt,z.uniformsList=null,Vt}function Om(v,N,q,z,H){let _t=Nt.get(v),Et=_t.currentProgram.id+","+z+","+H,mt=_t.programVariants.get(Et);return mt===void 0?(mt=ir(v,N,q),_t.programVariants.set(Et,mt)):(_t.currentProgram=mt,_t.uniformsList=null,_t.outputColorSpace=z,_t.toneMapping=H),mt}function Au(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=qs.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function Cu(v,N){let q=Nt.get(v);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Fm(v,N,q,z,H){N.isScene!==!0&&(N=mn),Ft.resetTextureUnits();let _t=N.fog,Et=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,mt=U===null?D.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Xt.workingColorSpace,Mt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ct=E.get(z.envMap||Et,Mt),Bt=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Vt=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Tt=!!q.morphAttributes.position,Wt=!!q.morphAttributes.normal,we=!!q.morphAttributes.color,de=Yn;z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(de=D.toneMapping);let he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,He=he!==void 0?he.length:0,At=Nt.get(z),Ye=T.state.lights;if(Ae===!0&&(sn===!0||v!==V)){let Se=v===V&&z.id===I;Q.setState(z,v,Se)}let Qt=!1,Yi=!1;z.version===At.__version?At.needsLights&&At.lightsStateVersion!==Ye.state.version||H.isBatchedMesh&&At.batching===!1||!H.isBatchedMesh&&At.batching===!0||H.isBatchedMesh&&At.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&At.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&At.instancing===!1||!H.isInstancedMesh&&At.instancing===!0||H.isSkinnedMesh&&At.skinning===!1||!H.isSkinnedMesh&&At.skinning===!0||H.isInstancedMesh&&At.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&At.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&At.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&At.instancingMorph===!1&&H.morphTexture!==null||At.envMap!==Ct||z.fog===!0&&At.fog!==_t||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Q.numPlanes||At.numIntersection!==Q.numIntersection)||At.vertexAlphas!==Bt||At.vertexTangents!==Vt||At.morphTargets!==Tt||At.morphNormals!==Wt||At.morphColors!==we||At.morphTargetsCount!==He||At.numLightProbeGrids!==Tu(T.state.lightProbeGridArray)?Qt=!0:(At.outputColorSpace!==mt||At.toneMapping!==de)&&(Yi=!0):(Qt=!0,At.__version=z.version);let Ve=At.currentProgram;(Qt===!0||Yi===!0)&&(Ve=Yi===!0?Om(z,N,H,mt,de):ir(z,N,H),X&&z.isNodeMaterial&&X.onUpdateProgram(z,Ve,At));let ia=!1,Si=!1,$i=!1,Zt=Ve.getUniforms(),Ge=At.uniforms;if(xt.useProgram(Ve.program)&&(ia=!0,Si=!0,$i=!0),z.id!==I&&(I=z.id,Si=!0),ia||V!==v){xt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Zt.setValue(O,"projectionMatrix",v.projectionMatrix),Zt.setValue(O,"viewMatrix",v.matrixWorldInverse);let Oe=Zt.map.cameraPosition;Oe!==void 0&&Oe.setValue(O,zn.setFromMatrixPosition(v.matrixWorld)),_e.logarithmicDepthBuffer&&Zt.setValue(O,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Zt.setValue(O,"isOrthographic",v.isOrthographicCamera===!0),V!==v&&(V=v,Si=!0,$i=!0)}if(At.needsLights&&(Ye.state.sunShadowMap.length>0&&Zt.setValue(O,"sunShadowMap",Ye.state.sunShadowMap,Ft),Ye.state.directionalShadowMap.length>0&&Zt.setValue(O,"directionalShadowMap",Ye.state.directionalShadowMap,Ft),Ye.state.spotShadowMap.length>0&&Zt.setValue(O,"spotShadowMap",Ye.state.spotShadowMap,Ft),Ye.state.pointShadowMap.length>0&&Zt.setValue(O,"pointShadowMap",Ye.state.pointShadowMap,Ft)),H.isSkinnedMesh){Zt.setOptional(O,H,"bindMatrix"),Zt.setOptional(O,H,"bindMatrixInverse");let Se=H.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),Zt.setValue(O,"boneTexture",Se.boneTexture,Ft))}H.isBatchedMesh&&(Zt.setOptional(O,H,"batchingTexture"),Zt.setValue(O,"batchingTexture",H._matricesTexture,Ft),Zt.setOptional(O,H,"batchingIdTexture"),Zt.setValue(O,"batchingIdTexture",H._indirectTexture,Ft),Zt.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&Zt.setValue(O,"batchingColorTexture",H._colorsTexture,Ft));let Rn=q.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&tt.update(H,q,Ve),(Si||At.receiveShadow!==H.receiveShadow)&&(At.receiveShadow=H.receiveShadow,Zt.setValue(O,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Ge.envMapIntensity.value=N.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=_y()),Si){if(Zt.setValue(O,"toneMappingExposure",D.toneMappingExposure),At.needsLights&&Bm(Ge,$i),_t&&z.fog===!0&&ht.refreshFogUniforms(Ge,_t),ht.refreshMaterialUniforms(Ge,z,lt,St,T.state.transmissionRenderTarget[v.id]),At.needsLights&&At.numLightProbeGrids>0){let Se=w,Oe=0;for(let ii of T.state.lightProbeGridArray)ii.texture!==null&&(Se.textures[Oe]=ii.texture,Se.min[Oe]=ii.boundingBox.min,Se.max[Oe]=ii.boundingBox.max,Se.resolution[Oe]=ii.resolution,Oe++);for(let ii in Se)Se[ii].length=Oe;Ge.probesSH.value=Se.textures,Ge.probesMin.value=Se.min,Ge.probesMax.value=Se.max,Ge.probesResolution.value=Se.resolution}qs.upload(O,Au(At),Ge,Ft)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(qs.upload(O,Au(At),Ge,Ft),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Zt.setValue(O,"center",H.center),Zt.setValue(O,"modelViewMatrix",H.modelViewMatrix),Zt.setValue(O,"normalMatrix",H.normalMatrix),Zt.setValue(O,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Se=z.uniformsGroups;for(let Oe=0,ii=Se.length;Oe<ii;Oe++){let Pu=Se[Oe];Rt.update(Pu,Ve),Rt.bind(Pu,Ve)}}return Ve}function Bm(v,N){v.ambientLightColor.needsUpdate=N,v.lightProbe.needsUpdate=N,v.sunLights.needsUpdate=N,v.sunLightShadows.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function km(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(v,N,q){let z=Nt.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Nt.get(v.texture).__webglTexture=N,Nt.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){let q=Nt.get(v);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(v,N=0,q=0){U=v,j=N,R=q;let z=null,H=!1,_t=!1;if(v){let mt=Nt.get(v);if(mt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(O.FRAMEBUFFER,mt.__webglFramebuffer),W.copy(v.viewport),ot.copy(v.scissor),it=v.scissorTest,xt.viewport(W),xt.scissor(ot),xt.setScissorTest(it),I=-1;return}else if(mt.__webglFramebuffer===void 0)Ft.setupRenderTarget(v);else if(mt.__hasExternalTextures)Ft.rebindTextures(v,Nt.get(v.texture).__webglTexture,Nt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Bt=v.depthTexture;if(mt.__boundDepthTexture!==Bt){if(Bt!==null&&Nt.has(Bt)&&(v.width!==Bt.image.width||v.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(v)}}let Mt=v.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(_t=!0);let Ct=Nt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ct[N])?z=Ct[N][q]:z=Ct[N],H=!0):v.samples>0&&Ft.useMultisampledRTT(v)===!1?z=Nt.get(v).__webglMultisampledFramebuffer:Array.isArray(Ct)?z=Ct[q]:z=Ct,W.copy(v.viewport),ot.copy(v.scissor),it=v.scissorTest}else W.copy(Lt).multiplyScalar(lt).floor(),ot.copy(ae).multiplyScalar(lt).floor(),it=ce;if(q!==0&&(z=Z),xt.bindFramebuffer(O.FRAMEBUFFER,z)&&xt.drawBuffers(v,z),xt.viewport(W),xt.scissor(ot),xt.setScissorTest(it),H){let mt=Nt.get(v.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,q)}else if(_t){let mt=N;for(let Mt=0;Mt<v.textures.length;Mt++){let Ct=Nt.get(v.textures[Mt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Mt,Ct.__webglTexture,q,mt)}}else if(v!==null&&q!==0){let mt=Nt.get(v.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,q)}I=-1};function Ru(v){let N=Nt.get(v);return(N.__readFormat!==v.format||N.__readType!==v.type)&&(N.__readFormat=v.format,N.__readType=v.type,N.__formatReadable=_e.textureFormatReadable(v.format),N.__typeReadable=_e.textureTypeReadable(v.type)),N}this.readRenderTargetPixels=function(v,N,q,z,H,_t,Et,mt=0){if(!(v&&v.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){xt.bindFramebuffer(O.FRAMEBUFFER,Mt);try{let Ct=v.textures[mt],Bt=Ct.format,Vt=Ct.type;v.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Tt=Ru(Ct);if(Tt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-z&&q>=0&&q<=v.height-H&&O.readPixels(N,q,z,H,ct.convert(Bt),ct.convert(Vt),_t)}finally{let Ct=U!==null?Nt.get(U).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(v,N,q,z,H,_t,Et,mt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(N>=0&&N<=v.width-z&&q>=0&&q<=v.height-H){xt.bindFramebuffer(O.FRAMEBUFFER,Mt);let Ct=v.textures[mt],Bt=Ct.format,Vt=Ct.type;v.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Tt=Ru(Ct);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Wt),O.bufferData(O.PIXEL_PACK_BUFFER,_t.byteLength,O.STREAM_READ),O.readPixels(N,q,z,H,ct.convert(Bt),ct.convert(Vt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let we=U!==null?Nt.get(U).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,we);let de=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await zd(O,de,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Wt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_t),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Wt),O.deleteSync(de),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,q=0){let z=Math.pow(2,-q),H=Math.floor(v.image.width*z),_t=Math.floor(v.image.height*z),Et=N!==null?N.x:0,mt=N!==null?N.y:0;Ft.setTexture2D(v,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Et,mt,H,_t),xt.unbindTexture()},this.copyTextureToTexture=function(v,N,q=null,z=null,H=0,_t=0){let Et,mt,Mt,Ct,Bt,Vt,Tt,Wt,we,de=v.isCompressedTexture?v.mipmaps[_t]:v.image;if(q!==null)Et=q.max.x-q.min.x,mt=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,Ct=q.min.x,Bt=q.min.y,Vt=q.isBox3?q.min.z:0;else{let Zt=Math.pow(2,-H);Et=Math.floor(de.width*Zt),mt=Math.floor(de.height*Zt),v.isDataArrayTexture?Mt=de.depth:v.isData3DTexture?Mt=Math.floor(de.depth*Zt):Mt=1,Ct=0,Bt=0,Vt=0}z!==null?(Tt=z.x,Wt=z.y,we=z.z):(Tt=0,Wt=0,we=0);let he=ct.convert(N.format),He=ct.convert(N.type),At;N.isData3DTexture?(Ft.setTexture3D(N,0),At=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ft.setTexture2DArray(N,0),At=O.TEXTURE_2D_ARRAY):(Ft.setTexture2D(N,0),At=O.TEXTURE_2D),xt.activeTexture(O.TEXTURE0),xt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),xt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),xt.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let Ye=xt.getParameter(O.UNPACK_ROW_LENGTH),Qt=xt.getParameter(O.UNPACK_IMAGE_HEIGHT),Yi=xt.getParameter(O.UNPACK_SKIP_PIXELS),Ve=xt.getParameter(O.UNPACK_SKIP_ROWS),ia=xt.getParameter(O.UNPACK_SKIP_IMAGES);xt.pixelStorei(O.UNPACK_ROW_LENGTH,de.width),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de.height),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ct),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Bt),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,Vt);let Si=v.isDataArrayTexture||v.isData3DTexture,$i=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){let Zt=Nt.get(v),Ge=Nt.get(N),Rn=Nt.get(Zt.__renderTarget),Se=Nt.get(Ge.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,Rn.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Oe=0;Oe<Mt;Oe++)Si&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(v).__webglTexture,H,Vt+Oe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(N).__webglTexture,_t,we+Oe)),O.blitFramebuffer(Ct,Bt,Ct+Et,Bt+mt,Tt,Wt,Tt+Et,Wt+mt,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||v.isRenderTargetTexture||Nt.has(v)){let Zt=Nt.get(v),Ge=Nt.get(N);xt.bindFramebuffer(O.READ_FRAMEBUFFER,L),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,$);for(let Rn=0;Rn<Mt;Rn++)Si?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.__webglTexture,H,Vt+Rn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Zt.__webglTexture,H),$i?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.__webglTexture,_t,we+Rn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ge.__webglTexture,_t),H!==0?O.blitFramebuffer(Ct,Bt,Ct+Et,Bt+mt,Tt,Wt,Tt+Et,Wt+mt,O.COLOR_BUFFER_BIT,O.NEAREST):$i?O.copyTexSubImage3D(At,_t,Tt,Wt,we+Rn,Ct,Bt,Et,mt):O.copyTexSubImage2D(At,_t,Tt,Wt,Ct,Bt,Et,mt);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else $i?v.isDataTexture||v.isData3DTexture?O.texSubImage3D(At,_t,Tt,Wt,we,Et,mt,Mt,he,He,de.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(At,_t,Tt,Wt,we,Et,mt,Mt,he,de.data):O.texSubImage3D(At,_t,Tt,Wt,we,Et,mt,Mt,he,He,de):v.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_t,Tt,Wt,Et,mt,he,He,de.data):v.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_t,Tt,Wt,de.width,de.height,he,de.data):O.texSubImage2D(O.TEXTURE_2D,_t,Tt,Wt,Et,mt,he,He,de);xt.pixelStorei(O.UNPACK_ROW_LENGTH,Ye),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Qt),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Yi),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,ia),_t===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(At),xt.unbindTexture()},this.initRenderTarget=function(v){Nt.get(v).__webglFramebuffer===void 0&&Ft.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ft.setTextureCube(v,0):v.isData3DTexture?Ft.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ft.setTexture2DArray(v,0):Ft.setTexture2D(v,0),xt.unbindTexture()},this.resetState=function(){j=0,R=0,U=null,xt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};var vy=[[/메일|이메일|아웃룩|outlook|답장|편지/i,"\u{1F4E7}"],[/회의|미팅|팀즈|teams|회의록/i,"\u{1F4AC}"],[/엑셀|excel|데이터|분석|차트|매출|통계|수식/i,"\u{1F4CA}"],[/ppt|발표|슬라이드|프레젠|파워포인트/i,"\u{1F4FD}\uFE0F"],[/보고서|문서|워드|word|초안|기획서|작성/i,"\u{1F4DD}"],[/요약|정리|압축|회고/i,"\u{1F9F9}"],[/번역|영어|외국어|통역/i,"\u{1F30D}"],[/일정|캘린더|스케줄|출장|예약/i,"\u{1F4C5}"],[/교육|퀴즈|학습|강의|신입|온보딩/i,"\u{1F393}"],[/아이디어|브레인|기획|창의/i,"\u{1F4A1}"],[/검색|찾|조사|리서치/i,"\u{1F50D}"],[/자동|반복|매크로|봇|agent|에이전트/i,"\u{1F916}"],[/고객|문의|상담|cs|응대/i,"\u{1F3A7}"],[/시간|빨리|단축|야근|칼퇴/i,"\u23F0"],[/코드|개발|코딩|프로그램/i,"\u{1F4BB}"],[/이미지|그림|디자인|사진/i,"\u{1F3A8}"],[/돈|비용|예산|절감|매출/i,"\u{1F4B0}"],[/점심|메뉴|맛집|커피|간식/i,"\u{1F371}"],[/여행|휴가|연차/i,"\u{1F3DD}\uFE0F"],[/크리스마스|트리|산타|연말/i,"\u{1F384}"],[/사랑|감사|칭찬|하트/i,"\u{1F496}"],[/거절|사과|부탁/i,"\u{1F64F}"]],Tf=["\u{1F680}","\u2B50","\u{1F308}","\u{1F388}","\u{1F36D}","\u{1F984}","\u{1F381}","\u{1F525}","\u{1F33B}","\u{1F433}","\u{1F340}","\u{1F3AF}"];function ch(n,t){for(let[e,i]of vy)if(e.test(n))return i;return Tf[t%Tf.length]}var yy=(n,t)=>`${n} ${t}px -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans CJK KR", system-ui, sans-serif`,Af=256,Kt=160;function My(n,t){let e=document.createElement("canvas");e.width=e.height=Af;let i=e.getContext("2d");if(i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",t){i.save(),i.beginPath(),i.roundRect(18,18,220,220,30),i.clip();let s=Math.max(220/t.width,220/t.height);i.drawImage(t,128-t.width*s/2,128-t.height*s/2,t.width*s,t.height*s),i.restore(),i.lineWidth=10,i.strokeStyle="#fff",i.beginPath(),i.roundRect(18,18,220,220,30),i.stroke()}else i.font=yy(400,178),i.fillText(n,Af/2,138);return e}function Sy(n){let t=document.createElement("canvas");t.width=t.height=Kt;let e=t.getContext("2d");e.drawImage(n,0,0,Kt,Kt);let i=e.getImageData(0,0,Kt,Kt).data,s=new Float32Array(Kt*Kt),r=new Float32Array(Kt*Kt),a=new Float32Array(Kt*Kt);for(let c=0;c<Kt*Kt;c++)a[c]=s[c]=i[c*4+3]/255;let o=3;for(let c=0;c<3;c++){for(let d=0;d<Kt;d++){let h=0;for(let u=-o;u<=o;u++)h+=s[d*Kt+Math.min(Kt-1,Math.max(0,u))];for(let u=0;u<Kt;u++)r[d*Kt+u]=h/(2*o+1),h+=s[d*Kt+Math.min(Kt-1,u+o+1)]-s[d*Kt+Math.max(0,u-o)]}for(let d=0;d<Kt;d++){let h=0;for(let u=-o;u<=o;u++)h+=r[Math.min(Kt-1,Math.max(0,u))*Kt+d];for(let u=0;u<Kt;u++)s[u*Kt+d]=h/(2*o+1),h+=r[Math.min(Kt-1,u+o+1)*Kt+d]-r[Math.max(0,u-o)*Kt+d]}}let l=e.createImageData(Kt,Kt);for(let c=0;c<Kt*Kt;c++){let d=Math.min(1,Math.max(0,(s[c]-.3)/.6)),h=Math.sqrt(d)*(.985+Math.random()*.015),u=Math.round(Math.min(1,h)*255);l.data[c*4]=l.data[c*4+1]=l.data[c*4+2]=u,l.data[c*4+3]=255}return e.putImageData(l,0,0),t}var el=class{constructor(t){this.r=new jo({canvas:t,alpha:!0,antialias:!0}),this.r.setPixelRatio(Math.min(devicePixelRatio,2)),this.scene=new mr,this.cam=new es(0,1,0,-1,-3e3,3e3),this.scene.add(new Er(16777215,1.5));let e=new zs(16777215,2.2);e.position.set(-.5,.9,1),this.scene.add(e);let i=new zs(16773341,.8);i.position.set(.8,-.3,.6),this.scene.add(i),this.geo=new ts(1,1,100,100),this.items=new Map,this.resize()}resize(){let t=innerWidth,e=innerHeight;this.r.setSize(t,e,!1),this.cam.right=t,this.cam.bottom=-e,this.cam.updateProjectionMatrix()}add(t,e,i,s){if(this.items.has(t))return this.items.get(t);let r={id:t,p:s?0:1,heat:0,state:s?"flat":"done",t:0,born:performance.now(),wob:Math.random()*6,squish:0,mesh:null},a=o=>{let l=My(e,o),c=new Bs(l);c.colorSpace=$e,c.anisotropy=4;let d=new Bs(Sy(l)),h=new Mr({map:c,alphaTest:.35,transparent:!1,displacementMap:d,displacementScale:0,bumpMap:d,bumpScale:0,roughness:.5,metalness:0,side:bn});r.mesh=new Sn(this.geo,h),this.scene.add(r.mesh)};if(i){let o=new Image;o.onload=()=>a(o),o.onerror=()=>a(null),o.src=i}else a(null);return this.items.set(t,r),r}remove(t){let e=this.items.get(t);e&&(e.mesh&&(this.scene.remove(e.mesh),e.mesh.material.map.dispose(),e.mesh.material.displacementMap.dispose(),e.mesh.material.dispose()),this.items.delete(t))}heatUp(t,e){let i=this.items.get(t);return i&&i.state==="flat"?(i.heat=Math.min(1,i.heat+e),i.heat):0}flatten(t){let e=this.items.get(t);e&&e.state!=="flat"&&(e.state="flatting")}pop(t){let e=this.items.get(t);return e&&e.state==="flat"?(e.state="puffing",e.t=0,!0):!1}squish(t){let e=this.items.get(t);e&&e.state==="done"&&(e.squish=1)}render(t,e,i,s){this.r.autoClear=!1,this.r.setScissorTest(!1),this.r.clear(),s&&(this.r.setScissorTest(!0),this.r.setScissor(s.left,innerHeight-s.bottom,s.width,s.height));for(let r of this.items.values()){let a=r.mesh,o=i.get(r.id);if(!a)continue;if(!o){a.visible=!1;continue}if(a.visible=!0,r.state==="flat")r.p=0;else if(r.state==="puffing"){r.t+=t;let h=Math.min(r.t/1.6,1),u=h-1;r.p=1+2.2*u*u*u+1.2*u*u,h>=1&&(r.state="done",r.p=1)}else r.state==="flatting"&&(r.p=Math.max(0,r.p-t*1.4),r.p<=0&&(r.state="flat",r.heat=0));r.squish=Math.max(0,r.squish-t*2.4);let l=r.squish>0?Math.sin(r.squish*Math.PI*3)*.06*r.squish:0,c=Math.max(0,r.p)*(1+Math.sin(e/1700+r.wob)*.02),d=o.size*(.94+c*.1)*(o.grab?1.08:1);a.position.set(o.cx,-o.cy-c*o.size*.02,o.grab?500:0),a.scale.set(d*(1+l),d*(1-l),d),a.material.displacementScale=.13*c,a.material.bumpScale=2.2*c,a.rotation.set(-.14*c,o.grab?.1:0,-o.rot*Math.PI/180)}this.r.render(this.scene,this.cam)}};var Sp=qm(yp()),$s=null,xh=null,Mp=n=>new Promise((t,e)=>{let i=document.createElement("script");i.src=new URL(n,document.baseURI).href,i.onload=t,i.onerror=e,document.head.appendChild(i)});async function nM(){return $s||($s=(async()=>{let n=window.__OCR_EMBED__?await window.__OCR_EMBED__():null,t=async o=>{let l=await fetch(new URL(o,document.baseURI).href);if(!l.ok)throw new Error("OCR \uD30C\uC77C \uC5C6\uC74C: "+o);return l.text()},e=n?n.worker:await t("./ocr/worker.min.js"),i=n?n.core:await t("./ocr/tesseract-core-simd-lstm.wasm.js");window.__OCR_KOR_B64||await Mp("./ocr/kor.js"),window.__OCR_ENG_B64||await Mp("./ocr/eng.js");let s=`;(function(){var f=self.fetch;self.fetch=function(u){var m=/(kor|eng)\\.traineddata/.exec(String(u));if(m){var b=atob(m[1]==='kor'?self.__KOR_B64:self.__ENG_B64),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return Promise.resolve(new Response(a));}return f.apply(self,arguments);};})();
`,r=URL.createObjectURL(new Blob(['self.__KOR_B64="',window.__OCR_KOR_B64,'";self.__ENG_B64="',window.__OCR_ENG_B64,'";',s,i,`
;self.TesseractCore = TesseractCore;
`,e],{type:"text/javascript"})),a=await Sp.default.createWorker("kor+eng",1,{workerPath:r,workerBlobURL:!1,cacheMethod:"none",gzip:!0,langPath:"https://offline.invalid",logger:o=>{xh&&o.status==="recognizing text"&&xh(o.progress)}});return await a.setParameters({tessedit_pageseg_mode:"11",preserve_interword_spaces:"1"}),a})(),$s.catch(()=>{$s=null}),$s)}function iM(n){let t=n.naturalWidth||n.videoWidth||n.width,e=n.naturalHeight||n.videoHeight||n.height,i=Math.min(2,Math.max(1400/Math.max(t,e),.3))>1?Math.min(2,1400/Math.max(t,e)):Math.min(1,1800/Math.max(t,e)),s=document.createElement("canvas");s.width=Math.round(t*i),s.height=Math.round(e*i);let r=s.getContext("2d");r.drawImage(n,0,0,s.width,s.height);let a=r.getImageData(0,0,s.width,s.height),o=a.data,l=255,c=0;for(let h=0;h<o.length;h+=16){let u=o[h]*.3+o[h+1]*.59+o[h+2]*.11;u<l&&(l=u),u>c&&(c=u)}let d=255/Math.max(c-l,40);for(let h=0;h<o.length;h+=4){let u=Math.max(0,Math.min(255,(o[h]*.3+o[h+1]*.59+o[h+2]*.11-l)*d));o[h]=o[h+1]=o[h+2]=u}return r.putImageData(a,0,0),s}function sM(n){n=n.replace(/[^가-힣ㄱ-ㆎa-zA-Z0-9 .,·\-()%&+/]/g," ").replace(/\s+/g," ").trim();let t=n.split(" ");return t.length>2&&t.reduce((e,i)=>e+i.length,0)/t.length<=1.4&&(n=t.join("")),n.replace(/^[\s.,·\-]+|[\s.,·\-]+$/g,"")}async function bp(n,t){xh=t||null;let e=await nM(),{data:i}=await e.recognize(iM(n)),s=i.lines&&i.lines.length?i.lines.map(o=>({text:o.text,conf:o.confidence})):(i.text||"").split(`
`).map(o=>({text:o,conf:i.confidence||60})),r=new Set,a=[];for(let o of s){let l=sM(o.text);l.length<2||o.conf<35||r.has(l)||/[가-힣a-zA-Z]{2,}/.test(l)&&(r.add(l),a.push({text:l.slice(0,40),conf:Math.round(o.conf)}))}return a.slice(0,24)}var vh={visionBundle:"./lib/vision_bundle.mjs",wasmBase:"./lib/wasm",handModelJs:"./models/hand_model.js"},Jh="copilot-idea-wall-v1",y=n=>document.getElementById(n),yh=n=>new URL(n,document.baseURI).href,Yt=(n,t,e)=>Math.max(t,Math.min(e,n)),rl=(n,t)=>Math.hypot(n.x-t.x,n.y-t.y),Ie=y("video"),ue=y("wall"),wp=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Up=["\uAE34 \uBA54\uC77C \uC2A4\uB808\uB4DC\uB97C 3\uC904\uB85C \uC694\uC57D","\uBABB \uB4E4\uC5B4\uAC04 \uD68C\uC758\uC758 \uACB0\uC815\uC0AC\uD56D\uACFC \uB0B4 \uD560 \uC77C\uB9CC \uC815\uB9AC","\uBCF4\uACE0\uC11C \uCD08\uC548\uC744 \uC784\uC6D0 \uBCF4\uACE0\uC6A9 1\uC7A5\uC73C\uB85C \uC555\uCD95","\uC5D1\uC140 \uB9E4\uCD9C\uD45C\uC5D0\uC11C \uC774\uC0C1\uCE58 \uCC3E\uC544 \uC124\uBA85","\uC6CC\uB4DC \uBB38\uC11C\uB97C \uBC1C\uD45C \uC2AC\uB77C\uC774\uB4DC 10\uC7A5\uC73C\uB85C","\uC8FC\uAC04 \uC5C5\uBB34 \uD68C\uACE0 \uC790\uB3D9 \uC815\uB9AC","\uC815\uC911\uD55C \uAC70\uC808 \uBA54\uC77C \uCD08\uC548 \uC4F0\uAE30","\uAD50\uC721 \uC790\uB8CC\uB85C \uD034\uC988 \uB9CC\uB4E4\uAE30"],Ep=["#fff0b8","#ffd9e4","#d3f2df","#d6e4ff","#ffe0c4","#e6dcff","#cfeeea","#ffd9d6"],ds=["#e0a100","#e8618f","#2fa772","#4a80e8","#ea7f31","#8a69dd","#1f9f98","#dc5555"],dt=[],wt=[],te=[],ie=null,fs=0,Ne=n=>dt.find(t=>t.id===n)||te.find(t=>t.id===n);function ee(){try{localStorage.setItem(Jh,JSON.stringify({ideas:dt,groups:wt,decos:te}));let n=new Date;y("saveStat").textContent=`\uC800\uC7A5\uB428 ${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`}catch{y("saveStat").textContent="\uC800\uC7A5 \uC2E4\uD328",bt("\uC800\uC7A5 \uACF5\uAC04\uC774 \uAC00\uB4DD \uCC3C\uC5B4\uC694 (\uC0AC\uC9C4 \uCE74\uB4DC\uAC00 \uB9CE\uC544\uC694)")}Kp(),qp()}function rM(){try{let n=JSON.parse(localStorage.getItem(Jh)||"null");n&&(dt=n.ideas||[],wt=n.groups||[],te=n.decos||[])}catch{}dt.length||(Up.forEach(n=>ps(n,null,!0)),dt.forEach((n,t)=>{n.id=t+1}))}var Hi=["#fff6c7","#ffd9e4","#d7f5e3","#dbeafe","#ffe4c4","#ede4ff","#ffffff","#ffb8b8","#c8f0ff"],Xr=["note","tape","bubble","memo","tag","ticket"],Lh=-1,qr=()=>Date.now()*1e3+Math.floor(Math.random()*1e3);function Zh(){let n=null,t=-1;for(let e=0;e<30;e++){let i={x:.08+Math.random()*.78,y:.18+Math.random()*.62},s=dt.reduce((r,a)=>Math.min(r,Math.hypot((a.x-i.x)*1.6,a.y-i.y)),9);s>t&&(t=s,n=i)}return n}var Tp=8;function Yr(n){let t=re.get(n.id),e=n.s||1,i=(t?t.offsetWidth:180)*e,s=(t?t.offsetHeight:150)*e,r=Math.abs(+n.r||0)*Math.PI/180,a=Math.abs(Math.cos(r)),o=Math.abs(Math.sin(r));return{w:i*a+s*o,h:i*o+s*a}}function ni(n,t){if(n.k)return!0;let e={width:ue.offsetWidth,height:ue.offsetHeight},i=e.width,s=e.height,r=Yr(n);if(!i||!s)return!1;let a=(t||dt).filter(p=>p!==n).map(p=>{let S=Yr(p);return{x:p.x*i,y:p.y*s,w:S.w,h:S.h}}),o=(p,S)=>a.some(C=>Math.abs(C.x-p)<(C.w+r.w)/2+Tp&&Math.abs(C.y-S)<(C.h+r.h)/2+Tp),l=n.x>=0&&n.x<=1&&n.y>=0&&n.y<=1.12,c=(l?0:-i)+r.w/2+4,d=(l?i:2*i)-r.w/2-4,h=(l?0:-s)+r.h/2+4,u=(l?s:2*s)-r.h/2-4,f=n.g>=0&&wt[n.g]&&wt[n.g].rect;f&&(c=Math.max(c,f.x*i+r.w/2+4),d=Math.min(d,(f.x+f.w)*i-r.w/2-4),h=Math.max(h,f.y*s+42+r.h/2),u=Math.min(u,(f.y+f.h)*s-r.h/2-4)),d<c&&(c=d=(c+d)/2),u<h&&(h=u=(h+u)/2);let _=Yt(n.x*i,c,d),M=Yt(n.y*s,h,u),m=(p,S)=>{n.x=p/i,n.y=S/s;let C=re.get(n.id);C&&(C.style.left=n.x*100+"%",C.style.top=n.y*100+"%")};if(!o(_,M))return m(_,M),!0;for(let p=14;p<Math.max(i,s)*(l?1:2);p+=14){let S=Math.max(10,Math.round(p/7));for(let C=0;C<S;C++){let w=C/S*Math.PI*2,A=_+Math.cos(w)*p*1.25,T=M+Math.sin(w)*p;if(!(A<c||A>d||T<h||T>u)&&!o(A,T))return m(A,T),!0}}return m(_,M),!1}function Kh(){let n=dt.filter(e=>e.g>=0),t=!0;return dt.filter(e=>e.g<0).forEach(e=>{ni(e,n)||(t=!1),n.push(e)}),t||Vi(),t}function Vi(){if(wt.length)return;let n=dt.filter(r=>r.x>=0&&r.x<=1&&r.y>=0&&r.y<=1.15).sort((r,a)=>r.y-a.y);if(!n.length)return;let t={width:ue.offsetWidth,height:ue.offsetHeight},e=t.width-12,i=t.height-12,s=16;for(let r=1;;r*=.93){let a=[],o=[],l=0;n.forEach(u=>{let f=Yr(u),_=f.w*r+s,M=f.h*r+s;o.length&&l+_>e&&(a.push(o),o=[],l=0),o.push({it:u,w:_,h:M}),l+=_}),a.push(o);let c=a.reduce((u,f)=>u+Math.max(...f.map(_=>_.h)),0);if(c>i&&r>.3)continue;let d=Math.max(0,(i-c)/a.length),h=6+d/2;a.forEach(u=>{u.sort((p,S)=>p.it.x-S.it.x);let f=Math.max(...u.map(p=>p.h)),_=u.reduce((p,S)=>p+S.w,0),M=Math.min(Math.max(0,(e-_)/u.length),60),m=6+(e-_-M*u.length)/2+M/2;u.forEach(p=>{p.it.x=(m+p.w/2)/t.width,p.it.y=(h+f/2)/t.height,p.it.s=(p.it.s||1)*r,Cn(p.it),m+=p.w+M}),h+=f+d});return}}function ps(n,t,e,i){if(n=(n||"").trim(),!n&&!t)return;let s=Zh(),r={id:qr(),text:n,img:t||null,likes:0,d:Lh>=0?Lh:Math.floor(Math.random()*Xr.length),x:s.x,y:s.y,g:-1,r:(Math.random()*6-3).toFixed(1)};i!=null?r.g=i:wt.length&&(r.g=wt.findIndex(a=>a.name==="\uC0C8\uB85C\uC6B4 \uC544\uC774\uB514\uC5B4"||a.name==="\uAE30\uD0C0"),r.g<0&&!dt.some(a=>a.g<0)&&(r.g=0)),dt.push(r),e||(le(r.id),r.g>=0?(ki(r.g),le()):ni(r)||Vi(),ee(),bt("\u{1F4CC} \uBD99\uC600\uC5B4\uC694!"))}var ne=null;try{ne=new el(y("puff"))}catch(n){console.warn("3D \uBBF8\uC9C0\uC6D0",n),document.body.classList.add("no3d")}addEventListener("resize",()=>{ne&&ne.resize(),wt.length&&le()});var ke=null;function jh(){if(!ke)try{ke=new(window.AudioContext||window.webkitAudioContext)}catch{ke=null}}addEventListener("pointerdown",jh,{once:!0});var Ks=!1,Ap=[],Op=null;addEventListener("pointermove",n=>{Op={x:n.clientX,y:n.clientY,t:performance.now()}});addEventListener("pointerdown",n=>{Op={x:n.clientX,y:n.clientY,t:performance.now()}});function Fp(n){if(!ne){bt("\uC774 \uAE30\uAE30\uB294 3D \uD45C\uC2DC\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544\uC694");return}Ks=n,y("puffBtn").classList.toggle("on",n),y("puffBtn").querySelector(".lb").textContent=n?"\uB0A9\uC791\uD558\uAC8C":"\uBD80\uD480\uB9AC\uAE30",[...ne.items.values()].sort((e,i)=>{let s=dt.find(a=>a.id===e.id),r=dt.find(a=>a.id===i.id);return(s?s.x+s.y*.3:0)-(r?r.x+r.y*.3:0)}).forEach((e,i)=>{if(!n){setTimeout(()=>{Ks||ne.flatten(e.id)},i*35);return}let s=e.id;e.born=performance.now()+1e9,setTimeout(()=>{Ks&&ne.pop(s)},80+i*70)}),n&&su(220,520,.9),bt(n?"\u{1F37F} \uADF8\uB9BC\uC774 \uB3C4\uD1B0\uD558\uAC8C \uBD80\uD480\uC5B4\uC694":"\uB0A9\uC791\uD558\uAC8C \uB418\uB3CC\uB838\uC5B4\uC694")}var Cp=performance.now();function Bp(n){if(requestAnimationFrame(Bp),!ne)return;let t=Math.min((n-Cp)/1e3,.05);Cp=n;let e=new Map;re.forEach((i,s)=>{let r=i.firstElementChild;if(!r)return;let a=r.getBoundingClientRect(),o=dt.find(c=>c.id===s);if(!o)return;e.set(s,{cx:a.left+a.width/2,cy:a.top+a.height/2,size:r.offsetWidth*jt*(o.s||1)*(o.img?1.02:1.3),rot:+o.r||0,grab:i.classList.contains("grab")});let l=ne.items.get(s);i.classList.toggle("puffed",!!l&&(l.state==="puffing"||l.state==="done")),Ks&&l&&l.state==="flat"&&n-l.born>350&&ne.pop(s)}),ne.render(t,n,e,pe.getBoundingClientRect())}var re=new Map;function Cn(n){if(n.k)return yi(n);let t=re.get(n.id);t||(t=document.createElement("div"),t.className="card",t.dataset.id=n.id,ue.appendChild(t),re.set(n.id,t));let e=n.img?"":n.ic||ch(n.text||"",n.id);if(ne&&!ne.items.has(n.id)){let s=ne.add(n.id,e,n.img,!0);s.born=performance.now()}if(t.className="card ds-"+Xr[(n.d??n.id)%Xr.length]+(t.classList.contains("grab")?" grab":"")+(t.classList.contains("scan")?" scan":"")+(t.classList.contains("new")?" new":""),t.classList.toggle("photo",!!n.img),t.innerHTML=`<div class="pf">${ne?"":n.img?`<img src="${n.img}" alt="">`:wp(e)}</div>`+(n.text?`<div class="tx">${wp(n.text)}</div>`:"")+`<div class="meta"><span>#${dt.indexOf(n)+1}</span><span class="lk">${n.likes?"\u2665 "+n.likes:""}</span></div>`,n.re&&Object.keys(n.re).length){let s=document.createElement("div");s.className="re",Object.entries(n.re).forEach(([r,a])=>{let o=document.createElement("span");o.textContent=`${r} ${a}`,s.appendChild(o)}),t.appendChild(s)}t.classList.toggle("menu",ie===n.id),t.style.left=n.x*100+"%",t.style.top=n.y*100+"%",t.style.setProperty("--r",(n.r||0)+"deg"),t.style.setProperty("--s",n.s||1);let i=n.c!=null?Hi[n.c%Hi.length]:n.g>=0&&wt[n.g]?Ep[(wt[n.g].c??n.g)%Ep.length]:null;return i?t.style.setProperty("--paper",i):t.style.removeProperty("--paper"),t}function le(n){for(let[t,e]of re)Ne(t)||(e.remove(),re.delete(t),ne&&ne.remove(t));te.forEach(yi),dt.forEach(t=>{let e=Cn(t);t.id===n&&(e.classList.remove("new"),e.offsetWidth,e.classList.add("new"))}),ue.querySelectorAll(".zone").forEach(t=>t.remove()),wt.forEach((t,e)=>{if(!t.rect)return;let i=document.createElement("div");i.className="zone"+(t.fresh?" boom":""),i.style.setProperty("--c",ds[e%ds.length]),i.style.animationDelay=e*110+"ms",i.style.left=t.rect.x*100+"%",i.style.top=t.rect.y*100+"%",i.style.width=t.rect.w*100+"%",i.style.height=t.rect.h*100+"%",i.dataset.gi=e,i.style.setProperty("--c",ds[(t.c??e)%ds.length]);let s=document.createElement("div");s.className="zh",s.dataset.hz="move";let r=document.createElement("b");r.className="zn",r.textContent=t.name;let a=document.createElement("span");a.textContent=dt.filter(l=>l.g===e).length,s.append(r,a);let o=document.createElement("button");o.className="zb",o.dataset.hk="",o.textContent="\u2699 \uD3B8\uC9D1",o.title="\uC601\uC5ED \uC774\uB984\xB7\uC0C9\xB7\uC0AD\uC81C",s.appendChild(o),[["zr","resize","\uB04C\uC5B4\uC11C \uC601\uC5ED \uD06C\uAE30 \uC870\uC808"],["ze","resizeX","\uB04C\uC5B4\uC11C \uAC00\uB85C\uB85C \uB298\uB9AC\uAE30"],["zs","resizeY","\uB04C\uC5B4\uC11C \uC138\uB85C\uB85C \uB298\uB9AC\uAE30"]].forEach(([l,c,d])=>{let h=document.createElement("div");h.className=l,h.dataset.hz=c,h.title=d,i.appendChild(h)}),r.title="\uB20C\uB7EC\uC11C \uC774\uB984 \uC218\uC815",i.appendChild(s),ue.prepend(i)}),y("cnt").textContent=`\uC544\uC774\uB514\uC5B4 ${dt.length}\uAC1C`+(wt.length?` \xB7 \uC8FC\uC81C ${wt.length}\uAC1C`:"")}function Qh(n,t){let e=dt.map((i,s)=>`${s+1}. ${i.text||"(\uC0AC\uC9C4 \uD3EC\uC2A4\uD2B8\uC787)"}${i.likes?` (\uACF5\uAC10 ${i.likes})`:""}`).join(`
`);return`\uB2E4\uC74C\uC740 Copilot \uCEE4\uB125\uD2B8 \uB370\uC774 \uC544\uC774\uB514\uC5B4 \uC6D4\uC5D0 \uBAA8\uC778 'M365 Copilot \uD65C\uC6A9 \uC544\uC774\uB514\uC5B4'\uC785\uB2C8\uB2E4.
`+(t&&t.length?`\uC544\uB798 \uCE74\uD14C\uACE0\uB9AC \uC911 \uAC00\uC7A5 \uC54C\uB9DE\uC740 \uACF3\uC5D0 \uAC01 \uC544\uC774\uB514\uC5B4\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694: ${t.join(", ")}
`:`\uBE44\uC2B7\uD55C \uAC83\uB07C\uB9AC 4~7\uAC1C \uADF8\uB8F9\uC73C\uB85C \uBB36\uACE0, \uADF8\uB8F9 \uC774\uB984\uC744 10\uC790 \uC774\uB0B4\uB85C \uC9C0\uC5B4 \uC8FC\uC138\uC694.
`)+(n?`\uC815\uB9AC \uAE30\uC900(\uC694\uCCAD \uC0AC\uD56D): ${n}
`:"")+`\uBC18\uB4DC\uC2DC \uC544\uB798 \uD615\uC2DD\uC73C\uB85C\uB9CC \uB2F5\uD574 \uC8FC\uC138\uC694. \uC124\uBA85\uC774\uB098 \uB2E4\uB978 \uBB38\uC7A5\uC740 \uC4F0\uC9C0 \uB9C8\uC138\uC694.
\uADF8\uB8F9\uC774\uB984: \uBC88\uD638, \uBC88\uD638, \uBC88\uD638

[\uC544\uC774\uB514\uC5B4 \uBAA9\uB85D]
${e}`}function Cl(n){let t=[];return n.split(/\r?\n/).forEach(e=>{let i=e.replace(/\*\*/g,"").match(/^\s*(?:[-*•]|\d+[.)])?\s*(.+?)\s*[:：]\s*((?:#?\d+\s*번?\s*[,，、\s]*)+)\s*$/);if(!i)return;let s=(i[2].match(/\d+/g)||[]).map(Number).filter(r=>r>=1&&r<=dt.length);s.length&&t.push({name:i[1].replace(/^[#\s]+/,"").slice(0,16),nums:s})}),t.length?t:null}function kp(n){let t=dt.slice();dt.forEach(a=>{a.g=-1});let e=n.map((a,o)=>(a.nums.forEach(l=>{t[l-1].g=o}),{name:a.name}));dt.some(a=>a.g<0)&&(e.push({name:"\uAE30\uD0C0"}),dt.forEach(a=>{a.g<0&&(a.g=e.length-1)}));let i=e.map((a,o)=>dt.some(l=>l.g===o)),s=[],r=0;i.forEach((a,o)=>{s[o]=a?r++:-1}),dt.forEach(a=>{a.g=s[a.g]}),wt=e.filter((a,o)=>i[o]),zp()}function zp(){let n=ue.offsetWidth<700,t=wt.length,e=n?Math.ceil(t/2):t<=4?1:2,i=Math.ceil(t/e),s=1/i,r=.98/e;wt.forEach((a,o)=>{a.rect={x:o%i*s+.005,y:.01+Math.floor(o/i)*r,w:s-.01,h:r-.015}})}function Gp(n){let t={width:ue.offsetWidth,height:ue.offsetHeight},e=wt[n].rect,i=dt.filter(f=>f.g===n),s=i.length;if(!s)return[];let r=170,a=150;re.forEach(f=>{r=Math.max(r,f.offsetWidth),a=Math.max(a,f.offsetHeight)});let o=e.w*t.width-14,l=e.h*t.height-50,c={s:0,c:1};for(let f=1;f<=s;f++){let _=Math.ceil(s/f),M=Math.min(o/(f*r*1.05),l/(_*a*1.06),1);M>c.s&&(c={s:M,c:f})}let d=c.c,h=Math.ceil(s/d),u=Math.max(c.s,.42);return i.map((f,_)=>({it:f,s:u,x:(e.x*t.width+7+(_%d+.5)*o/d)/t.width,y:(e.y*t.height+44+(Math.floor(_/d)+.5)*l/h)/t.height}))}function Hp(n){n.it.x=n.x,n.it.y=n.y,n.it.s=n.s,n.it.r=0,Cn(n.it)}function ki(n){Gp(n).forEach(Hp)}function aM(n){let t=Cl(n);return t?(kp(t),le(),wt.forEach((e,i)=>ki(i)),ee(),!0):(bt(`\uC815\uB9AC \uACB0\uACFC\uB97C \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694
"\uADF8\uB8F9\uC774\uB984: 1, 2, 3" \uD615\uC2DD\uC778\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694`),!1)}var $r=[["\uBA54\uC77C\xB7\uCEE4\uBBA4\uB2C8\uCF00\uC774\uC158",/메일|이메일|아웃룩|답장|거절|사과|문의|고객|채팅|메시지/i],["\uD68C\uC758",/회의|미팅|팀즈|회의록|액션아이템/i],["\uB370\uC774\uD130 \uBD84\uC11D",/엑셀|데이터|분석|차트|매출|통계|수식|피벗|이상치/i],["\uBC1C\uD45C \uC790\uB8CC",/ppt|발표|슬라이드|프레젠|디자인/i],["\uBB38\uC11C\xB7\uBCF4\uACE0\uC11C",/보고서|문서|워드|초안|기획서|검수|오탈자|요약/i],["\uAD50\uC721\xB7\uD559\uC2B5",/교육|퀴즈|학습|강의|신입|faq|온보딩/i],["\uC77C\uC815\xB7\uC790\uB3D9\uD654",/일정|출장|자동|반복|회고|스케줄|봇|에이전트/i]];function Nh(){let n=new Map;return dt.forEach((t,e)=>{let i=$r.find(([,r])=>r.test(t.text||"")),s=i?i[0]:"\uC0C8\uB85C\uC6B4 \uC544\uC774\uB514\uC5B4";n.has(s)||n.set(s,[]),n.get(s).push(e+1)}),[...n].map(([t,e])=>`${t}: ${e.join(", ")}`).join(`
`)}var tu=[["Outlook \uBA54\uC77C",/메일|이메일|아웃룩|답장|거절|사과|번역/i],["Teams \uD68C\uC758\xB7\uCC44\uD305",/회의|미팅|팀즈|회의록|채팅|액션아이템/i],["Excel \uB370\uC774\uD130",/엑셀|데이터|분석|차트|매출|수식|피벗|이상치/i],["PowerPoint \uBC1C\uD45C",/ppt|발표|슬라이드|프레젠|디자인/i],["Word \uBB38\uC11C",/보고서|문서|워드|초안|기획서|검수|오탈자/i]],Vp=[["\uB9CC\uB4E4\uAE30\xB7\uCD08\uC548",/작성|초안|만들|생성|쓰기|짜기|슬라이드|디자인/i],["\uC694\uC57D\xB7\uC815\uB9AC",/요약|정리|압축|회고|뽑|놓친/i],["\uBD84\uC11D\xB7\uCC3E\uAE30",/분석|찾|이상치|차트|질문|검수/i],["\uC18C\uD1B5\xB7\uB2F5\uBCC0",/메일|답변|거절|문의|채팅|번역/i],["\uBC30\uC6B0\uAE30",/교육|퀴즈|faq|학습|신입/i]],oM=new Map([...$r,...tu,...Vp]);function Dh(n){n=n||"";let t=/앱|app|도구|프로그램|제품/i.test(n)?tu:/단계|목적|유형|행동|하는 일/.test(n)?Vp:$r,e=new Map,i=0;dt.forEach(o=>{let l=t.find(([,c])=>c.test(o.text||""));l?e.set(l[0],(e.get(l[0])||0)+1):i++});let s=t.map(([o])=>o).filter(o=>e.has(o)),r=n.match(/(\d+)\s*(개|가지|종|그룹)/),a=r?Math.max(2,Math.min(8,+r[1])):0;return a&&s.length+(i?1:0)>a&&(s=s.sort((o,l)=>e.get(l)-e.get(o)).slice(0,a-1),i=1),(n.match(/["'“”‘’]([^"'“”‘’]{2,12})["'“”‘’]/g)||[]).forEach(o=>{let l=o.slice(1,-1);s.includes(l)||s.push(l)}),i&&s.push(t===$r?"\uC0C8\uB85C\uC6B4 \uC544\uC774\uB514\uC5B4":"\uAE30\uD0C0"),s}function Uh(n){let t=s=>{let r=new Set;s=s.replace(/\s/g,"");for(let a=0;a<s.length-1;a++)r.add(s.slice(a,a+2));return r},e=n.map(()=>[]),i=n.findIndex(s=>s==="\uAE30\uD0C0"||s==="\uC0C8\uB85C\uC6B4 \uC544\uC774\uB514\uC5B4");return dt.forEach((s,r)=>{let a=s.text||"",o=-1,l=0;n.forEach((c,d)=>{let h=0,u=oM.get(c);if(u&&u.test(a)&&(h=3),c.split(/[·\s/,&]+/).map(f=>f.replace(/(과|와|및|의|별|용)$/,"")).filter(f=>f.length>=2).forEach(f=>{a.toLowerCase().includes(f.toLowerCase())&&(h+=5)}),!u){let f=t(c),_=t(a);f.forEach(M=>{_.has(M)&&(h+=3.5)})}h>l&&(l=h,o=d)}),o<0&&(i<0&&(n.push("\uAE30\uD0C0"),e.push([]),i=n.length-1),o=i),e[o].push(r+1)}),n.map((s,r)=>e[r].length?`${s}: ${e[r].join(", ")}`:"").filter(Boolean).join(`
`)}var an=[];function Wr(){let n=y("planList");n.innerHTML="",an.forEach((e,i)=>{let s=document.createElement("div");s.className="chip";let r=document.createElement("input");r.value=e,r.maxLength=16,r.addEventListener("input",()=>{an[i]=r.value});let a=document.createElement("button");a.textContent="\u2715",a.title="\uC0AD\uC81C",a.addEventListener("click",()=>{an.splice(i,1),Wr()}),s.append(r,a),n.appendChild(s)});let t=document.createElement("button");t.className="chip add",t.textContent="\uFF0B \uCE74\uD14C\uACE0\uB9AC \uCD94\uAC00",t.addEventListener("click",()=>{an.push("\uC0C8 \uCE74\uD14C\uACE0\uB9AC"),Wr();let e=n.querySelectorAll("input");e[e.length-1].select()}),n.appendChild(t),y("planSay").textContent=an.length?`\uC774\uB807\uAC8C ${an.length}\uAC1C \uC8FC\uC81C\uB85C \uC815\uB9AC\uD558\uACA0\uC2B5\uB2C8\uB2E4. \uC774\uB984\uC744 \uACE0\uCE58\uAC70\uB098 \uB354\uD558\uACE0 \uBE7C\uB3C4 \uB3FC\uC694.`:"\uCE74\uD14C\uACE0\uB9AC\uB97C \uD558\uB098 \uC774\uC0C1 \uB123\uC5B4 \uC8FC\uC138\uC694."}async function eu(){let n=y("hint").value.trim();if(!cn){an=Dh(n),Wr();return}an=[],Wr(),y("planSay").textContent="\u{1F916} Claude\uAC00 \uC544\uC774\uB514\uC5B4\uB97C \uC77D\uACE0 \uD6C4\uBCF4 \uC8FC\uC81C\uB97C \uC0DD\uAC01\uD558\uB294 \uC911\u2026",y("planGo").disabled=!0;try{if(an=((await er(`\uC544\uB798\uB294 'M365 Copilot \uD65C\uC6A9 \uC544\uC774\uB514\uC5B4' \uD3EC\uC2A4\uD2B8\uC787 \uBAA9\uB85D\uC785\uB2C8\uB2E4. \uC774\uAC83\uB4E4\uC744 \uBB36\uC744 \uCE74\uD14C\uACE0\uB9AC \uC774\uB984 \uD6C4\uBCF4\uB97C \uC81C\uC548\uD558\uC138\uC694.
`+(n?`\uC0AC\uC6A9\uC790 \uD78C\uD2B8(\uC815\uB9AC \uAE30\uC900): ${n}
`:"")+`\uADDC\uCE59: \uCE74\uD14C\uACE0\uB9AC\uB294 3~7\uAC1C(\uD78C\uD2B8\uC5D0 \uAC1C\uC218\uAC00 \uC788\uC73C\uBA74 \uADF8 \uAC1C\uC218), \uC774\uB984\uC740 \uD55C\uAD6D\uC5B4 12\uC790 \uC774\uB0B4, \uC11C\uB85C \uACB9\uCE58\uC9C0 \uC54A\uAC8C.
JSON \uD55C \uAC1C\uB9CC \uB2F5\uD558\uC138\uC694: {"categories":["\uC774\uB984", ...]}

[\uBAA9\uB85D]
${nu()}`)).categories||[]).filter(e=>typeof e=="string").map(e=>e.replace(/[:：\n]/g," ").trim().slice(0,16)).filter(Boolean).slice(0,8),!an.length)throw new Error("empty")}catch(t){console.warn(t),an=Dh(n),bt(ms(t)+`
\uD0A4\uC6CC\uB4DC \uADDC\uCE59\uC73C\uB85C \uB300\uC2E0 \uC81C\uC548\uD588\uC5B4\uC694`)}y("planGo").disabled=!1,Wr(),Il()}var nu=()=>dt.map((n,t)=>`${t+1}. ${(n.text||"(\uC0AC\uC9C4)").replace(/\s+/g," ")}`).join(`
`);async function lM(n){if(!cn)return Uh(n);try{let e=((await er(`\uC544\uB798 \uD3EC\uC2A4\uD2B8\uC787\uC744 \uC8FC\uC5B4\uC9C4 \uCE74\uD14C\uACE0\uB9AC \uC911 \uAC00\uC7A5 \uC54C\uB9DE\uC740 \uACF3\uC5D0 \uD558\uB098\uC529 \uB123\uC73C\uC138\uC694. \uB73B\uC744 \uBCF4\uACE0 \uD310\uB2E8\uD558\uC138\uC694.
\uCE74\uD14C\uACE0\uB9AC: ${JSON.stringify(n)}
`+(y("hint").value.trim()?`\uC815\uB9AC \uAE30\uC900 \uD78C\uD2B8: ${y("hint").value.trim()}
`:"")+`\uADDC\uCE59: \uBAA8\uB4E0 \uBC88\uD638\uB97C \uC815\uD655\uD788 \uD55C \uBC88\uC529 \uB123\uAE30. \uCE74\uD14C\uACE0\uB9AC \uC774\uB984\uC740 \uC8FC\uC5B4\uC9C4 \uAC83 \uADF8\uB300\uB85C. \uC5B4\uB514\uC5D0\uB3C4 \uC548 \uB9DE\uC73C\uBA74 "\uAE30\uD0C0"\uB97C \uCD94\uAC00\uD574 \uB123\uAE30.
JSON \uD55C \uAC1C\uB9CC \uB2F5\uD558\uC138\uC694: {"groups":[{"name":"\uCE74\uD14C\uACE0\uB9AC","items":[\uBC88\uD638, ...]}]}

[\uBAA9\uB85D]
${nu()}`)).groups||[]).filter(i=>i&&typeof i.name=="string"&&Array.isArray(i.items)).map(i=>`${i.name.replace(/[:：\n]/g," ").trim()}: ${i.items.filter(s=>Number.isInteger(s)).join(", ")}`).join(`
`);if(!Cl(e))throw new Error("empty");return e}catch(t){return console.warn(t),bt(ms(t)+`
\uD0A4\uC6CC\uB4DC \uADDC\uCE59\uC73C\uB85C \uB300\uC2E0 \uBD84\uB958\uD588\uC5B4\uC694`),Uh(n)}}function iu(){if(!zi){if(!dt.length){bt("\uBA3C\uC800 \uC544\uC774\uB514\uC5B4\uB97C \uBD99\uC5EC \uC8FC\uC138\uC694");return}y("planMode").textContent=cn?"\u{1F916} Claude Opus\uAC00 \uB73B\uC744 \uBCF4\uACE0 \uC81C\uC548\xB7\uBD84\uB958\uD574\uC694":"\u2699 \uC9C0\uAE08\uC740 \uC624\uD504\uB77C\uC778\uC774\uB77C \uD0A4\uC6CC\uB4DC \uADDC\uCE59\uC73C\uB85C \uBD84\uB958\uD574\uC694 (Claude \uD654\uBA74\uC5D0\uC11C \uC5F4\uBA74 AI \uBD84\uB958)",y("mPlan").classList.add("on"),Il(),eu()}}var zi=!1,Js=n=>new Promise(t=>setTimeout(t,n));async function Rl(n,t){if(zi||!dt.length)return!1;let e=Cl(n);if(!e)return bt(`\uC815\uB9AC \uACB0\uACFC\uB97C \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694
"\uADF8\uB8F9\uC774\uB984: 1, 2, 3" \uD615\uC2DD\uC778\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694`),!1;zi=!0,ln(),jh(),document.body.classList.remove("writing");let i=y("aiShow"),s=y("aiMsg");i.classList.add("on"),s.textContent=`\u{1F916} ${t}\uC774(\uAC00) \uC544\uC774\uB514\uC5B4 ${dt.length}\uAC1C\uB97C \uC77D\uB294 \uC911\u2026`,su(220,660,1);let r=Math.min(90,1400/dt.length);for(let o of dt){let l=re.get(o.id);l&&l.classList.add("scan"),ml(),await Js(r)}await Js(450),kp(e),wt.forEach(o=>{o.fresh=!0}),le(),dt.forEach(o=>re.get(o.id).classList.add("scan")),s.textContent=`\u{1F9E9} \uC8FC\uC81C ${wt.length}\uAC1C\uB97C \uCC3E\uC558\uC5B4\uC694`,Il(),await Js(450+wt.length*110),s.textContent="\u{1F4CC} \uC8FC\uC81C\uBCC4 \uC601\uC5ED\uC5D0 \uBC30\uCE58\uD558\uB294 \uC911\u2026";let a=[];wt.forEach((o,l)=>a.push(...Gp(l)));for(let o of a)Hp(o),re.get(o.it.id).classList.remove("scan"),ml(880),await Js(Math.min(110,1800/a.length));return wt.forEach(o=>{delete o.fresh}),ee(),await Js(600),s.textContent=`\u2728 ${wt.length}\uAC1C \uC8FC\uC81C\uB85C \uC815\uB9AC\uD588\uC5B4\uC694`,await Js(1100),i.classList.remove("on"),zi=!1,bt(`\uC601\uC5ED: \uC774\uB984\uC744 \uB204\uB974\uBA74 \uC218\uC815 \xB7 \uC774\uB984\uC904\uC744 \uB04C\uBA74 \uC774\uB3D9 \xB7 \uC624\uB978\uCABD/\uC544\uB798 \uC190\uC7A1\uC774\uB85C \uD06C\uAE30
\uD3EC\uC2A4\uD2B8\uC787: \uB204\uB974\uBA74 \uC810\uC774 \uC0DD\uACA8\uC694 (\uBAA8\uC11C\uB9AC = \uD06C\uAE30, \u21BB = \uD68C\uC804)`),!0}function Pl(){if(!zi){if(!wt.length){bt("\uC544\uC9C1 \uC815\uB9AC\uB41C \uC8FC\uC81C\uAC00 \uC5C6\uC5B4\uC694");return}wt=[],dt.forEach(n=>{n.g=-1,n.s=1,n.x=-1}),dt.forEach(n=>{let t=Zh();n.x=t.x,n.y=t.y,n.r=(Math.random()*6-3).toFixed(1),ne&&ne.squish(n.id)}),le(),Kh(),ee(),su(330,990,.5),bt("\u{1F32C} \uC790\uC720 \uBC30\uCE58\uB85C \uD769\uC5B4\uB1A8\uC5B4\uC694")}}function ml(n=1500){if(!ke)return;let t=ke.createOscillator(),e=ke.createGain(),i=ke.currentTime;t.frequency.value=n,e.gain.setValueAtTime(.05,i),e.gain.exponentialRampToValueAtTime(1e-4,i+.06),t.connect(e).connect(ke.destination),t.start(i),t.stop(i+.08)}function su(n,t,e){if(!ke)return;let i=ke.createOscillator(),s=ke.createGain(),r=ke.currentTime;i.type="sawtooth",i.frequency.setValueAtTime(n,r),i.frequency.exponentialRampToValueAtTime(t,r+e),s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(.05,r+e*.5),s.gain.exponentialRampToValueAtTime(1e-4,r+e),i.connect(s).connect(ke.destination),i.start(r),i.stop(r+e+.05)}function Il(){ke&&[1320,1760].forEach((n,t)=>{let e=ke.createOscillator(),i=ke.createGain(),s=ke.currentTime+t*.09;e.frequency.value=n,i.gain.setValueAtTime(.08,s),i.gain.exponentialRampToValueAtTime(1e-4,s+.12),e.connect(i).connect(ke.destination),e.start(s),e.stop(s+.14)})}var cn=null,cM={model:"claude-opus-5-5",modelTier:"complex",effort:"low",cache:!1};async function er(n){let t=await cn(n,cM),e=(t.text||"").match(/\{[\s\S]*\}/);if(!e)throw new Error("\uD615\uC2DD \uC624\uB958");if(t.modelApplied){let i=y("aiBadge");i&&(i.title="\uBAA8\uB378: "+t.modelApplied)}return JSON.parse(e[0])}var ms=n=>n&&n.code==="rate_limited"?"Claude \uC0AC\uC6A9\uB7C9\uC774 \uC7A0\uC2DC \uB9CE\uC544\uC694":n&&n.code==="not_granted"?"Claude \uC0AC\uC6A9\uC774 \uD5C8\uC6A9\uB418\uC9C0 \uC54A\uC558\uC5B4\uC694":"Claude \uC751\uB2F5\uC744 \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694";y("draftBtn").addEventListener("click",()=>{if(!cn){mm(),bt(`\uC9C0\uAE08\uC740 Claude\uC5D0 \uC5F0\uACB0\uB418\uC9C0 \uC54A\uC544 \uC900\uBE44\uB41C \uC608\uC2DC\uC5D0\uC11C \uBF51\uC544\uC694
(Claude \uD654\uBA74\uC5D0\uC11C \uC5F4\uBA74 AI\uAC00 \uC0C8\uB85C \uC368 \uC918\uC694)`);return}y("mDraft").classList.add("on")});y("draftClose").addEventListener("click",()=>y("mDraft").classList.remove("on"));y("draftGo").addEventListener("click",async()=>{let n=y("draftTxt").value.trim(),t=+y("draftN").value||8;if(!n){bt("\uC5B4\uB5A4 \uC544\uC774\uB514\uC5B4\uAC00 \uD544\uC694\uD55C\uC9C0 \uC801\uC5B4 \uC8FC\uC138\uC694");return}let e=y("draftStat"),i=y("draftList");e.textContent="\u{1F916} Claude Opus\uAC00 \uCD08\uC548\uC744 \uC4F0\uB294 \uC911\u2026",i.innerHTML="",y("draftGo").disabled=!0,y("draftAdd").disabled=!0;try{let s=dt.map(o=>o.text).filter(Boolean).slice(0,40).join(" / "),a=((await er(`'M365 Copilot \uD65C\uC6A9 \uC544\uC774\uB514\uC5B4 \uC6D4'\uC5D0 \uBD99\uC77C \uD3EC\uC2A4\uD2B8\uC787 \uCD08\uC548 ${t}\uAC1C\uB97C \uC368 \uC8FC\uC138\uC694.
\uC694\uCCAD: ${n}
\uADDC\uCE59: \uD55C\uAD6D\uC5B4, \uD55C \uC904, 25\uC790 \uC774\uB0B4, \uAD6C\uCCB4\uC801\uC778 \uC5C5\uBB34 \uC7A5\uBA74\uC774 \uB5A0\uC624\uB974\uAC8C, \uC11C\uB85C \uACB9\uCE58\uC9C0 \uC54A\uAC8C.`+(s?` \uC774\uBBF8 \uC788\uB294 \uAC83\uACFC\uB3C4 \uACB9\uCE58\uC9C0 \uC54A\uAC8C: ${s}`:"")+`
JSON \uD55C \uAC1C\uB9CC \uB2F5\uD558\uC138\uC694: {"ideas":["...", ...]}`)).ideas||[]).filter(o=>typeof o=="string").map(o=>o.trim().slice(0,60)).filter(Boolean).slice(0,15);a.forEach(o=>{let l=document.createElement("label");l.className="srow";let c=document.createElement("input");c.type="checkbox",c.checked=!0;let d=document.createElement("input");d.type="text",d.value=o,d.maxLength=60,l.append(c,d),i.appendChild(l)}),e.textContent=a.length?`${a.length}\uAC1C\uB97C \uC37C\uC5B4\uC694. \uACE0\uCE58\uAC70\uB098 \uBE7C\uACE0 \uBD99\uC774\uC138\uC694.`:"\uCD08\uC548\uC744 \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.",y("draftAdd").disabled=!a.length}catch(s){console.warn(s),e.textContent=ms(s)+". \uC7A0\uC2DC \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694."}y("draftGo").disabled=!1});y("draftAdd").addEventListener("click",()=>{let n=[...y("draftList").querySelectorAll(".srow")].filter(t=>t.children[0].checked).map(t=>t.children[1].value);Ul(n)&&(y("mDraft").classList.remove("on"),y("draftList").innerHTML="",y("draftAdd").disabled=!0)});var on=null,Gi=0,js=new Map,Wp=null,tr=new Set,gl=[],Xp=["\u{1F44D}","\u2764\uFE0F","\u{1F389}","\u{1F914}","\u{1F440}"],Oh=n=>{let t={};return n&&typeof n=="object"&&Xp.forEach(e=>{let i=n[e]|0;i>0&&(t[e]=Math.min(i,999))}),t},ru=n=>JSON.stringify([n.text,n.likes,n.d,n.c??null,n.ic||null,n.re||null]);function qp(n){if(!on)return;let t=new Map(dt.filter(i=>!i.img).map(i=>[i.id,ru(i)]));t.forEach((i,s)=>{if(n||js.get(s)!==i){let r=dt.find(a=>a.id===s);gl.push({id:s,text:r.text,likes:r.likes,d:r.d,c:r.c??null,ic:r.ic||null,re:r.re||null})}}),n||js.forEach((i,s)=>{!t.has(s)&&!dt.find(r=>r.id===s)&&(tr.add(s),gl.push({id:s,dead:!0}))}),js=t;let e=new Map(te.map(i=>[i.id,JSON.stringify(i)]));e.forEach((i,s)=>{(n||Qs.get(s)!==i)&&i.length<3600&&_l.push({id:s,d:JSON.parse(i)})}),n||Qs.forEach((i,s)=>{e.has(s)||(tr.add(s),_l.push({id:s,dead:!0}))}),Qs=e}var Qs=new Map,_l=[];setInterval(()=>{on&&on.connected()&&_l.length&&on.emit("deco",_l.shift()).catch(()=>{})},130);function hM(n){if(n.isMe&&n.sameTab)return;let t=n.data;if(!t||typeof t.id!="number"||!isFinite(t.id))return;if(t.dead){te.some(a=>a.id===t.id)&&(te=te.filter(a=>a.id!==t.id),ie===t.id&&ln(),Xi===t.id&&du(!0),le()),tr.add(t.id),Qs.delete(t.id),xl();return}let e=t.d;if(tr.has(t.id)||!e||!["shape","text","table","sticker","comment"].includes(e.k)||!isFinite(e.x)||!isFinite(e.y)||Qn===t.id)return;let i=(a,o)=>typeof a=="string"?a.slice(0,o):"",s={id:t.id,k:e.k,x:Yt(+e.x,-1,2),y:Yt(+e.y,-1,2),r:Yt(+e.r||0,-180,180),s:Yt(+e.s||1,.4,3)};e.c!=null&&(s.c=Math.abs(e.c|0)%9),e.k==="shape"?(s.shape=Jr[e.shape]?e.shape:"rect",s.text=i(e.text,200)):e.k==="text"?s.text=i(e.text,200):e.k==="sticker"?s.text=yl(e.text)?e.text:"\u{1F44D}":e.k==="table"?(s.rows=Yt(e.rows|0,1,12),s.cols=Yt(e.cols|0,1,8),s.cells=Array.from({length:s.rows*s.cols},(a,o)=>i((e.cells||[])[o],60))):e.k==="comment"&&(s.msgs=(Array.isArray(e.msgs)?e.msgs:[]).slice(-30).map(a=>({t:i(a&&a.t,200),who:i(a&&a.who,20),at:+(a&&a.at)||0,re:Oh(a&&a.re)})).filter(a=>a.t));let r=te.findIndex(a=>a.id===t.id);if(r>=0)te[r]=s;else{if(te.length>=200)return;te.push(s)}yi(s),Qs.set(s.id,JSON.stringify(s)),xl(),Xi===s.id&&Ll(),ie===s.id&&nn()}setInterval(()=>{on&&on.connected()&&gl.length&&on.emit("idea",gl.shift()).catch(()=>{})},110);function Yp(n){if(n.isMe&&n.sameTab)return;let t=n.data;if(!t||typeof t.id!="number"||!isFinite(t.id))return;if(t.dead){dt.find(o=>o.id===t.id)&&(dt=dt.filter(o=>o.id!==t.id),ie===t.id&&ln(),le()),tr.add(t.id),js.delete(t.id),xl();return}if(tr.has(t.id)||typeof t.text!="string")return;let e=t.text.slice(0,60),i=Math.max(0,Math.min(999,t.likes|0)),s=Math.abs(t.d|0)%Xr.length,r=t.c==null?null:Math.abs(t.c|0)%Hi.length,a=dt.find(o=>o.id===t.id);if(a){let o=Oh(t.re),l=Object.assign({},a.re||{});Object.keys(o).forEach(h=>{l[h]=Math.max(l[h]||0,o[h])}),Object.keys(l).length&&(a.re=l);let c=yl(t.ic)?t.ic:null,d=a.text!==e||(a.ic||null)!==c;c?a.ic=c:delete a.ic,a.text=e,a.likes=Math.max(a.likes,i),a.d=s,r!=null&&(a.c=r),d&&ne&&ne.remove(a.id),Cn(a)}else{if(dt.length>=120)return;let o=Zh();a={id:t.id,text:e,img:null,likes:i,d:s,c:r,x:o.x,y:o.y,g:-1,r:(Math.random()*6-3).toFixed(1)},r==null&&delete a.c,yl(t.ic)&&(a.ic=t.ic);{let l=Oh(t.re);Object.keys(l).length&&(a.re=l)}wt.length&&(a.g=Math.max(0,wt.findIndex(l=>l.name==="\uAE30\uD0C0"||l.name==="\uC0C8\uB85C\uC6B4 \uC544\uC774\uB514\uC5B4"))),dt.push(a),le(a.id),a.g>=0?(ki(a.g),le()):ni(a)||Vi()}js.set(a.id,ru(a)),xl()}function xl(){try{localStorage.setItem(Jh,JSON.stringify({ideas:dt,groups:wt,decos:te}))}catch{}}function $p(n){if(n.isMe)return;let t=n.data;if(!t||!Array.isArray(t.names)||typeof t.assign!="object"||zi)return;let e=t.names.filter(s=>typeof s=="string").map(s=>s.replace(/[:：\n]/g," ").slice(0,16)).slice(0,10);if(!e.length)return;Wp={names:e,assign:t.assign};let i=y("followList");i.innerHTML="",e.forEach(s=>{let r=document.createElement("span");r.className="fchip",r.textContent=s,i.appendChild(r)}),y("mFollow").classList.add("on"),Il()}y("followYes").addEventListener("click",()=>{y("mFollow").classList.remove("on");let n=Wp;if(!n)return;let t=n.names.map(()=>[]);dt.forEach((i,s)=>{let r=n.assign[i.id];Number.isInteger(r)&&t[r]&&t[r].push(s+1)});let e=n.names.map((i,s)=>t[s].length?`${i}: ${t[s].join(", ")}`:"").filter(Boolean).join(`
`);e&&Rl(e,"\uD568\uAED8 \uBCF4\uB294 \uBD84"),on&&on.emit("planack",{ok:!0}).catch(()=>{})});y("followNo").addEventListener("click",()=>{y("mFollow").classList.remove("on"),on&&on.emit("planack",{ok:!1}).catch(()=>{}),bt("\uB0B4 \uD654\uBA74 \uBC30\uCE58\uB97C \uADF8\uB300\uB85C \uB458\uAC8C\uC694")});function uM(n){if(!n)return;on=n,js=new Map(dt.filter(e=>!e.img).map(e=>[e.id,ru(e)])),n.on("idea",Yp),n.on("plan",$p),n.on("deco",hM),Qs=new Map(te.map(e=>[e.id,JSON.stringify(e)])),n.on("planack",e=>{!e.isMe&&e.data&&bt(e.data.ok?"\u{1F465} \uD55C \uBD84\uC774 \uAC19\uC740 \uBD84\uB958\uB97C \uC801\uC6A9\uD588\uC5B4\uC694":"\u{1F465} \uD55C \uBD84\uC740 \uC790\uAE30 \uBC30\uCE58\uB97C \uC720\uC9C0\uD588\uC5B4\uC694")}),n.on("hello",e=>{e.isMe||setTimeout(()=>qp(!0),Math.random()*600)}),n.onPeers(e=>{Gi=e.peers.filter(s=>!s.isMe&&s.kind==="viewer").length;let i=y("peerBadge");i.style.display=Gi?"":"none",i.textContent=`\u{1F465} ${Gi+1}\uBA85 \uD568\uAED8`});let t=!1;n.onConnection(e=>{e&&!t&&(t=!0,n.emit("hello",{}).catch(()=>{}))})}var Wi=null,Qe=[],au="copilot-idea-wall-feedback";try{Qe=JSON.parse(localStorage.getItem(au)||"[]")}catch{Qe=[]}function Qr(){let n=y("fbList");n.innerHTML="",Qe.sort((t,e)=>e.at-t.at),Qe.forEach(t=>{let e=document.createElement("div");e.className="fbrow";let i=document.createElement("span");i.textContent=t.text;let s=document.createElement("small"),r=new Date(t.at);s.textContent=`${r.getMonth()+1}/${r.getDate()} ${String(r.getHours()).padStart(2,"0")}:${String(r.getMinutes()).padStart(2,"0")}`;let a=document.createElement("button");a.textContent="\u2715",a.title="\uC9C0\uC6B0\uAE30",a.addEventListener("click",()=>dM(t.id)),e.append(i,s,a),n.appendChild(e)}),y("fbCount").textContent=Qe.length?`${Qe.length}\uC904`:"",y("fbBtn").dataset.n=Qe.length||"",y("fbSay").textContent=Wi?'\uD55C \uC904\uC529 \uC801\uC5B4 \uB450\uC138\uC694. \uB098\uC911\uC5D0 Claude\uC5D0\uAC8C "\uD53C\uB4DC\uBC31 \uBC18\uC601\uD574\uC918"\uB77C\uACE0 \uD558\uBA74 \uC5EC\uAE30 \uC313\uC778 \uB0B4\uC6A9\uC744 \uBAA8\uB450 \uC77D\uACE0 \uBC18\uC601\uD574\uC694.':"\uC9C0\uAE08\uC740 \uC774 \uAE30\uAE30\uC5D0\uB9CC \uC800\uC7A5\uB3FC\uC694. [\uBCF5\uC0AC]\uD574\uC11C Claude \uB300\uD654\uC5D0 \uBD99\uC5EC \uC8FC\uC138\uC694. (Claude \uD654\uBA74\uC5D0\uC11C \uC5F4\uBA74 \uC790\uB3D9\uC73C\uB85C \uC804\uB2EC\uB3FC\uC694)"}async function Jp(){if(Wi)try{Qe=(await Wi.collection("feedback").get()).docs.map(t=>t.data()).filter(t=>t&&typeof t.text=="string"&&typeof t.id=="string").map(t=>({id:t.id,text:t.text.slice(0,300),at:+t.at||0})),Qr()}catch(n){console.warn(n)}}async function Zp(){let n=y("fbIn"),t=n.value.trim();if(!t)return;n.value="",n.focus();let e={id:"f"+Date.now()+Math.floor(Math.random()*1e3),text:t.slice(0,300),at:Date.now(),screen:`${innerWidth}x${innerHeight}`,memos:dt.length,zones:wt.length};if(Qe.push(e),Qr(),Wi)try{await Wi.doc("feedback/"+e.id).set(e)}catch(i){console.warn(i),bt("\uD53C\uB4DC\uBC31 \uC800\uC7A5\uC5D0 \uC2E4\uD328\uD588\uC5B4\uC694. [\uBCF5\uC0AC]\uB85C \uC804\uB2EC\uD574 \uC8FC\uC138\uC694")}else try{localStorage.setItem(au,JSON.stringify(Qe))}catch{}}async function dM(n){if(Qe=Qe.filter(t=>t.id!==n),Qr(),Wi)try{await Wi.doc("feedback/"+n).delete()}catch(t){console.warn(t)}else try{localStorage.setItem(au,JSON.stringify(Qe))}catch{}}y("fbBtn").addEventListener("click",()=>{y("mFb").classList.add("on"),Qr(),Jp(),setTimeout(()=>y("fbIn").focus(),60)});y("fbAdd").addEventListener("click",Zp);y("fbIn").addEventListener("keydown",n=>{n.key==="Enter"&&!n.isComposing&&Zp()});y("fbClose").addEventListener("click",()=>y("mFb").classList.remove("on"));y("fbCopy").addEventListener("click",async()=>{let n=`[\uC544\uC774\uB514\uC5B4 \uC6D4 \uD53C\uB4DC\uBC31]
`+Qe.slice().sort((t,e)=>t.at-e.at).map((t,e)=>`${e+1}. ${t.text}`).join(`
`);try{await navigator.clipboard.writeText(n),bt("\u{1F4CB} \uD53C\uB4DC\uBC31\uC744 \uBCF5\uC0AC\uD588\uC5B4\uC694. Claude \uB300\uD654\uC5D0 \uBD99\uC5EC \uC8FC\uC138\uC694")}catch{y("outTxt").value=n,y("mFb").classList.remove("on"),y("mOut").classList.add("on")}});Qr();var Te=[],be=-1,Fh=!1,fM=60,Bh="copilot-idea-wall-history";function pM(n,t){if(!n)return"\uBCF4\uB4DC \uC5F4\uAE30";{let a=n.decos||[],o=t.decos||[];if(a.length!==o.length)return o.length>a.length?"\uC694\uC18C \uCD94\uAC00 (\uB3C4\uD615\xB7\uAE00\xB7\uD45C\xB7\uC2A4\uD2F0\uCEE4)":"\uC694\uC18C \uC0AD\uC81C";if(JSON.stringify(a)!==JSON.stringify(o))return"\uC694\uC18C \uBCC0\uACBD (\uB3C4\uD615\xB7\uAE00\xB7\uD45C\xB7\uC2A4\uD2F0\uCEE4)"}let e=t.ideas.length-n.ideas.length,i=new Map(n.ideas.map(a=>[a.id,a]));if(e>0){let a=t.ideas.filter(o=>!i.has(o.id));return e===1&&a[0]?`\uBA54\uBAA8 \uCD94\uAC00: ${(a[0].text||"\uC0AC\uC9C4").slice(0,18)}`:`\uBA54\uBAA8 ${e}\uC7A5 \uCD94\uAC00`}if(e<0){let a=new Set(t.ideas.map(l=>l.id)),o=n.ideas.filter(l=>!a.has(l.id));return e===-1&&o[0]?`\uBA54\uBAA8 \uC0AD\uC81C: ${(o[0].text||"\uC0AC\uC9C4").slice(0,18)}`:`\uBA54\uBAA8 ${-e}\uC7A5 \uC0AD\uC81C`}let s=a=>a.map(o=>o.name).join("|");if(n.groups.length!==t.groups.length)return n.groups.length?t.groups.length?t.groups.length>n.groups.length?`\uC601\uC5ED \uCD94\uAC00: ${t.groups[t.groups.length-1].name}`:"\uC601\uC5ED \uC0AD\uC81C":"\uC601\uC5ED \uBAA8\uB450 \uD574\uC81C (\uD769\uC5B4\uB193\uAE30)":`\uBD84\uB958: \uC601\uC5ED ${t.groups.length}\uAC1C \uB9CC\uB4E4\uAE30`;if(s(n.groups)!==s(t.groups))return"\uC601\uC5ED \uC774\uB984 \uBCC0\uACBD";if(JSON.stringify(n.groups)!==JSON.stringify(t.groups))return"\uC601\uC5ED \uD06C\uAE30\xB7\uC704\uCE58\xB7\uC0C9 \uBCC0\uACBD";let r=t.ideas.filter(a=>JSON.stringify(a)!==JSON.stringify(i.get(a.id)));if(r.length>1)return`\uBA54\uBAA8 ${r.length}\uC7A5 \uBC30\uCE58 \uBCC0\uACBD`;if(r.length===1){let a=r[0],o=i.get(a.id),l=(a.text||"\uC0AC\uC9C4").slice(0,14);return(a.text!==o.text?"\uAE00 \uC218\uC815: ":a.g!==o.g?"\uC601\uC5ED \uC774\uB3D9: ":(a.s||1)!==(o.s||1)?"\uD06C\uAE30 \uBCC0\uACBD: ":(+a.r||0)!=(+o.r||0)?"\uD68C\uC804: ":a.likes!==o.likes?"\uACF5\uAC10: ":JSON.stringify(a.re||0)!==JSON.stringify(o.re||0)?"\uBC18\uC751: ":a.c!==o.c||a.d!==o.d||a.ic!==o.ic?"\uC0C9\xB7\uBAA8\uC591\xB7\uADF8\uB9BC \uBCC0\uACBD: ":"\uC774\uB3D9: ")+l}return"\uBCC0\uACBD"}function Kp(){if(Fh)return;let n=JSON.stringify({ideas:dt,groups:wt,decos:te});if(be>=0&&Te[be].s===n)return;let t=null;try{t=be>=0?JSON.parse(Te[be].s):null}catch{}Te=Te.slice(0,be+1),Te.push({t:Date.now(),label:pM(t,{ideas:dt,groups:wt,decos:te}),s:n}),Te.length>fM&&Te.shift(),be=Te.length-1,ou()}function ou(){y("undoBtn").disabled=be<=0,y("redoBtn").disabled=be>=Te.length-1;try{localStorage.setItem(Bh,JSON.stringify({hist:Te,hIdx:be}))}catch{try{localStorage.removeItem(Bh)}catch{}}y("mHist").classList.contains("on")&&Qp()}function lu(n,t){if(n<0||n>=Te.length||zi)return;let e;try{e=JSON.parse(Te[n].s)}catch{return}Fh=!0,ln(),dt=e.ideas||[],wt=e.groups||[],te=e.decos||[],be=n,ne&&[...ne.items.keys()].forEach(i=>ne.remove(i)),re.forEach(i=>i.remove()),re.clear(),le(),ee(),Fh=!1,ou(),t&&bt(t)}var cu=()=>{be>0?lu(be-1,`\uB418\uB3CC\uB9BC: ${Te[be].label}`):bt("\uB354 \uB418\uB3CC\uB9B4 \uC791\uC5C5\uC774 \uC5C6\uC5B4\uC694")},hu=()=>{be<Te.length-1&&lu(be+1,`\uB2E4\uC2DC \uC2E4\uD589: ${Te[be+1].label}`)};y("undoBtn").addEventListener("click",cu);y("redoBtn").addEventListener("click",hu);var jp=()=>{let n=document.activeElement||{};return/INPUT|TEXTAREA|SELECT/.test(n.tagName||"")||n.isContentEditable};addEventListener("keydown",n=>{(n.ctrlKey||n.metaKey)&&(n.key==="z"||n.key==="Z")&&!jp()&&(n.preventDefault(),n.shiftKey?hu():cu())});function Qp(){let n=y("histList");n.innerHTML="";for(let t=Te.length-1;t>=0;t--){let e=Te[t],i=document.createElement("div");i.className="hrow"+(t===be?" cur":"")+(t>be?" fut":"");let s=new Date(e.t),r=document.createElement("small");r.textContent=`${String(s.getHours()).padStart(2,"0")}:${String(s.getMinutes()).padStart(2,"0")}:${String(s.getSeconds()).padStart(2,"0")}`;let a=document.createElement("span");if(a.textContent=e.label,i.append(r,a),t===be){let o=document.createElement("em");o.textContent="\uD604\uC7AC",i.appendChild(o)}else{let o=document.createElement("button");o.textContent="\uC774 \uC2DC\uC810\uC73C\uB85C",o.addEventListener("click",()=>lu(t,`\uC774\uB825\uC758 ${r.textContent} \uC2DC\uC810\uC73C\uB85C \uC774\uB3D9\uD588\uC5B4\uC694`)),i.appendChild(o)}n.appendChild(i)}}y("histBtn").addEventListener("click",()=>{Qp(),y("mHist").classList.add("on")});y("histClose").addEventListener("click",()=>y("mHist").classList.remove("on"));y("histReset").addEventListener("click",()=>{y("mHist").classList.remove("on"),y("resetBtn").click()});function mM(){try{let n=JSON.parse(localStorage.getItem(Bh)||"null");n&&Array.isArray(n.hist)&&n.hist[n.hIdx]&&n.hist[n.hIdx].s===JSON.stringify({ideas:dt,groups:wt,decos:te})&&(Te=n.hist,be=n.hIdx)}catch{}Kp(),ou()}var tm="copilot-idea-wall-board",kh=[["free","\uC790\uC720 \uBE0C\uB808\uC778\uC2A4\uD1A0\uBC0D","\uC601\uC5ED \uC5C6\uC774 \uC790\uC720\uB86D\uAC8C \uBD99\uC774\uAE30",[]],["apps","\uC571\uBCC4 \uD65C\uC6A9 \uC544\uC774\uB514\uC5B4","\uC5B4\uB290 \uC571\uC5D0\uC11C \uC4F8\uC9C0\uB85C \uBAA8\uC73C\uAE30",["Outlook \xB7 \uBA54\uC77C","Teams \xB7 \uD68C\uC758","Excel \xB7 \uB370\uC774\uD130","Word \xB7 PPT \uBB38\uC11C"]],["flow","\uC5C5\uBB34 \uB2E8\uACC4\uBCC4","\uC77C\uC758 \uD750\uB984 \uC21C\uC11C\uB85C \uBAA8\uC73C\uAE30",["\uC900\uBE44 \xB7 \uC870\uC0AC","\uC791\uC131 \xB7 \uC81C\uC791","\uAC80\uD1A0 \xB7 \uACF5\uC720","\uC2E4\uD589 \xB7 \uD6C4\uC18D"]],["prio","\uC6B0\uC120\uC21C\uC704 \uC815\uD558\uAE30","\uC5B8\uC81C \uD560\uC9C0\uB85C \uB098\uB204\uAE30",["\uC9C0\uAE08 \uBC14\uB85C","\uB2E4\uC74C \uBD84\uAE30","\uB098\uC911\uC5D0","\uBCF4\uB958"]],["kpt","\uD68C\uACE0 (KPT)","\uC798\uD55C \uC810 \xB7 \uC544\uC26C\uC6B4 \uC810 \xB7 \uC2DC\uB3C4\uD560 \uAC83",["Keep \uC798\uD55C \uC810","Problem \uC544\uC26C\uC6B4 \uC810","Try \uC2DC\uB3C4\uD560 \uAC83"]]],gM=[["light","\uB77C\uC774\uD2B8","#f4f3f0","#3f63e6"],["dark","\uB2E4\uD06C","#17181b","#8aa2ff"],["cork","\uCF54\uB974\uD06C","#c49a6c","#a3470f"],["mint","\uBBFC\uD2B8","#e9f2ee","#0f7b5f"]],Le=null,hl=!1,_i={type:"free",tone:"light"};try{Le=JSON.parse(localStorage.getItem(tm)||"null")}catch{Le=null}Le||(hl=!0,Le={name:"Copilot \uC544\uC774\uB514\uC5B4 \uC6D4",type:"free",tone:"light"});function em(){document.body.dataset.tone=Le.tone,y("boardName").textContent=Le.name,document.title=Le.name}function uu(){let n=(t,e,i,s,r)=>{t.innerHTML="",e.forEach(a=>{let o=document.createElement("button");o.type="button",o.className="opt"+(a[0]===s?" on":""),r(o,a),o.addEventListener("click",()=>{_i[i]=a[0],i==="tone"&&(document.body.dataset.tone=a[0]),uu()}),t.appendChild(o)})};n(y("bTypes"),kh,"type",_i.type,(t,e)=>{let i=document.createElement("b");i.textContent=e[1];let s=document.createElement("small");s.textContent=e[2],t.append(i,s)}),n(y("bTones"),gM,"tone",_i.tone,(t,e)=>{let i=document.createElement("i");i.style.background=e[2],i.style.borderColor=e[3];let s=document.createElement("b");s.textContent=e[1],t.append(i,s)})}function nm(){let n=y("bName").value.trim().slice(0,30)||Le.name,t=hl||_i.type!==Le.type,e=kh.find(i=>i[0]===_i.type)||kh[0];Le={name:n,type:_i.type,tone:_i.tone};try{localStorage.setItem(tm,JSON.stringify(Le))}catch{}em(),t&&e[3].length&&(hl?(dt=[],wt=e[3].map(i=>({name:i})),zp(),le(),ee()):(e[3].forEach(i=>{wt.some(s=>s.name===i)||Nl(i)}),ta())),hl=!1}y("boardName").addEventListener("click",()=>{_i={type:Le.type,tone:Le.tone},y("bName").value=Le.name,uu();let n=y("start");n.classList.add("setup"),n.style.display="grid"});y("setupOk").addEventListener("click",()=>{nm(),y("start").style.display="none",y("start").classList.remove("setup"),bt("\uBCF4\uB4DC \uC124\uC815\uC744 \uBC14\uAFE8\uC5B4\uC694")});y("setupCancel").addEventListener("click",()=>{document.body.dataset.tone=Le.tone,y("start").style.display="none",y("start").classList.remove("setup")});_i={type:Le.type,tone:Le.tone};y("bName").value=Le.name;em();uu();var Rp=["#1d1c1a","#d3392b","#2fa772","#3f63e6","#ea7f31","#8a69dd","#6d6a63","#e8618f","#1f9f98"],Jr={rect:'<rect x="3" y="3" width="94" height="94"/>',round:'<rect x="3" y="3" width="94" height="94" rx="20"/>',circle:'<ellipse cx="50" cy="50" rx="47" ry="47"/>',diamond:'<polygon points="50,3 97,50 50,97 3,50"/>',triangle:'<polygon points="50,5 97,95 3,95"/>',star:'<polygon points="50,4 61,37 96,37 68,58 79,92 50,71 21,92 32,58 4,37 39,37"/>',arrow:'<polygon points="3,35 60,35 60,12 97,50 60,88 60,65 3,65"/>',line:'<line x1="3" y1="50" x2="97" y2="50"/>'},_M={rect:"\uC0AC\uAC01\uD615",round:"\uB465\uADFC \uC0AC\uAC01\uD615",circle:"\uC6D0",diamond:"\uB9C8\uB984\uBAA8",triangle:"\uC0BC\uAC01\uD615",star:"\uBCC4",arrow:"\uD654\uC0B4\uD45C",line:"\uC120"},xM="\u{1F44D} \u{1F44E} \u2705 \u274C \u2753 \u2757 \u2B50 \u2764\uFE0F \u{1F525} \u{1F4A1} \u{1F3AF} \u{1F680} \u{1F389} \u{1F440} \u{1F4AF} \u{1F64C} \u23F0 \u{1F4CC} \u{1F3C6} \u2795 \u{1F947} \u{1F948} \u{1F949} \u26A0\uFE0F".split(" "),Qn=null;function yi(n){let t=re.get(n.id);if(t||(t=document.createElement("div"),t.dataset.id=n.id,ue.appendChild(t),re.set(n.id,t)),t.className=`card deco k-${n.k}`+(n.k==="shape"?` s-${n.shape}`:"")+(ie===n.id?" menu":"")+(Qn===n.id?" editing":""),t.style.left=n.x*100+"%",t.style.top=n.y*100+"%",t.style.setProperty("--r",(n.r||0)+"deg"),t.style.setProperty("--s",n.s||1),n.c!=null?(t.style.setProperty("--paper",Hi[n.c%Hi.length]),t.style.setProperty("--tc",Rp[n.c%Rp.length])):(t.style.removeProperty("--paper"),t.style.removeProperty("--tc")),Qn===n.id)return t;t.textContent="";let e=(i,s)=>{let r=document.createElement("div");return r.className="dt"+(i?"":" empty"),r.textContent=i||s,r};if(n.k==="sticker")t.textContent=n.text;else if(n.k==="text")t.appendChild(e(n.text,"\uAE00\uC744 \uC801\uC5B4 \uC8FC\uC138\uC694"));else if(n.k==="shape")t.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${Jr[n.shape]||Jr.rect}</svg>`,n.shape!=="line"&&t.appendChild(e(n.text,""));else if(n.k==="comment"){let i=document.createElement("div");i.className="cpin",i.textContent=(n.msgs||[]).length||"+",t.appendChild(i)}else if(n.k==="table"){let i=document.createElement("table");for(let s=0;s<n.rows;s++){let r=document.createElement("tr");for(let a=0;a<n.cols;a++){let o=document.createElement("td");o.textContent=n.cells[s*n.cols+a]||"",r.appendChild(o)}i.appendChild(r)}t.appendChild(i)}return t}function vM(){let n=ue.offsetWidth,t=ue.offsetHeight;return{x:(pe.clientWidth/2-tn)/(jt*n)+(Math.random()-.5)*.06,y:(pe.clientHeight/2-en)/(jt*t)+(Math.random()-.5)*.06}}function nr(n,t){let e=vM(),i=Object.assign({id:qr(),k:n,x:e.x,y:e.y,r:0,s:1},t);return te.push(i),yi(i),n!=="comment"&&jr(i.id),ee(),i}function im(n){let t=Ne(n),e=re.get(n);if(!t||!e||t.k==="sticker"||t.k==="comment"||t.k==="shape"&&t.shape==="line")return;ln(),Qn=n,e.classList.add("editing");let i=t.k==="table"?[...e.querySelectorAll("td")]:[e.querySelector(".dt")];i.forEach(r=>{r.contentEditable="true"});let s=i[0];t.k!=="table"&&!t.text&&(s.textContent="",s.classList.remove("empty")),s.focus();try{getSelection().selectAllChildren(s)}catch{}bt("\uAE00\uC744 \uACE0\uCE5C \uB4A4 \uBC14\uAE65\uC744 \uB204\uB974\uBA74 \uC800\uC7A5\uB3FC\uC694")}function sm(){if(Qn==null)return;let n=Ne(Qn),t=re.get(Qn);Qn=null,!(!n||!t)&&(n.k==="table"?n.cells=[...t.querySelectorAll("td")].map(e=>e.innerText.replace(/\n/g," ").trim().slice(0,60)):n.text=t.querySelector(".dt").innerText.trim().slice(0,200),yi(n),ee())}document.addEventListener("pointerdown",n=>{Qn!=null&&!n.target.closest(".editing")&&sm()},!0);var Xi=null,Zs="";try{Zs=localStorage.getItem("copilot-idea-wall-me")||"",Zs||(Zs="\uCC38\uC5EC\uC790 "+(10+Math.floor(Math.random()*90)),localStorage.setItem("copilot-idea-wall-me",Zs))}catch{Zs="\uCC38\uC5EC\uC790"}function Ll(){let n=Ne(Xi),t=y("cmtList");if(n){if(t.innerHTML="",(n.msgs||[]).forEach(e=>{let i=document.createElement("div");i.className="crow";let s=document.createElement("small"),r=new Date(e.at);s.textContent=`${e.who||"\uCC38\uC5EC\uC790"} \xB7 ${r.getMonth()+1}/${r.getDate()} ${String(r.getHours()).padStart(2,"0")}:${String(r.getMinutes()).padStart(2,"0")}`;let a=document.createElement("span");a.textContent=e.t;let o=document.createElement("div");o.className="crr",Xp.slice(0,3).forEach(l=>{let c=document.createElement("button"),d=(e.re||{})[l]||0;c.textContent=d?`${l} ${d}`:l,d&&c.classList.add("on"),c.addEventListener("click",()=>{e.re=e.re||{},e.re[l]=Math.min((e.re[l]||0)+1,999),yi(n),ee(),Ll()}),o.appendChild(c)}),i.append(s,a,o),t.appendChild(i)}),!(n.msgs||[]).length){let e=document.createElement("p");e.textContent="\uC774 \uC790\uB9AC\uC5D0 \uB300\uD55C \uC758\uACAC\uC744 \uC801\uC5B4 \uC8FC\uC138\uC694.",t.appendChild(e)}t.scrollTop=t.scrollHeight}}function rm(n){ln(),Xi=n;let t=re.get(n),e=y("cmtPop");e.classList.add("on"),Ll();let i=t.getBoundingClientRect(),s=e.offsetWidth,r=e.offsetHeight;e.style.left=Yt(i.right+10,8,innerWidth-s-8)+"px",e.style.top=Yt(i.top-10,70,innerHeight-r-8)+"px",setTimeout(()=>y("cmtIn").focus(),60)}function du(n){let t=Ne(Xi);Xi=null,y("cmtPop").classList.remove("on"),!n&&t&&!(t.msgs||[]).length&&(te=te.filter(e=>e!==t),le(),ee())}function am(){let n=Ne(Xi),t=y("cmtIn"),e=t.value.trim();!n||!e||(t.value="",n.msgs=(n.msgs||[]).concat({t:e.slice(0,200),who:Zs,at:Date.now()}).slice(-30),yi(n),ee(),Ll())}y("cmtAdd").addEventListener("click",am);y("cmtIn").addEventListener("keydown",n=>{n.key==="Enter"&&!n.isComposing&&am()});y("cmtClose").addEventListener("click",()=>du());y("cmtDel").addEventListener("click",()=>{let n=Xi;du(!0),vu(n)});y("cmtBtn").addEventListener("click",()=>{let n=nr("comment",{msgs:[]});setTimeout(()=>rm(n.id),50),bt("\uB313\uAE00 \uD540\uC740 \uC6D0\uD558\uB294 \uACF3\uC73C\uB85C \uB04C\uC5B4\uB2E4 \uB193\uC744 \uC218 \uC788\uC5B4\uC694")});var yM=[["\uC544\uC774\uB370\uC774\uC158","\uC544\uC774\uB514\uC5B4 \u2192 \uC88B\uC740 \uC810 \u2192 \uAC71\uC815 \u2192 \uB2E4\uC74C \uD560 \uC77C",{title:"\uC544\uC774\uB370\uC774\uC158: \uC8FC\uC81C\uB97C \uC801\uC5B4 \uC8FC\uC138\uC694",zones:["\uB5A0\uC624\uB974\uB294 \uC544\uC774\uB514\uC5B4","\uC88B\uC740 \uC810","\uAC71\uC815\uB418\uB294 \uC810","\uB2E4\uC74C \uD560 \uC77C"]}],["SWOT \uBD84\uC11D","\uAC15\uC810 \xB7 \uC57D\uC810 \xB7 \uAE30\uD68C \xB7 \uC704\uD611",{title:"SWOT \uBD84\uC11D",zones:["\uAC15\uC810 (S)","\uC57D\uC810 (W)","\uAE30\uD68C (O)","\uC704\uD611 (T)"],cols:2}],["\uC6B0\uC120\uC21C\uC704 \uB9E4\uD2B8\uB9AD\uC2A4","\uD6A8\uACFC\uC640 \uB178\uB825\uC73C\uB85C \uB098\uB204\uAE30",{title:"\uC6B0\uC120\uC21C\uC704 \uB9E4\uD2B8\uB9AD\uC2A4",zones:["\uD6A8\uACFC \uD07C \xB7 \uC26C\uC6C0 \u2192 \uBC14\uB85C","\uD6A8\uACFC \uD07C \xB7 \uC5B4\uB824\uC6C0 \u2192 \uACC4\uD68D","\uD6A8\uACFC \uC791\uC74C \xB7 \uC26C\uC6C0 \u2192 \uD2C8\uB0A0 \uB54C","\uD6A8\uACFC \uC791\uC74C \xB7 \uC5B4\uB824\uC6C0 \u2192 \uBCF4\uB958"],cols:2}],["\uACE0\uAC1D \uC5EC\uC815 \uC9C0\uB3C4","\uB2E8\uACC4\uBCC4 \uD589\uB3D9 \xB7 \uAC10\uC815 \xB7 \uBD88\uD3B8 \xB7 \uAE30\uD68C \uD45C",{title:"\uACE0\uAC1D \uC5EC\uC815 \uC9C0\uB3C4",table:{cols:["","\uC778\uC9C0","\uACE0\uB824","\uAC00\uC785","\uC774\uC6A9","\uCD94\uCC9C"],rows:["\uACE0\uAC1D \uD589\uB3D9","\uBAA9\uD45C","\uAC10\uC815 \xB7 \uC0DD\uAC01","\uBD88\uD3B8\uD55C \uC810","\uAE30\uD68C"]}}],["KPT \uD68C\uACE0","\uC798\uD55C \uC810 \xB7 \uC544\uC26C\uC6B4 \uC810 \xB7 \uC2DC\uB3C4\uD560 \uAC83",{title:"KPT \uD68C\uACE0",zones:["Keep \uC798\uD55C \uC810","Problem \uC544\uC26C\uC6B4 \uC810","Try \uC2DC\uB3C4\uD560 \uAC83"]}],["\uCC2C\uBC18 \uC815\uB9AC","\uCC2C\uC131 \xB7 \uBC18\uB300 \xB7 \uACB0\uB860",{title:"\uCC2C\uBC18 \uC815\uB9AC: \uC548\uAC74\uC744 \uC801\uC5B4 \uC8FC\uC138\uC694",zones:["\uCC2C\uC131","\uBC18\uB300","\uACB0\uB860 \xB7 \uB2E4\uC74C \uB2E8\uACC4"]}],["\uC8FC\uAC04 \uACC4\uD68D\uD45C","\uC694\uC77C\uBCC4 \uD560 \uC77C \uD45C",{title:"\uC8FC\uAC04 \uACC4\uD68D",table:{cols:["","\uC6D4","\uD654","\uC218","\uBAA9","\uAE08"],rows:["\uC624\uC804","\uC624\uD6C4","\uBA54\uBAA8"]}}]];function MM(n){let t=n[2],e=.96,i=.9,s=-9,r=-9;dt.concat(te).forEach(l=>{s=Math.max(s,l.x+.08),r=Math.max(r,l.y+.12)}),wt.forEach(l=>{l.rect&&(s=Math.max(s,l.rect.x+l.rect.w),r=Math.max(r,l.rect.y+l.rect.h))});let a=s<-1?.02:Math.max(s+.05,.02),o=.02;if(a+e>2&&(a=.02,o=r+.06,o+i>2)){bt(`\uBCF4\uB4DC\uC5D0 \uBE48\uC790\uB9AC\uAC00 \uC5C6\uC5B4\uC694.
\uB0B4\uC6A9\uC744 \uC870\uAE08 \uC815\uB9AC\uD55C \uB4A4 \uB2E4\uC2DC \uB123\uC5B4 \uC8FC\uC138\uC694`);return}if(t.title&&te.push({id:qr(),k:"text",text:t.title,c:0,x:a+.2,y:o+.045,r:0,s:1}),t.zones){let l=t.zones.length,c=t.cols||l,d=Math.ceil(l/c),h=e/c,u=(i-.1)/d;t.zones.forEach((f,_)=>wt.push({name:f,rect:{x:a+_%c*h+.004,y:o+.1+Math.floor(_/c)*u,w:h-.008,h:u-.012}}))}if(t.table){let l=t.table.cols.length,c=t.table.rows.length+1,d=t.table.cols.slice();t.table.rows.forEach(h=>{d.push(h);for(let u=1;u<l;u++)d.push("")}),te.push({id:qr()+1,k:"table",rows:c,cols:l,cells:d,c:4,x:a+.46,y:o+.46,r:0,s:1.35})}le(),ee(),ta(),bt(`'${n[0]}' \uD15C\uD50C\uB9BF\uC744 \uB123\uC5C8\uC5B4\uC694`)}yM.forEach(n=>{let t=document.createElement("button");t.className="btn ghost tpl",t.dataset.hk="";let e=document.createElement("b");e.textContent=n[0];let i=document.createElement("small");i.textContent=n[1],t.append(e,i),t.addEventListener("click",()=>{gs(),MM(n)}),y("tplPop").appendChild(t)});var al=null;function om(n){let t=JSON.parse(JSON.stringify(n));return t.id=qr(),t.x=Yt(n.x+26/ue.offsetWidth,-.97,1.97),t.y=Yt(n.y+26/ue.offsetHeight,-.95,1.95),t.k?(te.push(t),yi(t)):(t.likes=0,t.g>=0&&!wt[t.g]&&(t.g=-1),dt.push(t),le(t.id),t.g>=0?(ki(t.g),le()):ni(t)||Vi()),jr(t.id),ee(),t}function lm(n){let t=om(n);return bt("\uBCF5\uC81C\uD588\uC5B4\uC694"),t}addEventListener("keydown",n=>{if(n.key==="Escape"){Qn!=null&&sm(),gs();return}if(!(n.ctrlKey||n.metaKey)||jp())return;let t=n.key.toLowerCase(),e=Ne(ie);t==="d"?(n.preventDefault(),e?lm(e):bt("\uBA3C\uC800 \uBCF5\uC81C\uD560 \uBA54\uBAA8\uB098 \uC694\uC18C\uB97C \uB20C\uB7EC \uACE0\uB974\uC138\uC694")):t==="c"&&e?(al=JSON.parse(JSON.stringify(e)),bt("\uBCF5\uC0AC\uD588\uC5B4\uC694 \xB7 Ctrl+V \uB85C \uBD99\uC5EC\uB123\uAE30")):t==="v"&&al&&(n.preventDefault(),al=JSON.parse(JSON.stringify(om(al))))});var gs=()=>document.querySelectorAll(".pop.on").forEach(n=>n.classList.remove("on"));document.querySelectorAll("[data-pop]").forEach(n=>n.addEventListener("click",()=>{let t=y(n.dataset.pop),e=t.classList.contains("on");gs(),e||t.classList.add("on")}));document.addEventListener("pointerdown",n=>{n.target.closest(".pop, [data-pop]")||gs()},!0);Object.keys(Jr).forEach(n=>{let t=document.createElement("button");t.dataset.hk="",t.title=_M[n],t.innerHTML=`<svg viewBox="0 0 100 100" width="30" height="30" aria-hidden="true">${Jr[n]}</svg>`,t.addEventListener("click",()=>{gs(),nr("shape",{shape:n,text:"",c:3})}),y("shapePop").appendChild(t)});xM.forEach(n=>{let t=document.createElement("button");t.dataset.hk="",t.textContent=n,t.addEventListener("click",()=>{gs(),nr("sticker",{text:n})}),y("stickerPop").appendChild(t)});y("textBtn").addEventListener("click",()=>{let n=nr("text",{text:"",c:0});setTimeout(()=>im(n.id),60)});y("tableBtn").addEventListener("click",()=>nr("table",{rows:3,cols:3,c:3,cells:["\uD56D\uBAA9","\uB0B4\uC6A9","\uBE44\uACE0","","","","","",""]}));y("morePop").addEventListener("click",n=>{n.target.closest("button")&&gs()});var SM={plus:"M12 5v14M5 12h14",camera:"M4 8h3l1.5-2h7L17 8h3v11H4zM12 10.2a3.2 3.2 0 1 0 0 6.4a3.2 3.2 0 1 0 0-6.4",spark:"M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9zM19 15v5M16.5 17.5h5",group:"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",dice:"M5 5h14v14H5zM9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01",frame:"M4 6h16v13H4zM4 10h16",image:"M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9h.01",scatter:"M12 4v4M12 16v4M4 12h4M16 12h4M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M17.7 6.3l-2.5 2.5M8.8 15.2l-2.5 2.5",puff:"M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5",note:"M5 5h14v9l-5 5H5zM14 19v-5h5",shape:"M4 13h8v8H4zM16.5 3a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9",text:"M6 6h12M12 6v13M9.5 19h5",table:"M4 5h16v14H4zM4 10h16M4 14.5h16M10 5v14",sticker:"M12 3a9 9 0 1 0 9 9c-4.5 0-9-4-9-9zM9 11h.01M8.5 14.5a4 4 0 0 0 5 1.5",more:"M6 12h.01M12 12h.01M18 12h.01",tpl:"M4 4h16v6H4zM4 13h7v7H4zM13 13h7v7h-7z",undo:"M8 7L4 11l4 4M4 11h10a5 5 0 0 1 0 10h-3",redo:"M16 7l4 4-4 4M20 11H10a5 5 0 0 0 0 10h3",history:"M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16M12 8v4l3 2",chat:"M5 5h14v10h-9l-5 4z",download:"M12 4v10M8 10l4 4 4-4M5 19h14"};document.querySelectorAll("[data-ic]").forEach(n=>{n.insertAdjacentHTML("afterbegin",`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${SM[n.dataset.ic]||""}"/></svg>`)});y("infoBtn").addEventListener("click",()=>y("mGuide").classList.add("on"));y("guideClose").addEventListener("click",()=>y("mGuide").classList.remove("on"));function bM(){!window.claude||typeof window.claude.use!="function"||(window.claude.use("sample").then(n=>{cn=n,n&&document.body.classList.add("ai")}).catch(()=>{}),window.claude.use("room").then(uM).catch(()=>{}),window.claude.use("db").then(n=>{n&&(Wi=n,Jp())}).catch(()=>{}))}var pe=y("view"),Zn=y("mini"),jt=1,tn=0,en=0,zr=!1,wM=(n,t)=>{let e=pe.getBoundingClientRect();return n>e.left&&n<e.right&&t>e.top&&t<e.bottom};function kn(){let n=pe.clientWidth,t=pe.clientHeight;jt=Yt(jt,.34,2.5),tn=Yt(tn,n-2*n*jt,n*jt),en=Yt(en,t-2*t*jt,t*jt),ue.style.transform=`translate(${tn}px,${en}px) scale(${jt})`,y("zoomTxt").textContent=Math.round(jt*100)+"%",Zn.classList.toggle("on",!zr&&(Math.abs(jt-1)>.01||Math.abs(tn)>2||Math.abs(en)>2)),ie!=null&&nn(),hm()}function _s(n,t,e){let i=Yt(jt*n,.34,2.5),s=i/jt;tn=t-(t-tn)*s,en=e-(e-en)*s,jt=i,kn()}function vl(n,t){tn+=n,en+=t,kn()}function cm(){jt=1,tn=en=0,kn()}function ta(){let n=0,t=0,e=1,i=1,s=pe.clientWidth,r=pe.clientHeight;dt.concat(te).forEach(a=>{let o=Yr(a);n=Math.min(n,a.x-o.w/2/s),e=Math.max(e,a.x+o.w/2/s),t=Math.min(t,a.y-o.h/2/r),i=Math.max(i,a.y+o.h/2/r)}),wt.forEach(a=>{a.rect&&(n=Math.min(n,a.rect.x),e=Math.max(e,a.rect.x+a.rect.w),t=Math.min(t,a.rect.y),i=Math.max(i,a.rect.y+a.rect.h))}),jt=Yt(Math.min(1/(e-n),1/(i-t))*.9,.34,1),tn=s/2-(n+e)/2*s*jt,en=r/2-(t+i)/2*r*jt,kn()}function hm(){if(!Zn.classList.contains("on"))return;let n=pe.clientWidth,t=pe.clientHeight,e=56,i=Math.round(e*t/n);(Zn.width!==e||Zn.height!==i)&&(Zn.width=e,Zn.height=i);let s=Zn.getContext("2d"),r=o=>(o+1)/3*e,a=o=>(o+1)/3*i;s.clearRect(0,0,e,i),s.fillStyle="rgba(32,30,27,.9)",s.fillRect(0,0,e,i),s.strokeStyle="rgba(255,255,255,.25)",s.lineWidth=1,s.strokeRect(r(0)+.5,a(0)+.5,e/3,i/3),wt.forEach((o,l)=>{o.rect&&(s.fillStyle=ds[(o.c??l)%ds.length],s.globalAlpha=.45,s.fillRect(r(o.rect.x),a(o.rect.y),o.rect.w/3*e,o.rect.h/3*i),s.globalAlpha=1)}),te.forEach(o=>{s.fillStyle="#9aa0aa",s.fillRect(r(o.x)-1,a(o.y)-1,2,2)}),dt.forEach(o=>{s.fillStyle=o.c!=null?Hi[o.c%Hi.length]:"#fff6c7",s.fillRect(r(o.x)-1,a(o.y)-1,2,2)}),s.strokeStyle="#3f63e6",s.lineWidth=1.2,s.strokeRect(r(-tn/(n*jt)),a(-en/(t*jt)),e/3/jt,i/3/jt)}setInterval(hm,500);function um(n){let t=Zn.getBoundingClientRect(),e=pe.clientWidth,i=pe.clientHeight;tn=e/2-((n.clientX-t.left)/t.width*3-1)*e*jt,en=i/2-((n.clientY-t.top)/t.height*3-1)*i*jt,kn()}var fu=!1;Zn.addEventListener("pointerdown",n=>{fu=!0,um(n),n.stopPropagation()});addEventListener("pointermove",n=>{fu&&um(n)});addEventListener("pointerup",()=>{fu=!1});y("zIn").addEventListener("click",()=>_s(1.25,pe.clientWidth/2,pe.clientHeight/2));y("zOut").addEventListener("click",()=>_s(.8,pe.clientWidth/2,pe.clientHeight/2));y("zFold").addEventListener("click",()=>{zr=!zr,y("zoomCtl").classList.toggle("fold",zr),y("zFold").textContent=zr?"\u203A":"\u2039",kn()});Zn.addEventListener("wheel",n=>{n.preventDefault(),n.stopPropagation(),_s(Math.exp(-n.deltaY*.0015),pe.clientWidth/2,pe.clientHeight/2)},{passive:!1});y("zFit").addEventListener("click",ta);y("zoomTxt").addEventListener("click",cm);pe.addEventListener("wheel",n=>{n.preventDefault();let t=pe.getBoundingClientRect();_s(Math.exp(-n.deltaY*.0015),n.clientX-t.left,n.clientY-t.top)},{passive:!1});var ti=new Map,An=null,hs=null;pe.addEventListener("pointerdown",n=>{if(!n.target.closest("#zoomCtl, #mini, .editing"))if(ti.set(n.pointerId,{x:n.clientX,y:n.clientY}),ti.size===2){xi&&(El(xi),xi=null),An=null;let[t,e]=[...ti.values()];hs={d:Math.hypot(t.x-e.x,t.y-e.y)||1,mx:(t.x+e.x)/2,my:(t.y+e.y)/2}}else ti.size===1&&!Am(n.target)&&!n.target.closest("button")&&(An={x:n.clientX,y:n.clientY,moved:!1})});addEventListener("pointermove",n=>{if(ti.has(n.pointerId)){if(ti.set(n.pointerId,{x:n.clientX,y:n.clientY}),hs&&ti.size>=2){let[t,e]=[...ti.values()],i=Math.hypot(t.x-e.x,t.y-e.y)||1,s=(t.x+e.x)/2,r=(t.y+e.y)/2,a=pe.getBoundingClientRect();tn+=s-hs.mx,en+=r-hs.my,_s(i/hs.d,s-a.left,r-a.top),hs={d:i,mx:s,my:r}}else if(An){let t=n.clientX-An.x,e=n.clientY-An.y;if(!An.moved&&Math.hypot(t,e)<6)return;An.moved=!0,An.x=n.clientX,An.y=n.clientY,vl(t,e)}}});var dm=n=>{ti.delete(n.pointerId),ti.size<2&&(hs=null),An&&!An.moved&&ie!=null&&ln(),An=null};addEventListener("pointerup",dm);addEventListener("pointercancel",dm);addEventListener("resize",kn);var Zr=()=>{let n=y("addBar").getBoundingClientRect();n.height&&document.documentElement.style.setProperty("--barh",Math.round(innerHeight-n.top+8)+"px")};addEventListener("resize",()=>{Zr(),setTimeout(()=>{Zr(),kn()},300)});addEventListener("orientationchange",()=>setTimeout(()=>{Zr(),kn()},400));window.ResizeObserver&&new ResizeObserver(()=>{Zr(),kn()}).observe(y("addBar"));Zr();function Nl(n){let i=wt.filter(h=>h.rect).map(h=>h.rect),s=dt.filter(h=>h.g<0),r=(h,u)=>!i.some(f=>h<f.x+f.w&&h+.3>f.x&&u<f.y+f.h&&u+.46>f.y)&&!s.some(f=>f.x>h-.07&&f.x<h+.3+.07&&f.y>u-.1&&f.y<u+.46+.1),a=null;for(let h of[.02,.35,.68,1.03,1.36,1.69,-.33,-.66,-.99]){for(let u of[.02,.52,1.03,1.52,-.5,-.98])!a&&r(h,u)&&(a={x:h,y:u});if(a)break}a||(a={x:1.03,y:.02}),wt.push({name:n,rect:{x:a.x,y:a.y,w:.3,h:.46}}),le(),ee(),pm(wt.length-1);let o=pe.clientWidth,l=pe.clientHeight,c=a.x*o*jt+tn,d=a.y*l*jt+en;return(c<0||d<0||c+.3*o*jt>o||d+.46*l*jt>l)&&ta(),bt(`\u25A6 '${n}' \uC601\uC5ED\uC744 \uB9CC\uB4E4\uC5C8\uC5B4\uC694`),wt.length-1}y("zoneAddBtn").addEventListener("click",()=>{wl=-2,y("nameIn").value="",y("mName").classList.add("on"),setTimeout(()=>y("nameIn").focus(),50)});var yl=n=>typeof n=="string"&&n.length<=12&&new RegExp("\\p{Extended_Pictographic}","u").test(n)&&!/[\w<>&"']/.test(n),EM=[["\uC5C5\uBB34","\u{1F4E7} \u{1F4AC} \u{1F4CA} \u{1F4FD}\uFE0F \u{1F4DD} \u{1F9F9} \u{1F4C5} \u{1F4CC} \u{1F4CE} \u{1F4C1} \u{1F5C2}\uFE0F \u{1F4C8} \u{1F4C9} \u{1F9FE} \u{1F5A8}\uFE0F \u{1F4BB} \u2328\uFE0F \u{1F5A5}\uFE0F \u{1F4F1} \u260E\uFE0F \u{1F50D} \u{1F512} \u{1F511} \u23F0 \u23F1\uFE0F \u2705 \u2757 \u2753"],["\uC0AC\uB78C\xB7\uC18C\uD1B5","\u{1F91D} \u{1F465} \u{1F64B} \u{1F9D1}\u200D\u{1F4BC} \u{1F9D1}\u200D\u{1F3EB} \u{1F3A7} \u{1F4E3} \u{1F5E3}\uFE0F \u{1F44F} \u{1F64F} \u{1F496} \u{1F44D} \u{1F3A4} \u{1F600} \u{1F914}"],["\uC544\uC774\uB514\uC5B4\xB7AI","\u{1F4A1} \u{1F916} \u2728 \u{1F680} \u{1F3AF} \u{1F9E0} \u{1F9E9} \u{1FA84} \u26A1 \u{1F525} \u{1F331} \u{1F3C6} \u2B50 \u{1F381} \u{1F52E} \u{1F9EA}"],["\uAE08\uC735\xB7\uBCF4\uD5D8","\u{1F4B0} \u{1F4B3} \u{1F3E6} \u{1FA99} \u{1F4D1} \u{1F6E1}\uFE0F \u2602\uFE0F \u{1F3E5} \u{1F697} \u{1F3E0} \u{1F468}\u200D\u{1F469}\u200D\u{1F467} \u{1F4DC} \u2696\uFE0F \u{1F9EE} \u{1F4B9}"],["\uC0DD\uD65C","\u{1F371} \u2615 \u{1F3DD}\uFE0F \u2708\uFE0F \u{1F384} \u{1F389} \u{1F388} \u{1F308} \u{1F30D} \u{1F3A8} \u{1F3AC} \u{1F3B5} \u{1F4DA} \u{1F393} \u{1F3C3} \u{1F33B}"]],Dl=null;function pu(n,t){t?n.ic=t:delete n.ic,ne&&ne.remove(n.id),Cn(n)}function TM(n){Dl=n;let t=y("iconGrid");t.childElementCount||EM.forEach(([e,i])=>{let s=document.createElement("div");s.className="ih",s.textContent=e,t.appendChild(s);let r=document.createElement("div");r.className="ig",i.split(" ").forEach(a=>{let o=document.createElement("button");o.textContent=a,o.dataset.e=a,o.dataset.hk="",r.appendChild(o)}),t.appendChild(r)}),y("iconStat").textContent="",y("mIcon").classList.add("on")}y("iconGrid").addEventListener("click",n=>{let t=n.target.closest("button[data-e]"),e=dt.find(i=>i.id===Dl);!t||!e||(pu(e,t.dataset.e),ee(),y("mIcon").classList.remove("on"),nn())});y("iconClose").addEventListener("click",()=>y("mIcon").classList.remove("on"));y("iconAuto").addEventListener("click",()=>{let n=dt.find(t=>t.id===Dl);n&&(pu(n,null),ee()),y("mIcon").classList.remove("on")});async function fm(n){let t=await er(`\uC544\uB798 \uD3EC\uC2A4\uD2B8\uC787 \uAE00\uC5D0 \uAC00\uC7A5 \uC798 \uC5B4\uC6B8\uB9AC\uB294 \uC774\uBAA8\uC9C0\uB97C \uD558\uB098\uC529 \uACE0\uB974\uC138\uC694. \uB73B\uC774 \uBD84\uBA85\uD788 \uB9DE\uB294 \uADF8\uB9BC\uC774 \uC788\uC744 \uB54C\uB9CC \uACE0\uB974\uACE0, \uB9C8\uB545\uD55C \uAC8C \uC5C6\uC73C\uBA74 null.
JSON \uD55C \uAC1C\uB9CC \uB2F5\uD558\uC138\uC694: {"icons":["\uC774\uBAA8\uC9C0" \uB610\uB294 null, ...]} (\uBAA9\uB85D\uACFC \uAC19\uC740 \uC21C\uC11C, \uAC19\uC740 \uAC1C\uC218)

[\uBAA9\uB85D]
${n.map((i,s)=>`${s+1}. ${(i.text||"").replace(/\s+/g," ")}`).join(`
`)}`),e=0;return(t.icons||[]).forEach((i,s)=>{n[s]&&yl(i)&&(pu(n[s],i),e++)}),ee(),e}y("iconAi").addEventListener("click",async()=>{let n=dt.find(t=>t.id===Dl);if(!(!n||!cn)){y("iconStat").textContent="\u{1F916} Claude\uAC00 \uACE0\uB974\uB294 \uC911\u2026";try{await fm([n])?(y("mIcon").classList.remove("on"),nn()):y("iconStat").textContent="\uB531 \uB9DE\uB294 \uADF8\uB9BC\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC544\uB798\uC5D0\uC11C \uACE8\uB77C \uC8FC\uC138\uC694."}catch(t){y("iconStat").textContent=ms(t)}}});y("iconBtn").addEventListener("click",async()=>{let n=dt.filter(t=>!t.img&&t.text);if(n.length){if(!cn){bt(`\uC9C0\uAE08\uC740 \uD0A4\uC6CC\uB4DC \uADDC\uCE59\uC73C\uB85C \uADF8\uB9BC\uC744 \uB123\uACE0 \uC788\uC5B4\uC694
AI \uCD94\uCC9C\uC740 Claude \uD654\uBA74(\uC544\uD2F0\uD329\uD2B8)\uC5D0\uC11C \uB3FC\uC694
\uBA54\uBAA8\uB97C \uB204\uB974\uACE0 \u{1F5BC} \uB85C \uC9C1\uC811 \uACE0\uB97C \uC218 \uC788\uC5B4\uC694`);return}bt("\u{1F916} Claude\uAC00 \uBA54\uBAA8\uB9C8\uB2E4 \uC5B4\uC6B8\uB9AC\uB294 \uADF8\uB9BC\uC744 \uACE0\uB974\uB294 \uC911\u2026");try{let t=await fm(n.slice(0,60));bt(`\u{1F5BC} ${t}\uC7A5\uC758 \uADF8\uB9BC\uC744 \uBC14\uAFE8\uC5B4\uC694`)}catch(t){bt(ms(t))}}});var AM=()=>DM.concat(["\uAE34 \uBA54\uC77C \uC2A4\uB808\uB4DC \uD575\uC2EC\uB9CC 3\uC904\uB85C","\uACE0\uAC1D \uBB38\uC758 \uBA54\uC77C \uB2F5\uC7A5 \uCD08\uC548","\uC601\uBB38 \uBA54\uC77C \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uBC88\uC5ED","\uD68C\uC758 \uC804\uC5D0 \uC548\uAC74 \uC790\uB3D9 \uC815\uB9AC","\uD68C\uC758 \uC911 \uACB0\uC815\uC0AC\uD56D \uC2E4\uC2DC\uAC04 \uAE30\uB85D","\uBABB \uAC04 \uD68C\uC758 5\uBD84 \uC694\uC57D","\uC5D1\uC140 \uB9E4\uCD9C\uD45C \uC774\uC0C1\uCE58 \uCC3E\uAE30","\uC5D1\uC140 \uC218\uC2DD \uB9D0\uB85C \uC124\uBA85\uD574\uC11C \uB9CC\uB4E4\uAE30","\uC124\uBB38 \uACB0\uACFC \uCC28\uD2B8\uB85C \uD55C \uBC88\uC5D0","\uBCF4\uACE0\uC11C \uCD08\uC548 1\uC7A5\uC73C\uB85C \uC555\uCD95","\uAE30\uD68D\uC11C \uBAA9\uCC28 \uBF51\uC544 \uC8FC\uAE30","\uBB38\uC11C \uC624\uD0C8\uC790\xB7\uC5B4\uD22C \uAC80\uC218","\uC6CC\uB4DC \uBB38\uC11C\uB97C \uBC1C\uD45C \uC790\uB8CC\uB85C","\uBC1C\uD45C \uB300\uBCF8\uACFC \uC608\uC0C1 \uC9C8\uBB38 \uB9CC\uB4E4\uAE30","\uC2AC\uB77C\uC774\uB4DC \uB514\uC790\uC778 \uD1B5\uC77C","\uC2E0\uC785\uC0AC\uC6D0 \uC628\uBCF4\uB529 FAQ \uBD07","\uAD50\uC721 \uC790\uB8CC\uB85C \uD034\uC988 \uB9CC\uB4E4\uAE30","\uC0AC\uB0B4 \uADDC\uC815 \uC9C8\uBB38\uC5D0 \uB2F5\uD558\uB294 \uC5D0\uC774\uC804\uD2B8","\uC8FC\uAC04 \uC5C5\uBB34 \uD68C\uACE0 \uC790\uB3D9 \uC815\uB9AC","\uCD9C\uC7A5 \uC77C\uC815\uD45C \uC790\uB3D9 \uC791\uC131","\uBC18\uBCF5 \uBCF4\uACE0 \uC790\uB3D9\uD654","\uBCF4\uD5D8 \uC57D\uAD00 \uBCC0\uACBD\uC810 \uBE44\uAD50","\uC0C1\uB2F4 \uB179\uCDE8 \uC694\uC57D \uD6C4 \uBA54\uC77C \uBC1C\uC1A1","\uACC4\uC57D\uC11C \uD575\uC2EC \uC870\uD56D \uC694\uC57D","\uBCF4\uC7A5 \uBD84\uC11D \uACB0\uACFC \uC26C\uC6B4 \uB9D0\uB85C \uC124\uBA85","\uC601\uC5C5 \uC2E4\uC801 \uC8FC\uAC04 \uB9AC\uD3EC\uD2B8 \uC790\uB3D9\uD654","\uACE0\uAC1D\uBCC4 \uB9DE\uCDA4 \uC81C\uC548\uC11C \uCD08\uC548","\uBBFC\uC6D0 \uC720\uD615 \uBD84\uB958\uC640 \uB2F5\uBCC0 \uCD94\uCC9C","\uACBD\uC7C1\uC0AC \uBCF4\uB3C4\uC790\uB8CC \uC694\uC57D","\uAE08\uC735 \uADDC\uC81C \uBCC0\uACBD \uC694\uC57D \uC54C\uB9BC","\uC810\uC2EC \uBA54\uB274 \uCD94\uCC9C \uBD07","\uC5F0\uCC28\xB7\uD734\uAC00 \uC77C\uC815 \uD300 \uCE98\uB9B0\uB354 \uC815\uB9AC","\uD300 \uCE6D\uCC2C \uBA54\uC2DC\uC9C0 \uC368 \uC8FC\uAE30"]),ul=12,ls=[],zh=null,Bi=0,Ml=null,Mh=!1,CM=()=>y("drawPanel").classList.contains("on");function pm(n){let t=y("drawZone"),e=n!=null?String(n):t.value;t.innerHTML="",[["-1","\uC790\uC720 \uBC30\uCE58"]].concat(wt.map((i,s)=>[String(s),"\u25A6 "+i.name])).forEach(([i,s])=>{let r=document.createElement("option");r.value=i,r.textContent=s,t.appendChild(r)}),t.value=[...t.options].some(i=>i.value===e)?e:"-1"}function mm(){pm(),y("drawPanel").classList.add("on"),dl()}function gm(){ea(),y("drawPanel").classList.remove("on")}function ea(){clearInterval(Ml),Ml=null,y("drawAuto").textContent="\u25B6 1.5\uCD08\uB9C8\uB2E4",y("drawAuto").classList.remove("on")}function dl(n){y("drawStat").textContent=n||(zh==null?cn?"\uC8FC\uC81C\uB97C \uC801\uC73C\uBA74 Claude\uAC00 \uC5B4\uC6B8\uB9AC\uB294 \uBA54\uBAA8\uB97C \uC368\uC11C \uD55C \uC7A5\uC529 \uBF51\uC544 \uC918\uC694":"\uC8FC\uC81C\uB97C \uC801\uC73C\uBA74 \uC5B4\uC6B8\uB9AC\uB294 \uC608\uC2DC\uB97C \uACE8\uB77C \uD55C \uC7A5\uC529 \uBF51\uC544 \uC918\uC694":`${Bi}\uC7A5 \uBF51\uC74C \xB7 \uB0A8\uC740 \uD6C4\uBCF4 ${Math.min(ls.length,ul-Bi)}\uC7A5`)}function RM(){let n=y("drawTopic").value.trim(),t=+y("drawZone").value;return n||(t>=0&&wt[t]?wt[t].name:"")}function Gh(n){let t=new Set(dt.map(a=>a.text)),e=[...new Set(AM())].filter(a=>!t.has(a));if(!n)return e.sort(()=>Math.random()-.5);let i=n.split(/[\s,·/]+/).map(a=>a.replace(/(으로|에서|에게|하는|하기|관련|위한|은|는|이|가|을|를|의|에|로|와|과|도)$/,"")).filter(a=>a.length>=2),s=[];for(let a=0;a<n.length-1;a++)/\s/.test(n.substr(a,2))||s.push(n.substr(a,2));let r=$r.concat(tu).filter(([,a])=>a.test(n)).map(([,a])=>a);return e.map(a=>({t:a,s:i.reduce((o,l)=>o+(a.includes(l)?5:0),0)+s.reduce((o,l)=>o+(a.includes(l)?1:0),0)+r.reduce((o,l)=>o+(l.test(a)?4:0),0)})).filter(a=>a.s>=2).sort((a,o)=>o.s-a.s).map(a=>a.t)}async function Kr(){if(Mh)return!1;let n=RM(),t=n;if(t!==zh){if(Mh=!0,ls=[],Bi=0,cn&&n){dl("\u{1F916} Claude\uAC00 \uC774 \uC8FC\uC81C\uC5D0 \uB9DE\uB294 \uBA54\uBAA8\uB97C \uC900\uBE44\uD558\uB294 \uC911\u2026");try{let i=dt.map(r=>r.text).filter(Boolean).slice(0,40).join(" / ");ls=((await er(`'M365 Copilot \uD65C\uC6A9 \uC544\uC774\uB514\uC5B4 \uC6D4'\uC5D0 \uBD99\uC77C \uD3EC\uC2A4\uD2B8\uC787 \uD6C4\uBCF4\uB97C \uC368 \uC8FC\uC138\uC694.
\uC8FC\uC81C(\uB610\uB294 \uC694\uCCAD): ${n}
\uADDC\uCE59: \uC774 \uC8FC\uC81C\uC5D0 \uC815\uB9D0 \uB9DE\uB294 \uAC83\uB9CC, \uC5B5\uC9C0\uB85C \uCC44\uC6B0\uC9C0 \uB9D0\uACE0 \uCD5C\uB300 ${ul}\uAC1C. \uD55C\uAD6D\uC5B4, \uD55C \uC904, 25\uC790 \uC774\uB0B4, \uAD6C\uCCB4\uC801\uC778 \uC5C5\uBB34 \uC7A5\uBA74.`+(i?` \uC774\uBBF8 \uC788\uB294 \uAC83\uACFC \uACB9\uCE58\uC9C0 \uC54A\uAC8C: ${i}`:"")+`
JSON \uD55C \uAC1C\uB9CC \uB2F5\uD558\uC138\uC694: {"ideas":["...", ...]}`)).ideas||[]).filter(r=>typeof r=="string").map(r=>r.trim().slice(0,60)).filter(Boolean).slice(0,ul)}catch(i){console.warn(i),bt(ms(i)+`
\uC900\uBE44\uB41C \uC608\uC2DC\uC5D0\uC11C \uACE8\uB77C \uB4DC\uB9B4\uAC8C\uC694`),ls=Gh(n)}}else ls=Gh(n);zh=t,Mh=!1}if(!ls.length||Bi>=ul)return ea(),dl(Bi?`\uC774 \uC8FC\uC81C\uB85C\uB294 \uC5EC\uAE30\uAE4C\uC9C0\uC608\uC694 (${Bi}\uC7A5 \uBF51\uC74C)`:cn?"\uC774 \uC8FC\uC81C\uC5D0 \uB9DE\uB294 \uBA54\uBAA8\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694":"\uC774 \uC8FC\uC81C\uC5D0 \uB9DE\uB294 \uC608\uC2DC\uAC00 \uC5C6\uC5B4\uC694 \xB7 Claude \uD654\uBA74\uC5D0\uC11C\uB294 AI\uAC00 \uC0C8\uB85C \uC368 \uC918\uC694"),!1;let e=+y("drawZone").value;return ps(ls.shift(),null,!1,e>=0&&wt[e]?e:-1),Bi++,ml(660+Bi*40),dl(),!0}y("drawOne").addEventListener("click",()=>{ea(),Kr()});y("drawAuto").addEventListener("click",()=>{if(Ml)return ea();y("drawAuto").textContent="\u23F9 \uBA48\uCDA4",y("drawAuto").classList.add("on"),Kr(),Ml=setInterval(Kr,1500)});y("drawNew").addEventListener("click",()=>{let n=y("drawTopic").value.trim();if(!n){bt("\uBA3C\uC800 \uC8FC\uC81C\uB97C \uC801\uC5B4 \uC8FC\uC138\uC694");return}Nl(n.slice(0,16))});y("drawClose").addEventListener("click",gm);y("drawTopic").addEventListener("keydown",n=>{n.key==="Enter"&&!n.isComposing&&(ea(),Kr())});var ei=new sa,Sh=[["\u3142","\u3148","\u3137","\u3131","\u3145","\u315B","\u3155","\u3151","\u3150","\u3154"],["\u3141","\u3134","\u3147","\u3139","\u314E","\u3157","\u3153","\u314F","\u3163"],["\u314B","\u314C","\u314A","\u314D","\u3160","\u315C","\u3161"]],Sl={\u3142:"\u3143",\u3148:"\u3149",\u3137:"\u3138",\u3131:"\u3132",\u3145:"\u3146",\u3150:"\u3152",\u3154:"\u3156"},bh="\u315B\u3155\u3151\u3150\u3154\u3157\u3153\u314F\u3163\u3160\u315C\u3161\u3152\u3156",fl=!1;function PM(){let n=y("pad"),t=(e,i,s,r,a,o="")=>{let l=document.createElement("button");return l.className="k "+o,l.textContent=e,l.dataset.hk="",l.dataset.act=i,l.style.gridColumn=`${s} / span ${r}`,l.style.gridRow=a,l.addEventListener("click",()=>IM(i)),n.appendChild(l),l};Sh[0].forEach((e,i)=>t(e,"j:"+e,1+i*2,2,1,bh.includes(e)?"v":"")),Sh[1].forEach((e,i)=>t(e,"j:"+e,2+i*2,2,2,bh.includes(e)?"v":"")),t("\u21E7 Shift","f:shift",1,3,3,"f").id="shiftKey",Sh[2].forEach((e,i)=>t(e,"j:"+e,4+i*2,2,3,bh.includes(e)?"v":"")),t("\u232B","f:back",18,3,3,"f"),t("\uB744\uC5B4\uC4F0\uAE30","f:space",4,11,4,"f"),t("\uBD99\uC774\uAE30","f:post",15,6,4,"f go")}function Hh(n){fl=n,y("shiftKey").classList.toggle("on",n),y("pad").querySelectorAll(".k").forEach(t=>{let e=t.dataset.act;if(e.startsWith("j:")){let i=e.slice(2);t.textContent=n&&Sl[i]?Sl[i]:i}})}function IM(n){let[t,e]=n.split(":");if(t==="j")ei.key(fl&&Sl[e]?Sl[e]:e),fl&&Hh(!1);else{if(e==="shift")return Hh(!fl);if(e==="space")ei.space();else if(e==="back")ei.back();else if(e==="post")return mu()}y("txt").value=ei.text()}y("txt").addEventListener("input",()=>ei.set(y("txt").value));y("txt").addEventListener("keydown",n=>{n.key==="Enter"&&!n.isComposing&&mu()});function mu(){let n=ei.text().trim()||y("txt").value.trim();if(!n){bt("\uBA3C\uC800 \uC544\uC774\uB514\uC5B4\uB97C \uC368 \uC8FC\uC138\uC694");return}let t=bl!=null&&dt.find(e=>e.id===bl);t?(t.text=n.slice(0,60),ne&&ne.remove(t.id),Cn(t),ee(),bt("\u270F\uFE0F \uC218\uC815\uD588\uC5B4\uC694")):ps(n),xm()}var wn=null;y("micBtn").addEventListener("click",()=>{let n=window.SpeechRecognition||window.webkitSpeechRecognition;if(!n){bt("\uC774 \uBE0C\uB77C\uC6B0\uC800\uB294 \uC74C\uC131 \uC785\uB825\uC744 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544\uC694");return}if(wn){wn.stop();return}wn=new n,wn.lang="ko-KR",wn.interimResults=!0,wn.continuous=!1;let t=y("txt").value?y("txt").value+" ":"";wn.onresult=e=>{let i="";for(let s=0;s<e.results.length;s++)i+=e.results[s][0].transcript;y("txt").value=t+i,ei.set(y("txt").value)},wn.onerror=e=>bt(e.error==="network"?"\uC74C\uC131 \uC785\uB825\uC740 \uC778\uD130\uB137 \uC5F0\uACB0\uC774 \uD544\uC694\uD574\uC694":e.error==="not-allowed"?"\uB9C8\uC774\uD06C \uAD8C\uD55C\uC774 \uD544\uC694\uD574\uC694":"\uC74C\uC131 \uC785\uB825 \uC624\uB958: "+e.error),wn.onend=()=>{wn=null,y("micBtn").classList.remove("on"),y("micBtn").innerHTML='\u{1F3A4}<span class="lb"> \uB9D0\uD558\uAE30</span>'};try{wn.start(),y("micBtn").classList.add("on"),y("micBtn").innerHTML='\u{1F3A4}<span class="lb"> \uB4E3\uB294 \uC911\u2026(\uB204\uB974\uBA74 \uB05D)</span>'}catch{wn=null}});var cs=null,wh=!1,Eh=!1;function Ul(n){if(n=n.map(e=>e.trim()).filter(Boolean).slice(0,30),!n.length)return bt("\uBD99\uC77C \uB0B4\uC6A9\uC774 \uC5C6\uC5B4\uC694"),0;let t=new Set;return n.forEach(e=>{ps(e.slice(0,60),null,!0),t.add(dt[dt.length-1].g)}),le(),wt.length?(t.forEach(e=>e>=0&&ki(e)),le()):Kh(),ee(),bt(`\u{1F4CC} ${n.length}\uC7A5\uC744 \uD55C \uBC88\uC5D0 \uBD99\uC600\uC5B4\uC694`),n.length}function gu(){y("mScan").classList.add("on"),y("scanCam").style.display=Ie.srcObject?"":"none"}function LM(n){let t=y("scanList");t.innerHTML="",n.forEach(e=>{let i=document.createElement("label");i.className="srow";let s=document.createElement("input");s.type="checkbox",s.checked=e.conf>=55;let r=document.createElement("input");r.type="text",r.value=e.text,r.maxLength=60;let a=document.createElement("span");a.textContent=e.conf+"%",i.append(s,r,a),t.appendChild(i)}),y("scanAdd").disabled=!n.length}async function _u(n){if(wh)return;wh=!0,cs=n;let t=y("scanPrev"),e=t.getContext("2d"),i=n.naturalWidth||n.width,s=n.naturalHeight||n.height;t.width=320,t.height=Math.round(320*s/i),e.drawImage(n,0,0,t.width,t.height),t.style.display="block";let r=y("scanStat");r.textContent="\uAE00\uC790 \uC778\uC2DD \uC5D4\uC9C4 \uC900\uBE44 \uC911\u2026 (\uCC98\uC74C \uD55C \uBC88\uC740 \uBA87 \uCD08 \uAC78\uB824\uC694)",y("scanList").innerHTML="",y("scanPhoto").disabled=!1;try{let a=await bp(n,o=>{r.textContent=`\uAE00\uC790 \uC77D\uB294 \uC911\u2026 ${Math.round(o*100)}%`});r.textContent=a.length?`${a.length}\uC904\uC744 \uCC3E\uC558\uC5B4\uC694. \uD2C0\uB9B0 \uAE00\uC790\uB294 \uACE0\uCE58\uACE0, \uBD99\uC77C \uAC83\uB9CC \uCCB4\uD06C\uD558\uC138\uC694.`:"\uAE00\uC790\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB354 \uAC00\uAE4C\uC774, \uBC1D\uAC8C \uCC0D\uC5B4 \uBCF4\uC138\uC694. \uC190\uAE00\uC528\uB294 \uC544\uB798 Copilot \uBC29\uBC95\uC774 \uB354 \uC815\uD655\uD574\uC694.",LM(a)}catch(a){console.error(a),r.textContent="\uAE00\uC790 \uC778\uC2DD\uC744 \uC4F8 \uC218 \uC5C6\uC5B4\uC694 ("+(a.message||a)+'). \uC544\uB798 "\uC5EC\uB7EC \uC904 \uBD99\uC5EC\uB123\uAE30"\uB97C \uC774\uC6A9\uD574 \uC8FC\uC138\uC694.'}wh=!1}y("snapBtn").addEventListener("click",gu);y("snapBtn2").addEventListener("click",gu);y("scanClose").addEventListener("click",()=>y("mScan").classList.remove("on"));y("scanFile").addEventListener("click",()=>{let n=y("scanIn");n.value="",n.click()});y("scanIn").addEventListener("change",n=>{let t=n.target.files&&n.target.files[0];if(!t)return;let e=new Image;e.onload=()=>_u(e),e.src=URL.createObjectURL(t)});y("scanCam").addEventListener("click",()=>{if(Eh||!Ie.srcObject||Ie.readyState<2)return;Eh=!0,y("mScan").classList.remove("on");let n=y("guide");n.classList.add("on");let t=3,e=()=>{if(t===0){let i=document.createElement("canvas");i.width=Ie.videoWidth,i.height=Ie.videoHeight,i.getContext("2d").drawImage(Ie,0,0),n.classList.remove("on"),Eh=!1,gu(),_u(i);return}y("gnum").textContent=t--,setTimeout(e,900)};e()});y("scanAdd").addEventListener("click",()=>{let n=[...y("scanList").querySelectorAll(".srow")].filter(t=>t.children[0].checked).map(t=>t.children[1].value);Ul(n)&&y("mScan").classList.remove("on")});y("scanPhoto").addEventListener("click",()=>{if(!cs)return;let n=cs.naturalWidth||cs.width,t=cs.naturalHeight||cs.height,e=Math.min(n,t),i=document.createElement("canvas");i.width=i.height=360,i.getContext("2d").drawImage(cs,(n-e)/2,(t-e)/2,e,e,0,0,360,360),ps("",i.toDataURL("image/jpeg",.72)),y("mScan").classList.remove("on")});y("bulkAdd").addEventListener("click",()=>{let n=y("bulkTxt").value.split(/\r?\n/).map(t=>t.replace(/^\s*(?:[-*•]|\d+[.)])\s*/,""));Ul(n)&&(y("bulkTxt").value="",y("mScan").classList.remove("on"))});y("bulkCopy").addEventListener("click",async()=>{let n="\uCCA8\uBD80\uD55C \uC0AC\uC9C4\uC5D0 \uC801\uD78C \uC544\uC774\uB514\uC5B4(\uD3EC\uC2A4\uD2B8\uC787\xB7\uC190\uAE00\uC528 \uD3EC\uD568)\uB97C \uBAA8\uB450 \uC77D\uC5B4\uC11C, \uD55C \uC904\uC5D0 \uD558\uB098\uC529 \uC9E7\uC740 \uBB38\uC7A5\uC73C\uB85C\uB9CC \uC801\uC5B4 \uC8FC\uC138\uC694. \uBC88\uD638\uB098 \uC124\uBA85\uC740 \uBD99\uC774\uC9C0 \uB9C8\uC138\uC694.";try{await navigator.clipboard.writeText(n),bt("\u{1F4CB} \uC694\uCCAD \uBB38\uAD6C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694\\nCopilot\uC5D0 \uC0AC\uC9C4\uACFC \uD568\uAED8 \uBD99\uC5EC \uB123\uC73C\uC138\uC694")}catch{y("bulkTxt").value=n,bt("\uC790\uB3D9 \uBCF5\uC0AC\uAC00 \uB9C9\uD600 \uC788\uC5B4\uC694. \uC544\uB798 \uAE00\uC744 \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694")}});function _m(){document.body.classList.add("writing"),setTimeout(()=>{matchMedia("(pointer:coarse)").matches||y("txt").focus({preventScroll:!0})},50)}function xm(){bl=null,document.body.classList.remove("writing"),ei.reset(),y("txt").value="",Hh(!1)}y("addBtn").addEventListener("click",_m);y("closeDock").addEventListener("click",xm);y("snapBtn2").addEventListener("click",()=>y("snapBtn").click());y("postBtn").addEventListener("click",mu);y("toCopilot").addEventListener("click",()=>{y("outTxt").value=Qh(),y("mOut").classList.add("on")});y("mOutClose").addEventListener("click",()=>y("mOut").classList.remove("on"));y("copyBtn").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(y("outTxt").value),bt("\u{1F4CB} \uBCF5\uC0AC\uD588\uC5B4\uC694. Copilot\uC5D0 \uBD99\uC5EC \uB123\uC73C\uC138\uC694")}catch{y("outTxt").select(),bt("\uC790\uB3D9 \uBCF5\uC0AC\uAC00 \uB9C9\uD600 \uC788\uC5B4\uC694. \uAE00\uC744 \uAE38\uAC8C \uB20C\uB7EC \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694")}});y("fromCopilot").addEventListener("click",()=>y("mIn").classList.add("on"));y("mInClose").addEventListener("click",()=>y("mIn").classList.remove("on"));y("applyBtn").addEventListener("click",()=>{let n=y("inTxt").value;if(!/[:：]\s*#?\d/.test(n)){bt('"\uADF8\uB8F9\uC774\uB984: 1, 2, 3" \uD615\uC2DD\uC778\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694');return}y("mIn").classList.remove("on"),Rl(n,"Copilot")});y("aiBtn").addEventListener("click",iu);y("planPropose").addEventListener("click",eu);document.querySelectorAll("#hintChips button[data-h]").forEach(n=>n.addEventListener("click",()=>{y("hint").value=n.dataset.h,eu()}));y("planClose").addEventListener("click",()=>y("mPlan").classList.remove("on"));y("planGo").addEventListener("click",()=>{let n=[...new Set(an.map(t=>t.trim()).filter(Boolean))];if(!n.length){bt("\uCE74\uD14C\uACE0\uB9AC\uB97C \uD558\uB098 \uC774\uC0C1 \uB123\uC5B4 \uC8FC\uC138\uC694");return}y("mPlan").classList.remove("on"),Gi>0?(Ol=n,y("collabSay").textContent=`\uC9C0\uAE08 ${Gi}\uBA85\uC774 \uD568\uAED8 \uBCF4\uACE0 \uC788\uC5B4\uC694. \uC774 \uCE74\uD14C\uACE0\uB9AC \uBD84\uB958\uB97C \uAC19\uC774 \uC801\uC6A9\uD560\uAE4C\uC694?`,y("mCollab").classList.add("on")):Fl(n,!1)});var Ol=null;async function NM(){if(!cn)return Nh();try{let n=y("hint").value.trim(),e=((await er(`\uC544\uB798\uB294 'M365 Copilot \uD65C\uC6A9 \uC544\uC774\uB514\uC5B4' \uD3EC\uC2A4\uD2B8\uC787\uC785\uB2C8\uB2E4. \uB73B\uC774 \uBE44\uC2B7\uD55C \uAC83\uB07C\uB9AC \uBB36\uC5B4 \uBCF4\uAE30 \uC88B\uAC8C \uBD84\uB958\uD558\uC138\uC694.
`+(n?`\uC815\uB9AC \uAE30\uC900 \uD78C\uD2B8: ${n}
`:"")+`\uADDC\uCE59: \uADF8\uB8F9\uC740 3~6\uAC1C(\uBA54\uBAA8\uAC00 6\uC7A5 \uC774\uD558\uBA74 2~3\uAC1C). \uADF8\uB8F9 \uC774\uB984\uC740 \uD55C\uAD6D\uC5B4 12\uC790 \uC774\uB0B4\uB85C, \uB0B4\uC6A9\uC744 \uBCF4\uBA74 \uBC14\uB85C \uC54C \uC218 \uC788\uAC8C \uAD6C\uCCB4\uC801\uC73C\uB85C. \uD55C \uADF8\uB8F9\uC5D0 \uAC00\uB2A5\uD558\uBA74 2\uC7A5 \uC774\uC0C1, \uD55C \uC7A5\uC9DC\uB9AC \uADF8\uB8F9\uC740 \uC815\uB9D0 \uB3D9\uB5A8\uC5B4\uC9C4 \uACBD\uC6B0\uB9CC. "\uAE30\uD0C0"\uB294 \uB418\uB3C4\uB85D \uC4F0\uC9C0 \uB9D0 \uAC83. \uBAA8\uB4E0 \uBC88\uD638\uB97C \uC815\uD655\uD788 \uD55C \uBC88\uC529 \uB123\uAE30.
JSON \uD55C \uAC1C\uB9CC \uB2F5\uD558\uC138\uC694: {"groups":[{"name":"\uADF8\uB8F9 \uC774\uB984","items":[\uBC88\uD638, ...]}]}

[\uBAA9\uB85D]
${nu()}`)).groups||[]).filter(i=>i&&typeof i.name=="string"&&Array.isArray(i.items)).map(i=>`${i.name.replace(/[:：\n]/g," ").trim().slice(0,16)}: ${i.items.filter(s=>Number.isInteger(s)).join(", ")}`).join(`
`);if(!Cl(e))throw new Error("empty");return e}catch(n){return console.warn(n),bt(ms(n)+`
\uD0A4\uC6CC\uB4DC \uADDC\uCE59\uC73C\uB85C \uB300\uC2E0 \uBD84\uB958\uD588\uC5B4\uC694`),Nh()}}y("planAuto").addEventListener("click",()=>{y("mPlan").classList.remove("on"),Gi>0?(Ol=null,y("collabSay").textContent=`\uC9C0\uAE08 ${Gi}\uBA85\uC774 \uD568\uAED8 \uBCF4\uACE0 \uC788\uC5B4\uC694. \uC774 \uCE74\uD14C\uACE0\uB9AC \uBD84\uB958\uB97C \uAC19\uC774 \uC801\uC6A9\uD560\uAE4C\uC694?`,y("mCollab").classList.add("on")):Fl(null,!1)});async function Fl(n,t){cn&&bt("\u{1F916} Claude\uAC00 \uBD84\uB958\uD558\uB294 \uC911\u2026");let e=n?await lM(n):await NM();if(await Rl(e,cn?"Claude":"AI")&&t&&on){let s={};dt.forEach(r=>{r.g>=0&&(s[r.id]=r.g)}),on.emit("plan",{names:wt.map(r=>r.name),assign:s}).catch(()=>{}),bt("\u{1F465} \uD568\uAED8 \uBCF4\uB294 \uBD84\uB4E4\uC5D0\uAC8C \uBD84\uB958\uB97C \uC81C\uC548\uD588\uC5B4\uC694")}}y("collabAll").addEventListener("click",()=>{y("mCollab").classList.remove("on"),Fl(Ol,!0)});y("collabMe").addEventListener("click",()=>{y("mCollab").classList.remove("on"),Fl(Ol,!1)});y("planCopilot").addEventListener("click",async()=>{let n=an.map(e=>e.trim()).filter(Boolean),t=Qh(y("hint").value.trim(),n);try{await navigator.clipboard.writeText(t),bt(`\u{1F4CB} \uBCF5\uC0AC\uD588\uC5B4\uC694. Copilot\uC5D0 \uBD99\uC5EC \uB123\uACE0
\uB2F5\uBCC0\uC744 \uC544\uB798 \uCC3D\uC5D0 \uBD99\uC5EC \uC8FC\uC138\uC694`)}catch{y("outTxt").value=t,y("mOut").classList.add("on")}y("mPlan").classList.remove("on"),y("mIn").classList.add("on")});y("scatterBtn").addEventListener("click",Pl);document.querySelectorAll("#styleRow button").forEach(n=>n.addEventListener("click",()=>{Lh=+n.dataset.d,document.querySelectorAll("#styleRow button").forEach(t=>t.classList.toggle("on",t===n))}));y("puffBtn").addEventListener("click",()=>Fp(!Ks));var DM=["\uD68C\uC758\uB85D\uC5D0\uC11C \uC561\uC158\uC544\uC774\uD15C \uBF51\uC544 \uBA54\uC77C \uBCF4\uB0B4\uAE30","\uD300\uC988 \uCC44\uD305 \uB193\uCE5C \uAC83 \uC694\uC57D","\uC5D1\uC140 \uD53C\uBC97 \uC5C6\uC774 \uC9C8\uBB38\uC73C\uB85C \uBD84\uC11D","PPT \uB514\uC790\uC778 \uD55C \uBC88\uC5D0 \uC815\uB9AC","\uCD9C\uC7A5 \uC77C\uC815\uD45C \uC790\uB3D9 \uC791\uC131","\uC2E0\uC785 \uAD50\uC721 FAQ \uBD07","\uBCF4\uACE0\uC11C \uC624\uD0C8\uC790 \uAC80\uC218","\uACE0\uAC1D \uBB38\uC758 \uB2F5\uBCC0 \uCD08\uC548","\uC8FC\uAC04 \uB9E4\uCD9C \uCC28\uD2B8 \uC790\uB3D9 \uC0DD\uC131","\uC601\uBB38 \uBA54\uC77C \uBC88\uC5ED","\uC810\uC2EC \uBA54\uB274 \uCD94\uCC9C","\uC544\uC774\uB514\uC5B4 \uBE0C\uB808\uC778\uC2A4\uD1A0\uBC0D \uD30C\uD2B8\uB108"];y("sampleBtn").addEventListener("click",()=>CM()?gm():mm());var Th=0;y("resetBtn").addEventListener("click",()=>{let n=performance.now();if(n-Th>3e3){Th=n,bt("\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uC804\uBD80 \uC9C0\uC6B0\uACE0 \uCC98\uC74C \uC608\uC2DC\uB85C \uB3CC\uC544\uAC00\uC694");return}Th=0,dt=[],wt=[],te=[],ie=null,le(),Up.forEach(t=>ps(t,null,!0)),dt.forEach((t,e)=>{t.id=e+1}),le(),ee(),bt("\uCC98\uC74C \uC0C1\uD0DC\uB85C \uB418\uB3CC\uB838\uC5B4\uC694")});y("ungroup").addEventListener("click",()=>{y("mIn").classList.remove("on"),Pl()});y("csvBtn").addEventListener("click",()=>{let n=s=>s.g>=0&&wt[s.g]?wt[s.g].name:"",e="\uFEFF"+[["\uBC88\uD638","\uC544\uC774\uB514\uC5B4","\uACF5\uAC10","\uADF8\uB8F9","\uC0AC\uC9C4"]].concat(dt.map(s=>[s.id,s.text,s.likes,n(s),s.img?"O":""])).map(s=>s.map(r=>`"${String(r).replace(/"/g,'""')}"`).join(",")).join(`\r
`),i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e],{type:"text/csv"})),i.download=`copilot-idea-wall-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(i),i.click(),i.remove()});function bt(n){let t=y("toast");t.textContent=n,t.classList.add("on"),clearTimeout(bt.t),bt.t=setTimeout(()=>t.classList.remove("on"),1600)}function xu(n,t){for(let e=0;e<6;e++){let i=document.createElement("div");i.className="heart",i.textContent="\u{1F496}",i.style.left=n+(Math.random()*80-40)+"px",i.style.top=t+(Math.random()*40-20)+"px",i.style.animationDelay=e*60+"ms",document.body.appendChild(i),setTimeout(()=>i.remove(),1500)}}var Pp=new Map;function vm(n){ne&&ne.squish(n);let t=performance.now(),e=(Pp.get(n)||[]).filter(i=>t-i<900);e.push(t),Pp.set(n,e)}var bl=null;function jr(n){let t=ie;ie=n,[t,n].forEach(e=>{let i=Ne(e);i&&Cn(i)}),nn(),clearTimeout(fs),fs=setTimeout(ln,6e5),clearTimeout(jr.t),jr.t=setTimeout(()=>{let e=re.get(n),i=y("cardBar");if(ie!==n||!e||!i.classList.contains("on"))return;let s=e.getBoundingClientRect(),r=i.getBoundingClientRect();s.right<r.left||s.left>r.right||s.bottom<r.top||s.top>r.bottom||(r.width>innerWidth*.7?vl(0,Math.min(0,r.top-46-s.bottom)):vl(Math.min(0,r.left-18-s.right),0))},600)}var Tn=document.createElement("div");Tn.id="sel";Tn.innerHTML='<i data-hc="tgrid" class="tg" title="\uB04C\uC5B4\uC11C \uD589\xB7\uC5F4 \uB298\uB9AC\uAE30">\uFF0B</i><i data-hc="nw" class="nw"></i><i data-hc="ne" class="ne"></i><i data-hc="sw" class="sw"></i><i data-hc="se" class="se"></i><b></b><i data-hc="rot" class="rot">\u21BB</i>';ue.appendChild(Tn);function ym(){let n=Ne(ie),t=re.get(ie);if(!n||!t){Tn.classList.remove("on");return}let e=n.s||1;Tn.classList.add("on"),Tn.classList.toggle("tbl",n.k==="table"),Tn.style.left=n.x*100+"%",Tn.style.top=n.y*100+"%",Tn.style.width=t.offsetWidth*e+12+"px",Tn.style.height=t.offsetHeight*e+12+"px",Tn.style.transform=`translate(-50%,-50%) rotate(${+n.r||0}deg)`}function vu(n){dt=dt.filter(t=>t.id!==n),te=te.filter(t=>t.id!==n),ie===n&&ln(),le(),ee(),bt("\u{1F5D1} \uC0AD\uC81C\uD588\uC5B4\uC694")}addEventListener("keydown",n=>{(n.key==="Delete"||n.key==="Backspace")&&ie!=null&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||"")&&(n.preventDefault(),vu(ie))});function Mm(n){let t=Ne(n);if(t){if(t.k)return im(n);bl=n,ln(),_m(),y("txt").value=t.text||"",ei.set(t.text||""),bt("\uB0B4\uC6A9\uC744 \uACE0\uCE58\uACE0 \u{1F4CC} \uBD99\uC774\uAE30\uB97C \uB204\uB974\uC138\uC694")}}(()=>{let n=y("pColors");Hi.forEach((e,i)=>{let s=document.createElement("button");s.dataset.hk="",s.dataset.c=i,s.style.background=e,s.title="\uC0C9 \uBC14\uAFB8\uAE30",n.appendChild(s)});let t=y("pDesigns");["\uD3EC\uC2A4\uD2B8\uC787","\uD14C\uC774\uD504","\uB9D0\uD48D\uC120","\uC904\uB178\uD2B8","\uAF2C\uB9AC\uD45C","\uD2F0\uCF13"].forEach((e,i)=>{let s=document.createElement("button");s.dataset.hk="",s.dataset.d=i,s.textContent=e,t.appendChild(s)})})();function Sm(){let n=Ne(ie);n&&(y("cardBar").dataset.k=n.k||"note",document.activeElement!==y("pRot")&&(y("pRot").value=Math.round(+n.r||0)),document.activeElement!==y("pSize")&&(y("pSize").value=Math.round((n.s||1)*100)),y("pRotV").textContent=Math.round(+n.r||0)+"\xB0",y("pSizeV").textContent=Math.round((n.s||1)*100)+"%",y("pTitle").textContent=n.k?{shape:"\uB3C4\uD615",text:"\uAE00",table:"\uD45C",sticker:"\uC2A4\uD2F0\uCEE4"}[n.k]:(n.text||"\uC0AC\uC9C4 \uBA54\uBAA8").slice(0,14),y("pColors").querySelectorAll("button").forEach(t=>t.classList.toggle("on",+t.dataset.c===n.c)),y("pDesigns").querySelectorAll("button").forEach(t=>t.classList.toggle("on",+t.dataset.d===(n.d??n.id)%Xr.length)))}var bm=n=>t=>{let e=Ne(ie),i=re.get(ie);!e||!i||(n(e,+t.target.value),i.style.setProperty("--s",e.s||1),i.style.setProperty("--r",(e.r||0)+"deg"),ym(),Sm())};y("pRot").addEventListener("input",bm((n,t)=>{n.r=t}));y("pSize").addEventListener("input",bm((n,t)=>{n.s=Yt(t/100,.4,3)}));var wm=()=>{let n=Ne(ie);n&&(ni(n)||Vi(),Cn(n),ee(),setTimeout(nn,320))};y("pRot").addEventListener("change",wm);y("pSize").addEventListener("change",wm);function nn(){ym(),Sm();let n=y("cardBar");if(!re.get(ie)){n.classList.remove("on");return}n.classList.add("on")}function ln(){let n=Ne(ie);ie=null,n&&Cn(n),y("cardBar").classList.remove("on"),Tn.classList.remove("on")}y("cardBar").addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;let e=Ne(ie),i=re.get(ie);if(!e||!i)return ln();let s=t.dataset.op,r=i.getBoundingClientRect();if(clearTimeout(fs),fs=setTimeout(ln,6e5),s==="del"){vu(e.id);return}if(s==="close")return ln();if(s==="like"){Pm(i,r.left+r.width/2,r.top+r.height/2);return}if(s==="edit"){Mm(e.id);return}if(t.dataset.c!=null&&(e.c=+t.dataset.c),t.dataset.d!=null&&(e.d=+t.dataset.d),t.dataset.n){let[a,o]={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]}[t.dataset.n],l=16/jt;e.x=Yt(e.x+a*l/ue.offsetWidth,-.97,1.97),e.y=Yt(e.y+o*l/ue.offsetHeight,-.95,1.95)}if(s==="front"){ue.appendChild(i);return}if(s==="dup"){lm(e);return}if(t.dataset.re&&!e.k&&(e.re=e.re||{},e.re[t.dataset.re]=Math.min((e.re[t.dataset.re]||0)+1,999),xu(r.left+r.width/2,r.top+r.height/2)),e.k==="table"&&/^(row|col)/.test(s||"")){let a=e.rows,o=e.cols,l=(u,f)=>e.cells[u*o+f]||"",c=a,d=o;s==="rowAdd"&&(c=Math.min(a+1,12)),s==="rowDel"&&(c=Math.max(a-1,1)),s==="colAdd"&&(d=Math.min(o+1,8)),s==="colDel"&&(d=Math.max(o-1,1));let h=[];for(let u=0;u<c;u++)for(let f=0;f<d;f++)h.push(u<a&&f<o?l(u,f):"");e.rows=c,e.cols=d,e.cells=h}if(s==="icon"){TM(e.id);return}s==="rotL"&&(e.r=(+e.r||0)-15),s==="rotR"&&(e.r=(+e.r||0)+15),s==="big"&&(e.s=Yt((e.s||1)*1.15,.4,3)),s==="small"&&(e.s=Yt((e.s||1)/1.15,.4,3)),s==="big"&&!ni(e)&&Vi(),Cn(e),ee(),setTimeout(nn,60),setTimeout(nn,320)});function Em(n,t){let e=wt[n];e&&(t==="color"?(e.c=((e.c??n)+1)%ds.length,le(),ee()):t==="del"?(dt.forEach(i=>{i.g===n?(i.g=-1,i.s=1):i.g>n&&i.g--}),wt.splice(n,1),le(),ee(),bt(`'${e.name}' \uC601\uC5ED\uC744 \uC9C0\uC6E0\uC5B4\uC694 (\uD3EC\uC2A4\uD2B8\uC787\uC740 \uB0A8\uC544 \uC788\uC5B4\uC694)`)):t==="rename"&&(wl=n,y("nameIn").value=e.name,y("mName").classList.add("on"),setTimeout(()=>{y("nameIn").focus(),y("nameIn").select()},50)))}var wl=-1,Tm=-1;function Vh(n,t){Tm=n;let e=y("zoneBar");e.classList.add("on");let i=t.getBoundingClientRect(),s=e.offsetWidth;e.style.left=Yt(i.right-s,6,innerWidth-s-6)+"px",e.style.top=i.bottom+8+"px",clearTimeout(Vh.t),Vh.t=setTimeout(()=>e.classList.remove("on"),8e3)}y("zoneBar").addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;let e=t.dataset.z;e!=="color"&&y("zoneBar").classList.remove("on"),e!=="close"&&Em(Tm,e)});y("nameOk").addEventListener("click",()=>{let n=wt[wl],t=y("nameIn").value.trim();wl===-2&&t?Nl(t.slice(0,16)):n&&t&&(n.name=t.slice(0,16),le(),ee()),y("mName").classList.remove("on")});y("nameIn").addEventListener("keydown",n=>{n.key==="Enter"&&y("nameOk").click()});y("nameCancel").addEventListener("click",()=>y("mName").classList.remove("on"));ue.addEventListener("click",n=>{let t=n.target.closest(".zb");t&&Vh(+t.closest(".zone").dataset.gi,t)});var xi=null,ol={id:null,t:0};function Am(n){return n.closest(".zb, .zin, .editing")?null:n.closest("[data-hc]")||n.closest(".card")||n.closest("[data-hz]")}function Cm(n,t,e,i){if(n.dataset.hc){let l=Ne(ie),c=ue.getBoundingClientRect();if(!l)return null;let d=c.left+l.x*c.width,h=c.top+l.y*c.height;if(clearTimeout(fs),n.dataset.hc==="tgrid"){let u=re.get(l.id);return{kind:"tgrid",it:l,x0:t,y0:e,r0:l.rows,c0:l.cols,cells0:l.cells.slice(),cw:u.offsetWidth/l.cols*(l.s||1)*jt,rh:u.offsetHeight/l.rows*(l.s||1)*jt,w0:u.offsetWidth,h0:u.offsetHeight,px:l.x,py:l.y}}return{kind:n.dataset.hc==="rot"?"crot":"csize",it:l,cx:d,cy:h,d0:Math.hypot(t-d,e-h)||1,s0:l.s||1,a0:Math.atan2(e-h,t-d),r0:+l.r||0}}if(n.classList.contains("card"))return vm(+n.dataset.id),UM(n,t,e);let s=n.closest(".zone"),r=+s.dataset.gi,a=wt[r],o=ue.getBoundingClientRect();return{kind:{resize:"zresize",resizeX:"zresizeX",resizeY:"zresizeY"}[n.dataset.hz]||"zmove",onName:!!(i&&i.closest(".zn")),gi:r,el:s,x0:t,y0:e,r0:{...a.rect},wr:o,cards:dt.filter(l=>l.g===r).map(l=>({i:l,x:l.x,y:l.y}))}}ue.addEventListener("pointerdown",n=>{let t=Am(n.target);t&&(xi=Cm(t,n.clientX,n.clientY,n.target))});addEventListener("pointermove",n=>{xi&&Rm(xi,n.clientX,n.clientY)});addEventListener("pointerup",()=>{xi&&(El(xi),xi=null)});function UM(n,t,e){let i=n.getBoundingClientRect();return n.classList.add("grab"),{kind:"card",el:n,id:+n.dataset.id,x0:t,y0:e,dx:t-(i.left+i.width/2),dy:e-(i.top+i.height/2)}}function Rm(n,t,e){if(n.kind==="tgrid"){let r=n.it,a=Yt(n.c0+Math.round((t-n.x0)/n.cw),1,8),o=Yt(n.r0+Math.round((e-n.y0)/n.rh),1,12);if(a===r.cols&&o===r.rows)return;let l=[];for(let d=0;d<o;d++)for(let h=0;h<a;h++)l.push(d<n.r0&&h<n.c0&&n.cells0[d*n.c0+h]||"");r.rows=o,r.cols=a,r.cells=l;let c=yi(r);c.style.transition="none",r.x=n.px+(c.offsetWidth-n.w0)/2*(r.s||1)/ue.offsetWidth,r.y=n.py+(c.offsetHeight-n.h0)/2*(r.s||1)/ue.offsetHeight,c.style.left=r.x*100+"%",c.style.top=r.y*100+"%",nn();return}if(n.kind==="csize"||n.kind==="crot"){let r=n.it,a=re.get(r.id);if(!a)return;if(n.kind==="csize")r.s=Yt(n.s0*Math.hypot(t-n.cx,e-n.cy)/n.d0,.4,3);else{let o=n.r0+(Math.atan2(e-n.cy,t-n.cx)-n.a0)*180/Math.PI;o=(o%360+540)%360-180;for(let l of[0,90,-90,180,-180])Math.abs(o-l)<5&&(o=l);r.r=Math.round(o)}a.style.transition="none",a.style.setProperty("--s",r.s||1),a.style.setProperty("--r",(r.r||0)+"deg"),nn();return}if(n.kind!=="card"){let r=wt[n.gi];if(!r)return;let a=(t-n.x0)/n.wr.width,o=(e-n.y0)/n.wr.height;n.kind==="zmove"?(r.rect.x=Yt(n.r0.x+a,-1,2-r.rect.w),r.rect.y=Yt(n.r0.y+o,-1,2-r.rect.h),n.cards.forEach(l=>{l.i.x=l.x+(r.rect.x-n.r0.x),l.i.y=l.y+(r.rect.y-n.r0.y);let c=re.get(l.i.id);c&&(c.style.transition="none",c.style.left=l.i.x*100+"%",c.style.top=l.i.y*100+"%")})):(n.kind!=="zresizeY"&&(r.rect.w=Yt(n.r0.w+a,.12,2-r.rect.x)),n.kind!=="zresizeX"&&(r.rect.h=Yt(n.r0.h+o,.16,2-r.rect.y))),Math.hypot(t-n.x0,e-n.y0)>6&&(n.moved=!0),n.el.style.left=r.rect.x*100+"%",n.el.style.top=r.rect.y*100+"%",n.el.style.width=r.rect.w*100+"%",n.el.style.height=r.rect.h*100+"%",n.el.classList.add("zgrab");return}let i=ue.getBoundingClientRect(),s=Ne(n.id);s&&(!n.moved&&Math.hypot(t-n.x0,e-n.y0)<14||(s.x=Yt((t-n.dx-i.left)/i.width,-.97,1.97),s.y=Yt((e-n.dy-i.top)/i.height,-.95,1.95),n.el.style.left=s.x*100+"%",n.el.style.top=s.y*100+"%",n.moved=!0,ie===n.id&&nn()))}function El(n){if(n.kind==="tgrid"){let e=re.get(n.it.id);e&&(e.style.transition=""),ee(),nn(),bt(`\uD45C ${n.it.rows}\uD589 \xD7 ${n.it.cols}\uC5F4`);return}if(n.kind==="csize"||n.kind==="crot"){let e=re.get(n.it.id);if(e&&(e.style.transition=""),!ni(n.it))if(!wt.length)Vi();else{let i=[n.it];dt.filter(s=>s!==n.it&&s.g===n.it.g).forEach(s=>{ni(s,i),i.push(s)})}Cn(n.it),ee(),nn(),setTimeout(nn,320),clearTimeout(fs),fs=setTimeout(ln,6e5);return}if(n.kind!=="card"){n.el.classList.remove("zgrab"),n.cards.forEach(e=>{let i=re.get(e.i.id);i&&(i.style.transition="")}),n.kind!=="zmove"?ki(n.gi):!n.moved&&n.onName&&Em(n.gi,"rename"),ee();return}if(n.el.classList.remove("grab"),!n.moved){let e=performance.now();if(ol.id===n.id&&e-ol.t<500)ol={id:null,t:0},Mm(n.id);else{ol={id:n.id,t:e};let i=Ne(n.id);i&&i.k==="comment"?rm(n.id):ie!==n.id&&jr(n.id)}return}let t=Ne(n.id);if(t&&!t.k&&wt.length&&n.moved){let e=wt.findIndex(s=>s.rect&&t.x>=s.rect.x&&t.x<=s.rect.x+s.rect.w&&t.y>=s.rect.y&&t.y<=s.rect.y+s.rect.h),i=t.g;e!==i&&(t.g=e,e>=0?(bt(`\u2192 ${wt[e].name}`),ml(880),ki(e)):t.s=1,le(),i>=0&&ki(i))}t&&(ni(t)||Vi(),ie===t.id&&setTimeout(nn,320)),ee()}function Pm(n,t,e){let i=dt.find(s=>s.id===+n.dataset.id);i&&(i.likes++,Cn(i),ee(),xu(t,e),bt(`\u{1F496} \uACF5\uAC10 +1 (#${i.id})`))}var jn=null,Tl=!0,pl=null,vi="-",Ah=0,Ch=0,Ip=0,Wh=0,Lp=0,Rh=0,Np=!1;async function OM(){window.__HAND_MODEL_B64GZ||await new Promise((o,l)=>{let c=document.createElement("script");c.src=yh(vh.handModelJs),c.onload=o,c.onerror=l,document.head.appendChild(c)});let n=Uint8Array.from(atob(window.__HAND_MODEL_B64GZ),o=>o.charCodeAt(0)),t=new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),e=window.__AR_EMBED__?await window.__AR_EMBED__():null,i=await(e?import(e.bundle):import(yh(vh.visionBundle))),s=e?{wasmLoaderPath:e.wasmLoader,wasmBinaryPath:e.wasmBinary}:await i.FilesetResolver.forVisionTasks(yh(vh.wasmBase)),r=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,a=o=>i.HandLandmarker.createFromOptions(s,{baseOptions:{modelAssetBuffer:t,delegate:o},runningMode:"VIDEO",numHands:4,minHandDetectionConfidence:.45,minHandPresenceConfidence:.45,minTrackingConfidence:.45});if(pl=a,r)jn=await a("CPU"),vi="CPU";else try{jn=await a("GPU"),vi="GPU"}catch{jn=await a("CPU"),vi="CPU"}}async function Im(n){if(!pl)return;let t=n||(vi==="GPU"?"CPU":"GPU");try{let e=jn;jn=null,e&&e.close(),jn=await pl(t),vi=t,bt(`\uC5D4\uC9C4: ${t}`)}catch(e){console.error(e),bt(`${t} \uC5D4\uC9C4\uC744 \uC4F8 \uC218 \uC5C6\uC5B4\uC694`),jn||(jn=await pl("CPU"),vi="CPU")}}var us="user";async function Xh(){Ie.srcObject&&Ie.srcObject.getTracks().forEach(e=>e.stop());let n=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:us},width:{ideal:1280},height:{ideal:720}},audio:!1});Ie.srcObject=n,await Ie.play();let t=n.getVideoTracks()[0].getSettings().facingMode;Tl=t?t!=="environment":us==="user",Ie.style.transform=Tl?"scaleX(-1)":"none"}var ll=.12;function FM(n,t){let e=Yt((n-ll)/(1-ll*2),0,1),i=Yt((t-ll)/(1-ll*2),0,1);return Tl&&(e=1-e),{x:e*innerWidth,y:i*innerHeight}}var BM=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],kM=["#3ddc97","#59b8ff","#ffd166","#ff8fab"];function zM(n,t){let e=y("bones"),i=e.getBoundingClientRect(),s=Math.min(devicePixelRatio,2);e.width!==Math.round(i.width*s)&&(e.width=Math.round(i.width*s),e.height=Math.round(i.height*s));let r=e.getContext("2d");r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,i.width,i.height);let a=Ie.videoWidth||1,o=Ie.videoHeight||1,l=Math.max(i.width/a,i.height/o),c=(i.width-a*l)/2,d=(i.height-o*l)/2,h=u=>({x:Tl?i.width-(c+u.x*a*l):c+u.x*a*l,y:d+u.y*o*l});n.forEach((u,f)=>{let _=u.map(h);r.strokeStyle=kM[f%4],r.lineWidth=2.5,r.beginPath(),BM.forEach(([m,p])=>{r.moveTo(_[m].x,_[m].y),r.lineTo(_[p].x,_[p].y)}),r.stroke(),r.fillStyle="#fff",_.forEach(m=>{r.beginPath(),r.arc(m.x,m.y,2.6,0,7),r.fill()});let M={x:(_[4].x+_[8].x)/2,y:(_[4].y+_[8].y)/2};r.fillStyle=t[f]?"#ffd166":"rgba(255,255,255,.4)",r.beginPath(),r.arc(M.x,M.y,t[f]?7:5,0,7),r.fill()})}var Gr=document.createElement("canvas"),Ph=Gr.getContext("2d"),gi=0,qh=0,Yh=0,Hr=0,Vr=0;function GM(){let n=Ie.videoWidth,t=Ie.videoHeight,e=Math.min(1,640/Math.max(n,t));return Hr=n*e,Vr=t*e,gi=Math.round(Math.max(Hr,Vr)),Gr.width!==gi&&(Gr.width=Gr.height=gi),qh=(gi-Hr)/2,Yh=(gi-Vr)/2,Ph.fillStyle="#000",Ph.fillRect(0,0,gi,gi),Ph.drawImage(Ie,qh,Yh,Hr,Vr),Gr}function HM(n){return(n.landmarks||[]).forEach(t=>t.forEach(e=>{e.x=(e.x*gi-qh)/Hr,e.y=(e.y*gi-Yh)/Vr})),n}var Al=class{constructor(t=1.5,e=.05){this.mc=t,this.b=e,this.x=null,this.dx=0,this.t=0}a(t,e){return 1/(1+1/(2*Math.PI*t)/e)}f(t,e){if(this.x===null)return this.x=t,this.t=e,t;let i=Math.max((e-this.t)/1e3,.001);return this.t=e,this.dx+=this.a(1,i)*((t-this.x)/i-this.dx),this.x+=this.a(this.mc+this.b*Math.abs(this.dx),i)*(t-this.x),this.x}reset(){this.x=null}},Kn={},VM=n=>Kn[n]||(Kn[n]={fx:new Al,fy:new Al,pinch:!1,drag:null,hov:null,lastPress:0,hist:[],dT:null,dStart:0,dX:0,dY:0}),WM=1e3,XM=700,cl=0,Dp=0,Ih=0,En=[];function Lm(n,t){let e=n.landmarks||[],i=new Set,s=[],r=[];Ap.length=0,Wh=e.length,e.length&&(Lp=t),Rh||(Rh=t),e.forEach((l,c)=>{let d=n.handedness?.[c]?.[0]?.categoryName||"H";i.has(d)&&(d+=c),i.add(d);let h=VM(d),u=l.map(g=>FM(g.x,g.y)),f=rl(u[0],u[9])||1;s.push({p:u,size:f});let _=rl(u[4],u[8])/f,M=h.pinch;h.pinch=M?_<.55:_<.38,r.push(h.pinch),Ap.push({x:(u[4].x+u[8].x)/2,y:(u[4].y+u[8].y)/2},{x:u[9].x,y:u[9].y});let m=h.fx.f((u[4].x+u[8].x)/2,t),p=h.fy.f((u[4].y+u[8].y)/2,t),S=y("c"+Math.min(c,3));for(S.style.display="block",S.style.transform=`translate(${m}px,${p}px)`,S.classList.toggle("pinch",h.pinch),h.hist.push({t,x:m,y:p});h.hist.length&&t-h.hist[0].t>400;)h.hist.shift();let C=(g,b)=>{let k=document.elementFromPoint(g,b);return k&&(k.closest("[data-hk]")||k.closest("[data-hc]")||k.closest(".card")||k.closest("[data-hz]"))},w=C(m,p);!h.drag&&h.hov!==w&&(h.hov&&h.hov.classList.remove("hov"),h.hov=w,w&&w.classList.add("hov"));let A=g=>{h.lastPress=t,g.classList.add("press"),setTimeout(()=>g.classList.remove("press"),160),g.click()};if(h.pinch&&!M){let g=h.hist.find(k=>t-k.t<=150)||{x:m,y:p},b=C(g.x,g.y)||w;b&&(b.classList.contains("card")||b.dataset.hz||b.dataset.hc)?h.drag=Cm(b,m,p):b&&t-h.lastPress>250?(A(b),h.dStart=t):!b&&wM(m,p)&&!document.body.classList.contains("writing")&&(h.pan={x:m,y:p,t})}h.cx=m,h.cy=p,h.pan&&!h.pinch&&(h.pan=null);let T=0;!h.pinch&&!h.drag&&w&&w.hasAttribute("data-hk")?((h.dT!==w||Math.hypot(m-h.dX,p-h.dY)>40)&&(h.dT=w,h.dStart=t,h.dX=m,h.dY=p),T=(t-h.dStart)/(w.classList.contains("k")?WM:XM),T>=1&&(A(w),h.dStart=t+400,T=0)):h.dT=null,S.style.setProperty("--p",Yt(T,0,1)),h.drag&&(h.pinch?Rm(h.drag,m,p):(El(h.drag),h.drag=null))});for(let l in Kn)if(!i.has(l)){let c=Kn[l];c.drag&&(El(c.drag),c.drag=null),c.pan=null,c.hov&&c.hov.classList.remove("hov"),c.hov=null,c.fx.reset(),c.fy.reset(),c.pinch=!1}for(let l=e.length;l<4;l++)y("c"+l).style.display="none";Object.values(Kn).forEach(l=>{l.pan&&t-l.pan.t<250&&(l.pan.x=l.cx,l.pan.y=l.cy)});let a=Object.values(Kn).filter(l=>l.pan&&t-l.pan.t>=250);if(a.length===1){let l=a[0];vl(l.cx-l.pan.x,l.cy-l.pan.y),l.pan.x=l.cx,l.pan.y=l.cy}else if(a.length>=2){let[l,c]=a,d=Math.hypot(l.pan.x-c.pan.x,l.pan.y-c.pan.y)||1,h=Math.hypot(l.cx-c.cx,l.cy-c.cy),u=pe.getBoundingClientRect();_s(Yt(h/d,.92,1.08),(l.cx+c.cx)/2-u.left,(l.cy+c.cy)/2-u.top),l.pan.x=l.cx,l.pan.y=l.cy,c.pan.x=c.cx,c.pan.y=c.cy}if(zM(e,r),!e.length&&!Np&&vi==="GPU"&&t-Math.max(Lp,Rh)>5e3&&(Np=!0,Im("CPU")),s.length===2&&!Object.values(Kn).some(l=>l.drag||l.pan)&&!document.body.classList.contains("writing")){let l=Math.abs(s[0].p[9].x-s[1].p[9].x)/innerWidth;for(En.push({t,d:l});En.length&&t-En[0].t>2200;)En.shift();let c=Math.max(...En.map(h=>h.d)),d=Math.min(...En.map(h=>h.d));t-Ih>5e3&&!zi&&(l<.16&&c>.42&&En.findIndex(h=>h.d===c)<En.length-2?(Ih=t,En.length=0,iu()):l>.55&&d<.2&&wt.length&&(Ih=t,En.length=0,Pl()))}else En.length=0;let o=null;for(let l=0;l<s.length;l++)for(let c=l+1;c<s.length;c++){let d=s[l].p,h=s[c].p,u=(s[l].size+s[c].size)/2,f=(d[8].y+h[8].y)/2,_=(d[4].y+h[4].y)/2;rl(d[8],h[8])<u*.8&&rl(d[4],h[4])<u*.8&&_>f+u*.3&&(o={x:(d[8].x+h[8].x+d[4].x+h[4].x)/4,y:(f+_)/2})}if(!o)cl=0;else if(Object.values(Kn).forEach(l=>{l.pan=null}),cl||(cl=t),t-cl>350&&t-Dp>1500){Dp=t;let l=null,c=260;re.forEach(d=>{let h=d.getBoundingClientRect(),u=Math.hypot(h.left+h.width/2-o.x,h.top+h.height/2-o.y);u<c&&(c=u,l=d)}),l?Pm(l,o.x,o.y):(xu(o.x,o.y),bt("\u{1FAF6} \uCE74\uB4DC \uC704\uC5D0\uC11C \uD558\uD2B8\uB97C \uB9CC\uB4E4\uC5B4 \uBCF4\uC138\uC694"))}}var $h=-1;function Nm(n){if(requestAnimationFrame(Nm),n-Ip>1e3){Ah=Ch,Ch=0,Ip=n;let t=y("statTxt");t&&(t.textContent=innerWidth<700?`${vi}\xB7${Ah}fps\xB7\uC190${Wh}`:`\uC5D4\uC9C4 ${vi} \xB7 ${Ah}fps \xB7 \uC190 ${Wh}\uAC1C`)}if(jn&&!window.__iwPause&&Ie.readyState>=2&&Ie.currentTime!==$h){$h=Ie.currentTime;try{Lm(HM(jn.detectForVideo(GM(),n)),n)}catch(t){console.error(t)}Ch++}}function qM(n){return!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia?`\uC774 \uD654\uBA74\uC5D0\uC11C\uB294 \uCE74\uBA54\uB77C\uB97C \uC4F8 \uC218 \uC5C6\uC5B4\uC694 (Claude \uC571 \uC548 \uBBF8\uB9AC\uBCF4\uAE30\xB7\uC544\uC774\uD3F0 \uD30C\uC77C \uC5F4\uAE30\uB294 \uCC28\uB2E8).
\u201C\uCE74\uBA54\uB77C \uC5C6\uC774\u201D\uB85C \uC2DC\uC791\uD558\uBA74 \uB9C8\uC6B0\uC2A4\xB7\uD130\uCE58\uB85C \uC4F8 \uC218 \uC788\uC5B4\uC694.`:n.name==="NotAllowedError"?"\uCE74\uBA54\uB77C \uAD8C\uD55C\uC774 \uAC70\uBD80\uB410\uC5B4\uC694. \uC8FC\uC18C\uCC3D \uC67C\uCABD\uC5D0\uC11C \uD5C8\uC6A9 \uD6C4 \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694.":n.name==="NotReadableError"?"\uB2E4\uB978 \uD504\uB85C\uADF8\uB7A8\uC774 \uCE74\uBA54\uB77C\uB97C \uC4F0\uACE0 \uC788\uC5B4\uC694.":"\uCE74\uBA54\uB77C\uB97C \uC5F4 \uC218 \uC5C6\uC5B4\uC694 ("+n.name+")"}function Dm(){nm(),y("start").style.display="none",le(),jh()}y("startBtn").addEventListener("click",async()=>{let n=y("startMsg");n.textContent="\uCE74\uBA54\uB77C\uB97C \uC5EC\uB294 \uC911\u2026";try{await Xh()}catch(t){n.textContent=qM(t);return}n.textContent="\uC190 \uC778\uC2DD \uBAA8\uB378 \uC900\uBE44 \uC911\u2026";try{await OM()}catch(t){console.error(t),n.textContent="\uC190 \uC778\uC2DD \uBAA8\uB378\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \u201C\uCE74\uBA54\uB77C \uC5C6\uC774\u201D\uB85C \uC2DC\uC791\uD560 \uC218 \uC788\uC5B4\uC694.";return}y("cam").classList.add("on"),document.body.classList.add("cam"),Dm(),requestAnimationFrame(Nm),y("mGuide").classList.add("on")});y("noCamBtn").addEventListener("click",Dm);y("engBtn").addEventListener("click",()=>Im());y("flipBtn").addEventListener("click",async()=>{let n=us;us=us==="user"?"environment":"user";try{await Xh(),Object.values(Kn).forEach(t=>{t.fx.reset(),t.fy.reset()}),$h=-1,bt(us==="user"?"\uC55E \uCE74\uBA54\uB77C":"\uB4A4 \uCE74\uBA54\uB77C")}catch{us=n;try{await Xh()}catch{}bt("\uCE74\uBA54\uB77C\uB97C \uBC14\uAFC0 \uC218 \uC5C6\uC5B4\uC694 (\uCE74\uBA54\uB77C\uAC00 \uD558\uB098\uBFD0\uC77C \uC218 \uC788\uC5B4\uC694)")}});y("sizeBtn").addEventListener("click",()=>{let n=y("cam").classList.toggle("big");y("sizeBtn").textContent=n?"\u2921":"\u2922"});PM();rM();le();Kh();mM();requestAnimationFrame(Bp);bM();kn();location.search.includes("debug")&&(window.__iw={get decos(){return te},addDeco:nr,undo:cu,redo:hu,get hist(){return{n:Te.length,i:be,labels:Te.map(n=>n.label)}},get board(){return Le},get fb(){return Qe},get view(){return{vz:jt,vx:tn,vy:en}},zoomAt:_s,fitAll:ta,resetView:cm,addZone:Nl,drawOne:Kr,localDraw:Gh,settle:ni,boxOf:Yr,onIdea:Yp,onPlan:$p,get others(){return Gi},organizeShow:Rl,localGroupText:Nh,scatter:Pl,proposeCats:Dh,classifyTo:Uh,addMany:Ul,runScan:_u,openPlan:iu,get planNames(){return an},setPuff:Fp,get puffMode(){return Ks},gHist:En,hands:Kn,stage:ne,addIdea:ps,iconFor:ch,tapCard:vm,get menuId(){return ie},processHands:Lm,hc:ei,applyGroups:aM,copilotPrompt:Qh,get ideas(){return dt},get groups(){return wt}});})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
