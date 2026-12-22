(()=>{var $2=Object.defineProperty;var K2=(s,t,e)=>t in s?$2(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Et=(s,t,e)=>K2(s,typeof t!="symbol"?t+"":t,e);function ns(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function n1(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var Wn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ho={duration:.5,overwrite:!1,delay:0},pu,un,Le,pi=1e8,ve=1/pi,ou=Math.PI*2,Q2=ou/4,j2=0,i1=Math.sqrt,tm=Math.cos,em=Math.sin,nn=function(t){return typeof t=="string"},Ve=function(t){return typeof t=="function"},ss=function(t){return typeof t=="number"},fl=function(t){return typeof t>"u"},zi=function(t){return typeof t=="object"},Hn=function(t){return t!==!1},mu=function(){return typeof window<"u"},nl=function(t){return Ve(t)||nn(t)},s1=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},vn=Array.isArray,nm=/random\([^)]+\)/g,im=/,\s*/g,Zf=/(?:-?\.?\d|\.)+/gi,gu=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ir=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,jh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,_u=/[+-]=-?[.\d]+/,sm=/[^,'"\[\]\s]+/gi,rm=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ne,Fi,au,xu,ti={},ol={},r1,o1=function(t){return(ol=Fr(t,ti))&&yn},pl=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Wo=function(t,e){return!e&&console.warn(t)},a1=function(t,e){return t&&(ti[t]=e)&&ol&&(ol[t]=e)||ti},Xo=function(){return 0},om={suppressEvents:!0,isStart:!0,kill:!1},il={suppressEvents:!0,kill:!1},am={suppressEvents:!0},vu={},Es=[],lu={},l1,Vn={},tu={},Jf=30,sl=[],yu="",Su=function(t){var e=t[0],n,i;if(zi(e)||Ve(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=sl.length;i--&&!sl[i].targetTest(e););n=sl[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Tu(t[i],n)))||t.splice(i,1);return t},As=function(t){return t._gsap||Su(mi(t))[0]._gsap},Mu=function(t,e,n){return(n=t[e])&&Ve(n)?t[e]():fl(n)&&t.getAttribute&&t.getAttribute(e)||n},Rn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ge=function(t){return Math.round(t*1e5)/1e5||0},De=function(t){return Math.round(t*1e7)/1e7||0},sr=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},lm=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},al=function(){var t=Es.length,e=Es.slice(0),n,i;for(lu={},Es.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},bu=function(t){return!!(t._initted||t._startAt||t.add)},c1=function(t,e,n,i){Es.length&&!un&&al(),t.render(e,n,i||!!(un&&e<0&&bu(t))),Es.length&&!un&&al()},h1=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(sm).length<2?e:nn(t)?t.trim():t},u1=function(t){return t},ei=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},cm=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Fr=function(t,e){for(var n in e)t[n]=e[n];return t},$f=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=zi(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},ll=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},ko=function(t){var e=t.parent||Ne,n=t.keyframes?cm(vn(t.keyframes)):ei;if(Hn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},hm=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},d1=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},ml=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},Cs=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},tr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},um=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},cu=function(t,e,n,i){return t._startAt&&(un?t._startAt.revert(il):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},dm=function s(t){return!t||t._ts&&s(t.parent)},Kf=function(t){return t._repeat?Br(t._tTime,t=t.duration()+t._rDelay)*t:0},Br=function(t,e){var n=Math.floor(t=De(t/e));return t&&n===t?n-1:n},cl=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},gl=function(t){return t._end=De(t._start+(t._tDur/Math.abs(t._ts||t._rts||ve)||0))},_l=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=De(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),gl(t),n._dirty||tr(n,t)),t},f1=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=cl(t.rawTime(),e),(!e._dur||Jo(0,e.totalDuration(),n)-e._tTime>ve)&&e.render(n,!0)),tr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-ve}},Bi=function(t,e,n,i){return e.parent&&Cs(e),e._start=De((ss(n)?n:!n&&hl(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Ne?fi(t,n,e):t._time)+e._delay),e._end=De(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),d1(t,e,"_first","_last",t._sort?"_start":0),hl(e)||(t._recent=e),i||f1(t,e),t._ts<0&&_l(t,t._tTime),t},p1=function(t,e){return(ti.ScrollTrigger||pl("scrollTrigger",e))&&ti.ScrollTrigger.create(e,t)},m1=function(t,e,n,i,r){if(Cu(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!un&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&l1!==Gn.frame)return Es.push(t),t._lazy=[r,i],1},fm=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},hl=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},pm=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&fm(t)&&!(!t._initted&&hl(t))||(t._ts<0||t._dp._ts<0)&&!hl(t))?0:1,a=t._rDelay,l=0,c,h,f;if(a&&t._repeat&&(l=Jo(0,t._tDur,e),h=Br(l,a),t._yoyo&&h&1&&(o=1-o),h!==Br(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||un||i||t._zTime===ve||!e&&t._zTime){if(!t._initted&&m1(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?ve:0),n||(n=e&&!f),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&cu(t,e,n,!0),t._onUpdate&&!n&&jn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&jn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Cs(t,1),!n&&!un&&(jn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},mm=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},zr=function(t,e,n,i){var r=t._repeat,o=De(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:De(o*(r+1)+t._rDelay*r):o,a>0&&!i&&_l(t,t._tTime=t._tDur*a),t.parent&&gl(t),n||tr(t.parent,t),t},Qf=function(t){return t instanceof xn?tr(t):zr(t,t._dur)},gm={_start:0,endTime:Xo,totalDuration:Xo},fi=function s(t,e,n){var i=t.labels,r=t._recent||gm,o=t.duration()>=pi?r.endTime(!1):t._dur,a,l,c;return nn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(vn(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Vo=function(t,e,n){var i=ss(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Hn(l.vars.inherit)&&l.parent;o.immediateRender=Hn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new qe(e[0],o,e[r+1])},Rs=function(t,e){return t||t===0?e(t):e},Jo=function(t,e,n){return n<t?t:n>e?e:n},dn=function(t,e){return!nn(t)||!(e=rm.exec(t))?"":e[1]},_m=function(t,e,n){return Rs(n,function(i){return Jo(t,e,i)})},hu=[].slice,g1=function(t,e){return t&&zi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&zi(t[0]))&&!t.nodeType&&t!==Fi},xm=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return nn(i)&&!e||g1(i,1)?(r=n).push.apply(r,mi(i)):n.push(i)})||n},mi=function(t,e,n){return Le&&!e&&Le.selector?Le.selector(t):nn(t)&&!n&&(au||!kr())?hu.call((e||xu).querySelectorAll(t),0):vn(t)?xm(t,n):g1(t)?hu.call(t,0):t?[t]:[]},uu=function(t){return t=mi(t)[0]||Wo("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return mi(e,n.querySelectorAll?n:n===t?Wo("Invalid scope")||xu.createElement("div"):t)}},_1=function(t){return t.sort(function(){return .5-Math.random()})},x1=function(t){if(Ve(t))return t;var e=zi(t)?t:{each:t},n=er(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,f=i;return nn(i)?h=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],f=i[1]),function(d,u,m){var x=(m||e).length,p=o[x],_,v,E,S,T,y,g,w,P;if(!p){if(P=e.grid==="auto"?0:(e.grid||[1,pi])[1],!P){for(g=-pi;g<(g=m[P++].getBoundingClientRect().left)&&P<x;);P<x&&P--}for(p=o[x]=[],_=l?Math.min(P,x)*h-.5:i%P,v=P===pi?0:l?x*f/P-.5:i/P|0,g=0,w=pi,y=0;y<x;y++)E=y%P-_,S=v-(y/P|0),p[y]=T=c?Math.abs(c==="y"?S:E):i1(E*E+S*S),T>g&&(g=T),T<w&&(w=T);i==="random"&&_1(p),p.max=g-w,p.min=w,p.v=x=(parseFloat(e.amount)||parseFloat(e.each)*(P>x?x-1:c?c==="y"?x/P:P:Math.max(P,x/P))||0)*(i==="edges"?-1:1),p.b=x<0?r-x:r,p.u=dn(e.amount||e.each)||0,n=n&&x<0?Im(n):n}return x=(p[d]-p.min)/p.max||0,De(p.b+(n?n(x):x)*p.v)+p.u}},du=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=De(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(ss(n)?0:dn(n))}},v1=function(t,e){var n=vn(t),i,r;return!n&&zi(t)&&(i=n=t.radius||pi,t.values?(t=mi(t.values),(r=!ss(t[0]))&&(i*=i)):t=du(t.increment)),Rs(e,n?Ve(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=pi,h=0,f=t.length,d,u;f--;)r?(d=t[f].x-a,u=t[f].y-l,d=d*d+u*u):d=Math.abs(t[f]-a),d<c&&(c=d,h=f);return h=!i||c<=i?t[h]:o,r||h===o||ss(o)?h:h+dn(o)}:du(t))},y1=function(t,e,n,i){return Rs(vn(t)?!e:n===!0?!!(n=0):!i,function(){return vn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},vm=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},ym=function(t,e){return function(n){return t(parseFloat(n))+(e||dn(n))}},Sm=function(t,e,n){return M1(t,e,0,1,n)},S1=function(t,e,n){return Rs(n,function(i){return t[~~e(i)]})},Mm=function s(t,e,n){var i=e-t;return vn(t)?S1(t,s(0,t.length),e):Rs(n,function(r){return(i+(r-t)%i)%i+t})},bm=function s(t,e,n){var i=e-t,r=i*2;return vn(t)?S1(t,s(0,t.length-1),e):Rs(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},Vr=function(t){return t.replace(nm,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(im);return y1(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},M1=function(t,e,n,i,r){var o=e-t,a=i-n;return Rs(r,function(l){return n+((l-t)/o*a||0)})},wm=function s(t,e,n,i){var r=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!r){var o=nn(t),a={},l,c,h,f,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(vn(t)&&!vn(e)){for(h=[],f=t.length,d=f-2,c=1;c<f;c++)h.push(s(t[c-1],t[c]));f--,r=function(m){m*=f;var x=Math.min(d,~~m);return h[x](m-x)},n=e}else i||(t=Fr(vn(t)?[]:{},t));if(!h){for(l in e)Eu.call(a,t,l,"get",e[l]);r=function(m){return Iu(m,a)||(o?t.p:t)}}}return Rs(n,r)},jf=function(t,e,n){var i=t.labels,r=pi,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},jn=function(t,e,n){var i=t.vars,r=i[e],o=Le,a=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&Es.length&&al(),a&&(Le=a),h=l?r.apply(c,l):r.call(c),Le=o,h},Bo=function(t){return Cs(t),t.scrollTrigger&&t.scrollTrigger.kill(!!un),t.progress()<1&&jn(t,"onInterrupt"),t},Or,b1=[],w1=function(t){if(t)if(t=!t.name&&t.default||t,mu()||t.headless){var e=t.name,n=Ve(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Xo,render:Iu,add:Eu,kill:Vm,modifier:km,rawVars:0},o={targetTest:0,get:0,getSetter:xl,aliases:{},register:0};if(kr(),t!==i){if(Vn[e])return;ei(i,ei(ll(t,r),o)),Fr(i.prototype,Fr(r,ll(t,o))),Vn[i.prop=e]=i,t.targetTest&&(sl.push(i),vu[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}a1(e,i),t.register&&t.register(yn,i,Pn)}else b1.push(t)},be=255,zo={aqua:[0,be,be],lime:[0,be,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,be],navy:[0,0,128],white:[be,be,be],olive:[128,128,0],yellow:[be,be,0],orange:[be,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[be,0,0],pink:[be,192,203],cyan:[0,be,be],transparent:[be,be,be,0]},eu=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*be+.5|0},T1=function(t,e,n){var i=t?ss(t)?[t>>16,t>>8&be,t&be]:0:zo.black,r,o,a,l,c,h,f,d,u,m;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),zo[t])i=zo[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&be,i&be,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&be,t&be]}else if(t.substr(0,3)==="hsl"){if(i=m=t.match(Zf),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=eu(l+1/3,r,o),i[1]=eu(l,r,o),i[2]=eu(l-1/3,r,o);else if(~t.indexOf("="))return i=t.match(gu),n&&i.length<4&&(i[3]=1),i}else i=t.match(Zf)||zo.transparent;i=i.map(Number)}return e&&!m&&(r=i[0]/be,o=i[1]/be,a=i[2]/be,f=Math.max(r,o,a),d=Math.min(r,o,a),h=(f+d)/2,f===d?l=c=0:(u=f-d,c=h>.5?u/(2-f-d):u/(f+d),l=f===r?(o-a)/u+(o<a?6:0):f===o?(a-r)/u+2:(r-o)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},E1=function(t){var e=[],n=[],i=-1;return t.split(is).forEach(function(r){var o=r.match(ir)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},t1=function(t,e,n){var i="",r=(t+i).match(is),o=e?"hsla(":"rgba(",a=0,l,c,h,f;if(!r)return t;if(r=r.map(function(d){return(d=T1(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=E1(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(is,"1").split(ir),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(is),f=c.length-1;a<f;a++)i+=c[a]+r[a];return i+c[f]},is=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in zo)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),Tm=/hsl[a]?\(/,wu=function(t){var e=t.join(" "),n;if(is.lastIndex=0,is.test(e))return n=Tm.test(e),t[1]=t1(t[1],n),t[0]=t1(t[0],n,E1(t[1])),!0},qo,Gn=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,h,f,d,u,m=function x(p){var _=s()-i,v=p===!0,E,S,T,y;if((_>t||_<0)&&(n+=_-e),i+=_,T=i-n,E=T-o,(E>0||v)&&(y=++f.frame,d=T-f.time*1e3,f.time=T=T/1e3,o+=E+(E>=r?0:r-E),S=1),v||(l=c(x)),S)for(u=0;u<a.length;u++)a[u](T,d,y,p)};return f={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){r1&&(!au&&mu()&&(Fi=au=window,xu=Fi.document||{},ti.gsap=yn,(Fi.gsapVersions||(Fi.gsapVersions=[])).push(yn.version),o1(ol||Fi.GreenSockGlobals||!Fi.gsap&&Fi||{}),b1.forEach(w1)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=h||function(p){return setTimeout(p,o-f.time*1e3+1|0)},qo=1,m(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),qo=0,c=Xo},lagSmoothing:function(p,_){t=p||1/0,e=Math.min(_||33,t)},fps:function(p){r=1e3/(p||240),o=f.time*1e3+r},add:function(p,_,v){var E=_?function(S,T,y,g){p(S,T,y,g),f.remove(E)}:p;return f.remove(p),a[v?"unshift":"push"](E),kr(),E},remove:function(p,_){~(_=a.indexOf(p))&&a.splice(_,1)&&u>=_&&u--},_listeners:a},f})(),kr=function(){return!qo&&Gn.wake()},oe={},Em=/^[\d.\-M][\d.\-,\s]/,Am=/["']/g,Cm=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(Am,"").trim():+c,i=l.substr(a+1).trim();return e},Rm=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Pm=function(t){var e=(t+"").split("("),n=oe[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Cm(e[1])]:Rm(t).split(",").map(h1)):oe._CE&&Em.test(t)?oe._CE("",t):n},Im=function(t){return function(e){return 1-t(1-e)}},er=function(t,e){return t&&(Ve(t)?t:oe[t]||Pm(t))||e},rr=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return Rn(t,function(a){oe[a]=ti[a]=r,oe[o=a.toLowerCase()]=n;for(var l in r)oe[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=oe[a+"."+l]=r[l]}),r},A1=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},nu=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/ou*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*em((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:A1(a);return r=ou/r,l.config=function(c,h){return s(t,c,h)},l},iu=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:A1(n);return i.config=function(r){return s(t,r)},i};Rn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;rr(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});oe.Linear.easeNone=oe.none=oe.Linear.easeIn;rr("Elastic",nu("in"),nu("out"),nu());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};rr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);rr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});rr("Circ",function(s){return-(i1(1-s*s)-1)});rr("Sine",function(s){return s===1?1:-tm(s*Q2)+1});rr("Back",iu("in"),iu("out"),iu());oe.SteppedEase=oe.steps=ti.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-ve;return function(a){return((i*Jo(0,o,a)|0)+r)*n}}};Ho.ease=oe["quad.out"];Rn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return yu+=s+","+s+"Params,"});var Tu=function(t,e){this.id=j2++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Mu,this.set=e?e.getSetter:xl},Yo=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,zr(this,+e.duration,1,1),this.data=e.data,Le&&(this._ctx=Le,Le.data.push(this)),qo||Gn.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,zr(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(kr(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(_l(this,n),!r._dp||r.parent||f1(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Bi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===ve||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),c1(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Kf(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Kf(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Br(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-ve?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?cl(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-ve?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Jo(-Math.abs(this._delay),a,r),i!==!1),gl(this),um(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{kr(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==ve,o;if(r)for(this._tTime-=ve,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+ve){r=!1;break}o=o._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=De(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Bi(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Hn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?cl(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=am);var i=un;return un=n,bu(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),un=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Qf(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Qf(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(fi(this,n),Hn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Hn(i)),this._dur||(this._zTime=-ve),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ve:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ve,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-ve)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Ve(n)?n:u1,l=function(){var h=i.then;i.then=null,r&&r(),Ve(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Bo(this)},s})();ei(Yo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ve,_prom:0,_ps:!1,_rts:1});var xn=(function(s){n1(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Hn(n.sortChildren),Ne&&Bi(n.parent||Ne,ns(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&p1(ns(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return Vo(0,arguments,this),this},e.from=function(i,r,o){return Vo(1,arguments,this),this},e.fromTo=function(i,r,o,a){return Vo(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,ko(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new qe(i,r,fi(this,o),1),this},e.call=function(i,r,o){return Bi(this,qe.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new qe(i,o,fi(this,l)),this},e.staggerFrom=function(i,r,o,a,l,c,h){return o.runBackwards=1,ko(o).immediateRender=Hn(o.immediateRender),this.staggerTo(i,r,o,a,l,c,h)},e.staggerFromTo=function(i,r,o,a,l,c,h,f){return a.startAt=o,ko(a).immediateRender=Hn(a.immediateRender),this.staggerTo(i,r,a,l,c,h,f)},e.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:De(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,u,m,x,p,_,v,E,S,T,y,g;if(this!==Ne&&h>l&&i>=0&&(h=l),h!==this._tTime||o||f){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,S=this._start,E=this._ts,_=!E,f&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(y=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,o);if(d=De(h%p),h===l?(x=this._repeat,d=c):(T=De(h/p),x=~~T,x&&x===T&&(d=c,x--),d>c&&(d=c)),T=Br(this._tTime,p),!a&&this._tTime&&T!==x&&this._tTime-T*p-this._dur<=0&&(T=x),y&&x&1&&(d=c-d,g=1),x!==T&&!this._lock){var w=y&&T&1,P=w===(y&&x&1);if(x<T&&(w=!w),a=w?0:h%c?c:h,this._lock=1,this.render(a||(g?0:De(x*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&jn(this,"onRepeat"),this.vars.repeatRefresh&&!g&&(this.invalidate()._lock=1,T=x),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=w?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!g&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=mm(this,De(a),De(d)),v&&(h-=d-(d=v._start))),this._tTime=h,this._time=d,this._act=!!E,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!r&&!T&&(jn(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(u=this._first;u;){if(m=u._next,(u._act||d>=u._start)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(d-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(d-u._start)*u._ts,r,o),d!==this._time||!this._ts&&!_){v=0,m&&(h+=this._zTime=-ve);break}}u=m}else{u=this._last;for(var A=i<0?i:d;u;){if(m=u._prev,(u._act||A<=u._end)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(A-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(A-u._start)*u._ts,r,o||un&&bu(u)),d!==this._time||!this._ts&&!_){v=0,m&&(h+=this._zTime=A?-ve:ve);break}}u=m}}if(v&&!r&&(this.pause(),v.render(d>=a?0:-ve)._zTime=d>=a?1:-1,this._ts))return this._start=S,gl(this),this.render(i,r,o);this._onUpdate&&!r&&jn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(S===this._start||Math.abs(E)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Cs(this,1),!r&&!(i<0&&!a)&&(h||a||!l)&&(jn(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(ss(r)||(r=fi(this,r,i)),!(i instanceof Yo)){if(vn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(nn(i))return this.addLabel(i,r);if(Ve(i))i=qe.delayedCall(0,i);else return this}return this!==i?Bi(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-pi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof qe?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return nn(i)?this.removeLabel(i):Ve(i)?this.killTweensOf(i):(i.parent===this&&ml(this,i),i===this._recent&&(this._recent=this._last),tr(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=De(Gn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=fi(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=qe.delayedCall(0,r||Xo,o);return a.data="isPause",this._hasPause=1,Bi(this,a,fi(this,i))},e.removePause=function(i){var r=this._first;for(i=fi(this,i);r;)r._start===i&&r.data==="isPause"&&Cs(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Ts!==a[l]&&a[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=mi(i),l=this._first,c=ss(r),h;l;)l instanceof qe?lm(l._targets,a)&&(c?(!Ts||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=fi(o,i),l=r,c=l.startAt,h=l.onStart,f=l.onStartParams,d=l.immediateRender,u,m=qe.to(o,ei({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||ve,onStart:function(){if(o.pause(),!u){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&zr(m,p,0,1).render(m._time,!0,!0),u=1}h&&h.apply(m,f||[])}},r));return d?m.render(0):m},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,ei({startAt:{time:fi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),jf(this,fi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),jf(this,fi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+ve)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=De(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return tr(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),tr(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,l=pi,c,h,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Bi(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=De(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;zr(o,o===Ne&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Ne._ts&&(c1(Ne,cl(i,Ne)),l1=Gn.frame),Gn.frame>=Jf){Jf+=Wn.autoSleep||120;var r=Ne._first;if((!r||!r._ts)&&Wn.autoSleep&&Gn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Gn.sleep()}}},t})(Yo);ei(xn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Lm=function(t,e,n,i,r,o,a){var l=new Pn(this._pt,t,e,0,1,Pu,null,r),c=0,h=0,f,d,u,m,x,p,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=Vr(i)),o&&(v=[n,i],o(v,t,e),n=v[0],i=v[1]),d=n.match(jh)||[];f=jh.exec(i);)m=f[0],x=i.substring(c,f.index),u?u=(u+1)%5:x.substr(-5)==="rgba("&&(u=1),m!==d[h++]&&(p=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:x||h===1?x:",",s:p,c:m.charAt(1)==="="?sr(p,m)-p:parseFloat(m)-p,m:u&&u<4?Math.round:0},c=jh.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(_u.test(i)||_)&&(l.e=0),this._pt=l,l},Eu=function(t,e,n,i,r,o,a,l,c,h){Ve(i)&&(i=i(r||0,t,o));var f=t[e],d=n!=="get"?n:Ve(f)?c?t[e.indexOf("set")||!Ve(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,u=Ve(f)?c?Fm:R1:Ru,m;if(nn(i)&&(~i.indexOf("random(")&&(i=Vr(i)),i.charAt(1)==="="&&(m=sr(d,i)+(dn(d)||0),(m||m===0)&&(i=m))),!h||d!==i||fu)return!isNaN(d*i)&&i!==""?(m=new Pn(this._pt,t,e,+d||0,i-(d||0),typeof f=="boolean"?zm:P1,0,u),c&&(m.fp=c),a&&m.modifier(a,this,t),this._pt=m):(!f&&!(e in t)&&pl(e,i),Lm.call(this,t,e,d,i,u,l||Wn.stringFilter,c))},Dm=function(t,e,n,i,r){if(Ve(t)&&(t=Go(t,r,e,n,i)),!zi(t)||t.style&&t.nodeType||vn(t)||s1(t))return nn(t)?Go(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=Go(t[a],r,e,n,i);return o},Au=function(t,e,n,i,r,o){var a,l,c,h;if(Vn[t]&&(a=new Vn[t]).init(r,a.rawVars?e[t]:Dm(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new Pn(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==Or))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Ts,fu,Cu=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,f=i.yoyoEase,d=i.keyframes,u=i.autoRevert,m=t._dur,x=t._startAt,p=t._targets,_=t.parent,v=_&&_.data==="nested"?_.vars.targets:p,E=t._overwrite==="auto"&&!pu,S=t.timeline,T=i.easeReverse||f,y,g,w,P,A,U,D,I,O,z,H,F,Z;if(S&&(!d||!r)&&(r="none"),t._ease=er(r,Ho.ease),t._rEase=T&&(er(T)||t._ease),t._from=!S&&!!i.runBackwards,t._from&&(t.ratio=1),!S||d&&!i.stagger){if(I=p[0]?As(p[0]).harness:0,F=I&&i[I.prop],y=ll(i,vu),x&&(x._zTime<0&&x.progress(1),e<0&&h&&a&&!u?x.render(-1,!0):x.revert(h&&m?il:om),x._lazy=0),o){if(Cs(t._startAt=qe.set(p,ei({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!x&&Hn(l),startAt:null,delay:0,onUpdate:c&&function(){return jn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(un||!a&&!u)&&t._startAt.revert(il),a&&m&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&m&&!x){if(e&&(a=!1),w=ei({overwrite:!1,data:"isFromStart",lazy:a&&!x&&Hn(l),immediateRender:a,stagger:0,parent:_},y),F&&(w[I.prop]=F),Cs(t._startAt=qe.set(p,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(un?t._startAt.revert(il):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,ve,ve);else if(!e)return}for(t._pt=t._ptCache=0,l=m&&Hn(l)||l&&!m,g=0;g<p.length;g++){if(A=p[g],D=A._gsap||Su(p)[g]._gsap,t._ptLookup[g]=z={},lu[D.id]&&Es.length&&al(),H=v===p?g:v.indexOf(A),I&&(O=new I).init(A,F||y,t,H,v)!==!1&&(t._pt=P=new Pn(t._pt,A,O.name,0,1,O.render,O,0,O.priority),O._props.forEach(function(X){z[X]=P}),O.priority&&(U=1)),!I||F)for(w in y)Vn[w]&&(O=Au(w,y,t,H,A,v))?O.priority&&(U=1):z[w]=P=Eu.call(t,A,w,"get",y[w],H,v,0,i.stringFilter);t._op&&t._op[g]&&t.kill(A,t._op[g]),E&&t._pt&&(Ts=t,Ne.killTweensOf(A,z,t.globalTime(e)),Z=!t.parent,Ts=0),t._pt&&l&&(lu[D.id]=1)}U&&Lu(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!Z,d&&e<=0&&S.render(pi,!0,!0)},Nm=function(t,e,n,i,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,f,d,u;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,u=t._targets.length;u--;){if(h=d[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return fu=1,t.vars[e]="+=0",Cu(t,a),fu=0,l?Wo(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)f=c[u],h=f._pt||f,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,f.e&&(f.e=Ge(n)+dn(f.e)),f.b&&(f.b=h.s+dn(f.b))},Um=function(t,e){var n=t[0]?As(t[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return e;r=Fr({},e);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},Om=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(vn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},Go=function(t,e,n,i,r){return Ve(t)?t.call(e,n,i,r):nn(t)&&~t.indexOf("random(")?Vr(t):t},ul=yu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",C1={};Rn(ul+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return C1[s]=1});ul=ul.split(",");var qe=(function(s){n1(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:ko(i))||this;var l=a.vars,c=l.duration,h=l.delay,f=l.immediateRender,d=l.stagger,u=l.overwrite,m=l.keyframes,x=l.defaults,p=l.scrollTrigger,_=i.parent||Ne,v=(vn(n)||s1(n)?ss(n[0]):"length"in i)?[n]:mi(n),E,S,T,y,g,w,P,A;if(a._targets=v.length?Su(v):Wo("GSAP target "+n+" not found. https://gsap.com",!Wn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,m||d||nl(c)||nl(h)){i=a.vars;var U=i.easeReverse||i.yoyoEase;if(E=a.timeline=new xn({data:"nested",defaults:x||{},targets:_&&_.data==="nested"?_.vars.targets:v}),E.kill(),E.parent=E._dp=ns(a),E._start=0,d||nl(c)||nl(h)){if(y=v.length,P=d&&x1(d),zi(d))for(g in d)~ul.indexOf(g)&&(A||(A={}),A[g]=d[g]);for(S=0;S<y;S++)T=ll(i,C1),T.stagger=0,U&&(T.easeReverse=U),A&&Fr(T,A),w=v[S],T.duration=+Go(c,ns(a),S,w,v),T.delay=(+Go(h,ns(a),S,w,v)||0)-a._delay,!d&&y===1&&T.delay&&(a._delay=h=T.delay,a._start+=h,T.delay=0),E.to(w,T,P?P(S,w,v):0),E._ease=oe.none;E.duration()?c=h=0:a.timeline=0}else if(m){ko(ei(E.vars.defaults,{ease:"none"})),E._ease=er(m.ease||i.ease||"none");var D=0,I,O,z;if(vn(m))m.forEach(function(H){return E.to(v,H,">")}),E.duration();else{T={};for(g in m)g==="ease"||g==="easeEach"||Om(g,m[g],T,m.easeEach);for(g in T)for(I=T[g].sort(function(H,F){return H.t-F.t}),D=0,S=0;S<I.length;S++)O=I[S],z={ease:O.e,duration:(O.t-(S?I[S-1].t:0))/100*c},z[g]=O.v,E.to(v,z,D),D+=z.duration;E.duration()<c&&E.to({},{duration:c-E.duration()})}}c||a.duration(c=E.duration())}else a.timeline=0;return u===!0&&!pu&&(Ts=ns(a),Ne.killTweensOf(v),Ts=0),Bi(_,ns(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!m&&a._start===De(_._time)&&Hn(f)&&dm(ns(a))&&_.data!=="nested")&&(a._tTime=-ve,a.render(Math.max(0,-h)||0)),p&&p1(ns(a),p),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,f=i>l-ve&&!h?l:i<ve?0:i,d,u,m,x,p,_,v,E;if(!c)pm(this,i,r,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=f,E=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(x*100+i,r,o);if(d=De(f%x),f===l?(m=this._repeat,d=c):(p=De(f/x),m=~~p,m&&m===p?(d=c,m--):d>c&&(d=c)),_=this._yoyo&&m&1,_&&(d=c-d),p=Br(this._tTime,x),d===a&&!o&&this._initted&&m===p)return this._tTime=f,this;m!==p&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==x&&this._initted&&(this._lock=o=1,this.render(De(x*m),!0).invalidate()._lock=0)}if(!this._initted){if(m1(this,h?i:d,o,r,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var S=d<a;if(S!==this._inv){var T=S?a:c-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=T?(S?-1:1)/T:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!r&&!p&&(jn(this,"onStart"),this._tTime!==f))return this;for(u=this._pt;u;)u.r(v,u.d),u=u._next;E&&E.render(i<0?i:E._dur*E._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&cu(this,i,r,o),jn(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!r&&this.parent&&jn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(h&&!this._onUpdate&&cu(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Cs(this,1),!r&&!(h&&!a)&&(f||a||_)&&(jn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,l){qo||Gn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Cu(this,c),h=this._ease(c/this._dur),Nm(this,i,r,o,a,h,c,l)?this.resetTo(i,r,o,a,1):(_l(this,0),this.parent||d1(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Bo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!un),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Ts&&Ts.vars.overwrite!==!0)._first||Bo(this),this.parent&&o!==this.timeline.totalDuration()&&zr(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?mi(i):a,c=this._ptLookup,h=this._pt,f,d,u,m,x,p,_;if((!r||r==="all")&&hm(a,l))return r==="all"&&(this._pt=0),Bo(this);for(f=this._op=this._op||[],r!=="all"&&(nn(r)&&(x={},Rn(r,function(v){return x[v]=1}),r=x),r=Um(a,r)),_=a.length;_--;)if(~l.indexOf(a[_])){d=c[_],r==="all"?(f[_]=r,m=d,u={}):(u=f[_]=f[_]||{},m=r);for(x in m)p=d&&d[x],p&&((!("kill"in p.d)||p.d.kill(x)===!0)&&ml(this,p,"_pt"),delete d[x]),u!=="all"&&(u[x]=1)}return this._initted&&!this._pt&&h&&Bo(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return Vo(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return Vo(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return Ne.killTweensOf(i,r,o)},t})(Yo);ei(qe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Rn("staggerTo,staggerFrom,staggerFromTo",function(s){qe[s]=function(){var t=new xn,e=hu.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var Ru=function(t,e,n){return t[e]=n},R1=function(t,e,n){return t[e](n)},Fm=function(t,e,n,i){return t[e](i.fp,n)},Bm=function(t,e,n){return t.setAttribute(e,n)},xl=function(t,e){return Ve(t[e])?R1:fl(t[e])&&t.setAttribute?Bm:Ru},P1=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},zm=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Pu=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Iu=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},km=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},Vm=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?ml(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Gm=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Lu=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},Pn=(function(){function s(e,n,i,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||P1,this.d=l||this,this.set=c||Ru,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=Gm,this.m=n,this.mt=r,this.tween=i},s})();Rn(yu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return vu[s]=1});ti.TweenMax=ti.TweenLite=qe;ti.TimelineLite=ti.TimelineMax=xn;Ne=new xn({sortChildren:!1,defaults:Ho,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Wn.stringFilter=wu;var nr=[],rl={},Hm=[],e1=0,Wm=0,su=function(t){return(rl[t]||Hm).map(function(e){return e()})},Zo=function(){var t=Date.now(),e=[];t-e1>2&&(su("matchMediaInit"),nr.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=Fi.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),su("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),e1=t,su("matchMedia"))},I1=(function(){function s(e,n){this.selector=n&&uu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Wm++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){Ve(n)&&(r=i,i=n,n=Ve);var o=this,a=function(){var c=Le,h=o.selector,f;return c&&c!==o&&c.data.push(o),r&&(o.selector=uu(r)),Le=o,f=i.apply(o,arguments),Ve(f)&&o._r.push(f),Le=c,o.selector=h,o.isReverted=!1,f};return o.last=a,n===Ve?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Le;Le=null,n(this),Le=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof qe&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof xn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof qe)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=nr.length;o--;)nr[o].id===this.id&&nr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Zo):a.removeEventListener("change",Zo)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),Xm=(function(){function s(e){this.contexts=[],this.scope=e,Le&&Le.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){zi(n)||(n={matches:n});var o=new I1(0,r||this.scope),a=o.conditions={},l,c,h;Le&&!o.selector&&(o.selector=Le.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=Fi.matchMedia(n[c]),l&&(nr.indexOf(o)<0&&nr.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Zo):l.addEventListener("change",Zo),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(f){return o.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),dl={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return w1(i)})},timeline:function(t){return new xn(t)},getTweensOf:function(t,e){return Ne.getTweensOf(t,e)},getProperty:function(t,e,n,i){nn(t)&&(t=mi(t)[0]);var r=As(t||{}).get,o=n?u1:h1;return n==="native"&&(n=""),t&&(e?o((Vn[e]&&Vn[e].get||r)(t,e,n,i)):function(a,l,c){return o((Vn[a]&&Vn[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=mi(t),t.length>1){var i=t.map(function(h){return yn.quickSetter(h,e,n)}),r=i.length;return function(h){for(var f=r;f--;)i[f](h)}}t=t[0]||{};var o=Vn[e],a=As(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var f=new o;Or._pt=0,f.init(t,n?h+n:h,Or,0,[t]),f.render(1,f),Or._pt&&Iu(1,Or)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,r=yn.to(t,ei((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Ne.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=er(t.ease,Ho.ease)),$f(Ho,t||{})},config:function(t){return $f(Wn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Vn[a]&&!ti[a]&&Wo(e+" effect requires "+a+" plugin.")}),tu[e]=function(a,l,c){return n(mi(a),ei(l||{},r),c)},o&&(xn.prototype[e]=function(a,l,c){return this.add(tu[e](a,zi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){oe[t]=er(e)},parseEase:function(t,e){return arguments.length?er(t,e):oe},getById:function(t){return Ne.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new xn(t),i,r;for(n.smoothChildTiming=Hn(t.smoothChildTiming),Ne.remove(n),n._dp=0,n._time=n._tTime=Ne._time,i=Ne._first;i;)r=i._next,(e||!(!i._dur&&i instanceof qe&&i.vars.onComplete===i._targets[0]))&&Bi(n,i,i._start-i._delay),i=r;return Bi(Ne,n,0),n},context:function(t,e){return t?new I1(t,e):Le},matchMedia:function(t){return new Xm(t)},matchMediaRefresh:function(){return nr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Zo()},addEventListener:function(t,e){var n=rl[t]||(rl[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=rl[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Mm,wrapYoyo:bm,distribute:x1,random:y1,snap:v1,normalize:Sm,getUnit:dn,clamp:_m,splitColor:T1,toArray:mi,selector:uu,mapRange:M1,pipe:vm,unitize:ym,interpolate:wm,shuffle:_1},install:o1,effects:tu,ticker:Gn,updateRoot:xn.updateRoot,plugins:Vn,globalTimeline:Ne,core:{PropTween:Pn,globals:a1,Tween:qe,Timeline:xn,Animation:Yo,getCache:As,_removeLinkedListItem:ml,reverting:function(){return un},context:function(t){return t&&Le&&(Le.data.push(t),t._ctx=Le),Le},suppressOverwrites:function(t){return pu=t}}};Rn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return dl[s]=qe[s]});Gn.add(xn.updateRoot);Or=dl.to({},{duration:0});var qm=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Ym=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=qm(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},ru=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(nn(r)&&(l={},Rn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}Ym(a,r)}}}},yn=dl.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)un?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},ru("roundProps",du),ru("modifiers"),ru("snap",v1))||dl;qe.version=xn.version=yn.version="3.15.1";r1=1;mu()&&kr();var Zm=oe.Power0,Jm=oe.Power1,$m=oe.Power2,Km=oe.Power3,Qm=oe.Power4,jm=oe.Linear,t3=oe.Quad,e3=oe.Cubic,n3=oe.Quart,i3=oe.Quint,s3=oe.Strong,r3=oe.Elastic,o3=oe.Back,a3=oe.SteppedEase,l3=oe.Bounce,c3=oe.Sine,h3=oe.Expo,u3=oe.Circ;var L1,Ps,Hr,Bu,cr,d3,D1,zu,f3=function(){return typeof window<"u"},os={},lr=180/Math.PI,Wr=Math.PI/180,Gr=Math.atan2,N1=1e8,ku=/([A-Z])/g,p3=/(left|right|width|margin|padding|x)/i,m3=/[\s,\(]\S/,ki={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Nu=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},g3=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},_3=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},x3=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},v3=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},G1=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},H1=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},y3=function(t,e,n){return t.style[e]=n},S3=function(t,e,n){return t.style.setProperty(e,n)},M3=function(t,e,n){return t._gsap[e]=n},b3=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},w3=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},T3=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},Ue="transform",Xn=Ue+"Origin",E3=function s(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in os&&r){if(this.tfm=this.tfm||{},t!=="transform")t=ki[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=rs(i,a)}):this.tfm[t]=o.x?o[t]:rs(i,t),t===Xn&&(this.tfm.zOrigin=o.zOrigin);else return ki.transform.split(",").forEach(function(a){return s.call(n,a,e)});if(this.props.indexOf(Ue)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Xn,e,"")),t=Ue}(r||e)&&this.props.push(t,e,r[t])},W1=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},A3=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(ku,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=zu(),(!r||!r.isStart)&&!n[Ue]&&(W1(n),i.zOrigin&&n[Xn]&&(n[Xn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},X1=function(t,e){var n={target:t,props:[],revert:A3,save:E3};return t._gsap||yn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},q1,Uu=function(t,e){var n=Ps.createElementNS?Ps.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Ps.createElement(t);return n&&n.style?n:Ps.createElement(t)},ni=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(ku,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,Xr(e)||e,1)||""},U1="O,Moz,ms,Ms,Webkit".split(","),Xr=function(t,e,n){var i=e||cr,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(U1[o]+t in r););return o<0?null:(o===3?"ms":o>=0?U1[o]:"")+t},Ou=function(){f3()&&window.document&&(L1=window,Ps=L1.document,Hr=Ps.documentElement,cr=Uu("div")||{style:{}},d3=Uu("div"),Ue=Xr(Ue),Xn=Ue+"Origin",cr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",q1=!!Xr("perspective"),zu=yn.core.reverting,Bu=1)},O1=function(t){var e=t.ownerSVGElement,n=Uu("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Hr.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Hr.removeChild(n),r},F1=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Y1=function(t){var e,n;try{e=t.getBBox()}catch{e=O1(t),n=1}return e&&(e.width||e.height)||n||(e=O1(t)),e&&!e.width&&!e.x&&!e.y?{x:+F1(t,["x","cx","x1"])||0,y:+F1(t,["y","cy","y1"])||0,width:0,height:0}:e},Z1=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Y1(t))},Ls=function(t,e){if(e){var n=t.style,i;e in os&&e!==Xn&&(e=Ue),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(ku,"-$1").toLowerCase())):n.removeAttribute(e)}},Is=function(t,e,n,i,r,o){var a=new Pn(t._pt,e,n,0,1,o?H1:G1);return t._pt=a,a.b=i,a.e=r,t._props.push(n),a},B1={deg:1,rad:1,turn:1},C3={grid:1,flex:1},Ds=function s(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=cr.style,l=p3.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",u=i==="%",m,x,p,_;if(i===o||!r||B1[i]||B1[o])return r;if(o!=="px"&&!d&&(r=s(t,e,n,"px")),_=t.getCTM&&Z1(t),(u||o==="%")&&(os[e]||~e.indexOf("adius")))return m=_?t.getBBox()[l?"width":"height"]:t[h],Ge(u?r/m*f:r/100*m);if(a[l?"width":"height"]=f+(d?o:i),x=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(x=(t.ownerSVGElement||{}).parentNode),(!x||x===Ps||!x.appendChild)&&(x=Ps.body),p=x._gsap,p&&u&&p.width&&l&&p.time===Gn.time&&!p.uncache)return Ge(r/p.width*f);if(u&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=f+i,m=t[h],v?t.style[e]=v:Ls(t,e)}else(u||o==="%")&&!C3[ni(x,"display")]&&(a.position=ni(t,"position")),x===t&&(a.position="static"),x.appendChild(cr),m=cr[h],x.removeChild(cr),a.position="absolute";return l&&u&&(p=As(x),p.time=Gn.time,p.width=x[h]),Ge(d?m*r/f:m&&r?f/m*r:0)},rs=function(t,e,n,i){var r;return Bu||Ou(),e in ki&&e!=="transform"&&(e=ki[e],~e.indexOf(",")&&(e=e.split(",")[0])),os[e]&&e!=="transform"?(r=Qo(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:yl(ni(t,Xn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=vl[e]&&vl[e](t,e,n)||ni(t,e)||Mu(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Ds(t,e,r,n)+n:r},R3=function(t,e,n,i){if(!n||n==="none"){var r=Xr(e,t,1),o=r&&ni(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=ni(t,"borderTopColor"))}var a=new Pn(this._pt,t.style,e,0,1,Pu),l=0,c=0,h,f,d,u,m,x,p,_,v,E,S,T;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=ni(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(x=t.style[e],t.style[e]=i,i=ni(t,e)||i,x?t.style[e]=x:Ls(t,e)),h=[n,i],wu(h),n=h[0],i=h[1],d=n.match(ir)||[],T=i.match(ir)||[],T.length){for(;f=ir.exec(i);)p=f[0],v=i.substring(l,f.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),p!==(x=d[c++]||"")&&(u=parseFloat(x)||0,S=x.substr((u+"").length),p.charAt(1)==="="&&(p=sr(u,p)+S),_=parseFloat(p),E=p.substr((_+"").length),l=ir.lastIndex-E.length,E||(E=E||Wn.units[e]||S,l===i.length&&(i+=E,a.e+=E)),S!==E&&(u=Ds(t,e,x,E)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:u,c:_-u,m:m&&m<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?H1:G1;return _u.test(i)&&(a.e=0),this._pt=a,a},z1={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},P3=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=z1[n]||n,e[1]=z1[i]||i,e.join(" ")},I3=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],os[a]&&(l=1,a=a==="transformOrigin"?Xn:Ue),Ls(n,a);l&&(Ls(n,Ue),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Qo(n,1),o.uncache=1,W1(i)))}},vl={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new Pn(t._pt,e,n,0,0,I3);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},Ko=[1,0,0,1,0,0],J1={},$1=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},k1=function(t){var e=ni(t,Ue);return $1(e)?Ko:e.substr(7).match(gu).map(Ge)},Vu=function(t,e){var n=t._gsap||As(t),i=t.style,r=k1(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Ko:r):(r===Ko&&!t.offsetParent&&t!==Hr&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Hr.appendChild(t)),r=k1(t),l?i.display=l:Ls(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Hr.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Fu=function(t,e,n,i,r,o){var a=t._gsap,l=r||Vu(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,u=l[0],m=l[1],x=l[2],p=l[3],_=l[4],v=l[5],E=e.split(" "),S=parseFloat(E[0])||0,T=parseFloat(E[1])||0,y,g,w,P;n?l!==Ko&&(g=u*p-m*x)&&(w=S*(p/g)+T*(-x/g)+(x*v-p*_)/g,P=S*(-m/g)+T*(u/g)-(u*v-m*_)/g,S=w,T=P):(y=Y1(t),S=y.x+(~E[0].indexOf("%")?S/100*y.width:S),T=y.y+(~(E[1]||E[0]).indexOf("%")?T/100*y.height:T)),i||i!==!1&&a.smooth?(_=S-c,v=T-h,a.xOffset=f+(_*u+v*x)-_,a.yOffset=d+(_*m+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=T,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[Xn]="0px 0px",o&&(Is(o,a,"xOrigin",c,S),Is(o,a,"yOrigin",h,T),Is(o,a,"xOffset",f,a.xOffset),Is(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",S+" "+T)},Qo=function(t,e){var n=t._gsap||new Tu(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=ni(t,Xn)||"0",h,f,d,u,m,x,p,_,v,E,S,T,y,g,w,P,A,U,D,I,O,z,H,F,Z,X,R,ct,yt,zt,J,ft;return h=f=d=x=p=_=v=E=S=0,u=m=1,n.svg=!!(t.getCTM&&Z1(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ue]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ue]!=="none"?l[Ue]:"")),i.scale=i.rotate=i.translate="none"),g=Vu(t,n.svg),n.svg&&(n.uncache?(Z=t.getBBox(),c=n.xOrigin-Z.x+"px "+(n.yOrigin-Z.y)+"px",F=""):F=!e&&t.getAttribute("data-svg-origin"),Fu(t,F||c,!!F||n.originIsAbsolute,n.smooth!==!1,g)),T=n.xOrigin||0,y=n.yOrigin||0,g!==Ko&&(U=g[0],D=g[1],I=g[2],O=g[3],h=z=g[4],f=H=g[5],g.length===6?(u=Math.sqrt(U*U+D*D),m=Math.sqrt(O*O+I*I),x=U||D?Gr(D,U)*lr:0,v=I||O?Gr(I,O)*lr+x:0,v&&(m*=Math.abs(Math.cos(v*Wr))),n.svg&&(h-=T-(T*U+y*I),f-=y-(T*D+y*O))):(ft=g[6],zt=g[7],R=g[8],ct=g[9],yt=g[10],J=g[11],h=g[12],f=g[13],d=g[14],w=Gr(ft,yt),p=w*lr,w&&(P=Math.cos(-w),A=Math.sin(-w),F=z*P+R*A,Z=H*P+ct*A,X=ft*P+yt*A,R=z*-A+R*P,ct=H*-A+ct*P,yt=ft*-A+yt*P,J=zt*-A+J*P,z=F,H=Z,ft=X),w=Gr(-I,yt),_=w*lr,w&&(P=Math.cos(-w),A=Math.sin(-w),F=U*P-R*A,Z=D*P-ct*A,X=I*P-yt*A,J=O*A+J*P,U=F,D=Z,I=X),w=Gr(D,U),x=w*lr,w&&(P=Math.cos(w),A=Math.sin(w),F=U*P+D*A,Z=z*P+H*A,D=D*P-U*A,H=H*P-z*A,U=F,z=Z),p&&Math.abs(p)+Math.abs(x)>359.9&&(p=x=0,_=180-_),u=Ge(Math.sqrt(U*U+D*D+I*I)),m=Ge(Math.sqrt(H*H+ft*ft)),w=Gr(z,H),v=Math.abs(w)>2e-4?w*lr:0,S=J?1/(J<0?-J:J):0),n.svg&&(F=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!$1(ni(t,Ue)),F&&t.setAttribute("transform",F))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(u*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Ge(u),n.scaleY=Ge(m),n.rotation=Ge(x)+a,n.rotationX=Ge(p)+a,n.rotationY=Ge(_)+a,n.skewX=v+a,n.skewY=E+a,n.transformPerspective=S+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Xn]=yl(c)),n.xOffset=n.yOffset=0,n.force3D=Wn.force3D,n.renderTransform=n.svg?D3:q1?K1:L3,n.uncache=0,n},yl=function(t){return(t=t.split(" "))[0]+" "+t[1]},Du=function(t,e,n){var i=dn(e);return Ge(parseFloat(e)+parseFloat(Ds(t,"x",n+"px",i)))+i},L3=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,K1(t,e)},or="0deg",$o="0px",ar=") ",K1=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,f=n.rotationX,d=n.skewX,u=n.skewY,m=n.scaleX,x=n.scaleY,p=n.transformPerspective,_=n.force3D,v=n.target,E=n.zOrigin,S="",T=_==="auto"&&t&&t!==1||_===!0;if(E&&(f!==or||h!==or)){var y=parseFloat(h)*Wr,g=Math.sin(y),w=Math.cos(y),P;y=parseFloat(f)*Wr,P=Math.cos(y),o=Du(v,o,g*P*-E),a=Du(v,a,-Math.sin(y)*-E),l=Du(v,l,w*P*-E+E)}p!==$o&&(S+="perspective("+p+ar),(i||r)&&(S+="translate("+i+"%, "+r+"%) "),(T||o!==$o||a!==$o||l!==$o)&&(S+=l!==$o||T?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+ar),c!==or&&(S+="rotate("+c+ar),h!==or&&(S+="rotateY("+h+ar),f!==or&&(S+="rotateX("+f+ar),(d!==or||u!==or)&&(S+="skew("+d+", "+u+ar),(m!==1||x!==1)&&(S+="scale("+m+", "+x+ar),v.style[Ue]=S||"translate(0, 0)"},D3=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,f=n.scaleX,d=n.scaleY,u=n.target,m=n.xOrigin,x=n.yOrigin,p=n.xOffset,_=n.yOffset,v=n.forceCSS,E=parseFloat(o),S=parseFloat(a),T,y,g,w,P;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Wr,c*=Wr,T=Math.cos(l)*f,y=Math.sin(l)*f,g=Math.sin(l-c)*-d,w=Math.cos(l-c)*d,c&&(h*=Wr,P=Math.tan(c-h),P=Math.sqrt(1+P*P),g*=P,w*=P,h&&(P=Math.tan(h),P=Math.sqrt(1+P*P),T*=P,y*=P)),T=Ge(T),y=Ge(y),g=Ge(g),w=Ge(w)):(T=f,w=d,y=g=0),(E&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(E=Ds(u,"x",o,"px"),S=Ds(u,"y",a,"px")),(m||x||p||_)&&(E=Ge(E+m-(m*T+x*g)+p),S=Ge(S+x-(m*y+x*w)+_)),(i||r)&&(P=u.getBBox(),E=Ge(E+i/100*P.width),S=Ge(S+r/100*P.height)),P="matrix("+T+","+y+","+g+","+w+","+E+","+S+")",u.setAttribute("transform",P),v&&(u.style[Ue]=P)},N3=function(t,e,n,i,r){var o=360,a=nn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?lr:1),c=l-i,h=i+c+"deg",f,d;return a&&(f=r.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*N1)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*N1)%o-~~(c/o)*o)),t._pt=d=new Pn(t._pt,e,n,i,c,g3),d.e=h,d.u="deg",t._props.push(n),d},V1=function(t,e){for(var n in e)t[n]=e[n];return t},U3=function(t,e,n){var i=V1({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,f,d,u,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ue]=e,a=Qo(n,1),Ls(n,Ue),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ue],o[Ue]=e,a=Qo(n,1),o[Ue]=c);for(l in os)c=i[l],h=a[l],c!==h&&r.indexOf(l)<0&&(u=dn(c),m=dn(h),f=u!==m?Ds(n,l,c,m):parseFloat(c),d=parseFloat(h),t._pt=new Pn(t._pt,a,l,f,d-f,Nu),t._pt.u=m||0,t._props.push(l));V1(a,i)};Rn("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(a){return t<2?s+a:"border"+a+s});vl[t>1?"border"+s:s]=function(a,l,c,h,f){var d,u;if(arguments.length<4)return d=o.map(function(m){return rs(a,m,c)}),u=d.join(" "),u.split(d[0]).length===5?d[0]:u;d=(h+"").split(" "),u={},o.forEach(function(m,x){return u[m]=d[x]=d[x]||d[(x-1)/2|0]}),a.init(l,u,f)}});var Gu={name:"css",register:Ou,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,f,d,u,m,x,p,_,v,E,S,T,y,g,w,P;Bu||Ou(),this.styles=this.styles||X1(t),w=this.styles.props,this.tween=n;for(x in e)if(x!=="autoRound"&&(h=e[x],!(Vn[x]&&Au(x,e,n,i,t,r)))){if(u=typeof h,m=vl[x],u==="function"&&(h=h.call(n,i,t,r),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=Vr(h)),m)m(this,t,x,h,n)&&(g=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(x)+"").trim(),h+="",is.lastIndex=0,is.test(c)||(p=dn(c),_=dn(h),_?p!==_&&(c=Ds(t,x,c,_)+_):p&&(h+=p)),this.add(a,"setProperty",c,h,i,r,0,0,x),o.push(x),w.push(x,0,a[x]);else if(u!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,i,t,r):l[x],nn(c)&&~c.indexOf("random(")&&(c=Vr(c)),dn(c+"")||c==="auto"||(c+=Wn.units[x]||dn(rs(t,x))||""),(c+"").charAt(1)==="="&&(c=rs(t,x))):c=rs(t,x),d=parseFloat(c),v=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),f=parseFloat(h),x in ki&&(x==="autoAlpha"&&(d===1&&rs(t,"visibility")==="hidden"&&f&&(d=0),w.push("visibility",0,a.visibility),Is(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),x!=="scale"&&x!=="transform"&&(x=ki[x],~x.indexOf(",")&&(x=x.split(",")[0]))),E=x in os,E){if(this.styles.save(x),P=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=ni(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=h,h=ni(t,"perspective"),A?t.style.perspective=A:Ls(t,"perspective")}f=parseFloat(h)}if(S||(T=t._gsap,T.renderTransform&&!e.parseTransform||Qo(t,e.parseTransform),y=e.smoothOrigin!==!1&&T.smooth,S=this._pt=new Pn(this._pt,a,Ue,0,1,T.renderTransform,T,0,-1),S.dep=1),x==="scale")this._pt=new Pn(this._pt,T,"scaleY",T.scaleY,(v?sr(T.scaleY,v+f):f)-T.scaleY||0,Nu),this._pt.u=0,o.push("scaleY",x),x+="X";else if(x==="transformOrigin"){w.push(Xn,0,a[Xn]),h=P3(h),T.svg?Fu(t,h,0,y,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==T.zOrigin&&Is(this,T,"zOrigin",T.zOrigin,_),Is(this,a,x,yl(c),yl(h)));continue}else if(x==="svgOrigin"){Fu(t,h,1,y,0,this);continue}else if(x in J1){N3(this,T,x,d,v?sr(d,v+h):h);continue}else if(x==="smoothOrigin"){Is(this,T,"smooth",T.smooth,h);continue}else if(x==="force3D"){T[x]=h;continue}else if(x==="transform"){U3(this,h,t);continue}}else x in a||(x=Xr(x)||x);if(E||(f||f===0)&&(d||d===0)&&!m3.test(h)&&x in a)p=(c+"").substr((d+"").length),f||(f=0),_=dn(h)||(x in Wn.units?Wn.units[x]:p),p!==_&&(d=Ds(t,x,c,_)),this._pt=new Pn(this._pt,E?T:a,x,d,(v?sr(d,v+f):f)-d,!E&&(_==="px"||x==="zIndex")&&e.autoRound!==!1?v3:Nu),this._pt.u=_||0,E&&P!==h?(this._pt.b=c,this._pt.e=P,this._pt.r=x3):p!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=_3);else if(x in a)R3.call(this,t,x,c,v?v+h:h);else if(x in t)this.add(t,x,c||t[x],v?v+h:h,i,r);else if(x!=="parseTransform"){pl(x,h);continue}E||(x in a?w.push(x,0,a[x]):typeof t[x]=="function"?w.push(x,2,t[x]()):w.push(x,1,c||t[x])),o.push(x)}}g&&Lu(this)},render:function(t,e){if(e.tween._time||!zu())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:rs,aliases:ki,getSetter:function(t,e,n){var i=ki[e];return i&&i.indexOf(",")<0&&(e=i),e in os&&e!==Xn&&(t._gsap.x||rs(t,"x"))?n&&D1===n?e==="scale"?b3:M3:(D1=n||{})&&(e==="scale"?w3:T3):t.style&&!fl(t.style[e])?y3:~e.indexOf("-")?S3:xl(t,e)},core:{_removeProperty:Ls,_getMatrix:Vu}};yn.utils.checkPrefix=Xr;yn.core.getStyleSaver=X1;(function(s,t,e,n){var i=Rn(s+","+t+","+e,function(r){os[r]=1});Rn(t,function(r){Wn.units[r]="deg",J1[r]=1}),ki[i[13]]=s+","+t,Rn(n,function(r){var o=r.split(":");ki[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Rn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Wn.units[s]="px"});yn.registerPlugin(Gu);var qn=yn.registerPlugin(Gu)||yn,i7=qn.core.Tween;function Q1(s,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function O3(s,t,e){return t&&Q1(s.prototype,t),e&&Q1(s,e),s}var fn,bl,F3,Yn,Ns,Us,Yr,tp,hr,Zr,ep,as,Ti,np,ip=function(){return fn||typeof window<"u"&&(fn=window.gsap)&&fn.registerPlugin&&fn},sp=1,qr=[],qt=[],Ei=[],ta=Date.now,Hu=function(t,e){return e},B3=function(){var t=Zr.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,qt),i.push.apply(i,Ei),qt=n,Ei=i,Hu=function(o,a){return e[o](a)}},cs=function(t,e){return~Ei.indexOf(t)&&Ei[Ei.indexOf(t)+1][e]},ea=function(t){return!!~ep.indexOf(t)},Ln=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},In=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Sl="scrollLeft",Ml="scrollTop",Wu=function(){return as&&as.isPressed||qt.cache++},wl=function(t,e){var n=function i(r){if(r||r===0){sp&&Yn.history.scrollRestoration!=="manual"&&(Yn.history.scrollRestoration="manual");var o=as&&as.isPressed;r=i.v=Math.round(r)||(as&&as.iOS?1:0),t(r),i.cacheID=qt.cache,o&&Hu("ss",r)}else(e||qt.cache!==i.cacheID||Hu("ref"))&&(i.cacheID=qt.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Sn={s:Sl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:wl(function(s){return arguments.length?Yn.scrollTo(s,Je.sc()):Yn.pageXOffset||Ns[Sl]||Us[Sl]||Yr[Sl]||0})},Je={s:Ml,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Sn,sc:wl(function(s){return arguments.length?Yn.scrollTo(Sn.sc(),s):Yn.pageYOffset||Ns[Ml]||Us[Ml]||Yr[Ml]||0})},Dn=function(t,e){return(e&&e._ctx&&e._ctx.selector||fn.utils.toArray)(t)[0]||(typeof t=="string"&&fn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},z3=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},ls=function(t,e){var n=e.s,i=e.sc;ea(t)&&(t=Ns.scrollingElement||Us);var r=qt.indexOf(t),o=i===Je.sc?1:2;!~r&&(r=qt.push(t)-1),qt[r+o]||Ln(t,"scroll",Wu);var a=qt[r+o],l=a||(qt[r+o]=wl(cs(t,n),!0)||(ea(t)?i:wl(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=fn.getProperty(t,"scrollBehavior")==="smooth"),l},Tl=function(t,e,n){var i=t,r=t,o=ta(),a=o,l=e||50,c=Math.max(500,l*3),h=function(m,x){var p=ta();x||p-o>l?(r=i,i=m,a=o,o=p):n?i+=m:i=r+(m-r)/(p-a)*(o-a)},f=function(){r=i=n?0:i,a=o=0},d=function(m){var x=a,p=r,_=ta();return(m||m===0)&&m!==i&&h(m),o===a||_-a>c?0:(i+(n?p:-p))/((n?_:o)-x)*1e3};return{update:h,reset:f,getVelocity:d}},jo=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},j1=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},rp=function(){Zr=fn.core.globals().ScrollTrigger,Zr&&Zr.core&&B3()},op=function(t){return fn=t||ip(),!bl&&fn&&typeof document<"u"&&document.body&&(Yn=window,Ns=document,Us=Ns.documentElement,Yr=Ns.body,ep=[Yn,Ns,Us,Yr],F3=fn.utils.clamp,np=fn.core.context||function(){},hr="onpointerenter"in Yr?"pointer":"mouse",tp=He.isTouch=Yn.matchMedia&&Yn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Yn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ti=He.eventTypes=("ontouchstart"in Us?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Us?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return sp=0},500),bl=1),Zr||rp(),bl};Sn.op=Je;qt.cache=0;var He=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(n){bl||op(fn)||console.warn("Please gsap.registerPlugin(Observer)"),Zr||rp();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,f=n.onStop,d=n.onStopDelay,u=n.ignore,m=n.wheelSpeed,x=n.event,p=n.onDragStart,_=n.onDragEnd,v=n.onDrag,E=n.onPress,S=n.onRelease,T=n.onRight,y=n.onLeft,g=n.onUp,w=n.onDown,P=n.onChangeX,A=n.onChangeY,U=n.onChange,D=n.onToggleX,I=n.onToggleY,O=n.onHover,z=n.onHoverEnd,H=n.onMove,F=n.ignoreCheck,Z=n.isNormalizer,X=n.onGestureStart,R=n.onGestureEnd,ct=n.onWheel,yt=n.onEnable,zt=n.onDisable,J=n.onClick,ft=n.scrollSpeed,St=n.capture,wt=n.allowClicks,pt=n.lockAxis,It=n.onLockAxis;this.target=a=Dn(a)||Us,this.vars=n,u&&(u=fn.utils.toArray(u)),i=i||1e-9,r=r||0,m=m||1,ft=ft||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Yn.getComputedStyle(Yr).lineHeight)||22);var _e,At,Xt,Nt,Ut,he,ee,$=this,Qt=0,We=0,we=n.passive||!h&&n.passive!==!1,ne=ls(a,Sn),Fe=ls(a,Je),Xe=ne(),B=Fe(),de=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ti[0]==="pointerdown",le=ea(a),Ht=a.ownerDocument||Ns,ut=[0,0,0],ue=[0,0,0],Dt=0,Ft=function(){return Dt=ta()},C=function(lt,j){return($.event=lt)&&u&&z3(lt.target,u)||j&&de&&lt.pointerType!=="touch"||F&&F(lt,j)},M=function(){$._vx.reset(),$._vy.reset(),At.pause(),f&&f($)},k=function(){var lt=$.deltaX=j1(ut),j=$.deltaY=j1(ue),it=Math.abs(lt)>=i,ot=Math.abs(j)>=i;U&&(it||ot)&&U($,lt,j,ut,ue),it&&(T&&$.deltaX>0&&T($),y&&$.deltaX<0&&y($),P&&P($),D&&$.deltaX<0!=Qt<0&&D($),Qt=$.deltaX,ut[0]=ut[1]=ut[2]=0),ot&&(w&&$.deltaY>0&&w($),g&&$.deltaY<0&&g($),A&&A($),I&&$.deltaY<0!=We<0&&I($),We=$.deltaY,ue[0]=ue[1]=ue[2]=0),(Nt||Xt)&&(H&&H($),Xt&&(p&&Xt===1&&p($),v&&v($),Xt=0),Nt=!1),he&&!(he=!1)&&It&&It($),Ut&&(ct($),Ut=!1),_e=0},st=function(lt,j,it){ut[it]+=lt,ue[it]+=j,$._vx.update(lt),$._vy.update(j),c?_e||(_e=requestAnimationFrame(k)):k()},et=function(lt,j){pt&&!ee&&($.axis=ee=Math.abs(lt)>Math.abs(j)?"x":"y",he=!0),ee!=="y"&&(ut[2]+=lt,$._vx.update(lt,!0)),ee!=="x"&&(ue[2]+=j,$._vy.update(j,!0)),c?_e||(_e=requestAnimationFrame(k)):k()},dt=function(lt){if(!C(lt,1)){lt=jo(lt,h);var j=lt.clientX,it=lt.clientY,ot=j-$.x,tt=it-$.y,_t=$.isDragging;$.x=j,$.y=it,(_t||(ot||tt)&&(Math.abs($.startX-j)>=r||Math.abs($.startY-it)>=r))&&(Xt||(Xt=_t?2:1),_t||($.isDragging=!0),et(ot,tt))}},mt=$.onPress=function(nt){C(nt,1)||nt&&nt.button||($.axis=ee=null,At.pause(),$.isPressed=!0,nt=jo(nt),Qt=We=0,$.startX=$.x=nt.clientX,$.startY=$.y=nt.clientY,$._vx.reset(),$._vy.reset(),Ln(Z?a:Ht,Ti[1],dt,we,!0),$.deltaX=$.deltaY=0,E&&E($))},G=$.onRelease=function(nt){if(!C(nt,1)){In(Z?a:Ht,Ti[1],dt,!0);var lt=!isNaN($.y-$.startY),j=$.isDragging,it=j&&(Math.abs($.x-$.startX)>3||Math.abs($.y-$.startY)>3),ot=jo(nt);!it&&lt&&($._vx.reset(),$._vy.reset(),h&&wt&&fn.delayedCall(.08,function(){if(ta()-Dt>300&&!nt.defaultPrevented){if(nt.target.click)nt.target.click();else if(Ht.createEvent){var tt=Ht.createEvent("MouseEvents");tt.initMouseEvent("click",!0,!0,Yn,1,ot.screenX,ot.screenY,ot.clientX,ot.clientY,!1,!1,!1,!1,0,null),nt.target.dispatchEvent(tt)}}})),$.isDragging=$.isGesturing=$.isPressed=!1,f&&j&&!Z&&At.restart(!0),Xt&&k(),_&&j&&_($),S&&S($,it)}},Q=function(lt){return lt.touches&&lt.touches.length>1&&($.isGesturing=!0)&&X(lt,$.isDragging)},ht=function(){return($.isGesturing=!1)||R($)},Mt=function(lt){if(!C(lt)){var j=ne(),it=Fe();st((j-Xe)*ft,(it-B)*ft,1),Xe=j,B=it,f&&At.restart(!0)}},L=function(lt){if(!C(lt)){lt=jo(lt,h),ct&&(Ut=!0);var j=(lt.deltaMode===1?l:lt.deltaMode===2?Yn.innerHeight:1)*m;st(lt.deltaX*j,lt.deltaY*j,0),f&&!Z&&At.restart(!0)}},K=function(lt){if(!C(lt)){var j=lt.clientX,it=lt.clientY,ot=j-$.x,tt=it-$.y;$.x=j,$.y=it,Nt=!0,f&&At.restart(!0),(ot||tt)&&et(ot,tt)}},rt=function(lt){$.event=lt,O($)},at=function(lt){$.event=lt,z($)},gt=function(lt){return C(lt)||jo(lt,h)&&J($)};At=$._dc=fn.delayedCall(d||.25,M).pause(),$.deltaX=$.deltaY=0,$._vx=Tl(0,50,!0),$._vy=Tl(0,50,!0),$.scrollX=ne,$.scrollY=Fe,$.isDragging=$.isGesturing=$.isPressed=!1,np(this),$.enable=function(nt){return $.isEnabled||(Ln(le?Ht:a,"scroll",Wu),o.indexOf("scroll")>=0&&Ln(le?Ht:a,"scroll",Mt,we,St),o.indexOf("wheel")>=0&&Ln(a,"wheel",L,we,St),(o.indexOf("touch")>=0&&tp||o.indexOf("pointer")>=0)&&(Ln(a,Ti[0],mt,we,St),Ln(Ht,Ti[2],G),Ln(Ht,Ti[3],G),wt&&Ln(a,"click",Ft,!0,!0),J&&Ln(a,"click",gt),X&&Ln(Ht,"gesturestart",Q),R&&Ln(Ht,"gestureend",ht),O&&Ln(a,hr+"enter",rt),z&&Ln(a,hr+"leave",at),H&&Ln(a,hr+"move",K)),$.isEnabled=!0,$.isDragging=$.isGesturing=$.isPressed=Nt=Xt=!1,$._vx.reset(),$._vy.reset(),Xe=ne(),B=Fe(),nt&&nt.type&&mt(nt),yt&&yt($)),$},$.disable=function(){$.isEnabled&&(qr.filter(function(nt){return nt!==$&&ea(nt.target)}).length||In(le?Ht:a,"scroll",Wu),$.isPressed&&($._vx.reset(),$._vy.reset(),In(Z?a:Ht,Ti[1],dt,!0)),In(le?Ht:a,"scroll",Mt,St),In(a,"wheel",L,St),In(a,Ti[0],mt,St),In(Ht,Ti[2],G),In(Ht,Ti[3],G),In(a,"click",Ft,!0),In(a,"click",gt),In(Ht,"gesturestart",Q),In(Ht,"gestureend",ht),In(a,hr+"enter",rt),In(a,hr+"leave",at),In(a,hr+"move",K),$.isEnabled=$.isPressed=$.isDragging=!1,zt&&zt($))},$.kill=$.revert=function(){$.disable();var nt=qr.indexOf($);nt>=0&&qr.splice(nt,1),as===$&&(as=0)},qr.push($),Z&&ea(a)&&(as=$),$.enable(x)},O3(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();He.version="3.15.1";He.create=function(s){return new He(s)};He.register=op;He.getAll=function(){return qr.slice()};He.getById=function(s){return qr.filter(function(t){return t.vars.id===s})[0]};ip()&&fn.registerPlugin(He);var Ct,Qr,Kt,xe,ri,me,sd,Vl,pa,la,ia,El,Mn,Wl,Ku,Un,ap,lp,jr,wp,Xu,Tp,Nn,Qu,Ep,Ap,Os,ju,rd,to,od,Fs,td,qu,Al=1,bn=Date.now,Yu=bn(),xi=0,sa=0,cp=function(t,e,n){var i=si(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},hp=function(t,e){return e&&(!si(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},k3=function s(){return sa&&requestAnimationFrame(s)},up=function(){return Wl=1},dp=function(){return Wl=0},Vi=function(t){return t},ra=function(t){return Math.round(t*1e5)/1e5||0},Cp=function(){return typeof window<"u"},Rp=function(){return Ct||Cp()&&(Ct=window.gsap)&&Ct.registerPlugin&&Ct},gr=function(t){return!!~sd.indexOf(t)},Pp=function(t){return(t==="Height"?od:Kt["inner"+t])||ri["client"+t]||me["client"+t]},Ip=function(t){return cs(t,"getBoundingClientRect")||(gr(t)?function(){return kl.width=Kt.innerWidth,kl.height=od,kl}:function(){return hs(t)})},V3=function(t,e,n){var i=n.d,r=n.d2,o=n.a;return(o=cs(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?Pp(r):t["client"+r])||0}},G3=function(t,e){return!e||~Ei.indexOf(t)?Ip(t):function(){return kl}},Gi=function(t,e){var n=e.s,i=e.d2,r=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=cs(t,n))?o()-Ip(t)()[r]:gr(t)?(ri[n]||me[n])-Pp(i):t[n]-t["offset"+i])},Cl=function(t,e){for(var n=0;n<jr.length;n+=3)(!e||~e.indexOf(jr[n+1]))&&t(jr[n],jr[n+1],jr[n+2])},si=function(t){return typeof t=="string"},wn=function(t){return typeof t=="function"},oa=function(t){return typeof t=="number"},ur=function(t){return typeof t=="object"},na=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Jr=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},$r=Math.abs,Lp="left",Dp="top",ad="right",ld="bottom",fr="width",pr="height",ca="Right",ha="Left",ua="Top",da="Bottom",$e="padding",gi="margin",no="Width",cd="Height",sn="px",_i=function(t){return Kt.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},H3=function(t){var e=_i(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},fp=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},hs=function(t,e){var n=e&&_i(t)[Ku]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ct.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Gl=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},Np=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},W3=function(t){return function(e){return Ct.utils.snap(Np(t),e)}},hd=function(t){var e=Ct.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return e(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=e(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:e(r<0?i-t:i+t)}},X3=function(t){return function(e,n){return hd(Np(t))(e,n.direction)}},Rl=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},hn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},cn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Pl=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},pp={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Il={toggleActions:"play",anticipatePin:0},Hl={top:0,left:0,center:.5,bottom:1,right:1},Ol=function(t,e){if(si(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Hl?Hl[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Ll=function(t,e,n,i,r,o,a,l){var c=r.startColor,h=r.endColor,f=r.fontSize,d=r.indent,u=r.fontWeight,m=xe.createElement("div"),x=gr(n)||cs(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,_=x?me:n.tagName==="IFRAME"?n.contentDocument.body:n,v=t.indexOf("start")!==-1,E=v?c:h,S="border-color:"+E+";font-size:"+f+";color:"+E+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((p||l)&&x?"fixed;":"absolute;"),(p||l||!x)&&(S+=(i===Je?ad:ld)+":"+(o+parseFloat(d))+"px;"),a&&(S+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=v,m.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),m.style.cssText=S,m.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(m,_.children[0]):_.appendChild(m),m._offset=m["offset"+i.op.d2],Fl(m,0,i,v),m},Fl=function(t,e,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+no]=1,r["border"+a+no]=0,r[n.p]=e+"px",Ct.set(t,r)},$t=[],ed={},ma,mp=function(){return bn()-xi>34&&(ma||(ma=requestAnimationFrame(us)))},Kr=function(){(!Nn||!Nn.isPressed||Nn.startX>me.clientWidth)&&(qt.cache++,Nn?ma||(ma=requestAnimationFrame(us)):us(),xi||xr("scrollStart"),xi=bn())},Zu=function(){Ap=Kt.innerWidth,Ep=Kt.innerHeight},aa=function(t){qt.cache++,(t===!0||!Mn&&!Tp&&!xe.fullscreenElement&&!xe.webkitFullscreenElement&&(!Qu||Ap!==Kt.innerWidth||Math.abs(Kt.innerHeight-Ep)>Kt.innerHeight*.25))&&Vl.restart(!0)},_r={},q3=[],Up=function s(){return cn(Yt,"scrollEnd",s)||dr(!0)},xr=function(t){return _r[t]&&_r[t].map(function(e){return e()})||q3},ii=[],Op=function(t){for(var e=0;e<ii.length;e+=5)(!t||ii[e+4]&&ii[e+4].query===t)&&(ii[e].style.cssText=ii[e+1],ii[e].getBBox&&ii[e].setAttribute("transform",ii[e+2]||""),ii[e+3].uncache=1)},Fp=function(){qt.cache++,qt.forEach(function(t){return wn(t)&&(t.rec=t())})},ud=function(t,e){var n;for(Un=0;Un<$t.length;Un++)n=$t[Un],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Fs=!0,e&&Op(e),e||xr("revert")},Bp=function(t,e){qt.cache++,(e||!On)&&qt.forEach(function(n){return wn(n)&&n.cacheID++&&(n.rec=0)}),si(t)&&(rd=t,Kt.history.scrollRestoration!==t&&(Kt.history.scrollRestoration=t))},On,mr=0,gp,Y3=function(){if(gp!==mr){var t=gp=mr;requestAnimationFrame(function(){return t===mr&&dr(!0)})}},zp=function(){me.appendChild(to),od=!Nn&&to.offsetHeight||Kt.innerHeight,me.removeChild(to)},_p=function(t){return pa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},dr=function(t,e){if(ri=xe.documentElement,me=xe.body,sd=[Kt,xe,ri,me],xi&&!t&&!Fs){hn(Yt,"scrollEnd",Up);return}zp(),On=Yt.isRefreshing=!0,Fs||Fp();var n=xr("refreshInit");wp&&Yt.sort(),e||ud(),qt.forEach(function(i){wn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),$t.slice(0).forEach(function(i){return i.refresh()}),Fs=!1,$t.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),td=1,_p(!0),$t.forEach(function(i){var r=Gi(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),_p(!1),td=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),qt.forEach(function(i){wn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Bp(rd,1),Vl.pause(),mr++,On=2,us(2),$t.forEach(function(i){return wn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),On=Yt.isRefreshing=!1,xr("refresh")},nd=0,Bl=1,fa,us=function(t){if(t===2||!On&&!Fs){Yt.isUpdating=!0,fa&&fa.update(0);var e=$t.length,n=bn(),i=n-Yu>=50,r=e&&$t[0].scroll();if(Bl=nd>r?-1:1,On||(nd=r),i&&(xi&&!Wl&&n-xi>200&&(xi=0,xr("scrollEnd")),ia=Yu,Yu=n),Bl<0){for(Un=e;Un-- >0;)$t[Un]&&$t[Un].update(0,i);Bl=1}else for(Un=0;Un<e;Un++)$t[Un]&&$t[Un].update(0,i);Yt.isUpdating=!1}ma=0},id=[Lp,Dp,ld,ad,gi+da,gi+ca,gi+ua,gi+ha,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],zl=id.concat([fr,pr,"boxSizing","max"+no,"max"+cd,"position",gi,$e,$e+ua,$e+ca,$e+da,$e+ha]),Z3=function(t,e,n){eo(n);var i=t._gsap;if(i.spacerIsNative)eo(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},Ju=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=id.length,o=e.style,a=t.style,l;r--;)l=id[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[ld]=a[ad]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[fr]=Gl(t,Sn)+sn,o[pr]=Gl(t,Je)+sn,o[$e]=a[gi]=a[Dp]=a[Lp]="0",eo(i),a[fr]=a["max"+no]=n[fr],a[pr]=a["max"+cd]=n[pr],a[$e]=n[$e],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},J3=/([A-Z])/g,eo=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,o;for((t.t._gsap||Ct.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],r=t[i],o?e[r]=o:e[r]&&e.removeProperty(r.replace(J3,"-$1").toLowerCase())}},Dl=function(t){for(var e=zl.length,n=t.style,i=[],r=0;r<e;r++)i.push(zl[r],n[zl[r]]);return i.t=t,i},$3=function(t,e,n){for(var i=[],r=t.length,o=n?8:0,a;o<r;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},kl={left:0,top:0},xp=function(t,e,n,i,r,o,a,l,c,h,f,d,u,m){wn(t)&&(t=t(l)),si(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?Ol("0"+t.substr(3),n):0));var x=u?u.time():0,p,_,v;if(u&&u.seek(0),isNaN(t)||(t=+t),oa(t))u&&(t=Ct.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,d,t)),a&&Fl(a,n,i,!0);else{wn(e)&&(e=e(l));var E=(t||"0").split(" "),S,T,y,g;v=Dn(e,l)||me,S=hs(v)||{},(!S||!S.left&&!S.top)&&_i(v).display==="none"&&(g=v.style.display,v.style.display="block",S=hs(v),g?v.style.display=g:v.style.removeProperty("display")),T=Ol(E[0],S[i.d]),y=Ol(E[1]||"0",n),t=S[i.p]-c[i.p]-h+T+r-y,a&&Fl(a,y,i,n-y<20||a._isStart&&y>20),n-=n-y}if(m&&(l[m]=t||-.001,t<0&&(t=0)),o){var w=t+n,P=o._isStart;p="scroll"+i.d2,Fl(o,w,i,P&&w>20||!P&&(f?Math.max(me[p],ri[p]):o.parentNode[p])<=w+1),f&&(c=hs(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+sn))}return u&&v&&(p=hs(v),u.seek(d),_=hs(v),u._caScrollDist=p[i.p]-_[i.p],t=t/u._caScrollDist*d),u&&u.seek(x),u?t:Math.round(t)},K3=/(webkit|moz|length|cssText|inset)/i,vp=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,o,a;if(e===me){t._stOrig=r.cssText,a=_i(t);for(o in a)!+o&&!K3.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=t._stOrig;Ct.core.getCache(t).uncache=1,e.appendChild(t)}},kp=function(t,e,n){var i=e,r=i;return function(o){var a=Math.round(t());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},Nl=function(t,e,n){var i={};i[e.p]="+="+n,Ct.set(t,i)},yp=function(t,e){var n=ls(t,e),i="_scroll"+e.p2,r=function o(a,l,c,h,f){var d=o.tween,u=l.onComplete,m={};c=c||n();var x=kp(n,c,function(){d.kill(),o.tween=0});return f=h&&f||0,h=h||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=m,m[i]=function(){return x(c+h*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){qt.cache++,o.tween&&us()},l.onComplete=function(){o.tween=0,u&&u.call(d)},d=o.tween=Ct.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},hn(t,"wheel",n.wheelHandler),Yt.isTouch&&hn(t,"touchmove",n.wheelHandler),r},Yt=(function(){function s(e,n){Qr||s.register(Ct)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),ju(this),this.init(e,n)}var t=s.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!sa){this.update=this.refresh=this.kill=Vi;return}n=fp(si(n)||oa(n)||n.nodeType?{trigger:n}:n,Il);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,f=r.scrub,d=r.trigger,u=r.pin,m=r.pinSpacing,x=r.invalidateOnRefresh,p=r.anticipatePin,_=r.onScrubComplete,v=r.onSnapComplete,E=r.once,S=r.snap,T=r.pinReparent,y=r.pinSpacer,g=r.containerAnimation,w=r.fastScrollEnd,P=r.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Sn:Je,U=!f&&f!==0,D=Dn(n.scroller||Kt),I=Ct.core.getCache(D),O=gr(D),z=("pinType"in n?n.pinType:cs(D,"pinType")||O&&"fixed")==="fixed",H=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],F=U&&n.toggleActions.split(" "),Z="markers"in n?n.markers:Il.markers,X=O?0:parseFloat(_i(D)["border"+A.p2+no])||0,R=this,ct=n.onRefreshInit&&function(){return n.onRefreshInit(R)},yt=V3(D,O,A),zt=G3(D,O),J=0,ft=0,St=0,wt=ls(D,A),pt,It,_e,At,Xt,Nt,Ut,he,ee,$,Qt,We,we,ne,Fe,Xe,B,de,le,Ht,ut,ue,Dt,Ft,C,M,k,st,et,dt,mt,G,Q,ht,Mt,L,K,rt,at;if(R._startClamp=R._endClamp=!1,R._dir=A,p*=45,R.scroller=D,R.scroll=g?g.time.bind(g):wt,At=wt(),Fs&&wt.rec==null&&(wt.rec=At),R.vars=n,i=i||n.animation,"refreshPriority"in n&&(wp=1,n.refreshPriority===-9999&&(fa=R)),I.tweenScroll=I.tweenScroll||{top:yp(D,Je),left:yp(D,Sn)},R.tweenTo=pt=I.tweenScroll[A.p],R.scrubDuration=function(it){Q=oa(it)&&it,Q?G?G.duration(it):G=Ct.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Q,paused:!0,onComplete:function(){return _&&_(R)}}):(G&&G.progress(1).kill(),G=0)},i&&(i.vars.lazy=!1,i._initted&&!R.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),R.animation=i.pause(),i.scrollTrigger=R,R.scrubDuration(f),dt=0,l||(l=i.vars.id)),S&&((!ur(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in me.style&&Ct.set(O?[me,ri]:D,{scrollBehavior:"auto"}),qt.forEach(function(it){return wn(it)&&it.target===(O?xe.scrollingElement||ri:D)&&(it.smooth=!1)}),_e=wn(S.snapTo)?S.snapTo:S.snapTo==="labels"?W3(i):S.snapTo==="labelsDirectional"?X3(i):S.directional!==!1?function(it,ot){return hd(S.snapTo)(it,bn()-ft<500?0:ot.direction)}:Ct.utils.snap(S.snapTo),ht=S.duration||{min:.1,max:2},ht=ur(ht)?la(ht.min,ht.max):la(ht,ht),Mt=Ct.delayedCall(S.delay||Q/2||.1,function(){var it=wt(),ot=bn()-ft<500,tt=pt.tween;if((ot||Math.abs(R.getVelocity())<10)&&!tt&&!Wl&&J!==it){var _t=(it-Nt)/ne,Jt=i&&!U?i.totalProgress():_t,Gt=ot?0:(Jt-mt)/(bn()-ia)*1e3||0,Pe=Ct.utils.clamp(-_t,1-_t,$r(Gt/2)*Gt/.185),Ye=_t+(S.inertia===!1?0:Pe),Ie,ye,pe=S,Qe=pe.onStart,Se=pe.onInterrupt,mn=pe.onComplete;if(Ie=_e(Ye,R),oa(Ie)||(Ie=Ye),ye=Math.max(0,Math.round(Nt+Ie*ne)),it<=Ut&&it>=Nt&&ye!==it){if(tt&&!tt._initted&&tt.data<=$r(ye-it))return;S.inertia===!1&&(Pe=Ie-_t),pt(ye,{duration:ht($r(Math.max($r(Ye-Jt),$r(Ie-Jt))*.185/Gt/.05||0)),ease:S.ease||"power3",data:$r(ye-it),onInterrupt:function(){return Mt.restart(!0)&&Se&&Jr(R,Se)},onComplete:function(){R.update(),J=wt(),i&&!U&&(G?G.resetTo("totalProgress",Ie,i._tTime/i._tDur):i.progress(Ie)),dt=mt=i&&!U?i.totalProgress():R.progress,v&&v(R),mn&&Jr(R,mn)}},it,Pe*ne,ye-it-Pe*ne),Qe&&Jr(R,Qe,pt.tween)}}else R.isActive&&J!==it&&Mt.restart(!0)}).pause()),l&&(ed[l]=R),d=R.trigger=Dn(d||u!==!0&&u),at=d&&d._gsap&&d._gsap.stRevert,at&&(at=at(R)),u=u===!0?d:Dn(u),si(a)&&(a={targets:d,className:a}),u&&(m===!1||m===gi||(m=!m&&u.parentNode&&u.parentNode.style&&_i(u.parentNode).display==="flex"?!1:$e),R.pin=u,It=Ct.core.getCache(u),It.spacer?Fe=It.pinState:(y&&(y=Dn(y),y&&!y.nodeType&&(y=y.current||y.nativeElement),It.spacerIsNative=!!y,y&&(It.spacerState=Dl(y))),It.spacer=de=y||xe.createElement("div"),de.classList.add("pin-spacer"),l&&de.classList.add("pin-spacer-"+l),It.pinState=Fe=Dl(u)),n.force3D!==!1&&Ct.set(u,{force3D:!0}),R.spacer=de=It.spacer,et=_i(u),Ft=et[m+A.os2],Ht=Ct.getProperty(u),ut=Ct.quickSetter(u,A.a,sn),Ju(u,de,et),B=Dl(u)),Z){We=ur(Z)?fp(Z,pp):pp,$=Ll("scroller-start",l,D,A,We,0),Qt=Ll("scroller-end",l,D,A,We,0,$),le=$["offset"+A.op.d2];var gt=Dn(cs(D,"content")||D);he=this.markerStart=Ll("start",l,gt,A,We,le,0,g),ee=this.markerEnd=Ll("end",l,gt,A,We,le,0,g),g&&(rt=Ct.quickSetter([he,ee],A.a,sn)),!z&&!(Ei.length&&cs(D,"fixedMarkers")===!0)&&(H3(O?me:D),Ct.set([$,Qt],{force3D:!0}),M=Ct.quickSetter($,A.a,sn),st=Ct.quickSetter(Qt,A.a,sn))}if(g){var nt=g.vars.onUpdate,lt=g.vars.onUpdateParams;g.eventCallback("onUpdate",function(){R.update(0,0,1),nt&&nt.apply(g,lt||[])})}if(R.previous=function(){return $t[$t.indexOf(R)-1]},R.next=function(){return $t[$t.indexOf(R)+1]},R.revert=function(it,ot){if(!ot)return R.kill(!0);var tt=it!==!1||!R.enabled,_t=Mn;tt!==R.isReverted&&(tt&&(L=Math.max(wt(),R.scroll.rec||0),St=R.progress,K=i&&i.progress()),he&&[he,ee,$,Qt].forEach(function(Jt){return Jt.style.display=tt?"none":"block"}),tt&&(Mn=R,R.update(tt)),u&&(!T||!R.isActive)&&(tt?Z3(u,de,Fe):Ju(u,de,_i(u),C)),tt||R.update(tt),Mn=_t,R.isReverted=tt)},R.refresh=function(it,ot,tt,_t){if(!((Mn||!R.enabled)&&!ot)){if(u&&it&&xi){hn(s,"scrollEnd",Up);return}!On&&ct&&ct(R),Mn=R,pt.tween&&!tt&&(pt.tween.kill(),pt.tween=0),G&&G.pause(),x&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(V){return V.vars.immediateRender&&V.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),R.isReverted||R.revert(!0,!0),R._subPinOffset=!1;var Jt=yt(),Gt=zt(),Pe=g?g.duration():Gi(D,A),Ye=ne<=.01||!ne,Ie=0,ye=_t||0,pe=ur(tt)?tt.end:n.end,Qe=n.endTrigger||d,Se=ur(tt)?tt.start:n.start||(n.start===0||!d?0:u?"0 0":"0 100%"),mn=R.pinnedContainer=n.pinnedContainer&&Dn(n.pinnedContainer,R),Kn=d&&Math.max(0,$t.indexOf(R))||0,Be=Kn,Ze,je,Qn,Ur,tn,ze,di,Fo,tl,bs,b,N,Y;for(Z&&ur(tt)&&(N=Ct.getProperty($,A.p),Y=Ct.getProperty(Qt,A.p));Be-- >0;)ze=$t[Be],ze.end||ze.refresh(0,1)||(Mn=R),di=ze.pin,di&&(di===d||di===u||di===mn)&&!ze.isReverted&&(bs||(bs=[]),bs.unshift(ze),ze.revert(!0,!0)),ze!==$t[Be]&&(Kn--,Be--);for(wn(Se)&&(Se=Se(R)),Se=cp(Se,"start",R),Nt=xp(Se,d,Jt,A,wt(),he,$,R,Gt,X,z,Pe,g,R._startClamp&&"_startClamp")||(u?-.001:0),wn(pe)&&(pe=pe(R)),si(pe)&&!pe.indexOf("+=")&&(~pe.indexOf(" ")?pe=(si(Se)?Se.split(" ")[0]:"")+pe:(Ie=Ol(pe.substr(2),Jt),pe=si(Se)?Se:(g?Ct.utils.mapRange(0,g.duration(),g.scrollTrigger.start,g.scrollTrigger.end,Nt):Nt)+Ie,Qe=d)),pe=cp(pe,"end",R),Ut=Math.max(Nt,xp(pe||(Qe?"100% 0":Pe),Qe,Jt,A,wt()+Ie,ee,Qt,R,Gt,X,z,Pe,g,R._endClamp&&"_endClamp"))||-.001,Ie=0,Be=Kn;Be--;)ze=$t[Be]||{},di=ze.pin,di&&ze.start-ze._pinPush<=Nt&&!g&&ze.end>0&&(Ze=ze.end-(R._startClamp?Math.max(0,ze.start):ze.start),(di===d&&ze.start-ze._pinPush<Nt||di===mn)&&isNaN(Se)&&(Ie+=Ze*(1-ze.progress)),di===u&&(ye+=Ze));if(Nt+=Ie,Ut+=Ie,R._startClamp&&(R._startClamp+=Ie),R._endClamp&&!On&&(R._endClamp=Ut||-.001,Ut=Math.min(Ut,Gi(D,A))),ne=Ut-Nt||(Nt-=.01)&&.001,Ye&&(St=Ct.utils.clamp(0,1,Ct.utils.normalize(Nt,Ut,L))),R._pinPush=ye,he&&Ie&&(Ze={},Ze[A.a]="+="+Ie,mn&&(Ze[A.p]="-="+wt()),Ct.set([he,ee],Ze)),u&&!(td&&R.end>=Gi(D,A)))Ze=_i(u),Ur=A===Je,Qn=wt(),ue=parseFloat(Ht(A.a))+ye,!Pe&&Ut>1&&(b=(O?xe.scrollingElement||ri:D).style,b={style:b,value:b["overflow"+A.a.toUpperCase()]},O&&_i(me)["overflow"+A.a.toUpperCase()]!=="scroll"&&(b.style["overflow"+A.a.toUpperCase()]="scroll")),Ju(u,de,Ze),B=Dl(u),je=hs(u,!0),Fo=z&&ls(D,Ur?Sn:Je)(),m?(C=[m+A.os2,ne+ye+sn],C.t=de,Be=m===$e?Gl(u,A)+ne+ye:0,Be&&(C.push(A.d,Be+sn),de.style.flexBasis!=="auto"&&(de.style.flexBasis=Be+sn)),eo(C),mn&&$t.forEach(function(V){V.pin===mn&&V.vars.pinSpacing!==!1&&(V._subPinOffset=!0)}),z&&wt(L)):(Be=Gl(u,A),Be&&de.style.flexBasis!=="auto"&&(de.style.flexBasis=Be+sn)),z&&(tn={top:je.top+(Ur?Qn-Nt:Fo)+sn,left:je.left+(Ur?Fo:Qn-Nt)+sn,boxSizing:"border-box",position:"fixed"},tn[fr]=tn["max"+no]=Math.ceil(je.width)+sn,tn[pr]=tn["max"+cd]=Math.ceil(je.height)+sn,tn[gi]=tn[gi+ua]=tn[gi+ca]=tn[gi+da]=tn[gi+ha]="0",tn[$e]=Ze[$e],tn[$e+ua]=Ze[$e+ua],tn[$e+ca]=Ze[$e+ca],tn[$e+da]=Ze[$e+da],tn[$e+ha]=Ze[$e+ha],Xe=$3(Fe,tn,T),On&&wt(0)),i?(tl=i._initted,Xu(1),i.render(i.duration(),!0,!0),Dt=Ht(A.a)-ue+ne+ye,k=Math.abs(ne-Dt)>1,z&&k&&Xe.splice(Xe.length-2,2),i.render(0,!0,!0),tl||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Xu(0)):Dt=ne,b&&(b.value?b.style["overflow"+A.a.toUpperCase()]=b.value:b.style.removeProperty("overflow-"+A.a));else if(d&&wt()&&!g)for(je=d.parentNode;je&&je!==me;)je._pinOffset&&(Nt-=je._pinOffset,Ut-=je._pinOffset),je=je.parentNode;bs&&bs.forEach(function(V){return V.revert(!1,!0)}),R.start=Nt,R.end=Ut,At=Xt=On?L:wt(),!g&&!On&&!Fs&&(At<L&&wt(L),R.scroll.rec=0),R.revert(!1,!0),ft=bn(),Mt&&(J=-1,Mt.restart(!0)),Mn=0,i&&U&&(i._initted||K)&&i.progress()!==K&&i.progress(K||0,!0).render(i.time(),!0,!0),(Ye||St!==R.progress||g||x||i&&!i._initted)&&(i&&!U&&(i._initted||St||i.vars.immediateRender!==!1)&&i.totalProgress(g&&Nt<-.001&&!St?Ct.utils.normalize(Nt,Ut,0):St,!0),R.progress=Ye||(At-Nt)/ne===St?0:St),u&&m&&(de._pinOffset=Math.round(R.progress*Dt)),G&&G.invalidate(),isNaN(N)||(N-=Ct.getProperty($,A.p),Y-=Ct.getProperty(Qt,A.p),Nl($,A,N),Nl(he,A,N-(_t||0)),Nl(Qt,A,Y),Nl(ee,A,Y-(_t||0))),Ye&&!On&&R.update(),h&&!On&&!we&&(we=!0,h(R),we=!1)}},R.getVelocity=function(){return(wt()-Xt)/(bn()-ia)*1e3||0},R.endAnimation=function(){na(R.callbackAnimation),i&&(G?G.progress(1):i.paused()?U||na(i,R.direction<0,1):na(i,i.reversed()))},R.labelToScroll=function(it){return i&&i.labels&&(Nt||R.refresh()||Nt)+i.labels[it]/i.duration()*ne||0},R.getTrailing=function(it){var ot=$t.indexOf(R),tt=R.direction>0?$t.slice(0,ot).reverse():$t.slice(ot+1);return(si(it)?tt.filter(function(_t){return _t.vars.preventOverlaps===it}):tt).filter(function(_t){return R.direction>0?_t.end<=Nt:_t.start>=Ut})},R.update=function(it,ot,tt){if(!(g&&!tt&&!it)){var _t=On===!0?L:R.scroll(),Jt=it?0:(_t-Nt)/ne,Gt=Jt<0?0:Jt>1?1:Jt||0,Pe=R.progress,Ye,Ie,ye,pe,Qe,Se,mn,Kn;if(ot&&(Xt=At,At=g?wt():_t,S&&(mt=dt,dt=i&&!U?i.totalProgress():Gt)),p&&u&&!Mn&&!Al&&xi&&(!Gt&&Nt<_t+(_t-Xt)/(bn()-ia)*p?Gt=1e-4:Gt===1&&Ut>_t+(_t-Xt)/(bn()-ia)*p&&(Gt=.9999)),Gt!==Pe&&R.enabled){if(Ye=R.isActive=!!Gt&&Gt<1,Ie=!!Pe&&Pe<1,Se=Ye!==Ie,Qe=Se||!!Gt!=!!Pe,R.direction=Gt>Pe?1:-1,R.progress=Gt,Qe&&!Mn&&(ye=Gt&&!Pe?0:Gt===1?1:Pe===1?2:3,U&&(pe=!Se&&F[ye+1]!=="none"&&F[ye+1]||F[ye],Kn=i&&(pe==="complete"||pe==="reset"||pe in i))),P&&(Se||Kn)&&(Kn||f||!i)&&(wn(P)?P(R):R.getTrailing(P).forEach(function(Qn){return Qn.endAnimation()})),U||(G&&!Mn&&!Al?(G._dp._time-G._start!==G._time&&G.render(G._dp._time-G._start),G.resetTo?G.resetTo("totalProgress",Gt,i._tTime/i._tDur):(G.vars.totalProgress=Gt,G.invalidate().restart())):i&&i.totalProgress(Gt,!!(Mn&&(ft||it)))),u){if(it&&m&&(de.style[m+A.os2]=Ft),!z)ut(ra(ue+Dt*Gt));else if(Qe){if(mn=!it&&Gt>Pe&&Ut+1>_t&&_t+1>=Gi(D,A),T)if(!it&&(Ye||mn)){var Be=hs(u,!0),Ze=_t-Nt;vp(u,me,Be.top+(A===Je?Ze:0)+sn,Be.left+(A===Je?0:Ze)+sn)}else vp(u,de);eo(Ye||mn?Xe:B),k&&Gt<1&&Ye||ut(ue+(Gt===1&&!mn?Dt:0))}}S&&!pt.tween&&!Mn&&!Al&&Mt.restart(!0),a&&(Se||E&&Gt&&(Gt<1||!qu))&&pa(a.targets).forEach(function(Qn){return Qn.classList[Ye||E?"add":"remove"](a.className)}),o&&!U&&!it&&o(R),Qe&&!Mn?(U&&(Kn&&(pe==="complete"?i.pause().totalProgress(1):pe==="reset"?i.restart(!0).pause():pe==="restart"?i.restart(!0):i[pe]()),o&&o(R)),(Se||!qu)&&(c&&Se&&Jr(R,c),H[ye]&&Jr(R,H[ye]),E&&(Gt===1?R.kill(!1,1):H[ye]=0),Se||(ye=Gt===1?1:3,H[ye]&&Jr(R,H[ye]))),w&&!Ye&&Math.abs(R.getVelocity())>(oa(w)?w:2500)&&(na(R.callbackAnimation),G?G.progress(1):na(i,pe==="reverse"?1:!Gt,1))):U&&o&&!Mn&&o(R)}if(st){var je=g?_t/g.duration()*(g._caScrollDist||0):_t;M(je+($._isFlipped?1:0)),st(je)}rt&&rt(-_t/g.duration()*(g._caScrollDist||0))}},R.enable=function(it,ot){R.enabled||(R.enabled=!0,hn(D,"resize",aa),O||hn(D,"scroll",Kr),ct&&hn(s,"refreshInit",ct),it!==!1&&(R.progress=St=0,At=Xt=J=wt()),ot!==!1&&R.refresh())},R.getTween=function(it){return it&&pt?pt.tween:G},R.setPositions=function(it,ot,tt,_t){if(g){var Jt=g.scrollTrigger,Gt=g.duration(),Pe=Jt.end-Jt.start;it=Jt.start+Pe*it/Gt,ot=Jt.start+Pe*ot/Gt}R.refresh(!1,!1,{start:hp(it,tt&&!!R._startClamp),end:hp(ot,tt&&!!R._endClamp)},_t),R.update()},R.adjustPinSpacing=function(it){if(C&&it){var ot=C.indexOf(A.d)+1;C[ot]=parseFloat(C[ot])+it+sn,C[1]=parseFloat(C[1])+it+sn,eo(C)}},R.disable=function(it,ot){if(it!==!1&&R.revert(!0,!0),R.enabled&&(R.enabled=R.isActive=!1,ot||G&&G.pause(),L=0,It&&(It.uncache=1),ct&&cn(s,"refreshInit",ct),Mt&&(Mt.pause(),pt.tween&&pt.tween.kill()&&(pt.tween=0)),!O)){for(var tt=$t.length;tt--;)if($t[tt].scroller===D&&$t[tt]!==R)return;cn(D,"resize",aa),O||cn(D,"scroll",Kr)}},R.kill=function(it,ot){R.disable(it,ot),G&&!ot&&G.kill(),l&&delete ed[l];var tt=$t.indexOf(R);tt>=0&&$t.splice(tt,1),tt===Un&&Bl>0&&Un--,tt=0,$t.forEach(function(_t){return _t.scroller===R.scroller&&(tt=1)}),tt||On||Fs||(R.scroll.rec=0),i&&(i.scrollTrigger=null,it&&i.revert({kill:!1}),ot||i.kill()),he&&[he,ee,$,Qt].forEach(function(_t){return _t.parentNode&&_t.parentNode.removeChild(_t)}),fa===R&&(fa=0),u&&(It&&(It.uncache=1),tt=0,$t.forEach(function(_t){return _t.pin===u&&tt++}),tt||(It.spacer=0)),n.onKill&&n.onKill(R)},$t.push(R),R.enable(!1,!1),at&&at(R),i&&i.add&&!ne){var j=R.update;R.update=function(){R.update=j,qt.cache++,Nt||Ut||R.refresh()},Ct.delayedCall(.01,R.update),ne=.01,Nt=Ut=0}else R.refresh();u&&Y3()},s.register=function(n){return Qr||(Ct=n||Rp(),Cp()&&window.document&&s.enable(),Qr=sa),Qr},s.defaults=function(n){if(n)for(var i in n)Il[i]=n[i];return Il},s.disable=function(n,i){sa=0,$t.forEach(function(o){return o[i?"kill":"disable"](n)}),cn(Kt,"wheel",Kr),cn(xe,"scroll",Kr),clearInterval(El),cn(xe,"touchcancel",Vi),cn(me,"touchstart",Vi),Rl(cn,xe,"pointerdown,touchstart,mousedown",up),Rl(cn,xe,"pointerup,touchend,mouseup",dp),Vl.kill(),Cl(cn);for(var r=0;r<qt.length;r+=3)Pl(cn,qt[r],qt[r+1]),Pl(cn,qt[r],qt[r+2])},s.enable=function(){if(Kt=window,xe=document,ri=xe.documentElement,me=xe.body,Ct){if(pa=Ct.utils.toArray,la=Ct.utils.clamp,ju=Ct.core.context||Vi,Xu=Ct.core.suppressOverwrites||Vi,rd=Kt.history.scrollRestoration||"auto",nd=Kt.pageYOffset||0,Ct.core.globals("ScrollTrigger",s),me){sa=1,to=document.createElement("div"),to.style.height="100vh",to.style.position="absolute",zp(),k3(),He.register(Ct),s.isTouch=He.isTouch,Os=He.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Qu=He.isTouch===1,hn(Kt,"wheel",Kr),sd=[Kt,xe,ri,me],Ct.matchMedia?(s.matchMedia=function(h){var f=Ct.matchMedia(),d;for(d in h)f.add(d,h[d]);return f},Ct.addEventListener("matchMediaInit",function(){Fp(),ud()}),Ct.addEventListener("matchMediaRevert",function(){return Op()}),Ct.addEventListener("matchMedia",function(){dr(0,1),xr("matchMedia")}),Ct.matchMedia().add("(orientation: portrait)",function(){return Zu(),Zu})):console.warn("Requires GSAP 3.11.0 or later"),Zu(),hn(xe,"scroll",Kr);var n=me.hasAttribute("style"),i=me.style,r=i.borderTopStyle,o=Ct.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=hs(me),Je.m=Math.round(a.top+Je.sc())||0,Sn.m=Math.round(a.left+Sn.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(me.setAttribute("style",""),me.removeAttribute("style")),El=setInterval(mp,250),Ct.delayedCall(.5,function(){return Al=0}),hn(xe,"touchcancel",Vi),hn(me,"touchstart",Vi),Rl(hn,xe,"pointerdown,touchstart,mousedown",up),Rl(hn,xe,"pointerup,touchend,mouseup",dp),Ku=Ct.utils.checkPrefix("transform"),zl.push(Ku),Qr=bn(),Vl=Ct.delayedCall(.2,dr).pause(),jr=[xe,"visibilitychange",function(){var h=Kt.innerWidth,f=Kt.innerHeight;xe.hidden?(ap=h,lp=f):(ap!==h||lp!==f)&&aa()},xe,"DOMContentLoaded",dr,Kt,"load",dr,Kt,"resize",aa],Cl(hn),$t.forEach(function(h){return h.enable(0,1)}),l=0;l<qt.length;l+=3)Pl(cn,qt[l],qt[l+1]),Pl(cn,qt[l],qt[l+2])}else if(xe){var c=function h(){s.enable(),xe.removeEventListener("DOMContentLoaded",h)};xe.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(qu=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(El)||(El=i)&&setInterval(mp,i),"ignoreMobileResize"in n&&(Qu=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Cl(cn)||Cl(hn,n.autoRefreshEvents||"none"),Tp=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=Dn(n),o=qt.indexOf(r),a=gr(r);~o&&qt.splice(o,a?6:2),i&&(a?Ei.unshift(Kt,i,me,i,ri,i):Ei.unshift(r,i))},s.clearMatchMedia=function(n){$t.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(si(n)?Dn(n):n).getBoundingClientRect(),a=o[r?fr:pr]*i||0;return r?o.right-a>0&&o.left+a<Kt.innerWidth:o.bottom-a>0&&o.top+a<Kt.innerHeight},s.positionInViewport=function(n,i,r){si(n)&&(n=Dn(n));var o=n.getBoundingClientRect(),a=o[r?fr:pr],l=i==null?a/2:i in Hl?Hl[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/Kt.innerWidth:(o.top+l)/Kt.innerHeight},s.killAll=function(n){if($t.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=_r.killAll||[];_r={},i.forEach(function(r){return r()})}},s})();Yt.version="3.15.1";Yt.saveStyles=function(s){return s?pa(s).forEach(function(t){if(t&&t.style){var e=ii.indexOf(t);e>=0&&ii.splice(e,5),ii.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ct.core.getCache(t),ju())}}):ii};Yt.revert=function(s,t){return ud(!s,t)};Yt.create=function(s,t){return new Yt(s,t)};Yt.refresh=function(s){return s?aa(!0):(Qr||Yt.register())&&dr(!0)};Yt.update=function(s){return++qt.cache&&us(s===!0?2:0)};Yt.clearScrollMemory=Bp;Yt.maxScroll=function(s,t){return Gi(s,t?Sn:Je)};Yt.getScrollFunc=function(s,t){return ls(Dn(s),t?Sn:Je)};Yt.getById=function(s){return ed[s]};Yt.getAll=function(){return $t.filter(function(s){return s.vars.id!=="ScrollSmoother"})};Yt.isScrolling=function(){return!!xi};Yt.snapDirectional=hd;Yt.addEventListener=function(s,t){var e=_r[s]||(_r[s]=[]);~e.indexOf(t)||e.push(t)};Yt.removeEventListener=function(s,t){var e=_r[s],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};Yt.batch=function(s,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,o=function(c,h){var f=[],d=[],u=Ct.delayedCall(i,function(){h(f,d),f=[],d=[]}).pause();return function(m){f.length||u.restart(!0),f.push(m.trigger),d.push(m),r<=f.length&&u.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&wn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return wn(r)&&(r=r(),hn(Yt,"refresh",function(){return r=t.batchMax()})),pa(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(Yt.create(c))}),e};var Sp=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},$u=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(He.isTouch?" pinch-zoom":""):"none",t===ri&&s(me,e)},Ul={auto:1,scroll:1},Q3=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||Ct.core.getCache(r),a=bn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==me&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(Ul[(l=_i(r)).overflowY]||Ul[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!gr(r)&&(Ul[(l=_i(r)).overflowY]||Ul[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},Vp=function(t,e,n,i){return He.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Q3,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&hn(xe,He.eventTypes[0],bp,!1,!0)},onDisable:function(){return cn(xe,He.eventTypes[0],bp,!0)}})},j3=/(input|label|select|textarea)/i,Mp,bp=function(t){var e=j3.test(t.target.tagName);(e||Mp)&&(t._gsapAllow=!0,Mp=e)},tg=function(t){ur(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,l,c=Dn(t.target)||ri,h=Ct.core.globals().ScrollSmoother,f=h&&h.get(),d=Os&&(t.content&&Dn(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),u=ls(c,Je),m=ls(c,Sn),x=1,p=(He.isTouch&&Kt.visualViewport?Kt.visualViewport.scale*Kt.visualViewport.width:Kt.outerWidth)/Kt.innerWidth,_=0,v=wn(i)?function(){return i(a)}:function(){return i||2.8},E,S,T=Vp(c,t.type,!0,r),y=function(){return S=!1},g=Vi,w=Vi,P=function(){l=Gi(c,Je),w=la(Os?1:0,l),n&&(g=la(0,Gi(c,Sn))),E=mr},A=function(){d._gsap.y=ra(parseFloat(d._gsap.y)+u.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},U=function(){if(S){requestAnimationFrame(y);var Z=ra(a.deltaY/2),X=w(u.v-Z);if(d&&X!==u.v+u.offset){u.offset=X-u.v;var R=ra((parseFloat(d&&d._gsap.y)||0)-u.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+R+", 0, 1)",d._gsap.y=R+"px",u.cacheID=qt.cache,us()}return!0}u.offset&&A(),S=!0},D,I,O,z,H=function(){P(),D.isActive()&&D.vars.scrollY>l&&(u()>l?D.progress(1)&&u(l):D.resetTo("scrollY",l))};return d&&Ct.set(d,{y:"+=0"}),t.ignoreCheck=function(F){return Os&&F.type==="touchmove"&&U(F)||x>1.05&&F.type!=="touchstart"||a.isGesturing||F.touches&&F.touches.length>1},t.onPress=function(){S=!1;var F=x;x=ra((Kt.visualViewport&&Kt.visualViewport.scale||1)/p),D.pause(),F!==x&&$u(c,x>1.01?!0:n?!1:"x"),I=m(),O=u(),P(),E=mr},t.onRelease=t.onGestureStart=function(F,Z){if(u.offset&&A(),!Z)z.restart(!0);else{qt.cache++;var X=v(),R,ct;n&&(R=m(),ct=R+X*.05*-F.velocityX/.227,X*=Sp(m,R,ct,Gi(c,Sn)),D.vars.scrollX=g(ct)),R=u(),ct=R+X*.05*-F.velocityY/.227,X*=Sp(u,R,ct,Gi(c,Je)),D.vars.scrollY=w(ct),D.invalidate().duration(X).play(.01),(Os&&D.vars.scrollY>=l||R>=l-1)&&Ct.to({},{onUpdate:H,duration:X})}o&&o(F)},t.onWheel=function(){D._ts&&D.pause(),bn()-_>1e3&&(E=0,_=bn())},t.onChange=function(F,Z,X,R,ct){if(mr!==E&&P(),Z&&n&&m(g(R[2]===Z?I+(F.startX-F.x):m()+Z-R[1])),X){u.offset&&A();var yt=ct[2]===X,zt=yt?O+F.startY-F.y:u()+X-ct[1],J=w(zt);yt&&zt!==J&&(O+=J-zt),u(J)}(X||Z)&&us()},t.onEnable=function(){$u(c,n?!1:"x"),Yt.addEventListener("refresh",H),hn(Kt,"resize",H),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=m.smooth=!1),T.enable()},t.onDisable=function(){$u(c,!0),cn(Kt,"resize",H),Yt.removeEventListener("refresh",H),T.kill()},t.lockAxis=t.lockAxis!==!1,a=new He(t),a.iOS=Os,Os&&!u()&&u(1),Os&&Ct.ticker.add(Vi),z=a._dc,D=Ct.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:kp(u,u(),function(){return D.pause()})},onUpdate:us,onComplete:z.vars.onComplete}),a};Yt.sort=function(s){if(wn(s))return $t.sort(s);var t=Kt.pageYOffset||0;return Yt.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+Kt.innerHeight}),$t.sort(s||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Yt.observe=function(s){return new He(s)};Yt.normalizeScroll=function(s){if(typeof s>"u")return Nn;if(s===!0&&Nn)return Nn.enable();if(s===!1){Nn&&Nn.kill(),Nn=s;return}var t=s instanceof He?s:tg(s);return Nn&&Nn.target===t.target&&Nn.kill(),gr(t.target)&&(Nn=t),t};Yt.core={_getVelocityProp:Tl,_inputObserver:Vp,_scrollers:qt,_proxies:Ei,bridge:{ss:function(){xi||xr("scrollStart"),xi=bn()},ref:function(){return Mn}}};Rp()&&Ct.registerPlugin(Yt);var Gp="1.3.32";function Yp(s,t,e){return Math.max(s,Math.min(t,e))}function eg(s,t,e){return(1-e)*s+e*t}function ng(s,t,e,n){return eg(s,t,1-Math.exp(-e*n))}function Hp(s,t){return(s%t+t)%t}var ig=.05,sg=class{constructor(){Et(this,"isRunning",!1);Et(this,"value",0);Et(this,"from",0);Et(this,"to",0);Et(this,"currentTime",0);Et(this,"lerp");Et(this,"duration");Et(this,"easing");Et(this,"onUpdate")}advance(s){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=s;let e=Yp(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=ng(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<ig&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(s,t,{lerp:e,duration:n,easing:i,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function rg(s,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,s.apply(this,n)},t)}}var og=class{constructor(s,t,{autoResize:e=!0,debounce:n=250}={}){Et(this,"wrapper");Et(this,"content");Et(this,"width",0);Et(this,"height",0);Et(this,"scrollHeight",0);Et(this,"scrollWidth",0);Et(this,"debouncedResize");Et(this,"wrapperResizeObserver");Et(this,"contentResizeObserver");Et(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Et(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Et(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=t,e&&(this.debouncedResize=rg(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Zp=class{constructor(){Et(this,"events",{})}emit(s,...t){let e=this.events[s]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(s,t){return this.events[s]?this.events[s].push(t):this.events[s]=[t],()=>{this.events[s]=this.events[s]?.filter(e=>t!==e)}}off(s,t){this.events[s]=this.events[s]?.filter(e=>t!==e)}destroy(){this.events={}}},Wp=40,ag=.875,lg=new Set(["button","checkbox","image","reset","submit"]);function cg(s,t){return s instanceof HTMLElement?s.matches("button, summary")||s instanceof HTMLInputElement&&lg.has(s.type)?t===" ":s.isContentEditable||s.matches("input, textarea, select, video, audio, embed, object")||s.localName.includes("-")&&!s.shadowRoot:!1}function hg({key:s,shiftKey:t},e,n,i){if(t&&s!==" ")return;let r=e*ag;if(s==="ArrowUp")return{deltaX:0,deltaY:-40};if(s==="ArrowDown")return{deltaX:0,deltaY:Wp};if(s==="ArrowLeft")return{deltaX:-40,deltaY:0};if(s==="ArrowRight")return{deltaX:Wp,deltaY:0};if(s==="PageUp")return{deltaX:0,deltaY:-r};if(s==="PageDown")return{deltaX:0,deltaY:r};if(s===" ")return{deltaX:0,deltaY:t?-r:r};if(s==="Home")return{deltaX:0,deltaY:-n};if(s==="End")return{deltaX:0,deltaY:i-n}}var ug=100/6,Bs={passive:!1};function Xp(s,t){return s===1?ug:s===2?t:1}var dg=class{constructor(s,t={wheelMultiplier:1,touchMultiplier:1}){Et(this,"element");Et(this,"options");Et(this,"touchStart",{x:0,y:0});Et(this,"lastDelta",{x:0,y:0});Et(this,"window",{width:0,height:0});Et(this,"emitter",new Zp);Et(this,"onTouchStart",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Et(this,"onTouchMove",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:s})});Et(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Et(this,"onWheel",s=>{let{deltaMode:t}=s,{deltaX:e,deltaY:n}=s,i=Xp(t,this.window.width),r=Xp(t,this.window.height);e*=i,n*=r,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:s})});Et(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Bs),this.element.addEventListener("touchstart",this.onTouchStart,Bs),this.element.addEventListener("touchmove",this.onTouchMove,Bs),this.element.addEventListener("touchend",this.onTouchEnd,Bs)}on(s,t){return this.emitter.on(s,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Bs),this.element.removeEventListener("touchstart",this.onTouchStart,Bs),this.element.removeEventListener("touchmove",this.onTouchMove,Bs),this.element.removeEventListener("touchend",this.onTouchEnd,Bs)}},qp=s=>Math.min(1,1.001-2**(-10*s)),ga=new WeakMap,Jp=class $p{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:f=!1,orientation:d="vertical",gestureOrientation:u=d==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:x=1,autoResize:p=!0,prevent:_,virtualScroll:v,overscroll:E=!0,autoRaf:S=!1,anchors:T=!1,autoToggle:y=!1,allowNestedScroll:g=!1,__experimental__naiveDimensions:w=!1,naiveDimensions:P=w,stopInertiaOnNavigate:A=!1,respectReducedMotion:U=!0,smoothKeyboard:D=!1}={}){Et(this,"_isScrolling",!1);Et(this,"_isStopped",!1);Et(this,"_isLocked",!1);Et(this,"_isManuallyLocked",!1);Et(this,"_preventNextNativeScrollEvent",!1);Et(this,"_resetVelocityTimeout",null);Et(this,"_rafId",null);Et(this,"_isDraggingSelection",!1);Et(this,"_pressedNode",null);Et(this,"nestedInstances",new Set);Et(this,"_nestedSweepFrame",0);Et(this,"_adopter",null);Et(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Et(this,"isTouching");Et(this,"isIos");Et(this,"time",0);Et(this,"userData",{});Et(this,"lastVelocity",0);Et(this,"velocity",0);Et(this,"direction",0);Et(this,"options");Et(this,"targetScroll");Et(this,"animatedScroll");Et(this,"animate",new sg);Et(this,"emitter",new Zp);Et(this,"dimensions");Et(this,"virtualScroll");Et(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});Et(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Et(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});Et(this,"onClick",t=>{let e=t.composedPath().flatMap(i=>{if(!(i instanceof HTMLAnchorElement&&i.href))return[];try{return[new URL(i.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let i=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(i){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=i,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Et(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});Et(this,"onPress",t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))});Et(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Et(this,"onKeyDown",t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(cg(e[0],t.key))return;let n=this._pressedNode?.deref();if(e[0]===document.body&&n?.isConnected){e=[];for(let r=n;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let i=hg(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Hp(this.targetScroll,this.limit):this.targetScroll,this.limit);i&&this.onVirtualScroll({...i,event:t},e)});Et(this,"onVirtualScroll",(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:n,deltaY:i,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:i,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&i===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&n===0,f=this.options.allowNestedScroll==="smooth";if(c||h&&!f)return;let d=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;let u=e.slice(0,e.indexOf(this.rootElement)),m=this.options.prevent,x=y=>typeof m=="function"&&m?.(y)||y.hasAttribute?.("data-lenis-prevent")||d==="vertical"&&y.hasAttribute?.("data-lenis-prevent-vertical")||d==="horizontal"&&y.hasAttribute?.("data-lenis-prevent-horizontal")||o&&y.hasAttribute?.("data-lenis-prevent-touch")||a&&y.hasAttribute?.("data-lenis-prevent-wheel")||l&&y.hasAttribute?.("data-lenis-prevent-keyboard"),p=u.find(y=>y instanceof HTMLElement&&(x(y)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(y,{deltaX:n,deltaY:i})));if(p){f&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!u.slice(u.indexOf(p)).some(y=>y instanceof HTMLElement&&x(y))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,t);return}if(h)return;let _=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,v=!_&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!v){r.cancelable&&r.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let E=i;this.options.gestureOrientation==="both"?E=Math.abs(i)>Math.abs(n)?i:n:this.options.gestureOrientation==="horizontal"&&(E=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?E:i)>0||this.animatedScroll===this.limit&&(this._adopter?E:i)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let S=o&&this.options.syncTouch,T=o&&r.type==="touchend";T&&(E=Math.sign(E)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+E,{programmatic:!1,...S?{lerp:T?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Et(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Et(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Gp,window.lenis||(window.lenis={}),window.lenis.version=Gp,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=qp:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:f,gestureOrientation:u,orientation:d,touchMultiplier:m,wheelMultiplier:x,autoResize:p,prevent:_,virtualScroll:v,overscroll:E,autoRaf:S,anchors:T,autoToggle:y,allowNestedScroll:g,naiveDimensions:P,stopInertiaOnNavigate:A,respectReducedMotion:U,smoothKeyboard:D},this.dimensions=new og(t,e,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new dg(n,{touchMultiplier:m,wheelMultiplier:x}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),ga.set(this.rootElement,this)}static get(t){return ga.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),ga.get(this.rootElement)===this&&ga.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;let r=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:f=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!f)return;let u=t,m=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let x=null;if(typeof u=="string"?(x=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),x||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(x=u),x){if(this.options.wrapper!==window){let T=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?T.left:T.top}let p=x.getBoundingClientRect(),_=getComputedStyle(x),v=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),E=getComputedStyle(this.rootElement),S=this.isHorizontal?Number.parseFloat(E.scrollPaddingLeft):Number.parseFloat(E.scrollPaddingTop);u=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(S)?0:S)}}if(typeof u=="number"){if(u+=m,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let x=u-this.animatedScroll;x>this.limit/2?u-=this.limit:x<-this.limit/2&&(u+=this.limit)}}else u=Yp(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=u),typeof a=="number"&&typeof l!="function"?l=qp:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(x,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=x-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=x,this.setScroll(this.scroll),r&&(this.targetScroll=x),p||this.emit(),p&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(ga.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new $p({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let i=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,f,d,u,m,x;if(i-(r.time??0)>2e3){r.time=Date.now();let g=window.getComputedStyle(t);if(r.computedStyle=g,o=["auto","overlay","scroll"].includes(g.overflowX),a=["auto","overlay","scroll"].includes(g.overflowY),h=["auto"].includes(g.overscrollBehaviorX),f=["auto"].includes(g.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;d=t.scrollWidth,u=t.scrollHeight,m=t.clientWidth,x=t.clientHeight,l=d>m,c=u>x,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=d,r.scrollHeight=u,r.clientWidth=m,r.clientHeight=x,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=f}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,d=r.scrollWidth,u=r.scrollHeight,m=r.clientWidth,x=r.clientHeight,h=r.hasOverscrollBehaviorX,f=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let p=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",_,v,E,S,T,y;if(p==="horizontal")_=Math.round(t.scrollLeft),v=d-m,E=e,S=o,T=l,y=h;else if(p==="vertical")_=Math.round(t.scrollTop),v=u-x,E=n,S=a,T=c,y=f;else return!1;return!y&&(_>=v||_<=0)?!0:(E>0?_<v:_>0)&&S&&T}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Hp(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var T0=0,Wd=1,E0=2;var ka=1,A0=2,Ao=3,Js=0,pn=1,Ki=2,Cr=0,Co=1,Ro=2,Xd=3,qd=4,C0=5;var Rr=100,R0=101,P0=102,I0=103,L0=104,D0=200,N0=201,U0=202,O0=203,Yd=204,Zd=205,F0=206,B0=207,z0=208,k0=209,V0=210,G0=211,H0=212,W0=213,X0=214,Mc=0,bc=1,wc=2,xo=3,Tc=4,Ec=5,Ac=6,Cc=7,Jd=0,q0=1,Y0=2,Qi=0,$d=1,Kd=2,Qd=3,jd=4,tf=5,ef=6,nf=7;var sf=300,ys=301,$s=302,Va=303,Ga=304,Rc=1e3,Xi=1001,Pc=1002,Oe=1003,sh=1004;var rf=1005;var Bn=1006,Z0=1007;var Pr=1008;var ui=1009,of=1010,af=1011,Po=1012,rh=1013,Di=1014,Mi=1015,Ni=1016,oh=1017,ah=1018,Ir=1020,lf=35902,cf=35899,hf=1021,uf=1022,Ui=1023,Zi=1026,ji=1027,df=1028,lh=1029,Ks=1030,ch=1031;var hh=1033,Ha=33776,Wa=33777,Xa=33778,qa=33779,uh=35840,dh=35841,fh=35842,ph=35843,mh=36196,gh=37492,_h=37496,xh=37488,vh=37489,Ya=37490,yh=37491,Sh=37808,Mh=37809,bh=37810,wh=37811,Th=37812,Eh=37813,Ah=37814,Ch=37815,Rh=37816,Ph=37817,Ih=37818,Lh=37819,Dh=37820,Nh=37821,Uh=36492,Oh=36494,Fh=36495,Bh=36283,zh=36284,Za=36285,kh=36286;var Ma=2300,Ic=2301,yc=2302,Fd=2303,Bd=2400,zd=2401,kd=2402;var J0=3200;var ff=0,$0=1,Ss="",li="srgb",ba="srgb-linear",wa="linear",ge="srgb";var Sc=7680;var K0=519,Q0=512,j0=513,t2=514,pf=515,e2=516,n2=517,mf=518,gf=519,i2=35044;var _f="300 es",yi=2e3,Ta=2001;function fg(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var pg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pg.Float16Array=Float16Array);function mg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ea(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function s2(){let s=Ea("canvas");return s.style.display="block",s}var Kp={},vo=null;function xf(...s){let t="THREE."+s.shift();vo?vo("log",t,...s):console.log(t,...s)}function r2(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Bt(...s){s=r2(s);let t="THREE."+s.shift();if(vo)vo("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function kt(...s){s=r2(s);let t="THREE."+s.shift();if(vo)vo("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function qi(...s){let t=s.join(" ");t in Kp||(Kp[t]=!0,Bt(...s))}function o2(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var a2={[Mc]:Mc,[wc]:Ac,[Tc]:Tc,[xo]:Ec,[bc]:bc,[Ac]:wc,[Cc]:Cc,[Ec]:xo},Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dd=Math.PI/180,Lc=180/Math.PI;function Ja(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[s&255]+Tn[s>>8&255]+Tn[s>>16&255]+Tn[s>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function gg(s,t){return(s%t+t)%t}function fd(s,t,e){return(1-e)*s+e*t}function Vh(s){return Math.pow(2,Math.floor(Math.log2(s)))}function vf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _g(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=vf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function xg(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=vf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var wf=class wf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wf.prototype.isVector2=!0;var re=wf,$i=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],d=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(f!==x||l!==d||c!==u||h!==m){let p=l*d+c*u+h*m+f*x;p<0&&(d=-d,u=-u,m=-m,x=-x,p=-p);let _=1-a;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);_=Math.sin(_*v)/E,a=Math.sin(a*v)/E,l=l*_+d*a,c=c*_+u*a,h=h*_+m*a,f=f*_+x*a}else{l=l*_+d*a,c=c*_+u*a,h=h*_+m*a,f=f*_+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-a*u,t[e+2]=c*m+h*u+a*d-l*f,t[e+3]=h*m-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(r/2),d=l(n/2),u=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tf=class Tf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=i+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pd.copy(this).projectOnVector(t),this.sub(pd)}reflect(t){return this.sub(pd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tf.prototype.isVector3=!0;var W=Tf,pd=new W,Qp=new $i,Ef=class Ef{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],x=i[0],p=i[3],_=i[6],v=i[1],E=i[4],S=i[7],T=i[2],y=i[5],g=i[8];return r[0]=o*x+a*v+l*T,r[3]=o*p+a*E+l*y,r[6]=o*_+a*S+l*g,r[1]=c*x+h*v+f*T,r[4]=c*p+h*E+f*y,r[7]=c*_+h*S+f*g,r[2]=d*x+u*v+m*T,r[5]=d*p+u*E+m*y,r[8]=d*_+u*S+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,m=e*f+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(md.makeScale(t,e)),this}rotate(t){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(md.makeRotation(-t)),this}translate(t,e){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(md.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ef.prototype.isMatrix3=!0;var Wt=Ef,md=new Wt,jp=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),t0=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vg(){let s={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(i.r=_o(i.r),i.g=_o(i.g),i.b=_o(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ss?wa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ba]:{primaries:t,whitePoint:n,transfer:wa,toXYZ:jp,fromXYZ:t0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:jp,fromXYZ:t0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),s}var se=vg();function _s(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _o(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var io,Dc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{io===void 0&&(io=Ea("canvas")),io.width=t.width,io.height=t.height;let i=io.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=io}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_s(e[n]/255)*255):e[n]=_s(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yg=0,yo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Ja(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(gd(i[o].image)):r.push(gd(i[o]))}else r=gd(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function gd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Sg=0,_d=new W,Zn=class s extends Ji{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Xi,i=Xi,r=Bn,o=Pr,a=Ui,l=ui,c=s.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Ja(),this.name="",this.source=new yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_d).x}get height(){return this.source.getSize(_d).y}get depth(){return this.source.getSize(_d).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rc:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rc:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=sf;Zn.DEFAULT_ANISOTROPY=1;var Af=class Af{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],x=l[2],p=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,S=(u+1)/2,T=(_+1)/2,y=(h+d)/4,g=(f+x)/4,w=(m+p)/4;return E>S&&E>T?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=y/n,r=g/n):S>T?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=y/i,r=w/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=g/r,i=w/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Af.prototype.isVector4=!0;var Re=Af,Nc=class extends Ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new yo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Aa=class extends Zn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends Zn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ih=class ih{constructor(t,e,n,i,r,o,a,l,c,h,f,d,u,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,f,d,u,m,x,p)}set(t,e,n,i,r,o,a,l,c,h,f,d,u,m,x,p){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=d,_[3]=u,_[7]=m,_[11]=x,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ih().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/so.setFromMatrixColumn(t,0).length(),r=1/so.setFromMatrixColumn(t,1).length(),o=1/so.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,x=c*f;e[0]=d+x*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,u=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mg,t,bg)}lookAt(t,e,n){let i=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),zs.crossVectors(n,oi),zs.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),zs.crossVectors(n,oi)),zs.normalize(),Xl.crossVectors(oi,zs),i[0]=zs.x,i[4]=Xl.x,i[8]=oi.x,i[1]=zs.y,i[5]=Xl.y,i[9]=oi.y,i[2]=zs.z,i[6]=Xl.z,i[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],x=n[6],p=n[10],_=n[14],v=n[3],E=n[7],S=n[11],T=n[15],y=i[0],g=i[4],w=i[8],P=i[12],A=i[1],U=i[5],D=i[9],I=i[13],O=i[2],z=i[6],H=i[10],F=i[14],Z=i[3],X=i[7],R=i[11],ct=i[15];return r[0]=o*y+a*A+l*O+c*Z,r[4]=o*g+a*U+l*z+c*X,r[8]=o*w+a*D+l*H+c*R,r[12]=o*P+a*I+l*F+c*ct,r[1]=h*y+f*A+d*O+u*Z,r[5]=h*g+f*U+d*z+u*X,r[9]=h*w+f*D+d*H+u*R,r[13]=h*P+f*I+d*F+u*ct,r[2]=m*y+x*A+p*O+_*Z,r[6]=m*g+x*U+p*z+_*X,r[10]=m*w+x*D+p*H+_*R,r[14]=m*P+x*I+p*F+_*ct,r[3]=v*y+E*A+S*O+T*Z,r[7]=v*g+E*U+S*z+T*X,r[11]=v*w+E*D+S*H+T*R,r[15]=v*P+E*I+S*F+T*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],x=t[7],p=t[11],_=t[15],v=l*u-c*d,E=a*u-c*f,S=a*d-l*f,T=o*u-c*h,y=o*d-l*h,g=o*f-a*h;return e*(x*v-p*E+_*S)-n*(m*v-p*T+_*y)+i*(m*E-x*T+_*g)-r*(m*S-x*y+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],x=t[13],p=t[14],_=t[15],v=e*a-n*o,E=e*l-i*o,S=e*c-r*o,T=n*l-i*a,y=n*c-r*a,g=i*c-r*l,w=h*x-f*m,P=h*p-d*m,A=h*_-u*m,U=f*p-d*x,D=f*_-u*x,I=d*_-u*p,O=v*I-E*D+S*U+T*A-y*P+g*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(a*I-l*D+c*U)*z,t[1]=(i*D-n*I-r*U)*z,t[2]=(x*g-p*y+_*T)*z,t[3]=(d*y-f*g-u*T)*z,t[4]=(l*A-o*I-c*P)*z,t[5]=(e*I-i*A+r*P)*z,t[6]=(p*S-m*g-_*E)*z,t[7]=(h*g-d*S+u*E)*z,t[8]=(o*D-a*A+c*w)*z,t[9]=(n*A-e*D-r*w)*z,t[10]=(m*y-x*S+_*v)*z,t[11]=(f*S-h*y-u*v)*z,t[12]=(a*P-o*U-l*w)*z,t[13]=(e*U-n*P+i*w)*z,t[14]=(x*E-m*T-p*v)*z,t[15]=(h*T-f*E+d*v)*z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,m=r*f,x=o*h,p=o*f,_=a*f,v=l*c,E=l*h,S=l*f,T=n.x,y=n.y,g=n.z;return i[0]=(1-(x+_))*T,i[1]=(u+S)*T,i[2]=(m-E)*T,i[3]=0,i[4]=(u-S)*y,i[5]=(1-(d+_))*y,i[6]=(p+v)*y,i[7]=0,i[8]=(m+E)*g,i[9]=(p-v)*g,i[10]=(1-(d+x))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=so.set(i[0],i[1],i[2]).length(),a=so.set(i[4],i[5],i[6]).length(),l=so.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Ai.copy(this);let c=1/o,h=1/a,f=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=f,Ai.elements[9]*=f,Ai.elements[10]*=f,e.setFromRotationMatrix(Ai),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=yi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===yi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ta)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=yi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===yi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ta)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ih.prototype.isMatrix4=!0;var Ce=ih,so=new W,Ai=new Ce,Mg=new W(0,0,0),bg=new W(1,1,1),zs=new W,Xl=new W,oi=new W,e0=new Ce,n0=new $i,Hs=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return e0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(e0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return n0.setFromEuler(this),this.setFromQuaternion(n0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hs.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wg=0,i0=new W,ro=new $i,ds=new Ce,ql=new W,_a=new W,Tg=new W,Eg=new $i,s0=new W(1,0,0),r0=new W(0,1,0),o0=new W(0,0,1),a0={type:"added"},Ag={type:"removed"},oo={type:"childadded",child:null},xd={type:"childremoved",child:null},vd=!0,yd=!0,Si=class s extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new W,e=new Hs,n=new $i,i=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Wt}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=vd,this.matrixWorldAutoUpdate=yd,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ro.setFromAxisAngle(t,e),this.quaternion.multiply(ro),this}rotateOnWorldAxis(t,e){return ro.setFromAxisAngle(t,e),this.quaternion.premultiply(ro),this}rotateX(t){return this.rotateOnAxis(s0,t)}rotateY(t){return this.rotateOnAxis(r0,t)}rotateZ(t){return this.rotateOnAxis(o0,t)}translateOnAxis(t,e){return i0.copy(t).applyQuaternion(this.quaternion),this.position.add(i0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(s0,t)}translateY(t){return this.translateOnAxis(r0,t)}translateZ(t){return this.translateOnAxis(o0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ql.copy(t):ql.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(_a,ql,this.up):ds.lookAt(ql,_a,this.up),this.quaternion.setFromRotationMatrix(ds),i&&(ds.extractRotation(i.matrixWorld),ro.setFromRotationMatrix(ds),this.quaternion.premultiply(ro.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(a0),oo.child=t,this.dispatchEvent(oo),oo.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ag),xd.child=t,this.dispatchEvent(xd),xd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(a0),oo.child=t,this.dispatchEvent(oo),oo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,t,Tg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,Eg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yd=t}};Si.DEFAULT_UP=new W(0,1,0);var Li=class extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cg={type:"move"},So=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),_=this._getHandJoint(c,x);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Li;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},l2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Sd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=gg(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Sd(o,r,t+1/3),this.g=Sd(o,r,t),this.b=Sd(o,r,t-1/3)}return se.colorSpaceToWorking(this,i),this}setStyle(t,e=li){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){let n=l2[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}copyLinearToSRGB(t){return this.r=_o(t.r),this.g=_o(t.g),this.b=_o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return se.workingToColorSpace(En.copy(this),t),Math.round(te(En.r*255,0,255))*65536+Math.round(te(En.g*255,0,255))*256+Math.round(te(En.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(En.copy(this),e);let n=En.r,i=En.g,r=En.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=li){se.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,i=En.b;return t!==li?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(vr),Ci.s===0&&(Ci.h=vr.h),vr.s===0&&(vr.h=Ci.h);let n=fd(Ci.h,vr.h,e),i=fd(Ci.s,vr.s,e),r=fd(Ci.l,vr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new ae;ae.NAMES=l2;var Ra=class extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hs,this.environmentIntensity=1,this.environmentRotation=new Hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ri=new W,fs=new W,Md=new W,ps=new W,ao=new W,lo=new W,l0=new W,bd=new W,wd=new W,Td=new W,Ed=new Re,Ad=new Re,Cd=new Re,Pa=class s{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ri.subVectors(t,e),i.cross(Ri);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ri.subVectors(i,e),fs.subVectors(n,e),Md.subVectors(t,e);let o=Ri.dot(Ri),a=Ri.dot(fs),l=Ri.dot(Md),c=fs.dot(fs),h=fs.dot(Md),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(o,ps.y),l.addScaledVector(a,ps.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ed.setScalar(0),Ad.setScalar(0),Cd.setScalar(0),Ed.fromBufferAttribute(t,e),Ad.fromBufferAttribute(t,n),Cd.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ed,r.x),o.addScaledVector(Ad,r.y),o.addScaledVector(Cd,r.z),o}static isFrontFacing(t,e,n,i){return Ri.subVectors(n,e),fs.subVectors(t,e),Ri.cross(fs).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Ri.cross(fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ao.subVectors(i,n),lo.subVectors(r,n),bd.subVectors(t,n);let l=ao.dot(bd),c=lo.dot(bd);if(l<=0&&c<=0)return e.copy(n);wd.subVectors(t,i);let h=ao.dot(wd),f=lo.dot(wd);if(h>=0&&f<=h)return e.copy(i);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ao,o);Td.subVectors(t,r);let u=ao.dot(Td),m=lo.dot(Td);if(m>=0&&u<=m)return e.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(lo,a);let p=h*m-u*f;if(p<=0&&f-h>=0&&u-m>=0)return l0.subVectors(r,i),a=(f-h)/(f-h+(u-m)),e.copy(i).addScaledVector(l0,a);let _=1/(p+x+d);return o=x*_,a=d*_,e.copy(n).addScaledVector(ao,o).addScaledVector(lo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ws=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yl.copy(n.boundingBox)),Yl.applyMatrix4(t.matrixWorld),this.union(Yl)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xa),Zl.subVectors(this.max,xa),co.subVectors(t.a,xa),ho.subVectors(t.b,xa),uo.subVectors(t.c,xa),!Rd(Rg,co,ho,uo,Zl)))return!1;ks.subVectors(ho,co),Vs.subVectors(uo,ho),yr.subVectors(co,uo);let e=[0,-ks.z,ks.y,0,-Vs.z,Vs.y,0,-yr.z,yr.y,ks.z,0,-ks.x,Vs.z,0,-Vs.x,yr.z,0,-yr.x,-ks.y,ks.x,0,-Vs.y,Vs.x,0,-yr.y,yr.x,0];return Rd(e,co,ho,uo,Zl)?(Jl.crossVectors(ks,Vs),e=[Jl.x,Jl.y,Jl.z],Rd(e,co,ho,uo,Zl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ms=[new W,new W,new W,new W,new W,new W,new W,new W],Pi=new W,Yl=new Ws,co=new W,ho=new W,uo=new W,ks=new W,Vs=new W,yr=new W,xa=new W,Zl=new W,Jl=new W,Sr=new W,Rg=[1,0,0,0,1,0,0,0,1];function Rd(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Sr.fromArray(s,r);let a=i.x*Math.abs(Sr.x)+i.y*Math.abs(Sr.y)+i.z*Math.abs(Sr.z),l=t.dot(Sr),c=e.dot(Sr),h=n.dot(Sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ke=new W,$l=new re,Pg=0,Yi=class extends Ji{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=i2,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=t!==void 0?vf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$l.fromBufferAttribute(this,e),$l.applyMatrix3(t),this.setXY(e,$l.x,$l.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_g(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xg(t,this.array)}};var Ia=class extends Yi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var La=class extends Yi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var rn=class extends Yi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ig=new Ws,va=new W,Pd=new W,Xs=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ig.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;va.subVectors(t,this.center);let e=va.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(va,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(va.copy(t.center).add(Pd)),this.expandByPoint(va.copy(t.center).sub(Pd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lg=0,vi=new Ce,Id=new Si,fo=new W,ai=new Ws,ya=new Ws,Hi=new W,Kl=new W,Ql=new W,zn=class s extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fg(t)?La:Ia)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,n){return vi.makeTranslation(t,e,n),this.applyMatrix4(vi),this}scale(t,e,n){return vi.makeScale(t,e,n),this.applyMatrix4(vi),this}lookAt(t){return Id.lookAt(t),Id.updateMatrix(),this.applyMatrix4(Id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rn(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Kl.addVectors(this.boundingBox.min,ai.min),Ql.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Kl),this.boundingBox.expandByPoint(Ql)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ya.setFromBufferAttribute(a),this.morphTargetsRelative?(Kl.addVectors(ai.min,ya.min),Ql.addVectors(ai.max,ya.max),ai.expandByPoint(Kl),ai.expandByPoint(Ql)):(ai.expandByPoint(ya.min),ai.expandByPoint(ya.max))}ai.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Hi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Hi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Hi.fromBufferAttribute(a,c),l&&(fo.fromBufferAttribute(t,c),Hi.add(fo)),i=Math.max(i,n.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Yi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new W,l[P]=new W;let h=new W,f=new W,d=new W,u=new re,m=new re,x=new re,p=new W,_=new W;function v(P,A,U){c[P]=c[A]=c[U]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,U),u.fromBufferAttribute(r,P),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,U),f.sub(h),d.sub(h),m.sub(u),x.sub(u);let D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(D),_.copy(d).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(D),a[P].add(p),a[A].add(p),a[U].add(p),l[P].add(_),l[A].add(_),l[U].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,A=E.length;P<A;++P){let U=E[P],D=U.start,I=U.count;for(let O=D,z=Math.min(t.count,D+I);O<z;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new W,T=new W,y=new W,g=new W;function w(P){y.fromBufferAttribute(i,P),g.copy(y);let A=a[P];S.copy(A),S.sub(y.multiplyScalar(y.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),T.crossVectors(g,A);let D=T.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,D)}for(let P=0,A=n.count;P<A;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Hi.fromBufferAttribute(t,e),Hi.normalize(),t.setXYZ(e,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let _=0;_<h;_++)d[m++]=c[u++]}return new Yi(d,h,f)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ld=new W,Dg=new W,Ng=new Wt,Ii=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ld.subVectors(n,e).cross(Dg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ld),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ng.getNormalMatrix(t),i=this.coplanarPoint(Ld).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ug=0,xs=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Ja(),this.name="",this.type="Material",this.blending=Co,this.side=Js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yd,this.blendDst=Zd,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=K0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sc,this.stencilZFail=Sc,this.stencilZPass=Sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gs=new W,Dd=new W,jl=new W,tc=new W,Mo=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Dd.copy(t).add(e).multiplyScalar(.5),jl.copy(e).sub(t).normalize(),tc.copy(this.origin).sub(Dd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jl),a=tc.dot(this.direction),l=-tc.dot(jl),c=tc.lengthSq(),h=Math.abs(1-o*o),f,d,u,m;if(h>0)if(f=o*l-a,d=o*a-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Dd).addScaledVector(jl,d),u}intersectSphere(t,e){if(t.radius<0)return null;gs.subVectors(t.center,this.origin);let n=gs.dot(this.direction),i=gs.dot(gs)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,m=e.x-o.x,x=e.y-o.y,p=e.z-o.z,_=n.x-o.x,v=n.y-o.y,E=n.z-o.z,S=Math.abs(l),T=Math.abs(c),y=Math.abs(h),g,w,P,A,U,D,I,O,z,H,F,Z;if(S>=T&&S>=y?(P=l,D=f,z=m,Z=_,l>=0?(g=c,w=h,A=d,U=u,I=x,O=p,H=v,F=E):(g=h,w=c,A=u,U=d,I=p,O=x,H=E,F=v)):T>=y?(P=c,D=d,z=x,Z=v,c>=0?(g=h,w=l,A=u,U=f,I=p,O=m,H=E,F=_):(g=l,w=h,A=f,U=u,I=m,O=p,H=_,F=E)):(P=h,D=u,z=p,Z=E,h>=0?(g=l,w=c,A=f,U=d,I=m,O=x,H=_,F=v):(g=c,w=l,A=d,U=f,I=x,O=m,H=v,F=_)),P===0)return null;let X=g/P,R=w/P,ct=1/P,yt=A-X*D,zt=U-R*D,J=I-X*z,ft=O-R*z,St=H-X*Z,wt=F-R*Z,pt=St*ft-wt*J,It=yt*wt-zt*St,_e=J*zt-ft*yt;if(i){if(pt<0||It<0||_e<0)return null}else if((pt<0||It<0||_e<0)&&(pt>0||It>0||_e>0))return null;let At=pt+It+_e;if(At===0)return null;let Xt=ct*(pt*D+It*z+_e*Z);return(At>0?Xt<0:Xt>0)?null:this.at(Xt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oc=class extends xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hs,this.combine=Jd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},c0=new Ce,Mr=new Mo,ec=new Xs,h0=new W,nc=new W,ic=new W,sc=new W,u0=new W,d0=new W,f0=new W,rc=new re,oc=new re,ac=new re,Nd=new Re,lc=new Re,p0=new W,cc=new W,Jn=class extends Si{constructor(t=new zn,e=new Oc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){lc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Nd.fromBufferAttribute(o[c],e),a?lc.addScaledVector(Nd,f):lc.addScaledVector(Nd.sub(n),f))}n.add(lc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(r),Mr.copy(t.ray).recast(t.near),!(ec.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(ec,h0)===null||Mr.origin.distanceToSquared(h0)>(t.far-t.near)**2))&&(c0.copy(r).invert(),Mr.copy(t.ray).applyMatrix4(c0),!(n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mr)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],_=o[p.materialIndex],v=Math.max(p.start,u.start),E=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let S=v,T=E;S<T;S+=3){let y=a.getX(S),g=a.getX(S+1),w=a.getX(S+2);i=hc(this,_,t,n,c,h,f,y,g,w),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=m,_=x;p<_;p+=3){let v=a.getX(p),E=a.getX(p+1),S=a.getX(p+2);i=hc(this,o,t,n,c,h,f,v,E,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],_=o[p.materialIndex],v=Math.max(p.start,u.start),E=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let S=v,T=E;S<T;S+=3){let y=S,g=S+1,w=S+2;i=hc(this,_,t,n,c,h,f,y,g,w),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let p=m,_=x;p<_;p+=3){let v=p,E=p+1,S=p+2;i=hc(this,o,t,n,c,h,f,v,E,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Og(s,t,e,n,i,r,o,a){let l;if(t.side===pn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Js,a),l===null)return null;cc.copy(a),cc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(cc);return c<e.near||c>e.far?null:{distance:c,point:cc.clone(),object:s}}function hc(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,nc),s.getVertexAttribute("position",l,ic),s.getVertexAttribute("position",c,sc);let h=Og(s,t,e,n,nc,ic,sc,p0);if(h){let f=new W;Pa.getBarycoord(p0,nc,ic,sc,f),i&&(s.getVertexAttribute("uv",a,rc),s.getVertexAttribute("uv",l,oc),s.getVertexAttribute("uv",c,ac),h.uv=new re().addScaledVector(rc,f.x).addScaledVector(oc,f.y).addScaledVector(ac,f.z)),r&&(s.getVertexAttribute("uv1",a,rc),s.getVertexAttribute("uv1",l,oc),s.getVertexAttribute("uv1",c,ac),h.uv1=new re().addScaledVector(rc,f.x).addScaledVector(oc,f.y).addScaledVector(ac,f.z)),o&&(s.getVertexAttribute("normal",a,u0),s.getVertexAttribute("normal",l,d0),s.getVertexAttribute("normal",c,f0),h.normal=new W().addScaledVector(u0,f.x).addScaledVector(d0,f.y).addScaledVector(f0,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};Pa.getNormal(nc,ic,sc,d.normal),h.face=d,h.barycoord=f}return h}var Fc=class extends Zn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Oe,h=Oe,f,d){super(null,o,a,l,c,h,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=new Xs,Fg=new re(.5,.5),uc=new W,wr=class{constructor(t=new Ii,e=new Ii,n=new Ii,i=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],x=r[9],p=r[10],_=r[11],v=r[12],E=r[13],S=r[14],T=r[15];if(i[0].setComponents(c-o,u-h,_-m,T-v).normalize(),i[1].setComponents(c+o,u+h,_+m,T+v).normalize(),i[2].setComponents(c+a,u+f,_+x,T+E).normalize(),i[3].setComponents(c-a,u-f,_-x,T-E).normalize(),n)i[4].setComponents(l,d,p,S).normalize(),i[5].setComponents(c-l,u-d,_-p,T-S).normalize();else if(i[4].setComponents(c-l,u-d,_-p,T-S).normalize(),e===yi)i[5].setComponents(c+l,u+d,_+p,T+S).normalize();else if(e===Ta)i[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(t){br.center.set(0,0,0);let e=Fg.distanceTo(t.center);return br.radius=.7071067811865476+e,br.applyMatrix4(t.matrixWorld),this.intersectsSphere(br)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(uc.x=i.normal.x>0?t.max.x:t.min.x,uc.y=i.normal.y>0?t.max.y:t.min.y,uc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(uc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},m0=new Ce,Bc=class s{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];m0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new wr),n[i].setFromProjectionMatrix(m0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new wr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Tr=class extends xs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zc=new W,kc=new W,g0=new Ce,Sa=new Mo,dc=new Xs,Ud=new W,_0=new W,bo=class extends Si{constructor(t=new zn,e=new Tr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)zc.fromBufferAttribute(e,i-1),kc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zc.distanceTo(kc);t.setAttribute("lineDistance",new rn(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(i),dc.radius+=r,t.ray.intersectsSphere(dc)===!1)return;g0.copy(i).invert(),Sa.copy(t.ray).applyMatrix4(g0);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=u,p=m-1;x<p;x+=c){let _=h.getX(x),v=h.getX(x+1),E=fc(this,t,Sa,l,_,v,x);E&&e.push(E)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(u),_=fc(this,t,Sa,l,x,p,m-1);_&&e.push(_)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=u,p=m-1;x<p;x+=c){let _=fc(this,t,Sa,l,x,x+1,x);_&&e.push(_)}if(this.isLineLoop){let x=fc(this,t,Sa,l,m-1,u,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fc(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(zc.fromBufferAttribute(a,i),kc.fromBufferAttribute(a,r),e.distanceSqToSegment(zc,kc,Ud,_0)>n)return;Ud.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ud);if(!(c<t.near||c>t.far))return{distance:c,point:_0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Er=class extends xs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},x0=new Ce,Vd=new Mo,pc=new Xs,mc=new W,wo=class extends Si{constructor(t=new zn,e=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(i),pc.radius+=r,t.ray.intersectsSphere(pc)===!1)return;x0.copy(i).invert(),Vd.copy(t.ray).applyMatrix4(x0);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=d,x=u;m<x;m++){let p=c.getX(m);mc.fromBufferAttribute(f,p),v0(mc,p,l,i,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let m=d,x=u;m<x;m++)mc.fromBufferAttribute(f,m),v0(mc,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function v0(s,t,e,n,i,r,o){let a=Vd.distanceSqToPoint(s);if(a<e){let l=new W;Vd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Da=class extends Zn{constructor(t=[],e=ys,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var vs=class extends Zn{constructor(t,e,n=Di,i,r,o,a=Oe,l=Oe,c,h=Zi,f=1){if(h!==Zi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Na=class extends vs{constructor(t,e=Di,n=ys,i,r,o=Oe,a=Oe,l,c=Zi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ua=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},To=class s extends zn{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new rn(c,3)),this.setAttribute("normal",new rn(h,3)),this.setAttribute("uv",new rn(f,2));function m(x,p,_,v,E,S,T,y,g,w,P){let A=S/g,U=T/w,D=S/2,I=T/2,O=y/2,z=g+1,H=w+1,F=0,Z=0,X=new W;for(let R=0;R<H;R++){let ct=R*U-I;for(let yt=0;yt<z;yt++){let zt=yt*A-D;X[x]=zt*v,X[p]=ct*E,X[_]=O,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[_]=y>0?1:-1,h.push(X.x,X.y,X.z),f.push(yt/g),f.push(1-R/w),F+=1}}for(let R=0;R<w;R++)for(let ct=0;ct<g;ct++){let yt=d+ct+z*R,zt=d+ct+z*(R+1),J=d+(ct+1)+z*(R+1),ft=d+(ct+1)+z*R;l.push(yt,zt,ft),l.push(zt,J,ft),Z+=6}a.addGroup(u,Z,P),u+=Z,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Vc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,u=(o-h)/d;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new re:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,i=[],r=[],o=[],a=new W,l=new Ce;for(let u=0;u<=t;u++){let m=u/t;i[u]=this.getTangentAt(m,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(te(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(te(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],u*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Bg(s,t){let e=1-s;return e*e*t}function zg(s,t){return 2*(1-s)*s*t}function kg(s,t){return s*s*t}function Od(s,t,e,n){return Bg(s,t)+zg(s,e)+kg(s,n)}var Oa=class extends Vc{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Od(t,i.x,r.x,o.x),Od(t,i.y,r.y,o.y),Od(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};var Fa=class s extends zn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,d=e/l,u=[],m=[],x=[],p=[];for(let _=0;_<h;_++){let v=_*d-o;for(let E=0;E<c;E++){let S=E*f-r;m.push(S,-v,0),x.push(0,0,1),p.push(E/a),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let E=v+c*_,S=v+c*(_+1),T=v+1+c*(_+1),y=v+1+c*_;u.push(E,S,y),u.push(S,T,y)}this.setIndex(u),this.setAttribute("position",new rn(m,3)),this.setAttribute("normal",new rn(x,3)),this.setAttribute("uv",new rn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ar=class s extends zn{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,d=new W,u=[],m=[],x=[],p=[];for(let _=0;_<=n;_++){let v=[],E=_/n,S=o+E*a,T=t*Math.cos(S),y=Math.sqrt(t*t-T*T),g=0;_===0&&o===0?g=.5/e:_===n&&l===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){let P=w/e,A=i+P*r;f.x=-y*Math.cos(A),f.y=T,f.z=y*Math.sin(A),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),p.push(P+g,1-E),v.push(c++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<e;v++){let E=h[_][v+1],S=h[_][v],T=h[_+1][v],y=h[_+1][v+1];(_!==0||o>0)&&u.push(E,S,y),(_!==n-1||l<Math.PI)&&u.push(S,T,y)}this.setIndex(u),this.setAttribute("position",new rn(m,3)),this.setAttribute("normal",new rn(x,3)),this.setAttribute("uv",new rn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Lr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(y0(i))i.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(y0(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function An(s){let t={};for(let e=0;e<s.length;e++){let n=Lr(s[e]);for(let i in n)t[i]=n[i]}return t}function y0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Vg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function yf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var c2={clone:Lr,merge:An},Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=Vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(i.value);break;case"v2":this.uniforms[n].value=new re().fromArray(i.value);break;case"v3":this.uniforms[n].value=new W().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gc=class extends $n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Hc=class extends xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=J0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wc=class extends xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function po(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function gc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var qs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xc=class extends qs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bd,endingEnd:Bd}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case zd:r=t,a=2*e-n;break;case kd:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zd:o=t,l=2*n-e;break;case kd:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),x=m*m,p=x*m,_=-d*p+2*d*x-d*m,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,E=(-1-u)*p+(1.5+u)*x+.5*m,S=u*p-u*x;for(let T=0;T!==a;++T)r[T]=_*o[h+T]+v*o[c+T]+E*o[l+T]+S*o[f+T];return r}},qc=class extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Yc=class extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Zc=class extends qs{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(i-e),x=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*m;return r}let d=a*2,u=t-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],_=u*d+m*2,v=f[_],E=f[_+1],S=t*d+m*2,T=h[S],y=h[S+1],g=Xg(n,e,v,T,i);r[m]=h2(g,x,E,y,p)}return r}};function h2(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Wg(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Xg(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=h2(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Wg(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var hi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=po(e,this.TimeBufferType),this.values=po(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:po(t.times,Array),values:po(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),gc(t.settings)&&(n.settings={inTangents:po(t.settings.inTangents,Array),outTangents:po(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ma:e=this.InterpolantFactoryMethodDiscrete;break;case Ic:e=this.InterpolantFactoryMethodLinear;break;case yc:e=this.InterpolantFactoryMethodSmooth;break;case Fd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return yc;case this.InterpolantFactoryMethodBezier:return Fd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;gc(this.settings)&&(S0(this.settings.inTangents,t),S0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;gc(this.settings)&&(M0(this.settings.inTangents,t),M0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&mg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[d+m]||x!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,gc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function S0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function M0(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Ic;var Ys=class extends hi{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Ma;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends hi{constructor(t,e,n,i){super(t,e,n,i)}};Jc.prototype.ValueTypeName="color";var $c=class extends hi{constructor(t,e,n,i){super(t,e,n,i)}};$c.prototype.ValueTypeName="number";var Kc=class extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)$i.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ba=class extends hi{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends hi{constructor(t,e,n){super(t,e,n)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Ma;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends hi{constructor(t,e,n,i){super(t,e,n,i)}};Qc.prototype.ValueTypeName="vector";var jc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},u2=new jc,th=class{constructor(t){this.manager=t!==void 0?t:u2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};th.DEFAULT_MATERIAL_NAME="__DEFAULT";var _c=new W,xc=new $i,Wi=new W,za=class extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_c,xc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,xc,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_c,xc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,xc,Wi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Gs=new W,b0=new re,w0=new re,Fn=class extends za{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lc*2*Math.atan(Math.tan(dd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,b0,w0),e.subVectors(w0,b0)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dd*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var eh=class extends za{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var mo=-90,go=1,Eo=class extends Si{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fn(mo,go,t,e);i.layers=this.layers,this.add(i);let r=new Fn(mo,go,t,e);r.layers=this.layers,this.add(r);let o=new Fn(mo,go,t,e);o.layers=this.layers,this.add(o);let a=new Fn(mo,go,t,e);a.layers=this.layers,this.add(a);let l=new Fn(mo,go,t,e);l.layers=this.layers,this.add(l);let c=new Fn(mo,go,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nh=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sf="\\[\\]\\.:\\/",qg=new RegExp("["+Sf+"]","g"),Mf="[^"+Sf+"]",Yg="[^"+Sf.replace("\\.","")+"]",Zg=/((?:WC+[\/:])*)/.source.replace("WC",Mf),Jg=/(WCOD+)?/.source.replace("WCOD",Yg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mf),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mf),Qg=new RegExp("^"+Zg+Jg+$g+Kg+"$"),jg=["material","materials","bones","map"],vc=["__proto__","constructor","prototype"],Gd=class{constructor(t,e,n){let i=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(t){let e=Qg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(vc.includes(n)||vc.includes(e.objectIndex)||vc.includes(i)||vc.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Gd;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p7=new Float32Array(1);var Cf=class Cf{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Cf.prototype.isMatrix2=!0;var Hd=Cf;function bf(s,t,e,n){let i=t4(n);switch(e){case hf:return s*t;case df:return s*t/i.components*i.byteLength;case lh:return s*t/i.components*i.byteLength;case Ks:return s*t*2/i.components*i.byteLength;case ch:return s*t*2/i.components*i.byteLength;case uf:return s*t*3/i.components*i.byteLength;case Ui:return s*t*4/i.components*i.byteLength;case hh:return s*t*4/i.components*i.byteLength;case Ha:case Wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xa:case qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dh:case ph:return Math.max(s,16)*Math.max(t,8)/4;case uh:case fh:return Math.max(s,8)*Math.max(t,8)/2;case mh:case gh:case xh:case vh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case _h:case Ya:case yh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case bh:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case wh:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Th:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Rh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ih:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Dh:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Uh:case Oh:case Fh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Bh:case zh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Za:case kh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t4(s){switch(s){case ui:case of:return{byteLength:1,components:1};case Po:case af:case Ni:return{byteLength:2,components:1};case oh:case ah:return{byteLength:2,components:4};case Di:case rh:case Mi:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function D2(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function n4(s){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,f);else{d.sort(i);let u=0;for(let m=1;m<d.length;m++){let x=d[u],p=d[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++u,d[u]=p)}d.length=u+1;for(let m=0,x=d.length;m<x;m++){let p=d[m];s.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var i4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s4=`#ifdef USE_ALPHAHASH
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
#endif`,r4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a4=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l4=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c4=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,h4=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u4=`#ifdef USE_BATCHING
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
#endif`,d4=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f4=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p4=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m4=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g4=`#ifdef USE_IRIDESCENCE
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
#endif`,_4=`#ifdef USE_BUMPMAP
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
#endif`,x4=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S4=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M4=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b4=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w4=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T4=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E4=`#define PI 3.141592653589793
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
} // validated`,A4=`vec3 transformedNormal = objectNormal;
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
#endif`,C4=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R4=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P4=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I4=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L4="gl_FragColor = linearToOutputTexel( gl_FragColor );",D4=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N4=`#ifdef USE_ENVMAP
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
#endif`,U4=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O4=`#ifdef USE_ENVMAP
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
#endif`,F4=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B4=`#ifdef USE_ENVMAP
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
#endif`,z4=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k4=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V4=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G4=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H4=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,W4=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X4=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y4=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Z4=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,J4=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K4=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j4=`PhysicalMaterial material;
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
#endif`,t_=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,e_=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,n_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d_=`#if defined( USE_POINTS_UV )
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
#endif`,f_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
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
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`#ifdef USE_MORPHTARGETS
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
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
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
#endif`,E_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,G_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i5=`uniform sampler2D t2D;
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
}`,s5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r5=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l5=`#include <common>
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
}`,c5=`#if DEPTH_PACKING == 3200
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
}`,h5=`#define DISTANCE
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
}`,u5=`#define DISTANCE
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
}`,d5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p5=`uniform float scale;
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
}`,m5=`uniform vec3 diffuse;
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
}`,g5=`#include <common>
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
}`,_5=`uniform vec3 diffuse;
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
}`,x5=`#define LAMBERT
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
}`,v5=`#define LAMBERT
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
}`,y5=`#define MATCAP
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
}`,S5=`#define MATCAP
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
}`,M5=`#define NORMAL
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
}`,b5=`#define NORMAL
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
}`,w5=`#define PHONG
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
}`,T5=`#define PHONG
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
}`,E5=`#define STANDARD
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
}`,A5=`#define STANDARD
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
}`,C5=`#define TOON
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
}`,R5=`#define TOON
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
}`,P5=`uniform float size;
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
}`,I5=`uniform vec3 diffuse;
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
}`,L5=`#include <common>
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
}`,D5=`uniform vec3 color;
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
}`,N5=`uniform float rotation;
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
}`,U5=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:i4,alphahash_pars_fragment:s4,alphamap_fragment:r4,alphamap_pars_fragment:o4,alphatest_fragment:a4,alphatest_pars_fragment:l4,aomap_fragment:c4,aomap_pars_fragment:h4,batching_pars_vertex:u4,batching_vertex:d4,begin_vertex:f4,beginnormal_vertex:p4,bsdfs:m4,iridescence_fragment:g4,bumpmap_pars_fragment:_4,clipping_planes_fragment:x4,clipping_planes_pars_fragment:v4,clipping_planes_pars_vertex:y4,clipping_planes_vertex:S4,color_fragment:M4,color_pars_fragment:b4,color_pars_vertex:w4,color_vertex:T4,common:E4,defaultnormal_vertex:A4,displacementmap_pars_vertex:C4,displacementmap_vertex:R4,emissivemap_fragment:P4,emissivemap_pars_fragment:I4,colorspace_fragment:L4,colorspace_pars_fragment:D4,envmap_fragment:N4,envmap_common_pars_fragment:U4,envmap_pars_fragment:O4,envmap_pars_vertex:F4,envmap_physical_pars_fragment:Z4,envmap_vertex:B4,fog_vertex:z4,fog_pars_vertex:k4,fog_fragment:V4,fog_pars_fragment:G4,gradientmap_pars_fragment:H4,lightmap_pars_fragment:W4,lights_lambert_fragment:X4,lights_lambert_pars_fragment:q4,lights_pars_begin:Y4,lights_toon_fragment:J4,lights_toon_pars_fragment:$4,lights_phong_fragment:K4,lights_phong_pars_fragment:Q4,lights_physical_fragment:j4,lights_physical_pars_fragment:t_,lights_fragment_begin:e_,lights_fragment_maps:n_,lights_fragment_end:i_,lightprobes_pars_fragment:s_,logdepthbuf_fragment:r_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:a_,logdepthbuf_vertex:l_,map_fragment:c_,map_pars_fragment:h_,map_particle_fragment:u_,map_particle_pars_fragment:d_,metalnessmap_fragment:f_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:__,morphtarget_pars_vertex:x_,morphtarget_vertex:v_,normal_fragment_begin:y_,normal_fragment_maps:S_,normal_pars_fragment:M_,normal_pars_vertex:b_,normal_vertex:w_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:E_,clearcoat_normal_fragment_maps:A_,clearcoat_pars_fragment:C_,iridescence_pars_fragment:R_,opaque_fragment:P_,packing:I_,premultiplied_alpha_fragment:L_,project_vertex:D_,dithering_fragment:N_,dithering_pars_fragment:U_,roughnessmap_fragment:O_,roughnessmap_pars_fragment:F_,shadowmap_pars_fragment:B_,shadowmap_pars_vertex:z_,shadowmap_vertex:k_,shadowmask_pars_fragment:V_,skinbase_vertex:G_,skinning_pars_vertex:H_,skinning_vertex:W_,skinnormal_vertex:X_,specularmap_fragment:q_,specularmap_pars_fragment:Y_,tonemapping_fragment:Z_,tonemapping_pars_fragment:J_,transmission_fragment:$_,transmission_pars_fragment:K_,uv_pars_fragment:Q_,uv_pars_vertex:j_,uv_vertex:t5,worldpos_vertex:e5,background_vert:n5,background_frag:i5,backgroundCube_vert:s5,backgroundCube_frag:r5,cube_vert:o5,cube_frag:a5,depth_vert:l5,depth_frag:c5,distance_vert:h5,distance_frag:u5,equirect_vert:d5,equirect_frag:f5,linedashed_vert:p5,linedashed_frag:m5,meshbasic_vert:g5,meshbasic_frag:_5,meshlambert_vert:x5,meshlambert_frag:v5,meshmatcap_vert:y5,meshmatcap_frag:S5,meshnormal_vert:M5,meshnormal_frag:b5,meshphong_vert:w5,meshphong_frag:T5,meshphysical_vert:E5,meshphysical_frag:A5,meshtoon_vert:C5,meshtoon_frag:R5,points_vert:P5,points_frag:I5,shadow_vert:L5,shadow_frag:D5,sprite_vert:N5,sprite_frag:U5},Qa=class extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Da(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new To(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Cr});r.uniforms.tEquirect.value=e;let o=new Jn(i,r),a=e.minFilter;return e.minFilter===Pr&&(e.minFilter=Bn),new Eo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Wh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Eo(1,10,null),this._boxMesh=new Jn(new To(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ys||t.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=f2(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=d2(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f2(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=d2(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xh(s,t,e){return new Qa(s,{minFilter:Pr,generateMipmaps:t,type:Ni,colorSpace:ba,depthBuffer:e})}function Lo(s,t,e){return new $n({name:s,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:pn,blending:Cr,depthTest:!1,depthWrite:!1})}function d2(s){return Lo(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function f2(s){return Lo(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var O5=256,p2=256,F5=512,If=class{constructor(t){this._cubeMapGenerator=new Wh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Vh(6/r),16),O5),a=Math.min(2*o,p2),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Xh(o,!1,!1),n.texture.minFilter=Bn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=B5());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ys||t.mapping===$s?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Vh(i),p2),F5);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function B5(){return Lo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},es={basic:{uniforms:An([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:An([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:An([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:An([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:An([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:An([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:An([bt.points,bt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:An([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:An([bt.common,bt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:An([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:An([bt.sprite,bt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:An([bt.common,bt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:An([bt.lights,bt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};es.physical={uniforms:An([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Gh={r:0,b:0,g:0},z5=new Ce,N2=new Wt;N2.set(-1,0,0,0,1,0,0,0,1);function k5(s,t,e,n,i,r){let o=new ae(0),a=i===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,m=null;function x(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let g=y.mapping;(g===ys||g===$s||g===Va||g===Ga)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(T):y=t.get(y)}return y}function p(T){let y=T.background,g=u.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},u.set(T,g));let w=T.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==w){let P=y.image;if(!(P&&(y.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new If(s)),g.renderTarget=m.fromTexture(y,w,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function _(T){let y=!1,g=x(T);g===null?E(o,a):g&&g.isColor&&(E(g,1),y=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(T,y){let g=x(y);g&&g.isCubeTexture?(c===void 0&&(c=new Jn(new To(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Lr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z5.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(N2),c.material.toneMapped=se.getTransfer(g.colorSpace)!==ge,(h!==g||f!==g.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,d=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Jn(new Fa(2,2),new $n({name:"BackgroundMaterial",uniforms:Lr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=se.getTransfer(g.colorSpace)!==ge,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,d=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,y){T.getRGB(Gh,yf(s)),e.buffers.color.setClear(Gh.r,Gh.g,Gh.b,y,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(T,y=1){o.set(T),a=y,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,E(o,a)},render:_,addToRenderList:v,dispose:S}}function V5(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(U,D,I,O,z){let H=!1,F=f(U,O,I,D);r!==F&&(r=F,c(r.object)),H=u(U,O,I,z),H&&m(U,O,I,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,S(U,D,I,O),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function f(U,D,I,O){let z=O.wireframe===!0,H=n[D.id];H===void 0&&(H={},n[D.id]=H);let F=U.isInstancedMesh===!0?U.id:0,Z=H[F];Z===void 0&&(Z={},H[F]=Z);let X=Z[I.id];X===void 0&&(X={},Z[I.id]=X);let R=X[z];return R===void 0&&(R=d(l()),X[z]=R),R}function d(U){let D=[],I=[],O=[];for(let z=0;z<e;z++)D[z]=0,I[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:O,object:U,attributes:{},index:null}}function u(U,D,I,O){let z=r.attributes,H=D.attributes,F=0,Z=I.getAttributes();for(let X in Z)if(Z[X].location>=0){let ct=z[X],yt=H[X];if(yt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(yt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(yt=U.instanceColor)),ct===void 0||ct.attribute!==yt||yt&&ct.data!==yt.data)return!0;F++}return r.attributesNum!==F||r.index!==O}function m(U,D,I,O){let z={},H=D.attributes,F=0,Z=I.getAttributes();for(let X in Z)if(Z[X].location>=0){let ct=H[X];ct===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(ct=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(ct=U.instanceColor));let yt={};yt.attribute=ct,ct&&ct.data&&(yt.data=ct.data),z[X]=yt,F++}r.attributes=z,r.attributesNum=F,r.index=O}function x(){let U=r.newAttributes;for(let D=0,I=U.length;D<I;D++)U[D]=0}function p(U){_(U,0)}function _(U,D){let I=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;I[U]=1,O[U]===0&&(s.enableVertexAttribArray(U),O[U]=1),z[U]!==D&&(s.vertexAttribDivisor(U,D),z[U]=D)}function v(){let U=r.newAttributes,D=r.enabledAttributes;for(let I=0,O=D.length;I<O;I++)D[I]!==U[I]&&(s.disableVertexAttribArray(I),D[I]=0)}function E(U,D,I,O,z,H,F){F===!0?s.vertexAttribIPointer(U,D,I,z,H):s.vertexAttribPointer(U,D,I,O,z,H)}function S(U,D,I,O){x();let z=O.attributes,H=I.getAttributes(),F=D.defaultAttributeValues;for(let Z in H){let X=H[Z];if(X.location>=0){let R=z[Z];if(R===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(R=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(R=U.instanceColor)),R!==void 0){let ct=R.normalized,yt=R.itemSize,zt=t.get(R);if(zt===void 0)continue;let J=zt.buffer,ft=zt.type,St=zt.bytesPerElement,wt=ft===s.INT||ft===s.UNSIGNED_INT||R.gpuType===rh;if(R.isInterleavedBufferAttribute){let pt=R.data,It=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,_e=R.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let At=0;At<X.locationSize;At++)_(X.location+At,pt.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let At=0;At<X.locationSize;At++)p(X.location+At);s.bindBuffer(s.ARRAY_BUFFER,J);for(let At=0;At<X.locationSize;At++)E(X.location+At,yt/X.locationSize,ft,ct,It*St,(_e+yt/X.locationSize*At)*St,wt)}else{if(R.isInstancedBufferAttribute){for(let pt=0;pt<X.locationSize;pt++)_(X.location+pt,R.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let pt=0;pt<X.locationSize;pt++)p(X.location+pt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let pt=0;pt<X.locationSize;pt++)E(X.location+pt,yt/X.locationSize,ft,ct,yt*St,yt/X.locationSize*pt*St,wt)}}else if(F!==void 0){let ct=F[Z];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(X.location,ct);break;case 3:s.vertexAttrib3fv(X.location,ct);break;case 4:s.vertexAttrib4fv(X.location,ct);break;default:s.vertexAttrib1fv(X.location,ct)}}}}v()}function T(){P();for(let U in n){let D=n[U];for(let I in D){let O=D[I];for(let z in O){let H=O[z];for(let F in H)h(H[F].object),delete H[F];delete O[z]}}delete n[U]}}function y(U){if(n[U.id]===void 0)return;let D=n[U.id];for(let I in D){let O=D[I];for(let z in O){let H=O[z];for(let F in H)h(H[F].object),delete H[F];delete O[z]}}delete n[U.id]}function g(U){for(let D in n){let I=n[D];for(let O in I){let z=I[O];if(z[U.id]===void 0)continue;let H=z[U.id];for(let F in H)h(H[F].object),delete H[F];delete z[U.id]}}}function w(U){for(let D in n){let I=n[D],O=U.isInstancedMesh===!0?U.id:0,z=I[O];if(z!==void 0){for(let H in z){let F=z[H];for(let Z in F)h(F[Z].object),delete F[Z];delete z[H]}delete I[O],Object.keys(I).length===0&&delete n[D]}}}function P(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function G5(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function H5(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(g){return!(g!==Ui&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let w=g===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ui&&g!==Mi&&!w&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:S,maxSamples:T,samples:y}}function W5(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Ii,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,_=s.get(f);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,E=v*4,S=_.clippingState||null;l.value=S,S=h(m,d,E,u);for(let T=0;T!==E;++T)S[T]=e[T];_.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let _=u+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<_)&&(p=new Float32Array(_));for(let E=0,S=u;E!==x;++E,S+=4)o.copy(f[E]).applyMatrix4(v,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var m2=256,X5=3,q5=20,U2=256,O2=16,Y5=3,Z5=new W,J5=new ae,qh=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Z5}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(J5));let p=new Eo(n,i,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(m2,Vh(t))}_fromTexture(t,e){t.mapping===ys||t.mapping===$s?this._setSize(t.image.length===0?m2:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xh(t,!1,!1),n=Math.log2(t)-X5;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$5(),this._integrationMaterial=K5());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/O2);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Y5)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(U2*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Q5());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function $5(){return Lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${U2}u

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
	`)}function K5(){return Lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:O2}},`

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
	`)}function Q5(){return Lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q5}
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
	`)}function j5(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Va||u===Ga)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Qa(m.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===Va||u===Ga,x=u===ys||u===$s;if(m||x){let p=e.get(d),_=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new qh(s)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new qh(s)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,u){return u===Va?d.mapping=ys:u===Ga&&(d.mapping=$s),d}function l(d){let u=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function t6(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&qi("WebGLRenderer: "+n+" extension not supported."),i}}}function e6(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],s.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,_=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,E=p.count>=65535?La:Ia,S=new E(Math.ceil(v/3)*6,1),T=S.array;if(x!==null){let g=x.array;_=x.version;for(let w=0,P=0;w<v;w+=3){let A=g[w+0],U=g[w+1],D=g[w+2];T[P++]=A,T[P++]=U,T[P++]=U,T[P++]=D,T[P++]=D,T[P++]=A}}else{_=p.version;for(let g=0,w=0;g<v;g+=3){let P=g+0,A=g+1,U=g+2;T[w++]=P,T[w++]=A,T[w++]=A,T[w++]=U,T[w++]=U,T[w++]=P}}S.version=_;let y=r.get(m);y&&t.remove(y),r.set(m,S)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in i){let x=i[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function n6(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,u){u!==0&&(s.drawElementsInstanced(n,d,r,f*o,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let x=0;for(let p=0;p<u;p++)x+=d[p];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function i6(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:kt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function s6(s,t,e){let n=new WeakMap,i=new Re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let P=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;u===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let S=a.attributes.position.count*E,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let y=new Float32Array(S*T*4*f),g=new Aa(y,S,T,f);g.type=Mi,g.needsUpdate=!0;let w=E*4;for(let A=0;A<f;A++){let U=p[A],D=_[A],I=v[A],O=S*T*4*A;for(let z=0;z<U.count;z++){let H=z*w;u===!0&&(i.fromBufferAttribute(U,z),y[O+H+0]=i.x,y[O+H+1]=i.y,y[O+H+2]=i.z,y[O+H+3]=0),m===!0&&(i.fromBufferAttribute(D,z),y[O+H+4]=i.x,y[O+H+5]=i.y,y[O+H+6]=i.z,y[O+H+7]=0),x===!0&&(i.fromBufferAttribute(I,z),y[O+H+8]=i.x,y[O+H+9]=i.y,y[O+H+10]=i.z,y[O+H+11]=I.itemSize===4?i.w:1)}}d={count:f,texture:g,size:new re(S,T)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function r6(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var o6={[$d]:"LINEAR_TONE_MAPPING",[Kd]:"REINHARD_TONE_MAPPING",[Qd]:"CINEON_TONE_MAPPING",[jd]:"ACES_FILMIC_TONE_MAPPING",[ef]:"AGX_TONE_MAPPING",[nf]:"NEUTRAL_TONE_MAPPING",[tf]:"CUSTOM_TONE_MAPPING"};function a6(s,t,e,n,i,r){let o=new ci(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new zn;h.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rn([0,2,0,0,2,0],2));let f=new Gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Jn(h,f),u=new eh(-1,1,1,-1,0,1),m=null,x=null,p=!1,_,v=null,E=[],S=!1,T=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),l!==null&&l.setSize(y,g);for(let w=0;w<E.length;w++){let P=E[w];P.setSize&&P.setSize(y,g)}},this.setEffects=function(y){E=y,S=E.length>0&&E[0].isRenderPass===!0;let g=o.width,w=o.height;E.length>0&&a===null&&(a=new ci(g,w,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new ci(g,w,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&E.some(A=>A.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new vs(g,w),r===!0&&(c.format=ji,c.type=Ir)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let A=0;A<E.length;A++){let U=E[A];U.setSize&&U.setSize(g,w),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(y,g){if(p||y.toneMapping===Qi&&E.length===0)return!1;if(v=g,g!==null){let w=g.width,P=g.height;(o.width!==w||o.height!==P)&&this.setSize(w,P)}return S===!1&&y.setRenderTarget(o),_=y.toneMapping,y.toneMapping=Qi,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=_,p=!0;let g=performance.now(),w=(g-T)/1e3;T=g;let P=o,A=a;for(let U=0;U<E.length;U++){let D=E[U];D.enabled!==!1&&(D.render(y,A,P,w),D.needsSwap!==!1&&(P=A,A=A===a?l:a))}if(m!==y.outputColorSpace||x!==y.toneMapping){m=y.outputColorSpace,x=y.toneMapping,f.defines={},se.getTransfer(m)===ge&&(f.defines.SRGB_TRANSFER="");let U=o6[x];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(v),y.render(d,u),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var F2=new Zn,B2=new vs(1,1),z2=new Na(1),k2=new Aa,V2=new Uc,G2=new Da,g2=[],_2=[],x2=new Float32Array(16),v2=new Float32Array(9),y2=new Float32Array(4);function Do(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=g2[i];if(r===void 0&&(r=new Float32Array(i),g2[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function on(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function an(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Zh(s,t){let e=_2[t];e===void 0&&(e=new Int32Array(t),_2[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function l6(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function c6(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2fv(this.addr,t),an(e,t)}}function h6(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;s.uniform3fv(this.addr,t),an(e,t)}}function u6(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4fv(this.addr,t),an(e,t)}}function d6(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;y2.set(n),s.uniformMatrix2fv(this.addr,!1,y2),an(e,n)}}function f6(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;v2.set(n),s.uniformMatrix3fv(this.addr,!1,v2),an(e,n)}}function p6(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;x2.set(n),s.uniformMatrix4fv(this.addr,!1,x2),an(e,n)}}function m6(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function g6(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2iv(this.addr,t),an(e,t)}}function _6(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3iv(this.addr,t),an(e,t)}}function x6(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4iv(this.addr,t),an(e,t)}}function v6(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function y6(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2uiv(this.addr,t),an(e,t)}}function S6(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3uiv(this.addr,t),an(e,t)}}function M6(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4uiv(this.addr,t),an(e,t)}}function Jh(s){return s.version===0&&(s.compareFunction=gf,s.needsUpdate=!0),s}function b6(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Jh(B2):r=F2,e.setTexture2D(t||r,i)}function w6(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||V2,i)}function T6(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Jh(z2):r=G2,e.setTextureCube(t||r,i)}function E6(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||k2,i)}function A6(s){switch(s){case 5126:return l6;case 35664:return c6;case 35665:return h6;case 35666:return u6;case 35674:return d6;case 35675:return f6;case 35676:return p6;case 5124:case 35670:return m6;case 35667:case 35671:return g6;case 35668:case 35672:return _6;case 35669:case 35673:return x6;case 5125:return v6;case 36294:return y6;case 36295:return S6;case 36296:return M6;case 35678:case 36198:case 36298:case 36306:case 35682:return b6;case 35679:case 36299:case 36307:return w6;case 35680:case 36300:case 36308:case 36293:return T6;case 36289:case 36303:case 36311:case 36292:return E6}}function C6(s,t){s.uniform1fv(this.addr,t)}function R6(s,t){let e=Do(t,this.size,2);s.uniform2fv(this.addr,e)}function P6(s,t){let e=Do(t,this.size,3);s.uniform3fv(this.addr,e)}function I6(s,t){let e=Do(t,this.size,4);s.uniform4fv(this.addr,e)}function L6(s,t){let e=Do(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function D6(s,t){let e=Do(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function N6(s,t){let e=Do(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function U6(s,t){s.uniform1iv(this.addr,t)}function O6(s,t){s.uniform2iv(this.addr,t)}function F6(s,t){s.uniform3iv(this.addr,t)}function B6(s,t){s.uniform4iv(this.addr,t)}function z6(s,t){s.uniform1uiv(this.addr,t)}function k6(s,t){s.uniform2uiv(this.addr,t)}function V6(s,t){s.uniform3uiv(this.addr,t)}function G6(s,t){s.uniform4uiv(this.addr,t)}function H6(s,t,e){let n=this.cache,i=t.length,r=Zh(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Jh(B2):o=F2;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function W6(s,t,e){let n=this.cache,i=t.length,r=Zh(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||V2,r[o])}function X6(s,t,e){let n=this.cache,i=t.length,r=Zh(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Jh(z2):o=G2;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function q6(s,t,e){let n=this.cache,i=t.length,r=Zh(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||k2,r[o])}function Y6(s){switch(s){case 5126:return C6;case 35664:return R6;case 35665:return P6;case 35666:return I6;case 35674:return L6;case 35675:return D6;case 35676:return N6;case 5124:case 35670:return U6;case 35667:case 35671:return O6;case 35668:case 35672:return F6;case 35669:case 35673:return B6;case 5125:return z6;case 36294:return k6;case 36295:return V6;case 36296:return G6;case 35678:case 36198:case 36298:case 36306:case 35682:return H6;case 35679:case 36299:case 36307:return W6;case 35680:case 36300:case 36308:case 36293:return X6;case 36289:case 36303:case 36311:case 36292:return q6}}var Lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A6(e.type)}},Df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y6(e.type)}},Nf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Rf=/(\w+)(\])?(\[|\.)?/g;function S2(s,t){s.seq.push(t),s.map[t.id]=t}function Z6(s,t,e){let n=s.name,i=n.length;for(Rf.lastIndex=0;;){let r=Rf.exec(n),o=Rf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){S2(e,c===void 0?new Lf(a,s,t):new Df(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Nf(a),S2(e,f)),e=f}}}var Io=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Z6(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function M2(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var J6=37297,$6=0;function K6(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var b2=new Wt;function Q6(s){se._getMatrix(b2,se.workingColorSpace,s);let t=`mat3( ${b2.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(s)){case wa:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function w2(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+K6(s.getShaderSource(t),a)}else return r}function j6(s,t){let e=Q6(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tx={[$d]:"Linear",[Kd]:"Reinhard",[Qd]:"Cineon",[jd]:"ACESFilmic",[ef]:"AgX",[nf]:"Neutral",[tf]:"Custom"};function ex(s,t){let e=tx[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hh=new W;function nx(){se.getLuminanceCoefficients(Hh);let s=Hh.x.toFixed(4),t=Hh.y.toFixed(4),e=Hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function sx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ka(s){return s!==""}function T2(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E2(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uf(s){return s.replace(ox,ax)}function ax(s,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uf(e)}var lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function A2(s){return s.replace(lx,cx)}function cx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function C2(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var hx={[ka]:"SHADOWMAP_TYPE_PCF",[Ao]:"SHADOWMAP_TYPE_VSM"};function ux(s){return hx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dx={[$s]:"ENVMAP_MODE_REFRACTION"};function fx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":dx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var px={[Jd]:"ENVMAP_BLENDING_MULTIPLY",[q0]:"ENVMAP_BLENDING_MIX",[Y0]:"ENVMAP_BLENDING_ADD"};function mx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":px[s.combine]||"ENVMAP_BLENDING_NONE"}function gx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ux(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fx(e),f=mx(e),d=ix(e),u=sx(r),m=i.createProgram(),x,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ka).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ka).join(`
`),p.length>0&&(p+=`
`)):(x=[C2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),p=[C2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Qi?ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,j6("linearToOutputTexel",e.outputColorSpace),nx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ka).join(`
`)),o=Uf(o),o=T2(o,e),o=E2(o,e),a=Uf(a),a=T2(a,e),a=E2(a,e),o=A2(o),a=A2(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===_f?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+x+o,E=_+p+a,S=M2(i,i.VERTEX_SHADER,v),T=M2(i,i.FRAGMENT_SHADER,E);i.attachShader(m,S),i.attachShader(m,T),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function y(A){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(m)||"",D=i.getShaderInfoLog(S)||"",I=i.getShaderInfoLog(T)||"",O=U.trim(),z=D.trim(),H=I.trim(),F=!0,Z=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,S,T);else{let X=w2(i,S,"vertex"),R=w2(i,T,"fragment");kt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+X+`
`+R)}else O!==""?Bt("WebGLProgram: Program Info Log:",O):(z===""||H==="")&&(Z=!1);Z&&(A.diagnostics={runnable:F,programLog:O,vertexShader:{log:z,prefix:x},fragmentShader:{log:H,prefix:p}})}i.deleteShader(S),i.deleteShader(T),g=new Io(i,m),w=rx(i,m)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(m,J6)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$6++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}var _x=0,Of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ff(t),e.set(t,n)),n}},Ff=class{constructor(t){this.id=_x++,this.code=t,this.usedTimes=0}};function xx(s){return s===Ks||s===Ya||s===Za}function vx(s,t,e,n,i,r){let o=new Ca,a=new Of,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,w,P,A,U,D){let I=A.fog,O=U.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=t.get(g.envMap||z,H),Z=d[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&Bt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let R=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ct=R!==void 0?R.length:0,yt=0;O.morphAttributes.position!==void 0&&(yt=1),O.morphAttributes.normal!==void 0&&(yt=2),O.morphAttributes.color!==void 0&&(yt=3);let zt,J,ft,St;if(Z){let tt=es[Z];zt=tt.vertexShader,J=tt.fragmentShader}else{zt=g.vertexShader,J=g.fragmentShader;let tt=a.getVertexShaderStage(g),_t=a.getFragmentShaderStage(g);a.update(g,tt,_t),ft=tt.id,St=_t.id}let wt=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),It=U.isInstancedMesh===!0,_e=U.isBatchedMesh===!0,At=!!g.map,Xt=!!g.matcap,Nt=!!F,Ut=Nt&&F.isPMREMTexture===!0,he=!!g.aoMap,ee=!!g.lightMap,$=!!g.bumpMap&&g.wireframe===!1,Qt=!!g.normalMap,We=!!g.displacementMap,we=!!g.emissiveMap,ne=!!g.metalnessMap,Fe=!!g.roughnessMap,Xe=g.anisotropy>0,B=g.clearcoat>0,de=g.diffuseRoughness>0,le=g.dispersion>0,Ht=g.retroreflectivity>0,ut=g.iridescence>0,ue=g.sheen>0,Dt=g.transmission>0,Ft=Xe&&!!g.anisotropyMap,C=B&&!!g.clearcoatMap,M=B&&!!g.clearcoatNormalMap,k=B&&!!g.clearcoatRoughnessMap,st=de&&!!g.diffuseRoughnessMap,et=ut&&!!g.iridescenceMap,dt=ut&&!!g.iridescenceThicknessMap,mt=ue&&!!g.sheenColorMap,G=ue&&!!g.sheenRoughnessMap,Q=!!g.specularMap,ht=!!g.specularColorMap,Mt=!!g.specularIntensityMap,L=Dt&&!!g.transmissionMap,K=Dt&&!!g.thicknessMap,rt=!!g.gradientMap,at=!!g.alphaMap,gt=g.alphaTest>0,nt=!!g.alphaHash,lt=!!g.extensions,j=Qi;g.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(j=s.toneMapping);let it=Ut?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ot={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:zt,fragmentShader:J,defines:g.defines,customVertexShaderID:ft,customFragmentShaderID:St,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:_e,batchingColor:_e&&U._colorsTexture!==null,instancing:It,instancingColor:It&&U.instanceColor!==null,instancingMorph:It&&U.morphTexture!==null,outputColorSpace:wt===null?s.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:At,matcap:Xt,envMap:Nt,envMapMode:Nt&&F.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?it.length-1:null,envMapSize:Ut?it[0].width:null,aoMap:he,lightMap:ee,bumpMap:$,normalMap:Qt,displacementMap:We,emissiveMap:we,normalMapObjectSpace:Qt&&g.normalMapType===$0,normalMapTangentSpace:Qt&&g.normalMapType===ff,packedNormalMap:Qt&&g.normalMapType===ff&&xx(g.normalMap.format),metalnessMap:ne,roughnessMap:Fe,anisotropy:Xe,anisotropyMap:Ft,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:de,diffuseRoughnessMap:st,dispersion:le,retroreflection:Ht,iridescence:ut,iridescenceMap:et,iridescenceThicknessMap:dt,sheen:ue,sheenColorMap:mt,sheenRoughnessMap:G,specularMap:Q,specularColorMap:ht,specularIntensityMap:Mt,transmission:Dt,transmissionMap:L,thicknessMap:K,gradientMap:rt,opaque:g.transparent===!1&&g.blending===Co&&g.alphaToCoverage===!1,alphaMap:at,alphaTest:gt,alphaHash:nt,combine:g.combine,mapUv:At&&u(g.map.channel),aoMapUv:he&&u(g.aoMap.channel),lightMapUv:ee&&u(g.lightMap.channel),bumpMapUv:$&&u(g.bumpMap.channel),normalMapUv:Qt&&u(g.normalMap.channel),displacementMapUv:We&&u(g.displacementMap.channel),emissiveMapUv:we&&u(g.emissiveMap.channel),metalnessMapUv:ne&&u(g.metalnessMap.channel),roughnessMapUv:Fe&&u(g.roughnessMap.channel),anisotropyMapUv:Ft&&u(g.anisotropyMap.channel),clearcoatMapUv:C&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:G&&u(g.sheenRoughnessMap.channel),specularMapUv:Q&&u(g.specularMap.channel),specularColorMapUv:ht&&u(g.specularColorMap.channel),specularIntensityMapUv:Mt&&u(g.specularIntensityMap.channel),transmissionMapUv:L&&u(g.transmissionMap.channel),thicknessMapUv:K&&u(g.thicknessMap.channel),alphaMapUv:at&&u(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Qt||Xe),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(At||at),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&Qt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:yt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(tt=>tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:j,decodeVideoTexture:At&&g.map.isVideoTexture===!0&&se.getTransfer(g.map.colorSpace)===ge,decodeVideoTextureEmissive:we&&g.emissiveMap.isVideoTexture===!0&&se.getTransfer(g.emissiveMap.colorSpace)===ge,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ki,flipSided:g.side===pn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:lt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&g.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function x(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)w.push(P),w.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(p(w,g),_(w,g)),w.push(g.customProgramCacheKey),w.join()}function p(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function _(g,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let w=d[g.type],P;if(w){let A=es[w];P=c2.clone(A.uniforms)}else P=g.uniforms;return P}function E(g,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new gx(s,w,g,i),c.push(P),h.set(w,P)),P}function S(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function y(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:y}}function yx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Sx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function R2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function P2(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,m,x,p,_){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:u,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:_},s[t]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=m,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=_),t++,v}function l(d,u,m,x,p,_,v){v.reversedDepth===!0&&(p=-p);let E=a(d,u,m,x,p,_);m.transmission>0?n.push(E):m.transparent===!0?i.push(E):e.push(E)}function c(d,u,m,x,p,_){let v=a(d,u,m,x,p,_);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,u){e.length>1&&e.sort(d||Sx),n.length>1&&n.sort(u||R2),i.length>1&&i.sort(u||R2)}function f(){for(let d=t,u=s.length;d<u;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function Mx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new P2,s.set(n,[o])):i>=r.length?(o=new P2,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function bx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new ae};break;case"SpotLight":e={position:new W,direction:new W,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=e,e}}}function wx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Tx=0;function Ex(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ax(s){let t=new bx,e=wx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,r=new Ce,o=new Ce;function a(c){let h=0,f=0,d=0,u=0,m=0,x=0,p=0,_=0,v=0,E=0,S=0,T=0,y=0,g=0,w=0,P=0;c.sort(Ex);for(let U=0,D=c.length;U<D;U++){let I=c[U],O=I.color,z=I.intensity,H=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ks?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*z,f+=O.g*z,d+=O.b*z;else if(I.isSunLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,R=e.get(I);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=R,n.sunShadowMap[m]=F;let ct=X.getViewportCount();for(let yt=0;yt<ct;yt++)n.sunShadowMatrix[x+yt]=X.getMatrix(yt),n.sunShadowCascade[x+yt]=X._cascadeData[yt];x+=ct,m++}n.sun[u]=Z,u++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,R=e.get(I);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,n.directionalShadow[p]=R,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=I.shadow.matrix,T++}n.directional[p]=Z,p++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(O).multiplyScalar(z),Z.distance=H,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[v]=Z;let X=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,X.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[v]=X.matrix,I.castShadow){let R=e.get(I);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,n.spotShadow[v]=R,n.spotShadowMap[v]=F,g++}v++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(O).multiplyScalar(z),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=Z,E++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let X=I.shadow,R=e.get(I);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,R.shadowCameraNear=X.camera.near,R.shadowCameraFar=X.camera.far,n.pointShadow[_]=R,n.pointShadowMap[_]=F,n.pointShadowMatrix[_]=I.shadow.matrix,y++}n.point[_]=Z,_++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(z),Z.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[S]=Z,S++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let A=n.hash;(A.sunLength!==u||A.directionalLength!==p||A.pointLength!==_||A.spotLength!==v||A.rectAreaLength!==E||A.hemiLength!==S||A.numSunShadows!==m||A.numDirectionalShadows!==T||A.numPointShadows!==y||A.numSpotShadows!==g||A.numSpotMaps!==w)&&(n.sun.length=u,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=_,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,A.sunLength=u,A.directionalLength=p,A.pointLength=_,A.spotLength=v,A.rectAreaLength=E,A.hemiLength=S,A.numSunShadows=m,A.numDirectionalShadows=T,A.numPointShadows=y,A.numSpotShadows=g,A.numSpotMaps=w,n.version=Tx++)}function l(c,h){let f=0,d=0,u=0,m=0,x=0,p=0,_=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let S=c[v];if(S.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(_),f++}else if(S.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),d++}else if(S.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),m++}else if(S.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(_),o.identity(),r.copy(S.matrixWorld),r.premultiply(_),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(_),u++}else if(S.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(_),p++}}}return{setup:a,setupView:l,state:n}}function I2(s){let t=new Ax(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),i.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Cx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new I2(s),t.set(i,[a])):r>=o.length?(a=new I2(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Px=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ix=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Lx=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],L2=new Ce,$a=new W,Pf=new W;function Dx(s,t,e){let n=new wr,i=new re,r=new re,o=new Re,a=new Hc,l=new Wc,c={},h=e.maxTextureSize,f={[Js]:pn,[pn]:Js,[Ki]:Ki},d=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Rx,fragmentShader:Px}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new zn;m.setAttribute("position",new Yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Jn(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ka;let _=this.type;this.render=function(y,g,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===A0&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ka);let P=s.getRenderTarget(),A=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Cr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=_!==this.type;I&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=y.length;O<z;O++){let H=y[O],F=H.shadow;if(F===void 0){Bt("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let Z=F.getFrameExtents();i.multiply(Z),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,F.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ao){if(H.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new ci(i.x,i.y,{format:Ks,type:Ni,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new vs(i.x,i.y,Mi),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=Zi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Oe,F.map.depthTexture.magFilter=Oe}else H.isPointLight?(F.map=new Qa(i.x),F.map.depthTexture=new Na(i.x,Di)):(F.map=new ci(i.x,i.y),F.map.depthTexture=new vs(i.x,i.y,Di)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=Zi,this.type===ka?(F.map.depthTexture.compareFunction=X?mf:pf,F.map.depthTexture.minFilter=Bn,F.map.depthTexture.magFilter=Bn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Oe,F.map.depthTexture.magFilter=Oe);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let R=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,w);let ct=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let yt=0;yt<R;yt++){let zt=F.getCamera(yt);if(H.isPointLight){let J=F.camera,ft=F.matrix,St=H.distance||J.far;St!==J.far&&(J.far=St,J.updateProjectionMatrix()),$a.setFromMatrixPosition(H.matrixWorld),J.position.copy($a),Pf.copy(J.position),Pf.add(Ix[yt]),J.up.copy(Lx[yt]),J.lookAt(Pf),J.updateMatrixWorld(),ft.makeTranslation(-$a.x,-$a.y,-$a.z),L2.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F._frustum.setFromProjectionMatrix(L2,J.coordinateSystem,J.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,yt),s.clear();else{yt===0&&(s.setRenderTarget(F.map),s.clear());let J=F.getViewport(yt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(o)}n=F.getFrustum(yt),S(g,w,zt,H,ct,this.type)}F.isPointLightShadow!==!0&&this.type===Ao&&v(F,w),F.needsUpdate=!1}_=this.type,p.needsUpdate=!1,s.setRenderTarget(P,A,U)};function v(y,g){let w=t.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new ci(i.x,i.y,{format:Ks,type:Ni}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(g,null,w,d,x,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(g,null,w,u,x,null)}function E(y,g,w,P){let A=null,U=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)A=U;else if(A=w.isPointLight===!0?l:a,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=A.uuid,I=g.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let z=O[I];z===void 0&&(z=A.clone(),O[I]=z,g.addEventListener("dispose",T)),A=z}if(A.visible=g.visible,A.wireframe=g.wireframe,P===Ao?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:f[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=s.properties.get(A);D.light=w}return A}function S(y,g,w,P,A,U){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===Ao)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let O=t.update(y),z=y.material;if(Array.isArray(z)){let H=O.groups;for(let F=0,Z=H.length;F<Z;F++){let X=H[F],R=z[X.materialIndex];if(R&&R.visible){let ct=E(y,R,P,U);y.onBeforeShadow(s,y,g,w,O,ct,X),s.renderBufferDirect(w,null,O,ct,y,X),y.onAfterShadow(s,y,g,w,O,ct,X)}}}else if(z.visible){let H=E(y,z,P,U);y.onBeforeShadow(s,y,g,w,O,H,null),s.renderBufferDirect(w,null,O,H,y,null),y.onAfterShadow(s,y,g,w,O,H,null)}}let I=y.children;for(let O=0,z=I.length;O<z;O++)S(I[O],g,w,P,A,U)}function T(y){y.target.removeEventListener("dispose",T);for(let w in c){let P=c[w],A=y.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function Nx(s,t){function e(){let L=!1,K=new Re,rt=null,at=new Re(0,0,0,0);return{setMask:function(gt){rt!==gt&&!L&&(s.colorMask(gt,gt,gt,gt),rt=gt)},setLocked:function(gt){L=gt},setClear:function(gt,nt,lt,j,it){it===!0&&(gt*=j,nt*=j,lt*=j),K.set(gt,nt,lt,j),at.equals(K)===!1&&(s.clearColor(gt,nt,lt,j),at.copy(K))},reset:function(){L=!1,rt=null,at.set(-1,0,0,0)}}}function n(){let L=!1,K=!1,rt=null,at=null,gt=null;return{setReversed:function(nt){if(K!==nt){let lt=t.get("EXT_clip_control");nt?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),K=nt;let j=gt;gt=null,this.setClear(j)}},getReversed:function(){return K},setTest:function(nt){nt?pt(s.DEPTH_TEST):It(s.DEPTH_TEST)},setMask:function(nt){rt!==nt&&!L&&(s.depthMask(nt),rt=nt)},setFunc:function(nt){if(K&&(nt=a2[nt]),at!==nt){switch(nt){case Mc:s.depthFunc(s.NEVER);break;case bc:s.depthFunc(s.ALWAYS);break;case wc:s.depthFunc(s.LESS);break;case xo:s.depthFunc(s.LEQUAL);break;case Tc:s.depthFunc(s.EQUAL);break;case Ec:s.depthFunc(s.GEQUAL);break;case Ac:s.depthFunc(s.GREATER);break;case Cc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=nt}},setLocked:function(nt){L=nt},setClear:function(nt){gt!==nt&&(gt=nt,K&&(nt=1-nt),s.clearDepth(nt))},reset:function(){L=!1,rt=null,at=null,gt=null,K=!1}}}function i(){let L=!1,K=null,rt=null,at=null,gt=null,nt=null,lt=null,j=null,it=null;return{setTest:function(ot){L||(ot?pt(s.STENCIL_TEST):It(s.STENCIL_TEST))},setMask:function(ot){K!==ot&&!L&&(s.stencilMask(ot),K=ot)},setFunc:function(ot,tt,_t){(rt!==ot||at!==tt||gt!==_t)&&(s.stencilFunc(ot,tt,_t),rt=ot,at=tt,gt=_t)},setOp:function(ot,tt,_t){(nt!==ot||lt!==tt||j!==_t)&&(s.stencilOp(ot,tt,_t),nt=ot,lt=tt,j=_t)},setLocked:function(ot){L=ot},setClear:function(ot){it!==ot&&(s.clearStencil(ot),it=ot)},reset:function(){L=!1,K=null,rt=null,at=null,gt=null,nt=null,lt=null,j=null,it=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],x=null,p=!1,_=null,v=null,E=null,S=null,T=null,y=null,g=null,w=new ae(0,0,0),P=0,A=!1,U=null,D=null,I=null,O=null,z=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Z=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=Z>=2);let R=null,ct={},yt=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),J=new Re().fromArray(yt),ft=new Re().fromArray(zt);function St(L,K,rt,at){let gt=new Uint8Array(4),nt=s.createTexture();s.bindTexture(L,nt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let lt=0;lt<rt;lt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(K+lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return nt}let wt={};wt[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),wt[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),wt[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(s.DEPTH_TEST),o.setFunc(xo),Qt(!1),We(Wd),pt(s.CULL_FACE),ee(Cr);function pt(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function It(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function _e(L,K){return L===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===K&&d[s.READ_FRAMEBUFFER]===K?!1:(s.bindFramebuffer(s.FRAMEBUFFER,K),d[s.DRAW_FRAMEBUFFER]=K,d[s.READ_FRAMEBUFFER]=K,!0):d[L]===K?!1:(s.bindFramebuffer(L,K),d[L]=K,!0)}function At(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),d[L]||null}function Xt(L,K){let rt=m,at=!1;if(L){rt=u.get(K),rt===void 0&&(rt=[],u.set(K,rt));let gt=L.textures;if(rt.length!==gt.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let nt=0,lt=gt.length;nt<lt;nt++)rt[nt]=s.COLOR_ATTACHMENT0+nt;rt.length=gt.length,at=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,at=!0);at&&s.drawBuffers(rt)}function Nt(L){return x!==L?(s.useProgram(L),x=L,!0):!1}let Ut={[Rr]:s.FUNC_ADD,[R0]:s.FUNC_SUBTRACT,[P0]:s.FUNC_REVERSE_SUBTRACT};Ut[I0]=s.MIN,Ut[L0]=s.MAX;let he={[D0]:s.ZERO,[N0]:s.ONE,[U0]:s.SRC_COLOR,[Yd]:s.SRC_ALPHA,[V0]:s.SRC_ALPHA_SATURATE,[z0]:s.DST_COLOR,[F0]:s.DST_ALPHA,[O0]:s.ONE_MINUS_SRC_COLOR,[Zd]:s.ONE_MINUS_SRC_ALPHA,[k0]:s.ONE_MINUS_DST_COLOR,[B0]:s.ONE_MINUS_DST_ALPHA,[G0]:s.CONSTANT_COLOR,[H0]:s.ONE_MINUS_CONSTANT_COLOR,[W0]:s.CONSTANT_ALPHA,[X0]:s.ONE_MINUS_CONSTANT_ALPHA};function ee(L,K,rt,at,gt,nt,lt,j,it,ot){if(L===Cr){p===!0&&(It(s.BLEND),p=!1);return}if(p===!1&&(pt(s.BLEND),p=!0),L!==C0){if(L!==_||ot!==A){if((v!==Rr||T!==Rr)&&(s.blendEquation(s.FUNC_ADD),v=Rr,T=Rr),ot)switch(L){case Co:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ro:s.blendFunc(s.ONE,s.ONE);break;case Xd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:kt("WebGLState: Invalid blending: ",L);break}else switch(L){case Co:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ro:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xd:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qd:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",L);break}E=null,S=null,y=null,g=null,w.set(0,0,0),P=0,_=L,A=ot}return}gt=gt||K,nt=nt||rt,lt=lt||at,(K!==v||gt!==T)&&(s.blendEquationSeparate(Ut[K],Ut[gt]),v=K,T=gt),(rt!==E||at!==S||nt!==y||lt!==g)&&(s.blendFuncSeparate(he[rt],he[at],he[nt],he[lt]),E=rt,S=at,y=nt,g=lt),(j.equals(w)===!1||it!==P)&&(s.blendColor(j.r,j.g,j.b,it),w.copy(j),P=it),_=L,A=!1}function $(L,K){L.side===Ki?It(s.CULL_FACE):pt(s.CULL_FACE);let rt=L.side===pn;K&&(rt=!rt),Qt(rt),L.blending===Co&&L.transparent===!1?ee(Cr):ee(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let at=L.stencilWrite;a.setTest(at),at&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ne(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):It(s.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(L){U!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),U=L)}function We(L){L!==T0?(pt(s.CULL_FACE),L!==D&&(L===Wd?s.cullFace(s.BACK):L===E0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):It(s.CULL_FACE),D=L}function we(L){L!==I&&(F&&s.lineWidth(L),I=L)}function ne(L,K,rt){L?(pt(s.POLYGON_OFFSET_FILL),(O!==K||z!==rt)&&(O=K,z=rt,o.getReversed()&&(K=-K,rt=-rt),s.polygonOffset(K,rt))):It(s.POLYGON_OFFSET_FILL)}function Fe(L){L?pt(s.SCISSOR_TEST):It(s.SCISSOR_TEST)}function Xe(L){L===void 0&&(L=s.TEXTURE0+H-1),R!==L&&(s.activeTexture(L),R=L)}function B(L,K,rt){rt===void 0&&(R===null?rt=s.TEXTURE0+H-1:rt=R);let at=ct[rt];at===void 0&&(at={type:void 0,texture:void 0},ct[rt]=at),(at.type!==L||at.texture!==K)&&(R!==rt&&(s.activeTexture(rt),R=rt),s.bindTexture(L,K||wt[L]),at.type=L,at.texture=K)}function de(){let L=ct[R];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function le(){try{s.compressedTexImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function Ht(){try{s.compressedTexImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function ut(){try{s.texSubImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function ue(){try{s.texSubImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function Dt(){try{s.compressedTexSubImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function Ft(){try{s.compressedTexSubImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function C(){try{s.texStorage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function M(){try{s.texStorage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function k(){try{s.texImage2D(...arguments)}catch(L){kt("WebGLState:",L)}}function st(){try{s.texImage3D(...arguments)}catch(L){kt("WebGLState:",L)}}function et(L){return f[L]!==void 0?f[L]:s.getParameter(L)}function dt(L,K){f[L]!==K&&(s.pixelStorei(L,K),f[L]=K)}function mt(L){J.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function G(L){ft.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),ft.copy(L))}function Q(L,K){let rt=c.get(K);rt===void 0&&(rt=new WeakMap,c.set(K,rt));let at=rt.get(L);at===void 0&&(at=s.getUniformBlockIndex(K,L.name),s.uniformBlockBinding(K,at,at),rt.set(L,at))}function ht(L,K,rt){let gt=c.get(K).get(L);l[gt]!==rt&&(s.bindBufferBase(s.UNIFORM_BUFFER,gt,rt),l[gt]=rt)}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},R=null,ct={},d={},l={},u=new WeakMap,m=[],x=null,p=!1,_=null,v=null,E=null,S=null,T=null,y=null,g=null,w=new ae(0,0,0),P=0,A=!1,U=null,D=null,I=null,O=null,z=null,J.set(0,0,s.canvas.width,s.canvas.height),ft.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:It,bindFramebuffer:_e,getBoundFramebuffer:At,drawBuffers:Xt,useProgram:Nt,setBlending:ee,setMaterial:$,setFlipSided:Qt,setCullFace:We,setLineWidth:we,setPolygonOffset:ne,setScissorTest:Fe,activeTexture:Xe,bindTexture:B,unbindTexture:de,compressedTexImage2D:le,compressedTexImage3D:Ht,texImage2D:k,texImage3D:st,pixelStorei:dt,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:ht,texStorage2D:C,texStorage3D:M,texSubImage2D:ut,texSubImage3D:ue,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Ft,scissor:mt,viewport:G,reset:Mt}}function Ux(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,f=new Set,d,u=new WeakMap,m=new Set,x=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,M){return p?new OffscreenCanvas(C,M):Ea("canvas")}function v(C,M,k){let st=1,et=Ft(C);if((et.width>k||et.height>k)&&(st=k/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(st*et.width),mt=Math.floor(st*et.height);d===void 0&&(d=_(dt,mt));let G=M?_(dt,mt):d;return G.width=dt,G.height=mt,G.getContext("2d").drawImage(C,0,0,dt,mt),Bt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+dt+"x"+mt+")."),G}else return"data"in C&&Bt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function E(C){return C.type===Mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){s.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(C,M,k,st,et,dt=!1){if(C!==null){if(s[C]!==void 0)return s[C];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let mt;st&&(mt=t.get("EXT_texture_norm16"),mt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=M;if(M===s.RED&&(k===s.FLOAT&&(G=s.R32F),k===s.HALF_FLOAT&&(G=s.R16F),k===s.UNSIGNED_BYTE&&(G=s.R8),k===s.UNSIGNED_SHORT&&mt&&(G=mt.R16_EXT),k===s.SHORT&&mt&&(G=mt.R16_SNORM_EXT)),M===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(G=s.R8UI),k===s.UNSIGNED_SHORT&&(G=s.R16UI),k===s.UNSIGNED_INT&&(G=s.R32UI),k===s.BYTE&&(G=s.R8I),k===s.SHORT&&(G=s.R16I),k===s.INT&&(G=s.R32I)),M===s.RG&&(k===s.FLOAT&&(G=s.RG32F),k===s.HALF_FLOAT&&(G=s.RG16F),k===s.UNSIGNED_BYTE&&(G=s.RG8),k===s.UNSIGNED_SHORT&&mt&&(G=mt.RG16_EXT),k===s.SHORT&&mt&&(G=mt.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(G=s.RG8UI),k===s.UNSIGNED_SHORT&&(G=s.RG16UI),k===s.UNSIGNED_INT&&(G=s.RG32UI),k===s.BYTE&&(G=s.RG8I),k===s.SHORT&&(G=s.RG16I),k===s.INT&&(G=s.RG32I)),M===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(G=s.RGB8UI),k===s.UNSIGNED_SHORT&&(G=s.RGB16UI),k===s.UNSIGNED_INT&&(G=s.RGB32UI),k===s.BYTE&&(G=s.RGB8I),k===s.SHORT&&(G=s.RGB16I),k===s.INT&&(G=s.RGB32I)),M===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(G=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(G=s.RGBA16UI),k===s.UNSIGNED_INT&&(G=s.RGBA32UI),k===s.BYTE&&(G=s.RGBA8I),k===s.SHORT&&(G=s.RGBA16I),k===s.INT&&(G=s.RGBA32I)),M===s.RGB&&(k===s.UNSIGNED_SHORT&&mt&&(G=mt.RGB16_EXT),k===s.SHORT&&mt&&(G=mt.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(G=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(G=s.R11F_G11F_B10F)),M===s.RGBA){let Q=dt?wa:se.getTransfer(et);k===s.FLOAT&&(G=s.RGBA32F),k===s.HALF_FLOAT&&(G=s.RGBA16F),k===s.UNSIGNED_BYTE&&(G=Q===ge?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&mt&&(G=mt.RGBA16_EXT),k===s.SHORT&&mt&&(G=mt.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(G=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(G=s.RGB5_A1)}return(G===s.R16F||G===s.R32F||G===s.RG16F||G===s.RG32F||G===s.RGBA16F||G===s.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function g(C,M){let k;return C?M===null||M===Di||M===Ir?k=s.DEPTH24_STENCIL8:M===Mi?k=s.DEPTH32F_STENCIL8:M===Po&&(k=s.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Di||M===Ir?k=s.DEPTH_COMPONENT24:M===Mi?k=s.DEPTH_COMPONENT32F:M===Po&&(k=s.DEPTH_COMPONENT16),k}function w(C,M){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Oe&&C.minFilter!==Bn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function P(C){let M=new WeakRef(C);n.get(C).__ref=M,m.add(M),x.register(C,M,M)}function A(C){let M=n.get(C).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function U(C){I(C.target)}function D(C){O(C.target)}function I(C){C.removeEventListener("dispose",U),A(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function O(C){C.removeEventListener("dispose",D),A(C),Z(C)}function z(){for(let C of m){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):I(M))}m.clear(),f.clear()}function H(C){let M=n.get(C);if(M.__webglInit===void 0)return;let k=C.source,st=u.get(k);if(st){let et=st[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&F(C),Object.keys(st).length===0&&u.delete(k)}n.remove(C)}function F(C){let M=n.get(C);s.deleteTexture(M.__webglTexture);let k=C.source,st=u.get(k);delete st[M.__cacheKey],o.memory.textures--}function Z(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&I(k),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let dt=0;dt<M.__webglFramebuffer[et].length;dt++)s.deleteFramebuffer(M.__webglFramebuffer[et][dt]);else s.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)s.deleteFramebuffer(M.__webglFramebuffer[et]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let st=C.textures;for(let et=0,dt=st.length;et<dt;et++){let mt=n.get(st[et]);mt.__webglTexture&&(s.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(st[et])}n.remove(C)}let X=0;function R(){X=0}function ct(){return X}function yt(C){X=C}function zt(){let C=X;return C>=i.maxTextures&&Bt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,C}function J(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function ft(C,M){let k=n.get(C);if(C.isVideoTexture&&ue(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let st=C.image;if(st===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(k,C,M);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+M)}function St(C,M){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){ee(k,C,M);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+M)}function wt(C,M){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){ee(k,C,M);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+M)}function pt(C,M){let k=n.get(C);if(C.version>0&&k.__version!==C.version){$(k,C,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+M)}let It={[Rc]:s.REPEAT,[Xi]:s.CLAMP_TO_EDGE,[Pc]:s.MIRRORED_REPEAT},_e={[Oe]:s.NEAREST,[sh]:s.NEAREST_MIPMAP_NEAREST,[rf]:s.NEAREST_MIPMAP_LINEAR,[Bn]:s.LINEAR,[Z0]:s.LINEAR_MIPMAP_NEAREST,[Pr]:s.LINEAR_MIPMAP_LINEAR},At={[Q0]:s.NEVER,[gf]:s.ALWAYS,[j0]:s.LESS,[pf]:s.LEQUAL,[t2]:s.EQUAL,[mf]:s.GEQUAL,[e2]:s.GREATER,[n2]:s.NOTEQUAL};function Xt(C,M){let k=M.magFilter,st=M.minFilter;if(M.type===Mi&&M.format!==Zi&&M.format!==ji&&t.has("OES_texture_float_linear")===!1&&((k!==Oe||st!==Oe&&st!==sh)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Oe,st=st!==Oe&&st!==Bn&&M.mipmaps.length>0?sh:Oe),s.texParameteri(C,s.TEXTURE_WRAP_S,It[M.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,It[M.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,It[M.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,_e[k]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,_e[st]),M.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,At[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Oe||M.minFilter!==rf&&M.minFilter!==Pr||M.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Nt(C,M){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",U),P(M));let st=M.source,et=u.get(st);et===void 0&&(et={},u.set(st,et));let dt=J(M);if(dt!==C.__cacheKey){et[dt]===void 0&&(et[dt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),et[dt].usedTimes++;let mt=et[C.__cacheKey];mt!==void 0&&(et[C.__cacheKey].usedTimes--,mt.usedTimes===0&&F(M)),C.__cacheKey=dt,C.__webglTexture=et[dt].texture}return k}function Ut(C,M,k){return Math.floor(Math.floor(C/k)/M)}function he(C,M,k,st){let dt=C.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,k,st,M.data);else{dt.sort((Mt,L)=>Mt.start-L.start);let mt=0;for(let Mt=1;Mt<dt.length;Mt++){let L=dt[mt],K=dt[Mt],rt=L.start+L.count,at=Ut(K.start,M.width,4),gt=Ut(L.start,M.width,4);K.start<=rt+1&&at===gt&&Ut(K.start+K.count-1,M.width,4)===at?L.count=Math.max(L.count,K.start+K.count-L.start):(++mt,dt[mt]=K)}dt.length=mt+1;let G=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let Mt=0,L=dt.length;Mt<L;Mt++){let K=dt[Mt],rt=Math.floor(K.start/4),at=Math.ceil(K.count/4),gt=rt%M.width,nt=Math.floor(rt/M.width),lt=at,j=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(s.UNPACK_SKIP_ROWS,nt),e.texSubImage2D(s.TEXTURE_2D,0,gt,nt,lt,j,k,st,M.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,G),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function ee(C,M,k){let st=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(st=s.TEXTURE_3D);let et=Nt(C,M),dt=M.source;e.bindTexture(st,C.__webglTexture,s.TEXTURE0+k);let mt=n.get(dt);if(dt.version!==mt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let j=se.getPrimaries(se.workingColorSpace),it=M.colorSpace===Ss?null:se.getPrimaries(M.colorSpace),ot=M.colorSpace===Ss||j===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=v(M.image,!1,i.maxTextureSize);Q=Dt(M,Q);let ht=r.convert(M.format,M.colorSpace),Mt=r.convert(M.type),L=y(M.internalFormat,ht,Mt,M.normalized,M.colorSpace,M.isVideoTexture);Xt(st,M);let K,rt=M.mipmaps,at=M.isVideoTexture!==!0,gt=mt.__version===void 0||et===!0,nt=dt.dataReady,lt=w(M,Q);if(M.isDepthTexture)L=g(M.format===ji,M.type),gt&&(at?e.texStorage2D(s.TEXTURE_2D,1,L,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,L,Q.width,Q.height,0,ht,Mt,null));else if(M.isDataTexture)if(rt.length>0){at&&gt&&e.texStorage2D(s.TEXTURE_2D,lt,L,rt[0].width,rt[0].height);for(let j=0,it=rt.length;j<it;j++)K=rt[j],at?nt&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,K.width,K.height,ht,Mt,K.data):e.texImage2D(s.TEXTURE_2D,j,L,K.width,K.height,0,ht,Mt,K.data);M.generateMipmaps=!1}else at?(gt&&e.texStorage2D(s.TEXTURE_2D,lt,L,Q.width,Q.height),nt&&he(M,Q,ht,Mt)):e.texImage2D(s.TEXTURE_2D,0,L,Q.width,Q.height,0,ht,Mt,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){at&&gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,L,rt[0].width,rt[0].height,Q.depth);for(let j=0,it=rt.length;j<it;j++)if(K=rt[j],M.format!==Ui)if(ht!==null)if(at){if(nt)if(M.layerUpdates.size>0){let ot=bf(K.width,K.height,M.format,M.type);for(let tt of M.layerUpdates){let _t=K.data.subarray(tt*ot/K.data.BYTES_PER_ELEMENT,(tt+1)*ot/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,tt,K.width,K.height,1,ht,_t)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,K.width,K.height,Q.depth,ht,K.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,L,K.width,K.height,Q.depth,0,K.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,K.width,K.height,Q.depth,ht,Mt,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,L,K.width,K.height,Q.depth,0,ht,Mt,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{at&&gt&&e.texStorage2D(s.TEXTURE_2D,lt,L,rt[0].width,rt[0].height);for(let j=0,it=rt.length;j<it;j++)K=rt[j],M.format!==Ui?ht!==null?at?nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,K.width,K.height,ht,K.data):e.compressedTexImage2D(s.TEXTURE_2D,j,L,K.width,K.height,0,K.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?nt&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,K.width,K.height,ht,Mt,K.data):e.texImage2D(s.TEXTURE_2D,j,L,K.width,K.height,0,ht,Mt,K.data)}else if(M.isDataArrayTexture)if(at){if(gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,L,Q.width,Q.height,Q.depth),nt)if(M.layerUpdates.size>0){let j=bf(Q.width,Q.height,M.format,M.type);for(let it of M.layerUpdates){let ot=Q.data.subarray(it*j/Q.data.BYTES_PER_ELEMENT,(it+1)*j/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,Q.width,Q.height,1,ht,Mt,ot)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ht,Mt,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,ht,Mt,Q.data);else if(M.isData3DTexture)at?(gt&&e.texStorage3D(s.TEXTURE_3D,lt,L,Q.width,Q.height,Q.depth),nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ht,Mt,Q.data)):e.texImage3D(s.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,ht,Mt,Q.data);else if(M.isFramebufferTexture){if(gt)if(at)e.texStorage2D(s.TEXTURE_2D,lt,L,Q.width,Q.height);else{let j=Q.width,it=Q.height;for(let ot=0;ot<lt;ot++)e.texImage2D(s.TEXTURE_2D,ot,L,j,it,0,ht,Mt,null),j>>=1,it>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let j=s.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==j){j.appendChild(Q),f.add(M),j.onpaint=_t=>{let Jt=_t.changedElements;for(let Gt of f)Jt.includes(Gt.image)&&(Gt.needsUpdate=!0)},j.requestPaint();return}let it;try{it=j.getElementImageDefaultSize(Q)}catch(_t){if(_t.name!=="InvalidStateError")throw _t;j.requestPaint();return}let ot=Math.ceil(it.width),tt=Math.ceil(it.height);if(ot===0||tt===0)return;(gt||C.__width!==ot||C.__height!==tt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,ot,tt,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=ot,C.__height=tt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Q,{width:ot,height:tt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(rt.length>0){if(at&&gt){let j=Ft(rt[0]);e.texStorage2D(s.TEXTURE_2D,lt,L,j.width,j.height)}for(let j=0,it=rt.length;j<it;j++)K=rt[j],at?nt&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,ht,Mt,K):e.texImage2D(s.TEXTURE_2D,j,L,ht,Mt,K);M.generateMipmaps=!1}else if(at){if(gt){let j=Ft(Q);e.texStorage2D(s.TEXTURE_2D,lt,L,j.width,j.height)}nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,Mt,Q)}else e.texImage2D(s.TEXTURE_2D,0,L,ht,Mt,Q);E(M)&&M.mipmapsAutoUpdate===!0&&S(st),mt.__version=dt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function $(C,M,k){if(M.image.length!==6)return;let st=Nt(C,M),et=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+k);let dt=n.get(et);if(et.version!==dt.__version||st===!0){e.activeTexture(s.TEXTURE0+k);let mt=se.getPrimaries(se.workingColorSpace),G=M.colorSpace===Ss?null:se.getPrimaries(M.colorSpace),Q=M.colorSpace===Ss||mt===G?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ht=M.isCompressedTexture||M.image[0].isCompressedTexture,Mt=M.image[0]&&M.image[0].isDataTexture,L=[];for(let tt=0;tt<6;tt++)!ht&&!Mt?L[tt]=v(M.image[tt],!0,i.maxCubemapSize):L[tt]=Mt?M.image[tt].image:M.image[tt],L[tt]=Dt(M,L[tt]);let K=L[0],rt=r.convert(M.format,M.colorSpace),at=r.convert(M.type),gt=y(M.internalFormat,rt,at,M.normalized,M.colorSpace),nt=M.isVideoTexture!==!0,lt=dt.__version===void 0||st===!0,j=et.dataReady,it=w(M,K);Xt(s.TEXTURE_CUBE_MAP,M);let ot;if(M.isDepthTexture){if(gt=g(M.format===ji,M.type),lt)if(nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,gt,K.width,K.height);else for(let tt=0;tt<6;tt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,gt,K.width,K.height,0,rt,at,null)}else if(ht){nt&&lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,it,gt,K.width,K.height);for(let tt=0;tt<6;tt++){ot=L[tt].mipmaps;for(let _t=0;_t<ot.length;_t++){let Jt=ot[_t];M.format!==Ui?rt!==null?nt?j&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,Jt.width,Jt.height,rt,Jt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,gt,Jt.width,Jt.height,0,Jt.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,Jt.width,Jt.height,rt,at,Jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,gt,Jt.width,Jt.height,0,rt,at,Jt.data)}}}else{if(ot=M.mipmaps,nt&&lt){ot.length>0&&it++;let tt=Ft(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,it,gt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(Mt){nt?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,L[tt].width,L[tt].height,rt,at,L[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,gt,L[tt].width,L[tt].height,0,rt,at,L[tt].data);for(let _t=0;_t<ot.length;_t++){let Gt=ot[_t].image[tt].image;nt?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,Gt.width,Gt.height,rt,at,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,gt,Gt.width,Gt.height,0,rt,at,Gt.data)}}else{nt?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,rt,at,L[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,gt,rt,at,L[tt]);for(let _t=0;_t<ot.length;_t++){let Jt=ot[_t];nt?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,rt,at,Jt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,gt,rt,at,Jt.image[tt])}}}E(M)&&M.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),dt.__version=et.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Qt(C,M,k,st,et,dt){let mt=r.convert(k.format,k.colorSpace),G=r.convert(k.type),Q=y(k.internalFormat,mt,G,k.normalized,k.colorSpace),ht=n.get(M),Mt=n.get(k);if(Mt.__renderTarget=M,!ht.__hasExternalTextures){let L=Math.max(1,M.width>>dt),K=Math.max(1,M.height>>dt);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,dt,Q,L,K,M.depth,0,mt,G,null):e.texImage2D(et,dt,Q,L,K,0,mt,G,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ut(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,et,Mt.__webglTexture,0,Ht(M)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,et,Mt.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function We(C,M,k){if(s.bindRenderbuffer(s.RENDERBUFFER,C),M.depthBuffer){let st=M.depthTexture,et=st&&st.isDepthTexture?st.type:null,dt=g(M.stencilBuffer,et),mt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ut(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ht(M),dt,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht(M),dt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,dt,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,C)}else{let st=M.textures;for(let et=0;et<st.length;et++){let dt=st[et],mt=r.convert(dt.format,dt.colorSpace),G=r.convert(dt.type),Q=y(dt.internalFormat,mt,G,dt.normalized,dt.colorSpace);ut(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ht(M),Q,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht(M),Q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Q,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(C,M,k){let st=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(M.depthTexture);et.__renderTarget=M;let dt=st?M.depthTexture.image[0]:M.depthTexture.image;(!et.__webglTexture||dt.width!==M.width||dt.height!==M.height)&&(dt.width=M.width,dt.height=M.height,M.depthTexture.needsUpdate=!0),st?pt(M.depthTexture,0):ft(M.depthTexture,0);let mt=et.__webglTexture,G=Ht(M),Q=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,ht=M.depthTexture.format===ji?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Zi)ut(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,Q,mt,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,ht,Q,mt,0);else if(M.depthTexture.format===ji)ut(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,Q,mt,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,ht,Q,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(C){let M=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),st){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=st}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let st=0;st<6;st++)we(M.__webglFramebuffer[st],C,st);else C.texture.mipmaps.length>0?we(M.__webglFramebuffer[0],C,0):we(M.__webglFramebuffer,C,0);else if(k){M.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[st]),M.__webglDepthbuffer[st]===void 0)M.__webglDepthbuffer[st]=s.createRenderbuffer(),We(M.__webglDepthbuffer[st],C,!1);else{let et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,dt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),We(M.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(C,M,k){let st=n.get(C);M!==void 0&&Qt(st.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&ne(C)}function Xe(C){let M=C.texture,k=n.get(C),st=n.get(M);C.addEventListener("dispose",D),P(C);let et=C.textures,dt=C.isWebGLCubeRenderTarget===!0,mt=et.length>1;if(mt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=M.version,o.memory.textures++),dt){k.__webglFramebuffer=[];for(let G=0;G<6;G++)if(M.mipmaps.length>0){k.__webglFramebuffer[G]=[];for(let Q=0;Q<M.mipmaps.length;Q++)k.__webglFramebuffer[G][Q]=s.createFramebuffer()}else k.__webglFramebuffer[G]=s.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let G=0;G<M.mipmaps.length;G++)k.__webglFramebuffer[G]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(mt)for(let G=0,Q=et.length;G<Q;G++){let ht=n.get(et[G]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&ut(C)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let G=0;G<et.length;G++){let Q=et[G];k.__webglColorRenderbuffer[G]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[G]);let ht=r.convert(Q.format,Q.colorSpace),Mt=r.convert(Q.type),L=y(Q.internalFormat,ht,Mt,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),K=Ht(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,L,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+G,s.RENDERBUFFER,k.__webglColorRenderbuffer[G])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),We(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),Xt(s.TEXTURE_CUBE_MAP,M);for(let G=0;G<6;G++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Qt(k.__webglFramebuffer[G][Q],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+G,Q);else Qt(k.__webglFramebuffer[G],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);E(M)?S(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let G=0,Q=et.length;G<Q;G++){let ht=et[G],Mt=n.get(ht),L=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,Mt.__webglTexture),Xt(L,ht),Qt(k.__webglFramebuffer,C,ht,s.COLOR_ATTACHMENT0+G,L,0),E(ht)&&S(L)}e.unbindTexture()}else{let G=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(G=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(G,st.__webglTexture),Xt(G,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Qt(k.__webglFramebuffer[Q],C,M,s.COLOR_ATTACHMENT0,G,Q);else Qt(k.__webglFramebuffer,C,M,s.COLOR_ATTACHMENT0,G,0);E(M)?S(G):M.mipmaps.length>0&&s.texParameteri(G,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ne(C)}function B(C){let M=C.textures;for(let k=0,st=M.length;k<st;k++){let et=M[k];if(E(et)&&et.mipmapsAutoUpdate===!0){let dt=T(C),mt=n.get(et).__webglTexture;e.bindTexture(dt,mt),S(dt),e.unbindTexture()}}}let de=[];function le(C){if(C.samples>0){if(ut(C)===!1){let M=C.textures,k=C.width,st=C.height,et=s.COLOR_BUFFER_BIT,dt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=n.get(C),G=M.length>1;if(G)for(let ht=0;ht<M.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ht=0;ht<M.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),G){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);let Mt=n.get(M[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Mt,0)}s.blitFramebuffer(0,0,k,st,0,0,k,st,et,s.NEAREST),l===!0&&(de.length=0,de.push(s.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&de.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),G)for(let ht=0;ht<M.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);let Mt=n.get(M[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,Mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Ht(C){return Math.min(i.maxSamples,C.samples)}function ut(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ue(C){let M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Dt(C,M){let k=C.colorSpace,st=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==ba&&k!==Ss&&(se.getTransfer(k)===ge?(st!==Ui||et!==ui)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",k)),M}function Ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=R,this.getTextureUnits=ct,this.setTextureUnits=yt,this.setTexture2D=ft,this.setTexture2DArray=St,this.setTexture3D=wt,this.setTextureCube=pt,this.rebindTextures=Fe,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=ut,this.dispose=z}function Ox(s,t){function e(n,i=Ss){let r,o=se.getTransfer(i);if(n===ui)return s.UNSIGNED_BYTE;if(n===oh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ah)return s.UNSIGNED_SHORT_5_5_5_1;if(n===lf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===of)return s.BYTE;if(n===af)return s.SHORT;if(n===Po)return s.UNSIGNED_SHORT;if(n===rh)return s.INT;if(n===Di)return s.UNSIGNED_INT;if(n===Mi)return s.FLOAT;if(n===Ni)return s.HALF_FLOAT;if(n===hf)return s.ALPHA;if(n===uf)return s.RGB;if(n===Ui)return s.RGBA;if(n===Zi)return s.DEPTH_COMPONENT;if(n===ji)return s.DEPTH_STENCIL;if(n===df)return s.RED;if(n===lh)return s.RED_INTEGER;if(n===Ks)return s.RG;if(n===ch)return s.RG_INTEGER;if(n===hh)return s.RGBA_INTEGER;if(n===Ha||n===Wa||n===Xa||n===qa)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uh||n===dh||n===fh||n===ph)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ph)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mh||n===gh||n===_h||n===xh||n===vh||n===Ya||n===yh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mh||n===gh)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_h)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xh)return r.COMPRESSED_R11_EAC;if(n===vh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===yh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sh||n===Mh||n===bh||n===wh||n===Th||n===Eh||n===Ah||n===Ch||n===Rh||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Th)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ah)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ch)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ph)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ih)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uh||n===Oh||n===Fh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Uh)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bh||n===zh||n===Za||n===kh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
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

}`,Bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $n({vertexShader:Fx,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jn(new Fa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zf=class extends Ji{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,x=typeof XRWebGLBinding<"u",p=new Bf,_={},v=e.getContextAttributes(),E=null,S=null,T=[],y=[],g=new re,w=null,P=null,A=new Fn;A.viewport=new Re;let U=new Fn;U.viewport=new Re;let D=[A,U],I=new nh,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ft=T[J];return ft===void 0&&(ft=new So,T[J]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(J){let ft=T[J];return ft===void 0&&(ft=new So,T[J]=ft),ft.getGripSpace()},this.getHand=function(J){let ft=T[J];return ft===void 0&&(ft=new So,T[J]=ft),ft.getHandSpace()};function H(J){let ft=y.indexOf(J.inputSource);if(ft===-1)return;let St=T[ft];St!==void 0&&(St.update(J.inputSource,J.frame,c||o),St.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",Z);for(let J=0;J<T.length;J++){let ft=y[J];ft!==null&&(y[J]=null,T[J].disconnect(ft))}O=null,z=null,p.reset();for(let J in _)delete _[J];if(t.setRenderTarget(E),u=null,d=null,f=null,i=null,S=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",F),i.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,wt=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?ji:Zi,wt=v.stencil?Ir:Di);let It={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(It),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new ci(d.textureWidth,d.textureHeight,{format:Ui,type:ui,depthTexture:new vs(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new ci(u.framebufferWidth,u.framebufferHeight,{format:Ui,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(J){for(let ft=0;ft<J.removed.length;ft++){let St=J.removed[ft],wt=y.indexOf(St);wt>=0&&(y[wt]=null,T[wt].disconnect(St))}for(let ft=0;ft<J.added.length;ft++){let St=J.added[ft],wt=y.indexOf(St);if(wt===-1){for(let It=0;It<T.length;It++)if(It>=y.length){y.push(St),wt=It;break}else if(y[It]===null){y[It]=St,wt=It;break}if(wt===-1)break}let pt=T[wt];pt&&pt.connect(St)}}function X(J,ft){ft===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ft.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let ft=J.near,St=J.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(St=p.depthFar)),I.near=U.near=A.near=ft,I.far=U.far=A.far=St,(O!==I.near||z!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,z=I.far),I.layers.mask=J.layers.mask|6,A.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;let wt=J.parent,pt=I.cameras;X(I,wt);for(let It=0;It<pt.length;It++)X(pt[It],wt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),R(J,I,wt)};function R(J,ft,St){St===null?J.matrix.copy(ft.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(ft.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ft.projectionMatrix),J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Lc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(J){return _[J]};let ct=null;function yt(J,ft){if(h=ft.getViewerPose(c||o),m=ft,h!==null){let St=h.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let wt=!1;St.length!==I.cameras.length&&(I.cameras.length=0,wt=!0);for(let At=0;At<St.length;At++){let Xt=St[At],Nt=null;if(u!==null)Nt=u.getViewport(Xt);else{let he=f.getViewSubImage(d,Xt);Nt=he.viewport,At===0&&(t.setRenderTargetTextures(S,he.colorTexture,he.depthStencilTexture),t.setRenderTarget(S))}let Ut=D[At];Ut===void 0&&(Ut=new Fn,Ut.layers.enable(At),Ut.viewport=new Re,D[At]=Ut),Ut.matrix.fromArray(Xt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Xt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),At===0&&(I.matrix.copy(Ut.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),wt===!0&&I.cameras.push(Ut)}let pt=i.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let At=f.getDepthInformation(St[0]);At&&At.isValid&&At.texture&&p.init(At,i.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let At=0;At<St.length;At++){let Xt=St[At].camera;if(Xt){let Nt=_[Xt];Nt||(Nt=new Ua,_[Xt]=Nt);let Ut=f.getCameraImage(Xt);Nt.sourceTexture=Ut}}}}for(let St=0;St<T.length;St++){let wt=y[St],pt=T[St];wt!==null&&pt!==void 0&&pt.update(wt,ft,c||o)}ct&&ct(J,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),m=null}let zt=new D2;zt.setAnimationLoop(yt),this.setAnimationLoop=function(J){ct=J},this.dispose=function(){}}},zx=new Ce,H2=new Wt;H2.set(-1,0,0,0,1,0,0,0,1);function kx(s,t){function e(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,yf(s)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function i(p,_,v,E,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),f(p,_)):_.isMeshPhongMaterial?(r(p,_),h(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),d(p,_),_.isMeshPhysicalMaterial&&u(p,_,S)):_.isMeshMatcapMaterial?(r(p,_),m(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),x(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(o(p,_),_.isLineDashedMaterial&&a(p,_)):_.isPointsMaterial?l(p,_,v,E):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,e(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===pn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,e(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===pn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,e(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,e(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let v=t.get(_),E=v.envMap,S=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(zx.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(H2),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,p.aoMapTransform))}function o(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform))}function a(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,v,E){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*v,p.scale.value=E*.5,_.map&&(p.map.value=_.map,e(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function f(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function d(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function u(p,_,v){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===pn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,_){_.matcap&&(p.matcap.value=_.matcap)}function x(p,_){let v=t.get(_).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Vx(s,t,e,n){let i={},r={};function o(v,E){let S=E.program;n.uniformBlockBinding(v,S,i[v.id])}function a(v,E){let S=i[v.id];S===void 0&&(m(v),S=l(v),i[v.id]=S,v.addEventListener("dispose",p));let T=E.program;n.updateUBOMapping(v,T);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let E=s.createBuffer(),S=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,S,T),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(v){let E=i[v.id],S=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let y=0,g=S.length;y<g;y++){let w=S[y];if(Array.isArray(w))for(let P=0,A=w.length;P<A;P++)h(w[P],y,P,T);else h(w,y,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,E,S,T){if(d(v,E,S,T)===!0){let y=v.__offset,g=v.value;if(Array.isArray(g)){let w=0;for(let P=0;P<g.length;P++){let A=g[P],U=x(A,!0);f(A,v.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,v.__data)}}function f(v,E,S){typeof v=="number"||typeof v=="boolean"?E[S]=v:v.isMatrix3?(E[S]=v.elements[0],E[S+1]=v.elements[1],E[S+2]=v.elements[2],E[S+3]=0,E[S+4]=v.elements[3],E[S+5]=v.elements[4],E[S+6]=v.elements[5],E[S+7]=0,E[S+8]=v.elements[6],E[S+9]=v.elements[7],E[S+10]=v.elements[8],E[S+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-S),S):v.toArray(E,S)}function d(v,E,S,T){let y=v.value,g=E+"_"+S;if(Array.isArray(y)){T[g]===void 0&&(T[g]=[]);let w=T[g],P=!1;for(let A=0;A<y.length;A++)u(y[A],w,A)===!0&&(P=!0);return P}return u(y,T,g)}function u(v,E,S){if(E[S]===void 0)return typeof v=="number"||typeof v=="boolean"?E[S]=v:ArrayBuffer.isView(v)?E[S]=v.slice():E[S]=v.clone(),!0;{let T=E[S];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return E[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){let E=v.uniforms,S=0,T=16;for(let g=0,w=E.length;g<w;g++){let P=Array.isArray(E[g])?E[g]:[E[g]];for(let A=0,U=P.length;A<U;A++){let D=P[A],I=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(E[g])||Array.isArray(D.value),z=S;for(let F=0,Z=I.length;F<Z;F++){let X=I[F],R=x(X,O),ct=S%T,yt=ct%R.boundary,zt=ct+yt;S+=yt,zt!==0&&T-zt<R.storage&&(S+=T-zt),F===0&&(z=S),S+=R.storage}let H=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new H((S-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let y=S%T;return y>0&&(S+=T-y),v.__size=S,v.__cache={},this}function x(v,E){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){let E=v.target;E.removeEventListener("dispose",p),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function _(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:_}}var Gx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function Hx(){return ts===null&&(ts=new Fc(Gx,16,16,Ks,Ni),ts.name="DFG_LUT",ts.minFilter=Bn,ts.magFilter=Bn,ts.wrapS=Xi,ts.wrapT=Xi,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var Yh=class{constructor(t={}){let{canvas:e=s2(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ui}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=u,p=new Set([hh,ch,lh]),_=new Set([ui,Di,Po,Ir,oh,ah]),v=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,g=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,D=null,I=null,O=null,z=null;this._outputColorSpace=li;let H=0,F=0,Z=null,X=-1,R=null,ct=new Re,yt=new Re,zt=null,J=new ae(0),ft=0,St=e.width,wt=e.height,pt=1,It=null,_e=null,At=new Re(0,0,St,wt),Xt=new Re(0,0,St,wt),Nt=!1,Ut=new wr,he=new Bc,ee=!1,$=!1,Qt=new Ce,We=new W,we=new Re,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Xe(){return Z===null?pt:1}let B=n;function de(b,N){return e.getContext(b,N)}let le,Ht,ut,ue,Dt,Ft,C,M,k,st,et,dt,mt,G,Q,ht,Mt,L,K,rt,at,gt,nt;try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",ot,!1),e.addEventListener("webglcontextcreationerror",tt,!1),B===null){let N="webgl2";if(B=de(N,b),B===null)throw de(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(b){throw e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",ot,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),kt("WebGLRenderer: "+b.message),b}function lt(){le=new t6(B),le.init(),at=new Ox(B,le),Ht=new H5(B,le,t,at),ut=new Nx(B,le),Ht.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),I=B.createFramebuffer(),O=B.createFramebuffer(),z=B.createFramebuffer(),ue=new i6(B),Dt=new yx,Ft=new Ux(B,le,ut,Dt,Ht,at,ue),C=new j5(A),M=new n4(B),gt=new V5(B,M),k=new e6(B,M,ue,gt),st=new r6(B,k,M,gt,ue),L=new s6(B,Ht,Ft),Q=new W5(Dt),et=new vx(A,C,le,Ht,gt,Q),dt=new kx(A,Dt),mt=new Mx,G=new Cx(le),Mt=new k5(A,C,ut,st,m,l),ht=new Dx(A,st,Ht),nt=new Vx(B,ue,Ht,ut),K=new G5(B,le,ue),rt=new n6(B,le,ue),ue.programs=et.programs,A.capabilities=Ht,A.extensions=le,A.properties=Dt,A.renderLists=mt,A.shadowMap=ht,A.state=ut,A.info=ue}x!==ui&&(P=new a6(x,e.width,e.height,a,i,r));let j=new zf(A,B);this.xr=j,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=le.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=le.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(b){b===void 0||b===pt||(pt=b,this.setSize(St,wt,!1))},this.getSize=function(b){return b.set(St,wt)},this.setSize=function(b,N,Y=!0){if(j.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=b,wt=N,e.width=Math.floor(b*pt),e.height=Math.floor(N*pt),Y===!0&&(e.style.width=b+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(St*pt,wt*pt).floor()},this.setDrawingBufferSize=function(b,N,Y){St=b,wt=N,pt=Y,e.width=Math.floor(b*Y),e.height=Math.floor(N*Y),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(x===ui){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ct)},this.getViewport=function(b){return b.copy(At)},this.setViewport=function(b,N,Y,V){b.isVector4?At.set(b.x,b.y,b.z,b.w):At.set(b,N,Y,V),ut.viewport(ct.copy(At).multiplyScalar(Xe()).round())},this.getScissor=function(b){return b.copy(Xt)},this.setScissor=function(b,N,Y,V){b.isVector4?Xt.set(b.x,b.y,b.z,b.w):Xt.set(b,N,Y,V),ut.scissor(yt.copy(Xt).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(b){ut.setScissorTest(Nt=b)},this.setOpaqueSort=function(b){It=b},this.setTransparentSort=function(b){_e=b},this.getClearColor=function(b){return b.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,Y=!0){let V=0;if(b){let q=!1;if(Z!==null){let xt=Z.texture.format;q=p.has(xt)}if(q){let xt=Z.texture.type,Rt=_.has(xt),vt=Mt.getClearColor(),Tt=Mt.getClearAlpha(),Ot=vt.r,Vt=vt.g,ie=vt.b;Rt?(v[0]=Ot,v[1]=Vt,v[2]=ie,v[3]=Tt,B.clearBufferuiv(B.COLOR,0,v)):(E[0]=Ot,E[1]=Vt,E[2]=ie,E[3]=Tt,B.clearBufferiv(B.COLOR,0,E))}else V|=B.COLOR_BUFFER_BIT}N&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",ot,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),P!==null&&P.dispose(),Mt.dispose(),mt.dispose(),G.dispose(),Ft.dispose(),Dt.dispose(),C.dispose(),st.dispose(),k.dispose(),gt.dispose(),nt.dispose(),et.dispose(),j.dispose(),j.removeEventListener("sessionstart",ye),j.removeEventListener("sessionend",pe),Qe.stop()};function it(b){b.preventDefault(),xf("WebGLRenderer: Context Lost."),U=!0}function ot(){xf("WebGLRenderer: Context Restored."),U=!1;let b=ue.autoReset,N=ht.enabled,Y=ht.autoUpdate,V=ht.needsUpdate,q=ht.type;lt(),ue.autoReset=b,ht.enabled=N,ht.autoUpdate=Y,ht.needsUpdate=V,ht.type=q}function tt(b){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function _t(b){let N=b.target;N.removeEventListener("dispose",_t),Jt(N)}function Jt(b){Gt(b),Dt.remove(b)}function Gt(b){let N=Dt.get(b).programs;N!==void 0&&(N.forEach(function(Y){et.releaseProgram(Y)}),(b.isShaderMaterial||b.isNodeMaterial)&&et.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,Y,V,q,xt){N===null&&(N=ne);let Rt=q.isMesh&&q.matrixWorld.determinantAffine()<0,vt=di(b,N,Y,V,q);ut.setMaterial(V,Rt);let Tt=Y.index,Ot=1;if(V.wireframe===!0){if(Tt=k.getWireframeAttribute(Y),Tt===void 0)return;Ot=2}let Vt=Y.drawRange,ie=Y.attributes.position,Lt=Vt.start*Ot,jt=(Vt.start+Vt.count)*Ot;xt!==null&&(Lt=Math.max(Lt,xt.start*Ot),jt=Math.min(jt,(xt.start+xt.count)*Ot)),Tt!==null?(Lt=Math.max(Lt,0),jt=Math.min(jt,Tt.count)):ie!=null&&(Lt=Math.max(Lt,0),jt=Math.min(jt,ie.count));let ke=jt-Lt;if(ke<0||ke===1/0)return;gt.setup(q,V,vt,Y,Tt);let Te,Me=K;if(Tt!==null&&(Te=M.get(Tt),Me=rt,Me.setIndex(Te)),q.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*Xe()),Me.setMode(B.LINES)):Me.setMode(B.TRIANGLES);else if(q.isLine){let gn=V.linewidth;gn===void 0&&(gn=1),ut.setLineWidth(gn*Xe()),q.isLineSegments?Me.setMode(B.LINES):q.isLineLoop?Me.setMode(B.LINE_LOOP):Me.setMode(B.LINE_STRIP)}else q.isPoints?Me.setMode(B.POINTS):q.isSprite&&Me.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Me.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let gn=q._multiDrawStarts,Pt=q._multiDrawCounts,Cn=q._multiDrawCount,fe=Tt?M.get(Tt).bytesPerElement:1,Qs=Dt.get(V).currentProgram.getUniforms();for(let _n=0;_n<Cn;_n++)Qs.setValue(B,"_gl_DrawID",_n),Me.render(gn[_n]/fe,Pt[_n])}else if(q.isInstancedMesh)Me.renderInstances(Lt,ke,q.count);else if(Y.isInstancedBufferGeometry){let gn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pt=Math.min(Y.instanceCount,gn);Me.renderInstances(Lt,ke,Pt)}else Me.render(Lt,ke)};function Pe(b,N,Y,V){D!==null&&b.isNodeMaterial&&D.setObject(V,b),ee===!0&&Q.setState(b,Y,!1),b.transparent===!0&&b.side===Ki&&b.forceSinglePass===!1?(b.side=pn,b.needsUpdate=!0,Qn(b,N,V),b.side=Js,b.needsUpdate=!0,Qn(b,N,V),b.side=Ki):Qn(b,N,V)}this.compile=function(b,N,Y=null){Y===null&&(Y=b),D!==null&&D.renderStart(b,N,Y),y=G.get(Y),y.init(N),w.push(y),Y.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),b!==Y&&b.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),$=this.localClippingEnabled,ee=Q.init(this.clippingPlanes,$),ee===!0&&Q.setGlobalState(this.clippingPlanes,N),D!==null&&ht.render(y.state.shadowsArray,Y,N);let V=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){let vt=xt[Rt];Pe(vt,Y,N,q),V.add(vt)}else Pe(xt,Y,N,q),V.add(xt)}),y=w.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(b,N,Y=null){let V=this.compile(b,N,Y);return new Promise(q=>{function xt(){if(V.forEach(function(Rt){let Tt=Dt.get(Rt).currentProgram;(Tt===void 0||Tt.isReady())&&V.delete(Rt)}),V.size===0){q(b);return}setTimeout(xt,10)}le.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Ye=null;function Ie(b){Ye&&Ye(b)}function ye(){Qe.stop()}function pe(){Qe.start()}let Qe=new D2;Qe.setAnimationLoop(Ie),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(b){Ye=b,j.setAnimationLoop(b),b===null?Qe.stop():Qe.start()},j.addEventListener("sessionstart",ye),j.addEventListener("sessionend",pe),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;D!==null&&D.renderStart(b,N);let Y=j.enabled===!0&&j.isPresenting===!0,V=P!==null&&(Z===null||Y)&&P.begin(A,Z);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(N),N=j.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,N,Z),y=G.get(b,w.length),y.init(N),y.state.textureUnits=Ft.getTextureUnits(),w.push(y),Qt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?he.setFromArrayCamera(N):Ut.setFromProjectionMatrix(Qt,yi,N.reversedDepth),$=this.localClippingEnabled,ee=Q.init(this.clippingPlanes,$),T=mt.get(b,g.length),T.init(),g.push(T),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let Rt=A.xr.getDepthSensingMesh();Rt!==null&&Se(Rt,N,-1/0,A.sortObjects)}Se(b,N,0,A.sortObjects),T.finish(),D!==null&&D.updateLights(y.state.lightsArray),A.sortObjects===!0&&T.sort(It,_e),Fe=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Fe&&Mt.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),ee===!0&&Q.beginShadows();let q=y.state.shadowsArray;if(ht.render(q,b,N),ee===!0&&Q.endShadows(),(V&&P.hasRenderPass())===!1){let Rt=T.opaque,vt=T.transmissive;if(y.setupLights(),N.isArrayCamera){let Tt=N.cameras;if(vt.length>0)for(let Ot=0,Vt=Tt.length;Ot<Vt;Ot++){let ie=Tt[Ot];Kn(Rt,vt,b,ie)}Fe&&Mt.render(b);for(let Ot=0,Vt=Tt.length;Ot<Vt;Ot++){let ie=Tt[Ot];mn(T,b,ie,ie.viewport)}}else vt.length>0&&Kn(Rt,vt,b,N),Fe&&Mt.render(b),mn(T,b,N)}Z!==null&&F===0&&(Ft.updateMultisampleRenderTarget(Z),Ft.updateRenderTargetMipmap(Z)),V&&P.end(A),b.isScene===!0&&b.onAfterRender(A,b,N),gt.resetDefaultState(),X=-1,R=null,w.pop(),w.length>0?(y=w[w.length-1],Ft.setTextureUnits(y.state.textureUnits),ee===!0&&Q.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,D!==null&&D.renderEnd()};function Se(b,N,Y,V){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)y.pushLight(b),b.castShadow&&y.pushShadow(b);else if(b.isSprite){let Rt=N.isArrayCamera?he:Ut;if(!b.frustumCulled||b.intersectsFrustum(Rt)){V&&we.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Qt);let vt=st.update(b),Tt=b.material;Tt.visible&&T.push(b,vt,Tt,Y,we.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let Rt=N.isArrayCamera?he:Ut;if(!b.frustumCulled||b.intersectsFrustum(Rt)){let vt=st.update(b),Tt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),we.copy(b.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),we.copy(vt.boundingSphere.center)),we.applyMatrix4(b.matrixWorld).applyMatrix4(Qt)),Array.isArray(Tt)){let Ot=vt.groups;for(let Vt=0,ie=Ot.length;Vt<ie;Vt++){let Lt=Ot[Vt],jt=Tt[Lt.materialIndex];jt&&jt.visible&&T.push(b,vt,jt,Y,we.z,Lt,N)}}else Tt.visible&&T.push(b,vt,Tt,Y,we.z,null,N)}}}let xt=b.children;for(let Rt=0,vt=xt.length;Rt<vt;Rt++)Se(xt[Rt],N,Y,V)}function mn(b,N,Y,V){let{opaque:q,transmissive:xt,transparent:Rt}=b;y.setupLightsView(Y),ee===!0&&Q.setGlobalState(A.clippingPlanes,Y),V&&ut.viewport(ct.copy(V)),q.length>0&&Be(q,N,Y),xt.length>0&&Be(xt,N,Y),Rt.length>0&&Be(Rt,N,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Kn(b,N,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){let Lt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new ci(1,1,{generateMipmaps:!0,type:Lt?Ni:ui,minFilter:Pr,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let xt=y.state.transmissionRenderTarget[V.id],Rt=V.viewport||ct;xt.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);let vt=A.getRenderTarget(),Tt=A.getActiveCubeFace(),Ot=A.getActiveMipmapLevel();A.setRenderTarget(xt),A.getClearColor(J),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),Fe&&Mt.render(Y);let Vt=A.toneMapping;A.toneMapping=Qi;let ie=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),ee===!0&&Q.setGlobalState(A.clippingPlanes,V),Be(b,Y,V),Ft.updateMultisampleRenderTarget(xt),Ft.updateRenderTargetMipmap(xt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let jt=0,ke=N.length;jt<ke;jt++){let Te=N[jt],{object:Me,geometry:gn,material:Pt,group:Cn}=Te;if(Pt.side===Ki&&Me.layers.test(V.layers)){let fe=Pt.side;Pt.side=pn,Pt.needsUpdate=!0,Ze(Me,Y,V,gn,Pt,Cn),Pt.side=fe,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Ft.updateMultisampleRenderTarget(xt),Ft.updateRenderTargetMipmap(xt))}A.setRenderTarget(vt,Tt,Ot),A.setClearColor(J,ft),ie!==void 0&&(V.viewport=ie),A.toneMapping=Vt}function Be(b,N,Y){let V=N.isScene===!0?N.overrideMaterial:null;for(let q=0,xt=b.length;q<xt;q++){let Rt=b[q],{object:vt,geometry:Tt,group:Ot}=Rt,Vt=Rt.material;Vt.allowOverride===!0&&V!==null&&(Vt=V),vt.layers.test(Y.layers)&&Ze(vt,N,Y,Tt,Vt,Ot)}}function Ze(b,N,Y,V,q,xt){D!==null&&q.isNodeMaterial&&D.setObject(b,q),b.onBeforeRender(A,N,Y,V,q,xt),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(A,N,Y,V,b,xt),q.transparent===!0&&q.side===Ki&&q.forceSinglePass===!1?(q.side=pn,q.needsUpdate=!0,A.renderBufferDirect(Y,N,V,q,b,xt),q.side=Js,q.needsUpdate=!0,A.renderBufferDirect(Y,N,V,q,b,xt),q.side=Ki):A.renderBufferDirect(Y,N,V,q,b,xt),b.onAfterRender(A,N,Y,V,q,xt)}function je(b){let N=0;for(let Y of b)Y.texture!==null&&N++;return N}function Qn(b,N,Y){N.isScene!==!0&&(N=ne);let V=Dt.get(b),q=y.state.lights,xt=y.state.shadowsArray,Rt=q.state.version,vt=et.getParameters(b,q.state,xt,N,Y,y.state.lightProbeGridArray),Tt=et.getProgramCacheKey(vt),Ot=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let Vt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=C.get(b.envMap||V.environment,Vt),V.envMapRotation=V.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ot===void 0&&(b.addEventListener("dispose",_t),Ot=new Map,V.programs=Ot,V.programVariants=new Map);let ie=Ot.get(Tt);if(ie!==void 0){if(V.currentProgram===ie&&V.lightsStateVersion===Rt)return ze(b,vt),ie}else vt.uniforms=et.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,Y,vt),b.onBeforeCompile(vt,A),ie=et.acquireProgram(vt,Tt),Ot.set(Tt,ie),V.uniforms=vt.uniforms;let Lt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Lt.clippingPlanes=Q.uniform),ze(b,vt),V.needsLights=tl(b),V.lightsStateVersion=Rt,V.needsLights&&(Lt.ambientLightColor.value=q.state.ambient,Lt.sunLights.value=q.state.sun,Lt.sunLightShadows.value=q.state.sunShadow,Lt.directionalLights.value=q.state.directional,Lt.directionalLightShadows.value=q.state.directionalShadow,Lt.spotLights.value=q.state.spot,Lt.spotLightShadows.value=q.state.spotShadow,Lt.rectAreaLights.value=q.state.rectArea,Lt.ltc_1.value=q.state.rectAreaLTC1,Lt.ltc_2.value=q.state.rectAreaLTC2,Lt.pointLights.value=q.state.point,Lt.pointLightShadows.value=q.state.pointShadow,Lt.hemisphereLights.value=q.state.hemi,Lt.sunShadowMatrix.value=q.state.sunShadowMatrix,Lt.sunShadowCascade.value=q.state.sunShadowCascade,Lt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Lt.spotLightMatrix.value=q.state.spotLightMatrix,Lt.spotLightMap.value=q.state.spotLightMap,Lt.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=je(y.state.lightProbeGridArray),V.currentProgram=ie,V.uniformsList=null,ie}function Ur(b,N,Y,V,q){let xt=Dt.get(b),Rt=xt.currentProgram.id+","+V+","+q,vt=xt.programVariants.get(Rt);return vt===void 0?(vt=Qn(b,N,Y),xt.programVariants.set(Rt,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=V,xt.toneMapping=q),vt}function tn(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Io.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function ze(b,N){let Y=Dt.get(b);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function di(b,N,Y,V,q){N.isScene!==!0&&(N=ne),Ft.resetTextureUnits();let xt=N.fog,Rt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,vt=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:se.workingColorSpace,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ot=C.get(V.envMap||Rt,Tt),Vt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ie=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Lt=!!Y.morphAttributes.position,jt=!!Y.morphAttributes.normal,ke=!!Y.morphAttributes.color,Te=Qi;V.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Te=A.toneMapping);let Me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,gn=Me!==void 0?Me.length:0,Pt=Dt.get(V),Cn=y.state.lights;if(ee===!0&&($===!0||b!==R)){let Ee=b===R&&V.id===X;Q.setState(V,b,Ee)}let fe=!1,Qs=!1;V.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Cn.state.version||q.isBatchedMesh&&Pt.batching===!1||!q.isBatchedMesh&&Pt.batching===!0||q.isBatchedMesh&&Pt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Pt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Pt.instancing===!1||!q.isInstancedMesh&&Pt.instancing===!0||q.isSkinnedMesh&&Pt.skinning===!1||!q.isSkinnedMesh&&Pt.skinning===!0||q.isInstancedMesh&&Pt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Pt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Pt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Pt.instancingMorph===!1&&q.morphTexture!==null||Pt.envMap!==Ot||V.fog===!0&&Pt.fog!==xt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Q.numPlanes||Pt.numIntersection!==Q.numIntersection)||Pt.vertexAlphas!==Vt||Pt.vertexTangents!==ie||Pt.morphTargets!==Lt||Pt.morphNormals!==jt||Pt.morphColors!==ke||Pt.morphTargetsCount!==gn||Pt.numLightProbeGrids!==je(y.state.lightProbeGridArray)?fe=!0:(Pt.outputColorSpace!==vt||Pt.toneMapping!==Te)&&(Qs=!0):(fe=!0,Pt.__version=V.version);let _n=Pt.currentProgram;(fe===!0||Qs===!0)&&(_n=Qs===!0?Ur(V,N,q,vt,Te):Qn(V,N,q),D&&V.isNodeMaterial&&D.onUpdateProgram(V,_n,Pt));let el=!1,ws=!1,js=!1,ce=_n.getUniforms(),ln=Pt.uniforms;if(ut.useProgram(_n.program)&&(el=!0,ws=!0,js=!0),V.id!==X&&(X=V.id,ws=!0),el||R!==b){ut.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ce.setValue(B,"projectionMatrix",b.projectionMatrix),ce.setValue(B,"viewMatrix",b.matrixWorldInverse);let en=ce.map.cameraPosition;en!==void 0&&en.setValue(B,We.setFromMatrixPosition(b.matrixWorld)),Ht.logarithmicDepthBuffer&&ce.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ce.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),R!==b&&(R=b,ws=!0,js=!0)}if(Pt.needsLights&&(Cn.state.sunShadowMap.length>0&&ce.setValue(B,"sunShadowMap",Cn.state.sunShadowMap,Ft),Cn.state.directionalShadowMap.length>0&&ce.setValue(B,"directionalShadowMap",Cn.state.directionalShadowMap,Ft),Cn.state.spotShadowMap.length>0&&ce.setValue(B,"spotShadowMap",Cn.state.spotShadowMap,Ft),Cn.state.pointShadowMap.length>0&&ce.setValue(B,"pointShadowMap",Cn.state.pointShadowMap,Ft)),q.isSkinnedMesh){ce.setOptional(B,q,"bindMatrix"),ce.setOptional(B,q,"bindMatrixInverse");let Ee=q.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),ce.setValue(B,"boneTexture",Ee.boneTexture,Ft))}q.isBatchedMesh&&(ce.setOptional(B,q,"batchingTexture"),ce.setValue(B,"batchingTexture",q._matricesTexture,Ft),ce.setOptional(B,q,"batchingIdTexture"),ce.setValue(B,"batchingIdTexture",q._indirectTexture,Ft),ce.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&ce.setValue(B,"batchingColorTexture",q._colorsTexture,Ft));let wi=Y.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&L.update(q,Y,_n),(ws||Pt.receiveShadow!==q.receiveShadow)&&(Pt.receiveShadow=q.receiveShadow,ce.setValue(B,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(ln.envMapIntensity.value=N.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Hx()),ws){if(ce.setValue(B,"toneMappingExposure",A.toneMappingExposure),Pt.needsLights&&Fo(ln,js),xt&&V.fog===!0&&dt.refreshFogUniforms(ln,xt),dt.refreshMaterialUniforms(ln,V,pt,wt,y.state.transmissionRenderTarget[b.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ee=S,en=0;for(let Oi of y.state.lightProbeGridArray)Oi.texture!==null&&(Ee.textures[en]=Oi.texture,Ee.min[en]=Oi.boundingBox.min,Ee.max[en]=Oi.boundingBox.max,Ee.resolution[en]=Oi.resolution,Ee.intensity[en]=Oi.intensity,en++);for(let Oi in Ee)Ee[Oi].length=en;ln.probesSH.value=Ee.textures,ln.probesMin.value=Ee.min,ln.probesMax.value=Ee.max,ln.probesResolution.value=Ee.resolution,ln.probesIntensity.value=Ee.intensity}Io.upload(B,tn(Pt),ln,Ft)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Io.upload(B,tn(Pt),ln,Ft),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ce.setValue(B,"center",q.center),ce.setValue(B,"modelViewMatrix",q.modelViewMatrix),ce.setValue(B,"normalMatrix",q.normalMatrix),ce.setValue(B,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Ee=V.uniformsGroups;for(let en=0,Oi=Ee.length;en<Oi;en++){let Yf=Ee[en];nt.update(Yf,_n),nt.bind(Yf,_n)}}return _n}function Fo(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function tl(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(b,N,Y){let V=Dt.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Dt.get(b.texture).__webglTexture=N,Dt.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let Y=Dt.get(b);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,Y=0){Z=b,H=N,F=Y;let V=null,q=!1,xt=!1;if(b){let vt=Dt.get(b);if(vt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(B.FRAMEBUFFER,vt.__webglFramebuffer),ct.copy(b.viewport),yt.copy(b.scissor),zt=b.scissorTest,ut.viewport(ct),ut.scissor(yt),ut.setScissorTest(zt),X=-1;return}else if(vt.__webglFramebuffer===void 0)Ft.setupRenderTarget(b);else if(vt.__hasExternalTextures)Ft.rebindTextures(b,Dt.get(b.texture).__webglTexture,Dt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Vt=b.depthTexture;if(vt.__boundDepthTexture!==Vt){if(Vt!==null&&Dt.has(Vt)&&(b.width!==Vt.image.width||b.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(b)}}let Tt=b.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(xt=!0);let Ot=Dt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ot[N])?V=Ot[N][Y]:V=Ot[N],q=!0):b.samples>0&&Ft.useMultisampledRTT(b)===!1?V=Dt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ot)?V=Ot[Y]:V=Ot,ct.copy(b.viewport),yt.copy(b.scissor),zt=b.scissorTest}else ct.copy(At).multiplyScalar(pt).round(),yt.copy(Xt).multiplyScalar(pt).round(),zt=Nt;if(Y!==0&&(V=I),ut.bindFramebuffer(B.FRAMEBUFFER,V)&&ut.drawBuffers(b,V),ut.viewport(ct),ut.scissor(yt),ut.setScissorTest(zt),q){let vt=Dt.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,Y)}else if(xt){let vt=N;for(let Tt=0;Tt<b.textures.length;Tt++){let Ot=Dt.get(b.textures[Tt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Tt,Ot.__webglTexture,Y,vt)}}else if(b!==null&&Y!==0){let vt=Dt.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vt.__webglTexture,Y)}X=-1};function bs(b){let N=Dt.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=Ht.textureFormatReadable(b.format),N.__typeReadable=Ht.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,Y,V,q,xt,Rt,vt=0){if(!(b&&b.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Ot=ut.getBoundFramebuffer(B.READ_FRAMEBUFFER);ut.bindFramebuffer(B.READ_FRAMEBUFFER,Tt);try{let Vt=b.textures[vt],ie=Vt.format,Lt=Vt.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+vt);let jt=bs(Vt);if(jt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-V&&Y>=0&&Y<=b.height-q&&B.readPixels(N,Y,V,q,at.convert(ie),at.convert(Lt),xt)}finally{ut.bindFramebuffer(B.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(b,N,Y,V,q,xt,Rt,vt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(N>=0&&N<=b.width-V&&Y>=0&&Y<=b.height-q){let Ot=ut.getBoundFramebuffer(B.READ_FRAMEBUFFER);ut.bindFramebuffer(B.READ_FRAMEBUFFER,Tt);let Vt=b.textures[vt],ie=Vt.format,Lt=Vt.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+vt);let jt=bs(Vt);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ke),B.bufferData(B.PIXEL_PACK_BUFFER,xt.byteLength,B.STREAM_READ),B.readPixels(N,Y,V,q,at.convert(ie),at.convert(Lt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(B.READ_FRAMEBUFFER,Ot);let Te=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await o2(B,Te,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ke),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ke),B.deleteSync(Te),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,Y=0){let V=Math.pow(2,-Y),q=Math.floor(b.image.width*V),xt=Math.floor(b.image.height*V),Rt=N!==null?N.x:0,vt=N!==null?N.y:0;Ft.setTexture2D(b,0),ut.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Rt,vt,q,xt),ut.unbindTexture()},this.copyTextureToTexture=function(b,N,Y=null,V=null,q=0,xt=0){let Rt,vt,Tt,Ot,Vt,ie,Lt,jt,ke,Te=b.isCompressedTexture?b.mipmaps[xt]:b.image;if(Y!==null)Rt=Y.max.x-Y.min.x,vt=Y.max.y-Y.min.y,Tt=Y.isBox3?Y.max.z-Y.min.z:1,Ot=Y.min.x,Vt=Y.min.y,ie=Y.isBox3?Y.min.z:0;else{let ce=Math.pow(2,-q);Rt=Math.floor(b.width*ce),vt=Math.floor(b.height*ce),b.isDataArrayTexture?Tt=Te.depth:b.isData3DTexture?Tt=Math.floor(Te.depth*ce):Tt=1,Ot=0,Vt=0,ie=0}V!==null?(Lt=V.x,jt=V.y,ke=V.z):(Lt=0,jt=0,ke=0);let Me=at.convert(N.format),gn=at.convert(N.type),Pt;N.isData3DTexture?(Ft.setTexture3D(N,0),Pt=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ft.setTexture2DArray(N,0),Pt=B.TEXTURE_2D_ARRAY):(Ft.setTexture2D(N,0),Pt=B.TEXTURE_2D),ut.activeTexture(B.TEXTURE0),ut.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),ut.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ut.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);let Cn=ut.getParameter(B.UNPACK_ROW_LENGTH),fe=ut.getParameter(B.UNPACK_IMAGE_HEIGHT),Qs=ut.getParameter(B.UNPACK_SKIP_PIXELS),_n=ut.getParameter(B.UNPACK_SKIP_ROWS),el=ut.getParameter(B.UNPACK_SKIP_IMAGES);ut.pixelStorei(B.UNPACK_ROW_LENGTH,Te.width),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Te.height),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,Ot),ut.pixelStorei(B.UNPACK_SKIP_ROWS,Vt),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,ie);let ws=b.isDataArrayTexture||b.isData3DTexture,js=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let ce=Dt.get(b),ln=Dt.get(N),wi=Dt.get(ce.__renderTarget),Ee=Dt.get(ln.__renderTarget);ut.bindFramebuffer(B.READ_FRAMEBUFFER,wi.__webglFramebuffer),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let en=0;en<Tt;en++)ws&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.get(b).__webglTexture,q,ie+en),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,xt,ke+en)),B.blitFramebuffer(Ot,Vt,Ot+Rt,Vt+vt,Lt,jt,Lt+Rt,jt+vt,B.DEPTH_BUFFER_BIT,B.NEAREST);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||Dt.has(b)){let ce=Dt.get(b),ln=Dt.get(N);ut.bindFramebuffer(B.READ_FRAMEBUFFER,O),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let wi=0;wi<Tt;wi++)ws?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ce.__webglTexture,q,ie+wi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ce.__webglTexture,q),js?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ln.__webglTexture,xt,ke+wi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ln.__webglTexture,xt),q!==0?B.blitFramebuffer(Ot,Vt,Ot+Rt,Vt+vt,Lt,jt,Lt+Rt,jt+vt,B.COLOR_BUFFER_BIT,B.NEAREST):js?B.copyTexSubImage3D(Pt,xt,Lt,jt,ke+wi,Ot,Vt,Rt,vt):B.copyTexSubImage2D(Pt,xt,Lt,jt,Ot,Vt,Rt,vt);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else js?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(Pt,xt,Lt,jt,ke,Rt,vt,Tt,Me,gn,Te.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(Pt,xt,Lt,jt,ke,Te.width,Te.height,Tt,Me,Te.data):B.texSubImage3D(Pt,xt,Lt,jt,ke,Rt,vt,Tt,Me,gn,Te):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xt,Lt,jt,Rt,vt,Me,gn,Te.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xt,Lt,jt,Te.width,Te.height,Me,Te.data):B.texSubImage2D(B.TEXTURE_2D,xt,Lt,jt,Rt,vt,Me,gn,Te);ut.pixelStorei(B.UNPACK_ROW_LENGTH,Cn),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,fe),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,Qs),ut.pixelStorei(B.UNPACK_SKIP_ROWS,_n),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,el),xt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&B.generateMipmap(Pt),ut.unbindTexture()},this.initRenderTarget=function(b){Dt.get(b).__webglFramebuffer===void 0&&Ft.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ft.setTextureCube(b,0):b.isData3DTexture?Ft.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ft.setTexture2DArray(b,0):Ft.setTexture2D(b,0),ut.unbindTexture()},this.resetState=function(){H=0,F=0,Z=null,ut.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var $h=[83.1,-33.7,82.7,-78.6,82.7,-26,82.4,-38.4,82.3,-70.9,82.1,-83.3,82,-30.8,82,-63.2,81.8,-43.2,81.7,-75.6,81.7,-23.1,81.6,-55.6,81.5,-88,81.5,-35.5,81.3,-15.5,81.2,-47.9,81.2,-80.4,81.1,-27.9,81,-60.3,80.9,-92.8,80.9,-40.3,80.8,-72.7,80.8,64.8,80.8,-20.2,80.7,-52.7,80.6,-85.1,80.6,-32.6,80.5,-65.1,80.4,-45,80.4,92.5,80.3,-77.5,80.3,-24.9,80.2,-57.4,80.1,-89.9,80.1,-37.3,79.9,-49.7,79.8,-82.2,79.8,-29.7,79.7,22.9,79.7,-62.1,79.6,-94.6,79.6,-42.1,79.6,95.4,79.5,-74.5,79.5,-22,79.4,-54.5,79.3,-86.9,79.3,-34.4,79.3,18.1,79.1,-46.8,79.1,-79.3,79,-26.7,79,-59.2,78.9,-91.7,78.9,-39.1,78.8,98.4,78.8,13.4,78.7,-51.5,78.6,-84,78.6,-31.5,78.6,21,78.5,-63.9,78.5,-96.4,78.4,-43.9,78.4,-76.3,78.3,-23.8,78.3,-56.3,78.2,-36.2,78.1,16.3,78.1,-68.7,78,-48.6,78,-81.1,77.9,-28.6,77.9,-61,77.8,-40.9,77.7,-20.9,77.6,-105.9,77.6,-53.3,77.6,-85.8,77.5,-33.3,77.5,104.2,77.5,-65.7,77.4,-45.7,77.3,-25.6,77.2,-58.1,77.1,-38,77.1,-70.5,77,-50.4,76.9,-82.9,76.9,-30.4,76.9,107.1,76.8,-62.8,76.8,-95.3,76.8,-42.8,76.7,-22.7,76.6,-55.2,76.6,-87.6,76.5,-35.1,76.5,102.4,76.5,-120.1,76.5,-67.6,76.4,-100,76.4,-47.5,76.3,-80,76.3,-27.4,76.3,110.1,76.3,-59.9,76.2,-92.4,76.2,-39.8,76.1,65.2,76,-52.2,76,137.8,76,-32.2,75.9,105.3,75.8,-44.6,75.8,60.5,75.7,-24.5,75.7,-57,75.6,-89.4,75.6,-36.9,75.6,100.6,75.5,-49.3,75.4,140.7,75.4,-81.8,75.4,-29.2,75.4,108.3,75.4,-114.2,75.3,-94.2,75.3,-41.6,75.3,95.9,75.2,148.4,75.2,-21.6,75.2,-106.6,75.1,-54,75.1,-86.5,75.1,-34,75.1,103.5,74.9,-46.4,74.9,91.1,74.9,58.7,74.9,-26.3,74.9,111.2,74.8,-111.3,74.8,-91.2,74.7,-38.7,74.7,98.8,74.6,-51.1,74.6,86.4,74.5,-31.1,74.5,106.5,74.4,-43.5,74.4,94.1,74.4,-23.4,74.3,-55.8,74.2,-35.8,74.2,101.7,74.2,-120.8,74.1,-48.2,74.1,89.3,74.1,56.9,74,-28.1,74,-93,73.9,-40.5,73.9,97,73.9,-20.5,73.8,-52.9,73.8,-85.4,73.7,-32.9,73.7,104.6,73.7,-117.8,73.7,124.7,73.6,-97.8,73.6,-45.3,73.6,92.2,73.6,-77.7,73.5,-25.2,73.5,112.3,73.4,-37.6,73.4,99.9,73.4,-122.6,73.3,-50,73.3,87.5,73.3,-82.5,73.3,55.1,73.3,-29.9,73.2,-114.9,73.2,127.6,73.2,-94.9,73.1,-42.3,73.1,95.2,73.1,115.2,73.1,-107.3,73,-54.7,73,82.8,73,-87.2,73,-34.7,73,102.8,72.9,-119.7,72.9,122.9,72.9,-99.6,72.9,-47.1,72.8,90.4,72.8,-79.5,72.8,-27,72.8,110.5,72.8,-112,72.7,-39.4,72.7,98.1,72.7,-124.4,72.6,118.2,72.6,-51.8,72.6,85.7,72.5,-84.3,72.5,53.2,72.5,-31.7,72.5,105.8,72.5,-116.7,72.4,125.8,72.4,-96.7,72.4,-44.1,72.4,93.4,72.4,145.9,72.4,-76.6,72.3,113.4,72.3,-109.1,72.2,-89,72.2,-36.5,72.2,101,72.2,-121.5,72.1,121.1,72.1,-48.9,72.1,88.6,72.1,141.2,72.1,-81.3,72.1,-28.8,72,108.7,72,-113.8,71.9,-41.2,71.9,96.3,71.9,148.8,71.9,116.4,71.9,-106.1,71.8,-53.6,71.8,83.9,71.8,-33.6,71.8,104,71.8,-118.5,71.7,71.5,71.7,124,71.7,-98.5,71.7,-46,71.7,91.6,71.6,144.1,71.6,-78.4,71.6,-25.9,71.6,111.6,71.6,-110.9,71.6,79.2,71.5,-90.8,71.5,46.7,71.5,-175.8,71.5,-38.3,71.5,99.2,71.5,-123.3,71.5,14.2,71.5,151.7,71.5,-70.8,71.5,66.8,71.5,-155.7,71.4,-18.2,71.4,119.3,71.4,-103.2,71.4,34.3,71.4,171.8,71.4,-50.7,71.4,86.8,71.4,-135.7,71.4,1.8,71.4,139.3,71.4,-83.1,71.4,54.4,71.4,-168.1,71.3,-30.6,71.3,106.9,71.3,-115.6,71.3,21.9,71.3,159.4,71.3,-63.1,71.3,74.4,71.3,-148.1,71.3,-10.6,71.3,126.9,71.3,-95.5,71.3,42,71.2,-43,71.2,94.5,71.2,-128,71.2,9.5,71.2,147,71.2,-75.5,71.2,62,71.2,-160.5,71.2,-23,71.2,114.5,71.2,-107.9,71.2,29.6,71.2,167.1,71.1,-55.4,71.1,82.1,71.1,-140.4,71.1,-2.9,71.1,134.6,71.1,-87.9,71.1,49.6,71.1,-172.9,71.1,-35.4,71.1,102.1,71.1,-120.3,71.1,17.2,71.1,154.7,71,-67.8,71,69.7,71,-152.8,71,-15.3,71,122.2,71,-100.3,71,37.2,71,174.7,71,-47.8,71,89.7,71,142.3,70.9,-80.2,70.9,109.8,70.9,-112.7,70.9,24.8,70.9,77.3,70.9,129.9,70.8,-40.1,70.8,97.4,70.8,149.9,70.8,-72.6,70.8,-157.5,70.8,117.5,70.7,-105,70.7,85,70.7,137.5,70.7,-85,70.7,-32.4,70.7,105.1,70.6,-117.4,70.6,157.6,70.6,72.6,70.6,125.1,70.6,-44.8,70.6,92.7,70.5,145.2,70.5,-77.3,70.5,112.7,70.5,-109.8,70.5,27.8,70.5,80.3,70.4,132.8,70.4,-37.2,70.4,100.3,70.4,152.9,70.4,-69.6,70.4,67.9,70.4,-154.6,70.3,120.4,70.3,-49.6,70.3,87.9,70.3,140.5,70.3,-82,70.3,-29.5,70.2,108,70.2,-114.5,70.2,75.5,70.2,128.1,70.2,-94.4,70.2,-41.9,70.2,95.6,70.1,148.1,70.1,-74.4,70.1,-159.4,70.1,115.7,70.1,-106.8,70.1,-54.3,70.1,83.2,70,135.7,70,-86.8,70,-34.2,70,103.3,70,155.8,70,70.8,70,-151.7,69.9,123.3,69.9,-46.6,69.9,90.9,69.9,143.4,69.9,-26.6,69.8,110.9,69.8,-111.6,69.8,25.9,69.8,78.5,69.8,-144,69.8,131,69.8,-39,69.8,98.5,69.7,151.1,69.7,-71.4,69.7,-156.4,69.7,118.6,69.7,-103.9,69.7,171.1,69.7,86.1,69.6,138.7,69.6,-83.8,69.6,-31.3,69.6,106.2,69.6,-116.3,69.6,21.2,69.6,158.7,69.6,-148.8,69.5,126.3,69.5,-43.7,69.5,93.8,69.5,-128.7,69.5,146.3,69.5,-76.2,69.5,61.3,69.5,-161.2,69.5,113.9,69.4,-108.6,69.4,28.9,69.4,166.4,69.4,81.4,69.4,-141.1,69.4,133.9,69.4,48.9,69.4,-36.1,69.4,101.5,69.4,-121,69.3,154,69.3,-68.5,69.3,69,69.3,-153.5,69.3,121.5,69.3,174,69.3,-48.5,69.3,89.1,69.3,-133.4,69.2,141.6,69.2,-28.4,69.2,109.1,69.2,-113.4,69.2,24.1,69.2,161.6,69.2,76.7,69.2,-145.8,69.2,129.2,69.1,-93.3,69.1,-40.8,69.1,96.7,69.1,-125.8,69.1,149.2,69.1,-73.3,69.1,64.3,69.1,-158.2,69.1,116.8,69,31.8,69,169.3,69,84.3,69,-138.2,69,51.9,69,-33.1,69,-118.1,68.9,-65.6,68.9,-150.6,68.9,-13.1,68.9,-98,68.9,39.5,68.9,-45.5,68.9,-130.5,68.9,7,68.9,-78,68.8,59.5,68.8,-163,68.8,-25.5,68.8,-110.4,68.8,-57.9,68.8,-142.9,68.8,-5.4,68.8,-90.4,68.8,47.1,68.8,-175.4,68.7,-37.9,68.7,-122.8,68.7,14.7,68.7,-70.3,68.7,-155.3,68.7,-17.8,68.7,-102.8,68.7,-50.3,68.6,-135.2,68.6,2.3,68.6,-82.7,68.6,54.8,68.6,-167.7,68.6,-30.2,68.6,-115.2,68.6,-62.7,68.6,-147.6,68.5,-10.1,68.5,-95.1,68.5,42.4,68.5,-42.6,68.5,-127.6,68.5,9.9,68.5,-75.1,68.5,-160,68.5,-22.5,68.4,-107.5,68.4,-55,68.4,-140,68.4,-2.5,68.4,-87.5,68.4,50,68.4,-172.4,68.4,-34.9,68.4,-119.9,68.3,-67.4,68.3,-152.4,68.3,-14.9,68.3,-99.9,68.3,-47.3,68.3,-132.3,68.3,5.2,68.2,-79.8,68.2,-164.8,68.2,-27.3,68.2,-112.3,68.2,-59.7,68.2,-144.7,68.2,-7.2,68.2,-92.2,68.1,-39.7,68.1,-124.7,68.1,12.9,68.1,-72.1,68.1,-157.1,68.1,-19.6,68.1,-104.6,68.1,-52.1,68,-137.1,68,.5,68,-84.5,68,-169.5,68,-32,68,-117,68,-64.5,68,-149.5,67.9,-11.9,67.9,-96.9,67.9,40.6,67.9,-44.4,67.9,-129.4,67.9,8.1,67.9,-76.9,67.9,-161.9,67.9,-24.3,67.8,-109.3,67.8,-56.8,67.8,-141.8,67.8,-4.3,67.8,-89.3,67.8,48.2,67.8,-174.3,67.8,-36.7,67.8,-121.7,67.7,-69.2,67.7,-154.2,67.7,-16.7,67.7,-101.7,67.7,-49.1,67.7,-134.1,67.7,3.4,67.7,-81.6,67.6,-166.6,67.6,-29.1,67.6,-114.1,67.6,-61.5,67.6,-146.5,67.6,-9,67.6,-94,67.6,43.5,67.6,-41.5,67.5,-126.5,67.5,11,67.5,-73.9,67.5,-158.9,67.5,-21.4,67.5,-106.4,67.5,-53.9,67.5,-138.9,67.4,-1.4,67.4,-86.3,67.4,-171.3,67.4,-33.8,67.4,-118.8,67.4,-66.3,67.4,-151.3,67.4,-13.8,67.4,-98.7,67.3,-46.2,67.3,-131.2,67.3,6.3,67.3,-78.7,67.3,-163.7,67.3,-26.2,67.3,-111.1,67.2,-58.6,67.2,-143.6,67.2,-6.1,67.2,-91.1,67.2,46.4,67.2,-38.6,67.2,-123.5,67.2,14,67.2,-71,67.2,-156,67.1,-18.5,67.1,-103.5,67.1,-51,67.1,-135.9,67.1,1.6,67.1,-83.4,67.1,-168.4,67.1,-30.9,67.1,-115.9,67,-63.4,67,-148.3,67,-10.8,67,-95.8,67,41.7,67,-43.3,67,-128.3,67,9.2,66.9,-75.8,66.9,-160.7,66.9,-23.2,66.9,-108.2,66.9,-55.7,66.9,-140.7,66.9,-3.2,66.9,-88.2,66.8,-35.6,66.8,-120.6,66.8,-68.1,66.8,69.4,66.8,-153.1,66.8,-15.6,66.8,-100.6,66.8,-48,66.8,-133,66.7,4.5,66.7,-80.5,66.7,-165.5,66.7,-28,66.7,-113,66.7,-60.4,66.7,-145.4,66.7,-7.9,66.7,-92.9,66.6,-40.4,66.6,-125.3,66.6,12.2,66.6,-72.8,66.6,-157.8,66.6,-20.3,66.6,-105.3,66.6,-52.8,66.5,-137.7,66.5,-.2,66.5,-85.2,66.5,-170.2,66.5,-32.7,66.5,-117.7,66.5,-65.2,66.5,72.3,66.5,-150.1,66.5,-12.6,66.4,-97.6,66.4,-45.1,66.4,-130.1,66.4,7.4,66.4,-77.6,66.4,-162.5,66.4,-25,66.4,-110,66.3,-57.5,66.3,-142.5,66.3,-5,66.3,-90,66.3,-37.4,66.3,-122.4,66.3,-69.9,66.2,-154.9,66.2,-17.4,66.2,-102.4,66.2,35.1,66.2,-49.8,66.2,-134.8,66.2,2.7,66.2,-82.3,66.2,-167.3,66.2,-29.8,66.1,-114.8,66.1,-62.2,66.1,-147.2,66.1,-9.7,66.1,-94.7,66.1,-179.7,66.1,-42.2,66.1,-127.2,66.1,10.3,66,-74.6,66,-159.6,66,-22.1,66,-107.1,66,-54.6,66,-139.6,66,-2,66,-87,66,-34.5,65.9,-119.5,65.9,-67,65.9,-152,65.9,-14.4,65.9,-99.4,65.9,38.1,65.9,-46.9,65.9,-131.9,65.9,5.6,65.8,-79.4,65.8,-164.4,65.8,-26.8,65.8,-111.8,65.8,-59.3,65.8,-144.3,65.8,-6.8,65.8,-91.8,65.7,-39.2,65.7,-124.2,65.7,-71.7,65.7,-156.7,65.7,-19.2,65.7,-104.2,65.7,-51.6,65.7,-136.6,65.6,.9,65.6,-84.1,65.6,-169.1,65.6,-31.6,65.6,-116.6,65.6,-64,65.6,-149,65.6,-11.5,65.6,-96.5,65.5,-44,65.5,-129,65.5,8.5,65.5,-76.4,65.5,-161.4,65.5,-23.9,65.5,-108.9,65.5,-56.4,65.4,-141.4,65.4,-3.9,65.4,-88.8,65.4,-36.3,65.4,-121.3,65.4,-68.8,65.4,-153.8,65.4,-16.3,65.4,-101.2,65.3,36.3,65.3,-48.7,65.3,-133.7,65.3,3.8,65.3,-81.2,65.3,-166.2,65.3,-28.7,65.3,-113.6,65.3,23.9,65.3,-61.1,65.2,-146.1,65.2,-8.6,65.2,-93.6,65.2,-178.6,65.2,-41.1,65.2,-126,65.2,11.5,65.2,-73.5,65.2,-158.5,65.2,-21,65.2,-106,65.1,-53.5,65.1,-138.4,65.1,-.9,65.1,-85.9,65.1,-170.9,65.1,-33.4,65.1,-118.4,65,-150.8,65,124.2,65,-98.3,65,-45.8,65,91.7,65,-130.8,65,144.2,65,59.3,65,-163.2,65,111.8,64.9,-110.7,64.9,26.8,64.9,164.3,64.9,79.3,64.9,-143.2,64.9,131.8,64.9,-90.7,64.9,46.9,64.9,99.4,64.9,-123.1,64.9,14.4,64.9,151.9,64.9,-70.6,64.8,66.9,64.8,-155.6,64.8,-18.1,64.8,119.4,64.8,-103.1,64.8,34.5,64.8,172,64.8,-50.5,64.8,87,64.8,-135.5,64.8,139.5,64.8,-83,64.8,54.5,64.8,107,64.8,-115.5,64.7,159.6,64.7,74.6,64.7,-147.9,64.7,127.1,64.7,-95.4,64.7,42.1,64.7,-42.9,64.7,94.6,64.7,-127.9,64.7,147.2,64.7,-75.3,64.7,62.2,64.6,-160.3,64.6,114.7,64.6,-107.8,64.6,29.7,64.6,167.2,64.6,82.2,64.6,-140.2,64.6,134.8,64.6,-87.7,64.6,49.8,64.6,-172.7,64.6,102.3,64.6,-120.2,64.5,17.3,64.5,154.8,64.5,-67.7,64.5,69.8,64.5,-152.6,64.5,-15.1,64.5,122.4,64.5,-100.1,64.5,37.4,64.5,174.9,64.5,-47.6,64.5,89.9,64.5,-132.6,64.5,142.4,64.5,57.4,64.4,110,64.4,-112.5,64.4,25,64.4,162.5,64.4,77.5,64.4,-145,64.4,130,64.4,-92.5,64.4,45,64.4,97.6,64.4,-124.9,64.4,12.6,64.3,150.1,64.3,-72.4,64.3,65.1,64.3,-157.4,64.3,-19.9,64.3,117.6,64.3,-104.9,64.3,32.6,64.3,170.2,64.3,85.2,64.3,-137.3,64.3,137.7,64.3,-84.8,64.3,52.7,64.2,105.2,64.2,-117.3,64.2,20.2,64.2,157.8,64.2,72.8,64.2,-149.7,64.2,125.3,64.2,-97.2,64.2,40.3,64.2,177.8,64.2,-44.7,64.2,92.8,64.2,-129.7,64.1,145.4,64.1,60.4,64.1,112.9,64.1,-109.6,64.1,27.9,64.1,165.4,64.1,80.4,64.1,-142.1,64.1,133,64.1,-89.5,64.1,48,64,100.5,64,-122,64,15.5,64,153,64,-69.5,64,68,64,-154.5,64,-17,64,120.6,64,-101.9,64,35.6,64,173.1,64,-49.4,64,88.1,64,-134.4,64,140.6,64,-81.9,63.9,55.6,63.9,108.2,63.9,-114.3,63.9,160.7,63.9,75.7,63.9,-146.8,63.9,128.2,63.9,-94.3,63.9,43.2,63.9,-41.7,63.9,95.8,63.8,-126.7,63.8,10.8,63.8,148.3,63.8,63.3,63.8,-159.2,63.8,115.8,63.8,-106.7,63.8,30.8,63.8,168.3,63.8,83.4,63.8,-139.1,63.8,135.9,63.8,-86.6,63.8,50.9,63.7,103.4,63.7,-119.1,63.7,18.4,63.7,155.9,63.7,-66.5,63.7,71,63.7,-151.5,63.7,123.5,63.7,-99,63.7,38.5,63.7,176,63.7,-46.5,63.7,91,63.7,-131.5,63.6,143.5,63.6,58.6,63.6,111.1,63.6,-111.4,63.6,26.1,63.6,163.6,63.6,78.6,63.6,-143.9,63.6,131.1,63.6,46.2,63.5,98.7,63.5,-123.8,63.5,13.7,63.5,151.2,63.5,-71.3,63.5,66.2,63.5,-156.3,63.5,-18.8,63.5,118.7,63.5,-103.7,63.5,33.8,63.5,171.3,63.5,-51.2,63.5,86.3,63.5,-136.2,63.5,138.8,63.4,53.8,63.4,106.3,63.4,-116.1,63.4,158.9,63.4,73.9,63.4,-148.6,63.4,126.4,63.4,-96.1,63.4,41.4,63.4,-43.6,63.4,93.9,63.3,-128.5,63.3,9,63.3,146.5,63.3,61.5,63.3,-161,63.3,114,63.3,-108.5,63.3,29,63.3,166.5,63.3,81.6,63.3,-140.9,63.3,134.1,63.3,49.1,63.2,101.6,63.2,-120.9,63.2,16.6,63.2,154.1,63.2,-68.4,63.2,69.2,63.2,-153.3,63.2,121.7,63.2,-100.8,63.2,36.7,63.2,174.2,63.2,-48.3,63.2,89.2,63.2,-133.3,63.2,141.7,63.1,56.8,63.1,109.3,63.1,-113.2,63.1,24.3,63.1,161.8,63.1,76.8,63.1,-145.7,63.1,129.3,63.1,-93.2,63.1,44.4,63.1,96.9,63,-125.6,63,11.9,63,149.4,63,64.4,63,-158.1,63,116.9,63,-105.6,63,32,63,169.5,63,84.5,63,-138,63,137,63,52,62.9,104.5,62.9,-118,62.9,157.1,62.9,-65.4,62.9,72.1,62.9,-150.4,62.9,124.6,62.9,-97.9,62.9,39.6,62.9,177.1,62.9,-45.4,62.9,92.1,62.9,-130.4,62.9,7.2,62.8,144.7,62.8,59.7,62.8,-162.8,62.8,112.2,62.8,-110.3,62.8,27.2,62.8,164.7,62.8,79.7,62.8,-142.8,62.8,132.3,62.8,47.3,62.8,99.8,62.7,-122.7,62.7,14.8,62.7,152.3,62.7,67.3,62.7,-155.1,62.7,119.9,62.7,-102.6,62.7,34.9,62.7,172.4,62.7,-50.1,62.7,87.4,62.7,-135.1,62.7,139.9,62.7,-82.6,62.7,54.9,62.6,107.5,62.6,-115,62.6,22.5,62.6,160,62.6,75,62.6,-147.5,62.6,127.5,62.6,-95,62.6,42.5,62.6,-42.4,62.6,95.1,62.6,-127.4,62.6,10.1,62.5,147.6,62.5,62.6,62.5,-159.9,62.5,115.1,62.5,-107.4,62.5,30.1,62.5,167.7,62.5,82.7,62.5,-139.8,62.5,135.2,62.5,50.2,62.5,102.7,62.4,-119.8,62.4,155.3,62.4,-67.2,62.4,70.3,62.4,-152.2,62.4,122.8,62.4,-99.7,62.4,37.8,62.4,175.3,62.4,-47.2,62.4,90.3,62.4,-132.2,62.4,142.9,62.4,-79.6,62.4,57.9,62.4,-164.6,62.3,110.4,62.3,-112.1,62.3,25.4,62.3,162.9,62.3,77.9,62.3,-144.6,62.3,-7.1,62.3,130.5,62.3,45.5,62.3,98,62.3,-124.5,62.3,13,62.3,150.5,62.2,65.5,62.2,-157,62.2,118.1,62.2,-104.4,62.2,33.1,62.2,170.6,62.2,85.6,62.2,-136.9,62.2,138.1,62.2,53.1,62.2,105.7,62.2,-116.8,62.1,158.2,62.1,73.2,62.1,-149.3,62.1,125.7,62.1,-96.8,62.1,40.7,62.1,-44.2,62.1,93.3,62.1,-129.2,62.1,8.3,62.1,145.8,62.1,-76.7,62.1,60.8,62.1,-161.7,62,113.3,62,-109.2,62,28.3,62,165.8,62,80.9,62,-141.6,62,133.4,62,48.4,62,100.9,62,-121.6,62,15.9,62,153.4,62,68.5,61.9,-154,61.9,121,61.9,-101.5,61.9,36,61.9,173.5,61.9,-49,61.9,88.5,61.9,-134,61.9,141,61.9,56.1,61.9,108.6,61.9,-113.9,61.9,23.6,61.9,161.1,61.8,76.1,61.8,-146.4,61.8,128.6,61.8,-93.8,61.8,43.7,61.8,96.2,61.8,-126.3,61.8,11.2,61.8,148.7,61.8,-73.8,61.8,63.7,61.8,-158.8,61.8,116.2,61.8,-106.2,61.7,31.3,61.7,168.8,61.7,83.8,61.7,-138.7,61.7,136.3,61.7,51.3,61.7,103.8,61.7,-118.6,61.7,156.4,61.7,71.4,61.7,-151.1,61.6,123.9,61.6,-98.6,61.6,38.9,61.6,-46.1,61.6,91.4,61.6,-131,61.6,6.5,61.6,144,61.6,59,61.6,-163.5,61.6,111.5,61.6,-111,61.6,26.5,61.6,164,61.6,79,61.5,-143.4,61.5,131.6,61.5,46.6,61.5,99.1,61.5,-123.4,61.5,14.1,61.5,151.6,61.5,66.7,61.5,-155.8,61.5,119.2,61.5,-103.3,61.5,34.2,61.5,171.7,61.4,86.7,61.4,-135.8,61.4,139.2,61.4,54.3,61.4,106.8,61.4,-115.7,61.4,21.8,61.4,74.3,61.4,-148.2,61.4,126.8,61.4,-95.7,61.3,41.9,61.3,-43.1,61.3,94.4,61.3,-128.1,61.3,9.4,61.3,146.9,61.3,-75.6,61.3,61.9,61.3,-160.6,61.3,114.4,61.3,-108.1,61.3,29.5,61.3,167,61.3,82,61.3,-140.5,61.2,134.5,61.2,49.5,61.2,102,61.2,-120.5,61.2,17.1,61.2,154.6,61.2,69.6,61.2,-152.9,61.2,122.1,61.2,-100.4,61.2,37.1,61.2,-47.9,61.2,89.6,61.2,-132.9,61.1,142.2,61.1,57.2,61.1,109.7,61.1,-112.8,61.1,24.7,61.1,77.2,61.1,-145.3,61.1,129.8,61.1,44.8,61,97.3,61,-125.2,61,12.3,61,149.8,61,-72.7,61,64.8,61,-157.7,61,117.4,61,-105.1,61,32.4,61,169.9,61,84.9,61,-137.6,61,137.4,61,52.4,60.9,105,60.9,-117.5,60.9,72.5,60.9,-150,60.9,125,60.9,-97.5,60.9,40,60.9,-44.9,60.9,92.6,60.9,-129.9,60.9,7.6,60.9,145.1,60.9,-77.4,60.8,60.1,60.8,-162.4,60.8,112.6,60.8,-109.9,60.8,27.6,60.8,165.2,60.8,80.2,60.8,-142.3,60.8,132.7,60.8,47.7,60.8,100.2,60.8,-122.3,60.8,15.2,60.8,152.8,60.7,-69.7,60.7,67.8,60.7,-154.7,60.7,120.3,60.7,-102.2,60.7,35.3,60.7,87.8,60.7,-134.7,60.7,140.4,60.7,55.4,60.7,107.9,60.7,-114.6,60.6,22.9,60.6,75.4,60.6,128,60.6,-94.5,60.6,43,60.6,95.5,60.6,-127,60.6,10.5,60.6,148,60.6,-74.5,60.6,63,60.6,-159.5,60.6,115.6,60.5,-106.9,60.5,30.6,60.5,83.1,60.5,-139.4,60.5,135.6,60.5,50.6,60.5,103.2,60.5,-119.3,60.5,70.7,60.4,123.2,60.4,-99.3,60.4,38.2,60.4,90.8,60.4,-131.7,60.4,5.8,60.4,143.3,60.4,58.3,60.4,-164.2,60.4,110.8,60.4,-111.7,60.4,25.8,60.4,163.3,60.4,78.4,60.4,-144.1,60.3,130.9,60.3,45.9,60.3,98.4,60.3,-124.1,60.3,13.4,60.3,150.9,60.3,-71.5,60.3,66,60.3,-156.5,60.3,118.5,60.3,-104,60.3,33.5,60.2,86,60.2,-136.5,60.2,138.5,60.2,53.6,60.2,106.1,60.2,-116.4,60.2,73.6,60.2,-148.9,60.2,126.1,60.2,-96.3,60.2,41.2,60.1,-43.8,60.1,93.7,60.1,-128.8,60.1,8.7,60.1,146.2,60.1,-76.3,60.1,61.2,60.1,-161.3,60.1,113.7,60.1,-108.7,60.1,166.3,60.1,81.3,60.1,-141.2,60.1,133.8,60.1,48.8,60,101.3,60,-121.1,60,16.4,60,153.9,60,68.9,60,-153.6,60,121.4,60,-101.1,60,36.4,60,88.9,60,-133.5,60,141.5,59.9,56.5,59.9,-166,59.9,109,59.9,-113.5,59.9,161.5,59.9,76.5,59.9,129.1,59.9,44.1,59.9,96.6,59.9,-125.9,59.9,11.6,59.9,149.1,59.9,-73.4,59.8,64.1,59.8,-158.3,59.8,116.7,59.8,-105.8,59.8,31.7,59.8,84.2,59.8,-138.3,59.8,136.7,59.8,51.7,59.8,104.3,59.8,-118.2,59.7,71.8,59.7,-150.7,59.7,124.3,59.7,-98.2,59.7,39.4,59.7,91.9,59.7,-130.6,59.7,6.9,59.7,144.4,59.7,59.4,59.7,111.9,59.7,-110.6,59.6,79.5,59.6,132,59.6,47,59.6,99.5,59.6,-123,59.6,14.6,59.6,152.1,59.6,-70.4,59.6,67.1,59.6,-155.4,59.6,119.6,59.6,-102.9,59.5,34.6,59.5,87.1,59.5,-135.4,59.5,139.7,59.5,54.7,59.5,107.2,59.5,-115.3,59.5,74.7,59.5,127.3,59.5,-95.2,59.4,42.3,59.4,94.8,59.4,-127.7,59.4,9.8,59.4,147.3,59.4,-75.2,59.4,62.3,59.4,-160.2,59.4,114.9,59.4,-107.6,59.4,29.9,59.4,82.4,59.4,134.9,59.3,49.9,59.3,102.5,59.3,-120,59.3,17.5,59.3,155,59.3,70,59.3,122.5,59.3,-100,59.3,37.5,59.3,90.1,59.3,-132.4,59.3,142.6,59.2,57.6,59.2,110.1,59.2,-112.4,59.2,25.1,59.2,162.7,59.2,77.7,59.2,130.2,59.2,45.2,59.2,97.7,59.2,-124.8,59.2,12.7,59.1,-72.2,59.1,65.3,59.1,-157.2,59.1,117.8,59.1,-104.7,59.1,32.8,59.1,85.3,59.1,-137.2,59.1,137.9,59.1,52.9,59.1,105.4,59.1,-117.1,59,-64.6,59,72.9,59,125.5,59,-97,59,40.5,59,93,59,-129.5,59,8,59,-77,59,60.5,59,113.1,59,-109.4,58.9,28.1,58.9,80.6,58.9,133.1,58.9,48.1,58.9,100.7,58.9,-121.8,58.9,15.7,58.9,68.2,58.9,-154.3,58.9,120.7,58.9,-101.8,58.8,35.7,58.8,88.3,58.8,-134.2,58.8,140.8,58.8,55.8,58.8,108.3,58.8,-114.2,58.8,160.8,58.8,75.9,58.8,128.4,58.7,43.4,58.7,95.9,58.7,-126.6,58.7,-74.1,58.7,63.5,58.7,-159,58.7,116,58.7,-106.5,58.7,31,58.7,83.5,58.7,136,58.6,51.1,58.6,103.6,58.6,-118.9,58.6,-66.4,58.6,71.1,58.6,123.6,58.6,-98.8,58.6,38.7,58.6,91.2,58.6,-131.3,58.6,6.2,58.5,58.7,58.5,111.2,58.5,-111.2,58.5,26.3,58.5,78.8,58.5,131.3,58.5,46.3,58.5,98.8,58.5,-123.6,58.5,13.9,58.5,-71.1,58.4,66.4,58.4,-156.1,58.4,118.9,58.4,-103.6,58.4,33.9,58.4,86.4,58.4,139,58.4,54,58.4,106.5,58.4,-116,58.4,159,58.3,74,58.3,126.6,58.3,-95.9,58.3,41.6,58.3,94.1,58.3,-128.4,58.3,-75.9,58.3,61.6,58.3,114.2,58.3,-108.3,58.3,29.2,58.2,81.7,58.2,134.2,58.2,49.2,58.2,101.8,58.2,-120.7,58.2,-68.2,58.2,69.3,58.2,-153.2,58.2,121.8,58.2,-100.7,58.2,36.8,58.1,89.4,58.1,-133.1,58.1,56.9,58.1,109.4,58.1,-113.1,58.1,162,58.1,77,58.1,129.5,58.1,-93,58.1,44.5,58,97,58,-125.5,58,12.1,58,-72.9,58,64.6,58,117.1,58,-105.4,58,32.1,58,84.6,58,137.2,58,52.2,58,104.7,57.9,-117.8,57.9,-65.3,57.9,72.2,57.9,124.8,57.9,-97.7,57.9,39.8,57.9,92.3,57.9,-130.2,57.9,59.8,57.9,112.4,57.8,-110.1,57.8,27.4,57.8,79.9,57.8,-5.1,57.8,132.4,57.8,47.4,57.8,100,57.8,-122.5,57.8,15,57.8,-70,57.8,67.5,57.8,120,57.7,-102.5,57.7,35,57.7,87.6,57.7,140.1,57.7,55.1,57.7,107.6,57.7,-114.9,57.7,160.1,57.7,-62.3,57.7,75.2,57.7,127.7,57.7,-94.8,57.6,42.7,57.6,95.2,57.6,-127.3,57.6,-74.7,57.6,62.8,57.6,115.3,57.6,-107.2,57.6,30.3,57.6,82.8,57.6,-2.2,57.6,135.4,57.5,50.4,57.5,102.9,57.5,-119.6,57.5,-67.1,57.5,70.4,57.5,123,57.5,-99.5,57.5,38,57.5,90.5,57.5,-132,57.5,58,57.4,110.6,57.4,-111.9,57.4,25.6,57.4,78.1,57.4,130.6,57.4,45.6,57.4,98.2,57.4,-124.3,57.4,13.2,57.4,-71.8,57.4,65.7,57.3,-156.8,57.3,118.2,57.3,-104.3,57.3,33.2,57.3,85.8,57.3,138.3,57.3,53.3,57.3,105.8,57.3,-116.7,57.3,158.3,57.3,-64.2,57.3,73.4,57.2,125.9,57.2,-96.6,57.2,40.9,57.2,93.4,57.2,-129.1,57.2,-76.6,57.2,61,57.2,113.5,57.2,-109,57.2,28.5,57.2,81,57.2,-4,57.1,133.5,57.1,48.6,57.1,101.1,57.1,-121.4,57.1,16.1,57.1,-68.9,57.1,68.6,57.1,-153.9,57.1,121.1,57.1,-101.4,57.1,36.2,57.1,88.7,57.1,-133.8,57,56.2,57,108.7,57,-113.7,57,161.3,57,76.3,57,128.8,57,-93.7,57,43.8,57,96.3,57,-126.1,57,-73.6,56.9,63.9,56.9,-158.6,56.9,116.4,56.9,-106.1,56.9,31.4,56.9,83.9,56.9,136.5,56.9,51.5,56.9,104,56.9,-118.5,56.9,156.5,56.9,-66,56.8,71.5,56.8,124.1,56.8,-98.4,56.8,39.1,56.8,91.6,56.8,-130.9,56.8,59.1,56.8,111.7,56.8,-110.8,56.8,26.7,56.8,79.2,56.7,-5.8,56.7,131.7,56.7,-90.8,56.7,46.7,56.7,99.3,56.7,-123.2,56.7,14.3,56.7,-70.7,56.7,66.8,56.7,119.3,56.7,-103.2,56.7,34.3,56.7,86.9,56.6,54.4,56.6,106.9,56.6,-115.6,56.6,21.9,56.6,159.5,56.6,-63,56.6,74.5,56.6,127,56.6,-95.5,56.6,42,56.6,94.5,56.6,-128,56.6,9.6,56.5,-75.4,56.5,62.1,56.5,114.6,56.5,-107.9,56.5,29.6,56.5,82.1,56.5,-2.8,56.5,134.7,56.5,49.7,56.5,102.2,56.5,-120.3,56.5,-67.8,56.4,69.7,56.4,122.3,56.4,-100.2,56.4,37.3,56.4,89.8,56.4,-132.7,56.4,57.3,56.4,109.9,56.4,-112.6,56.4,24.9,56.4,162.4,56.4,77.4,56.3,129.9,56.3,-92.6,56.3,44.9,56.3,97.5,56.3,-125,56.3,-72.5,56.3,65,56.3,117.5,56.3,-105,56.3,32.5,56.3,85.1,56.2,137.6,56.2,52.6,56.2,105.1,56.2,-117.4,56.2,157.6,56.2,-64.8,56.2,72.7,56.2,125.2,56.2,-97.3,56.2,40.2,56.2,92.7,56.2,-129.8,56.1,60.3,56.1,112.8,56.1,-109.7,56.1,27.8,56.1,80.3,56.1,-4.7,56.1,132.8,56.1,-89.6,56.1,47.9,56.1,100.4,56.1,-122.1,56.1,-69.6,56,67.9,56,120.5,56,-102,56,35.5,56,88,56,55.5,56,108.1,56,-114.4,56,23.1,56,160.6,56,-61.9,56,75.6,55.9,128.1,55.9,-94.4,55.9,43.1,55.9,95.7,55.9,-126.8,55.9,-74.3,55.9,63.2,55.9,-159.3,55.9,115.7,55.9,-106.8,55.9,30.7,55.9,83.3,55.8,135.8,55.8,-86.7,55.8,50.8,55.8,103.3,55.8,-119.2,55.8,155.8,55.8,-66.7,55.8,70.9,55.8,123.4,55.8,-99.1,55.8,38.4,55.8,90.9,55.8,-131.6,55.7,58.5,55.7,111,55.7,-111.5,55.7,26,55.7,78.5,55.7,131,55.7,-91.5,55.7,46.1,55.7,98.6,55.7,-123.9,55.7,13.6,55.7,-71.4,55.7,66.1,55.6,118.6,55.6,-103.9,55.6,33.7,55.6,86.2,55.6,53.7,55.6,106.2,55.6,-116.3,55.6,21.3,55.6,158.8,55.6,-63.7,55.6,73.8,55.5,126.3,55.5,-96.2,55.5,41.3,55.5,93.8,55.5,-128.6,55.5,8.9,55.5,-76.1,55.5,61.4,55.5,-161.1,55.5,113.9,55.5,-108.6,55.5,28.9,55.5,81.4,55.5,-3.5,55.5,134,55.4,-88.5,55.4,49,55.4,101.5,55.4,-121,55.4,-68.5,55.4,69,55.4,121.6,55.4,-100.9,55.4,36.6,55.4,89.1,55.4,56.6,55.3,109.2,55.3,-113.3,55.3,24.2,55.3,161.7,55.3,-60.8,55.3,76.7,55.3,129.2,55.3,-93.3,55.3,44.2,55.3,96.8,55.3,-125.7,55.3,11.8,55.3,-73.2,55.3,64.3,55.2,116.8,55.2,-105.7,55.2,31.8,55.2,84.4,55.2,-85.6,55.2,51.9,55.2,104.4,55.2,-118.1,55.2,157,55.2,-65.5,55.2,72,55.2,124.5,55.2,-98,55.1,39.5,55.1,92,55.1,-130.5,55.1,-77.9,55.1,59.6,55.1,-162.9,55.1,112.1,55.1,-110.4,55.1,27.1,55.1,79.6,55.1,132.2,55.1,-90.3,55.1,47.2,55,99.7,55,-122.8,55,-70.3,55,67.2,55,119.8,55,-102.7,55,34.8,55,87.3,55,-82.7,55,54.8,55,107.4,54.9,-115.1,54.9,22.4,54.9,159.9,54.9,-62.6,54.9,74.9,54.9,127.4,54.9,-95.1,54.9,42.4,54.9,95,54.9,-127.5,54.9,10,54.9,-75,54.9,62.5,54.9,115,54.9,-107.5,54.9,30,54.8,82.6,54.8,-2.4,54.8,135.1,54.8,-87.4,54.8,50.1,54.8,102.6,54.8,-119.9,54.8,-67.3,54.8,70.2,54.8,122.7,54.8,-99.8,54.8,37.7,54.7,90.2,54.7,57.8,54.7,110.3,54.7,-112.2,54.7,25.3,54.7,-59.7,54.7,77.8,54.7,-7.2,54.7,130.3,54.7,-92.1,54.7,45.4,54.7,97.9,54.7,-124.6,54.6,-72.1,54.6,65.4,54.6,117.9,54.6,-104.5,54.6,33,54.6,85.5,54.6,-84.5,54.6,53,54.6,105.5,54.6,-116.9,54.6,20.6,54.6,158.1,54.6,-64.4,54.5,73.1,54.5,125.6,54.5,-96.9,54.5,40.6,54.5,93.2,54.5,-129.3,54.5,-76.8,54.5,60.7,54.5,113.2,54.5,-109.3,54.5,28.2,54.5,80.8,54.4,133.3,54.4,-89.2,54.4,48.3,54.4,100.8,54.4,-121.7,54.4,-69.2,54.4,68.4,54.4,120.9,54.4,-101.6,54.4,35.9,54.4,88.4,54.3,56,54.3,108.5,54.3,-114,54.3,23.5,54.3,-61.5,54.3,76,54.3,128.5,54.3,-94,54.3,43.6,54.3,96.1,54.3,-126.4,54.3,-73.9,54.3,63.6,54.2,116.1,54.2,-106.4,54.2,31.2,54.2,83.7,54.2,-1.3,54.2,136.2,54.2,-86.3,54.2,51.2,54.2,103.7,54.2,-118.8,54.2,18.8,54.2,156.3,54.2,-66.2,54.2,71.3,54.2,123.8,54.1,-98.7,54.1,38.8,54.1,91.3,54.1,-78.6,54.1,58.9,54.1,111.4,54.1,-111.1,54.1,26.4,54.1,78.9,54.1,-6,54.1,131.5,54.1,-91,54.1,46.5,54,99,54,-123.5,54,14,54,-71,54,66.5,54,119.1,54,-103.4,54,34.1,54,86.6,54,139.1,54,-83.4,54,54.1,54,106.7,53.9,-115.8,53.9,21.7,53.9,159.2,53.9,-63.3,53.9,74.2,53.9,126.7,53.9,-95.8,53.9,41.7,53.9,94.3,53.9,-128.2,53.9,9.3,53.9,-75.7,53.9,61.8,53.9,114.3,53.9,-108.2,53.9,29.3,53.8,81.9,53.8,134.4,53.8,-88.1,53.8,49.4,53.8,101.9,53.8,-120.6,53.8,16.9,53.8,-68,53.8,69.5,53.8,122,53.8,-100.5,53.8,37,53.8,89.5,53.8,-133,53.7,57.1,53.7,109.6,53.7,-112.9,53.7,24.6,53.7,-60.4,53.7,77.1,53.7,-7.9,53.7,129.7,53.7,-92.8,53.7,44.7,53.7,97.2,53.7,-125.3,53.7,12.2,53.7,-72.8,53.6,64.7,53.6,117.3,53.6,-105.2,53.6,32.3,53.6,84.8,53.6,-.2,53.6,-85.2,53.6,52.3,53.6,104.9,53.6,-117.6,53.6,19.9,53.6,157.4,53.6,-65.1,53.6,72.4,53.5,124.9,53.5,-97.6,53.5,39.9,53.5,92.5,53.5,7.5,53.5,-77.5,53.5,60,53.5,112.5,53.5,-110,53.5,27.5,53.5,-57.4,53.5,80.1,53.5,132.6,53.5,-89.9,53.4,47.6,53.4,100.1,53.4,-122.4,53.4,15.1,53.4,-69.8,53.4,67.7,53.4,120.2,53.4,-102.3,53.4,35.2,53.4,87.7,53.4,140.2,53.4,-82.2,53.4,55.3,53.3,107.8,53.3,-114.7,53.3,22.8,53.3,-62.2,53.3,75.3,53.3,127.8,53.3,-94.6,53.3,42.9,53.3,95.4,53.3,-127.1,53.3,10.4,53.3,-74.6,53.3,62.9,53.3,115.4,53.3,-107,53.3,30.5,53.2,83,53.2,-2,53.2,135.5,53.2,-87,53.2,50.5,53.2,103,53.2,-119.4,53.2,18.1,53.2,-66.9,53.2,70.6,53.2,123.1,53.2,-99.4,53.2,38.1,53.2,90.6,53.1,-131.8,53.1,5.7,53.1,143.2,53.1,58.2,53.1,110.7,53.1,-111.8,53.1,25.7,53.1,-59.3,53.1,78.3,53.1,-6.7,53.1,130.8,53.1,-91.7,53.1,45.8,53.1,98.3,53.1,-124.2,53.1,13.3,53,-71.7,53,65.9,53,118.4,53,-104.1,53,33.4,53,85.9,53,138.4,53,-84.1,53,53.5,53,106,53,-116.5,53,21,53,-64,53,73.5,52.9,126,52.9,-96.5,52.9,41.1,52.9,93.6,52.9,-128.9,52.9,8.6,52.9,-76.4,52.9,61.1,52.9,113.6,52.9,-108.9,52.9,28.7,52.9,-56.3,52.9,81.2,52.9,-3.8,52.9,133.7,52.9,-88.8,52.9,48.7,52.8,101.2,52.8,-121.3,52.8,16.3,52.8,-68.7,52.8,68.8,52.8,121.3,52.8,-101.2,52.8,36.3,52.8,88.8,52.8,56.4,52.8,108.9,52.7,-113.6,52.7,23.9,52.7,-61.1,52.7,76.4,52.7,-8.5,52.7,129,52.7,-93.5,52.7,44,52.7,96.5,52.7,-126,52.7,11.5,52.7,-73.5,52.7,64,52.7,116.6,52.7,-105.9,52.7,31.6,52.6,84.1,52.6,-.9,52.6,136.6,52.6,-85.9,52.6,51.6,52.6,104.2,52.6,-118.3,52.6,19.2,52.6,156.7,52.6,-65.8,52.6,71.7,52.6,124.2,52.6,-98.3,52.6,39.2,52.6,91.8,52.6,6.8,52.5,-78.2,52.5,59.3,52.5,111.8,52.5,-110.7,52.5,26.8,52.5,-58.1,52.5,79.4,52.5,131.9,52.5,-90.6,52.5,46.9,52.5,99.4,52.5,-123.1,52.5,14.4,52.5,-70.5,52.5,67,52.4,119.5,52.4,-103,52.4,34.5,52.4,87,52.4,139.6,52.4,-82.9,52.4,54.6,52.4,107.1,52.4,-115.4,52.4,22.1,52.4,-62.9,52.4,74.6,52.4,127.2,52.4,-95.3,52.3,42.2,52.3,94.7,52.3,-127.8,52.3,9.7,52.3,-75.3,52.3,62.2,52.3,114.8,52.3,-107.7,52.3,29.8,52.3,82.3,52.3,-2.7,52.3,134.8,52.3,-87.7,52.3,49.8,52.2,102.4,52.2,-120.1,52.2,17.4,52.2,-67.6,52.2,69.9,52.2,122.4,52.2,-100.1,52.2,37.4,52.2,90,52.2,5,52.2,142.5,52.2,57.5,52.2,110,52.2,-112.5,52.2,25,52.1,-59.9,52.1,77.6,52.1,-7.4,52.1,130.1,52.1,-92.4,52.1,45.1,52.1,97.6,52.1,-124.9,52.1,12.6,52.1,-72.3,52.1,65.2,52.1,117.7,52.1,-104.8,52.1,32.7,52.1,85.2,52,.2,52,137.7,52,-84.7,52,52.8,52,105.3,52,-117.2,52,20.3,52,157.8,52,-64.7,52,72.8,52,125.3,52,-97.1,52,40.4,52,92.9,52,7.9,52,-77.1,52,60.4,51.9,112.9,51.9,-109.5,51.9,28,51.9,-57,51.9,80.5,51.9,-4.5,51.9,133,51.9,-89.5,51.9,48,51.9,100.5,51.9,-121.9,51.9,15.6,51.9,-69.4,51.9,68.1,51.9,120.6,51.9,-101.9,51.8,35.6,51.8,88.1,51.8,140.7,51.8,-81.8,51.8,55.7,51.8,108.2,51.8,-114.3,51.8,23.2,51.8,-61.8,51.8,75.7,51.8,-9.2,51.8,128.3,51.8,-94.2,51.8,43.3,51.8,95.8,51.7,-126.7,51.7,10.8,51.7,-74.2,51.7,63.3,51.7,115.9,51.7,-106.6,51.7,30.9,51.7,83.4,51.7,-1.6,51.7,135.9,51.7,-86.6,51.7,51,51.7,103.5,51.7,-119,51.7,18.5,51.7,-66.5,51.6,71,51.6,123.5,51.6,-99,51.6,38.6,51.6,91.1,51.6,6.1,51.6,58.6,51.6,111.1,51.6,-111.4,51.6,26.2,51.6,-58.8,51.6,78.7,51.6,131.2,51.5,-91.3,51.5,46.2,51.5,98.7,51.5,-123.8,51.5,13.8,51.5,-71.2,51.5,66.3,51.5,118.8,51.5,-103.7,51.5,33.8,51.5,86.3,51.5,138.9,51.5,-83.6,51.5,53.9,51.4,106.4,51.4,-116.1,51.4,21.4,51.4,-63.6,51.4,73.9,51.4,126.5,51.4,-96,51.4,41.5,51.4,94,51.4,9,51.4,-76,51.4,61.5,51.4,114.1,51.4,-108.4,51.4,29.1,51.3,-55.9,51.3,81.6,51.3,134.1,51.3,-88.4,51.3,49.1,51.3,101.7,51.3,-120.8,51.3,16.7,51.3,-68.3,51.3,69.2,51.3,121.7,51.3,-100.8,51.3,36.7,51.3,89.3,51.3,4.3,51.2,-80.7,51.2,56.8,51.2,109.3,51.2,-113.2,51.2,24.3,51.2,-60.6,51.2,76.9,51.2,129.4,51.2,-93.1,51.2,44.4,51.2,96.9,51.2,-125.6,51.2,11.9,51.2,-73,51.2,64.5,51.1,117,51.1,-105.5,51.1,32,51.1,84.5,51.1,-.5,51.1,137.1,51.1,-85.4,51.1,52.1,51.1,104.6,51.1,-117.9,51.1,19.6,51.1,-65.4,51.1,72.1,51.1,124.7,51.1,-97.8,51.1,39.7,51,92.2,51,7.2,51,-77.8,51,59.7,51,112.3,51,-110.2,51,27.3,51,79.8,51,132.3,51,-90.2,51,47.3,51,99.9,51,-122.6,50.9,14.9,50.9,-70.1,50.9,67.4,50.9,119.9,50.9,-102.6,50.9,34.9,50.9,87.5,50.9,2.5,50.9,140,50.9,-82.5,50.9,55,50.9,107.5,50.9,-115,50.9,22.5,50.9,-62.5,50.9,75.1,50.8,127.6,50.8,-94.9,50.8,42.6,50.8,95.1,50.8,10.1,50.8,-74.8,50.8,62.7,50.8,115.2,50.8,-107.3,50.8,30.2,50.8,82.7,50.8,-2.3,50.8,135.2,50.8,-87.2,50.8,50.3,50.7,102.8,50.7,-119.7,50.7,17.8,50.7,-67.2,50.7,70.3,50.7,122.8,50.7,-99.6,50.7,37.9,50.7,90.4,50.7,5.4,50.7,142.9,50.7,-79.6,50.7,57.9,50.7,110.4,50.7,-112,50.6,25.5,50.6,-59.5,50.6,78,50.6,130.5,50.6,-92,50.6,45.5,50.6,98,50.6,-124.4,50.6,13.1,50.6,-71.9,50.6,65.6,50.6,118.1,50.6,-104.4,50.6,33.1,50.6,85.6,50.5,138.2,50.5,-84.3,50.5,53.2,50.5,105.7,50.5,-116.8,50.5,20.7,50.5,-64.3,50.5,73.2,50.5,125.8,50.5,-96.7,50.5,40.8,50.5,93.3,50.5,8.3,50.5,-76.7,50.5,60.8,50.4,113.4,50.4,-109.1,50.4,28.4,50.4,-56.6,50.4,80.9,50.4,-4.1,50.4,133.4,50.4,-89.1,50.4,48.4,50.4,101,50.4,-121.5,50.4,16,50.4,-69,50.4,68.5,50.4,121,50.4,-101.5,50.4,36.1,50.3,88.6,50.3,3.6,50.3,-81.4,50.3,56.1,50.3,108.6,50.3,-113.9,50.3,23.7,50.3,-61.3,50.3,76.2,50.3,128.7,50.3,-93.8,50.3,43.7,50.3,96.2,50.3,-126.3,50.3,11.3,50.2,-73.7,50.2,63.8,50.2,116.3,50.2,-106.2,50.2,31.3,50.2,83.8,50.2,136.4,50.2,-86.1,50.2,51.4,50.2,103.9,50.2,-118.6,50.2,18.9,50.2,71.4,50.1,124,50.1,-98.5,50.1,39,50.1,91.5,50.1,6.5,50.1,-78.5,50.1,59,50.1,111.6,50.1,-110.9,50.1,26.6,50.1,79.1,50.1,131.6,50.1,-90.9,50.1,46.6,50,99.2,50,-123.3,50,14.2,50,-70.8,50,66.7,50,119.2,50,-103.3,50,34.2,50,86.8,50,1.8,50,139.3,50,-83.2,50,54.3,50,106.8,50,-115.7,50,21.8,49.9,74.4,49.9,126.9,49.9,-95.6,49.9,41.9,49.9,94.4,49.9,9.4,49.9,-75.5,49.9,62,49.9,114.5,49.9,-108,49.9,29.5,49.9,82,49.9,134.6,49.8,-87.9,49.8,49.6,49.8,102.1,49.8,-120.4,49.8,17.1,49.8,-67.9,49.8,69.6,49.8,122.2,49.8,-100.3,49.8,37.2,49.8,89.7,49.8,4.7,49.8,142.2,49.8,-80.3,49.8,57.2,49.8,109.8,49.7,-112.7,49.7,24.8,49.7,77.3,49.7,129.8,49.7,-92.7,49.7,44.8,49.7,97.4,49.7,-125.1,49.7,12.4,49.7,-72.6,49.7,64.9,49.7,117.4,49.7,-105.1,49.7,32.4,49.7,85,49.6,137.5,49.6,-85,49.6,52.5,49.6,105,49.6,-117.5,49.6,20,49.6,72.6,49.6,125.1,49.6,-97.4,49.6,40.1,49.6,92.6,49.6,7.6,49.6,-77.4,49.6,60.2,49.5,112.7,49.5,-109.8,49.5,27.7,49.5,-57.3,49.5,80.2,49.5,132.7,49.5,-89.8,49.5,47.8,49.5,100.3,49.5,-122.2,49.5,15.3,49.5,-69.7,49.5,67.8,49.5,120.3,49.5,-102.1,49.5,35.4,49.4,87.9,49.4,2.9,49.4,140.4,49.4,-82.1,49.4,55.4,49.4,107.9,49.4,-114.5,49.4,23,49.4,75.5,49.4,128,49.4,-94.5,49.4,43,49.4,95.5,49.4,10.6,49.3,-74.4,49.3,63.1,49.3,115.6,49.3,-106.9,49.3,30.6,49.3,-54.4,49.3,83.1,49.3,135.7,49.3,-86.8,49.3,50.7,49.3,103.2,49.3,-119.3,49.3,18.2,49.3,70.7,49.2,123.3,49.2,-99.2,49.2,38.3,49.2,90.8,49.2,5.8,49.2,-79.2,49.2,58.3,49.2,110.9,49.2,-111.6,49.2,25.9,49.2,78.4,49.2,130.9,49.2,-91.6,49.2,45.9,49.1,98.5,49.1,-124,49.1,13.5,49.1,-71.5,49.1,66,49.1,118.5,49.1,-104,49.1,33.5,49.1,86.1,49.1,1.1,49.1,138.6,49.1,-83.9,49.1,53.6,49.1,106.1,49.1,-116.4,49.1,21.1,49.1,73.7,49,126.2,49,-96.3,49,41.2,49,93.7,49,8.8,49,-76.2,49,61.3,49,113.8,49,-108.7,49,28.8,49,-56.2,49,81.3,49,133.9,49,-88.6,49,48.9,48.9,101.4,48.9,-121.1,48.9,16.4,48.9,68.9,48.9,121.5,48.9,-101,48.9,36.5,48.9,89,48.9,4,48.9,-81,48.9,56.5,48.9,109.1,48.9,-113.4,48.9,24.1,48.8,76.6,48.8,129.1,48.8,-93.4,48.8,44.1,48.8,96.7,48.8,11.7,48.8,-73.3,48.8,64.2,48.8,116.7,48.8,-105.8,48.8,31.7,48.8,84.3,48.8,-.7,48.8,136.8,48.7,-85.7,48.7,51.8,48.7,104.3,48.7,-118.2,48.7,19.3,48.7,-65.6,48.7,71.9,48.7,124.4,48.7,-98.1,48.7,39.4,48.7,91.9,48.7,6.9,48.7,-78,48.7,59.5,48.7,112,48.6,-110.5,48.6,27,48.6,-58,48.6,79.5,48.6,132.1,48.6,-90.4,48.6,47.1,48.6,99.6,48.6,-122.9,48.6,14.6,48.6,-70.4,48.6,67.1,48.6,119.7,48.6,-102.8,48.6,34.7,48.6,87.2,48.5,2.2,48.5,139.7,48.5,-82.8,48.5,54.7,48.5,107.3,48.5,-115.2,48.5,22.3,48.5,74.8,48.5,127.3,48.5,-95.2,48.5,42.3,48.5,94.9,48.5,9.9,48.5,-75.1,48.5,62.4,48.4,114.9,48.4,-107.6,48.4,29.9,48.4,-55.1,48.4,82.5,48.4,-2.5,48.4,135,48.4,-87.5,48.4,50,48.4,102.5,48.4,-120,48.4,17.5,48.4,-67.5,48.4,70.1,48.4,122.6,48.4,-99.9,48.4,37.6,48.3,90.1,48.3,5.1,48.3,142.6,48.3,-79.9,48.3,57.7,48.3,110.2,48.3,-112.3,48.3,25.2,48.3,77.7,48.3,130.2,48.3,-92.3,48.3,45.3,48.3,97.8,48.3,12.8,48.3,-72.2,48.3,65.3,48.2,117.8,48.2,-104.7,48.2,32.9,48.2,85.4,48.2,.4,48.2,137.9,48.2,-84.6,48.2,52.9,48.2,105.4,48.2,-117,48.2,20.5,48.2,73,48.2,125.5,48.2,-97,48.2,40.5,48.1,93,48.1,8.1,48.1,-76.9,48.1,60.6,48.1,113.1,48.1,-109.4,48.1,28.1,48.1,-56.9,48.1,80.6,48.1,-4.3,48.1,133.2,48.1,-89.3,48.1,48.2,48.1,100.7,48.1,-121.8,48.1,15.7,48,-69.3,48,68.2,48,120.8,48,-101.7,48,35.8,48,88.3,48,3.3,48,-81.7,48,55.8,48,108.4,48,-114.1,48,23.4,48,75.9,48,128.4,48,-94.1,47.9,43.4,47.9,96,47.9,11,47.9,-74,47.9,63.5,47.9,116,47.9,-106.5,47.9,31,47.9,-53.9,47.9,83.6,47.9,-1.4,47.9,136.1,47.9,-86.4,47.9,51.1,47.9,103.6,47.9,-118.9,47.9,18.6,47.8,-66.3,47.8,71.2,47.8,123.7,47.8,-98.8,47.8,38.7,47.8,91.2,47.8,6.2,47.8,-78.7,47.8,58.8,47.8,111.3,47.8,-111.2,47.8,26.3,47.8,-58.7,47.8,78.8,47.8,131.4,47.7,-91.1,47.7,46.4,47.7,98.9,47.7,-123.6,47.7,13.9,47.7,-71.1,47.7,66.4,47.7,119,47.7,-103.5,47.7,34,47.7,86.5,47.7,1.5,47.7,139,47.7,-83.5,47.7,54,47.7,106.6,47.7,-115.9,47.6,21.6,47.6,74.1,47.6,126.6,47.6,-95.9,47.6,41.6,47.6,94.2,47.6,9.2,47.6,-75.8,47.6,61.7,47.6,114.2,47.6,-108.3,47.6,29.2,47.6,-55.7,47.6,81.8,47.5,134.3,47.5,-88.2,47.5,49.3,47.5,101.8,47.5,-120.7,47.5,16.8,47.5,-68.1,47.5,69.4,47.5,121.9,47.5,-100.6,47.5,36.9,47.5,89.4,47.5,4.4,47.5,-80.5,47.5,57,47.5,109.5,47.4,-113,47.4,24.5,47.4,77,47.4,129.5,47.4,-92.9,47.4,44.6,47.4,97.1,47.4,12.1,47.4,-72.9,47.4,64.6,47.4,117.1,47.4,-105.3,47.4,32.2,47.4,-52.8,47.4,84.7,47.3,-.3,47.3,137.2,47.3,-85.3,47.3,52.2,47.3,104.8,47.3,-117.7,47.3,19.8,47.3,-65.2,47.3,72.3,47.3,124.8,47.3,-97.7,47.3,39.8,47.3,92.4,47.3,7.4,47.3,-77.6,47.3,59.9,47.3,112.4,47.2,-110.1,47.2,27.4,47.2,80,47.2,132.5,47.2,-90,47.2,47.5,47.2,100,47.2,-122.5,47.2,15,47.2,-70,47.2,67.6,47.2,120.1,47.2,-102.4,47.2,35.1,47.2,87.6,47.1,2.6,47.1,-82.4,47.1,55.2,47.1,107.7,47.1,-114.8,47.1,22.7,47.1,75.2,47.1,127.7,47.1,-94.8,47.1,42.8,47.1,95.3,47.1,10.3,47.1,-74.7,47.1,62.8,47,115.3,47,-107.2,47,30.4,47,82.9,47,135.4,47,-87.1,47,50.4,47,102.9,47,-119.6,47,18,47,-67,47,70.5,47,123,47,-99.5,47,90.5,46.9,5.6,46.9,143.1,46.9,-79.4,46.9,58.1,46.9,110.6,46.9,-111.9,46.9,25.6,46.9,78.1,46.9,130.7,46.9,-91.8,46.9,45.7,46.9,98.2,46.9,13.2,46.9,-71.8,46.9,65.7,46.8,118.3,46.8,-104.2,46.8,33.3,46.8,85.8,46.8,.8,46.8,138.3,46.8,-84.2,46.8,53.3,46.8,105.9,46.8,-116.6,46.8,20.9,46.8,-64.1,46.8,73.4,46.8,125.9,46.8,-96.6,46.8,40.9,46.8,93.5,46.7,8.5,46.7,-76.5,46.7,61,46.7,113.5,46.7,-109,46.7,28.5,46.7,81.1,46.7,133.6,46.7,-88.9,46.7,48.6,46.7,101.1,46.7,-121.4,46.7,16.1,46.7,-68.8,46.7,68.7,46.6,121.2,46.6,-101.3,46.6,88.7,46.6,3.7,46.6,-81.2,46.6,56.3,46.6,108.8,46.6,-113.7,46.6,23.8,46.6,76.3,46.6,128.9,46.6,-93.6,46.6,43.9,46.6,96.4,46.5,11.4,46.5,-73.6,46.5,63.9,46.5,116.5,46.5,-106,46.5,84,46.5,-1,46.5,136.5,46.5,-86,46.5,104.1,46.5,-118.4,46.5,19.1,46.5,-65.9,46.5,71.6,46.4,124.1,46.4,-98.4,46.4,39.1,46.4,91.7,46.4,6.7,46.4,-78.3,46.4,59.2,46.4,111.7,46.4,-110.8,46.4,26.7,46.4,79.3,46.4,131.8,46.4,-90.7,46.4,46.8,46.4,99.3,46.4,-123.2,46.3,14.3,46.3,-70.6,46.3,66.9,46.3,119.4,46.3,-103.1,46.3,34.4,46.3,86.9,46.3,1.9,46.3,-83,46.3,54.5,46.3,107,46.3,-115.5,46.3,22,46.3,-63,46.3,74.5,46.3,127,46.2,-95.4,46.2,42.1,46.2,94.6,46.2,9.6,46.2,-75.4,46.2,62.1,46.2,114.6,46.2,-107.8,46.2,29.7,46.2,82.2,46.2,134.7,46.2,-87.8,46.2,102.2,46.2,-120.2,46.1,17.3,46.1,-67.7,46.1,69.8,46.1,122.3,46.1,-100.2,46.1,89.9,46.1,4.9,46.1,-80.1,46.1,57.4,46.1,109.9,46.1,-112.6,46.1,24.9,46.1,-60.1,46.1,77.5,46.1,130,46,-92.5,46,45,46,97.5,46,12.5,46,150,46,-72.5,46,65.1,46,117.6,46,-104.9,46,85.1,46,.1,46,137.6,46,-84.9,46,105.2,46,-117.3,46,20.2,45.9,-64.8,45.9,72.7,45.9,125.2,45.9,-97.3,45.9,40.3,45.9,92.8,45.9,7.8,45.9,-77.2,45.9,60.3,45.9,112.8,45.9,-109.7,45.9,27.9,45.9,80.4,45.9,132.9,45.9,-89.6,45.8,47.9,45.8,100.4,45.8,-122.1,45.8,15.5,45.8,-69.5,45.8,68,45.8,120.5,45.8,-102,45.8,88,45.8,3.1,45.8,-81.9,45.8,55.6,45.8,108.1,45.8,-114.4,45.8,23.1,45.7,75.6,45.7,128.2,45.7,-94.3,45.7,43.2,45.7,95.7,45.7,10.7,45.7,-74.3,45.7,63.2,45.7,115.8,45.7,-106.7,45.7,83.3,45.7,135.8,45.7,-86.7,45.6,103.4,45.6,-119.1,45.6,18.4,45.6,-66.6,45.6,70.9,45.6,123.4,45.6,-99.1,45.6,38.4,45.6,91,45.6,6,45.6,-79,45.6,58.5,45.6,111,45.6,-111.5,45.6,26,45.5,78.6,45.5,131.1,45.5,-91.4,45.5,46.1,45.5,98.6,45.5,-123.9,45.5,13.6,45.5,-71.3,45.5,66.2,45.5,118.7,45.5,-103.8,45.5,33.7,45.5,86.2,45.5,1.2,45.5,-83.7,45.5,53.8,45.4,106.3,45.4,-116.2,45.4,21.3,45.4,-63.7,45.4,73.8,45.4,126.4,45.4,-96.1,45.4,41.4,45.4,93.9,45.4,8.9,45.4,-76.1,45.4,61.4,45.4,114,45.4,-108.5,45.4,29,45.4,81.5,45.3,134,45.3,-88.5,45.3,101.6,45.3,-120.9,45.3,16.6,45.3,-68.4,45.3,69.1,45.3,121.6,45.3,-100.9,45.3,89.2,45.3,4.2,45.3,141.7,45.3,-80.8,45.3,56.7,45.3,109.2,45.2,-113.3,45.2,24.2,45.2,76.8,45.2,129.3,45.2,-93.2,45.2,44.3,45.2,96.8,45.2,11.8,45.2,-73.1,45.2,64.4,45.2,116.9,45.2,-105.6,45.2,84.4,45.2,-.6,45.1,-85.5,45.1,52,45.1,104.5,45.1,-118,45.1,19.5,45.1,72,45.1,124.5,45.1,-97.9,45.1,39.6,45.1,92.1,45.1,7.1,45.1,-77.9,45.1,59.6,45.1,112.1,45.1,-110.3,45,27.2,45,79.7,45,132.2,45,-90.3,45,99.7,45,-122.7,45,14.8,45,-70.2,45,67.3,45,119.8,45,-102.7,45,34.8,45,87.3,45,2.4,45,-82.6,44.9,54.9,44.9,107.4,44.9,-115.1,44.9,22.4,44.9,-62.6,44.9,74.9,44.9,127.5,44.9,-95,44.9,42.5,44.9,95,44.9,10,44.9,147.5,44.9,-75,44.9,62.6,44.9,115.1,44.9,-107.4,44.8,82.6,44.8,135.1,44.8,-87.4,44.8,50.2,44.8,102.7,44.8,-119.8,44.8,17.7,44.8,-67.3,44.8,70.2,44.8,122.7,44.8,-99.8,44.8,37.8,44.8,90.3,44.8,5.3,44.8,-79.7,44.8,57.8,44.7,110.3,44.7,-112.2,44.7,25.4,44.7,77.9,44.7,130.4,44.7,-92.1,44.7,45.4,44.7,97.9,44.7,-72,44.7,65.5,44.7,118,44.7,-104.5,44.7,85.5,44.6,.6,44.6,-84.4,44.6,53.1,44.6,105.6,44.6,-116.9,44.6,20.6,44.6,-64.4,44.6,73.1,44.6,125.7,44.6,-96.8,44.6,40.7,44.6,93.2,44.6,8.2,44.6,-76.8,44.6,60.7,44.6,113.3,44.5,-109.2,44.5,28.3,44.5,80.8,44.5,133.3,44.5,-89.2,44.5,100.9,44.5,-121.6,44.5,15.9,44.5,-69.1,44.5,68.4,44.5,120.9,44.5,-101.6,44.5,88.5,44.5,3.5,44.4,-81.5,44.4,56,44.4,108.5,44.4,-114,44.4,23.5,44.4,76.1,44.4,128.6,44.4,-93.9,44.4,43.6,44.4,96.1,44.4,11.1,44.4,-73.8,44.4,63.7,44.4,116.2,44.4,-106.3,44.3,83.7,44.3,-1.3,44.3,-86.2,44.3,51.3,44.3,103.8,44.3,-118.7,44.3,18.8,44.3,71.3,44.3,123.9,44.3,-98.6,44.3,38.9,44.3,91.4,44.3,6.4,44.3,-78.6,44.3,58.9,44.2,111.5,44.2,-111,44.2,26.5,44.2,79,44.2,131.5,44.2,-91,44.2,46.5,44.2,99.1,44.2,-123.4,44.2,-70.9,44.2,66.6,44.2,119.1,44.2,-103.4,44.2,86.7,44.1,1.7,44.1,-83.3,44.1,54.2,44.1,106.7,44.1,-115.8,44.1,21.7,44.1,74.3,44.1,126.8,44.1,-95.7,44.1,41.8,44.1,94.3,44.1,-75.6,44.1,61.9,44,114.4,44,-108.1,44,81.9,44,134.4,44,-88,44,102,44,-120.5,44,17,44,69.5,44,122,44,-100.4,44,89.6,44,4.6,43.9,142.1,43.9,-80.4,43.9,57.1,43.9,109.6,43.9,-112.8,43.9,24.7,43.9,77.2,43.9,129.7,43.9,-92.8,43.9,44.7,43.9,97.2,43.9,12.3,43.9,-72.7,43.9,64.8,43.9,117.3,43.9,-105.2,43.8,84.8,43.8,-.1,43.8,-85.1,43.8,52.4,43.8,104.9,43.8,-117.6,43.8,19.9,43.8,-65.1,43.8,72.4,43.8,125,43.8,-97.5,43.8,40,43.8,92.5,43.8,145,43.8,-77.5,43.8,60,43.7,112.6,43.7,-109.9,43.7,27.6,43.7,80.1,43.7,132.6,43.7,-89.9,43.7,100.2,43.7,-122.3,43.7,67.7,43.7,120.2,43.7,-102.3,43.7,87.8,43.6,2.8,43.6,-82.2,43.6,55.3,43.6,107.8,43.6,-114.7,43.6,22.9,43.6,75.4,43.6,127.9,43.6,-94.6,43.6,42.9,43.6,95.4,43.6,10.5,43.6,-74.5,43.6,63,43.6,115.5,43.5,-107,43.5,83,43.5,-86.9,43.5,103.1,43.5,-119.4,43.5,18.1,43.5,70.6,43.5,123.2,43.5,-99.3,43.5,90.7,43.5,5.7,43.5,143.2,43.4,-79.3,43.4,58.2,43.4,110.8,43.4,-111.7,43.4,25.8,43.4,78.3,43.4,-6.7,43.4,130.8,43.4,-91.7,43.4,45.8,43.4,98.4,43.4,-124.1,43.4,13.4,43.4,-71.6,43.4,65.9,43.4,118.4,43.4,-104.1,43.3,86,43.3,1,43.3,-84,43.3,53.5,43.3,106,43.3,-116.5,43.3,21,43.3,73.6,43.3,126.1,43.3,-96.4,43.3,41.1,43.3,93.6,43.3,-76.3,43.3,61.2,43.2,113.7,43.2,-108.8,43.2,81.2,43.2,-3.8,43.2,133.8,43.2,-88.7,43.2,101.3,43.2,-121.2,43.2,68.8,43.2,121.4,43.2,-101.1,43.2,88.9,43.1,141.4,43.1,-81.1,43.1,56.4,43.1,109,43.1,-113.5,43.1,24,43.1,76.5,43.1,-8.5,43.1,129,43.1,-93.5,43.1,44,43.1,96.6,43.1,11.6,43.1,-73.4,43.1,64.1,43.1,116.6,43.1,-105.9,43,84.2,43,-.8,43,-85.8,43,104.2,43,-118.3,43,19.2,43,71.8,43,124.3,43,-98.2,43,91.8,43,-78.2,43,59.4,42.9,111.9,42.9,-110.6,42.9,26.9,42.9,79.4,42.9,-5.6,42.9,-90.5,42.9,47,42.9,99.5,42.9,-123,42.9,67,42.9,119.5,42.9,-102.9,42.9,87.1,42.8,2.1,42.8,-82.9,42.8,54.6,42.8,107.1,42.8,-115.3,42.8,22.2,42.8,74.7,42.8,127.2,42.8,-95.3,42.8,42.2,42.8,94.7,42.8,-75.2,42.8,62.3,42.8,114.8,42.8,-107.7,42.7,82.3,42.7,-2.6,42.7,-87.6,42.7,102.4,42.7,-120.1,42.7,69.9,42.7,122.5,42.7,-100,42.7,90,42.7,142.5,42.7,-80,42.7,57.5,42.6,110.1,42.6,-112.4,42.6,25.1,42.6,77.6,42.6,-7.4,42.6,130.1,42.6,-92.4,42.6,45.1,42.6,97.7,42.6,12.7,42.6,-72.3,42.6,65.2,42.6,117.7,42.6,-104.8,42.6,85.3,42.5,.3,42.5,-84.7,42.5,52.8,42.5,105.3,42.5,-117.2,42.5,20.4,42.5,72.9,42.5,125.4,42.5,-97.1,42.5,92.9,42.5,-77,42.5,60.5,42.5,113,42.5,-109.5,42.4,80.5,42.4,-4.4,42.4,-89.4,42.4,100.6,42.4,-121.9,42.4,68.1,42.4,120.7,42.4,-101.8,42.4,88.2,42.4,3.2,42.4,-81.8,42.4,55.7,42.3,108.3,42.3,-114.2,42.3,23.3,42.3,75.8,42.3,128.3,42.3,-94.2,42.3,43.3,42.3,95.9,42.3,-74.1,42.3,63.4,42.3,115.9,42.3,-106.6,42.3,83.5,42.2,-1.5,42.2,-86.5,42.2,103.5,42.2,-119,42.2,71.1,42.2,123.6,42.2,-98.9,42.2,91.1,42.2,-78.8,42.2,58.7,42.2,111.2,42.2,-111.3,42.1,26.2,42.1,78.7,42.1,-6.3,42.1,-91.2,42.1,46.3,42.1,98.8,42.1,-123.7,42.1,13.8,42.1,-71.2,42.1,66.3,42.1,118.9,42.1,-103.6,42.1,86.4,42.1,1.4,42.1,-83.6,42.1,53.9,42,106.5,42,-116,42,21.5,42,74,42,126.5,42,-96,42,94.1,42,9.1,42,-75.9,42,61.6,42,114.1,42,-108.4,42,81.7,41.9,-3.3,41.9,-88.3,41.9,101.7,41.9,-120.8,41.9,69.3,41.9,121.8,41.9,-100.7,41.9,89.3,41.9,-80.7,41.9,56.9,41.9,109.4,41.9,-113.1,41.9,24.4,41.8,76.9,41.8,-8.1,41.8,129.4,41.8,-93.1,41.8,44.5,41.8,97,41.8,-73,41.8,64.5,41.8,117,41.8,-105.4,41.8,84.6,41.8,-.4,41.8,-85.4,41.7,104.6,41.7,-117.8,41.7,19.7,41.7,72.2,41.7,124.7,41.7,-97.8,41.7,92.2,41.7,-77.7,41.7,59.8,41.7,112.3,41.7,-110.2,41.7,27.3,41.7,79.8,41.7,-5.1,41.6,-90.1,41.6,47.4,41.6,99.9,41.6,-122.6,41.6,14.9,41.6,67.4,41.6,120,41.6,-102.5,41.6,35,41.6,87.5,41.6,2.5,41.6,140,41.6,-82.5,41.6,55,41.6,107.6,41.6,-114.9,41.6,22.6,41.5,75.1,41.5,127.6,41.5,-94.9,41.5,42.6,41.5,95.2,41.5,-74.8,41.5,62.7,41.5,115.2,41.5,-107.3,41.5,82.8,41.5,-2.2,41.5,-87.2,41.4,102.8,41.4,-119.7,41.4,70.4,41.4,122.9,41.4,-99.6,41.4,90.4,41.4,-79.5,41.4,58,41.4,110.5,41.4,-112,41.4,25.5,41.4,78,41.4,-6.9,41.3,-91.9,41.3,45.6,41.3,98.1,41.3,13.1,41.3,65.6,41.3,118.2,41.3,-104.3,41.3,33.2,41.3,85.7,41.3,.7,41.3,-84.3,41.3,105.8,41.3,-116.7,41.3,20.8,41.2,73.3,41.2,125.8,41.2,-96.7,41.2,93.4,41.2,-76.6,41.2,60.9,41.2,113.4,41.2,-109.1,41.2,28.4,41.2,81,41.2,-4,41.2,-89,41.2,48.5,41.2,101,41.1,-121.5,41.1,16,41.1,68.6,41.1,121.1,41.1,-101.4,41.1,36.1,41.1,88.6,41.1,-81.3,41.1,56.2,41.1,108.7,41.1,-113.8,41.1,23.7,41.1,76.2,41.1,128.7,41.1,-93.7,41.1,43.8,41,96.3,41,-73.7,41,63.8,41,116.4,41,-106.1,41,31.4,41,83.9,41,-1.1,41,-86.1,41,104,41,-118.5,41,71.5,40.9,124,40.9,-98.5,40.9,39,40.9,91.6,40.9,-78.4,40.9,59.1,40.9,111.6,40.9,-110.9,40.9,26.6,40.9,79.2,40.9,-5.8,40.9,-90.8,40.9,46.7,40.9,99.2,40.9,-123.3,40.9,14.2,40.8,66.8,40.8,119.3,40.8,-103.2,40.8,34.3,40.8,86.8,40.8,-83.2,40.8,54.4,40.8,106.9,40.8,-115.6,40.8,21.9,40.8,74.4,40.8,126.9,40.8,-95.6,40.8,42,40.7,94.5,40.7,9.5,40.7,-75.5,40.7,62,40.7,114.5,40.7,-108,40.7,82.1,40.7,-2.9,40.7,-87.9,40.7,102.1,40.7,-120.4,40.7,17.2,40.7,69.7,40.7,122.2,40.6,-100.3,40.6,37.2,40.6,89.7,40.6,-80.2,40.6,57.3,40.6,109.8,40.6,-112.7,40.6,77.3,40.6,-7.6,40.6,-92.6,40.6,44.9,40.6,97.4,40.5,64.9,40.5,117.5,40.5,-105,40.5,32.5,40.5,85,40.5,0,40.5,-85,40.5,105.1,40.5,-117.4,40.5,20.1,40.5,72.6,40.5,125.1,40.5,-97.4,40.5,40.1,40.5,92.7,40.4,-77.3,40.4,60.2,40.4,112.7,40.4,-109.8,40.4,80.3,40.4,-4.7,40.4,-89.7,40.4,47.8,40.4,100.3,40.4,-122.2,40.4,15.3,40.4,67.9,40.4,120.4,40.4,-102.1,40.4,35.4,40.3,87.9,40.3,140.5,40.3,-82,40.3,55.5,40.3,108,40.3,-114.5,40.3,75.5,40.3,128.1,40.3,-94.4,40.3,43.1,40.3,95.6,40.3,-74.4,40.3,63.1,40.2,115.7,40.2,-106.8,40.2,30.7,40.2,83.2,40.2,-1.8,40.2,-86.8,40.2,103.3,40.2,-119.2,40.2,18.3,40.2,70.8,40.2,123.3,40.2,-99.2,40.2,38.3,40.2,90.9,40.2,-79.1,40.1,58.4,40.1,110.9,40.1,-111.6,40.1,78.5,40.1,-6.5,40.1,-91.5,40.1,46,40.1,98.5,40.1,-124,40.1,66.1,40.1,118.6,40.1,-103.9,40.1,33.6,40.1,86.1,40,-83.8,40,53.7,40,106.2,40,-116.3,40,21.2,40,73.7,40,126.2,40,-96.2,40,41.3,40,93.8,40,8.8,40,-76.2,40,61.3,40,113.8,40,-108.6,40,28.9,39.9,81.4,39.9,-3.6,39.9,-88.6,39.9,48.9,39.9,101.5,39.9,-121,39.9,16.5,39.9,69,39.9,-101,39.9,36.5,39.9,89.1,39.9,141.6,39.9,-80.9,39.9,56.6,39.8,109.1,39.8,-113.4,39.8,76.7,39.8,-8.3,39.8,-93.3,39.8,44.2,39.8,96.7,39.8,64.3,39.8,116.8,39.8,-105.7,39.8,31.8,39.8,84.3,39.8,-.7,39.8,-85.7,39.7,104.4,39.7,-118.1,39.7,71.9,39.7,-98.1,39.7,39.5,39.7,92,39.7,-78,39.7,59.5,39.7,112,39.7,-110.5,39.7,27.1,39.7,79.6,39.6,-5.4,39.6,-90.4,39.6,47.1,39.6,99.6,39.6,-122.9,39.6,67.2,39.6,-102.8,39.6,34.7,39.6,87.2,39.6,-82.7,39.6,54.8,39.6,107.3,39.6,-115.2,39.6,22.3,39.5,74.8,39.5,127.4,39.5,-95.1,39.5,42.4,39.5,94.9,39.5,-75.1,39.5,62.4,39.5,115,39.5,-107.5,39.5,30,39.5,82.5,39.5,-2.5,39.5,-87.5,39.5,102.6,39.4,-119.9,39.4,70.1,39.4,-99.9,39.4,37.6,39.4,90.2,39.4,-79.8,39.4,57.7,39.4,110.2,39.4,-112.3,39.4,77.8,39.4,-7.2,39.4,-92.2,39.4,45.3,39.3,97.8,39.3,65.4,39.3,117.9,39.3,-104.6,39.3,32.9,39.3,85.4,39.3,-84.5,39.3,105.5,39.3,-117,39.3,20.5,39.3,73,39.2,125.6,39.2,-96.9,39.2,40.6,39.2,93.1,39.2,-76.9,39.2,60.6,39.2,113.2,39.2,-109.3,39.2,28.2,39.2,80.7,39.2,-4.3,39.2,-89.3,39.2,48.2,39.2,100.8,39.2,-121.7,39.1,68.3,39.1,-101.7,39.1,35.8,39.1,88.4,39.1,140.9,39.1,-81.6,39.1,55.9,39.1,108.4,39.1,-114.1,39.1,76,39.1,-9,39.1,-94,39.1,43.5,39.1,96,39,63.6,39,116.1,39,-106.4,39,31.1,39,83.6,39,-1.4,39,-86.3,39,103.7,39,-118.8,39,71.2,39,-98.7,39,38.8,38.9,91.3,38.9,-78.7,38.9,58.8,38.9,111.3,38.9,-111.1,38.9,78.9,38.9,-6.1,38.9,-91.1,38.9,46.4,38.9,98.9,38.9,-123.5,38.9,66.5,38.8,-103.5,38.8,34,38.8,86.5,38.8,-83.4,38.8,54.1,38.8,106.6,38.8,-115.9,38.8,21.6,38.8,74.2,38.8,126.7,38.8,-95.8,38.8,41.7,38.8,94.2,38.8,-75.8,38.8,61.8,38.7,114.3,38.7,-108.2,38.7,29.3,38.7,81.8,38.7,-3.2,38.7,-88.2,38.7,101.9,38.7,-120.6,38.7,69.4,38.7,-100.6,38.7,37,38.7,89.5,38.6,-80.5,38.6,57,38.6,109.5,38.6,-113,38.6,77.1,38.6,-7.9,38.6,-92.9,38.6,44.6,38.6,97.1,38.6,64.7,38.6,117.2,38.6,-105.3,38.6,32.2,38.6,84.7,38.5,-.2,38.5,-85.2,38.5,104.8,38.5,-117.7,38.5,72.3,38.5,-97.6,38.5,39.9,38.5,92.4,38.5,-77.6,38.5,59.9,38.5,112.5,38.5,-110,38.5,27.5,38.4,80,38.4,-5,38.4,-90,38.4,47.5,38.4,100.1,38.4,-122.4,38.4,67.6,38.4,-102.4,38.4,35.1,38.4,87.7,38.4,140.2,38.4,-82.3,38.4,55.2,38.4,107.7,38.3,-114.8,38.3,22.7,38.3,75.3,38.3,127.8,38.3,-94.7,38.3,42.8,38.3,95.3,38.3,62.9,38.3,115.4,38.3,-107.1,38.3,30.4,38.3,82.9,38.3,-2.1,38.3,-87,38.2,103,38.2,-119.5,38.2,70.5,38.2,-99.4,38.2,38.1,38.2,90.6,38.2,-79.4,38.2,58.1,38.2,110.7,38.2,-111.8,38.2,78.2,38.2,-6.8,38.1,-91.8,38.1,45.7,38.1,98.3,38.1,13.3,38.1,65.8,38.1,118.3,38.1,-104.2,38.1,33.3,38.1,85.9,38.1,138.4,38.1,-84.1,38.1,105.9,38.1,-116.6,38.1,73.5,38,126,38,-96.5,38,41,38,93.5,38,61.1,38,113.6,38,-108.9,38,28.6,38,81.1,38,-3.9,38,-88.8,38,48.7,38,101.2,38,-121.3,37.9,68.7,37.9,-101.2,37.9,36.3,37.9,88.8,37.9,-81.2,37.9,56.3,37.9,108.8,37.9,-113.6,37.9,23.9,37.9,76.4,37.9,-8.6,37.9,-93.6,37.9,43.9,37.9,96.4,37.8,64,37.8,116.5,37.8,-106,37.8,31.5,37.8,84,37.8,-.9,37.8,-85.9,37.8,104.1,37.8,-118.4,37.8,71.6,37.8,-98.3,37.8,39.2,37.7,91.7,37.7,-78.3,37.7,59.3,37.7,111.8,37.7,-110.7,37.7,26.8,37.7,79.3,37.7,-5.7,37.7,-90.7,37.7,46.9,37.7,99.4,37.7,14.4,37.7,66.9,37.7,-103.1,37.7,34.5,37.6,87,37.6,139.5,37.6,-83,37.6,54.5,37.6,107,37.6,-115.5,37.6,22.1,37.6,74.6,37.6,127.1,37.6,-95.4,37.6,42.1,37.6,94.6,37.6,62.2,37.6,114.7,37.5,-107.8,37.5,29.7,37.5,82.2,37.5,-2.7,37.5,-87.7,37.5,102.3,37.5,-120.2,37.5,69.8,37.5,-100.1,37.5,37.4,37.5,89.9,37.5,-80.1,37.5,57.4,37.4,110,37.4,-112.5,37.4,77.5,37.4,-7.5,37.4,-92.5,37.4,45,37.4,97.6,37.4,65.1,37.4,117.6,37.4,-104.9,37.4,32.6,37.4,85.2,37.3,-84.8,37.3,105.2,37.3,-117.3,37.3,72.8,37.3,-97.2,37.3,40.3,37.3,92.8,37.3,-77.1,37.3,60.4,37.3,112.9,37.3,-109.6,37.3,27.9,37.3,80.4,37.2,-4.6,37.2,-89.5,37.2,48,37.2,100.5,37.2,-122,37.2,68,37.2,120.6,37.2,-101.9,37.2,35.6,37.2,88.1,37.2,140.6,37.2,-81.9,37.2,55.6,37.2,108.2,37.2,-114.3,37.1,75.7,37.1,128.2,37.1,-94.3,37.1,43.2,37.1,95.8,37.1,63.3,37.1,115.8,37.1,-106.7,37.1,30.8,37.1,83.4,37.1,-86.6,37.1,103.4,37.1,-119.1,37,71,37,-99,37,38.5,37,91,37,-78.9,37,58.6,37,111.1,37,-111.4,37,78.6,37,-6.4,37,-91.3,37,46.2,37,98.7,36.9,66.2,36.9,118.7,36.9,-103.7,36.9,33.8,36.9,86.3,36.9,138.8,36.9,-83.7,36.9,53.8,36.9,106.3,36.9,-116.1,36.9,73.9,36.9,126.4,36.9,-96.1,36.9,41.4,36.8,93.9,36.8,9,36.8,-76,36.8,61.5,36.8,114,36.8,-108.5,36.8,29,36.8,81.5,36.8,-3.4,36.8,-88.4,36.8,49.1,36.8,101.6,36.8,-120.9,36.8,69.1,36.8,-100.8,36.8,36.7,36.7,89.2,36.7,4.2,36.7,-80.8,36.7,56.7,36.7,109.3,36.7,-113.2,36.7,76.8,36.7,129.3,36.7,-93.2,36.7,44.3,36.7,96.9,36.7,64.4,36.7,116.9,36.6,-105.6,36.6,32,36.6,84.5,36.6,137,36.6,-85.5,36.6,104.5,36.6,-118,36.6,72.1,36.6,-97.9,36.6,39.6,36.6,92.1,36.6,7.2,36.6,-77.8,36.6,59.7,36.5,112.2,36.5,-110.3,36.5,79.7,36.5,-5.2,36.5,-90.2,36.5,47.3,36.5,99.8,36.5,67.3,36.5,119.9,36.5,-102.6,36.5,87.4,36.5,2.4,36.5,139.9,36.5,-82.6,36.4,54.9,36.4,107.5,36.4,-115,36.4,75,36.4,127.5,36.4,-95,36.4,42.5,36.4,95.1,36.4,10.1,36.4,62.6,36.4,115.1,36.4,-107.4,36.4,30.1,36.4,82.7,36.3,-87.3,36.3,50.2,36.3,102.7,36.3,-119.8,36.3,70.3,36.3,-99.7,36.3,37.8,36.3,90.3,36.3,5.3,36.3,-79.6,36.3,57.9,36.3,110.4,36.3,-112.1,36.3,77.9,36.2,-92,36.2,45.5,36.2,98,36.2,65.5,36.2,118.1,36.2,-104.4,36.2,33.1,36.2,85.6,36.2,.6,36.2,138.1,36.2,-84.4,36.2,53.1,36.2,105.7,36.2,-116.8,36.1,73.2,36.1,-96.8,36.1,40.7,36.1,93.3,36.1,8.3,36.1,60.8,36.1,113.3,36.1,-109.2,36.1,80.9,36.1,-89.1,36.1,48.4,36.1,100.9,36.1,-121.6,36,68.5,36,-101.5,36,36,36,88.5,36,3.5,36,-81.5,36,56.1,36,108.6,36,-113.9,36,76.1,36,128.6,36,-93.8,36,43.7,36,96.2,35.9,63.7,35.9,116.2,35.9,-106.2,35.9,83.8,35.9,136.3,35.9,-86.2,35.9,51.3,35.9,103.8,35.9,-118.6,35.9,71.4,35.9,-98.6,35.9,38.9,35.9,91.4,35.8,6.5,35.8,-78.5,35.8,59,35.8,111.5,35.8,-111,35.8,79,35.8,-90.9,35.8,46.6,35.8,99.1,35.8,66.6,35.8,119.2,35.8,-103.3,35.7,86.7,35.7,1.7,35.7,139.2,35.7,-83.3,35.7,54.2,35.7,106.8,35.7,-115.7,35.7,74.3,35.7,126.8,35.7,-95.7,35.7,41.8,35.7,94.4,35.7,9.4,35.7,61.9,35.7,114.4,35.7,-108.1,35.6,82,35.6,-88,35.6,49.5,35.6,102,35.6,-120.5,35.6,69.6,35.6,-100.4,35.6,37.1,35.6,89.6,35.6,4.7,35.6,-80.3,35.6,57.2,35.6,109.7,35.5,-112.8,35.5,77.2,35.5,-92.7,35.5,44.8,35.5,97.3,35.5,64.8,35.5,117.4,35.5,-105.1,35.5,84.9,35.5,-.1,35.5,137.4,35.5,-85.1,35.5,52.4,35.4,105,35.4,-117.5,35.4,72.5,35.4,-97.5,35.4,40,35.4,92.6,35.4,7.6,35.4,-77.4,35.4,60.1,35.4,112.6,35.4,-109.9,35.4,80.2,35.4,132.7,35.4,-89.8,35.4,47.7,35.3,100.2,35.3,67.8,35.3,-102.2,35.3,87.8,35.3,2.8,35.3,140.3,35.3,-82.1,35.3,55.4,35.3,107.9,35.3,-114.6,35.3,75.4,35.3,128,35.3,-94.5,35.3,43,35.2,95.5,35.2,10.5,35.2,63,35.2,115.6,35.2,-106.9,35.2,83.1,35.2,135.6,35.2,-86.9,35.2,50.6,35.2,103.2,35.2,-119.3,35.2,70.7,35.1,-99.3,35.1,38.2,35.1,90.8,35.1,5.8,35.1,-79.2,35.1,58.3,35.1,110.8,35.1,-111.7,35.1,25.8,35.1,78.4,35.1,-91.6,35.1,45.9,35.1,98.4,35.1,66,35,118.5,35,-104,35,33.5,35,86,35,1,35,-84,35,53.6,35,106.1,35,-116.4,35,73.6,35,-96.4,35,41.2,35,93.7,35,8.7,35,61.2,34.9,113.7,34.9,-108.8,34.9,81.3,34.9,-3.7,34.9,133.8,34.9,-88.7,34.9,48.8,34.9,101.3,34.9,68.9,34.9,-101.1,34.9,36.4,34.9,88.9,34.9,4,34.9,-81,34.9,56.5,34.8,109,34.8,-113.5,34.8,76.5,34.8,-93.4,34.8,44.1,34.8,96.6,34.8,64.1,34.8,116.7,34.8,-105.8,34.8,84.2,34.8,-.8,34.8,-85.8,34.7,51.7,34.7,104.3,34.7,-118.2,34.7,71.8,34.7,-98.2,34.7,39.3,34.7,91.9,34.7,6.9,34.7,-78.1,34.7,59.4,34.7,111.9,34.7,-110.6,34.7,79.5,34.7,-5.5,34.7,132,34.6,-90.5,34.6,47,34.6,99.5,34.6,67.1,34.6,-102.9,34.6,87.1,34.6,2.1,34.6,-82.8,34.6,54.7,34.6,107.2,34.6,-115.3,34.6,74.7,34.5,127.3,34.5,-95.2,34.5,42.3,34.5,94.8,34.5,9.8,34.5,62.3,34.5,114.9,34.5,-107.6,34.5,82.4,34.5,-2.6,34.5,134.9,34.5,-87.6,34.5,49.9,34.5,102.5,34.5,-120,34.5,70,34.4,-100,34.4,37.5,34.4,90.1,34.4,5.1,34.4,-79.9,34.4,57.6,34.4,110.1,34.4,-112.4,34.4,77.7,34.4,-92.3,34.4,45.2,34.4,97.7,34.4,65.3,34.3,117.8,34.3,-104.7,34.3,85.3,34.3,.3,34.3,-84.6,34.3,52.9,34.3,105.4,34.3,-117.1,34.3,72.9,34.3,-97,34.3,40.5,34.3,93,34.3,8,34.2,60.5,34.2,113.1,34.2,-109.4,34.2,80.6,34.2,-4.4,34.2,-89.4,34.2,48.1,34.2,100.7,34.2,68.2,34.2,-101.8,34.2,35.7,34.2,88.3,34.2,3.3,34.2,-81.7,34.1,55.8,34.1,108.3,34.1,-114.2,34.1,75.9,34.1,-94.1,34.1,43.4,34.1,95.9,34.1,63.5,34.1,116,34.1,-106.5,34.1,83.5,34.1,-1.5,34.1,136,34,-86.5,34,51.1,34,103.6,34,71.1,34,-98.9,34,38.7,34,91.2,34,6.2,34,-78.8,34,58.7,34,111.2,34,-111.3,34,78.8,34,-6.2,33.9,-91.2,33.9,46.3,33.9,98.8,33.9,66.4,33.9,118.9,33.9,-103.6,33.9,86.4,33.9,1.5,33.9,-83.5,33.9,54,33.9,106.5,33.9,-116,33.9,74,33.8,-95.9,33.8,41.6,33.8,94.1,33.8,9.1,33.8,61.6,33.8,114.2,33.8,-108.3,33.8,81.7,33.8,-3.3,33.8,134.2,33.8,-88.3,33.8,49.2,33.8,101.8,33.8,69.3,33.7,-100.7,33.7,36.8,33.7,89.4,33.7,4.4,33.7,-80.6,33.7,56.9,33.7,109.4,33.7,-113.1,33.7,77,33.7,-93,33.7,44.5,33.7,97,33.7,64.6,33.6,117.1,33.6,-105.4,33.6,84.6,33.6,-.4,33.6,-85.3,33.6,52.2,33.6,104.7,33.6,-117.8,33.6,72.2,33.6,-97.7,33.6,39.8,33.6,92.3,33.6,7.3,33.6,59.8,33.5,112.4,33.5,-110.1,33.5,79.9,33.5,-5.1,33.5,132.4,33.5,-90.1,33.5,47.4,33.5,100,33.5,67.5,33.5,120,33.5,-102.5,33.5,87.6,33.5,2.6,33.5,-82.4,33.4,55.1,33.4,107.6,33.4,-114.9,33.4,75.2,33.4,-94.8,33.4,42.7,33.4,95.2,33.4,10.2,33.4,62.8,33.4,115.3,33.4,-107.2,33.4,82.8,33.4,-2.2,33.4,-87.1,33.3,50.4,33.3,102.9,33.3,70.4,33.3,-99.5,33.3,38,33.3,90.5,33.3,5.5,33.3,-79.5,33.3,58,33.3,110.5,33.3,-111.9,33.3,78.1,33.3,-6.9,33.3,130.6,33.2,-91.9,33.2,45.6,33.2,98.1,33.2,65.7,33.2,118.2,33.2,-104.3,33.2,85.8,33.2,.8,33.2,-84.2,33.2,53.3,33.2,105.8,33.2,-116.7,33.2,73.4,33.1,-96.6,33.1,40.9,33.1,93.4,33.1,8.4,33.1,61,33.1,113.5,33.1,-109,33.1,81,33.1,-4,33.1,-89,33.1,48.6,33.1,101.1,33.1,68.6,33,-101.4,33,36.2,33,88.7,33,3.7,33,-81.3,33,56.2,33,108.7,33,-113.8,33,76.3,33,-8.7,33,-93.7,33,43.8,33,96.3,33,11.4,33,63.9,32.9,116.4,32.9,-106.1,32.9,83.9,32.9,-1,32.9,-86,32.9,51.5,32.9,104,32.9,-118.5,32.9,71.5,32.9,-98.4,32.9,39.1,32.9,91.6,32.9,6.6,32.9,59.1,32.8,111.7,32.8,-110.8,32.8,79.2,32.8,-5.8,32.8,131.7,32.8,-90.8,32.8,46.7,32.8,99.3,32.8,66.8,32.8,119.3,32.8,-103.2,32.8,86.9,32.8,1.9,32.8,-83.1,32.8,54.4,32.7,106.9,32.7,-115.6,32.7,21.9,32.7,74.5,32.7,-95.5,32.7,42,32.7,94.5,32.7,9.5,32.7,62.1,32.7,114.6,32.7,-107.9,32.7,82.1,32.7,-2.9,32.7,-87.8,32.7,49.7,32.6,102.2,32.6,69.7,32.6,-100.2,32.6,37.3,32.6,89.8,32.6,4.8,32.6,-80.2,32.6,57.3,32.6,109.9,32.6,-112.6,32.6,77.4,32.6,-7.6,32.6,-92.6,32.6,44.9,32.5,97.5,32.5,12.5,32.5,65,32.5,117.5,32.5,-105,32.5,85.1,32.5,.1,32.5,-84.9,32.5,52.6,32.5,105.1,32.5,72.7,32.5,-97.3,32.5,40.2,32.4,92.7,32.4,7.7,32.4,60.3,32.4,112.8,32.4,-109.7,32.4,80.3,32.4,-4.7,32.4,-89.6,32.4,47.9,32.4,100.4,32.4,67.9,32.4,120.4,32.4,-102,32.4,35.5,32.3,88,32.3,3,32.3,-82,32.3,55.5,32.3,108,32.3,-114.4,32.3,23.1,32.3,75.6,32.3,-94.4,32.3,43.1,32.3,95.6,32.3,10.7,32.3,63.2,32.3,115.7,32.3,-106.8,32.2,83.2,32.2,-1.7,32.2,-86.7,32.2,50.8,32.2,103.3,32.2,70.9,32.2,-99.1,32.2,38.4,32.2,90.9,32.2,5.9,32.2,58.5,32.2,111,32.2,-111.5,32.1,78.5,32.1,-6.5,32.1,131,32.1,-91.5,32.1,46.1,32.1,98.6,32.1,13.6,32.1,66.1,32.1,118.6,32.1,-103.9,32.1,86.2,32.1,1.2,32.1,-83.8,32.1,53.7,32.1,106.2,32.1,-116.3,32.1,21.3,32,73.8,32,-96.2,32,41.3,32,93.8,32,8.9,32,61.4,32,113.9,32,-108.6,32,81.4,32,-3.5,32,-88.5,32,49,32,101.5,31.9,69,31.9,121.6,31.9,-100.9,31.9,36.6,31.9,89.1,31.9,4.1,31.9,56.6,31.9,109.2,31.9,-113.3,31.9,24.2,31.9,76.7,31.9,-8.3,31.9,-93.3,31.9,44.2,31.9,96.8,31.9,11.8,31.8,64.3,31.8,116.8,31.8,-105.7,31.8,84.4,31.8,-.6,31.8,-85.6,31.8,51.9,31.8,104.4,31.8,72,31.8,-98,31.8,39.5,31.8,92,31.8,7,31.7,59.6,31.7,112.1,31.7,-110.4,31.7,79.6,31.7,-5.4,31.7,-90.3,31.7,47.2,31.7,99.7,31.7,14.7,31.7,67.2,31.7,119.8,31.7,-102.7,31.7,34.8,31.7,87.3,31.7,2.3,31.6,-82.7,31.6,54.8,31.6,107.4,31.6,-115.1,31.6,22.4,31.6,74.9,31.6,-95.1,31.6,42.4,31.6,95,31.6,10,31.6,62.5,31.6,115,31.6,-107.5,31.6,82.6,31.6,-2.4,31.5,-87.4,31.5,50.1,31.5,102.6,31.5,70.2,31.5,-99.8,31.5,37.7,31.5,90.2,31.5,5.2,31.5,57.8,31.5,110.3,31.5,-112.2,31.5,25.3,31.5,77.8,31.5,-7.2,31.5,130.3,31.5,-92.1,31.4,45.4,31.4,97.9,31.4,12.9,31.4,65.4,31.4,117.9,31.4,-104.5,31.4,85.5,31.4,.5,31.4,-84.5,31.4,53,31.4,105.5,31.4,20.6,31.4,73.1,31.4,-96.9,31.3,40.6,31.3,93.1,31.3,8.2,31.3,60.7,31.3,113.2,31.3,-109.3,31.3,80.7,31.3,-4.2,31.3,-89.2,31.3,48.3,31.3,100.8,31.3,15.8,31.3,68.3,31.3,120.9,31.3,-101.6,31.2,35.9,31.2,88.4,31.2,3.4,31.2,-81.6,31.2,55.9,31.2,108.5,31.2,23.5,31.2,76,31.2,-9,31.2,-94,31.2,43.6,31.2,96.1,31.2,11.1,31.2,63.6,31.2,116.1,31.2,-106.4,31.2,31.2,31.1,83.7,31.1,-1.3,31.1,-86.3,31.1,51.2,31.1,103.7,31.1,71.3,31.1,-98.7,31.1,38.8,31.1,91.3,31.1,6.4,31.1,58.9,31.1,111.4,31.1,-111.1,31.1,26.4,31,78.9,31,-6,31,-91,31,46.5,31,99,31,14,31,66.5,31,119.1,31,-103.4,31,34.1,31,86.6,31,1.6,31,-83.4,31,54.1,31,106.7,31,-115.8,31,21.7,30.9,74.2,30.9,-95.8,30.9,41.7,30.9,94.3,30.9,9.3,30.9,61.8,30.9,114.3,30.9,-108.2,30.9,29.3,30.9,81.9,30.9,-3.1,30.9,-88.1,30.9,49.4,30.9,101.9,30.9,16.9,30.8,69.5,30.8,-100.5,30.8,37,30.8,89.5,30.8,4.5,30.8,57.1,30.8,109.6,30.8,-112.9,30.8,24.6,30.8,77.1,30.8,-7.9,30.8,-92.8,30.8,44.7,30.8,97.2,30.8,12.2,30.7,64.7,30.7,117.3,30.7,-105.2,30.7,32.3,30.7,84.8,30.7,-.2,30.7,-85.2,30.7,52.3,30.7,104.9,30.7,72.4,30.7,-97.6,30.7,39.9,30.7,92.5,30.7,7.5,30.6,60,30.6,112.5,30.6,-110,30.6,27.5,30.6,80.1,30.6,-4.9,30.6,-89.9,30.6,47.6,30.6,100.1,30.6,15.1,30.6,67.7,30.6,120.2,30.6,-102.3,30.6,35.2,30.6,87.7,30.6,2.7,30.6,-82.2,30.5,55.3,30.5,107.8,30.5,-114.7,30.5,22.8,30.5,75.3,30.5,-9.7,30.5,-94.6,30.5,42.9,30.5,95.4,30.5,10.4,30.5,62.9,30.5,115.4,30.5,-107,30.5,30.5,30.5,83,30.5,-2,30.5,50.5,30.4,103,30.4,18.1,30.4,70.6,30.4,-99.4,30.4,38.1,30.4,90.6,30.4,5.7,30.4,58.2,30.4,110.7,30.4,-111.8,30.4,25.7,30.4,78.2,30.4,-6.7,30.4,-91.7,30.4,45.8,30.3,98.3,30.3,13.3,30.3,65.8,30.3,118.4,30.3,-104.1,30.3,33.4,30.3,85.9,30.3,.9,30.3,-84.1,30.3,53.4,30.3,106,30.3,21,30.3,73.5,30.3,-96.5,30.3,41,30.2,93.6,30.2,8.6,30.2,61.1,30.2,113.6,30.2,-108.9,30.2,28.7,30.2,81.2,30.2,-3.8,30.2,48.7,30.2,101.2,30.2,16.3,30.2,68.8,30.2,121.3,30.2,-101.2,30.2,36.3,30.1,88.8,30.1,3.9,30.1,56.4,30.1,108.9,30.1,23.9,30.1,76.4,30.1,-8.5,30.1,-93.5,30.1,44,30.1,96.5,30.1,11.5,30.1,64,30.1,116.6,30.1,-105.9,30.1,31.6,30.1,84.1,30,-.9,30,51.6,30,104.2,30,19.2,30,71.7,30,-98.3,30,39.2,30,91.8,30,6.8,30,59.3,30,111.8,30,-110.7,30,26.8,30,79.4,29.9,-5.6,29.9,-90.6,29.9,46.9,29.9,99.4,29.9,14.4,29.9,67,29.9,119.5,29.9,-103,29.9,34.5,29.9,87,29.9,2,29.9,-82.9,29.9,54.6,29.9,107.1,29.9,-115.4,29.9,22.1,29.9,74.6,29.8,-95.3,29.8,42.2,29.8,94.7,29.8,9.7,29.8,62.2,29.8,114.8,29.8,-107.7,29.8,29.8,29.8,82.3,29.8,-2.7,29.8,102.4,29.8,17.4,29.8,69.9,29.7,-100.1,29.7,37.4,29.7,90,29.7,5,29.7,57.5,29.7,110,29.7,-112.5,29.7,25,29.7,77.6,29.7,-7.4,29.7,-92.4,29.7,45.1,29.7,97.6,29.7,12.6,29.7,65.2,29.7,117.7,29.6,-104.8,29.6,32.7,29.6,85.2,29.6,.2,29.6,52.8,29.6,105.3,29.6,20.3,29.6,72.8,29.6,-97.2,29.6,40.4,29.6,92.9,29.6,7.9,29.6,60.4,29.6,112.9,29.6,-109.5,29.5,28,29.5,80.5,29.5,-4.5,29.5,100.5,29.5,15.6,29.5,68.1,29.5,120.6,29.5,-101.9,29.5,35.6,29.5,88.1,29.5,3.2,29.5,-81.8,29.5,55.7,29.5,108.2,29.5,-114.3,29.5,23.2,29.4,75.7,29.4,-9.2,29.4,43.3,29.4,95.8,29.4,10.8,29.4,63.3,29.4,115.9,29.4,-106.6,29.4,30.9,29.4,83.4,29.4,-1.6,29.4,50.9,29.4,103.5,29.4,18.5,29.3,71,29.3,-99,29.3,38.5,29.3,91.1,29.3,6.1,29.3,58.6,29.3,111.1,29.3,-111.4,29.3,26.1,29.3,78.7,29.3,-6.3,29.3,46.2,29.3,98.7,29.3,13.7,29.2,66.3,29.2,118.8,29.2,-103.7,29.2,33.8,29.2,86.3,29.2,1.4,29.2,53.9,29.2,106.4,29.2,21.4,29.2,73.9,29.2,-96,29.2,41.5,29.2,94,29.2,9,29.2,61.5,29.1,114.1,29.1,-108.4,29.1,29.1,29.1,81.6,29.1,-3.4,29.1,101.7,29.1,16.7,29.1,69.2,29.1,-100.8,29.1,36.7,29.1,89.3,29.1,4.3,29.1,56.8,29,109.3,29,-113.2,29,24.3,29,76.9,29,-8.1,29,44.4,29,96.9,29,11.9,29,64.5,29,117,29,-105.5,29,32,29,84.5,29,-.5,29,52.1,28.9,104.6,28.9,19.6,28.9,72.1,28.9,-97.8,28.9,39.7,28.9,92.2,28.9,7.2,28.9,59.7,28.9,112.3,28.9,-110.2,28.9,27.3,28.9,79.8,28.9,-5.2,28.9,47.3,28.9,99.9,28.8,14.9,28.8,67.4,28.8,119.9,28.8,-102.6,28.8,34.9,28.8,87.5,28.8,2.5,28.8,-82.5,28.8,55,28.8,107.5,28.8,22.5,28.8,75.1,28.8,-9.9,28.8,42.6,28.8,95.1,28.7,10.1,28.7,62.7,28.7,115.2,28.7,-107.3,28.7,30.2,28.7,82.7,28.7,-2.3,28.7,102.8,28.7,17.8,28.7,70.3,28.7,-99.7,28.7,37.9,28.7,90.4,28.7,5.4,28.6,57.9,28.6,110.4,28.6,25.5,28.6,78,28.6,-7,28.6,45.5,28.6,98,28.6,13.1,28.6,65.6,28.6,118.1,28.6,-104.4,28.6,85.6,28.6,.7,28.5,53.2,28.5,105.7,28.5,20.7,28.5,73.2,28.5,-96.7,28.5,40.8,28.5,93.3,28.5,8.3,28.5,60.8,28.5,113.4,28.5,-109.1,28.5,28.4,28.5,80.9,28.5,-4.1,28.5,48.4,28.4,101,28.4,16,28.4,68.5,28.4,-16.5,28.4,121,28.4,-101.5,28.4,36,28.4,88.6,28.4,3.6,28.4,-81.4,28.4,56.1,28.4,108.6,28.4,-113.9,28.4,23.6,28.4,76.2,28.4,-8.8,28.4,43.7,28.3,96.2,28.3,11.2,28.3,63.8,28.3,116.3,28.3,-106.2,28.3,31.3,28.3,83.8,28.3,-1.2,28.3,51.4,28.3,103.9,28.3,18.9,28.3,71.4,28.3,-98.5,28.3,39,28.3,91.5,28.2,6.5,28.2,59,28.2,111.6,28.2,-110.9,28.2,26.6,28.2,79.1,28.2,-5.9,28.2,46.6,28.2,99.2,28.2,14.2,28.2,66.7,28.2,119.2,28.2,-103.3,28.2,34.2,28.2,86.8,28.1,1.8,28.1,54.3,28.1,106.8,28.1,21.8,28.1,74.4,28.1,-10.6,28.1,41.9,28.1,94.4,28.1,9.4,28.1,62,28.1,114.5,28.1,-108,28.1,29.5,28.1,82,28.1,-3,28,102.1,28,17.1,28,69.6,28,-100.3,28,37.2,28,89.7,28,4.7,28,57.2,28,109.7,28,24.8,28,77.3,28,-7.7,27.9,44.8,27.9,97.4,27.9,12.4,27.9,64.9,27.9,117.4,27.9,-105.1,27.9,32.4,27.9,85,27.9,0,27.9,52.5,27.9,105,27.9,20,27.9,72.6,27.9,-12.4,27.9,-97.4,27.9,40.1,27.8,92.6,27.8,7.6,27.8,60.2,27.8,112.7,27.8,-109.8,27.8,27.7,27.8,80.2,27.8,-4.8,27.8,47.8,27.8,100.3,27.8,15.3,27.8,67.8,27.8,120.3,27.8,-102.2,27.7,87.9,27.7,2.9,27.7,-82.1,27.7,55.4,27.7,107.9,27.7,-114.6,27.7,23,27.7,75.5,27.7,-9.5,27.7,43,27.7,95.5,27.7,10.6,27.7,63.1,27.7,115.6,27.7,-106.9,27.7,30.6,27.7,83.1,27.6,-1.8,27.6,103.2,27.6,18.2,27.6,70.7,27.6,-99.2,27.6,38.3,27.6,90.8,27.6,5.8,27.6,58.3,27.6,110.9,27.6,25.9,27.6,78.4,27.6,-6.6,27.5,45.9,27.5,98.5,27.5,13.5,27.5,66,27.5,118.5,27.5,-104,27.5,33.5,27.5,86.1,27.5,1.1,27.5,53.6,27.5,106.1,27.5,21.1,27.5,73.7,27.5,-11.3,27.4,41.2,27.4,93.7,27.4,8.7,27.4,61.3,27.4,113.8,27.4,-108.7,27.4,28.8,27.4,81.3,27.4,-3.7,27.4,48.9,27.4,101.4,27.4,16.4,27.4,68.9,27.4,-101,27.4,36.5,27.3,89,27.3,4,27.3,-81,27.3,56.5,27.3,109.1,27.3,-113.4,27.3,24.1,27.3,76.6,27.3,-8.4,27.3,44.1,27.3,96.7,27.3,11.7,27.3,64.2,27.3,116.7,27.3,-105.8,27.3,31.7,27.2,84.3,27.2,-.7,27.2,104.3,27.2,19.3,27.2,71.9,27.2,-13.1,27.2,-98.1,27.2,39.4,27.2,91.9,27.2,6.9,27.2,59.5,27.2,112,27.2,27,27.2,79.5,27.1,-5.5,27.1,47.1,27.1,99.6,27.1,14.6,27.1,67.1,27.1,119.6,27.1,-102.8,27.1,87.2,27.1,2.2,27.1,54.7,27.1,107.2,27.1,22.3,27.1,74.8,27.1,-10.2,27,42.3,27,94.8,27,9.9,27,62.4,27,114.9,27,-107.6,27,29.9,27,82.5,27,-2.5,27,102.5,27,17.5,27,70.1,27,-99.9,26.9,37.6,26.9,90.1,26.9,5.1,26.9,57.7,26.9,110.2,26.9,-112.3,26.9,25.2,26.9,77.7,26.9,-7.3,26.9,45.3,26.9,97.8,26.9,12.8,26.9,65.3,26.9,117.8,26.9,-104.7,26.9,32.9,26.8,85.4,26.8,.4,26.8,105.4,26.8,20.5,26.8,73,26.8,-12,26.8,40.5,26.8,93,26.8,8.1,26.8,60.6,26.8,113.1,26.8,-109.4,26.8,28.1,26.8,80.6,26.7,-4.3,26.7,48.2,26.7,100.7,26.7,15.7,26.7,68.2,26.7,-101.7,26.7,88.3,26.7,3.3,26.7,-81.7,26.7,108.4,26.7,23.4,26.7,75.9,26.7,-9.1,26.6,43.4,26.6,96,26.6,11,26.6,63.5,26.6,116,26.6,-106.5,26.6,31,26.6,83.6,26.6,-1.4,26.6,103.6,26.6,18.6,26.6,71.2,26.6,-13.8,26.5,-98.8,26.5,38.7,26.5,91.2,26.5,6.2,26.5,-78.7,26.5,58.8,26.5,111.3,26.5,26.3,26.5,78.8,26.5,-6.2,26.5,46.4,26.5,98.9,26.5,13.9,26.5,66.4,26.5,119,26.5,-103.5,26.5,34,26.4,86.5,26.4,1.5,26.4,106.6,26.4,21.6,26.4,74.1,26.4,-10.9,26.4,41.6,26.4,94.2,26.4,9.2,26.4,61.7,26.4,114.2,26.4,-108.3,26.4,29.2,26.3,81.8,26.3,-3.2,26.3,49.3,26.3,101.8,26.3,16.8,26.3,69.4,26.3,-100.6,26.3,36.9,26.3,89.4,26.3,4.4,26.3,-80.5,26.3,109.5,26.3,24.5,26.3,77,26.2,-8,26.2,44.6,26.2,97.1,26.2,12.1,26.2,64.6,26.2,117.1,26.2,-105.3,26.2,32.2,26.2,84.7,26.2,-.3,26.2,104.7,26.2,19.8,26.2,72.3,26.2,-12.7,26.1,-97.7,26.1,39.8,26.1,92.3,26.1,7.4,26.1,59.9,26.1,112.4,26.1,27.4,26.1,79.9,26.1,-5,26.1,47.5,26.1,100,26.1,15,26.1,67.5,26.1,-102.4,26,87.6,26,2.6,26,107.7,26,22.7,26,75.2,26,-9.8,26,42.8,26,95.3,26,10.3,26,62.8,26,115.3,26,-107.2,26,30.4,26,82.9,25.9,-2.1,25.9,102.9,25.9,18,25.9,70.5,25.9,-14.5,25.9,-99.5,25.9,38,25.9,90.5,25.9,5.6,25.9,58.1,25.9,110.6,25.9,-111.9,25.9,25.6,25.9,78.1,25.9,-6.8,25.8,45.7,25.8,98.2,25.8,13.2,25.8,65.7,25.8,118.3,25.8,-104.2,25.8,33.3,25.8,85.8,25.8,.8,25.8,105.9,25.8,20.9,25.8,73.4,25.8,-11.6,25.7,40.9,25.7,93.5,25.7,8.5,25.7,61,25.7,113.5,25.7,-109,25.7,28.5,25.7,81.1,25.7,-3.9,25.7,48.6,25.7,101.1,25.7,16.1,25.7,68.7,25.7,-101.3,25.6,88.7,25.6,3.7,25.6,-81.2,25.6,56.3,25.6,108.8,25.6,23.8,25.6,76.3,25.6,-8.7,25.6,43.9,25.6,96.4,25.6,11.4,25.6,63.9,25.6,116.5,25.6,-106,25.6,31.5,25.6,84,25.5,-1,25.5,104.1,25.5,19.1,25.5,71.6,25.5,-13.4,25.5,-98.4,25.5,39.1,25.5,91.7,25.5,6.7,25.5,59.2,25.5,111.7,25.5,26.7,25.5,79.3,25.5,-5.7,25.4,46.8,25.4,99.3,25.4,14.3,25.4,66.9,25.4,-103.1,25.4,34.4,25.4,86.9,25.4,1.9,25.4,107,25.4,22,25.4,74.5,25.4,-10.5,25.4,42.1,25.3,94.6,25.3,9.6,25.3,62.1,25.3,114.6,25.3,-107.8,25.3,29.7,25.3,82.2,25.3,-2.8,25.3,49.7,25.3,102.2,25.3,17.3,25.3,69.8,25.3,-100.2,25.3,37.3,25.2,89.8,25.2,4.9,25.2,109.9,25.2,24.9,25.2,77.4,25.2,-7.5,25.2,45,25.2,97.5,25.2,12.5,25.2,117.6,25.2,-104.9,25.2,32.6,25.2,85.1,25.1,.1,25.1,105.2,25.1,20.2,25.1,72.7,25.1,-12.3,25.1,40.3,25.1,92.8,25.1,7.8,25.1,112.8,25.1,27.9,25.1,80.4,25.1,-4.6,25,47.9,25,100.4,25,15.5,25,68,25,-102,25,88,25,3.1,25,55.6,25,108.1,25,23.1,25,75.6,25,-9.3,25,43.2,24.9,95.7,24.9,10.7,24.9,115.8,24.9,-106.7,24.9,30.8,24.9,83.3,24.9,-1.7,24.9,103.4,24.9,18.4,24.9,70.9,24.9,-14.1,24.9,-99.1,24.9,38.4,24.9,91,24.8,6,24.8,111,24.8,-111.5,24.8,26,24.8,78.6,24.8,-6.4,24.8,46.1,24.8,98.6,24.8,13.6,24.8,118.7,24.8,-103.8,24.8,33.7,24.8,86.2,24.8,1.2,24.7,106.3,24.7,21.3,24.7,73.8,24.7,-11.2,24.7,41.4,24.7,93.9,24.7,8.9,24.7,114,24.7,29,24.7,81.5,24.7,-3.5,24.7,49,24.6,101.6,24.6,16.6,24.6,69.1,24.6,121.6,24.6,-100.9,24.6,89.2,24.6,4.2,24.6,109.2,24.6,24.2,24.6,76.8,24.6,-8.2,24.6,44.3,24.6,96.8,24.5,11.8,24.5,116.9,24.5,-105.6,24.5,31.9,24.5,84.4,24.5,-.6,24.5,104.5,24.5,19.5,24.5,72,24.5,-13,24.5,-97.9,24.5,39.6,24.5,92.1,24.5,7.1,24.4,-77.9,24.4,112.1,24.4,27.2,24.4,79.7,24.4,-5.3,24.4,47.2,24.4,99.7,24.4,14.8,24.4,-102.7,24.4,34.8,24.4,87.3,24.4,2.4,24.4,54.9,24.3,107.4,24.3,22.4,24.3,74.9,24.3,-10,24.3,42.5,24.3,95,24.3,10,24.3,115.1,24.3,-107.4,24.3,30.1,24.3,82.6,24.3,-2.4,24.3,50.1,24.2,102.7,24.2,17.7,24.2,70.2,24.2,-14.8,24.2,-99.8,24.2,90.3,24.2,5.3,24.2,110.3,24.2,25.3,24.2,77.9,24.2,-7.1,24.2,45.4,24.2,97.9,24.2,13,24.1,-104.5,24.1,33,24.1,85.5,24.1,.6,24.1,53.1,24.1,105.6,24.1,20.6,24.1,73.1,24.1,-11.8,24.1,40.7,24.1,93.2,24.1,8.2,24,113.3,24,28.3,24,80.8,24,-4.2,24,48.3,24,100.9,24,15.9,24,68.4,24,120.9,24,-101.6,24,88.5,24,3.5,24,56,23.9,108.5,23.9,23.5,23.9,76.1,23.9,-8.9,23.9,43.6,23.9,96.1,23.9,11.1,23.9,116.2,23.9,-106.3,23.9,31.2,23.9,83.7,23.9,-1.3,23.9,51.3,23.9,103.8,23.9,18.8,23.8,71.3,23.8,-13.7,23.8,-98.6,23.8,38.9,23.8,91.4,23.8,6.4,23.8,111.5,23.8,26.5,23.8,79,23.8,-6,23.8,46.5,23.8,99.1,23.8,14.1,23.7,-103.4,23.7,34.1,23.7,86.7,23.7,1.7,23.7,54.2,23.7,106.7,23.7,21.7,23.7,74.3,23.7,-10.7,23.7,41.8,23.7,94.3,23.7,9.3,23.7,114.4,23.6,29.4,23.6,81.9,23.6,-3.1,23.6,49.5,23.6,102,23.6,17,23.6,69.5,23.6,-15.5,23.6,-100.5,23.6,89.6,23.6,4.6,23.6,57.1,23.6,109.6,23.6,24.7,23.5,77.2,23.5,-7.8,23.5,44.7,23.5,97.2,23.5,12.3,23.5,-105.2,23.5,32.3,23.5,84.8,23.5,-.1,23.5,52.4,23.5,104.9,23.5,19.9,23.5,72.4,23.4,-12.5,23.4,40,23.4,92.5,23.4,7.5,23.4,112.6,23.4,-109.9,23.4,27.6,23.4,80.1,23.4,-4.9,23.4,47.6,23.4,100.2,23.4,15.2,23.4,120.2,23.3,-102.3,23.3,35.2,23.3,87.8,23.3,2.8,23.3,55.3,23.3,107.8,23.3,22.8,23.3,75.4,23.3,-9.6,23.3,42.9,23.3,95.4,23.3,10.4,23.3,115.5,23.3,30.5,23.2,83,23.2,-1.9,23.2,50.6,23.2,103.1,23.2,18.1,23.2,70.6,23.2,-14.3,23.2,-99.3,23.2,90.7,23.2,5.7,23.2,58.2,23.2,110.8,23.2,25.8,23.2,78.3,23.1,-6.7,23.1,45.8,23.1,98.4,23.1,13.4,23.1,-104.1,23.1,33.4,23.1,86,23.1,1,23.1,53.5,23.1,106,23.1,21,23.1,73.6,23.1,-11.4,23,41.1,23,93.6,23,8.6,23,113.7,23,28.7,23,81.2,23,-3.8,23,48.8,23,101.3,23,16.3,23,-16.2,23,-101.1,22.9,88.9,22.9,3.9,22.9,-81.1,22.9,56.4,22.9,109,22.9,24,22.9,76.5,22.9,-8.5,22.9,44,22.9,96.6,22.9,11.6,22.9,-105.9,22.9,31.6,22.9,84.2,22.9,-.8,22.8,51.7,22.8,104.2,22.8,19.2,22.8,71.8,22.8,-13.2,22.8,-98.2,22.8,39.3,22.8,91.8,22.8,6.8,22.8,111.9,22.8,26.9,22.8,79.4,22.8,-5.6,22.8,47,22.7,99.5,22.7,14.5,22.7,-103,22.7,34.6,22.7,87.1,22.7,2.1,22.7,-82.9,22.7,54.6,22.7,107.1,22.7,22.2,22.7,74.7,22.7,-10.3,22.7,42.2,22.7,94.7,22.6,9.8,22.6,114.8,22.6,29.8,22.6,82.3,22.6,-2.6,22.6,49.9,22.6,102.4,22.6,17.4,22.6,-15,22.6,-100,22.6,90,22.6,5,22.5,-80,22.5,57.5,22.5,110.1,22.5,25.1,22.5,77.6,22.5,-7.4,22.5,45.1,22.5,97.7,22.5,12.7,22.5,-104.8,22.5,32.7,22.5,85.3,22.5,.3,22.5,52.8,22.4,105.3,22.4,20.3,22.4,72.9,22.4,-12.1,22.4,40.4,22.4,92.9,22.4,7.9,22.4,113,22.4,28,22.4,80.5,22.4,-4.5,22.4,48.1,22.4,100.6,22.3,15.6,22.3,120.7,22.3,-101.8,22.3,35.7,22.3,88.2,22.3,3.2,22.3,-81.8,22.3,55.7,22.3,108.3,22.3,23.3,22.3,75.8,22.3,-9.2,22.3,43.3,22.3,95.9,22.3,10.9,22.2,30.9,22.2,83.5,22.2,-1.5,22.2,51,22.2,103.5,22.2,18.5,22.2,71.1,22.2,-13.9,22.2,-98.9,22.2,91.1,22.2,6.1,22.2,-78.8,22.2,58.7,22.1,111.2,22.1,26.2,22.1,78.7,22.1,-6.3,22.1,46.3,22.1,98.8,22.1,13.8,22.1,-103.6,22.1,33.9,22.1,86.4,22.1,1.4,22.1,53.9,22.1,106.4,22.1,21.5,22,74,22,-11,22,41.5,22,94,22,9.1,22,29.1,22,81.7,22,-3.3,22,49.2,22,101.7,22,16.7,22,69.3,21.9,-15.7,21.9,-100.7,21.9,36.8,21.9,89.3,21.9,4.3,21.9,56.9,21.9,109.4,21.9,24.4,21.9,76.9,21.9,-8.1,21.9,44.5,21.9,97,21.9,12,21.9,-105.5,21.8,32.1,21.8,84.6,21.8,-.4,21.8,52.1,21.8,104.6,21.8,19.7,21.8,-12.8,21.8,-97.8,21.8,39.7,21.8,92.2,21.8,7.3,21.8,-77.7,21.8,112.3,21.8,27.3,21.7,79.8,21.7,-5.1,21.7,47.4,21.7,99.9,21.7,14.9,21.7,-102.5,21.7,35,21.7,87.5,21.7,2.5,21.7,55,21.7,107.6,21.7,22.6,21.7,75.1,21.7,-9.9,21.6,42.6,21.6,95.2,21.6,10.2,21.6,30.2,21.6,82.8,21.6,-2.2,21.6,50.3,21.6,102.8,21.6,17.8,21.6,70.4,21.6,-14.6,21.6,-99.6,21.5,5.4,21.5,58,21.5,110.5,21.5,25.5,21.5,78,21.5,-7,21.5,45.6,21.5,98.1,21.5,13.1,21.5,-104.3,21.5,33.2,21.5,85.7,21.4,.7,21.4,53.2,21.4,105.8,21.4,20.8,21.4,73.3,21.4,-11.7,21.4,40.8,21.4,93.4,21.4,8.4,21.4,28.4,21.4,81,21.4,-4,21.4,-89,21.4,48.5,21.3,101,21.3,16,21.3,-16.4,21.3,-101.4,21.3,36.1,21.3,3.6,21.3,56.2,21.3,23.7,21.3,76.2,21.3,-8.8,21.3,43.8,21.3,96.3,21.2,11.3,21.2,31.4,21.2,83.9,21.2,-1.1,21.2,51.4,21.2,103.9,21.2,19,21.2,71.5,21.2,-13.5,21.2,-98.5,21.2,6.6,21.1,-78.4,21.1,26.6,21.1,79.1,21.1,-5.8,21.1,46.7,21.1,99.2,21.1,14.2,21.1,-103.2,21.1,34.3,21.1,86.8,21.1,1.8,21.1,54.4,21,106.9,21,21.9,21,74.4,21,-10.6,21,42,21,94.5,21,9.5,21,29.6,21,82.1,21,-2.9,21,-87.9,21,49.6,21,102.1,21,17.2,20.9,-15.3,20.9,-100.3,20.9,4.8,20.9,57.3,20.9,109.8,20.9,24.8,20.9,77.3,20.9,-7.6,20.9,44.9,20.9,97.4,20.9,12.4,20.8,-105,20.8,32.5,20.8,85,20.8,0,20.8,52.5,20.8,105.1,20.8,20.1,20.8,-12.4,20.8,-97.4,20.8,40.1,20.8,92.7,20.8,7.7,20.8,-77.3,20.7,27.7,20.7,80.3,20.7,-4.7,20.7,-89.7,20.7,47.8,20.7,100.3,20.7,15.3,20.7,-102.1,20.7,35.4,20.7,2.9,20.7,55.5,20.7,23,20.7,75.5,20.6,-9.5,20.6,43.1,20.6,95.6,20.6,10.6,20.6,30.7,20.6,83.2,20.6,-1.8,20.6,50.7,20.6,103.3,20.6,18.3,20.6,-14.2,20.5,-99.2,20.5,5.9,20.5,58.4,20.5,25.9,20.5,78.5,20.5,-6.5,20.5,46,20.5,98.5,20.5,13.5,20.5,-103.9,20.5,33.6,20.4,86.1,20.4,1.1,20.4,53.7,20.4,106.2,20.4,21.2,20.4,73.7,20.4,-11.3,20.4,41.3,20.4,93.8,20.4,8.8,20.4,-76.2,20.4,28.9,20.4,81.4,20.4,-3.6,20.3,-88.6,20.3,48.9,20.3,101.4,20.3,16.5,20.3,-16,20.3,-101,20.3,36.5,20.3,4.1,20.3,56.6,20.3,24.1,20.3,76.6,20.3,-8.3,20.3,44.2,20.2,96.7,20.2,11.7,20.2,31.8,20.2,84.3,20.2,-.7,20.2,51.9,20.2,104.4,20.2,19.4,20.2,-13.1,20.2,-98.1,20.2,7,20.1,27.1,20.1,79.6,20.1,-5.4,20.1,-90.4,20.1,47.1,20.1,99.6,20.1,14.7,20.1,-102.8,20.1,34.7,20.1,2.3,20.1,54.8,20,22.3,20,74.8,20,-10.1,20,42.4,20,94.9,20,9.9,20,-75.1,20,30,20,82.5,20,-2.5,20,-87.5,20,50,20,102.6,19.9,17.6,19.9,-14.9,19.9,-99.9,19.9,5.2,19.9,57.7,19.9,110.2,19.9,25.2,19.9,77.8,19.9,-7.2,19.9,45.3,19.9,97.8,19.9,12.8,19.8,-104.6,19.8,32.9,19.8,.4,19.8,53,19.8,105.5,19.8,20.5,19.8,73,19.8,-12,19.8,-96.9,19.8,8.1,19.7,28.2,19.7,80.7,19.7,-4.3,19.7,-89.3,19.7,48.2,19.7,100.8,19.7,15.8,19.7,-101.7,19.7,35.8,19.7,3.4,19.7,55.9,19.7,23.4,19.7,76,19.6,-9,19.6,43.5,19.6,96,19.6,11,19.6,31.1,19.6,83.6,19.6,-1.4,19.6,51.2,19.6,103.7,19.6,18.7,19.6,-13.8,19.6,-98.7,19.5,6.3,19.5,26.4,19.5,78.9,19.5,-6.1,19.5,46.4,19.5,98.9,19.5,14,19.5,-71,19.5,-103.5,19.5,34,19.4,1.6,19.4,54.1,19.4,21.6,19.4,74.1,19.4,-10.8,19.4,41.7,19.4,94.2,19.4,9.2,19.4,29.3,19.4,81.8,19.4,-3.2,19.3,-88.2,19.3,49.3,19.3,101.9,19.3,16.9,19.3,-15.6,19.3,-100.6,19.3,36.9,19.3,4.5,19.3,57,19.3,109.5,19.3,24.6,19.3,77.1,19.3,-7.9,19.3,44.6,19.2,97.1,19.2,12.2,19.2,32.2,19.2,84.7,19.2,-.2,19.2,52.3,19.2,104.8,19.2,19.8,19.2,-12.6,19.2,-97.6,19.2,7.4,19.1,27.5,19.1,80,19.1,-5,19.1,-90,19.1,47.5,19.1,100.1,19.1,15.1,19.1,-69.9,19.1,-102.4,19.1,35.1,19.1,2.7,19.1,55.2,19,22.7,19,75.3,19,-9.7,19,42.8,19,95.3,19,10.3,19,30.4,19,82.9,19,-2.1,19,50.5,19,103,19,18,18.9,-14.5,18.9,-99.4,18.9,5.6,18.9,25.7,18.9,78.2,18.9,-6.8,18.9,45.7,18.9,98.3,18.9,13.3,18.9,-71.7,18.8,33.3,18.8,.9,18.8,53.4,18.8,20.9,18.8,73.5,18.8,-11.5,18.8,-96.5,18.8,8.5,18.8,28.6,18.7,81.1,18.7,-3.9,18.7,-88.9,18.7,48.7,18.7,101.2,18.7,16.2,18.7,-68.8,18.7,-101.3,18.7,36.3,18.7,3.8,18.7,56.3,18.7,108.8,18.7,23.9,18.7,76.4,18.7,-8.6,18.6,43.9,18.6,96.4,18.6,11.5,18.6,31.5,18.6,84,18.6,-.9,18.6,51.6,18.6,104.1,18.6,19.1,18.6,-13.3,18.6,-98.3,18.5,6.7,18.5,26.8,18.5,79.3,18.5,-5.7,18.5,-90.7,18.5,46.8,18.5,99.4,18.5,14.4,18.5,-70.6,18.5,-103.1,18.5,34.4,18.5,2,18.4,54.5,18.4,22,18.4,74.6,18.4,-10.4,18.4,-95.4,18.4,42.1,18.4,94.6,18.4,9.7,18.4,29.7,18.4,82.2,18.4,-2.7,18.4,49.8,18.3,102.3,18.3,17.3,18.3,-15.1,18.3,-100.1,18.3,37.4,18.3,4.9,18.3,25,18.3,77.5,18.3,-7.5,18.3,-92.5,18.3,45,18.3,97.6,18.3,12.6,18.2,-72.4,18.2,32.6,18.2,.2,18.2,52.7,18.2,105.2,18.2,20.2,18.2,-12.2,18.2,-97.2,18.2,7.8,18.2,-77.1,18.1,27.9,18.1,80.4,18.1,-4.6,18.1,-89.5,18.1,48,18.1,100.5,18.1,15.5,18.1,120.6,18.1,-101.9,18.1,35.6,18.1,3.1,18.1,55.6,18.1,23.2,18,75.7,18,-9.3,18,-94.3,18,43.2,18,95.8,18,10.8,18,30.8,18,83.4,18,-1.6,18,50.9,18,103.4,18,18.4,18,-14,17.9,-99,17.9,38.5,17.9,6,17.9,26.1,17.9,78.6,17.9,-6.4,17.9,-91.4,17.9,46.2,17.9,98.7,17.9,13.7,17.9,-71.3,17.9,33.8,17.8,1.3,17.8,53.8,17.8,106.3,17.8,21.4,17.8,73.9,17.8,-11.1,17.8,-96.1,17.8,9,17.8,29,17.8,81.5,17.8,-3.4,17.7,-88.4,17.7,49.1,17.7,101.6,17.7,16.6,17.7,-15.8,17.7,121.7,17.7,-100.8,17.7,36.7,17.7,4.2,17.7,24.3,17.7,76.8,17.7,-8.2,17.7,-93.2,17.7,44.3,17.6,96.9,17.6,11.9,17.6,31.9,17.6,-.5,17.6,52,17.6,104.5,17.6,19.5,17.6,-12.9,17.6,-97.9,17.6,7.1,17.5,27.2,17.5,79.7,17.5,-5.3,17.5,-90.2,17.5,47.3,17.5,99.8,17.5,14.8,17.5,34.9,17.5,2.4,17.5,54.9,17.4,22.5,17.4,75,17.4,-10,17.4,-95,17.4,42.5,17.4,95.1,17.4,10.1,17.4,30.1,17.4,82.7,17.4,-2.3,17.4,50.2,17.4,102.7,17.4,17.7,17.3,-14.7,17.3,-99.7,17.3,37.8,17.3,5.3,17.3,25.4,17.3,77.9,17.3,-7.1,17.3,-92,17.3,45.5,17.3,98,17.3,13,17.2,33.1,17.2,.6,17.2,53.1,17.2,105.6,17.2,20.7,17.2,-11.8,17.2,-96.8,17.2,8.3,17.2,28.3,17.1,80.9,17.1,-4.1,17.1,-89.1,17.1,48.4,17.1,100.9,17.1,15.9,17.1,121,17.1,36,17.1,3.5,17.1,23.6,17.1,76.1,17.1,-8.9,17,-93.9,17,43.7,17,96.2,17,11.2,17,31.3,17,-1.2,17,51.3,17,103.8,17,18.9,17,-13.6,17,-98.6,17,38.9,16.9,6.5,16.9,26.5,16.9,79,16.9,-5.9,16.9,-90.9,16.9,46.6,16.9,99.1,16.9,14.1,16.9,34.2,16.9,1.7,16.8,106.8,16.8,21.8,16.8,74.3,16.8,-10.7,16.8,-95.7,16.8,41.8,16.8,9.4,16.8,29.4,16.8,82,16.8,-3,16.8,49.5,16.8,102,16.7,17,16.7,-15.4,16.7,122.1,16.7,37.1,16.7,4.6,16.7,24.7,16.7,77.2,16.7,-7.8,16.7,-92.7,16.7,44.8,16.7,12.3,16.6,32.4,16.6,-.1,16.6,52.4,16.6,105,16.6,20,16.6,-12.5,16.6,-97.5,16.6,7.6,16.5,27.6,16.5,80.2,16.5,-4.8,16.5,-89.8,16.5,47.7,16.5,100.2,16.5,15.2,16.5,35.3,16.5,2.8,16.5,22.9,16.5,75.4,16.4,-9.6,16.4,-94.5,16.4,43,16.4,95.5,16.4,10.5,16.4,30.6,16.4,-1.9,16.4,50.6,16.4,103.1,16.4,18.2,16.4,-14.3,16.4,38.2,16.3,5.8,16.3,25.8,16.3,78.4,16.3,-6.6,16.3,-91.6,16.3,45.9,16.3,98.4,16.3,13.4,16.3,33.5,16.3,1,16.2,106.1,16.2,21.1,16.2,73.6,16.2,-11.4,16.2,-96.4,16.2,8.7,16.2,28.8,16.2,-3.7,16.2,48.8,16.1,101.3,16.1,16.4,16.1,-16.1,16.1,121.4,16.1,36.4,16.1,4,16.1,24,16.1,76.5,16.1,-8.4,16.1,-93.4,16.1,44.1,16.1,11.6,16,31.7,16,-.8,16,51.7,16,104.3,16,19.3,16,-13.2,16,6.9,15.9,26.9,15.9,79.5,15.9,-5.5,15.9,-90.5,15.9,47,15.9,99.5,15.9,14.5,15.9,34.6,15.9,2.1,15.9,107.2,15.9,22.2,15.8,74.7,15.8,-10.3,15.8,94.8,15.8,9.8,15.8,29.9,15.8,-2.6,15.8,-87.6,15.8,49.9,15.8,102.5,15.8,17.5,15.8,-15,15.7,37.5,15.7,5.1,15.7,25.1,15.7,77.7,15.7,-7.3,15.7,-92.3,15.7,45.2,15.7,12.7,15.7,32.8,15.6,.3,15.6,-84.6,15.6,105.4,15.6,20.4,15.6,-12.1,15.6,8,15.6,28.1,15.6,-4.4,15.6,-89.4,15.6,48.1,15.5,100.6,15.5,15.7,15.5,120.7,15.5,35.7,15.5,3.3,15.5,108.3,15.5,23.3,15.5,75.8,15.5,-9.1,15.5,43.4,15.5,10.9,15.4,31,15.4,-1.5,15.4,-86.5,15.4,51.1,15.4,103.6,15.4,18.6,15.4,-13.9,15.4,38.7,15.4,6.2,15.3,26.3,15.3,78.8,15.3,-6.2,15.3,-91.2,15.3,46.3,15.3,98.8,15.3,13.9,15.3,33.9,15.3,1.5,15.3,-83.5,15.3,106.5,15.3,21.5,15.2,74,15.2,-10.9,15.2,9.1,15.2,29.2,15.2,-3.3,15.2,-88.3,15.2,49.2,15.2,101.8,15.2,16.8,15.2,-15.7,15.1,36.8,15.1,4.4,15.1,24.4,15.1,77,15.1,-8,15.1,44.5,15.1,12,15.1,32.1,15,-.4,15,-85.3,15,104.7,15,19.7,15,-12.8,15,39.8,15,7.3,15,27.4,15,79.9,15,-5.1,15,-90.1,15,47.4,14.9,100,14.9,15,14.9,35,14.9,2.6,14.9,107.6,14.9,22.6,14.9,75.2,14.9,-9.8,14.8,10.2,14.8,30.3,14.8,-2.2,14.8,-87.1,14.8,102.9,14.8,17.9,14.8,-14.6,14.8,38,14.8,5.5,14.7,25.6,14.7,78.1,14.7,-6.9,14.7,-91.9,14.7,45.6,14.7,98.1,14.7,13.2,14.7,33.2,14.7,.8,14.7,-84.2,14.7,105.8,14.7,20.8,14.6,-11.6,14.6,40.9,14.6,8.4,14.6,28.5,14.6,-4,14.6,-89,14.6,48.5,14.6,101.1,14.6,16.1,14.6,-16.4,14.6,121.1,14.5,36.2,14.5,3.7,14.5,108.7,14.5,23.8,14.5,76.3,14.5,-8.7,14.5,43.8,14.5,11.4,14.5,31.4,14.4,-1,14.4,-86,14.4,104,14.4,19,14.4,-13.4,14.4,39.1,14.4,6.6,14.4,26.7,14.4,79.2,14.4,-5.8,14.4,-90.8,14.4,46.7,14.3,99.3,14.3,14.3,14.3,34.3,14.3,1.9,14.3,106.9,14.3,21.9,14.3,74.5,14.3,-10.5,14.2,9.5,14.2,29.6,14.2,-2.9,14.2,-87.8,14.2,102.2,14.2,17.2,14.2,-15.3,14.2,37.3,14.2,4.8,14.1,24.9,14.1,77.4,14.1,-7.6,14.1,44.9,14.1,12.5,14.1,32.5,14.1,.1,14.1,-84.9,14.1,105.1,14.1,20.1,14,-12.3,14,40.2,14,7.7,14,27.8,14,-4.7,14,-89.7,14,47.9,14,100.4,14,15.4,13.9,35.5,13.9,3,13.9,108,13.9,23.1,13.9,75.6,13.9,-9.4,13.9,10.7,13.9,30.7,13.8,-1.7,13.8,-86.7,13.8,103.3,13.8,18.3,13.8,-14.1,13.8,123.4,13.8,38.4,13.8,5.9,13.8,26,13.8,78.5,13.8,-6.5,13.8,46,13.7,98.6,13.7,13.6,13.7,33.6,13.7,1.2,13.7,-83.8,13.7,106.2,13.7,21.3,13.7,-11.2,13.7,41.3,13.7,8.9,13.6,28.9,13.6,-3.5,13.6,-88.5,13.6,101.5,13.6,16.5,13.6,-15.9,13.6,36.6,13.6,4.1,13.5,109.2,13.5,24.2,13.5,76.7,13.5,-8.3,13.5,44.2,13.5,11.8,13.5,31.8,13.5,-.6,13.5,-85.6,13.5,104.4,13.5,19.4,13.4,-13,13.4,39.5,13.4,7,13.4,27.1,13.4,79.6,13.4,-5.4,13.4,99.7,13.4,14.7,13.3,34.8,13.3,2.3,13.3,107.4,13.3,22.4,13.3,74.9,13.3,-10.1,13.3,10,13.3,30,13.2,-2.4,13.2,-87.4,13.2,102.6,13.2,17.6,13.2,-14.8,13.2,37.7,13.2,5.2,13.2,25.3,13.2,77.8,13.2,-7.2,13.2,45.4,13.1,12.9,13.1,33,13.1,.5,13.1,-84.5,13.1,105.5,13.1,20.6,13.1,-11.9,13.1,40.6,13.1,8.2,13,28.2,13,-4.2,13,15.8,13,-16.6,13,120.9,13,35.9,13,3.4,13,108.5,12.9,23.5,12.9,76,12.9,-9,12.9,43.5,12.9,11.1,12.9,31.1,12.9,-1.3,12.9,-86.3,12.9,103.7,12.9,18.7,12.8,-13.7,12.8,38.8,12.8,6.3,12.8,26.4,12.8,78.9,12.8,-6,12.8,99,12.8,14,12.8,34.1,12.7,1.6,12.7,106.7,12.7,21.7,12.7,-10.8,12.7,41.7,12.7,9.3,12.7,29.3,12.7,-3.1,12.6,101.9,12.6,16.9,12.6,-15.5,12.6,37,12.6,4.5,12.6,24.6,12.6,77.1,12.6,-7.9,12.5,12.2,12.5,32.3,12.5,-.2,12.5,-85.2,12.5,104.9,12.5,19.9,12.5,-12.6,12.5,124.9,12.5,39.9,12.5,7.5,12.4,27.5,12.4,80.1,12.4,-4.9,12.4,15.1,12.4,35.2,12.4,2.7,12.4,107.8,12.4,22.8,12.3,75.3,12.3,-9.7,12.3,42.9,12.3,10.4,12.3,30.5,12.3,-2,12.3,103,12.3,18.1,12.3,-14.4,12.2,38.1,12.2,5.7,12.2,25.7,12.2,78.2,12.2,-6.7,12.2,13.3,12.2,-71.7,12.2,33.4,12.1,.9,12.1,-84.1,12.1,106,12.1,21,12.1,-11.5,12.1,41,12.1,8.6,12.1,28.6,12.1,-3.8,12,16.2,12,-16.2,12,36.3,12,3.8,12,108.9,12,23.9,12,76.4,12,-8.6,12,11.5,11.9,31.6,11.9,-.9,11.9,-85.9,11.9,104.2,11.9,19.2,11.9,-13.3,11.9,39.2,11.9,6.8,11.8,26.8,11.8,79.4,11.8,-5.6,11.8,99.4,11.8,14.4,11.8,34.5,11.8,2,11.8,107.1,11.8,22.1,11.7,-10.4,11.7,42.2,11.7,9.7,11.7,29.8,11.7,-2.7,11.7,17.4,11.7,-15.1,11.7,122.4,11.7,37.4,11.6,5,11.6,25,11.6,77.6,11.6,-7.4,11.6,12.6,11.6,-72.4,11.6,32.7,11.6,.2,11.5,-84.8,11.5,105.3,11.5,20.3,11.5,-12.2,11.5,125.3,11.5,40.4,11.5,7.9,11.5,28,11.5,-4.5,11.4,15.6,11.4,-69.4,11.4,35.6,11.4,3.2,11.4,108.2,11.4,23.2,11.4,75.7,11.4,-9.2,11.4,43.3,11.4,10.8,11.3,30.9,11.3,-1.6,11.3,50.9,11.3,103.5,11.3,18.5,11.3,-14,11.3,38.5,11.3,6.1,11.3,26.1,11.2,78.7,11.2,-6.3,11.2,13.7,11.2,33.8,11.2,1.3,11.2,106.4,11.2,21.4,11.2,-11.1,11.1,41.5,11.1,9,11.1,29.1,11.1,-3.4,11.1,49.1,11.1,16.7,11.1,36.7,11,4.3,11,24.3,11,76.9,11,-8.1,11,11.9,11,-73,11,32,11,-.5,11,-85.4,10.9,104.6,10.9,19.6,10.9,-65.4,10.9,-12.9,10.9,39.7,10.9,7.2,10.9,27.3,10.9,79.8,10.9,-5.2,10.9,47.3,10.9,14.9,10.9,-70.1,10.8,34.9,10.8,2.5,10.8,107.5,10.8,22.5,10.8,-9.9,10.8,42.6,10.8,10.1,10.8,-74.9,10.7,30.2,10.7,-2.3,10.7,50.3,10.7,17.8,10.7,-14.7,10.7,37.9,10.7,5.4,10.7,25.5,10.7,78,10.6,-7,10.6,45.5,10.6,13.1,10.6,-71.9,10.6,33.1,10.6,.7,10.6,-84.3,10.6,105.7,10.6,20.7,10.6,-11.7,10.6,40.8,10.5,8.3,10.5,28.4,10.5,-4.1,10.5,48.4,10.5,16,10.5,-69,10.5,36,10.5,3.6,10.4,23.6,10.4,-61.3,10.4,76.2,10.4,-8.8,10.4,43.7,10.4,11.2,10.4,-73.7,10.4,31.3,10.4,-1.2,10.4,103.9,10.4,18.9,10.3,-66.1,10.3,-13.6,10.3,124,10.3,39,10.3,6.5,10.3,26.6,10.3,79.1,10.3,-5.9,10.3,46.6,10.3,99.2,10.3,14.2,10.3,-70.8,10.2,119.2,10.2,34.2,10.2,1.8,10.2,21.8,10.2,-63.1,10.2,-10.6,10.2,41.9,10.2,9.4,10.2,-75.5,10.2,29.5,10.1,-3,10.1,49.6,10.1,17.1,10.1,-67.9,10.1,37.2,10.1,4.7,10.1,24.8,10.1,77.3,10.1,-7.7,10.1,44.8,10,12.4,10,-72.6,10,32.4,10,0,10,20,10,-65,10,-12.4,10,40.1,10,7.6,9.9,27.7,9.9,-4.8,9.9,47.8,9.9,15.3,9.9,-69.7,9.9,35.4,9.9,2.9,9.8,23,9.8,-62,9.8,-9.5,9.8,43,9.8,10.6,9.8,-74.4,9.8,30.6,9.8,-1.8,9.8,50.7,9.8,18.2,9.8,-66.8,9.7,38.3,9.7,5.8,9.7,25.9,9.7,78.4,9.7,-6.6,9.7,45.9,9.7,13.5,9.7,118.5,9.7,33.5,9.6,1.1,9.6,-83.9,9.6,106.1,9.6,21.1,9.6,-63.8,9.6,-11.3,9.6,41.2,9.6,8.7,9.6,28.8,9.6,-3.7,9.5,48.9,9.5,16.4,9.5,-68.6,9.5,36.5,9.5,4,9.5,24.1,9.5,-60.9,9.5,76.6,9.5,-8.4,9.5,44.1,9.5,11.7,9.4,-73.3,9.4,31.7,9.4,-.7,9.4,19.3,9.4,-65.7,9.4,-13.1,9.4,39.4,9.4,6.9,9.3,27,9.3,-5.5,9.3,47.1,9.3,14.6,9.3,-70.4,9.3,34.7,9.3,2.2,9.3,-82.8,9.3,22.3,9.3,-62.7,9.2,-10.2,9.2,42.3,9.2,9.9,9.2,-75.1,9.2,29.9,9.2,-2.5,9.2,50,9.2,17.5,9.2,-67.5,9.2,37.6,9.1,5.1,9.1,-79.9,9.1,25.2,9.1,77.7,9.1,-7.3,9.1,45.2,9.1,12.8,9.1,-72.2,9.1,117.8,9.1,32.8,9.1,.4,9,105.4,9,20.5,9,-64.5,9,-12,9,40.5,9,8.1,9,28.1,9,80.6,9,-4.3,9,48.2,8.9,15.7,8.9,-69.3,8.9,35.8,8.9,3.3,8.9,-81.7,8.9,23.4,8.9,-61.6,8.9,-9.1,8.9,43.4,8.9,11,8.9,-74,8.8,31,8.8,-1.4,8.8,18.6,8.8,-66.3,8.8,38.7,8.8,6.2,8.8,26.3,8.7,-6.2,8.7,46.4,8.7,98.9,8.7,13.9,8.7,-71.1,8.7,34,8.7,1.5,8.7,-83.5,8.7,21.6,8.7,-63.4,8.7,-10.9,8.7,41.6,8.6,9.2,8.6,-75.8,8.6,29.2,8.6,-3.2,8.6,49.3,8.6,16.8,8.6,-68.2,8.6,36.9,8.6,4.4,8.5,-80.6,8.5,24.5,8.5,-60.5,8.5,77,8.5,-8,8.5,44.6,8.5,12.1,8.5,-72.9,8.5,32.2,8.5,-.3,8.4,19.8,8.4,-65.2,8.4,-12.7,8.4,124.8,8.4,39.8,8.4,7.4,8.4,-77.6,8.4,27.4,8.4,79.9,8.4,-5,8.4,47.5,8.4,100,8.4,15,8.4,-70,8.3,35.1,8.3,2.6,8.3,-82.4,8.3,22.7,8.3,-62.3,8.3,-9.8,8.3,42.7,8.3,10.3,8.3,-74.7,8.3,30.3,8.2,-2.1,8.2,17.9,8.2,-67,8.2,123,8.2,38,8.2,5.6,8.2,25.6,8.2,-59.4,8.2,-6.8,8.1,45.7,8.1,13.2,8.1,-71.8,8.1,33.3,8.1,.8,8.1,20.9,8.1,-64.1,8.1,-11.6,8.1,125.9,8.1,40.9,8.1,8.5,8,-76.5,8,28.5,8,81.1,8,-3.9,8,48.6,8,16.1,8,-68.8,8,36.2,8,3.7,8,-81.2,7.9,23.8,7.9,-61.2,7.9,-8.7,7.9,43.9,7.9,11.4,7.9,-73.6,7.9,31.5,7.9,-1,7.9,19.1,7.9,-65.9,7.8,124.1,7.8,39.1,7.8,6.7,7.8,-78.3,7.8,26.7,7.8,-5.7,7.8,46.8,7.8,99.3,7.8,14.3,7.8,-70.7,7.8,34.4,7.7,1.9,7.7,22,7.7,-63,7.7,-10.5,7.7,42.1,7.7,9.6,7.7,-75.4,7.7,29.7,7.7,-2.8,7.6,49.7,7.6,17.3,7.6,-67.7,7.6,122.3,7.6,37.3,7.6,4.9,7.6,-80.1,7.6,24.9,7.6,-60.1,7.6,-7.5,7.6,45,7.6,12.5,7.5,-72.5,7.5,32.6,7.5,.1,7.5,20.2,7.5,-64.8,7.5,-12.3,7.5,125.2,7.5,40.2,7.5,7.8,7.5,-77.2,7.4,27.8,7.4,80.4,7.4,-4.6,7.4,47.9,7.4,100.4,7.4,15.4,7.4,-69.5,7.4,35.5,7.4,3,7.4,23.1,7.4,-61.9,7.3,-9.3,7.3,43.2,7.3,10.7,7.3,-74.3,7.3,30.8,7.3,-1.7,7.3,18.4,7.3,-66.6,7.3,38.4,7.2,6,7.2,26,7.2,-58.9,7.2,-6.4,7.2,46.1,7.2,13.6,7.2,-71.3,7.2,33.7,7.2,1.2,7.1,21.3,7.1,-63.7,7.1,-11.2,7.1,126.3,7.1,41.4,7.1,93.9,7.1,8.9,7.1,-76.1,7.1,29,7.1,81.5,7.1,-3.5,7.1,49,7.1,16.6,7,-68.4,7,36.6,7,4.2,7,24.2,7,-60.8,7,-8.2,7,44.3,7,11.8,7,-73.2,6.9,31.9,6.9,-.6,6.9,19.5,6.9,-65.5,6.9,124.5,6.9,39.6,6.9,7.1,6.9,27.2,6.8,-5.3,6.8,47.2,6.8,14.8,6.8,-70.2,6.8,34.8,6.8,2.4,6.8,22.4,6.8,-62.6,6.8,-10,6.8,42.5,6.7,10,6.7,-75,6.7,30.1,6.7,-2.4,6.7,17.7,6.7,-67.3,6.7,37.7,6.7,5.3,6.6,25.3,6.6,-59.6,6.6,-7.1,6.6,45.4,6.6,12.9,6.6,-72,6.6,33,6.6,.5,6.6,20.6,6.5,-64.4,6.5,40.7,6.5,8.2,6.5,-76.8,6.5,28.3,6.5,80.8,6.5,-4.2,6.5,48.3,6.5,100.9,6.5,15.9,6.5,-69.1,6.4,35.9,6.4,3.5,6.4,23.5,6.4,-61.4,6.4,-8.9,6.4,43.6,6.4,11.1,6.4,-73.8,6.4,31.2,6.3,-1.3,6.3,18.8,6.3,-66.2,6.3,38.9,6.3,6.4,6.3,26.5,6.3,-58.5,6.3,-6,6.3,46.5,6.2,14.1,6.2,-70.9,6.2,34.1,6.2,21.7,6.2,-63.3,6.2,41.8,6.2,9.3,6.2,-75.7,6.1,29.4,6.1,-3.1,6.1,102,6.1,17,6.1,-68,6.1,37.1,6.1,24.7,6,-60.3,6,-7.8,6,44.7,6,12.3,6,-72.7,6,117.3,6,32.3,6,-.1,6,19.9,6,-65.1,6,125,5.9,40,5.9,7.5,5.9,27.6,5.9,-57.4,5.9,-4.9,5.9,47.6,5.9,15.2,5.9,-69.8,5.9,35.2,5.8,22.8,5.8,-62.1,5.8,-9.6,5.8,42.9,5.8,10.4,5.8,-74.5,5.8,30.5,5.8,-54.5,5.8,-2,5.7,18.1,5.7,-66.9,5.7,38.2,5.7,5.7,5.7,25.8,5.7,-59.2,5.7,-6.7,5.7,45.8,5.7,13.4,5.7,-71.6,5.6,118.4,5.6,33.4,5.6,21,5.6,-63.9,5.6,41.1,5.6,8.6,5.6,-76.3,5.6,28.7,5.6,-56.3,5.5,-3.8,5.5,101.3,5.5,16.3,5.5,-68.7,5.5,36.4,5.5,24,5.5,-61,5.5,-8.5,5.5,44,5.4,11.6,5.4,-73.4,5.4,116.6,5.4,31.6,5.4,-53.4,5.4,-.8,5.4,19.2,5.4,-65.8,5.4,39.3,5.4,6.8,5.3,26.9,5.3,-58.1,5.3,-5.6,5.3,47,5.3,14.5,5.3,-70.5,5.3,34.6,5.2,22.2,5.2,-62.8,5.2,42.2,5.2,9.8,5.2,-75.2,5.2,29.8,5.2,-55.2,5.2,-2.6,5.2,102.4,5.2,17.4,5.2,-67.6,5.1,37.5,5.1,25.1,5.1,-59.9,5.1,-7.4,5.1,45.1,5.1,97.7,5.1,12.7,5.1,-72.3,5.1,117.7,5.1,32.7,5,20.3,5,-64.6,5,40.4,5,7.9,5,-77,5,28,5,-57,5,48.1,4.9,100.6,4.9,15.6,4.9,-69.4,4.9,35.7,4.9,23.3,4.9,-61.7,4.9,43.3,4.9,95.9,4.9,10.9,4.8,-74.1,4.8,115.9,4.8,30.9,4.8,-54.1,4.8,18.5,4.8,-66.5,4.8,38.6,4.8,6.1,4.7,26.2,4.7,-58.8,4.7,46.3,4.7,13.8,4.7,-71.2,4.7,33.9,4.7,21.5,4.7,-63.5,4.6,41.5,4.6,9.1,4.6,-75.9,4.6,29.1,4.6,-55.9,4.6,101.7,4.6,16.7,4.6,-68.3,4.6,36.8,4.5,24.4,4.5,-60.6,4.5,44.4,4.5,97,4.5,12,4.5,-73,4.5,117,4.5,32.1,4.5,-52.9,4.4,19.7,4.4,-65.3,4.4,39.7,4.4,7.3,4.4,27.3,4.4,-57.7,4.4,47.4,4.4,14.9,4.4,-70.1,4.3,35,4.3,22.6,4.3,-62.4,4.3,42.6,4.3,10.2,4.3,-74.8,4.3,115.2,4.3,30.2,4.2,-54.7,4.2,102.8,4.2,17.8,4.2,-67.1,4.2,37.9,4.2,25.5,4.2,-59.5,4.1,45.6,4.1,98.1,4.1,13.1,4.1,-71.9,4.1,33.2,4.1,-51.8,4.1,20.8,4.1,-64.2,4.1,40.8,4,-76.6,4,28.4,4,-56.6,4,101,4,16,4,-69,4,36.1,3.9,23.7,3.9,-61.3,3.9,43.8,3.9,11.3,3.9,-73.7,3.9,116.3,3.9,31.4,3.9,-53.6,3.9,19,3.9,-66,3.8,39,3.8,26.6,3.8,-58.4,3.8,46.7,3.8,14.2,3.8,-70.8,3.8,34.3,3.7,21.9,3.7,-63.1,3.7,41.9,3.7,-75.5,3.7,114.5,3.7,29.5,3.7,-55.4,3.6,102.1,3.6,17.2,3.6,-67.8,3.6,37.2,3.6,24.8,3.6,-60.2,3.6,44.9,3.6,97.4,3.6,12.4,3.5,-72.6,3.5,32.5,3.5,-52.5,3.5,20.1,3.5,-64.9,3.5,40.1,3.5,-77.3,3.4,27.7,3.4,-57.2,3.4,15.3,3.4,-69.6,3.4,35.4,3.4,23,3.4,-62,3.3,43.1,3.3,10.6,3.3,-74.4,3.3,115.7,3.3,30.7,3.3,-54.3,3.3,103.3,3.3,18.3,3.3,-66.7,3.3,38.3,3.2,25.9,3.2,-59.1,3.2,46,3.2,98.5,3.2,13.5,3.2,-71.5,3.2,33.6,3.2,-51.4,3.1,21.2,3.1,-63.8,3.1,41.3,3.1,-76.2,3.1,113.8,3.1,28.9,3.1,-56.1,3.1,101.4,3.1,16.5,3.1,-68.5,3,36.5,3,24.1,3,-60.9,3,44.2,3,11.7,3,-73.3,3,116.8,3,31.8,2.9,-53.2,2.9,19.4,2.9,-65.6,2.9,39.4,2.9,112,2.9,27,2.9,-57.9,2.8,99.6,2.8,14.6,2.8,-70.3,2.8,34.7,2.8,22.3,2.8,-62.7,2.8,42.4,2.8,9.9,2.7,-75.1,2.7,115,2.7,30,2.7,-55,2.7,102.6,2.7,17.6,2.7,-67.4,2.7,37.6,2.6,25.2,2.6,-59.7,2.6,45.3,2.6,97.8,2.6,12.8,2.6,-72.1,2.6,32.9,2.6,-52.1,2.6,20.5,2.6,-64.5,2.5,40.6,2.5,-76.9,2.5,113.2,2.5,28.2,2.5,-56.8,2.5,15.8,2.5,-69.2,2.5,35.8,2.4,23.4,2.4,-61.6,2.4,128.5,2.4,43.5,2.4,11,2.4,-74,2.4,116.1,2.4,31.1,2.4,-53.9,2.3,103.7,2.3,18.7,2.3,-66.3,2.3,38.8,2.3,111.3,2.3,26.4,2.3,-58.6,2.3,98.9,2.3,14,2.2,-71,2.2,34,2.2,-51,2.2,21.6,2.2,-63.4,2.2,41.7,2.2,-75.8,2.2,114.3,2.1,29.3,2.1,-55.7,2.1,16.9,2.1,-68.1,2.1,36.9,2.1,24.5,2.1,-60.4,2,44.6,2,12.1,2,-72.8,2,117.2,2,32.2,2,-52.8,2,19.8,2,-65.2,2,39.9,1.9,-77.6,1.9,112.5,1.9,27.5,1.9,-57.5,1.9,100.1,1.9,15.1,1.9,-69.9,1.9,35.1,1.8,22.7,1.8,-62.2,1.8,127.8,1.8,42.8,1.8,10.3,1.8,-74.6,1.8,115.4,1.8,30.4,1.8,-54.6,1.8,103,1.8,18,1.8,-67,1.7,38.1,1.7,25.7,1.7,-59.3,1.7,13.3,1.7,-71.7,1.7,33.3,1.6,-51.7,1.6,20.9,1.6,-64.1,1.6,41,1.6,-76.5,1.6,113.6,1.6,28.6,1.6,-56.4,1.5,101.2,1.5,16.2,1.5,-68.8,1.5,36.3,1.5,23.9,1.5,-61.1,1.5,43.9,1.5,11.5,1.4,-73.5,1.4,116.5,1.4,31.5,1.4,-53.5,1.4,19.1,1.4,-65.9,1.4,39.2,1.4,-78.3,1.4,111.8,1.3,26.8,1.3,-58.2,1.3,99.4,1.3,14.4,1.3,-70.6,1.3,34.4,1.3,-50.5,1.3,22,1.3,-62.9,1.2,42.1,1.2,9.6,1.2,-75.3,1.2,114.7,1.2,29.7,1.2,-55.3,1.2,102.3,1.2,17.3,1.2,-67.7,1.2,37.4,1.1,110,1.1,25,1.1,-60,1.1,97.6,1.1,12.6,1.1,-72.4,1.1,117.6,1.1,32.6,1.1,-52.3,1,20.2,1,-64.7,1,40.3,1,-77.1,1,112.9,1,27.9,1,-57.1,1,100.5,1,15.5,1,-69.5,.9,35.6,.9,173.1,.9,23.2,.9,-61.8,.9,128.2,.9,43.2,.9,10.8,.9,-74.2,.9,115.8,.9,30.8,.8,-54.2,.8,103.4,.8,18.4,.8,-66.6,.8,123.5,.8,38.5,.8,-79,.8,111.1,.8,26.1,.8,-58.9,.7,13.7,.7,-71.3,.7,33.8,.7,-51.2,.7,21.4,.7,-63.6,.7,41.4,.6,-76,.6,114,.6,29,.6,-56,.6,101.6,.6,16.6,.6,-68.4,.6,121.7,.6,36.7,.5,109.3,.5,24.3,.5,-60.7,.5,11.9,.5,-73.1,.5,116.9,.5,31.9,.5,-53,.5,19.5,.5,-65.4,.4,39.6,.4,-77.8,.4,112.2,.4,27.2,.4,-57.8,.4,99.8,.4,14.8,.4,-70.2,.4,34.9,.3,22.5,.3,-62.5,.3,42.5,.3,10.1,.3,-74.9,.3,115.1,.3,30.1,.3,-54.9,.2,17.7,.2,-67.2,.2,37.8,.2,-79.6,.2,110.4,.2,25.4,.2,-59.6,.2,13,.1,-72,.1,33.1,.1,-51.9,.1,20.7,.1,-64.3,.1,40.7,.1,-76.7,.1,113.3,0,28.3,0,-56.7,0,100.9,0,15.9,0,-69.1,0,36,0,23.6,0,-61.4,-.1,11.2,-.1,-73.8,-.1,116.2,-.1,31.3,-.1,-53.7,-.1,18.9,-.1,-66.1,-.1,38.9,-.2,-78.5,-.2,111.5,-.2,26.5,-.2,-58.5,-.2,14.1,-.2,-70.9,-.2,34.2,-.2,-50.8,-.3,21.8,-.3,-63.2,-.3,41.8,-.3,9.4,-.3,-75.6,-.3,114.4,-.3,29.4,-.3,-55.5,-.3,102,-.3,17,-.3,-67.9,-.4,37.1,-.4,-80.3,-.4,109.7,-.4,24.7,-.4,-60.3,-.4,12.3,-.4,-72.7,-.4,117.4,-.4,32.4,-.5,-52.6,-.5,20,-.5,-65,-.5,40,-.5,-77.4,-.5,112.6,-.5,27.6,-.5,-57.4,-.5,132.7,-.6,100.2,-.6,15.2,-.6,-69.8,-.6,35.3,-.6,-49.7,-.6,22.9,-.6,-62.1,-.6,10.5,-.7,-74.5,-.7,115.5,-.7,30.6,-.7,-54.4,-.7,103.1,-.7,18.2,-.7,-66.8,-.7,123.2,-.7,38.2,-.7,-79.2,-.7,110.8,-.8,25.8,-.8,-59.2,-.8,13.4,-.8,-71.6,-.8,33.5,-.8,-51.5,-.8,21.1,-.8,-63.9,-.9,41.1,-.9,-76.3,-.9,113.7,-.9,28.8,-.9,-56.2,-.9,133.8,-.9,101.3,-.9,16.4,-.9,-68.6,-.9,36.4,-1,24,-1,-61,-1,11.6,-1,-73.4,-1,116.7,-1,31.7,-1,-53.3,-1.1,104.3,-1.1,19.3,-1.1,-65.7,-1.1,39.3,-1.1,-78.1,-1.1,111.9,-1.1,26.9,-1.1,-58,-1.1,132,-1.1,14.5,-1.1,-70.4,-1.2,119.6,-1.2,34.6,-1.2,-50.4,-1.2,22.2,-1.2,-62.8,-1.2,9.8,-1.2,-75.2,-1.2,114.9,-1.2,29.9,-1.3,-55.1,-1.3,102.5,-1.3,17.5,-1.3,-67.5,-1.3,122.5,-1.3,37.5,-1.3,-47.5,-1.3,-79.9,-1.3,110.1,-1.3,25.1,-1.3,-59.9,-1.4,12.7,-1.4,-72.3,-1.4,32.8,-1.4,20.4,-1.4,-64.6,-1.4,40.5,-1.5,-77,-1.5,113,-1.5,28.1,-1.5,-56.9,-1.5,133.1,-1.5,100.6,-1.5,15.7,-1.5,-69.3,-1.5,120.7,-1.5,35.7,-1.5,-49.3,-1.6,23.3,-1.6,-61.7,-1.6,10.9,-1.6,-74.1,-1.6,116,-1.6,31,-1.6,-54,-1.6,103.6,-1.6,18.6,-1.6,-66.4,-1.7,38.6,-1.7,-46.3,-1.7,-78.8,-1.7,111.2,-1.7,26.2,-1.7,-58.7,-1.7,13.8,-1.7,-71.1,-1.7,33.9,-1.8,-51.1,-1.8,21.5,-1.8,-63.5,-1.8,-75.9,-1.8,114.2,-1.8,29.2,-1.8,-55.8,-1.9,101.8,-1.9,16.8,-1.9,-68.2,-1.9,36.8,-1.9,-48.1,-1.9,-80.6,-1.9,24.4,-1.9,-60.5,-1.9,12,-2,-72.9,-2,32.1,-2,-52.9,-2,104.7,-2,19.7,-2,-65.3,-2,39.8,-2,-45.2,-2,-77.7,-2,112.4,-2.1,27.4,-2.1,-57.6,-2.1,132.4,-2.1,15,-2.1,-70,-2.1,120,-2.1,35,-2.1,-50,-2.1,22.6,-2.1,-62.4,-2.2,10.2,-2.2,-74.8,-2.2,115.3,-2.2,30.3,-2.2,-54.7,-2.2,102.9,-2.2,17.9,-2.2,-67.1,-2.2,38,-2.2,-47,-2.3,-79.5,-2.3,110.5,-2.3,25.6,-2.3,-59.4,-2.3,13.2,-2.3,-71.8,-2.3,33.2,-2.3,-51.8,-2.3,138.3,-2.4,20.8,-2.4,-64.2,-2.4,-76.6,-2.4,113.5,-2.4,28.5,-2.4,-56.5,-2.4,101.1,-2.4,16.1,-2.4,-68.9,-2.5,121.1,-2.5,36.1,-2.5,-48.8,-2.5,23.7,-2.5,-61.2,-2.5,11.3,-2.5,-73.6,-2.5,31.4,-2.6,-53.6,-2.6,136.5,-2.6,104,-2.6,19,-2.6,-66,-2.6,39.1,-2.6,-45.9,-2.6,-78.4,-2.6,111.7,-2.6,26.7,-2.6,-58.3,-2.7,14.3,-2.7,-70.7,-2.7,119.3,-2.7,34.3,-2.7,-50.6,-2.7,139.4,-2.7,21.9,-2.7,-63,-2.7,-43,-2.8,-75.4,-2.8,114.6,-2.8,29.6,-2.8,-55.4,-2.8,134.6,-2.8,102.2,-2.8,17.2,-2.8,-67.8,-2.8,37.3,-2.8,-47.7,-2.8,-80.2,-2.9,24.9,-2.9,-60.1,-2.9,-40.1,-2.9,12.5,-2.9,-72.5,-2.9,32.5,-2.9,-52.5,-2.9,137.6,-2.9,105.1,-2.9,20.1,-2.9,-64.9,-3,-44.8,-3,-77.3,-3,112.8,-3,27.8,-3,-57.2,-3,132.8,-3,100.4,-3,15.4,-3,-69.6,-3,35.5,-3,-49.5,-3.1,140.5,-3.1,108,-3.1,23.1,-3.1,-61.9,-3.1,128.1,-3.1,-41.9,-3.1,10.7,-3.1,-74.3,-3.1,115.7,-3.1,30.7,-3.1,-54.3,-3.1,135.8,-3.2,103.3,-3.2,18.3,-3.2,-66.7,-3.2,38.4,-3.2,-46.6,-3.2,-79.1,-3.2,26,-3.2,-59,-3.2,13.6,-3.3,-71.4,-3.3,33.6,-3.3,-51.3,-3.3,138.7,-3.3,21.2,-3.3,-63.7,-3.3,126.3,-3.3,-43.7,-3.3,-76.1,-3.3,113.9,-3.4,28.9,-3.4,-56.1,-3.4,134,-3.4,16.5,-3.4,-68.5,-3.4,121.6,-3.4,36.6,-3.4,-48.4,-3.4,141.6,-3.4,24.2,-3.4,-60.8,-3.5,-40.7,-3.5,11.8,-3.5,-73.2,-3.5,31.8,-3.5,-53.1,-3.5,136.9,-3.5,104.4,-3.5,19.4,-3.5,-65.5,-3.5,39.5,-3.5,-45.5,-3.6,-77.9,-3.6,27.1,-3.6,-57.9,-3.6,14.7,-3.6,-70.3,-3.6,119.7,-3.6,34.8,-3.6,-50.2,-3.6,139.8,-3.7,22.4,-3.7,-62.6,-3.7,-42.6,-3.7,-75,-3.7,115,-3.7,30,-3.7,-55,-3.7,135.1,-3.7,102.6,-3.7,17.6,-3.7,-67.4,-3.8,37.7,-3.8,-47.3,-3.8,142.7,-3.8,-79.8,-3.8,25.3,-3.8,-59.7,-3.8,-39.6,-3.8,12.9,-3.8,-72.1,-3.8,33,-3.9,-52,-3.9,138,-3.9,105.5,-3.9,20.6,-3.9,-64.4,-3.9,-44.4,-3.9,-76.8,-3.9,28.2,-3.9,-56.8,-3.9,133.3,-4,15.8,-4,-69.2,-4,35.9,-4,-49.1,-4,140.9,-4,23.5,-4,-61.5,-4,-41.4,-4.1,-73.9,-4.1,31.1,-4.1,-53.8,-4.1,136.2,-4.1,103.7,-4.1,18.7,-4.1,-66.2,-4.1,38.8,-4.1,-46.2,-4.1,143.9,-4.1,-78.6,-4.2,26.4,-4.2,-58.6,-4.2,-38.5,-4.2,14,-4.2,-71,-4.2,34.1,-4.2,-50.9,-4.2,139.1,-4.2,21.7,-4.2,-63.3,-4.3,-43.3,-4.3,-75.7,-4.3,29.3,-4.3,-55.6,-4.3,16.9,-4.3,-68,-4.3,122,-4.3,37,-4.3,-48,-4.4,142,-4.4,-80.4,-4.4,24.6,-4.4,-60.4,-4.4,-40.3,-4.4,12.2,-4.4,-72.8,-4.4,32.3,-4.4,-52.7,-4.4,137.3,-4.5,104.8,-4.5,19.9,-4.5,-65.1,-4.5,-45.1,-4.5,145,-4.5,-77.5,-4.5,27.5,-4.5,-57.5,-4.5,15.1,-4.6,-69.9,-4.6,120.2,-4.6,35.2,-4.6,-49.8,-4.6,140.2,-4.6,22.8,-4.6,-62.2,-4.6,-42.1,-4.6,-74.6,-4.7,30.5,-4.7,-54.5,-4.7,18.1,-4.7,-66.9,-4.7,123.1,-4.7,38.1,-4.7,-46.9,-4.7,143.2,-4.7,-79.3,-4.7,25.7,-4.7,-59.3,-4.8,-39.2,-4.8,13.3,-4.8,-71.7,-4.8,33.4,-4.8,-51.6,-4.8,138.4,-4.8,21,-4.8,-64,-4.8,-43.9,-4.9,-76.4,-4.9,28.6,-4.9,-56.3,-4.9,16.2,-4.9,-68.7,-4.9,36.3,-4.9,-48.7,-4.9,141.4,-4.9,-81.1,-5,23.9,-5,-61.1,-5,-41,-5,-73.5,-5,31.6,-5,-53.4,-5,104.2,-5,19.2,-5,-65.8,-5.1,-45.8,-5.1,144.3,-5.1,-78.2,-5.1,26.8,-5.1,-58.2,-5.1,-38.1,-5.1,14.4,-5.1,151.9,-5.1,-70.5,-5.1,119.5,-5.1,34.5,-5.2,-50.5,-5.2,139.5,-5.2,22.1,-5.2,-62.9,-5.2,-42.8,-5.2,-75.3,-5.2,29.8,-5.2,-55.2,-5.3,17.4,-5.3,-67.6,-5.3,122.4,-5.3,37.4,-5.3,-47.6,-5.3,142.5,-5.3,-80,-5.3,25,-5.3,-60,-5.3,-39.9,-5.4,12.6,-5.4,-72.4,-5.4,32.7,-5.4,-52.3,-5.4,105.3,-5.4,20.3,-5.4,-64.7,-5.4,-44.6,-5.4,145.4,-5.4,-77.1,-5.5,28,-5.5,-57,-5.5,-37,-5.5,15.6,-5.5,-69.4,-5.5,35.6,-5.5,-49.4,-5.5,140.7,-5.5,23.2,-5.5,-61.8,-5.6,-41.7,-5.6,-74.2,-5.6,30.9,-5.6,-54.1,-5.6,18.5,-5.6,-66.5,-5.6,38.5,-5.7,-46.4,-5.7,143.6,-5.7,-78.9,-5.7,26.1,-5.7,-58.8,-5.7,-38.8,-5.7,13.7,-5.7,151.3,-5.7,-71.2,-5.7,33.8,-5.7,-51.2,-5.7,138.9,-5.8,21.4,-5.8,-63.6,-5.8,-43.5,-5.8,146.5,-5.8,-76,-5.8,29.1,-5.8,-55.9,-5.8,-35.9,-5.9,16.7,-5.9,-68.3,-5.9,36.7,-5.9,-48.3,-5.9,141.8,-5.9,-80.7,-5.9,24.3,-5.9,-60.7,-5.9,-40.6,-5.9,149.4,-5.9,-73.1,-6,32,-6,-53,-6,19.6,-6,-65.4,-6,-45.3,-6,144.7,-6,-77.8,-6,27.3,-6,-57.7,-6.1,-37.7,-6.1,14.9,-6.1,-70.1,-6.1,34.9,-6.1,-50.1,-6.1,140,-6.1,22.5,-6.1,-62.5,-6.2,-42.4,-6.2,147.6,-6.2,-74.9,-6.2,30.2,-6.2,-54.8,-6.2,17.8,-6.2,155.3,-6.2,-67.2,-6.2,37.8,-6.2,-47.1,-6.2,142.9,-6.2,-79.6,-6.3,25.4,-6.3,-59.5,-6.3,-39.5,-6.3,13.1,-6.3,-71.9,-6.3,33.1,-6.3,-51.9,-6.3,20.7,-6.4,-64.3,-6.4,-44.2,-6.4,145.8,-6.4,-76.7,-6.4,28.4,-6.4,-56.6,-6.4,-36.5,-6.4,16,-6.4,-69,-6.5,36,-6.5,-48.9,-6.5,141.1,-6.5,23.6,-6.5,-61.3,-6.5,-41.3,-6.5,-73.7,-6.5,31.3,-6.5,-53.7,-6.6,18.9,-6.6,-66.1,-6.6,39,-6.6,-46,-6.6,144,-6.6,-78.5,-6.6,26.6,-6.6,-58.4,-6.7,-38.4,-6.7,14.2,-6.7,-70.8,-6.7,34.2,-6.7,-50.8,-6.7,139.3,-6.7,106.8,-6.7,21.8,-6.7,-63.2,-6.7,-43.1,-6.7,146.9,-6.7,-75.6,-6.8,29.5,-6.8,-55.5,-6.8,-35.4,-6.8,17.1,-6.8,-67.9,-6.8,37.2,-6.8,-47.8,-6.8,142.2,-6.8,24.8,-6.9,-60.2,-6.9,-40.2,-6.9,-72.6,-6.9,32.4,-6.9,-52.6,-6.9,20,-6.9,-65,-7,-44.9,-7,145.1,-7,-77.4,-7,27.7,-7,-57.3,-7,-37.2,-7,15.3,-7,-69.7,-7,35.3,-7,-49.6,-7.1,140.4,-7.1,107.9,-7.1,22.9,-7.1,-62,-7.1,-42,-7.1,-74.4,-7.1,30.6,-7.1,-54.4,-7.2,18.2,-7.2,-66.8,-7.2,38.3,-7.2,-46.7,-7.2,143.3,-7.2,-79.2,-7.2,110.9,-7.2,25.9,-7.2,-59.1,-7.2,-39,-7.2,13.5,-7.2,-71.5,-7.3,33.5,-7.3,-51.4,-7.3,21.1,-7.3,-63.8,-7.3,-43.8,-7.3,146.2,-7.3,-76.2,-7.3,28.8,-7.4,-56.2,-7.4,-36.1,-7.4,16.4,-7.4,-68.6,-7.4,36.5,-7.4,-48.5,-7.4,141.5,-7.4,109.1,-7.4,24.1,-7.4,-60.9,-7.5,-40.9,-7.5,-73.3,-7.5,31.7,-7.5,-53.3,-7.5,19.3,-7.5,-65.7,-7.5,-45.6,-7.6,144.4,-7.6,-78.1,-7.6,112,-7.6,27,-7.6,-58,-7.6,-37.9,-7.6,14.6,-7.6,-70.4,-7.6,34.7,-7.6,-50.3,-7.6,139.7,-7.7,22.3,-7.7,-62.7,-7.7,-42.7,-7.7,147.4,-7.7,-75.1,-7.7,29.9,-7.7,-55.1,-7.7,-35,-7.7,17.5,-7.7,-67.5,-7.8,37.6,-7.8,-47.4,-7.8,142.6,-7.8,110.2,-7.8,25.2,-7.8,-59.8,-7.8,-39.7,-7.8,-72.2,-7.8,32.8,-7.9,-52.1,-7.9,137.9,-7.9,20.4,-7.9,-64.5,-7.9,-44.5,-7.9,145.6,-7.9,-76.9,-7.9,113.1,-7.9,28.1,-7.9,-56.9,-8,-36.8,-8,15.7,-8,-69.3,-8,35.8,-8,-49.2,-8,140.8,-8,23.4,-8,-61.6,-8,-41.5,-8.1,-74,-8.1,31,-8.1,-53.9,-8.1,18.6,-8.1,-66.3,-8.1,38.7,-8.1,-46.3,-8.1,-78.7,-8.2,111.3,-8.2,26.3,-8.2,-58.7,-8.2,-38.6,-8.2,13.9,-8.2,-71.1,-8.2,34,-8.2,-51,-8.2,21.6,-8.2,-63.4,-8.3,-43.4,-8.3,146.7,-8.3,-75.8,-8.3,114.2,-8.3,29.2,-8.3,-55.8,-8.3,-35.7,-8.3,16.8,-8.3,-68.2,-8.3,36.9,-8.4,-48.1,-8.4,141.9,-8.4,24.5,-8.4,-60.5,-8.4,-40.4,-8.4,-72.9,-8.4,117.1,-8.4,32.2,-8.4,-52.8,-8.5,19.8,-8.5,-65.2,-8.5,-45.2,-8.5,-77.6,-8.5,27.4,-8.5,-57.6,-8.5,-37.5,-8.6,15,-8.6,-70,-8.6,120.1,-8.6,35.1,-8.6,-49.9,-8.6,22.7,-8.6,-62.3,-8.6,-42.2,-8.6,147.8,-8.6,-74.7,-8.7,30.3,-8.7,-54.6,-8.7,17.9,-8.7,-67,-8.7,38,-8.7,-47,-8.7,143.1,-8.7,25.6,-8.7,-59.4,-8.8,-39.3,-8.8,-71.8,-8.8,33.3,-8.8,-51.7,-8.8,20.9,-8.8,-64.1,-8.8,125.9,-8.9,-44,-8.9,-76.5,-8.9,28.5,-8.9,-56.4,-8.9,-36.4,-8.9,16.1,-8.9,-68.8,-8.9,36.2,-8.9,-48.8,-9,141.2,-9,23.8,-9,-61.2,-9,-41.1,-9,-73.6,-9,31.5,-9,-53.5,-9.1,19.1,-9.1,-65.9,-9.1,39.1,-9.1,-45.9,-9.1,-78.3,-9.1,26.7,-9.1,-58.3,-9.1,-38.2,-9.1,14.3,-9.1,-70.7,-9.2,34.4,-9.2,-50.6,-9.2,22,-9.2,-63,-9.2,-42.9,-9.2,147.1,-9.2,-75.4,-9.2,29.7,-9.3,-55.3,-9.3,17.3,-9.3,-67.7,-9.3,37.3,-9.3,-47.7,-9.3,24.9,-9.3,-60.1,-9.4,-40,-9.4,-72.5,-9.4,32.6,-9.4,-52.4,-9.4,20.2,-9.4,-64.8,-9.4,-44.7,-9.5,-77.2,-9.5,27.8,-9.5,-57.1,-9.5,-37.1,-9.5,15.4,-9.5,-69.5,-9.5,35.5,-9.5,-49.5,-9.6,23.1,-9.6,-61.9,-9.6,-41.8,-9.6,148.2,-9.6,-74.3,-9.6,30.8,-9.6,-54.2,-9.6,18.4,-9.6,-66.6,-9.7,38.4,-9.7,-46.6,-9.7,26,-9.7,-59,-9.7,-38.9,-9.7,13.6,-9.7,-71.3,-9.7,33.7,-9.8,-51.3,-9.8,21.3,-9.8,-63.7,-9.8,-43.6,-9.8,-76.1,-9.8,29,-9.8,-56,-9.9,-36,-9.9,16.6,-9.9,-68.4,-9.9,36.6,-9.9,-48.4,-9.9,24.2,-9.9,-60.8,-9.9,-40.7,-10,149.3,-10,-73.2,-10,31.9,-10,-53.1,-10,19.5,-10,-65.5,-10,124.5,-10,39.6,-10,-45.4,-10,-77.9,-10.1,27.2,-10.1,-57.8,-10.1,-37.8,-10.1,14.8,-10.1,-70.2,-10.1,34.8,-10.1,-50.2,-10.1,22.4,-10.2,-62.6,-10.2,-42.5,-10.2,-75,-10.2,30.1,-10.2,-54.9,-10.2,17.7,-10.2,-67.3,-10.3,37.7,-10.3,-47.2,-10.3,25.3,-10.3,-59.6,-10.3,-39.6,-10.3,-72,-10.3,33,-10.3,-52,-10.4,20.6,-10.4,-64.4,-10.4,-44.3,-10.4,-76.8,-10.4,28.3,-10.4,-56.7,-10.4,-36.7,-10.5,15.9,-10.5,-69.1,-10.5,35.9,-10.5,-49.1,-10.5,23.5,-10.5,-61.5,-10.5,-41.4,-10.5,-73.9,-10.6,31.2,-10.6,-53.8,-10.6,18.8,-10.6,-66.2,-10.6,38.9,-10.6,-46.1,-10.6,26.5,-10.7,-58.5,-10.7,-38.5,-10.7,14.1,-10.7,-70.9,-10.7,34.1,-10.7,-50.9,-10.7,21.7,-10.7,-63.3,-10.8,-43.2,-10.8,-75.7,-10.8,29.4,-10.8,-55.6,-10.8,17,-10.8,-68,-10.8,37,-10.8,-47.9,-10.9,24.7,-10.9,-60.3,-10.9,-40.3,-10.9,-72.7,-10.9,32.3,-10.9,-52.7,-11,19.9,-11,-65.1,-11,40,-11,-45,-11,-77.5,-11,27.6,-11,-57.4,-11,-37.3,-11,15.2,-11.1,-69.8,-11.1,35.2,-11.1,-49.7,-11.1,22.8,-11.1,-62.1,-11.1,-42.1,-11.1,-74.5,-11.2,30.5,-11.2,-54.5,-11.2,18.1,-11.2,-66.9,-11.2,38.2,-11.2,-46.8,-11.2,25.8,-11.2,-59.2,-11.3,-39.2,-11.3,-71.6,-11.3,33.4,-11.3,-51.6,-11.3,21,-11.3,-64,-11.4,-43.9,-11.4,-76.4,-11.4,28.7,-11.4,-56.3,-11.4,16.3,-11.4,-68.7,-11.4,36.4,-11.4,-48.6,-11.5,24,-11.5,-61,-11.5,-41,-11.5,-73.4,-11.5,31.6,-11.5,-53.4,-11.6,19.2,-11.6,-65.8,-11.6,39.3,-11.6,-45.7,-11.6,26.9,-11.6,-58.1,-11.6,-38,-11.6,14.5,-11.6,-70.5,-11.7,34.5,-11.7,-50.4,-11.7,22.1,-11.7,-62.8,-11.7,-42.8,-11.7,-75.2,-11.7,29.8,-11.8,-55.2,-11.8,17.4,-11.8,-67.6,-11.8,37.5,-11.8,-47.5,-11.8,142.5,-11.8,25.1,-11.8,-59.9,-11.9,-39.8,-11.9,-72.3,-11.9,32.7,-11.9,-52.2,-11.9,20.3,-11.9,-64.6,-11.9,40.4,-11.9,-44.6,-12,-77,-12,28,-12,-57,-12,133,-12,15.6,-12,-69.4,-12,35.7,-12,-49.3,-12.1,23.3,-12.1,-61.7,-12.1,-41.7,-12.1,-74.1,-12.1,30.9,-12.1,-54.1,-12.1,18.5,-12.2,-66.5,-12.2,38.6,-12.2,-46.4,-12.2,26.2,-12.2,-58.8,-12.2,131.2,-12.2,-38.7,-12.2,13.8,-12.2,-71.2,-12.3,33.9,-12.3,-51.1,-12.3,21.5,-12.3,-63.5,-12.3,-43.5,-12.3,-75.9,-12.3,29.1,-12.3,-55.9,-12.4,134.2,-12.4,49.2,-12.4,16.7,-12.4,-68.3,-12.4,36.8,-12.4,-48.2,-12.4,141.8,-12.4,24.4,-12.4,-60.6,-12.5,-40.5,-12.5,-73,-12.5,32,-12.5,-52.9,-12.5,19.6,-12.5,-65.3,-12.5,39.7,-12.5,-45.3,-12.6,27.3,-12.6,-57.7,-12.6,132.4,-12.6,14.9,-12.6,-70.1,-12.6,35,-12.6,-50,-12.7,22.6,-12.7,-62.4,-12.7,-42.3,-12.7,-74.8,-12.7,30.2,-12.7,-54.7,-12.7,135.3,-12.7,17.8,-12.7,-67.1,-12.8,37.9,-12.8,-47.1,-12.8,142.9,-12.8,25.5,-12.8,-59.5,-12.8,130.5,-12.8,-39.4,-12.8,13.1,-12.8,-71.9,-12.8,33.2,-12.9,-51.8,-12.9,20.8,-12.9,-64.2,-12.9,-44.2,-12.9,28.4,-12.9,-56.6,-13,133.5,-13,16,-13,-69,-13,36.1,-13,-48.9,-13,23.7,-13,-61.3,-13,-41.2,-13.1,-73.7,-13.1,31.4,-13.1,-53.6,-13.1,136.4,-13.1,19,-13.1,-66,-13.1,39,-13.1,-46,-13.2,26.6,-13.2,-58.4,-13.2,131.7,-13.2,14.2,-13.2,-70.8,-13.2,34.3,-13.2,-50.7,-13.2,21.9,-13.3,-63.1,-13.3,-43,-13.3,-75.5,-13.3,29.5,-13.3,-55.4,-13.3,134.6,-13.3,49.6,-13.3,17.1,-13.3,-67.8,-13.4,37.2,-13.4,-47.8,-13.4,142.3,-13.4,24.8,-13.4,-60.2,-13.4,-40.1,-13.4,-72.6,-13.4,32.5,-13.4,-52.5,-13.5,20.1,-13.5,-64.9,-13.5,40.1,-13.5,-44.8,-13.5,27.7,-13.5,-57.2,-13.5,132.8,-13.6,15.3,-13.6,-69.6,-13.6,35.4,-13.6,-49.6,-13.6,23,-13.6,-62,-13.6,-41.9,-13.7,-74.4,-13.7,30.7,-13.7,-54.3,-13.7,135.7,-13.7,18.3,-13.7,-66.7,-13.7,38.3,-13.7,-46.7,-13.7,143.4,-13.8,25.9,-13.8,-59.1,-13.8,131,-13.8,13.5,-13.8,-71.5,-13.8,33.6,-13.8,-51.4,-13.8,21.2,-13.9,-63.8,-13.9,-43.7,-13.9,-76.2,-13.9,28.9,-13.9,-56.1,-13.9,133.9,-13.9,48.9,-13.9,16.5,-13.9,-68.5,-14,36.5,-14,-48.5,-14,141.6,-14,24.1,-14,-60.9,-14,-40.8,-14,-73.3,-14,31.8,-14,-53.2,-14.1,19.4,-14.1,-65.6,-14.1,39.4,-14.1,-45.5,-14.1,27,-14.1,-57.9,-14.1,132.1,-14.2,14.6,-14.2,-70.3,-14.2,34.7,-14.2,-50.3,-14.2,22.3,-14.2,-62.7,-14.2,127.4,-14.2,-42.6,-14.3,-75.1,-14.3,30,-14.3,167.5,-14.3,-55,-14.3,135,-14.3,50,-14.3,17.6,-14.3,-67.4,-14.3,37.6,-14.3,-47.4,-14.3,142.7,-14.4,25.2,-14.4,-59.7,-14.4,130.3,-14.4,-39.7,-14.4,12.8,-14.4,-72.1,-14.4,32.9,-14.4,-52.1,-14.4,20.5,-14.5,-64.5,-14.5,40.6,-14.5,-44.4,-14.5,28.2,-14.5,-56.8,-14.5,133.2,-14.5,48.2,-14.5,15.8,-14.5,-69.2,-14.6,35.8,-14.6,-49.2,-14.6,23.4,-14.6,-61.6,-14.6,-41.5,-14.6,-74,-14.6,31.1,-14.6,-53.9,-14.7,18.7,-14.7,-66.3,-14.7,38.8,-14.7,-46.2,-14.7,143.8,-14.7,26.4,-14.7,-58.6,-14.7,131.4,-14.8,14,-14.8,-71,-14.8,34,-14.8,-51,-14.8,21.6,-14.8,-63.4,-14.8,126.7,-14.8,-43.3,-14.9,29.3,-14.9,-55.7,-14.9,134.3,-14.9,49.3,-14.9,16.9,-14.9,-68.1,-14.9,36.9,-14.9,-48,-14.9,142,-15,24.5,-15,-60.4,-15,-40.4,-15,-72.8,-15,32.2,-15,-52.8,-15,19.8,-15.1,-65.2,-15.1,39.9,-15.1,-45.1,-15.1,144.9,-15.1,27.5,-15.1,-57.5,-15.1,132.5,-15.1,47.5,-15.1,15.1,-15.1,-69.9,-15.2,35.1,-15.2,-49.9,-15.2,22.7,-15.2,-62.3,-15.2,127.8,-15.2,-42.2,-15.2,-74.6,-15.2,30.4,-15.2,-54.6,-15.3,135.4,-15.3,50.5,-15.3,18,-15.3,-67,-15.3,38.1,-15.3,-46.9,-15.3,143.1,-15.3,25.7,-15.3,-59.3,-15.3,130.7,-15.4,-39.3,-15.4,13.3,-15.4,-71.7,-15.4,33.3,-15.4,-51.7,-15.4,20.9,-15.4,-64.1,-15.4,126,-15.4,-44,-15.5,28.6,-15.5,-56.4,-15.5,133.6,-15.5,48.6,-15.5,16.2,-15.5,-68.8,-15.5,36.3,-15.5,-48.7,-15.6,23.9,-15.6,-61.1,-15.6,128.9,-15.6,-41.1,-15.6,-73.5,-15.6,31.5,-15.6,-53.5,-15.6,136.6,-15.6,19.1,-15.7,-65.9,-15.7,39.2,-15.7,-45.8,-15.7,144.2,-15.7,26.8,-15.7,-58.2,-15.7,131.8,-15.7,46.8,-15.7,14.4,-15.7,-70.6,-15.8,34.4,-15.8,-50.5,-15.8,22,-15.8,-62.9,-15.8,127.1,-15.8,-42.9,-15.8,29.7,-15.8,-55.3,-15.9,134.8,-15.9,17.3,-15.9,-67.7,-15.9,37.4,-15.9,-47.6,-15.9,142.4,-15.9,25,-15.9,-60,-15.9,130,-16,-40,-16,12.6,-16,-72.4,-16,32.6,-16,-52.4,-16,20.2,-16,-64.8,-16,125.3,-16,-44.7,-16.1,145.3,-16.1,27.9,-16.1,-57.1,-16.1,132.9,-16.1,48,-16.1,15.5,-16.1,-69.5,-16.1,35.6,-16.1,-49.4,-16.2,23.2,-16.2,-61.8,-16.2,128.2,-16.2,-41.8,-16.2,30.8,-16.2,-54.2,-16.2,135.9,-16.3,18.4,-16.3,-66.6,-16.3,38.5,-16.3,-46.5,-16.3,143.5,-16.3,26.1,-16.3,-58.9,-16.3,131.1,-16.3,46.1,-16.3,13.7,-16.3,-71.3,-16.4,33.7,-16.4,-51.2,-16.4,21.4,-16.4,-63.6,-16.4,126.4,-16.4,-43.6,-16.4,29,-16.5,-56,-16.5,134.1,-16.5,49.1,-16.5,16.6,-16.5,-68.4,-16.5,-153.4,-16.5,-100.8,-16.5,36.7,-16.5,-48.3,-16.5,141.7,-16.5,24.3,-16.5,-60.7,-16.6,129.3,-16.6,-40.6,-16.6,11.9,-16.6,31.9,-16.6,-53,-16.6,137,-16.6,19.5,-16.6,-65.4,-16.6,124.6,-16.7,-45.4,-16.7,144.6,-16.7,27.2,-16.7,-57.8,-16.7,132.3,-16.7,47.3,-16.7,14.8,-16.7,-70.2,-16.7,34.9,-16.7,-50.1,-16.8,22.5,-16.8,-62.5,-16.8,127.5,-16.8,-180,-16.8,-42.5,-16.8,30.1,-16.8,-54.9,-16.8,135.2,-16.9,17.7,-16.9,-67.3,-16.9,122.8,-16.9,37.8,-16.9,-47.2,-16.9,142.8,-16.9,25.4,-16.9,-59.6,-16.9,130.4,-16.9,45.5,-16.9,-39.5,-16.9,13,-17,-72,-17,33.1,-17,-51.9,-17,138.1,-17,20.7,-17,-64.3,-17,125.7,-17,-44.3,-17,145.8,-17.1,28.3,-17.1,-56.7,-17.1,133.4,-17.1,48.4,-17.1,15.9,-17.1,-69.1,-17.1,36,-17.1,-49,-17.1,141,-17.1,23.6,-17.1,-61.4,-17.2,128.6,-17.2,-41.3,-17.2,31.2,-17.2,-53.7,-17.2,136.3,-17.2,18.8,-17.2,-66.1,-17.2,123.9,-17.3,-46.1,-17.3,144,-17.3,26.5,-17.3,-58.5,-17.3,131.6,-17.3,46.6,-17.3,14.1,-17.3,-70.9,-17.3,34.2,-17.3,-50.8,-17.4,139.2,-17.4,21.8,-17.4,-63.2,-17.4,126.8,-17.4,-43.1,-17.4,29.4,-17.4,-55.5,-17.4,134.5,-17.5,17,-17.5,-67.9,-17.5,37.1,-17.5,-47.9,-17.5,142.1,-17.5,24.7,-17.5,-60.3,-17.5,129.7,-17.5,44.8,-17.5,-40.2,-17.6,12.3,-17.6,32.4,-17.6,-52.6,-17.6,137.4,-17.6,20,-17.6,-65,-17.6,125,-17.6,177.5,-17.6,-45,-17.6,145.1,-17.7,27.6,-17.7,-57.4,-17.7,132.7,-17.7,47.7,-17.7,15.2,-17.7,-69.8,-17.7,35.3,-17.7,-49.7,-17.7,140.3,-17.8,22.9,-17.8,-62.1,-17.8,127.9,-17.8,-42,-17.8,30.6,-17.8,-54.4,-17.8,135.6,-17.8,18.2,-17.8,-66.8,-17.9,123.2,-17.9,-46.8,-17.9,143.3,-17.9,25.8,-17.9,-59.2,-17.9,130.9,-17.9,45.9,-17.9,13.4,-18,33.5,-18,-51.5,-18,138.5,-18,21.1,-18,-63.9,-18,126.1,-18,-43.8,-18,28.7,-18,-56.2,-18.1,133.8,-18.1,48.8,-18.1,16.3,-18.1,-68.6,-18.1,36.4,-18.1,-48.6,-18.1,141.5,-18.1,24,-18.1,-61,-18.1,129.1,-18.1,44.1,-18.2,-40.9,-18.2,31.7,-18.2,-53.3,-18.2,136.7,-18.2,19.3,-18.2,-65.7,-18.2,124.3,-18.2,-45.6,-18.3,144.4,-18.3,26.9,-18.3,-58,-18.3,132,-18.3,47,-18.3,14.5,-18.3,-70.4,-18.3,34.6,-18.3,-50.4,-18.3,139.6,-18.4,22.2,-18.4,-62.8,-18.4,127.2,-18.4,-42.7,-18.4,29.9,-18.4,-55.1,-18.4,134.9,-18.5,17.5,-18.5,-67.5,-18.5,122.5,-18.5,-47.5,-18.5,142.6,-18.5,25.1,-18.5,-59.9,-18.5,130.2,-18.5,45.2,-18.5,-39.8,-18.5,12.7,-18.6,32.8,-18.6,-52.2,-18.6,137.8,-18.6,20.4,-18.6,-64.6,-18.6,125.4,-18.6,-44.5,-18.6,145.5,-18.7,28.1,-18.7,-56.9,-18.7,133.1,-18.7,48.1,-18.7,15.7,-18.7,-69.3,-18.7,35.7,-18.7,-49.3,-18.7,140.8,-18.7,23.3,-18.7,-61.7,-18.8,128.4,-18.8,-41.6,-18.8,31,-18.8,-54,-18.8,136,-18.8,18.6,-18.8,-66.4,-18.8,123.6,-18.9,-46.3,-18.9,143.7,-18.9,26.2,-18.9,-58.7,-18.9,131.3,-18.9,46.3,-18.9,13.8,-18.9,33.9,-18.9,-51.1,-19,139,-19,21.5,-19,-63.5,-19,126.6,-19,-43.4,-19,29.2,-19,-55.8,-19,134.2,-19.1,16.8,-19.1,-68.2,-19.1,121.8,-19.1,-48.1,-19.1,141.9,-19.1,24.4,-19.1,-60.5,-19.1,129.5,-19.1,44.5,-19.1,-40.5,-19.2,32.1,-19.2,-52.9,-19.2,137.1,-19.2,19.7,-19.2,-65.3,-19.2,124.7,-19.2,-45.2,-19.2,144.8,-19.3,27.4,-19.3,-57.6,-19.3,132.4,-19.3,47.4,-19.3,15,-19.3,-70,-19.3,35,-19.3,-50,-19.3,140.1,-19.4,22.6,-19.4,-62.4,-19.4,127.7,-19.4,-42.3,-19.4,30.3,-19.4,-54.7,-19.4,135.3,-19.4,17.9,-19.4,-67.1,-19.5,122.9,-19.5,-47,-19.5,143,-19.5,25.6,-19.5,-59.4,-19.5,130.6,-19.5,45.6,-19.5,13.2,-19.6,33.2,-19.6,-51.8,-19.6,138.3,-19.6,20.8,-19.6,-64.2,-19.6,125.9,-19.6,-44.1,-19.6,145.9,-19.6,28.5,-19.7,-56.5,-19.7,133.5,-19.7,48.5,-19.7,16.1,-19.7,-68.9,-19.7,121.1,-19.7,-48.8,-19.7,141.2,-19.7,23.7,-19.7,-61.2,-19.8,128.8,-19.8,-41.2,-19.8,31.4,-19.8,-53.6,-19.8,136.5,-19.8,19,-19.8,-66,-19.8,124.1,-19.9,-45.9,-19.9,144.1,-19.9,26.7,-19.9,-58.3,-19.9,131.7,-19.9,46.7,-19.9,14.3,-19.9,34.3,-19.9,-50.7,-20,139.4,-20,21.9,-20,-63,-20,127,-20,-43,-20,147,-20,29.6,-20,-55.4,-20,134.6,-20.1,17.2,-20.1,-67.8,-20.1,122.2,-20.1,-47.7,-20.1,142.3,-20.1,24.9,-20.1,-60.1,-20.1,129.9,-20.1,44.9,-20.2,32.5,-20.2,-52.5,-20.2,137.6,-20.2,20.1,-20.2,-64.9,-20.2,125.2,-20.2,-44.8,-20.2,145.2,-20.3,27.8,-20.3,-57.2,-20.3,132.8,-20.3,47.9,-20.3,15.4,-20.3,-69.6,-20.3,120.4,-20.3,-49.5,-20.3,140.5,-20.4,23.1,-20.4,-61.9,-20.4,128.1,-20.4,-41.9,-20.4,148.2,-20.4,30.7,-20.4,-54.3,-20.4,135.8,-20.4,18.3,-20.4,-66.7,-20.5,123.4,-20.5,-46.6,-20.5,143.4,-20.5,26,-20.5,-59,-20.5,131,-20.5,46,-20.5,13.6,-20.5,118.6,-20.6,33.6,-20.6,-51.3,-20.6,138.7,-20.6,21.2,-20.6,-63.7,-20.6,126.3,-20.6,-43.7,-20.6,146.4,-20.6,28.9,-20.7,-56.1,-20.7,134,-20.7,16.5,-20.7,-68.5,-20.7,121.6,-20.7,-48.4,-20.7,141.6,-20.7,24.2,-20.7,-60.8,-20.8,129.2,-20.8,44.2,-20.8,-40.8,-20.8,116.8,-20.8,31.8,-20.8,-53.2,-20.8,136.9,-20.8,19.4,-20.8,-65.6,-20.8,124.5,-20.9,-45.5,-20.9,144.5,-20.9,27.1,-20.9,164.6,-20.9,-57.9,-20.9,132.1,-20.9,47.2,-20.9,14.7,-20.9,119.7,-20.9,34.8,-20.9,-50.2,-21,139.8,-21,22.4,-21,-62.6,-21,127.4,-21,-42.6,-21,147.5,-21,30,-21,-55,-21,135.1,-21.1,17.6,-21.1,-67.4,-21.1,122.7,-21.1,-47.3,-21.1,142.7,-21.1,25.3,-21.1,-59.7,-21.1,130.3,-21.1,45.3,-21.2,117.9,-21.2,33,-21.2,-52,-21.2,138,-21.2,20.6,-21.2,-64.4,-21.2,125.6,-21.2,-44.4,-21.2,145.7,-21.3,28.2,-21.3,-56.8,-21.3,133.3,-21.3,48.3,-21.3,15.8,-21.3,-69.2,-21.3,120.9,-21.3,-49.1,-21.3,140.9,-21.4,23.5,-21.4,-61.5,-21.4,128.5,-21.4,43.5,-21.4,-41.4,-21.4,148.6,-21.4,116.1,-21.4,31.1,-21.4,-53.8,-21.4,136.2,-21.4,18.7,-21.5,-66.2,-21.5,123.8,-21.5,-46.2,-21.5,143.9,-21.5,26.4,-21.5,-58.6,-21.5,131.5,-21.5,46.5,-21.5,14,-21.6,119.1,-21.6,34.1,-21.6,-50.9,-21.6,139.1,-21.6,21.7,-21.6,-63.3,-21.6,126.7,-21.6,-43.3,-21.6,146.8,-21.7,29.3,-21.7,-55.7,-21.7,134.4,-21.7,16.9,-21.7,-68.1,-21.7,122,-21.7,-48,-21.7,142,-21.7,24.6,-21.7,-60.4,-21.8,129.6,-21.8,44.7,-21.8,117.2,-21.8,32.3,-21.8,-52.7,-21.8,137.3,-21.8,19.9,-21.8,-65.1,-21.9,124.9,-21.9,-45.1,-21.9,145,-21.9,27.5,-21.9,-57.5,-21.9,132.6,-21.9,47.6,-21.9,15.1,-21.9,-69.9,-21.9,120.2,-21.9,35.2,-22,-49.8,-22,140.2,-22,22.8,-22,-62.2,-22,127.8,-22,-42.1,-22,147.9,-22,115.4,-22,30.4,-22,-54.5,-22.1,135.5,-22.1,18,-22.1,-66.9,-22.1,123.1,-22.1,-46.9,-22.1,143.2,-22.1,25.7,-22.1,-59.3,-22.1,130.8,-22.2,45.8,-22.2,118.4,-22.2,33.4,-22.2,-51.6,-22.2,138.4,-22.2,21,-22.2,-64,-22.2,126,-22.2,-43.9,-22.3,146.1,-22.3,28.6,-22.3,-56.3,-22.3,133.7,-22.3,16.2,-22.3,-68.7,-22.3,121.3,-22.3,-48.7,-22.4,141.3,-22.4,23.9,-22.4,-61.1,-22.4,128.9,-22.4,44,-22.4,149,-22.4,116.6,-22.4,31.6,-22.4,-53.4,-22.4,136.6,-22.5,19.2,-22.5,-65.8,-22.5,124.2,-22.5,-45.8,-22.5,144.3,-22.5,26.8,-22.5,-58.2,-22.5,131.9,-22.5,46.9,-22.6,119.5,-22.6,34.5,-22.6,-50.5,-22.6,139.5,-22.6,22.1,-22.6,-62.9,-22.6,127.1,-22.6,-42.8,-22.6,147.2,-22.7,114.7,-22.7,29.8,-22.7,-55.2,-22.7,134.8,-22.7,17.4,-22.7,-67.6,-22.7,122.4,-22.7,-47.6,-22.7,142.5,-22.8,25,-22.8,-60,-22.8,130.1,-22.8,45.1,-22.8,150.1,-22.8,117.7,-22.8,32.7,-22.8,-52.3,-22.8,137.7,-22.9,20.3,-22.9,-64.7,-22.9,125.3,-22.9,-44.6,-22.9,145.4,-22.9,27.9,-22.9,-57,-22.9,133,-22.9,15.5,-22.9,-69.4,-23,120.6,-23,-49.4,-23,140.7,-23,23.2,-23,-61.8,-23,128.3,-23,148.3,-23.1,115.9,-23.1,30.9,-23.1,-54.1,-23.1,135.9,-23.1,18.5,-23.1,-66.5,-23.1,123.5,-23.1,-46.4,-23.1,143.6,-23.1,26.1,-23.2,-58.8,-23.2,131.2,-23.2,46.2,-23.2,118.8,-23.2,33.8,-23.2,-51.2,-23.2,138.8,-23.2,21.4,-23.2,-63.6,-23.3,126.4,-23.3,146.5,-23.3,114,-23.3,29.1,-23.3,-55.9,-23.3,134.1,-23.3,16.7,-23.3,-68.3,-23.3,121.7,-23.4,-48.3,-23.4,141.8,-23.4,24.3,-23.4,-60.7,-23.4,129.4,-23.4,44.4,-23.4,149.4,-23.4,117,-23.4,32,-23.5,-53,-23.5,137,-23.5,19.6,-23.5,-65.4,-23.5,124.6,-23.5,-45.3,-23.5,144.7,-23.5,27.3,-23.5,-57.7,-23.6,132.3,-23.6,47.3,-23.6,14.9,-23.6,-70.1,-23.6,119.9,-23.6,34.9,-23.6,-50.1,-23.6,140,-23.6,22.5,-23.6,-62.5,-23.6,127.6,-23.7,147.6,-23.7,115.2,-23.7,30.2,-23.7,-54.8,-23.7,135.2,-23.7,17.8,-23.7,-67.2,-23.7,122.8,-23.8,-47.1,-23.8,142.9,-23.8,25.4,-23.8,-59.5,-23.8,130.5,-23.8,45.5,-23.8,150.6,-23.8,118.1,-23.8,33.1,-23.8,-51.9,-23.9,138.2,-23.9,20.7,-23.9,-64.3,-23.9,125.8,-23.9,145.8,-23.9,28.4,-23.9,-56.6,-23.9,133.4,-24,16,-24,-69,-24,121,-24,-48.9,-24,141.1,-24,23.6,-24,-61.3,-24,128.7,-24,43.7,-24.1,148.7,-24.1,116.3,-24.1,31.3,-24.1,-53.7,-24.1,136.3,-24.1,18.9,-24.1,-66.1,-24.1,123.9,-24.2,144,-24.2,26.6,-24.2,-58.4,-24.2,131.6,-24.2,46.6,-24.2,151.7,-24.2,119.2,-24.2,34.2,-24.2,-50.8,-24.2,139.3,-24.3,21.8,-24.3,-63.2,-24.3,126.9,-24.3,146.9,-24.3,114.5,-24.3,29.5,-24.3,-55.5,-24.3,134.5,-24.4,17.1,-24.4,-67.9,-24.4,122.1,-24.4,-47.8,-24.4,142.2,-24.4,24.8,-24.4,-60.2,-24.4,129.8,-24.4,44.8,-24.5,149.9,-24.5,117.4,-24.5,32.4,-24.5,-52.6,-24.5,137.5,-24.5,20,-24.5,-65,-24.5,125.1,-24.5,145.1,-24.6,27.7,-24.6,-57.3,-24.6,132.7,-24.6,15.3,-24.6,-69.7,-24.6,120.3,-24.6,-49.6,-24.6,140.4,-24.7,22.9,-24.7,-62,-24.7,128,-24.7,148.1,-24.7,115.6,-24.7,30.6,-24.7,-54.4,-24.7,135.7,-24.8,18.2,-24.8,-66.8,-24.8,123.3,-24.8,143.3,-24.8,25.9,-24.8,-59.1,-24.8,130.9,-24.8,45.9,-24.8,151,-24.9,118.5,-24.9,33.5,-24.9,-51.4,-24.9,138.6,-24.9,21.1,-24.9,-63.8,-24.9,126.2,-24.9,146.2,-25,113.8,-25,28.8,-25,-56.2,-25,133.8,-25,16.4,-25,-68.6,-25,121.4,-25,-48.5,-25,141.5,-25.1,24.1,-25.1,-60.9,-25.1,129.1,-25.1,149.2,-25.1,116.7,-25.1,31.7,-25.1,-53.3,-25.1,136.8,-25.1,19.3,-25.2,-65.7,-25.2,124.4,-25.2,144.4,-25.2,27,-25.2,-58,-25.2,132,-25.2,152.1,-25.2,-70.4,-25.3,119.6,-25.3,-50.3,-25.3,139.7,-25.3,22.3,-25.3,-62.7,-25.3,127.3,-25.3,147.4,-25.4,114.9,-25.4,29.9,-25.4,-55.1,-25.4,135,-25.4,17.5,-25.4,-67.5,-25.4,122.6,-25.4,142.6,-25.5,25.2,-25.5,-59.8,-25.5,130.2,-25.5,45.2,-25.5,150.3,-25.5,117.8,-25.5,32.8,-25.5,-52.1,-25.5,137.9,-25.5,20.4,-25.6,-64.5,-25.6,125.5,-25.6,145.6,-25.6,28.1,-25.6,-56.9,-25.6,133.2,-25.6,15.7,-25.6,-69.3,-25.7,120.8,-25.7,-49.2,-25.7,140.8,-25.7,23.4,-25.7,-61.6,-25.7,128.4,-25.7,148.5,-25.8,116,-25.8,31,-25.8,-54,-25.8,136.1,-25.8,18.6,-25.8,-66.4,-25.8,123.7,-25.8,143.7,-25.9,26.3,-25.9,-58.7,-25.9,131.3,-25.9,151.4,-25.9,118.9,-25.9,-51,-25.9,139,-25.9,21.6,-26,-63.4,-26,126.6,-26,146.7,-26,29.2,-26,-55.8,-26,134.3,-26,16.8,-26,-68.2,-26.1,121.9,-26.1,141.9,-26.1,24.5,-26.1,-60.5,-26.1,129.5,-26.1,149.6,-26.1,117.1,-26.2,32.2,-26.2,-52.8,-26.2,137.2,-26.2,19.8,-26.2,-65.2,-26.2,124.8,-26.2,144.9,-26.2,27.4,-26.3,-57.6,-26.3,132.5,-26.3,15,-26.3,152.5,-26.3,-70,-26.3,120.1,-26.3,-49.9,-26.3,140.1,-26.3,22.7,-26.3,-62.3,-26.4,127.7,-26.4,147.8,-26.4,115.3,-26.4,30.3,-26.4,-54.6,-26.4,135.4,-26.4,17.9,-26.4,-67,-26.5,123,-26.5,143.1,-26.5,25.6,-26.5,-59.4,-26.5,130.7,-26.5,150.7,-26.5,118.3,-26.6,-51.7,-26.6,138.3,-26.6,20.9,-26.6,-64.1,-26.6,125.9,-26.6,146,-26.7,28.5,-26.7,-56.5,-26.7,133.6,-26.7,16.1,-26.7,-68.9,-26.7,121.2,-26.7,-48.8,-26.7,141.2,-26.7,23.8,-26.8,-61.2,-26.8,128.8,-26.8,148.9,-26.8,116.4,-26.8,31.5,-26.8,-53.5,-26.8,136.5,-26.8,19.1,-26.8,-65.9,-26.9,124.1,-26.9,144.2,-26.9,26.7,-26.9,-58.3,-26.9,131.8,-26.9,151.8,-26.9,-70.7,-27,119.4,-27,-50.6,-27,139.4,-27,22,-27,-63,-27,127,-27,147.1,-27,114.6,-27.1,29.6,-27.1,-55.3,-27.1,134.7,-27.1,17.3,-27.1,-67.7,-27.1,122.3,-27.1,142.4,-27.1,24.9,-27.2,-60.1,-27.2,130,-27.2,150,-27.2,117.6,-27.2,32.6,-27.2,-52.4,-27.2,137.6,-27.2,20.2,-27.2,-64.8,-27.3,125.2,-27.3,145.3,-27.3,27.8,-27.3,-57.1,-27.3,132.9,-27.3,15.4,-27.3,152.9,-27.3,-69.5,-27.4,120.5,-27.4,-49.5,-27.4,140.5,-27.4,23.1,-27.4,-61.9,-27.4,128.2,-27.4,148.2,-27.5,115.8,-27.5,30.8,-27.5,-54.2,-27.5,135.8,-27.5,18.4,-27.5,-66.6,-27.5,123.4,-27.5,143.5,-27.6,26,-27.6,-59,-27.6,131.1,-27.6,151.1,-27.6,118.7,-27.6,-51.3,-27.6,138.7,-27.6,21.3,-27.7,-63.7,-27.7,126.3,-27.7,146.4,-27.7,29,-27.7,-56,-27.7,134,-27.7,16.6,-27.7,-68.4,-27.8,121.6,-27.8,141.7,-27.8,24.2,-27.8,-60.8,-27.8,129.3,-27.8,149.3,-27.9,116.9,-27.9,31.9,-27.9,-53.1,-27.9,136.9,-27.9,19.5,-27.9,-65.5,-27.9,124.5,-27.9,144.6,-28,27.1,-28,-57.8,-28,132.2,-28,152.3,-28,-70.2,-28,119.8,-28,-50.2,-28,139.9,-28.1,22.4,-28.1,-62.6,-28.1,127.5,-28.1,147.5,-28.1,115.1,-28.1,30.1,-28.1,-54.9,-28.1,135.1,-28.1,17.7,-28.2,-67.3,-28.2,122.7,-28.2,142.8,-28.2,25.3,-28.2,-59.6,-28.2,130.4,-28.2,150.4,-28.3,118,-28.3,-52,-28.3,138,-28.3,20.6,-28.3,-64.4,-28.3,125.6,-28.3,145.7,-28.4,28.3,-28.4,-56.7,-28.4,133.3,-28.4,153.4,-28.4,-69.1,-28.4,120.9,-28.4,-49.1,-28.4,141,-28.5,23.5,-28.5,-61.5,-28.5,128.6,-28.5,148.6,-28.5,116.2,-28.5,31.2,-28.5,-53.8,-28.5,136.2,-28.6,18.8,-28.6,-66.2,-28.6,123.8,-28.6,143.9,-28.6,26.5,-28.6,-58.5,-28.6,131.5,-28.7,151.6,-28.7,-70.9,-28.7,119.1,-28.7,-50.9,-28.7,139.2,-28.7,21.7,-28.7,-63.3,-28.7,126.8,-28.8,146.8,-28.8,29.4,-28.8,-55.6,-28.8,134.4,-28.8,17,-28.8,-68,-28.8,122,-28.8,142.1,-28.9,24.6,-28.9,-60.3,-28.9,129.7,-28.9,149.8,-28.9,117.3,-28.9,-52.7,-28.9,137.4,-29,19.9,-29,-65.1,-29,125,-29,145,-29,27.6,-29,-57.4,-29,132.6,-29.1,152.7,-29.1,-69.8,-29.1,120.2,-29.1,-49.7,-29.1,140.3,-29.1,22.8,-29.1,-62.1,-29.1,127.9,-29.2,147.9,-29.2,115.5,-29.2,30.5,-29.2,-54.5,-29.2,135.5,-29.2,18.1,-29.2,-66.9,-29.2,123.1,-29.3,143.2,-29.3,25.8,-29.3,-59.2,-29.3,130.8,-29.3,150.9,-29.3,118.4,-29.3,-51.6,-29.4,138.5,-29.4,21,-29.4,-64,-29.4,126.1,-29.4,146.1,-29.4,28.7,-29.4,-56.3,-29.5,133.7,-29.5,-68.7,-29.5,121.3,-29.5,141.4,-29.5,24,-29.5,-61,-29.6,129,-29.6,149.1,-29.6,116.6,-29.6,-53.4,-29.6,136.7,-29.6,19.2,-29.6,-65.8,-29.6,124.3,-29.7,144.3,-29.7,26.9,-29.7,-58.1,-29.7,131.9,-29.7,152,-29.7,-70.5,-29.7,119.5,-29.8,-50.4,-29.8,139.6,-29.8,22.1,-29.8,-62.8,-29.8,127.2,-29.8,147.3,-29.8,29.8,-29.9,-55.2,-29.9,134.9,-29.9,17.4,-29.9,-67.6,-29.9,122.5,-29.9,142.5,-29.9,25.1,-30,-59.9,-30,130.1,-30,150.2,-30,117.7,-30,-52.2,-30,137.8,-30,20.3,-30.1,-64.6,-30.1,125.4,-30.1,145.4,-30.1,28,-30.1,-57,-30.1,133,-30.1,153.1,-30.1,-69.4,-30.2,120.6,-30.2,140.7,-30.2,23.3,-30.2,-61.7,-30.2,128.3,-30.2,148.4,-30.3,115.9,-30.3,-54.1,-30.3,136,-30.3,18.5,-30.3,-66.5,-30.3,123.6,-30.3,143.6,-30.4,26.2,-30.4,-58.8,-30.4,131.2,-30.4,151.3,-30.4,-71.2,-30.4,118.8,-30.4,138.9,-30.5,21.5,-30.5,-63.5,-30.5,126.5,-30.5,146.6,-30.5,29.1,-30.5,-55.9,-30.5,134.2,-30.6,-68.3,-30.6,121.8,-30.6,141.8,-30.6,24.4,-30.6,-60.6,-30.6,129.4,-30.7,149.5,-30.7,117,-30.7,-52.9,-30.7,137.1,-30.7,19.6,-30.7,-65.3,-30.7,124.7,-30.8,144.8,-30.8,27.3,-30.8,-57.7,-30.8,132.4,-30.8,152.4,-30.8,-70.1,-30.8,120,-30.9,140,-30.9,22.6,-30.9,-62.4,-30.9,127.6,-30.9,147.7,-30.9,30.2,-30.9,-54.8,-31,135.3,-31,17.8,-31,-67.1,-31,122.9,-31,142.9,-31,25.5,-31,-59.5,-31.1,130.5,-31.1,150.6,-31.1,118.1,-31.1,-51.8,-31.1,138.2,-31.1,20.8,-31.1,-64.2,-31.2,125.8,-31.2,145.9,-31.2,28.4,-31.2,-56.6,-31.2,133.5,-31.2,-69,-31.3,121.1,-31.3,141.1,-31.3,23.7,-31.3,-61.3,-31.3,128.7,-31.3,148.8,-31.4,116.3,-31.4,-53.6,-31.4,136.4,-31.4,19,-31.4,-66,-31.4,124,-31.4,144.1,-31.5,26.6,-31.5,-58.4,-31.5,131.7,-31.5,151.7,-31.5,-70.8,-31.5,119.3,-31.5,139.3,-31.6,21.9,-31.6,-63.1,-31.6,126.9,-31.6,147,-31.6,29.5,-31.6,-55.4,-31.6,134.6,-31.7,-67.8,-31.7,122.2,-31.7,142.3,-31.7,24.8,-31.7,-60.2,-31.8,149.9,-31.8,117.5,-31.8,-52.5,-31.8,137.5,-31.8,20.1,-31.8,-64.9,-31.8,125.1,-31.9,145.2,-31.9,27.7,-31.9,-57.3,-31.9,132.8,-31.9,-69.7,-31.9,120.4,-32,140.4,-32,23,-32,-62,-32,128,-32,148.1,-32,-54.3,-32.1,135.7,-32.1,-66.7,-32.1,123.3,-32.1,143.4,-32.1,25.9,-32.1,-59.1,-32.2,151,-32.2,-71.5,-32.2,118.6,-32.2,138.6,-32.2,21.2,-32.2,-63.8,-32.3,126.2,-32.3,146.3,-32.3,-56.1,-32.3,133.9,-32.3,-68.5,-32.4,121.5,-32.4,141.6,-32.4,24.1,-32.4,-60.9,-32.4,149.2,-32.5,116.8,-32.5,-53.2,-32.5,136.8,-32.5,19.4,-32.5,-65.6,-32.5,124.4,-32.5,144.5,-32.6,27,-32.6,-57.9,-32.6,152.1,-32.6,-70.3,-32.6,119.7,-32.6,139.8,-32.7,22.3,-32.7,-62.7,-32.7,147.4,-32.7,-55,-32.7,135,-32.8,-67.4,-32.8,122.6,-32.8,142.7,-32.8,25.2,-32.8,-59.8,-32.9,150.3,-32.9,117.9,-32.9,20.5,-32.9,-64.5,-33,145.6,-33,-56.8,-33,-69.2,-33,120.8,-33.1,140.9,-33.1,23.4,-33.1,-61.6,-33.1,148.5,-33.1,116.1,-33.2,-53.9,-33.2,136.1,-33.2,18.7,-33.2,-66.3,-33.2,123.7,-33.2,143.8,-33.3,26.3,-33.3,-58.6,-33.3,151.5,-33.3,-71,-33.3,119,-33.3,139.1,-33.4,21.6,-33.4,-63.4,-33.4,146.7,-33.4,-55.7,-33.5,-68.1,-33.5,121.9,-33.5,142,-33.5,24.5,-33.5,-60.4,-33.6,149.6,-33.6,117.2,-33.6,137.2,-33.6,19.8,-33.6,-65.2,-33.7,144.9,-33.7,-57.5,-33.7,-69.9,-33.7,120.1,-33.8,140.2,-33.8,22.7,-33.8,-62.3,-33.8,147.8,-33.8,115.4,-33.9,-54.6,-33.9,135.4,-33.9,-67,-33.9,143.1,-34,-59.3,-34,150.8,-34,-71.7,-34,118.3,-34,138.4,-34.1,20.9,-34.1,-64.1,-34.1,146,-34.1,-56.4,-34.2,-68.8,-34.2,141.3,-34.2,-61.1,-34.3,149,-34.3,116.5,-34.3,19.1,-34.3,-65.9,-34.4,144.2,-34.4,-70.6,-34.5,139.5,-34.5,-62.9,-34.5,147.1,-34.6,-55.3,-34.6,-67.7,-34.6,142.4,-34.7,-60,-34.7,150.1,-34.7,117.6,-34.7,137.7,-34.8,-64.8,-34.8,145.3,-34.9,-69.5,-34.9,140.6,-34.9,-61.8,-35,148.3,-35,-66.6,-35.1,143.5,-35.1,-58.9,-35.1,-71.3,-35.2,138.8,-35.2,-63.6,-35.2,146.5,-35.3,-68.4,-35.3,174.2,-35.3,141.7,-35.4,-60.7,-35.4,149.4,-35.5,-65.4,-35.5,144.6,-35.5,-57.8,-35.6,-70.2,-35.6,139.9,-35.6,-62.5,-35.7,147.6,-35.7,-67.3,-35.8,142.8,-35.8,-59.6,-35.9,-72,-35.9,-64.3,-36,145.8,-36,-69.1,-36.1,141,-36.1,-61.4,-36.1,148.7,-36.2,-66.1,-36.2,144,-36.3,-58.5,-36.3,-70.9,-36.4,-63.2,-36.4,146.9,-36.5,-67.9,-36.5,174.6,-36.5,142.1,-36.5,-60.3,-36.6,149.8,-36.6,-72.7,-36.6,-65,-36.7,145.1,-36.7,-57.4,-36.7,-69.8,-36.8,140.3,-36.8,-62.1,-36.8,148,-36.9,-66.8,-36.9,175.7,-36.9,143.3,-37,-59.2,-37,-71.6,-37.1,-63.9,-37.1,146.2,-37.2,-68.6,-37.2,141.5,-37.3,-61,-37.3,149.1,-37.3,-73.4,-37.4,-65.7,-37.4,144.4,-37.4,-58.1,-37.5,-70.4,-37.5,-62.8,-37.6,147.3,-37.6,-67.5,-37.7,175,-37.7,142.6,-37.7,-59.9,-37.7,-72.3,-37.8,-64.6,-37.8,178,-37.9,145.5,-37.9,-69.3,-38,140.8,-38,-61.7,-38.1,-66.4,-38.1,176.1,-38.1,143.7,-38.2,-58.7,-38.2,-71.1,-38.3,-63.5,-38.3,146.6,-38.4,-68.2,-38.4,-60.6,-38.5,-73,-38.6,-65.3,-38.6,177.3,-38.7,-70,-38.7,-62.4,-38.8,-67.1,-38.9,175.5,-38.9,-71.8,-39,-64.2,-39.1,-68.9,-39.3,-66,-39.3,176.6,-39.4,-70.7,-39.5,-63.1,-39.6,-67.8,-39.6,174.8,-39.7,-72.5,-39.8,-64.9,-39.9,-69.6,-40,148.2,-40.1,-66.7,-40.1,175.9,-40.2,-71.4,-40.2,-63.7,-40.3,-68.5,-40.5,-73.2,-40.5,-65.6,-40.6,-70.3,-40.7,-62.6,-40.8,-67.4,-40.8,175.2,-40.9,-72.1,-41,145.7,-41.1,-69.2,-41.2,-73.9,-41.3,-66.2,-41.4,-71,-41.5,146.8,-41.6,-68.1,-41.8,-65.1,-41.9,-69.9,-41.9,172.7,-42,147.9,-42.1,-66.9,-42.2,-71.7,-42.3,-64,-42.3,146.1,-42.4,-68.7,-42.6,-65.8,-42.7,-70.6,-42.7,172,-42.8,147.2,-42.9,-67.6,-43,-72.4,-43,-64.7,-43.2,-69.4,-43.3,-74.2,-43.3,-66.5,-43.5,-71.2,-43.5,171.3,-43.7,-68.3,-43.8,169.5,-43.8,-65.4,-44,-70.1,-44.2,-67.2,-44.3,-71.9,-44.3,170.6,-44.5,-69,-44.6,-73.8,-44.6,168.8,-44.7,-66.1,-44.8,-70.8,-45,-67.9,-45.1,-72.6,-45.1,169.9,-45.3,-69.7,-45.4,-74.4,-45.4,168.1,-45.6,-71.5,-45.8,-68.6,-45.9,-73.3,-45.9,169.2,-46.1,-70.4,-46.4,-72.2,-46.6,-69.3,-46.8,-74,-47,-71.1,-47.2,-68.2,-47.3,-72.9,-47.5,-70,-47.7,-67,-47.8,-71.8,-48,-68.9,-48.3,-70.7,-48.5,-75.4,-48.6,-67.7,-48.7,-72.5,-48.9,-69.5,-49,-74.3,-49.2,-71.4,-49.4,-68.4,-49.4,69.1,-49.6,-73.2,-49.8,-70.2,-50.1,-72,-50.3,-69.1,-50.5,-73.9,-50.7,-70.9,-51,-72.7,-51.3,-69.8,-51.6,-71.6,-51.9,-61,-52,-73.4,-52.2,-70.5,-52.8,-69.4,-53.2,-71.2,-53.4,-68.3,-53.5,-73,-53.8,-70.1,-54.1,-71.9,-54.3,-36.5,-54.4,-69,-54.6,-66,-55,-67.8];var W2=13017435,Xx=[51,10],kf=(s,t,e=1)=>{let n=s*Math.PI/180,i=t*Math.PI/180;return new W(e*Math.cos(n)*Math.sin(i),e*Math.sin(n),e*Math.cos(n)*Math.cos(i))},qx=[[40.7,-74],[19.4,-99.1],[-23.5,-46.6],[33.6,-7.6],[6.5,3.4],[-1.3,36.8],[30,31.2],[33.9,35.5],[41,29],[25.2,55.3],[19,72.9],[14.6,121],[35.7,139.7],[21,105.8]];function X2(s,{rtl:t,small:e,still:n}){let i=new Yh({canvas:s,antialias:!e,alpha:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(devicePixelRatio,e?1.5:2));let r=new Ra,o=new Fn(32,1,.1,100);o.position.z=5.6;let a=new Li,l=new Li,c=new Li;a.add(l),l.add(c),r.add(a),l.rotation.x=.55;let h=-.3;c.rotation.y=h,c.add(new Jn(new Ar(.995,64,64),new $n({vertexShader:"varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 n;void main(){float l=max(dot(n,normalize(vec3(-.5,.6,.7))),0.);float rim=pow(1.-max(n.z,0.),2.5);vec3 c=mix(vec3(.028,.066,.12),vec3(.085,.16,.27),l);c+=vec3(.78,.63,.36)*rim*.45;gl_FragColor=vec4(c,1.);}"}))),l.add(new Jn(new Ar(1.13,64,64),new $n({side:pn,transparent:!0,blending:Ro,depthWrite:!1,vertexShader:"varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 n;void main(){float a=pow(clamp(-n.z*1.9,0.,1.),2.2);gl_FragColor=vec4(.45,.56,.78,a*.35);}"})));let f=[];for(let I=0;I<$h.length;I+=2)f.push(...kf($h[I],$h[I+1],1.003).toArray());let d=new zn;d.setAttribute("position",new rn(f,3)),c.add(new wo(d,new Er({color:15126428,size:e?.017:.015,transparent:!0,opacity:.95})));let u=kf(...Xx,1.006),m=[],x=(I,O,z)=>{let H=new Jn(new Ar(O,10,10),new $n({fragmentShader:`void main(){gl_FragColor=vec4(${z},1.);}`}));return H.position.copy(I),c.add(H),H};x(u,.017,"1.,.96,.86"),qx.forEach((I,O)=>{let z=kf(...I,1.006),H=u.clone().add(z).normalize().multiplyScalar(1+u.distanceTo(z)*.34),F=new zn().setFromPoints(new Oa(u,H,z).getPoints(90));c.add(new bo(F,new Tr({color:W2,transparent:!0,opacity:.22})));let Z=F.clone();c.add(new bo(Z,new Tr({color:16769958,transparent:!0,blending:Ro}))),m.push({trail:Z,offset:O*.37}),x(z,.008,".9,.74,.42")});let p=[];for(let I=0;I<(e?220:600);I++)p.push((Math.random()-.5)*11,(Math.random()-.5)*7,(Math.random()-.5)*4-1);let _=new zn;_.setAttribute("position",new rn(p,3));let v=new wo(_,new Er({color:W2,size:.014,transparent:!0,opacity:.55,depthWrite:!1}));r.add(v);let E=0,S=0,T=null,y=0,g=0,w=!0,P=0,A=0,U=()=>{let I=s.clientWidth,O=s.clientHeight;i.setSize(I,O,!1),o.aspect=I/O,o.updateProjectionMatrix();let z=Math.tan(16*Math.PI/180)*5.6,H=I/O>1.05;a.position.set(H?(t?-1:1)*z*o.aspect*.42:0,H?-.05:-z*.48,0),a.scale.setScalar(H?Math.min(1.32,z*o.aspect*.6):Math.min(1.05,z*o.aspect*.95)),n&&D(0)},D=I=>{P+=I;for(let O of m){let z=(P*.22+O.offset)%1.6,H=Math.floor(z*91),F=Math.max(0,H-26);O.trail.setDrawRange(n?0:Math.min(F,91),n?91:Math.max(0,Math.min(H,91)-F))}T||(c.rotation.y+=I*.045+y,y*=.94),a.rotation.y+=(E*.12-a.rotation.y)*.05,a.rotation.x+=(S*.08-a.rotation.x)*.05,v.rotation.y=P*.008+E*.05,o.position.y=-g*.9,o.position.z=5.6-g*1.1,i.render(r,o)};return addEventListener("resize",U),U(),n||(addEventListener("pointermove",I=>{if(E=I.clientX/innerWidth-.5,S=I.clientY/innerHeight-.5,T!==null){let O=(I.clientX-T)*.005;c.rotation.y+=O,y=O*.4,T=I.clientX}},{passive:!0}),s.addEventListener("pointerdown",I=>{T=I.clientX,y=0}),addEventListener("pointerup",()=>T=null),addEventListener("pointercancel",()=>T=null),new IntersectionObserver(([I])=>w=I.isIntersecting).observe(s),i.setAnimationLoop(I=>{let O=Math.min((I-A)/1e3,.05);A=I,w&&D(O)})),{setScroll:I=>g=I}}qn.registerPlugin(Yt);var kn=(s,t=document)=>t.querySelector(s),bi=(s,t=document)=>[...t.querySelectorAll(s)],Y2=document.documentElement,Yx=Y2.dir==="rtl",Ms=matchMedia("(prefers-reduced-motion: reduce)").matches,Zx=matchMedia("(pointer: fine)").matches,Hf=innerWidth<800,Wf=navigator.connection?.saveData,Xf=Wf||(navigator.hardwareConcurrency||8)<=4&&Hf||(navigator.deviceMemory||8)<4,Gf={get(s){try{return localStorage.getItem(s)}catch{return null}},set(s,t){try{localStorage.setItem(s,t)}catch{}}},Qh=kn("[data-top]"),ja=kn("[data-burger]"),Z2=()=>Qh.classList.toggle("solid",scrollY>30);Z2();addEventListener("scroll",Z2,{passive:!0});var qf=s=>{Qh.classList.toggle("open",s),ja.setAttribute("aria-expanded",s),ja.textContent=ja.dataset[s?"close":"open"],Y2.classList.toggle("lock",s)};ja.addEventListener("click",()=>qf(!Qh.classList.contains("open")));addEventListener("keydown",s=>{s.key==="Escape"&&Qh.classList.contains("open")&&(qf(!1),ja.focus())});bi(".menu a").forEach(s=>s.addEventListener("click",()=>qf(!1)));bi("[data-lang]").forEach(s=>s.addEventListener("click",()=>{location.hash&&(s.href=s.href.split("#")[0]+location.hash)}));if(!Ms){let s=new Jp({anchors:{offset:-70},duration:1.05});s.on("scroll",Yt.update),qn.ticker.add(t=>s.raf(t*1e3)),qn.ticker.lagSmoothing(0)}var J2=s=>{s.dataset.on||(s.dataset.on=1,bi("source",s).forEach(t=>t.src=t.dataset.src),s.load()),s.play().catch(()=>{})},No=kn("[data-hero]");if(No){let s=kn("[data-globe]",No),t=kn("[data-earth]",No),e=null;if(!Xf){No.classList.add("has-globe");try{e=X2(s,{rtl:Yx,small:Hf,still:Ms})}catch(n){No.classList.remove("has-globe"),console.warn("WebGL unavailable",n)}}!e&&!Ms&&!Wf&&J2(t),Ms||(qn.timeline({defaults:{ease:"power4.out"}}).from(".hero h1 .line>span",{yPercent:110,duration:1.3,stagger:.14,delay:.15}).from(".hero [data-in]",{y:24,opacity:0,duration:1,stagger:.12},"-=.8"),qn.to(".hero-copy",{yPercent:-12,opacity:0,ease:"none",scrollTrigger:{trigger:No,start:"15% top",end:"80% top",scrub:!0,onUpdate:n=>e?.setScroll(n.progress)}}))}if(!Ms&&!Wf){let s=new IntersectionObserver(t=>t.forEach(e=>e.isIntersecting?J2(e.target):e.target.pause()),{rootMargin:"200px"});bi("video[data-lazy]").forEach(t=>s.observe(t))}var Dr=kn("[data-dust]");if(Dr&&!Ms&&!Xf){let s=Dr.getContext("2d"),t=!1,e,n,i,r=Array.from({length:Hf?30:70},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.6+.4,s:Math.random()*6e-4+2e-4,a:Math.random()*6})),o=()=>{e=Dr.width=Dr.clientWidth,n=Dr.height=Dr.clientHeight};o(),addEventListener("resize",o);let a=l=>{s.clearRect(0,0,e,n);for(let c of r)c.y-=c.s,c.y<0&&(c.y=1),s.fillStyle=`rgba(214,178,108,${.25+.35*Math.sin(l/900+c.a)**2})`,s.beginPath(),s.arc(c.x*e,c.y*n,c.r,0,7),s.fill();t&&(i=requestAnimationFrame(a))};new IntersectionObserver(([l])=>{t=l.isIntersecting,cancelAnimationFrame(i),t&&(i=requestAnimationFrame(a))}).observe(Dr)}Ms||(bi(".head, .split-copy, .mission").forEach(s=>qn.from(s.children,{y:36,opacity:0,duration:1,stagger:.12,ease:"power3.out",scrollTrigger:{trigger:s,start:"top 85%"}})),kn(".provs")&&qn.from(".prov",{y:70,opacity:0,duration:1.1,stagger:.15,ease:"power3.out",clearProps:"all",scrollTrigger:{trigger:".provs",start:"top 80%"}}),Xf||bi("[data-par]").forEach(s=>qn.fromTo(s,{yPercent:-s.dataset.par},{yPercent:+s.dataset.par,ease:"none",scrollTrigger:{trigger:s,scrub:!0}})));var Kh=kn("[data-how]");Kh&&(Ms?Kh.classList.add("done"):Yt.create({trigger:".steps",start:"top 75%",end:"bottom 55%",scrub:!0,onUpdate:s=>{Kh.style.setProperty("--p",s.progress),bi(".steps li",Kh).forEach((t,e)=>t.classList.toggle("on",s.progress>=e/2.4))}}));Zx&&!Ms&&(bi("[data-magnetic]").forEach(s=>{s.addEventListener("pointermove",t=>{let e=s.getBoundingClientRect();qn.to(s,{x:(t.clientX-e.left-e.width/2)*.18,y:(t.clientY-e.top-e.height/2)*.3,duration:.4})}),s.addEventListener("pointerleave",()=>qn.to(s,{x:0,y:0,duration:.7,ease:"elastic.out(1,.45)"}))}),bi("[data-tilt]").forEach(s=>{s.addEventListener("pointermove",t=>{let e=s.getBoundingClientRect(),n=(t.clientX-e.left)/e.width,i=(t.clientY-e.top)/e.height;s.style.setProperty("--mx",n*100+"%"),s.style.setProperty("--my",i*100+"%"),qn.to(s,{rotateY:(n-.5)*7,rotateX:(.5-i)*5,transformPerspective:900,duration:.5})}),s.addEventListener("pointerleave",()=>qn.to(s,{rotateX:0,rotateY:0,duration:.8}))}),bi("[data-spot]").forEach(s=>s.addEventListener("pointermove",t=>{let e=s.getBoundingClientRect();s.style.setProperty("--mx",t.clientX-e.left+"px"),s.style.setProperty("--my",t.clientY-e.top+"px")})));var Vf=kn("[data-toastbox]"),q2;bi("[data-toast]").forEach(s=>s.addEventListener("click",()=>{Vf.textContent=s.dataset.toast,Vf.classList.add("show"),clearTimeout(q2),q2=setTimeout(()=>Vf.classList.remove("show"),3200)}));var Uo=kn("[data-map]");if(Uo&&Uo.dataset.map){let s=()=>{let t=document.createElement("iframe");t.src=`https://www.google.com/maps?q=${Uo.dataset.map}&hl=${Uo.dataset.hl}&output=embed`,t.title="Google Maps",t.loading="lazy",t.referrerPolicy="no-referrer-when-downgrade",Uo.replaceChildren(t)};kn("[data-loadmap]",Uo)?.addEventListener("click",s),Gf.get("nexora-maps")==="1"&&s()}var Oo=kn("[data-consent]");Oo&&(Oo.maps.checked=Gf.get("nexora-maps")==="1",Oo.addEventListener("submit",s=>{s.preventDefault(),Gf.set("nexora-maps",Oo.maps.checked?"1":"0"),kn("[data-status]",Oo).textContent=Oo.dataset.saved}));var Nr=kn("[data-form]");Nr&&Nr.addEventListener("submit",async s=>{s.preventDefault();let t=Nr.dataset,e=r=>kn("[data-status]",Nr).textContent=r,n=bi("input:not(.hp),textarea",Nr).filter(r=>{let o=!r.checkValidity()||r.required&&r.type!=="checkbox"&&!r.value.trim();return r.setAttribute("aria-invalid",o),o});if(n.length){e(t.invalid),n[0].focus();return}let i=new FormData(Nr);if(!i.get("website"))if(t.endpoint)try{if(!(await fetch(t.endpoint,{method:"POST",body:i,headers:{Accept:"application/json"}})).ok)throw 0;Nr.reset(),e(t.ok)}catch{e(t.fail)}else t.mail?(location.href=`mailto:${t.mail}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(`${i.get("message")}

${i.get("name")}
${i.get("email")}
${i.get("phone")}`)}`,e(t.opened)):e(t.nomail)});})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
