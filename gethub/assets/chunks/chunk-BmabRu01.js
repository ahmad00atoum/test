var Cc={exports:{}},Tl={},qc={exports:{}},U={},zf;function gh(){if(zf)return U;zf=1;var v=Symbol.for("react.element"),z=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),m=Symbol.for("react.strict_mode"),E=Symbol.for("react.profiler"),D=Symbol.for("react.provider"),B=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),se=Symbol.for("react.suspense"),K=Symbol.for("react.memo"),pe=Symbol.for("react.lazy"),b=Symbol.iterator;function _(d){return d===null||typeof d!="object"?null:(d=b&&d[b]||d["@@iterator"],typeof d=="function"?d:null)}var ln={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_e=Object.assign,Fe={};function Ye(d,x,M){this.props=d,this.context=x,this.refs=Fe,this.updater=M||ln}Ye.prototype.isReactComponent={},Ye.prototype.setState=function(d,x){if(typeof d!="object"&&typeof d!="function"&&d!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,d,x,"setState")},Ye.prototype.forceUpdate=function(d){this.updater.enqueueForceUpdate(this,d,"forceUpdate")};function Fn(){}Fn.prototype=Ye.prototype;function $n(d,x,M){this.props=d,this.context=x,this.refs=Fe,this.updater=M||ln}var Ln=$n.prototype=new Fn;Ln.constructor=$n,_e(Ln,Ye.prototype),Ln.isPureReactComponent=!0;var Te=Array.isArray,ce={current:null},on={current:null},sn={transition:null},An={ReactCurrentDispatcher:ce,ReactCurrentCache:on,ReactCurrentBatchConfig:sn,ReactCurrentOwner:{current:null}},Be=Object.prototype.hasOwnProperty,nt=An.ReactCurrentOwner;function kn(d,x,M){var R,A={},Y=null,ie=null;if(x!=null)for(R in x.ref!==void 0&&(ie=x.ref),x.key!==void 0&&(Y=""+x.key),x)Be.call(x,R)&&R!=="key"&&R!=="ref"&&R!=="__self"&&R!=="__source"&&(A[R]=x[R]);var he=arguments.length-2;if(he===1)A.children=M;else if(1<he){for(var te=Array(he),We=0;We<he;We++)te[We]=arguments[We+2];A.children=te}if(d&&d.defaultProps)for(R in he=d.defaultProps,he)A[R]===void 0&&(A[R]=he[R]);return{$$typeof:v,type:d,key:Y,ref:ie,props:A,_owner:nt.current}}function Qt(d,x){return{$$typeof:v,type:d.type,key:x,ref:d.ref,props:d.props,_owner:d._owner}}function Bn(d){return typeof d=="object"&&d!==null&&d.$$typeof===v}function tt(d){var x={"=":"=0",":":"=2"};return"$"+d.replace(/[=:]/g,function(M){return x[M]})}var cn=/\/+/g;function S(d,x){return typeof d=="object"&&d!==null&&d.key!=null?tt(""+d.key):x.toString(36)}function F(){}function T(d){switch(d.status){case"fulfilled":return d.value;case"rejected":throw d.reason;default:switch(typeof d.status=="string"?d.then(F,F):(d.status="pending",d.then(function(x){d.status==="pending"&&(d.status="fulfilled",d.value=x)},function(x){d.status==="pending"&&(d.status="rejected",d.reason=x)})),d.status){case"fulfilled":return d.value;case"rejected":throw d.reason}}throw d}function Z(d,x,M,R,A){var Y=typeof d;(Y==="undefined"||Y==="boolean")&&(d=null);var ie=!1;if(d===null)ie=!0;else switch(Y){case"string":case"number":ie=!0;break;case"object":switch(d.$$typeof){case v:case z:ie=!0;break;case pe:return ie=d._init,Z(ie(d._payload),x,M,R,A)}}if(ie)return A=A(d),ie=R===""?"."+S(d,0):R,Te(A)?(M="",ie!=null&&(M=ie.replace(cn,"$&/")+"/"),Z(A,x,M,"",function(We){return We})):A!=null&&(Bn(A)&&(A=Qt(A,M+(!A.key||d&&d.key===A.key?"":(""+A.key).replace(cn,"$&/")+"/")+ie)),x.push(A)),1;ie=0;var he=R===""?".":R+":";if(Te(d))for(var te=0;te<d.length;te++)R=d[te],Y=he+S(R,te),ie+=Z(R,x,M,Y,A);else if(te=_(d),typeof te=="function")for(d=te.call(d),te=0;!(R=d.next()).done;)R=R.value,Y=he+S(R,te++),ie+=Z(R,x,M,Y,A);else if(Y==="object"){if(typeof d.then=="function")return Z(T(d),x,M,R,A);throw x=String(d),Error("Objects are not valid as a React child (found: "+(x==="[object Object]"?"object with keys {"+Object.keys(d).join(", ")+"}":x)+"). If you meant to render a collection of children, use an array instead.")}return ie}function le(d,x,M){if(d==null)return d;var R=[],A=0;return Z(d,R,"","",function(Y){return x.call(M,Y,A++)}),R}function Cn(d){if(d._status===-1){var x=d._result;x=x(),x.then(function(M){(d._status===0||d._status===-1)&&(d._status=1,d._result=M)},function(M){(d._status===0||d._status===-1)&&(d._status=2,d._result=M)}),d._status===-1&&(d._status=0,d._result=x)}if(d._status===1)return d._result.default;throw d._result}function Xe(){return new WeakMap}function jn(){return{s:0,v:void 0,o:null,p:null}}function Ue(){}var Sn=typeof reportError=="function"?reportError:function(d){console.error(d)};return U.Children={map:le,forEach:function(d,x,M){le(d,function(){x.apply(this,arguments)},M)},count:function(d){var x=0;return le(d,function(){x++}),x},toArray:function(d){return le(d,function(x){return x})||[]},only:function(d){if(!Bn(d))throw Error("React.Children.only expected to receive a single React element child.");return d}},U.Component=Ye,U.Fragment=N,U.Profiler=E,U.PureComponent=$n,U.StrictMode=m,U.Suspense=se,U.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=An,U.act=function(){throw Error("act(...) is not supported in production builds of React.")},U.cache=function(d){return function(){var x=on.current;if(!x)return d.apply(null,arguments);var M=x.getCacheForType(Xe);x=M.get(d),x===void 0&&(x=jn(),M.set(d,x)),M=0;for(var R=arguments.length;M<R;M++){var A=arguments[M];if(typeof A=="function"||typeof A=="object"&&A!==null){var Y=x.o;Y===null&&(x.o=Y=new WeakMap),x=Y.get(A),x===void 0&&(x=jn(),Y.set(A,x))}else Y=x.p,Y===null&&(x.p=Y=new Map),x=Y.get(A),x===void 0&&(x=jn(),Y.set(A,x))}if(x.s===1)return x.v;if(x.s===2)throw x.v;try{var ie=d.apply(null,arguments);return M=x,M.s=1,M.v=ie}catch(he){throw ie=x,ie.s=2,ie.v=he,he}}},U.cloneElement=function(d,x,M){if(d==null)throw Error("The argument must be a React element, but you passed "+d+".");var R=_e({},d.props),A=d.key,Y=d.ref,ie=d._owner;if(x!=null){if(x.ref!==void 0&&(Y=x.ref,ie=nt.current),x.key!==void 0&&(A=""+x.key),d.type&&d.type.defaultProps)var he=d.type.defaultProps;for(te in x)Be.call(x,te)&&te!=="key"&&te!=="ref"&&te!=="__self"&&te!=="__source"&&(R[te]=x[te]===void 0&&he!==void 0?he[te]:x[te])}var te=arguments.length-2;if(te===1)R.children=M;else if(1<te){he=Array(te);for(var We=0;We<te;We++)he[We]=arguments[We+2];R.children=he}return{$$typeof:v,type:d.type,key:A,ref:Y,props:R,_owner:ie}},U.createContext=function(d){return d={$$typeof:B,_currentValue:d,_currentValue2:d,_threadCount:0,Provider:null,Consumer:null},d.Provider={$$typeof:D,_context:d},d.Consumer=d},U.createElement=kn,U.createFactory=function(d){var x=kn.bind(null,d);return x.type=d,x},U.createRef=function(){return{current:null}},U.forwardRef=function(d){return{$$typeof:W,render:d}},U.isValidElement=Bn,U.lazy=function(d){return{$$typeof:pe,_payload:{_status:-1,_result:d},_init:Cn}},U.memo=function(d,x){return{$$typeof:K,type:d,compare:x===void 0?null:x}},U.startTransition=function(d){var x=sn.transition,M=new Set;sn.transition={_callbacks:M};var R=sn.transition;try{var A=d();typeof A=="object"&&A!==null&&typeof A.then=="function"&&(M.forEach(function(Y){return Y(R,A)}),A.then(Ue,Sn))}catch(Y){Sn(Y)}finally{sn.transition=x}},U.unstable_useCacheRefresh=function(){return ce.current.useCacheRefresh()},U.use=function(d){return ce.current.use(d)},U.useCallback=function(d,x){return ce.current.useCallback(d,x)},U.useContext=function(d){return ce.current.useContext(d)},U.useDebugValue=function(){},U.useDeferredValue=function(d,x){return ce.current.useDeferredValue(d,x)},U.useEffect=function(d,x){return ce.current.useEffect(d,x)},U.useId=function(){return ce.current.useId()},U.useImperativeHandle=function(d,x,M){return ce.current.useImperativeHandle(d,x,M)},U.useInsertionEffect=function(d,x){return ce.current.useInsertionEffect(d,x)},U.useLayoutEffect=function(d,x){return ce.current.useLayoutEffect(d,x)},U.useMemo=function(d,x){return ce.current.useMemo(d,x)},U.useOptimistic=function(d,x){return ce.current.useOptimistic(d,x)},U.useReducer=function(d,x,M){return ce.current.useReducer(d,x,M)},U.useRef=function(d){return ce.current.useRef(d)},U.useState=function(d){return ce.current.useState(d)},U.useSyncExternalStore=function(d,x,M){return ce.current.useSyncExternalStore(d,x,M)},U.useTransition=function(){return ce.current.useTransition()},U.version="18.3.0-canary-14898b6a9-20240318",U}var Ef;function Mc(){return Ef||(Ef=1,qc.exports=gh()),qc.exports}var Nf;function yh(){if(Nf)return Tl;Nf=1;var v=Mc(),z=Symbol.for("react.element"),N=Symbol.for("react.fragment"),m=Object.prototype.hasOwnProperty,E=v.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;function D(B,W,se){var K,pe={},b=null,_=null;se!==void 0&&(b=""+se),W.key!==void 0&&(b=""+W.key),W.ref!==void 0&&(_=W.ref);for(K in W)m.call(W,K)&&K!=="key"&&K!=="ref"&&(pe[K]=W[K]);if(B&&B.defaultProps)for(K in W=B.defaultProps,W)pe[K]===void 0&&(pe[K]=W[K]);return{$$typeof:z,type:B,key:b,ref:_,props:pe,_owner:E.current}}return Tl.Fragment=N,Tl.jsx=D,Tl.jsxs=D,Tl}var Lf;function vh(){return Lf||(Lf=1,Cc.exports=yh()),Cc.exports}var c=vh(),yo={},_c={exports:{}},ve={},Pc={exports:{}},bc={},Cf;function wh(){return Cf||(Cf=1,function(v){function z(S,F){var T=S.length;S.push(F);e:for(;0<T;){var Z=T-1>>>1,le=S[Z];if(0<E(le,F))S[Z]=F,S[T]=le,T=Z;else break e}}function N(S){return S.length===0?null:S[0]}function m(S){if(S.length===0)return null;var F=S[0],T=S.pop();if(T!==F){S[0]=T;e:for(var Z=0,le=S.length,Cn=le>>>1;Z<Cn;){var Xe=2*(Z+1)-1,jn=S[Xe],Ue=Xe+1,Sn=S[Ue];if(0>E(jn,T))Ue<le&&0>E(Sn,jn)?(S[Z]=Sn,S[Ue]=T,Z=Ue):(S[Z]=jn,S[Xe]=T,Z=Xe);else if(Ue<le&&0>E(Sn,T))S[Z]=Sn,S[Ue]=T,Z=Ue;else break e}}return F}function E(S,F){var T=S.sortIndex-F.sortIndex;return T!==0?T:S.id-F.id}if(v.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var D=performance;v.unstable_now=function(){return D.now()}}else{var B=Date,W=B.now();v.unstable_now=function(){return B.now()-W}}var se=[],K=[],pe=1,b=null,_=3,ln=!1,_e=!1,Fe=!1,Ye=typeof setTimeout=="function"?setTimeout:null,Fn=typeof clearTimeout=="function"?clearTimeout:null,$n=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ln(S){for(var F=N(K);F!==null;){if(F.callback===null)m(K);else if(F.startTime<=S)m(K),F.sortIndex=F.expirationTime,z(se,F);else break;F=N(K)}}function Te(S){if(Fe=!1,Ln(S),!_e)if(N(se)!==null)_e=!0,tt();else{var F=N(K);F!==null&&cn(Te,F.startTime-S)}}var ce=!1,on=-1,sn=5,An=-1;function Be(){return!(v.unstable_now()-An<sn)}function nt(){if(ce){var S=v.unstable_now();An=S;var F=!0;try{e:{_e=!1,Fe&&(Fe=!1,Fn(on),on=-1),ln=!0;var T=_;try{n:{for(Ln(S),b=N(se);b!==null&&!(b.expirationTime>S&&Be());){var Z=b.callback;if(typeof Z=="function"){b.callback=null,_=b.priorityLevel;var le=Z(b.expirationTime<=S);if(S=v.unstable_now(),typeof le=="function"){b.callback=le,Ln(S),F=!0;break n}b===N(se)&&m(se),Ln(S)}else m(se);b=N(se)}if(b!==null)F=!0;else{var Cn=N(K);Cn!==null&&cn(Te,Cn.startTime-S),F=!1}}break e}finally{b=null,_=T,ln=!1}F=void 0}}finally{F?kn():ce=!1}}}var kn;if(typeof $n=="function")kn=function(){$n(nt)};else if(typeof MessageChannel<"u"){var Qt=new MessageChannel,Bn=Qt.port2;Qt.port1.onmessage=nt,kn=function(){Bn.postMessage(null)}}else kn=function(){Ye(nt,0)};function tt(){ce||(ce=!0,kn())}function cn(S,F){on=Ye(function(){S(v.unstable_now())},F)}v.unstable_IdlePriority=5,v.unstable_ImmediatePriority=1,v.unstable_LowPriority=4,v.unstable_NormalPriority=3,v.unstable_Profiling=null,v.unstable_UserBlockingPriority=2,v.unstable_cancelCallback=function(S){S.callback=null},v.unstable_continueExecution=function(){_e||ln||(_e=!0,tt())},v.unstable_forceFrameRate=function(S){0>S||125<S?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):sn=0<S?Math.floor(1e3/S):5},v.unstable_getCurrentPriorityLevel=function(){return _},v.unstable_getFirstCallbackNode=function(){return N(se)},v.unstable_next=function(S){switch(_){case 1:case 2:case 3:var F=3;break;default:F=_}var T=_;_=F;try{return S()}finally{_=T}},v.unstable_pauseExecution=function(){},v.unstable_requestPaint=function(){},v.unstable_runWithPriority=function(S,F){switch(S){case 1:case 2:case 3:case 4:case 5:break;default:S=3}var T=_;_=S;try{return F()}finally{_=T}},v.unstable_scheduleCallback=function(S,F,T){var Z=v.unstable_now();switch(typeof T=="object"&&T!==null?(T=T.delay,T=typeof T=="number"&&0<T?Z+T:Z):T=Z,S){case 1:var le=-1;break;case 2:le=250;break;case 5:le=1073741823;break;case 4:le=1e4;break;default:le=5e3}return le=T+le,S={id:pe++,callback:F,priorityLevel:S,startTime:T,expirationTime:le,sortIndex:-1},T>Z?(S.sortIndex=T,z(K,S),N(se)===null&&S===N(K)&&(Fe?(Fn(on),on=-1):Fe=!0,cn(Te,T-Z))):(S.sortIndex=le,z(se,S),_e||ln||(_e=!0,tt())),S},v.unstable_shouldYield=Be,v.unstable_wrapCallback=function(S){var F=_;return function(){var T=_;_=F;try{return S.apply(this,arguments)}finally{_=T}}}}(bc)),bc}var qf;function xh(){return qf||(qf=1,Pc.exports=wh()),Pc.exports}var _f;function kh(){if(_f)return ve;_f=1;var v=Mc(),z=xh(),N={usingClientEntryPoint:!1,Events:null,Dispatcher:{current:null}};function m(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var E=Object.assign,D=v.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,B=D.ReactCurrentDispatcher,W={pending:!1,data:null,method:null,action:null},se=[],K=-1;function pe(e){return{current:e}}function b(e){0>K||(e.current=se[K],se[K]=null,K--)}function _(e,n){K++,se[K]=e.current,e.current=n}var ln=Symbol.for("react.element"),_e=Symbol.for("react.portal"),Fe=Symbol.for("react.fragment"),Ye=Symbol.for("react.strict_mode"),Fn=Symbol.for("react.profiler"),$n=Symbol.for("react.provider"),Ln=Symbol.for("react.consumer"),Te=Symbol.for("react.context"),ce=Symbol.for("react.forward_ref"),on=Symbol.for("react.suspense"),sn=Symbol.for("react.suspense_list"),An=Symbol.for("react.memo"),Be=Symbol.for("react.lazy"),nt=Symbol.for("react.scope"),kn=Symbol.for("react.offscreen"),Qt=Symbol.for("react.legacy_hidden"),Bn=Symbol.for("react.cache"),tt=Symbol.iterator;function cn(e){return e===null||typeof e!="object"?null:(e=tt&&e[tt]||e["@@iterator"],typeof e=="function"?e:null)}var S=pe(null),F=pe(null),T=pe(null),Z=pe(null),le={$$typeof:Te,_currentValue:null,_currentValue2:null,_threadCount:0,Provider:null,Consumer:null};function Cn(e,n){switch(_(T,n),_(F,e),_(S,null),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)&&(n=n.namespaceURI)?cf(n):0;break;default:if(e=e===8?n.parentNode:n,n=e.tagName,e=e.namespaceURI)e=cf(e),n=af(e,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}b(S),_(S,n)}function Xe(){b(S),b(F),b(T)}function jn(e){e.memoizedState!==null&&_(Z,e);var n=S.current,t=af(n,e.type);n!==t&&(_(F,e),_(S,t))}function Ue(e){F.current===e&&(b(S),b(F)),Z.current===e&&(b(Z),le._currentValue=null)}var Sn=z.unstable_scheduleCallback,d=z.unstable_cancelCallback,x=z.unstable_shouldYield,M=z.unstable_requestPaint,R=z.unstable_now,A=z.unstable_getCurrentPriorityLevel,Y=z.unstable_ImmediatePriority,ie=z.unstable_UserBlockingPriority,he=z.unstable_NormalPriority,te=z.unstable_LowPriority,We=z.unstable_IdlePriority,Af=z.log,Bf=z.unstable_setDisableYieldValue,Dr=null,Ge=null;function Uf(e){if(Ge&&typeof Ge.onCommitFiberRoot=="function")try{Ge.onCommitFiberRoot(Dr,e,void 0,(e.current.flags&128)===128)}catch{}}function rt(e){if(typeof Af=="function"&&Bf(e),Ge&&typeof Ge.setStrictMode=="function")try{Ge.setStrictMode(Dr,e)}catch{}}var an=Math.clz32?Math.clz32:Hf,Wf=Math.log,Vf=Math.LN2;function Hf(e){return e>>>=0,e===0?32:31-(Wf(e)/Vf|0)|0}var Fl=128,$l=4194304;function Mr(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194176;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Al(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,l=e.suspendedLanes;e=e.pingedLanes;var i=t&134217727;return i!==0?(t=i&~l,t!==0?r=Mr(t):(e&=i,e!==0&&(r=Mr(e)))):(t&=~l,t!==0?r=Mr(t):e!==0&&(r=Mr(e))),r===0?0:n!==0&&n!==r&&(n&l)===0&&(l=r&-r,e=n&-n,l>=e||l===32&&(e&4194176)!==0)?n:r}function Qf(e,n){switch(e){case 1:case 2:case 4:case 8:return n+250;case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Fc(e,n){return e.errorRecoveryDisabledLanes&n?0:(e=e.pendingLanes&-536870913,e!==0?e:e&536870912?536870912:0)}function $c(){var e=Fl;return Fl<<=1,(Fl&4194176)===0&&(Fl=128),e}function Ac(){var e=$l;return $l<<=1,($l&62914560)===0&&($l=4194304),e}function vo(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Yf(e,n,t){var r=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0,n=e.entanglements;for(var l=e.expirationTimes,i=e.hiddenUpdates;0<r;){var o=31-an(r),s=1<<o;n[o]=0,l[o]=-1;var a=i[o];if(a!==null)for(i[o]=null,o=0;o<a.length;o++){var p=a[o];p!==null&&(p.lane&=-536870913)}r&=~s}t!==0&&Bc(e,t,0)}function Bc(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-an(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|t&4194218}function Uc(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-an(t),l=1<<r;l&n|e[r]&n&&(e[r]|=n),t&=~l}}function Xf(e,n){for(e.pendingLanes|=2,e.entangledLanes|=2;n;){var t=1<<31-an(n);e.entanglements[1]|=t,n&=~t}}var ue=0;function Gf(e,n){var t=ue;try{return ue=e,n()}finally{ue=t}}function Wc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}var wo=Object.prototype.hasOwnProperty,lt=Math.random().toString(36).slice(2),De="__reactFiber$"+lt,it="__reactProps$"+lt,Un="__reactContainer$"+lt,xo="__reactEvents$"+lt,Kf="__reactListeners$"+lt,Zf="__reactHandles$"+lt,Vc="__reactResources$"+lt,Fr="__reactMarker$"+lt;function ko(e){delete e[De],delete e[it],delete e[xo],delete e[Kf],delete e[Zf]}function Lt(e){var n=e[De];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Un]||t[De]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=pf(e);e!==null;){if(t=e[De])return t;e=pf(e)}return n}e=t,t=e.parentNode}return null}function Yt(e){if(e=e[De]||e[Un]){var n=e.tag;if(n===5||n===6||n===13||n===26||n===27||n===3)return e}return null}function Xt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(m(33))}function ot(e){return e[it]||null}function Gt(e){var n=e[Vc];return n||(n=e[Vc]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ne(e){e[Fr]=!0}var Hc=new Set,Qc={};function Ct(e,n){Kt(e,n),Kt(e+"Capture",n)}function Kt(e,n){for(Qc[e]=n,e=0;e<n.length;e++)Hc.add(n[e])}var Wn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Jf=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Yc={},Xc={};function em(e){return wo.call(Xc,e)?!0:wo.call(Yc,e)?!1:Jf.test(e)?Xc[e]=!0:(Yc[e]=!0,!1)}function jo(e,n,t){if(em(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+t)}}function So(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+t)}}function Vn(e,n,t,r){if(r===null)e.removeAttribute(t);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,""+r)}}var zo;function $r(e){if(zo===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);zo=n&&n[1]||""}return`
`+zo+e}var Eo=!1;function No(e,n){if(!e||Eo)return"";Eo=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;var r={DetermineComponentFrameRoot:function(){try{if(n){var j=function(){throw Error()};if(Object.defineProperty(j.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(j,[])}catch(y){var g=y}Reflect.construct(e,[],j)}else{try{j.call()}catch(y){g=y}e.call(j.prototype)}}else{try{throw Error()}catch(y){g=y}(j=e())&&typeof j.catch=="function"&&j.catch(function(){})}}catch(y){if(y&&g&&typeof y.stack=="string")return[y.stack,g.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});try{var i=r.DetermineComponentFrameRoot(),o=i[0],s=i[1];if(o&&s){var a=o.split(`
`),p=s.split(`
`);for(l=r=0;r<a.length&&!a[r].includes("DetermineComponentFrameRoot");)r++;for(;l<p.length&&!p[l].includes("DetermineComponentFrameRoot");)l++;if(r===a.length||l===p.length)for(r=a.length-1,l=p.length-1;1<=r&&0<=l&&a[r]!==p[l];)l--;for(;1<=r&&0<=l;r--,l--)if(a[r]!==p[l]){if(r!==1||l!==1)do if(r--,l--,0>l||a[r]!==p[l]){var w=`
`+a[r].replace(" at new "," at ");return e.displayName&&w.includes("<anonymous>")&&(w=w.replace("<anonymous>",e.displayName)),w}while(1<=r&&0<=l);break}}}finally{Eo=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?$r(t):""}function nm(e){switch(e.tag){case 26:case 27:case 5:return $r(e.type);case 16:return $r("Lazy");case 13:return $r("Suspense");case 19:return $r("SuspenseList");case 0:case 2:case 15:return e=No(e.type,!1),e;case 11:return e=No(e.type.render,!1),e;case 1:return e=No(e.type,!0),e;default:return""}}function Gc(e){try{var n="";do n+=nm(e),e=e.return;while(e);return n}catch(t){return`
Error generating stack: `+t.message+`
`+t.stack}}var tm=Symbol.for("react.client.reference");function Lo(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===tm?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Fe:return"Fragment";case _e:return"Portal";case Fn:return"Profiler";case Ye:return"StrictMode";case on:return"Suspense";case sn:return"SuspenseList";case Bn:return"Cache"}if(typeof e=="object")switch(e.$$typeof){case $n:return(e._context.displayName||"Context")+".Provider";case Te:return(e.displayName||"Context")+".Consumer";case ce:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case An:return n=e.displayName||null,n!==null?n:Lo(e.type)||"Memo";case Be:n=e._payload,e=e._init;try{return Lo(e(n))}catch{}}return null}function rm(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 26:case 27:case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Lo(n);case 8:return n===Ye?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function un(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Kc(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function lm(e){var n=Kc(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var l=t.get,i=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Bl(e){e._valueTracker||(e._valueTracker=lm(e))}function Zc(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=Kc(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Ul(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var im=/[\n"\\]/g;function dn(e){return e.replace(im,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Co(e,n,t,r,l,i,o,s){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),n!=null?o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+un(n)):e.value!==""+un(n)&&(e.value=""+un(n)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),n!=null?qo(e,o,un(n)):t!=null?qo(e,o,un(t)):r!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+un(s):e.removeAttribute("name")}function Jc(e,n,t,r,l,i,o,s){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||n!=null))return;t=t!=null?""+un(t):"",n=n!=null?""+un(n):t,s||n===e.value||(e.value=n),e.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o)}function qo(e,n,t){n==="number"&&Ul(e.ownerDocument)===e||e.defaultValue===""+t||(e.defaultValue=""+t)}var Ar=Array.isArray;function Zt(e,n,t,r){if(e=e.options,n){n={};for(var l=0;l<t.length;l++)n["$"+t[l]]=!0;for(t=0;t<e.length;t++)l=n.hasOwnProperty("$"+e[t].value),e[t].selected!==l&&(e[t].selected=l),l&&r&&(e[t].defaultSelected=!0)}else{for(t=""+un(t),n=null,l=0;l<e.length;l++){if(e[l].value===t){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function ea(e,n,t){if(n!=null&&(n=""+un(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+un(t):""}function na(e,n,t,r){if(n==null){if(r!=null){if(t!=null)throw Error(m(92));if(Ar(r)){if(1<r.length)throw Error(m(93));r=r[0]}t=r}t==null&&(t=""),n=t}t=un(n),e.defaultValue=t,r=e.textContent,r===t&&r!==""&&r!==null&&(e.value=r)}var Wl;function ta(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(Wl=Wl||document.createElement("div"),Wl.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=Wl.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}}var ra=ta;typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction&&(ra=function(e,n){return MSApp.execUnsafeLocalFunction(function(){return ta(e,n)})});var la=ra;function Jt(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var om=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ia(e,n,t){var r=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,t):typeof t!="number"||t===0||om.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function oa(e,n,t){if(n!=null&&typeof n!="object")throw Error(m(62));if(e=e.style,t!=null){for(var r in t)!t.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="");for(var l in n)r=n[l],n.hasOwnProperty(l)&&t[l]!==r&&ia(e,l,r)}else for(var i in n)n.hasOwnProperty(i)&&ia(e,i,n[i])}function sa(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var sm=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),_o=null;function Po(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var er=null,nr=null;function ca(e){var n=Yt(e);if(n&&(e=n.stateNode)){var t=ot(e);e:switch(e=n.stateNode,n.type){case"input":if(Co(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+dn(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var l=ot(r);if(!l)throw Error(m(90));Co(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<t.length;n++)r=t[n],r.form===e.form&&Zc(r)}break e;case"textarea":ea(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&Zt(e,!!t.multiple,n,!1)}}}function aa(e){er?nr?nr.push(e):nr=[e]:er=e}function ua(){if(er){var e=er,n=nr;if(nr=er=null,ca(e),n)for(e=0;e<n.length;e++)ca(n[e])}}function qt(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function da(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function fa(e){if(qt(e)!==e)throw Error(m(188))}function cm(e){var n=e.alternate;if(!n){if(n=qt(e),n===null)throw Error(m(188));return n!==e?null:e}for(var t=e,r=n;;){var l=t.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){t=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===t)return fa(l),e;if(i===r)return fa(l),n;i=i.sibling}throw Error(m(188))}if(t.return!==r.return)t=l,r=i;else{for(var o=!1,s=l.child;s;){if(s===t){o=!0,t=l,r=i;break}if(s===r){o=!0,r=l,t=i;break}s=s.sibling}if(!o){for(s=i.child;s;){if(s===t){o=!0,t=i,r=l;break}if(s===r){o=!0,r=i,t=l;break}s=s.sibling}if(!o)throw Error(m(189))}}if(t.alternate!==r)throw Error(m(190))}if(t.tag!==3)throw Error(m(188));return t.stateNode.current===t?e:n}function ma(e){return e=cm(e),e!==null?pa(e):null}function pa(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=pa(e),n!==null)return n;e=e.sibling}return null}var st={},Pe=pe(st),Ve=pe(!1),ct=st;function _t(e,n){var t=e.type.contextTypes;if(!t)return st;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in t)l[i]=n[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=l),l}function $e(e){return e=e.childContextTypes,e!=null}function Vl(){b(Ve),b(Pe)}function ha(e,n,t){if(Pe.current!==st)throw Error(m(168));_(Pe,n),_(Ve,t)}function ga(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var l in r)if(!(l in n))throw Error(m(108,rm(e)||"Unknown",l));return E({},t,r)}function Hl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||st,ct=Pe.current,_(Pe,e),_(Ve,Ve.current),!0}function ya(e,n,t){var r=e.stateNode;if(!r)throw Error(m(169));t?(e=ga(e,n,ct),r.__reactInternalMemoizedMergedChildContext=e,b(Ve),b(Pe),_(Pe,e)):b(Ve),_(Ve,t)}function am(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var fn=typeof Object.is=="function"?Object.is:am,tr=[],rr=0,Ql=null,Yl=0,mn=[],pn=0,Pt=null,Hn=1,Qn="";function bt(e,n){tr[rr++]=Yl,tr[rr++]=Ql,Ql=e,Yl=n}function va(e,n,t){mn[pn++]=Hn,mn[pn++]=Qn,mn[pn++]=Pt,Pt=e;var r=Hn;e=Qn;var l=32-an(r)-1;r&=~(1<<l),t+=1;var i=32-an(n)+l;if(30<i){var o=l-l%5;i=(r&(1<<o)-1).toString(32),r>>=o,l-=o,Hn=1<<32-an(n)+l|t<<l|r,Qn=i+e}else Hn=1<<i|t<<l|r,Qn=e}function Xl(e){e.return!==null&&(bt(e,1),va(e,1,0))}function bo(e){for(;e===Ql;)Ql=tr[--rr],tr[rr]=null,Yl=tr[--rr],tr[rr]=null;for(;e===Pt;)Pt=mn[--pn],mn[pn]=null,Qn=mn[--pn],mn[pn]=null,Hn=mn[--pn],mn[pn]=null}var ne=null,X=null,V=!1,zn=null,qn=!1;function Gl(e,n){var t=nn(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function lr(e,n){n.flags=n.flags&-4097|2}function wa(e,n){return n=Kp(n,e.type,e.pendingProps,qn),n!==null?(e.stateNode=n,ne=e,X=Pl(n.firstChild),qn=!1,!0):!1}function xa(e,n){return n=Zp(n,e.pendingProps,qn),n!==null?(e.stateNode=n,ne=e,X=null,!0):!1}function ka(e,n){e:{var t=n;for(n=qn;t.nodeType!==8;){if(!n){n=null;break e}if(t=wn(t),t===null){n=null;break e}}n=t}return n!==null?(t=Pt!==null?{id:Hn,overflow:Qn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:536870912},t=nn(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,ne=e,X=null,!0):!1}function Rt(e){return(e.mode&1)!==0&&(e.flags&128)===0}function at(){throw Error(m(418))}function ja(e){for(ne=e.return;ne;)switch(ne.tag){case 3:case 27:qn=!0;return;case 5:case 13:qn=!1;return;default:ne=ne.return}}function Br(e){if(e!==ne)return!1;if(!V)return ja(e),V=!0,!1;var n=!1,t;if((t=e.tag!==3&&e.tag!==27)&&((t=e.tag===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||yc(e.type,e.memoizedProps)),t=!t),t&&(n=!0),n&&(n=X))if(Rt(e))Sa(),at();else for(;n;)Gl(e,n),n=wn(n);if(ja(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(m(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8)if(t=e.data,t==="/$"){if(n===0){X=wn(e);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++;e=e.nextSibling}X=null}}else X=ne?wn(e.stateNode):null;return!0}function Sa(){for(var e=X;e;)e=wn(e)}function ir(){X=ne=null,V=!1}function Ro(e){zn===null?zn=[e]:zn.push(e)}var hn=[],or=0,Io=0;function Kl(){for(var e=or,n=Io=or=0;n<e;){var t=hn[n];hn[n++]=null;var r=hn[n];hn[n++]=null;var l=hn[n];hn[n++]=null;var i=hn[n];if(hn[n++]=null,r!==null&&l!==null){var o=r.pending;o===null?l.next=l:(l.next=o.next,o.next=l),r.pending=l}i!==0&&za(t,l,i)}}function Zl(e,n,t,r){hn[or++]=e,hn[or++]=n,hn[or++]=t,hn[or++]=r,Io|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Oo(e,n,t,r){return Zl(e,n,t,r),Jl(e)}function ut(e,n){return Zl(e,null,null,n),Jl(e)}function za(e,n,t){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t);for(var l=!1,i=e.return;i!==null;)i.childLanes|=t,r=i.alternate,r!==null&&(r.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;l&&n!==null&&e.tag===3&&(i=e.stateNode,l=31-an(t),i=i.hiddenUpdates,e=i[l],e===null?i[l]=[n]:e.push(n),n.lane=t|536870912)}function Jl(e){Ms();for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var ei=null,sr=null,To=!1,ni=!1,Do=!1,cr=0;function Ke(e){e!==sr&&e.next===null&&(sr===null?ei=sr=e:sr=sr.next=e),ni=!0,To||(To=!0,Na(dm))}function It(e){if(!Do&&ni){var n=null;Do=!0;do for(var t=!1,r=ei;r!==null;){if(!e||r.tag===0){var l=J,i=Al(r,r===oe?l:0);if((i&3)!==0)try{if(t=!0,l=r,(H&6)!==0)throw Error(m(327));if(!Lr()){var o=Di(l,i);if(l.tag!==0&&o===2){var s=i,a=Fc(l,s);a!==0&&(i=a,o=id(l,s,a))}if(o===1)throw s=Sr,Vt(l,0),Mn(l,i,0),Ke(l),s;o===6?Mn(l,i,Qe):(l.finishedWork=l.current.alternate,l.finishedLanes=i,Ts(l,Dn,dl,Er,Qe))}Ke(l)}catch(p){n===null?n=[p]:n.push(p)}}r=r.next}while(t);if(Do=!1,n!==null){if(1<n.length){if(typeof AggregateError=="function")throw new AggregateError(n);for(e=1;e<n.length;e++)Na(um.bind(null,n[e]))}throw n[0]}}}function um(e){throw e}function dm(){ni=To=!1;for(var e=R(),n=null,t=ei;t!==null;){var r=t.next;if(cr!==0&&Qp()){var l=t,i=cr;l.pendingLanes|=2,l.entangledLanes|=2,l.entanglements[1]|=i}l=Ea(t,e),l===0?(t.next=null,n===null?ei=r:n.next=r,r===null&&(sr=n)):(n=t,(l&3)!==0&&(ni=!0)),t=r}cr=0,It(!1)}function Ea(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var o=31-an(i),s=1<<o,a=l[o];a===-1?((s&t)===0||(s&r)!==0)&&(l[o]=Qf(s,n)):a<=n&&(e.expiredLanes|=s),i&=~s}if(n=oe,t=J,t=Al(e,e===n?t:0),r=e.callbackNode,t===0||e===n&&ye===2||e.cancelPendingCommit!==null)return r!==null&&r!==null&&d(r),e.callbackNode=null,e.callbackPriority=0;if((t&3)!==0)return r!==null&&r!==null&&d(r),e.callbackPriority=2,e.callbackNode=null,2;if(n=t&-t,n===e.callbackPriority)return n;switch(r!==null&&d(r),Wc(t)){case 2:t=Y;break;case 8:t=ie;break;case 32:t=he;break;case 268435456:t=We;break;default:t=he}return r=ld.bind(null,e),t=Sn(t,r),e.callbackPriority=n,e.callbackNode=t,n}function Na(e){Xp(function(){(H&6)!==0?Sn(Y,e):e()})}function Mo(){return cr===0&&(cr=$c()),cr}var Ur=null,Fo=0,ar=0,ur=null;function fm(e,n){if(Ur===null){var t=Ur=[];Fo=0,ar=Mo(),ur={status:"pending",value:void 0,then:function(r){t.push(r)}}}return Fo++,n.then(La,La),n}function La(){if(Ur!==null&&--Fo===0){ur!==null&&(ur.status="fulfilled");var e=Ur;Ur=null,ar=0,ur=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function mm(e,n){var t=[],r={status:"pending",value:null,reason:null,then:function(l){t.push(l)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<t.length;l++)(0,t[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<t.length;l++)(0,t[l])(void 0)}),r}var dt=!1;function ti(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function $o(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function _n(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Yn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(H&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Jl(e),za(e,null,t),n}return Zl(e,r,n,t),Jl(e)}function Wr(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194176)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Uc(e,t)}}function Ca(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var l=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?l=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?l=i=n:i=i.next=n}else l=i=n;t={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,callbacks:r.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var Ao=!1;function Vr(){if(Ao){var e=ur;if(e!==null)throw e}}function Hr(e,n,t,r){Ao=!1;var l=e.updateQueue;dt=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var a=s,p=a.next;a.next=null,o===null?i=p:o.next=p,o=a;var w=e.alternate;w!==null&&(w=w.updateQueue,s=w.lastBaseUpdate,s!==o&&(s===null?w.firstBaseUpdate=p:s.next=p,w.lastBaseUpdate=a))}if(i!==null){var j=l.baseState;o=0,w=p=a=null,s=i;do{var g=s.lane&-536870913,y=g!==s.lane;if(y?(J&g)===g:(r&g)===g){g!==0&&g===ar&&(Ao=!0),w!==null&&(w=w.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var q=e,$=s;g=n;var me=t;switch($.tag){case 1:if(q=$.payload,typeof q=="function"){j=q.call(me,j,g);break e}j=q;break e;case 3:q.flags=q.flags&-65537|128;case 0:if(q=$.payload,g=typeof q=="function"?q.call(me,j,g):q,g==null)break e;j=E({},j,g);break e;case 2:dt=!0}}g=s.callback,g!==null&&(e.flags|=64,y&&(e.flags|=8192),y=l.callbacks,y===null?l.callbacks=[g]:y.push(g))}else y={lane:g,tag:s.tag,payload:s.payload,callback:s.callback,next:null},w===null?(p=w=y,a=j):w=w.next=y,o|=g;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;y=s,s=y.next,y.next=null,l.lastBaseUpdate=y,l.shared.pending=null}}while(!0);w===null&&(a=j),l.baseState=a,l.firstBaseUpdate=p,l.lastBaseUpdate=w,i===null&&(l.shared.lanes=0),yt|=o,e.lanes=o,e.memoizedState=j}}function qa(e,n){if(typeof e!="function")throw Error(m(191,e));e.call(n)}function _a(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)qa(t[e],n)}function Qr(e,n){if(fn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var l=t[r];if(!wo.call(n,l)||!fn(e[l],n[l]))return!1}return!0}var ri=Error(m(460)),Pa=Error(m(474)),Bo={then:function(){}};function ba(e){return e=e.status,e==="fulfilled"||e==="rejected"}function li(){}function Ra(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(li,li),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,e===ri?Error(m(483)):e;default:if(typeof n.status=="string")n.then(li,li);else{if(e=oe,e!==null&&100<e.shellSuspendCounter)throw Error(m(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,e===ri?Error(m(483)):e}throw Yr=n,ri}}var Yr=null;function Ia(){if(Yr===null)throw Error(m(459));var e=Yr;return Yr=null,e}var dr=null,Xr=0;function ii(e){var n=Xr;return Xr+=1,dr===null&&(dr=[]),Ra(dr,e,n)}function pm(e,n,t,r){function l(s){var a=o.refs;s===null?delete a[i]:a[i]=s}if(e=t._owner,!e)throw Error(typeof r!="string"?m(284):m(290,r));if(e.tag!==1)throw Error(m(309));var i=""+r,o=e.stateNode;if(!o)throw Error(m(147,i));return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===i?n.ref:(l._stringRef=i,l)}function Gr(e,n,t,r){var l=r.ref;e=l!==null&&typeof l!="function"&&typeof l!="object"?pm(e,n,r,l):l,t.ref=e}function oi(e,n){throw e=Object.prototype.toString.call(n),Error(m(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Oa(e){var n=e._init;return n(e._payload)}function Ta(e){function n(f,u){if(e){var h=f.deletions;h===null?(f.deletions=[u],f.flags|=16):h.push(u)}}function t(f,u){if(!e)return null;for(;u!==null;)n(f,u),u=u.sibling;return null}function r(f,u){for(f=new Map;u!==null;)u.key!==null?f.set(u.key,u):f.set(u.index,u),u=u.sibling;return f}function l(f,u){return f=wt(f,u),f.index=0,f.sibling=null,f}function i(f,u,h){return f.index=h,e?(h=f.alternate,h!==null?(h=h.index,h<u?(f.flags|=33554434,u):h):(f.flags|=33554434,u)):(f.flags|=1048576,u)}function o(f){return e&&f.alternate===null&&(f.flags|=33554434),f}function s(f,u,h,k){return u===null||u.tag!==6?(u=As(h,f.mode,k),u.return=f,u):(u=l(u,h),u.return=f,u)}function a(f,u,h,k){var C=h.type;return C===Fe?w(f,u,h.props.children,k,h.key):u!==null&&(u.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Be&&Oa(C)===u.type)?(k=l(u,h.props),Gr(f,u,k,h),k.return=f,k):(k=Fi(h.type,h.key,h.props,null,f.mode,k),Gr(f,u,k,h),k.return=f,k)}function p(f,u,h,k){return u===null||u.tag!==4||u.stateNode.containerInfo!==h.containerInfo||u.stateNode.implementation!==h.implementation?(u=Bs(h,f.mode,k),u.return=f,u):(u=l(u,h.children||[]),u.return=f,u)}function w(f,u,h,k,C){return u===null||u.tag!==7?(u=Ht(h,f.mode,k,C),u.return=f,u):(u=l(u,h),u.return=f,u)}function j(f,u,h){if(typeof u=="string"&&u!==""||typeof u=="number")return u=As(""+u,f.mode,h),u.return=f,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case ln:return h=Fi(u.type,u.key,u.props,null,f.mode,h),Gr(f,null,h,u),h.return=f,h;case _e:return u=Bs(u,f.mode,h),u.return=f,u;case Be:var k=u._init;return j(f,k(u._payload),h)}if(Ar(u)||cn(u))return u=Ht(u,f.mode,h,null),u.return=f,u;if(typeof u.then=="function")return j(f,ii(u),h);if(u.$$typeof===Te)return j(f,Ei(f,u,h),h);oi(f,u)}return null}function g(f,u,h,k){var C=u!==null?u.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return C!==null?null:s(f,u,""+h,k);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case ln:return h.key===C?a(f,u,h,k):null;case _e:return h.key===C?p(f,u,h,k):null;case Be:return C=h._init,g(f,u,C(h._payload),k)}if(Ar(h)||cn(h))return C!==null?null:w(f,u,h,k,null);if(typeof h.then=="function")return g(f,u,ii(h),k);if(h.$$typeof===Te)return g(f,u,Ei(f,h,k),k);oi(f,h)}return null}function y(f,u,h,k,C){if(typeof k=="string"&&k!==""||typeof k=="number")return f=f.get(h)||null,s(u,f,""+k,C);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case ln:return f=f.get(k.key===null?h:k.key)||null,a(u,f,k,C);case _e:return f=f.get(k.key===null?h:k.key)||null,p(u,f,k,C);case Be:var P=k._init;return y(f,u,h,P(k._payload),C)}if(Ar(k)||cn(k))return f=f.get(h)||null,w(u,f,k,C,null);if(typeof k.then=="function")return y(f,u,h,ii(k),C);if(k.$$typeof===Te)return y(f,u,h,Ei(u,k,C),C);oi(u,k)}return null}function q(f,u,h,k){for(var C=null,P=null,I=u,O=u=0,qe=null;I!==null&&O<h.length;O++){I.index>O?(qe=I,I=null):qe=I.sibling;var ee=g(f,I,h[O],k);if(ee===null){I===null&&(I=qe);break}e&&I&&ee.alternate===null&&n(f,I),u=i(ee,u,O),P===null?C=ee:P.sibling=ee,P=ee,I=qe}if(O===h.length)return t(f,I),V&&bt(f,O),C;if(I===null){for(;O<h.length;O++)I=j(f,h[O],k),I!==null&&(u=i(I,u,O),P===null?C=I:P.sibling=I,P=I);return V&&bt(f,O),C}for(I=r(f,I);O<h.length;O++)qe=y(I,f,O,h[O],k),qe!==null&&(e&&qe.alternate!==null&&I.delete(qe.key===null?O:qe.key),u=i(qe,u,O),P===null?C=qe:P.sibling=qe,P=qe);return e&&I.forEach(function(Nt){return n(f,Nt)}),V&&bt(f,O),C}function $(f,u,h,k){var C=cn(h);if(typeof C!="function")throw Error(m(150));if(h=C.call(h),h==null)throw Error(m(151));for(var P=C=null,I=u,O=u=0,qe=null,ee=h.next();I!==null&&!ee.done;O++,ee=h.next()){I.index>O?(qe=I,I=null):qe=I.sibling;var Nt=g(f,I,ee.value,k);if(Nt===null){I===null&&(I=qe);break}e&&I&&Nt.alternate===null&&n(f,I),u=i(Nt,u,O),P===null?C=Nt:P.sibling=Nt,P=Nt,I=qe}if(ee.done)return t(f,I),V&&bt(f,O),C;if(I===null){for(;!ee.done;O++,ee=h.next())ee=j(f,ee.value,k),ee!==null&&(u=i(ee,u,O),P===null?C=ee:P.sibling=ee,P=ee);return V&&bt(f,O),C}for(I=r(f,I);!ee.done;O++,ee=h.next())ee=y(I,f,O,ee.value,k),ee!==null&&(e&&ee.alternate!==null&&I.delete(ee.key===null?O:ee.key),u=i(ee,u,O),P===null?C=ee:P.sibling=ee,P=ee);return e&&I.forEach(function(hh){return n(f,hh)}),V&&bt(f,O),C}function me(f,u,h,k){if(typeof h=="object"&&h!==null&&h.type===Fe&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case ln:e:{for(var C=h.key,P=u;P!==null;){if(P.key===C){if(C=h.type,C===Fe){if(P.tag===7){t(f,P.sibling),u=l(P,h.props.children),u.return=f,f=u;break e}}else if(P.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Be&&Oa(C)===P.type){t(f,P.sibling),u=l(P,h.props),Gr(f,P,u,h),u.return=f,f=u;break e}t(f,P);break}else n(f,P);P=P.sibling}h.type===Fe?(u=Ht(h.props.children,f.mode,k,h.key),u.return=f,f=u):(k=Fi(h.type,h.key,h.props,null,f.mode,k),Gr(f,u,k,h),k.return=f,f=k)}return o(f);case _e:e:{for(P=h.key;u!==null;){if(u.key===P)if(u.tag===4&&u.stateNode.containerInfo===h.containerInfo&&u.stateNode.implementation===h.implementation){t(f,u.sibling),u=l(u,h.children||[]),u.return=f,f=u;break e}else{t(f,u);break}else n(f,u);u=u.sibling}u=Bs(h,f.mode,k),u.return=f,f=u}return o(f);case Be:return P=h._init,me(f,u,P(h._payload),k)}if(Ar(h))return q(f,u,h,k);if(cn(h))return $(f,u,h,k);if(typeof h.then=="function")return me(f,u,ii(h),k);if(h.$$typeof===Te)return me(f,u,Ei(f,h,k),k);oi(f,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,u!==null&&u.tag===6?(t(f,u.sibling),u=l(u,h),u.return=f,f=u):(t(f,u),u=As(h,f.mode,k),u.return=f,f=u),o(f)):t(f,u)}return function(f,u,h,k){return Xr=0,f=me(f,u,h,k),dr=null,f}}var Ot=Ta(!0),Da=Ta(!1),fr=pe(null),si=pe(0);function Ma(e,n){e=Zn,_(si,e),_(fr,n),Zn=e|n.baseLanes}function ci(){_(si,Zn),_(fr,fr.current)}function Uo(){Zn=si.current,b(fr),b(si)}var Pn=pe(null),bn=null;function ft(e){var n=e.alternate;_(Se,Se.current&1),_(Pn,e),bn===null&&(n===null||fr.current!==null||n.memoizedState!==null)&&(bn=e)}function Wo(e){if(e.tag===22){if(_(Se,Se.current),_(Pn,e),bn===null){var n=e.alternate;n!==null&&n.memoizedState!==null&&(bn=e)}}else mt()}function mt(){_(Se,Se.current),_(Pn,Pn.current)}function Tt(e){b(Pn),bn===e&&(bn=null),b(Se)}var Se=pe(0);function ai(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var mr=D.ReactCurrentDispatcher,pr=D.ReactCurrentBatchConfig,Dt=0,G=null,de=null,we=null,ui=!1,hr=!1,Mt=!1,di=0,Kr=0,gr=null,hm=0;function ze(){throw Error(m(321))}function Vo(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!fn(e[t],n[t]))return!1;return!0}function fi(e,n,t,r,l,i){return Dt=i,G=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,mr.current=e===null||e.memoizedState===null?el:nl,Mt=!1,e=t(r,l),Mt=!1,hr&&(e=$a(n,t,r,l)),Fa(),e}function Fa(){mr.current=pt;var e=de!==null&&de.next!==null;if(Dt=0,we=de=G=null,ui=!1,Kr=0,gr=null,e)throw Error(m(300))}function $a(e,n,t,r){G=e;var l=0;do{if(hr&&(gr=null),Kr=0,hr=!1,25<=l)throw Error(m(301));l+=1,we=de=null,e.updateQueue=null,mr.current=tl;var i=n(t,r)}while(hr);return i}function gm(){var e=mr.current.useState()[0];return typeof e.then=="function"?Zr(e):e}function mi(){var e=di!==0;return di=0,e}function Ho(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function Qo(e){if(ui){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}ui=!1}Dt=0,we=de=G=null,hr=!1,Kr=di=0,gr=null}function He(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return we===null?G.memoizedState=we=e:we=we.next=e,we}function Ee(){if(de===null){var e=G.alternate;e=e!==null?e.memoizedState:null}else e=de.next;var n=we===null?G.memoizedState:we.next;if(n!==null)we=n,de=e;else{if(e===null)throw G.alternate===null?Error(m(467)):Error(m(310));de=e,e={memoizedState:de.memoizedState,baseState:de.baseState,baseQueue:de.baseQueue,queue:de.queue,next:null},we===null?G.memoizedState=we=e:we=we.next=e}return we}var Yo;Yo=function(){return{lastEffect:null,events:null,stores:null}};function Zr(e){var n=Kr;return Kr+=1,gr===null&&(gr=[]),e=Ra(gr,e,n),G.alternate===null&&(we===null?G.memoizedState===null:we.next===null)&&(mr.current=el),e}function pi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Zr(e);if(e.$$typeof===Te)return Re(e)}throw Error(m(438,String(e)))}function Ft(e,n){return typeof n=="function"?n(e):n}function Xo(e){var n=Ee();return Go(n,de,e)}function Go(e,n,t){var r=e.queue;if(r===null)throw Error(m(311));r.lastRenderedReducer=t;var l=e.baseQueue,i=r.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}n.baseQueue=l=i,r.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{n=l.next;var s=o=null,a=null,p=n,w=!1;do{var j=p.lane&-536870913;if(j!==p.lane?(J&j)===j:(Dt&j)===j){var g=p.revertLane;if(g===0)a!==null&&(a=a.next={lane:0,revertLane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),j===ar&&(w=!0);else if((Dt&g)===g){p=p.next,g===ar&&(w=!0);continue}else j={lane:0,revertLane:p.revertLane,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},a===null?(s=a=j,o=i):a=a.next=j,G.lanes|=g,yt|=g;j=p.action,Mt&&t(i,j),i=p.hasEagerState?p.eagerState:t(i,j)}else g={lane:j,revertLane:p.revertLane,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},a===null?(s=a=g,o=i):a=a.next=g,G.lanes|=j,yt|=j;p=p.next}while(p!==null&&p!==n);if(a===null?o=i:a.next=s,!fn(i,e.memoizedState)&&(be=!0,w&&(t=ur,t!==null)))throw t;e.memoizedState=i,e.baseState=o,e.baseQueue=a,r.lastRenderedState=i}return l===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Ko(e){var n=Ee(),t=n.queue;if(t===null)throw Error(m(311));t.lastRenderedReducer=e;var r=t.dispatch,l=t.pending,i=n.memoizedState;if(l!==null){t.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);fn(i,n.memoizedState)||(be=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,r]}function Aa(e,n,t){var r=G,l=Ee(),i=V;if(i){if(t===void 0)throw Error(m(407));t=t()}else t=n();var o=!fn((de||l).memoizedState,t);if(o&&(l.memoizedState=t,be=!0),l=l.queue,Zo(Wa.bind(null,r,l,e),[e]),l.getSnapshot!==n||o||we!==null&&we.memoizedState.tag&1){if(r.flags|=2048,yr(9,Ua.bind(null,r,l,t,n),{destroy:void 0},null),oe===null)throw Error(m(349));i||(Dt&60)!==0||Ba(r,n,t)}return t}function Ba(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=G.updateQueue,n===null?(n=Yo(),G.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Ua(e,n,t,r){n.value=t,n.getSnapshot=r,Va(n)&&Ha(e)}function Wa(e,n,t){return t(function(){Va(n)&&Ha(e)})}function Va(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!fn(e,t)}catch{return!0}}function Ha(e){var n=ut(e,2);n!==null&&Ae(n,e,2)}function Qa(e){var n=He();if(typeof e=="function"){var t=e;e=t(),Mt&&(rt(!0),t(),rt(!1))}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ft,lastRenderedState:e},n}function Ya(e,n,t,r){return e.baseState=t,Go(e,de,typeof r=="function"?r:Ft)}function ym(e,n,t,r){if(vi(e))throw Error(m(485));e=n.pending,e===null?(e={payload:r,next:null},e.next=n.pending=e,Xa(n,t,r)):n.pending=e.next={payload:r,next:e.next}}function Xa(e,n,t){var r=e.action,l=e.state,i=pr.transition,o={_callbacks:new Set};pr.transition=o;try{var s=r(l,t);s!==null&&typeof s=="object"&&typeof s.then=="function"?(Du(o,s),s.then(function(a){e.state=a,hi(e,n)},function(){return hi(e,n)}),n(s)):(n(s),e.state=s,hi(e,n))}catch(a){n({then:function(){},status:"rejected",reason:a}),hi(e,n)}finally{pr.transition=i}}function hi(e,n){var t=e.pending;if(t!==null){var r=t.next;r===t?e.pending=null:(r=r.next,t.next=r,Xa(e,n,r.payload))}}function Ga(e,n){return n}function Ka(e,n,t){e=Go(e,n,Ga)[0],e=typeof e=="object"&&e!==null&&typeof e.then=="function"?Zr(e):e,n=Ee();var r=n.queue,l=r.dispatch;return t!==n.memoizedState&&(G.flags|=2048,yr(9,vm.bind(null,r,t),{destroy:void 0},null)),[e,l]}function vm(e,n){e.action=n}function yr(e,n,t,r){return e={tag:e,create:n,inst:t,deps:r,next:null},n=G.updateQueue,n===null?(n=Yo(),G.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function Za(){return Ee().memoizedState}function gi(e,n,t,r){var l=He();G.flags|=e,l.memoizedState=yr(1|n,t,{destroy:void 0},r===void 0?null:r)}function yi(e,n,t,r){var l=Ee();r=r===void 0?null:r;var i=l.memoizedState.inst;de!==null&&r!==null&&Vo(r,de.memoizedState.deps)?l.memoizedState=yr(n,t,i,r):(G.flags|=e,l.memoizedState=yr(1|n,t,i,r))}function Ja(e,n){gi(8390656,8,e,n)}function Zo(e,n){yi(2048,8,e,n)}function eu(e,n){return yi(4,2,e,n)}function nu(e,n){return yi(4,4,e,n)}function tu(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function ru(e,n,t){t=t!=null?t.concat([e]):null,yi(4,4,tu.bind(null,n,e),t)}function Jo(){}function lu(e,n){var t=Ee();n=n===void 0?null:n;var r=t.memoizedState;return n!==null&&Vo(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function iu(e,n){var t=Ee();n=n===void 0?null:n;var r=t.memoizedState;return n!==null&&Vo(n,r[1])?r[0]:(r=e(),Mt&&(rt(!0),e(),rt(!1)),t.memoizedState=[r,n],r)}function ou(e,n,t){return fn(t,n)?t:fr.current!==null?(e.memoizedState=t,fn(t,n)||(be=!0),t):(Dt&42)===0?(be=!0,e.memoizedState=t):(Qe===0&&(Qe=(J&536870912)===0||V?$c():536870912),e=Pn.current,e!==null&&(e.flags|=32),e=Qe,G.lanes|=e,yt|=e,n)}function su(e,n,t,r,l){var i=ue;ue=i!==0&&8>i?i:8;var o=pr.transition,s={_callbacks:new Set};pr.transition=s,du(e,!1,n,t);try{var a=l();if(a!==null&&typeof a=="object"&&typeof a.then=="function"){Du(s,a);var p=mm(a,r);Jr(e,n,p)}else Jr(e,n,r)}catch(w){Jr(e,n,{then:function(){},status:"rejected",reason:w})}finally{ue=i,pr.transition=o}}function cu(e,n,t,r){if(e.tag!==5)throw Error(m(476));if(e.memoizedState===null){var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ft,lastRenderedState:W},i=l;l={memoizedState:W,baseState:W,baseQueue:null,queue:l,next:null},e.memoizedState=l;var o=e.alternate;o!==null&&(o.memoizedState=l)}else i=e.memoizedState.queue;su(e,i,n,W,function(){return t(r)})}function es(){var e=Re(le);return e!==null?e:W}function au(){return Ee().memoizedState}function uu(){return Ee().memoizedState}function wm(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=et(n);e=_n(t);var r=Yn(n,e,t);r!==null&&(Ae(r,n,t),Wr(r,n,t)),n={cache:ps()},e.payload=n;return}n=n.return}}function xm(e,n,t){var r=et(e);t={lane:r,revertLane:0,action:t,hasEagerState:!1,eagerState:null,next:null},vi(e)?fu(n,t):(t=Oo(e,n,t,r),t!==null&&(Ae(t,e,r),mu(t,n,r)))}function Jr(e,n,t){var r=et(e),l={lane:r,revertLane:0,action:t,hasEagerState:!1,eagerState:null,next:null};if(vi(e))fu(n,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var o=n.lastRenderedState,s=i(o,t);if(l.hasEagerState=!0,l.eagerState=s,fn(s,o)){Zl(e,n,l,0),oe===null&&Kl();return}}catch{}finally{}t=Oo(e,n,l,r),t!==null&&(Ae(t,e,r),mu(t,n,r))}}function du(e,n,t,r){if(Tu(),r={lane:2,revertLane:Mo(),action:r,hasEagerState:!1,eagerState:null,next:null},vi(e)){if(n)throw Error(m(479))}else n=Oo(e,t,r,2),n!==null&&Ae(n,e,2)}function vi(e){var n=e.alternate;return e===G||n!==null&&n===G}function fu(e,n){hr=ui=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function mu(e,n,t){if((t&4194176)!==0){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Uc(e,t)}}var pt={readContext:Re,use:pi,useCallback:ze,useContext:ze,useEffect:ze,useImperativeHandle:ze,useInsertionEffect:ze,useLayoutEffect:ze,useMemo:ze,useReducer:ze,useRef:ze,useState:ze,useDebugValue:ze,useDeferredValue:ze,useTransition:ze,useSyncExternalStore:ze,useId:ze};pt.useCacheRefresh=ze,pt.useHostTransitionStatus=ze,pt.useFormState=ze,pt.useOptimistic=ze;var el={readContext:Re,use:pi,useCallback:function(e,n){return He().memoizedState=[e,n===void 0?null:n],e},useContext:Re,useEffect:Ja,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,gi(4194308,4,tu.bind(null,n,e),t)},useLayoutEffect:function(e,n){return gi(4194308,4,e,n)},useInsertionEffect:function(e,n){gi(4,2,e,n)},useMemo:function(e,n){var t=He();n=n===void 0?null:n;var r=e();return Mt&&(rt(!0),e(),rt(!1)),t.memoizedState=[r,n],r},useReducer:function(e,n,t){var r=He();if(t!==void 0){var l=t(n);Mt&&(rt(!0),t(n),rt(!1))}else l=n;return r.memoizedState=r.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},r.queue=e,e=e.dispatch=xm.bind(null,G,e),[r.memoizedState,e]},useRef:function(e){var n=He();return e={current:e},n.memoizedState=e},useState:function(e){e=Qa(e);var n=e.queue,t=Jr.bind(null,G,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:Jo,useDeferredValue:function(e){return He().memoizedState=e,e},useTransition:function(){var e=Qa(!1);return e=su.bind(null,G,e.queue,!0,!1),He().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var r=G,l=He();if(V){if(t===void 0)throw Error(m(407));t=t()}else{if(t=n(),oe===null)throw Error(m(349));(J&60)!==0||Ba(r,n,t)}l.memoizedState=t;var i={value:t,getSnapshot:n};return l.queue=i,Ja(Wa.bind(null,r,i,e),[e]),r.flags|=2048,yr(9,Ua.bind(null,r,i,t,n),{destroy:void 0},null),t},useId:function(){var e=He(),n=oe.identifierPrefix;if(V){var t=Qn,r=Hn;t=(r&~(1<<32-an(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=di++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=hm++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},useCacheRefresh:function(){return He().memoizedState=wm.bind(null,G)}};el.useHostTransitionStatus=es,el.useFormState=function(e,n){if(V){var t=oe.formState;if(t!==null){e:{if(V){if(X){n:{for(var r=X,l=qn;r.nodeType!==8;){if(!l){r=null;break n}if(r=wn(r),r===null){r=null;break n}}l=r.data,r=l==="F!"||l==="F"?r:null}if(r){X=wn(r),r=r.data==="F!";break e}}at()}r=!1}r&&(n=t[0])}}return t=He(),t.memoizedState=t.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:n},t.queue=r,t=Jr.bind(null,G,r),r.dispatch=t,r=He(),l={state:n,dispatch:null,action:e,pending:null},r.queue=l,t=ym.bind(null,G,l,t),l.dispatch=t,r.memoizedState=e,[n,t]},el.useOptimistic=function(e){var n=He();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=du.bind(null,G,!0,t),t.dispatch=n,[e,n]};var nl={readContext:Re,use:pi,useCallback:lu,useContext:Re,useEffect:Zo,useImperativeHandle:ru,useInsertionEffect:eu,useLayoutEffect:nu,useMemo:iu,useReducer:Xo,useRef:Za,useState:function(){return Xo(Ft)},useDebugValue:Jo,useDeferredValue:function(e){var n=Ee();return ou(n,de.memoizedState,e)},useTransition:function(){var e=Xo(Ft)[0],n=Ee().memoizedState;return[typeof e=="boolean"?e:Zr(e),n]},useSyncExternalStore:Aa,useId:au};nl.useCacheRefresh=uu,nl.useHostTransitionStatus=es,nl.useFormState=function(e){var n=Ee();return Ka(n,de,e)},nl.useOptimistic=function(e,n){var t=Ee();return Ya(t,de,e,n)};var tl={readContext:Re,use:pi,useCallback:lu,useContext:Re,useEffect:Zo,useImperativeHandle:ru,useInsertionEffect:eu,useLayoutEffect:nu,useMemo:iu,useReducer:Ko,useRef:Za,useState:function(){return Ko(Ft)},useDebugValue:Jo,useDeferredValue:function(e){var n=Ee();return de===null?(n.memoizedState=e,e):ou(n,de.memoizedState,e)},useTransition:function(){var e=Ko(Ft)[0],n=Ee().memoizedState;return[typeof e=="boolean"?e:Zr(e),n]},useSyncExternalStore:Aa,useId:au};tl.useCacheRefresh=uu,tl.useHostTransitionStatus=es,tl.useFormState=function(e){var n=Ee(),t=de;if(t!==null)return Ka(n,t,e);n=n.memoizedState,t=Ee();var r=t.queue.dispatch;return t.memoizedState=e,[n,r]},tl.useOptimistic=function(e,n){var t=Ee();return de!==null?Ya(t,de,e,n):(t.baseState=e,[e,t.queue.dispatch])};function Ze(e,n){if(e&&e.defaultProps){n=E({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function ns(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:E({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var wi={isMounted:function(e){return(e=e._reactInternals)?qt(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=et(e),l=_n(r);l.payload=n,t!=null&&(l.callback=t),n=Yn(e,l,r),n!==null&&(Ae(n,e,r),Wr(n,e,r))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=et(e),l=_n(r);l.tag=1,l.payload=n,t!=null&&(l.callback=t),n=Yn(e,l,r),n!==null&&(Ae(n,e,r),Wr(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=et(e),r=_n(t);r.tag=2,n!=null&&(r.callback=n),n=Yn(e,r,t),n!==null&&(Ae(n,e,t),Wr(n,e,t))}};function pu(e,n,t,r,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):n.prototype&&n.prototype.isPureReactComponent?!Qr(t,r)||!Qr(l,i):!0}function hu(e,n,t){var r=!1,l=st,i=n.contextType;return typeof i=="object"&&i!==null?i=Re(i):(l=$e(n)?ct:Pe.current,r=n.contextTypes,i=(r=r!=null)?_t(e,l):st),n=new n(t,i),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=wi,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),n}function gu(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&wi.enqueueReplaceState(n,n.state,null)}function ts(e,n,t,r){var l=e.stateNode;l.props=t,l.state=e.memoizedState,l.refs={},ti(e);var i=n.contextType;typeof i=="object"&&i!==null?l.context=Re(i):(i=$e(n)?ct:Pe.current,l.context=_t(e,i)),l.state=e.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(ns(e,n,i,t),l.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(n=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),n!==l.state&&wi.enqueueReplaceState(l,l.state,null),Hr(e,t,l,r),Vr(),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}var yu=new WeakMap;function vr(e,n){if(typeof e=="object"&&e!==null){var t=yu.get(e);typeof t!="string"&&(t=Gc(n),yu.set(e,t))}else t=Gc(n);return{value:e,source:n,stack:t,digest:null}}function vu(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function rs(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}function wu(e,n,t){t=_n(t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Oi||(Oi=!0,Cs=r),rs(e,n)},t}function xu(e,n,t){t=_n(t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=n.value;t.payload=function(){return r(l)},t.callback=function(){rs(e,n)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){rs(e,n),typeof r!="function"&&(vt===null?vt=new Set([this]):vt.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})}),t}function ku(e,n,t,r,l){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=_n(2),n.tag=2,Yn(t,n,2))),t.lanes|=2),e):(e.flags|=65536,e.lanes=l,e)}function km(e,n,t,r,l){if(t.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){var i=t.tag;if((t.mode&1)!==0||i!==0&&i!==11&&i!==15||((i=t.alternate)?(t.updateQueue=i.updateQueue,t.memoizedState=i.memoizedState,t.lanes=i.lanes):(t.updateQueue=null,t.memoizedState=null)),i=Pn.current,i!==null){switch(i.tag){case 13:return t.mode&1&&(bn===null?Os():i.alternate===null&&je===0&&(je=3)),i.flags&=-257,ku(i,n,t,e,l),r===Bo?i.flags|=16384:(n=i.updateQueue,n===null?i.updateQueue=new Set([r]):n.add(r),i.mode&1&&Ds(e,r,l)),!1;case 22:if(i.mode&1)return i.flags|=65536,r===Bo?i.flags|=16384:(n=i.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([r]):t.add(r)),Ds(e,r,l)),!1}throw Error(m(435,i.tag))}if(e.tag===1)return Ds(e,r,l),Os(),!1;r=Error(m(426))}if(V&&t.mode&1&&(i=Pn.current,i!==null))return(i.flags&65536)===0&&(i.flags|=256),ku(i,n,t,e,l),Ro(vr(r,t)),!1;if(e=r=vr(r,t),je!==4&&(je=2),ul===null?ul=[e]:ul.push(e),n===null)return!0;e=n;do{switch(e.tag){case 3:return e.flags|=65536,l&=-l,e.lanes|=l,l=wu(e,r,l),Ca(e,l),!1;case 1:if(n=r,t=e.type,i=e.stateNode,(e.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(vt===null||!vt.has(i))))return e.flags|=65536,l&=-l,e.lanes|=l,l=xu(e,n,l),Ca(e,l),!1}e=e.return}while(e!==null);return!1}var jm=D.ReactCurrentOwner,ju=Error(m(461)),be=!1;function Le(e,n,t,r){n.child=e===null?Da(n,null,t,r):Ot(n,e.child,t,r)}function Su(e,n,t,r,l){t=t.render;var i=n.ref;return Gn(n,l),r=fi(e,n,t,r,i,l),t=mi(),e!==null&&!be?(Ho(e,n,l),Rn(e,n,l)):(V&&t&&Xl(n),n.flags|=1,Le(e,n,r,l),n.child)}function zu(e,n,t,r,l){if(e===null){var i=t.type;return typeof i=="function"&&!$s(i)&&i.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=i,Eu(e,n,i,r,l)):(e=Fi(t.type,null,r,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,(e.lanes&l)===0){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:Qr,t(o,r)&&e.ref===n.ref)return Rn(e,n,l)}return n.flags|=1,e=wt(i,r),e.ref=n.ref,e.return=n,n.child=e}function Eu(e,n,t,r,l){if(e!==null){var i=e.memoizedProps;if(Qr(i,r)&&e.ref===n.ref)if(be=!1,n.pendingProps=r=i,(e.lanes&l)!==0)(e.flags&131072)!==0&&(be=!0);else return n.lanes=e.lanes,Rn(e,n,l)}return ls(e,n,t,r,l)}function Nu(e,n,t){var r=n.pendingProps,l=r.children,i=(n.stateNode._pendingVisibility&2)!==0,o=e!==null?e.memoizedState:null;if(rl(e,n),r.mode==="hidden"||i){if((n.flags&128)!==0){if(t=o!==null?o.baseLanes|t:t,e!==null){for(r=n.child=e.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;n.childLanes=l&~t}else n.childLanes=0,n.child=null;return Lu(e,n,t)}if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&il(n,null),ci(),Wo(n);else if((t&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&il(n,o!==null?o.cachePool:null),o!==null?Ma(n,o):ci(),Wo(n);else return n.lanes=n.childLanes=536870912,Lu(e,n,o!==null?o.baseLanes|t:t)}else o!==null?(il(n,o.cachePool),Ma(n,o),mt(),n.memoizedState=null):(e!==null&&il(n,null),ci(),mt());return Le(e,n,l,t),n.child}function Lu(e,n,t){var r=hs();return r=r===null?null:{parent:xe._currentValue,pool:r},n.memoizedState={baseLanes:t,cachePool:r},e!==null&&il(n,null),ci(),Wo(n),null}function rl(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function ls(e,n,t,r,l){var i=$e(t)?ct:Pe.current;return i=_t(n,i),Gn(n,l),t=fi(e,n,t,r,i,l),r=mi(),e!==null&&!be?(Ho(e,n,l),Rn(e,n,l)):(V&&r&&Xl(n),n.flags|=1,Le(e,n,t,l),n.child)}function Cu(e,n,t,r,l,i){return Gn(n,i),t=$a(n,r,t,l),Fa(),r=mi(),e!==null&&!be?(Ho(e,n,i),Rn(e,n,i)):(V&&r&&Xl(n),n.flags|=1,Le(e,n,t,i),n.child)}function qu(e,n,t,r,l){if($e(t)){var i=!0;Hl(n)}else i=!1;if(Gn(n,l),n.stateNode===null)ki(e,n),hu(n,t,r),ts(n,t,r,l),r=!0;else if(e===null){var o=n.stateNode,s=n.memoizedProps;o.props=s;var a=o.context,p=t.contextType;typeof p=="object"&&p!==null?p=Re(p):(p=$e(t)?ct:Pe.current,p=_t(n,p));var w=t.getDerivedStateFromProps,j=typeof w=="function"||typeof o.getSnapshotBeforeUpdate=="function";j||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==r||a!==p)&&gu(n,o,r,p),dt=!1;var g=n.memoizedState;o.state=g,Hr(n,r,o,l),Vr(),a=n.memoizedState,s!==r||g!==a||Ve.current||dt?(typeof w=="function"&&(ns(n,t,w,r),a=n.memoizedState),(s=dt||pu(n,t,s,r,g,a,p))?(j||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(n.flags|=4194308)):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=a),o.props=r,o.state=a,o.context=p,r=s):(typeof o.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{o=n.stateNode,$o(e,n),s=n.memoizedProps,p=n.type===n.elementType?s:Ze(n.type,s),o.props=p,j=n.pendingProps,g=o.context,a=t.contextType,typeof a=="object"&&a!==null?a=Re(a):(a=$e(t)?ct:Pe.current,a=_t(n,a));var y=t.getDerivedStateFromProps;(w=typeof y=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==j||g!==a)&&gu(n,o,r,a),dt=!1,g=n.memoizedState,o.state=g,Hr(n,r,o,l),Vr();var q=n.memoizedState;s!==j||g!==q||Ve.current||dt?(typeof y=="function"&&(ns(n,t,y,r),q=n.memoizedState),(p=dt||pu(n,t,p,r,g,q,a)||!1)?(w||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,q,a),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,q,a)),typeof o.componentDidUpdate=="function"&&(n.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=q),o.props=r,o.state=q,o.context=a,r=p):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),r=!1)}return is(e,n,t,r,i,l)}function is(e,n,t,r,l,i){rl(e,n);var o=(n.flags&128)!==0;if(!r&&!o)return l&&ya(n,t,!1),Rn(e,n,i);r=n.stateNode,jm.current=n;var s=o&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&o?(n.child=Ot(n,e.child,null,i),n.child=Ot(n,null,s,i)):Le(e,n,s,i),n.memoizedState=r.state,l&&ya(n,t,!0),n.child}function _u(e){var n=e.stateNode;n.pendingContext?ha(e,n.pendingContext,n.pendingContext!==n.context):n.context&&ha(e,n.context,!1),Cn(e,n.containerInfo)}function Pu(e,n,t,r,l){return ir(),Ro(l),n.flags|=256,Le(e,n,t,r),n.child}var os={dehydrated:null,treeContext:null,retryLane:0};function ss(e){return{baseLanes:e,cachePool:Mu()}}function cs(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=Qe),e}function bu(e,n,t){var r=n.pendingProps,l=!1,i=(n.flags&128)!==0,o;if((o=i)||(o=e!==null&&e.memoizedState===null?!1:(Se.current&2)!==0),o&&(l=!0,n.flags&=-129),o=(n.flags&32)!==0,n.flags&=-33,e===null){if(V){if(l?ft(n):mt(),V){var s=i=X;if(!s)Rt(n)&&at(),lr(ne,n),V=!1,ne=n,X=i;else if(!ka(n,s)){Rt(n)&&at(),X=wn(s);var a=ne;X&&ka(n,X)?Gl(a,s):(lr(ne,n),V=!1,ne=n,X=i)}}if(i=n.memoizedState,i!==null&&(i=i.dehydrated,i!==null))return(n.mode&1)===0?n.lanes=2:i.data==="$!"?n.lanes=16:n.lanes=536870912,null;Tt(n)}return i=r.children,r=r.fallback,l?(mt(),l=n.mode,s=n.child,i={mode:"hidden",children:i},(l&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=i):s=$i(i,l,0,null),r=Ht(r,l,t,null),s.return=n,r.return=n,s.sibling=r,n.child=s,l=n.child,l.memoizedState=ss(t),l.childLanes=cs(e,o,t),n.memoizedState=os,r):(ft(n),as(n,i))}if(s=e.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return Sm(e,n,i,o,r,a,s,t);if(l){mt(),l=r.fallback,i=n.mode,s=e.child,a=s.sibling;var p={mode:"hidden",children:r.children};return(i&1)===0&&n.child!==s?(r=n.child,r.childLanes=0,r.pendingProps=p,n.deletions=null):(r=wt(s,p),r.subtreeFlags=s.subtreeFlags&31457280),a!==null?l=wt(a,l):(l=Ht(l,i,t,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,r=l,l=n.child,i=e.child.memoizedState,i===null?i=ss(t):(s=i.cachePool,s!==null?(a=xe._currentValue,s=s.parent!==a?{parent:a,pool:a}:s):s=Mu(),i={baseLanes:i.baseLanes|t,cachePool:s}),l.memoizedState=i,l.childLanes=cs(e,o,t),n.memoizedState=os,r}return ft(n),o=e.child,e=o.sibling,o=wt(o,{mode:"visible",children:r.children}),(n.mode&1)===0&&(o.lanes=t),o.return=n,o.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=o,n.memoizedState=null,o}function as(e,n){return n=$i({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function xi(e,n,t,r){return r!==null&&Ro(r),Ot(n,e.child,null,t),e=as(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Sm(e,n,t,r,l,i,o,s){if(t)return n.flags&256?(ft(n),n.flags&=-257,i=vu(Error(m(422))),xi(e,n,s,i)):n.memoizedState!==null?(mt(),n.child=e.child,n.flags|=128,null):(mt(),i=l.fallback,o=n.mode,l=$i({mode:"visible",children:l.children},o,0,null),i=Ht(i,o,s,null),i.flags|=2,l.return=n,i.return=n,l.sibling=i,n.child=l,(n.mode&1)!==0&&Ot(n,e.child,null,s),o=n.child,o.memoizedState=ss(s),o.childLanes=cs(e,r,s),n.memoizedState=os,i);if(ft(n),(n.mode&1)===0)return xi(e,n,s,null);if(i.data==="$!"){if(i=i.nextSibling&&i.nextSibling.dataset,i)var a=i.dgst;return i=a,r=Error(m(419)),r.digest=i,i=vu(r,i,void 0),xi(e,n,s,i)}if(r=(s&e.childLanes)!==0,be||r){if(r=oe,r!==null){if(l=s&-s,(l&42)!==0)l=1;else switch(l){case 2:l=1;break;case 8:l=4;break;case 32:l=16;break;case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:l=64;break;case 268435456:l=134217728;break;default:l=0}if(l=(l&(r.suspendedLanes|s))!==0?0:l,l!==0&&l!==o.retryLane)throw o.retryLane=l,ut(e,l),Ae(r,e,l),ju}return i.data!=="$?"&&Os(),xi(e,n,s,null)}return i.data==="$?"?(n.flags|=128,n.child=e.child,n=Hm.bind(null,e),i._reactRetry=n,null):(e=o.treeContext,X=Pl(i.nextSibling),ne=n,V=!0,zn=null,qn=!1,e!==null&&(mn[pn++]=Hn,mn[pn++]=Qn,mn[pn++]=Pt,Hn=e.id,Qn=e.overflow,Pt=n),n=as(n,l.children),n.flags|=4096,n)}function Ru(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),ms(e.return,n,t)}function us(e,n,t,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:l}:(i.isBackwards=n,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=t,i.tailMode=l)}function Iu(e,n,t){var r=n.pendingProps,l=r.revealOrder,i=r.tail;if(Le(e,n,r.children,t),r=Se.current,(r&2)!==0)r=r&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ru(e,t,n);else if(e.tag===19)Ru(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(_(Se,r),(n.mode&1)===0)n.memoizedState=null;else switch(l){case"forwards":for(t=n.child,l=null;t!==null;)e=t.alternate,e!==null&&ai(e)===null&&(l=t),t=t.sibling;t=l,t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null),us(n,!1,l,t,i);break;case"backwards":for(t=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&ai(e)===null){n.child=l;break}e=l.sibling,l.sibling=t,t=l,l=e}us(n,!0,t,null,i);break;case"together":us(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function ki(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Rn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),yt|=n.lanes,(t&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(m(153));if(n.child!==null){for(e=n.child,t=wt(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=wt(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function zm(e,n,t){switch(n.tag){case 3:_u(n),ht(n,xe,e.memoizedState.cache),ir();break;case 27:case 5:jn(n);break;case 1:$e(n.type)&&Hl(n);break;case 4:Cn(n,n.stateNode.containerInfo);break;case 10:ht(n,n.type._context,n.memoizedProps.value);break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(ft(n),n.flags|=128,null):(t&n.child.childLanes)!==0?bu(e,n,t):(ft(n),e=Rn(e,n,t),e!==null?e.sibling:null);ft(n);break;case 19:if(r=(t&n.childLanes)!==0,(e.flags&128)!==0){if(r)return Iu(e,n,t);n.flags|=128}var l=n.memoizedState;if(l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),_(Se,Se.current),r)break;return null;case 22:case 23:return n.lanes=0,Nu(e,n,t);case 24:ht(n,xe,e.memoizedState.cache)}return Rn(e,n,t)}var ds=pe(null),ji=null,wr=null,fs=null;function Si(){fs=wr=ji=null}function ht(e,n,t){_(ds,n._currentValue),n._currentValue=t}function Xn(e){e._currentValue=ds.current,b(ds)}function ms(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function zi(e,n,t){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var l=r.dependencies;if(l!==null)for(var i=r.child,o=l.firstContext;o!==null;){if(o.context===n){if(r.tag===1){o=_n(t&-t),o.tag=2;var s=r.updateQueue;if(s!==null){s=s.shared;var a=s.pending;a===null?o.next=o:(o.next=a.next,a.next=o),s.pending=o}}r.lanes|=t,o=r.alternate,o!==null&&(o.lanes|=t),ms(r.return,t,e),l.lanes|=t;break}o=o.next}else if(r.tag===10)i=r.type===e.type?null:r.child;else if(r.tag===18){if(i=r.return,i===null)throw Error(m(341));i.lanes|=t,l=i.alternate,l!==null&&(l.lanes|=t),ms(i,t,e),i=r.sibling}else i=r.child;if(i!==null)i.return=r;else for(i=r;i!==null;){if(i===e){i=null;break}if(r=i.sibling,r!==null){r.return=i.return,i=r;break}i=i.return}r=i}}function Gn(e,n){ji=e,fs=wr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(be=!0),e.firstContext=null)}function Re(e){return Ou(ji,e)}function Ei(e,n,t){return ji===null&&Gn(e,t),Ou(e,n)}function Ou(e,n){var t=n._currentValue;if(fs!==n)if(n={context:n,memoizedValue:t,next:null},wr===null){if(e===null)throw Error(m(308));wr=n,e.dependencies={lanes:0,firstContext:n}}else wr=wr.next=n;return t}var Em=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},Nm=z.unstable_scheduleCallback,Lm=z.unstable_NormalPriority,xe={$$typeof:Te,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ps(){return{controller:new Em,data:new Map,refCount:0}}function ll(e){e.refCount--,e.refCount===0&&Nm(Lm,function(){e.controller.abort()})}var Cm=D.ReactCurrentBatchConfig;function Tu(){var e=Cm.transition;return e!==null&&e._callbacks.add(qm),e}function qm(e,n){fm(e,n)}function Du(e,n){e._callbacks.forEach(function(t){return t(e,n)})}var $t=pe(null);function hs(){var e=$t.current;return e!==null?e:oe.pooledCache}function il(e,n){n===null?_($t,$t.current):_($t,n.pool)}function Mu(){var e=hs();return e===null?null:{parent:xe._currentValue,pool:e}}function In(e){e.flags|=4}function Fu(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,(J&42)===0&&(n=!(n.type==="stylesheet"&&(n.state.loading&3)===0),!n))if(cd())e.flags|=8192;else throw Yr=Bo,Pa}function Ni(e,n){n!==null?e.flags|=4:e.flags&16384&&(n=e.tag!==22?Ac():536870912,e.lanes|=n)}function ol(e,n){if(!V)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ge(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags&31457280,r|=l.flags&31457280,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function _m(e,n,t){var r=n.pendingProps;switch(bo(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ge(n),null;case 1:return $e(n.type)&&Vl(),ge(n),null;case 3:return t=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Xn(xe),Xe(),b(Ve),b(Pe),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Br(n)?In(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,zn!==null&&(bs(zn),zn=null))),ge(n),null;case 26:if(t=n.memoizedState,e===null)In(n),t!==null?(ge(n),Fu(n,t)):(ge(n),n.flags&=-16777217);else{var l=e.memoizedState;t!==l&&In(n),t!==null?(ge(n),t===l?n.flags&=-16777217:Fu(n,t)):(e.memoizedProps!==r&&In(n),ge(n),n.flags&=-16777217)}return null;case 27:if(Ue(n),t=T.current,l=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&In(n);else{if(!r){if(n.stateNode===null)throw Error(m(166));return ge(n),null}e=S.current,Br(n)?mf(n.stateNode,n.type,n.memoizedProps,e,n):(e=hf(l,r,t),n.stateNode=e,In(n))}return ge(n),null;case 5:if(Ue(n),t=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&In(n);else{if(!r){if(n.stateNode===null)throw Error(m(166));return ge(n),null}if(e=S.current,Br(n))mf(n.stateNode,n.type,n.memoizedProps,e,n);else{switch(l=io(T.current),e){case 1:e=l.createElementNS("http://www.w3.org/2000/svg",t);break;case 2:e=l.createElementNS("http://www.w3.org/1998/Math/MathML",t);break;default:switch(t){case"svg":e=l.createElementNS("http://www.w3.org/2000/svg",t);break;case"math":e=l.createElementNS("http://www.w3.org/1998/Math/MathML",t);break;case"script":e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof r.is=="string"?l.createElement("select",{is:r.is}):l.createElement("select"),r.multiple?e.multiple=!0:r.size&&(e.size=r.size);break;default:e=typeof r.is=="string"?l.createElement(t,{is:r.is}):l.createElement(t)}}e[De]=n,e[it]=r;e:for(l=n.child;l!==null;){if(l.tag===5||l.tag===6)e.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===n)break e;for(;l.sibling===null;){if(l.return===null||l.return===n)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}n.stateNode=e;e:switch(Ie(e,t,r),t){case"button":case"input":case"select":case"textarea":e=!!r.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&In(n)}}return ge(n),n.flags&=-16777217,null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&In(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(m(166));if(e=T.current,Br(n)){e:{if(e=n.stateNode,t=n.memoizedProps,e[De]=n,(r=e.nodeValue!==t)&&(l=ne,l!==null))switch(l.tag){case 3:if(l=(l.mode&1)!==0,mc(e.nodeValue,t,l),l){e=!1;break e}break;case 27:case 5:var i=(l.mode&1)!==0;if(l.memoizedProps.suppressHydrationWarning!==!0&&mc(e.nodeValue,t,i),i){e=!1;break e}}e=r}e&&In(n)}else e=io(e).createTextNode(r),e[De]=n,n.stateNode=e}return ge(n),null;case 13:if(Tt(n),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(V&&X!==null&&(n.mode&1)!==0&&(n.flags&128)===0)Sa(),ir(),n.flags|=384,l=!1;else if(l=Br(n),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(m(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(m(317));l[De]=n}else ir(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ge(n),l=!1}else zn!==null&&(bs(zn),zn=null),l=!0;if(!l)return n.flags&256?n:null}return(n.flags&128)!==0?(n.lanes=t,n):(t=r!==null,e=e!==null&&e.memoizedState!==null,t&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),i=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(i=r.memoizedState.cachePool.pool),i!==l&&(r.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),Ni(n,n.updateQueue),ge(n),null);case 4:return Xe(),e===null&&ql(n.stateNode.containerInfo),ge(n),null;case 10:return Xn(n.type._context),ge(n),null;case 17:return $e(n.type)&&Vl(),ge(n),null;case 19:if(b(Se),l=n.memoizedState,l===null)return ge(n),null;if(r=(n.flags&128)!==0,i=l.rendering,i===null)if(r)ol(l,!1);else{if(je!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(i=ai(e),i!==null){for(n.flags|=128,ol(l,!1),e=i.updateQueue,n.updateQueue=e,Ni(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)gd(t,e),t=t.sibling;return _(Se,Se.current&1|2),n.child}e=e.sibling}l.tail!==null&&R()>Nr&&(n.flags|=128,r=!0,ol(l,!1),n.lanes=4194304)}else{if(!r)if(e=ai(i),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,Ni(n,e),ol(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!V)return ge(n),null}else 2*R()-l.renderingStartTime>Nr&&t!==536870912&&(n.flags|=128,r=!0,ol(l,!1),n.lanes=4194304);l.isBackwards?(i.sibling=n.child,n.child=i):(e=l.last,e!==null?e.sibling=i:n.child=i,l.last=i)}return l.tail!==null?(n=l.tail,l.rendering=n,l.tail=n.sibling,l.renderingStartTime=R(),n.sibling=null,e=Se.current,_(Se,r?e&1|2:e&1),n):(ge(n),null);case 22:case 23:return Tt(n),Uo(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r&&(n.mode&1)!==0?(t&536870912)!==0&&(n.flags&128)===0&&(ge(n),n.subtreeFlags&6&&(n.flags|=8192)):ge(n),t=n.updateQueue,t!==null&&Ni(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==t&&(n.flags|=2048),e!==null&&b($t),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),Xn(xe),ge(n),null;case 25:return null}throw Error(m(156,n.tag))}function Pm(e,n){switch(bo(n),n.tag){case 1:return $e(n.type)&&Vl(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Xn(xe),Xe(),b(Ve),b(Pe),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Ue(n),null;case 13:if(Tt(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(m(340));ir()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return b(Se),null;case 4:return Xe(),null;case 10:return Xn(n.type._context),null;case 22:case 23:return Tt(n),Uo(),e!==null&&b($t),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Xn(xe),null;case 25:return null;default:return null}}function $u(e,n){switch(bo(n),n.tag){case 1:e=n.type.childContextTypes,e!=null&&Vl();break;case 3:Xn(xe),Xe(),b(Ve),b(Pe);break;case 26:case 27:case 5:Ue(n);break;case 4:Xe();break;case 13:Tt(n);break;case 19:b(Se);break;case 10:Xn(n.type._context);break;case 22:case 23:Tt(n),Uo(),e!==null&&b($t);break;case 24:Xn(xe)}}function bm(e,n,t){var r=Array.prototype.slice.call(arguments,3);try{n.apply(t,r)}catch(l){this.onError(l)}}var sl=!1,Li=null,Ci=!1,gs=null,Rm={onError:function(e){sl=!0,Li=e}};function Im(e,n,t,r,l,i,o,s,a){sl=!1,Li=null,bm.apply(Rm,arguments)}function Om(e,n,t,r,l,i,o,s,a){if(Im.apply(this,arguments),sl){if(sl){var p=Li;sl=!1,Li=null}else throw Error(m(198));Ci||(Ci=!0,gs=p)}}var Kn=!1,Me=!1,Au=typeof WeakSet=="function"?WeakSet:Set,Ce=null;function At(e,n){try{var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 26:case 27:case 5:var l=r;break;default:l=r}typeof t=="function"?e.refCleanup=t(l):t.current=l}}catch(i){ae(e,n,i)}}function Je(e,n){var t=e.ref,r=e.refCleanup;if(t!==null)if(typeof r=="function")try{r()}catch(l){ae(e,n,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(l){ae(e,n,l)}else t.current=null}function ys(e,n,t){try{t()}catch(r){ae(e,n,r)}}var Bu=!1;function Tm(e,n){if(hc=Gi,e=Hd(),ic(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{t.nodeType,i.nodeType}catch{t=null;break e}var o=0,s=-1,a=-1,p=0,w=0,j=e,g=null;n:for(;;){for(var y;j!==t||l!==0&&j.nodeType!==3||(s=o+l),j!==i||r!==0&&j.nodeType!==3||(a=o+r),j.nodeType===3&&(o+=j.nodeValue.length),(y=j.firstChild)!==null;)g=j,j=y;for(;;){if(j===e)break n;if(g===t&&++p===l&&(s=o),g===i&&++w===r&&(a=o),(y=j.nextSibling)!==null)break;j=g,g=j.parentNode}j=y}t=s===-1||a===-1?null:{start:s,end:a}}else t=null}t=t||{start:0,end:0}}else t=null;for(gc={focusedElem:e,selectionRange:t},Gi=!1,Ce=n;Ce!==null;)if(n=Ce,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,Ce=e;else for(;Ce!==null;){n=Ce;try{var q=n.alternate,$=n.flags;switch(n.tag){case 0:break;case 11:case 15:break;case 1:if(($&1024)!==0&&q!==null){var me=q.memoizedProps,f=q.memoizedState,u=n.stateNode,h=u.getSnapshotBeforeUpdate(n.elementType===n.type?me:Ze(n.type,me),f);u.__reactInternalSnapshotBeforeUpdate=h}break;case 3:($&1024)!==0&&ff(n.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(($&1024)!==0)throw Error(m(163))}}catch(k){ae(n,n.return,k)}if(e=n.sibling,e!==null){e.return=n.return,Ce=e;break}Ce=n.return}return q=Bu,Bu=!1,q}function xr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.inst,o=i.destroy;o!==void 0&&(i.destroy=void 0,ys(n,t,o))}l=l.next}while(l!==r)}}function vs(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create,l=t.inst;r=r(),l.destroy=r}t=t.next}while(t!==n)}}function Uu(e,n){try{vs(n,e)}catch(t){ae(e,e.return,t)}}function Wu(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{_a(n,t)}catch(r){ae(e,e.return,r)}}}function Vu(e){var n=e.type,t=e.memoizedProps,r=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&r.focus();break e;case"img":t.src&&(r.src=t.src)}}catch(l){ae(e,e.return,l)}}function Hu(e,n,t){var r=t.flags;switch(t.tag){case 0:case 11:case 15:Tn(e,t),r&4&&Uu(t,5);break;case 1:if(Tn(e,t),r&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(s){ae(t,t.return,s)}else{var l=t.elementType===t.type?n.memoizedProps:Ze(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(l,n,e.__reactInternalSnapshotBeforeUpdate)}catch(s){ae(t,t.return,s)}}r&64&&Wu(t),r&512&&At(t,t.return);break;case 3:if(Tn(e,t),r&64&&(r=t.updateQueue,r!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{_a(r,e)}catch(s){ae(t,t.return,s)}}break;case 26:Tn(e,t),r&512&&At(t,t.return);break;case 27:case 5:Tn(e,t),n===null&&r&4&&Vu(t),r&512&&At(t,t.return);break;case 12:Tn(e,t);break;case 13:Tn(e,t),r&4&&Gu(e,t);break;case 22:if((t.mode&1)!==0){if(l=t.memoizedState!==null||Kn,!l){n=n!==null&&n.memoizedState!==null||Me;var i=Kn,o=Me;Kn=l,(Me=n)&&!o?gt(e,t,(t.subtreeFlags&8772)!==0):Tn(e,t),Kn=i,Me=o}}else Tn(e,t);r&512&&(t.memoizedProps.mode==="manual"?At(t,t.return):Je(t,t.return));break;default:Tn(e,t)}}function Qu(e){var n=e.alternate;n!==null&&(e.alternate=null,Qu(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ko(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Yu(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27||e.tag===4}function ws(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Yu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==27&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function xs(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=lo));else if(r!==4&&r!==27&&(e=e.child,e!==null))for(xs(e,n,t),e=e.sibling;e!==null;)xs(e,n,t),e=e.sibling}function qi(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&r!==27&&(e=e.child,e!==null))for(qi(e,n,t),e=e.sibling;e!==null;)qi(e,n,t),e=e.sibling}var ke=null,en=!1;function On(e,n,t){for(t=t.child;t!==null;)Xu(e,n,t),t=t.sibling}function Xu(e,n,t){if(Ge&&typeof Ge.onCommitFiberUnmount=="function")try{Ge.onCommitFiberUnmount(Dr,t)}catch{}switch(t.tag){case 26:Me||Je(t,n),On(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Me||Je(t,n);var r=ke,l=en;for(ke=t.stateNode,On(e,n,t),t=t.stateNode,e=t.attributes;e.length;)t.removeAttributeNode(e[0]);ko(t),ke=r,en=l;break;case 5:Me||Je(t,n);case 6:r=ke,l=en,ke=null,On(e,n,t),ke=r,en=l,ke!==null&&(en?(e=ke,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):ke.removeChild(t.stateNode));break;case 18:ke!==null&&(en?(e=ke,t=t.stateNode,e.nodeType===8?wc(e.parentNode,t):e.nodeType===1&&wc(e,t),Sl(e)):wc(ke,t.stateNode));break;case 4:r=ke,l=en,ke=t.stateNode.containerInfo,en=!0,On(e,n,t),ke=r,en=l;break;case 0:case 11:case 14:case 15:if(!Me&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l.tag,o=l.inst,s=o.destroy;s!==void 0&&((i&2)!==0||(i&4)!==0)&&(o.destroy=void 0,ys(t,n,s)),l=l.next}while(l!==r)}On(e,n,t);break;case 1:if(!Me&&(Je(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(a){ae(t,n,a)}On(e,n,t);break;case 21:On(e,n,t);break;case 22:Je(t,n),t.mode&1?(Me=(r=Me)||t.memoizedState!==null,On(e,n,t),Me=r):On(e,n,t);break;default:On(e,n,t)}}function Gu(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Sl(e)}catch(t){ae(n,n.return,t)}}function Dm(e){switch(e.tag){case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Au),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Au),n;default:throw Error(m(435,e.tag))}}function ks(e,n){var t=Dm(e);n.forEach(function(r){var l=Qm.bind(null,e,r);t.has(r)||(t.add(r),r.then(l,l))})}function gn(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var l=t[r];try{var i=e,o=n,s=o;e:for(;s!==null;){switch(s.tag){case 27:case 5:ke=s.stateNode,en=!1;break e;case 3:ke=s.stateNode.containerInfo,en=!0;break e;case 4:ke=s.stateNode.containerInfo,en=!0;break e}s=s.return}if(ke===null)throw Error(m(160));Xu(i,o,l),ke=null,en=!1;var a=l.alternate;a!==null&&(a.return=null),l.return=null}catch(p){ae(l,n,p)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Ku(n,e),n=n.sibling}var En=null;function Ku(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(gn(n,e),Nn(e),r&4){try{xr(3,e,e.return),vs(3,e)}catch(y){ae(e,e.return,y)}try{xr(5,e,e.return)}catch(y){ae(e,e.return,y)}}break;case 1:gn(n,e),Nn(e),r&512&&t!==null&&Je(t,t.return),r&64&&Kn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?t:r.concat(t))));break;case 26:var l=En;if(gn(n,e),Nn(e),r&512&&t!==null&&Je(t,t.return),r&4){if(n=t!==null?t.memoizedState:null,r=e.memoizedState,t===null)if(r===null)if(e.stateNode===null){e:{t=e.type,r=e.memoizedProps,n=l.ownerDocument||l;n:switch(t){case"title":l=n.getElementsByTagName("title")[0],(!l||l[Fr]||l[De]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=n.createElement(t),n.head.insertBefore(l,n.querySelector("head > title"))),Ie(l,t,r),l[De]=e,Ne(l),t=l;break e;case"link":var i=xf("link","href",n).get(t+(r.href||""));if(i){for(var o=0;o<i.length;o++)if(l=i[o],l.getAttribute("href")===(r.href==null?null:r.href)&&l.getAttribute("rel")===(r.rel==null?null:r.rel)&&l.getAttribute("title")===(r.title==null?null:r.title)&&l.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){i.splice(o,1);break n}}l=n.createElement(t),Ie(l,t,r),n.head.appendChild(l);break;case"meta":if(i=xf("meta","content",n).get(t+(r.content||""))){for(o=0;o<i.length;o++)if(l=i[o],l.getAttribute("content")===(r.content==null?null:""+r.content)&&l.getAttribute("name")===(r.name==null?null:r.name)&&l.getAttribute("property")===(r.property==null?null:r.property)&&l.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&l.getAttribute("charset")===(r.charSet==null?null:r.charSet)){i.splice(o,1);break n}}l=n.createElement(t),Ie(l,t,r),n.head.appendChild(l);break;default:throw Error(m(468,t))}l[De]=e,Ne(l),t=l}e.stateNode=t}else kf(l,e.type,e.stateNode);else e.stateNode=wf(l,r,e.memoizedProps);else if(n!==r)n===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):n.count--,r===null?kf(l,e.type,e.stateNode):wf(l,r,e.memoizedProps);else if(r===null&&e.stateNode!==null){e.updateQueue=null;try{var s=e.stateNode,a=e.memoizedProps;sf(s,e.type,t.memoizedProps,a),s[it]=a}catch(y){ae(e,e.return,y)}}}break;case 27:if(r&4&&e.alternate===null){for(l=e.stateNode,i=e.memoizedProps,o=l.firstChild;o;){var p=o.nextSibling,w=o.nodeName;o[Fr]||w==="HEAD"||w==="BODY"||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&o.rel.toLowerCase()==="stylesheet"||l.removeChild(o),o=p}for(o=e.type,p=l.attributes;p.length;)l.removeAttributeNode(p[0]);Ie(l,o,i),l[De]=e,l[it]=i}case 5:if(gn(n,e),Nn(e),r&512&&t!==null&&Je(t,t.return),e.flags&32){n=e.stateNode;try{Jt(n,"")}catch(y){ae(e,e.return,y)}}if(r&4&&(r=e.stateNode,r!=null)){n=e.memoizedProps,t=t!==null?t.memoizedProps:n,l=e.type,e.updateQueue=null;try{sf(r,l,t,n),r[it]=n}catch(y){ae(e,e.return,y)}}break;case 6:if(gn(n,e),Nn(e),r&4){if(e.stateNode===null)throw Error(m(162));t=e.stateNode,r=e.memoizedProps;try{t.nodeValue=r}catch(y){ae(e,e.return,y)}}break;case 3:if(co=null,l=En,En=oo(n.containerInfo),gn(n,e),En=l,Nn(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Sl(n.containerInfo)}catch(y){ae(e,e.return,y)}break;case 4:t=En,En=oo(e.stateNode.containerInfo),gn(n,e),Nn(e),En=t;break;case 13:gn(n,e),Nn(e),e.child.flags&8192&&e.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Ls=R()),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ks(e,t)));break;case 22:if(r&512&&t!==null&&Je(t,t.return),s=e.memoizedState!==null,a=t!==null&&t.memoizedState!==null,e.mode&1){var j=Kn,g=Me;Kn=j||s,Me=g||a,gn(n,e),Me=g,Kn=j}else gn(n,e);if(Nn(e),n=e.stateNode,n._current=e,n._visibility&=-3,n._visibility|=n._pendingVisibility&2,r&8192&&(n._visibility=s?n._visibility&-2:n._visibility|1,s&&(n=Kn||Me,t===null||a||n||(e.mode&1)!==0&&kr(e)),e.memoizedProps===null||e.memoizedProps.mode!=="manual"))e:for(t=null,n=e;;){if(n.tag===5||n.tag===26||n.tag===27){if(t===null){t=n;try{l=n.stateNode,s?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(o=n.stateNode,p=n.memoizedProps.style,w=p!=null&&p.hasOwnProperty("display")?p.display:null,o.style.display=w==null||typeof w=="boolean"?"":(""+w).trim())}catch(y){ae(e,e.return,y)}}}else if(n.tag===6){if(t===null)try{n.stateNode.nodeValue=s?"":n.memoizedProps}catch(y){ae(e,e.return,y)}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;t===n&&(t=null),n=n.return}t===n&&(t=null),n.sibling.return=n.return,n=n.sibling}r&4&&(t=e.updateQueue,t!==null&&(r=t.retryQueue,r!==null&&(t.retryQueue=null,ks(e,r))));break;case 19:gn(n,e),Nn(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ks(e,t)));break;case 21:break;default:gn(n,e),Nn(e)}}function Nn(e){var n=e.flags;if(n&2){try{if(e.tag!==27){e:{for(var t=e.return;t!==null;){if(Yu(t)){var r=t;break e}t=t.return}throw Error(m(160))}switch(r.tag){case 27:var l=r.stateNode,i=ws(e);qi(e,i,l);break;case 5:var o=r.stateNode;r.flags&32&&(Jt(o,""),r.flags&=-33);var s=ws(e);qi(e,s,o);break;case 3:case 4:var a=r.stateNode.containerInfo,p=ws(e);xs(e,p,a);break;default:throw Error(m(161))}}}catch(w){ae(e,e.return,w)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Tn(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Hu(e,n.alternate,n),n=n.sibling}function kr(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:xr(4,n,n.return),kr(n);break;case 1:Je(n,n.return);var t=n.stateNode;if(typeof t.componentWillUnmount=="function"){var r=n,l=n.return;try{var i=r;t.props=i.memoizedProps,t.state=i.memoizedState,t.componentWillUnmount()}catch(o){ae(r,l,o)}}kr(n);break;case 26:case 27:case 5:Je(n,n.return),kr(n);break;case 22:Je(n,n.return),n.memoizedState===null&&kr(n);break;default:kr(n)}e=e.sibling}}function gt(e,n,t){for(t=t&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,l=e,i=n,o=i.flags;switch(i.tag){case 0:case 11:case 15:gt(l,i,t),Uu(i,4);break;case 1:if(gt(l,i,t),l=i.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(a){ae(i,i.return,a)}if(r=i.updateQueue,r!==null){var s=r.shared.hiddenCallbacks;if(s!==null)for(r.shared.hiddenCallbacks=null,r=0;r<s.length;r++)qa(s[r],l)}t&&o&64&&Wu(i),At(i,i.return);break;case 26:case 27:case 5:gt(l,i,t),t&&r===null&&o&4&&Vu(i),At(i,i.return);break;case 12:gt(l,i,t);break;case 13:gt(l,i,t),t&&o&4&&Gu(l,i);break;case 22:i.memoizedState===null&&gt(l,i,t),At(i,i.return);break;default:gt(l,i,t)}n=n.sibling}}function Zu(e,n){try{vs(n,e)}catch(t){ae(e,e.return,t)}}function js(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&ll(t))}function Ss(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&ll(e))}function Bt(e,n,t,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Ju(e,n,t,r),n=n.sibling}function Ju(e,n,t,r){var l=n.flags;switch(n.tag){case 0:case 11:case 15:Bt(e,n,t,r),l&2048&&Zu(n,9);break;case 3:Bt(e,n,t,r),l&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&ll(e)));break;case 23:break;case 22:var i=n.stateNode;n.memoizedState!==null?i._visibility&4?Bt(e,n,t,r):n.mode&1?cl(e,n):(i._visibility|=4,Bt(e,n,t,r)):i._visibility&4?Bt(e,n,t,r):(i._visibility|=4,Ut(e,n,t,r,(n.subtreeFlags&10256)!==0)),l&2048&&js(n.alternate,n);break;case 24:Bt(e,n,t,r),l&2048&&Ss(n.alternate,n);break;default:Bt(e,n,t,r)}}function Ut(e,n,t,r,l){for(l=l&&(n.subtreeFlags&10256)!==0,n=n.child;n!==null;){var i=e,o=n,s=t,a=r,p=o.flags;switch(o.tag){case 0:case 11:case 15:Ut(i,o,s,a,l),Zu(o,8);break;case 23:break;case 22:var w=o.stateNode;o.memoizedState!==null?w._visibility&4?Ut(i,o,s,a,l):o.mode&1?cl(i,o):(w._visibility|=4,Ut(i,o,s,a,l)):(w._visibility|=4,Ut(i,o,s,a,l)),l&&p&2048&&js(o.alternate,o);break;case 24:Ut(i,o,s,a,l),l&&p&2048&&Ss(o.alternate,o);break;default:Ut(i,o,s,a,l)}n=n.sibling}}function cl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,r=n,l=r.flags;switch(r.tag){case 22:cl(t,r),l&2048&&js(r.alternate,r);break;case 24:cl(t,r),l&2048&&Ss(r.alternate,r);break;default:cl(t,r)}n=n.sibling}}var al=8192;function jr(e){if(e.subtreeFlags&al)for(e=e.child;e!==null;)ed(e),e=e.sibling}function ed(e){switch(e.tag){case 26:jr(e),e.flags&al&&e.memoizedState!==null&&uh(En,e.memoizedState,e.memoizedProps);break;case 5:jr(e);break;case 3:case 4:var n=En;En=oo(e.stateNode.containerInfo),jr(e),En=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=al,al=16777216,jr(e),al=n):jr(e));break;default:jr(e)}}function nd(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function zs(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var r=n[t];Ce=r,rd(r,e)}nd(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)td(e),e=e.sibling}function td(e){switch(e.tag){case 0:case 11:case 15:zs(e),e.flags&2048&&xr(9,e,e.return);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&4&&(e.return===null||e.return.tag!==13)?(n._visibility&=-5,_i(e)):zs(e);break;default:zs(e)}}function _i(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var r=n[t];Ce=r,rd(r,e)}nd(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:xr(8,n,n.return),_i(n);break;case 22:t=n.stateNode,t._visibility&4&&(t._visibility&=-5,_i(n));break;default:_i(n)}e=e.sibling}}function rd(e,n){for(;Ce!==null;){var t=Ce;switch(t.tag){case 0:case 11:case 15:xr(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var r=t.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ll(t.memoizedState.cache)}if(r=t.child,r!==null)r.return=t,Ce=r;else e:for(t=e;Ce!==null;){r=Ce;var l=r.sibling,i=r.return;if(Qu(r),r===t){Ce=null;break e}if(l!==null){l.return=i,Ce=l;break e}Ce=i}}}var Mm={getCacheSignal:function(){return Re(xe).controller.signal},getCacheForType:function(e){var n=Re(xe),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t}},Fm=typeof WeakMap=="function"?WeakMap:Map,Pi=D.ReactCurrentDispatcher,bi=D.ReactCurrentCache,Ri=D.ReactCurrentOwner,yn=D.ReactCurrentBatchConfig,H=0,oe=null,Q=null,J=0,ye=0,vn=null,Es=!1,Zn=0,je=0,Sr=null,yt=0,zr=0,Ns=0,Qe=0,ul=null,Dn=null,Er=!1,Ii=!1,Ls=0,Nr=1/0,dl=null,Oi=!1,Cs=null,vt=null,Ti=!1,Jn=null,fl=0,qs=0,_s=null,ml=0,Ps=null;function et(e){return(e.mode&1)===0?2:(H&2)!==0&&J!==0?J&-J:Tu()!==null?(e=ar,e!==0?e:Mo()):(e=ue,e!==0||(e=window.event,e=e===void 0?32:_d(e.type)),e)}function Ae(e,n,t){(e===oe&&ye===2||e.cancelPendingCommit!==null)&&(Vt(e,0),Mn(e,J,Qe)),pl(e,t),((H&2)===0||e!==oe)&&(e===oe&&((H&2)===0&&(zr|=t),je===4&&Mn(e,J,Qe)),Ke(e),t===2&&H===0&&(n.mode&1)===0&&(Nr=R()+500,It(!0)))}function ld(e,n){if((H&6)!==0)throw Error(m(327));var t=e.callbackNode;if(Lr()&&e.callbackNode!==t)return null;var r=Al(e,e===oe?J:0);if(r===0)return null;var l=(r&60)===0&&(r&e.expiredLanes)===0&&!n;if(n=l?Bm(e,r):Di(e,r),n!==0){var i=l;do{if(n===6)Mn(e,r,0);else{if(l=e.current.alternate,i&&!$m(l)){n=Di(e,r),i=!1;continue}if(n===2){i=r;var o=Fc(e,i);o!==0&&(r=o,n=id(e,i,o))}if(n===1)throw t=Sr,Vt(e,0),Mn(e,r,0),Ke(e),t;e.finishedWork=l,e.finishedLanes=r;e:{switch(i=e,n){case 0:case 1:throw Error(m(345));case 4:if((r&4194176)===r){Mn(i,r,Qe);break e}break;case 2:case 3:case 5:break;default:throw Error(m(329))}if((r&62914560)===r&&(n=Ls+300-R(),10<n)){if(Mn(i,r,Qe),Al(i,0)!==0)break e;i.timeoutHandle=uf(od.bind(null,i,l,Dn,dl,Er,r,Qe),n);break e}od(i,l,Dn,dl,Er,r,Qe)}}break}while(!0)}return Ke(e),Ea(e,R()),e=e.callbackNode===t?ld.bind(null,e):null,e}function id(e,n,t){var r=ul,l=e.current.memoizedState.isDehydrated;if(l&&(Vt(e,t).flags|=256),t=Di(e,t),t!==2){if(Es&&!l)return e.errorRecoveryDisabledLanes|=n,zr|=n,4;e=Dn,Dn=r,e!==null&&bs(e)}return t}function bs(e){Dn===null?Dn=e:Dn.push.apply(Dn,e)}function od(e,n,t,r,l,i,o){if((i&42)===0&&(Il={stylesheets:null,count:0,unsuspend:ah},ed(n),n=dh(),n!==null)){e.cancelPendingCommit=n(Ts.bind(null,e,t,r,l)),Mn(e,i,o);return}Ts(e,t,r,l,o)}function $m(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var l=t[r],i=l.getSnapshot;l=l.value;try{if(!fn(i(),l))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function pl(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0),H&2?Er=!0:H&4&&(Ii=!0),Ms()}function Mn(e,n,t){n&=~Ns,n&=~zr,e.suspendedLanes|=n,e.pingedLanes&=~n;for(var r=e.expirationTimes,l=n;0<l;){var i=31-an(l),o=1<<i;r[i]=-1,l&=~o}t!==0&&Bc(e,t,n)}function Rs(e,n){var t=H;H|=1;try{return e(n)}finally{H=t,H===0&&(Nr=R()+500,It(!0))}}function Wt(e){Jn!==null&&Jn.tag===0&&(H&6)===0&&Lr();var n=H;H|=1;var t=yn.transition,r=ue;try{if(yn.transition=null,ue=2,e)return e()}finally{ue=r,yn.transition=t,H=n,(H&6)===0&&It(!1)}}function Is(){if(Q!==null){if(ye===0)var e=Q.return;else e=Q,Si(),Qo(e),dr=null,Xr=0,e=Q;for(;e!==null;)$u(e.alternate,e),e=e.return;Q=null}}function Vt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;t!==-1&&(e.timeoutHandle=-1,Yp(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Is(),oe=e,Q=t=wt(e.current,null),J=n,ye=0,vn=null,Es=!1,je=0,Sr=null,Qe=Ns=zr=yt=0,Dn=ul=null,Er=!1,(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var l=31-an(r),i=1<<l;n|=e[l],r&=~i}return Zn=n,Kl(),t}function sd(e,n){G=null,mr.current=pt,Ri.current=null,n===ri?(n=Ia(),ye=cd()&&(yt&134217727)===0&&(zr&134217727)===0?2:3):n===Pa?(n=Ia(),ye=4):ye=n===ju?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,vn=n,Q===null&&(je=1,Sr=n)}function cd(){var e=Pn.current;return e===null?!0:(J&4194176)===J?bn===null:(J&62914560)===J||(J&536870912)!==0?e===bn:!1}function ad(){var e=Pi.current;return Pi.current=pt,e===null?pt:e}function ud(){var e=bi.current;return bi.current=Mm,e}function Os(){je=4,(yt&134217727)===0&&(zr&134217727)===0||oe===null||Mn(oe,J,Qe)}function Di(e,n){var t=H;H|=2;var r=ad(),l=ud();(oe!==e||J!==n)&&(dl=null,Vt(e,n)),n=!1;e:do try{if(ye!==0&&Q!==null){var i=Q,o=vn;switch(ye){case 8:Is(),je=6;break e;case 3:case 2:n||Pn.current!==null||(n=!0);default:ye=0,vn=null,hl(e,i,o)}}Am();break}catch(s){sd(e,s)}while(!0);if(n&&e.shellSuspendCounter++,Si(),H=t,Pi.current=r,bi.current=l,Q!==null)throw Error(m(261));return oe=null,J=0,Kl(),je}function Am(){for(;Q!==null;)dd(Q)}function Bm(e,n){var t=H;H|=2;var r=ad(),l=ud();(oe!==e||J!==n)&&(dl=null,Nr=R()+500,Vt(e,n));e:do try{if(ye!==0&&Q!==null){n=Q;var i=vn;n:switch(ye){case 1:ye=0,vn=null,hl(e,n,i);break;case 2:if(ba(i)){ye=0,vn=null,fd(n);break}n=function(){ye===2&&oe===e&&(ye=7),Ke(e)},i.then(n,n);break e;case 3:ye=7;break e;case 4:ye=5;break e;case 7:ba(i)?(ye=0,vn=null,fd(n)):(ye=0,vn=null,hl(e,n,i));break;case 5:switch(Q.tag){case 5:case 26:case 27:n=Q,ye=0,vn=null;var o=n.sibling;if(o!==null)Q=o;else{var s=n.return;s!==null?(Q=s,Mi(s)):Q=null}break n}ye=0,vn=null,hl(e,n,i);break;case 6:ye=0,vn=null,hl(e,n,i);break;case 8:Is(),je=6;break e;default:throw Error(m(462))}}Um();break}catch(a){sd(e,a)}while(!0);return Si(),Pi.current=r,bi.current=l,H=t,Q!==null?0:(oe=null,J=0,Kl(),je)}function Um(){for(;Q!==null&&!x();)dd(Q)}function dd(e){var n=Fs(e.alternate,e,Zn);e.memoizedProps=e.pendingProps,n===null?Mi(e):Q=n,Ri.current=null}function fd(e){var n=e.alternate;switch(e.tag){case 2:e.tag=0;case 15:case 0:var t=e.type,r=e.pendingProps;r=e.elementType===t?r:Ze(t,r);var l=$e(t)?ct:Pe.current;l=_t(e,l),n=Cu(n,e,r,t,l,J);break;case 11:t=e.type.render,r=e.pendingProps,r=e.elementType===t?r:Ze(t,r),n=Cu(n,e,r,t,e.ref,J);break;case 5:Qo(e);default:$u(n,e),e=Q=gd(e,Zn),n=Fs(n,e,Zn)}e.memoizedProps=e.pendingProps,n===null?Mi(e):Q=n,Ri.current=null}function hl(e,n,t){Si(),Qo(n),dr=null,Xr=0;var r=n.return;try{if(km(e,r,n,t,J)){je=1,Sr=t,Q=null;return}}catch(l){if(r!==null)throw Q=r,l;je=1,Sr=t,Q=null;return}if(n.flags&32768)e:{e=n;do{if(n=Pm(e.alternate,e),n!==null){n.flags&=32767,Q=n;break e}e=e.return,e!==null&&(e.flags|=32768,e.subtreeFlags=0,e.deletions=null),Q=e}while(e!==null);je=6,Q=null}else Mi(n)}function Mi(e){var n=e;do{e=n.return;var t=_m(n.alternate,n,Zn);if(t!==null){Q=t;return}if(n=n.sibling,n!==null){Q=n;return}Q=n=e}while(n!==null);je===0&&(je=5)}function Ts(e,n,t,r,l){var i=ue,o=yn.transition;try{yn.transition=null,ue=2,Wm(e,n,t,r,i,l)}finally{yn.transition=o,ue=i}return null}function Wm(e,n,t,r,l,i){do Lr();while(Jn!==null);if((H&6)!==0)throw Error(m(327));var o=e.finishedWork,s=e.finishedLanes;if(o===null)return null;if(e.finishedWork=null,e.finishedLanes=0,o===e.current)throw Error(m(177));e.callbackNode=null,e.callbackPriority=0,e.cancelPendingCommit=null;var a=o.lanes|o.childLanes;if(a|=Io,Yf(e,a,i),Ii=!1,e===oe&&(Q=oe=null,J=0),(o.subtreeFlags&10256)===0&&(o.flags&10256)===0||Ti||(Ti=!0,qs=a,_s=t,Ym(he,function(){return Lr(),null})),t=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||t){t=yn.transition,yn.transition=null,i=ue,ue=2;var p=H;H|=4,Ri.current=null,Tm(e,o),Ku(o,e),$p(gc),Gi=!!hc,gc=hc=null,e.current=o,Hu(e,o.alternate,o),M(),H=p,ue=i,yn.transition=t}else e.current=o;if(Ti?(Ti=!1,Jn=e,fl=s):md(e,a),a=e.pendingLanes,a===0&&(vt=null),Uf(o.stateNode),Ke(e),n!==null)for(l=e.onRecoverableError,o=0;o<n.length;o++)a=n[o],t={digest:a.digest,componentStack:a.stack},l(a.value,t);if(Oi)throw Oi=!1,e=Cs,Cs=null,e;return(fl&3)!==0&&e.tag!==0&&Lr(),a=e.pendingLanes,r||Ii||(s&4194218)!==0&&(a&42)!==0?e===Ps?ml++:(ml=0,Ps=e):ml=0,It(!1),null}function md(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,ll(n)))}function Lr(){if(Jn!==null){var e=Jn,n=qs;qs=0;var t=Wc(fl),r=32>t?32:t;t=yn.transition;var l=ue;try{if(yn.transition=null,ue=r,Jn===null)var i=!1;else{r=_s,_s=null;var o=Jn,s=fl;if(Jn=null,fl=0,(H&6)!==0)throw Error(m(331));var a=H;if(H|=4,td(o.current),Ju(o,o.current,s,r),H=a,It(!1),Ge&&typeof Ge.onPostCommitFiberRoot=="function")try{Ge.onPostCommitFiberRoot(Dr,o)}catch{}i=!0}return i}finally{ue=l,yn.transition=t,md(e,n)}}return!1}function pd(e,n,t){n=vr(t,n),n=wu(e,n,2),e=Yn(e,n,2),e!==null&&(pl(e,2),Ke(e))}function ae(e,n,t){if(e.tag===3)pd(e,e,t);else for(;n!==null;){if(n.tag===3){pd(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(vt===null||!vt.has(r))){e=vr(t,e),e=xu(n,e,2),n=Yn(n,e,2),n!==null&&(pl(n,2),Ke(n));break}}n=n.return}}function Ds(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Fm;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(t)||(Es=!0,l.add(t),e=Vm.bind(null,e,n,t),n.then(e,e))}function Vm(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&t,H&2?Er=!0:H&4&&(Ii=!0),Ms(),oe===e&&(J&t)===t&&(je===4||je===3&&(J&62914560)===J&&300>R()-Ls?(H&2)===0&&Vt(e,0):Ns|=t),Ke(e)}function hd(e,n){n===0&&(n=(e.mode&1)===0?2:Ac()),e=ut(e,n),e!==null&&(pl(e,n),Ke(e))}function Hm(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),hd(e,t)}function Qm(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(t=l.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(m(314))}r!==null&&r.delete(n),hd(e,t)}function Ms(){if(50<ml)throw ml=0,Ps=null,H&2&&oe!==null&&(oe.errorRecoveryDisabledLanes|=J),Error(m(185))}var Fs;Fs=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||Ve.current)be=!0;else{if((e.lanes&t)===0&&(n.flags&128)===0)return be=!1,zm(e,n,t);be=(e.flags&131072)!==0}else be=!1,V&&(n.flags&1048576)!==0&&va(n,Yl,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;ki(e,n),e=n.pendingProps;var l=_t(n,Pe.current);Gn(n,t),l=fi(null,n,r,e,l,t);var i=mi();return n.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,$e(r)?(i=!0,Hl(n)):i=!1,n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,ti(n),l.updater=wi,n.stateNode=l,l._reactInternals=n,ts(n,r,e,t),n=is(null,n,r,!0,i,t)):(n.tag=0,V&&i&&Xl(n),Le(null,n,l,t),n=n.child),n;case 16:r=n.elementType;e:{switch(ki(e,n),e=n.pendingProps,l=r._init,r=l(r._payload),n.type=r,l=n.tag=Gm(r),e=Ze(r,e),l){case 0:n=ls(null,n,r,e,t);break e;case 1:n=qu(null,n,r,e,t);break e;case 11:n=Su(null,n,r,e,t);break e;case 14:n=zu(null,n,r,Ze(r.type,e),t);break e}throw Error(m(306,r,""))}return n;case 0:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Ze(r,l),ls(e,n,r,l,t);case 1:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Ze(r,l),qu(e,n,r,l,t);case 3:e:{if(_u(n),e===null)throw Error(m(387));l=n.pendingProps,i=n.memoizedState,r=i.element,$o(e,n),Hr(n,l,null,t);var o=n.memoizedState;if(l=o.cache,ht(n,xe,l),l!==i.cache&&zi(n,xe,t),Vr(),l=o.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:o.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){r=vr(Error(m(423)),n),n=Pu(e,n,l,t,r);break e}else if(l!==r){r=vr(Error(m(424)),n),n=Pu(e,n,l,t,r);break e}else for(X=Pl(n.stateNode.containerInfo.firstChild),ne=n,V=!0,zn=null,qn=!0,t=Da(n,null,l,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(ir(),l===r){n=Rn(e,n,t);break e}Le(e,n,l,t)}n=n.child}return n;case 26:return rl(e,n),t=n.memoizedState=oh(n.type,e===null?null:e.memoizedProps,n.pendingProps),e!==null||V||t!==null||(t=n.type,e=n.pendingProps,r=io(T.current).createElement(t),r[De]=n,r[it]=e,Ie(r,t,e),Ne(r),n.stateNode=r),null;case 27:return jn(n),e===null&&V&&(r=n.stateNode=hf(n.type,n.pendingProps,T.current),ne=n,qn=!0,X=Pl(r.firstChild)),r=n.pendingProps.children,e!==null||V?Le(e,n,r,t):n.child=Ot(n,null,r,t),rl(e,n),n.child;case 5:return e===null&&V&&(l=r=X,l?wa(n,l)||(Rt(n)&&at(),X=wn(l),i=ne,X&&wa(n,X)?Gl(i,l):(lr(ne,n),V=!1,ne=n,X=r)):(Rt(n)&&at(),lr(ne,n),V=!1,ne=n,X=r)),jn(n),l=n.type,i=n.pendingProps,o=e!==null?e.memoizedProps:null,r=i.children,yc(l,i)?r=null:o!==null&&yc(l,o)&&(n.flags|=32),n.memoizedState!==null&&(l=fi(e,n,gm,null,null,t),le._currentValue=l,be&&e!==null&&e.memoizedState.memoizedState!==l&&zi(n,le,t)),rl(e,n),Le(e,n,r,t),n.child;case 6:return e===null&&V&&(r=n.pendingProps!=="",e=t=X,e&&r?xa(n,e)||(Rt(n)&&at(),X=wn(e),r=ne,X&&xa(n,X)?Gl(r,e):(lr(ne,n),V=!1,ne=n,X=t)):(Rt(n)&&at(),lr(ne,n),V=!1,ne=n,X=t)),null;case 13:return bu(e,n,t);case 4:return Cn(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Ot(n,null,r,t):Le(e,n,r,t),n.child;case 11:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Ze(r,l),Su(e,n,r,l,t);case 7:return Le(e,n,n.pendingProps,t),n.child;case 8:return Le(e,n,n.pendingProps.children,t),n.child;case 12:return Le(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,l=n.pendingProps,i=n.memoizedProps,o=l.value,ht(n,r,o),i!==null)if(fn(i.value,o)){if(i.children===l.children&&!Ve.current){n=Rn(e,n,t);break e}}else zi(n,r,t);Le(e,n,l.children,t),n=n.child}return n;case 9:return l=n.type,r=n.pendingProps.children,Gn(n,t),l=Re(l),r=r(l),n.flags|=1,Le(e,n,r,t),n.child;case 14:return r=n.type,l=Ze(r,n.pendingProps),l=Ze(r.type,l),zu(e,n,r,l,t);case 15:return Eu(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Ze(r,l),ki(e,n),n.tag=1,$e(r)?(e=!0,Hl(n)):e=!1,Gn(n,t),hu(n,r,l),ts(n,r,l,t),is(null,n,r,!0,e,t);case 19:return Iu(e,n,t);case 22:return Nu(e,n,t);case 24:return Gn(n,t),r=Re(xe),e===null?(l=hs(),l===null&&(l=oe,i=ps(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=t),l=i),n.memoizedState={parent:r,cache:l},ti(n),ht(n,xe,l)):((e.lanes&t)!==0&&($o(e,n),Hr(n,null,null,t),Vr()),l=e.memoizedState,i=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),ht(n,xe,r)):(r=i.cache,ht(n,xe,r),r!==l.cache&&zi(n,xe,t))),Le(e,n,n.pendingProps.children,t),n.child}throw Error(m(156,n.tag))};function Ym(e,n){return Sn(e,n)}function Xm(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function nn(e,n,t,r){return new Xm(e,n,t,r)}function $s(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Gm(e){if(typeof e=="function")return $s(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ce)return 11;if(e===An)return 14}return 2}function wt(e,n){var t=e.alternate;return t===null?(t=nn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&31457280,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function gd(e,n){e.flags&=31457282;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Fi(e,n,t,r,l,i){var o=2;if(r=e,typeof e=="function")$s(e)&&(o=1);else if(typeof e=="string")o=ch(e,t,S.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Fe:return Ht(t.children,l,i,n);case Ye:o=8,l|=8,(l&1)!==0&&(l|=16);break;case Fn:return e=nn(12,t,n,l|2),e.elementType=Fn,e.lanes=i,e;case on:return e=nn(13,t,n,l),e.elementType=on,e.lanes=i,e;case sn:return e=nn(19,t,n,l),e.elementType=sn,e.lanes=i,e;case kn:return $i(t,l,i,n);case Qt:case nt:case Bn:return e=nn(24,t,n,l),e.elementType=Bn,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case $n:o=10;break e;case Te:o=9;break e;case Ln:case ce:o=11;break e;case An:o=14;break e;case Be:o=16,r=null;break e}throw Error(m(130,e==null?e:typeof e,""))}return n=nn(o,t,n,l),n.elementType=e,n.type=r,n.lanes=i,n}function Ht(e,n,t,r){return e=nn(7,e,r,n),e.lanes=t,e}function $i(e,n,t,r){e=nn(22,e,r,n),e.elementType=kn,e.lanes=t;var l={_visibility:1,_pendingVisibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null,_current:null,detach:function(){var i=l._current;if(i===null)throw Error(m(456));if((l._pendingVisibility&2)===0){var o=ut(i,2);o!==null&&(l._pendingVisibility|=2,Ae(o,i,2))}},attach:function(){var i=l._current;if(i===null)throw Error(m(456));if((l._pendingVisibility&2)!==0){var o=ut(i,2);o!==null&&(l._pendingVisibility&=-3,Ae(o,i,2))}}};return e.stateNode=l,e}function As(e,n,t){return e=nn(6,e,null,n),e.lanes=t,e}function Bs(e,n,t){return n=nn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Km(e,n,t,r,l,i){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=vo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.finishedLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vo(0),this.hiddenUpdates=vo(null),this.identifierPrefix=r,this.onRecoverableError=l,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=i,this.incompleteTransitions=new Map}function Us(e,n,t,r,l,i,o,s,a,p,w){return e=new Km(e,n,t,s,a,w),n===1?(n=1,i===!0&&(n|=24)):n=0,i=nn(3,null,null,n),e.current=i,i.stateNode=e,n=ps(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:r,isDehydrated:t,cache:n},ti(i),e}function Zm(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:_e,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function yd(e){if(!e)return st;e=e._reactInternals;e:{if(qt(e)!==e||e.tag!==1)throw Error(m(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if($e(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(m(171))}if(e.tag===1){var t=e.type;if($e(t))return ga(e,t,n)}return n}function vd(e,n,t,r,l,i,o,s,a,p,w){return e=Us(t,r,!0,e,l,i,o,s,a,p,w),e.context=yd(null),t=e.current,r=et(t),l=_n(r),l.callback=n??null,Yn(t,l,r),e.current.lanes=r,pl(e,r),Ke(e),e}function Ai(e,n,t,r){var l=n.current,i=et(l);return t=yd(t),n.context===null?n.context=t:n.pendingContext=t,n=_n(i),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=Yn(l,n,i),e!==null&&(Ae(e,l,i),Wr(e,l,i)),i}function Bi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 27:case 5:return e.child.stateNode;default:return e.child.stateNode}}function Jm(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Mr(n.pendingLanes);t!==0&&(Xf(n,t),Ke(n),(H&6)===0&&(Nr=R()+500,It(!1)))}break;case 13:Wt(function(){var r=ut(e,2);r!==null&&Ae(r,e,2)}),Ws(e,2)}}function wd(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Ws(e,n){wd(e,n),(e=e.alternate)&&wd(e,n)}function xd(e){if(e.tag===13){var n=ut(e,67108864);n!==null&&Ae(n,e,67108864),Ws(e,67108864)}}function ep(){return null}var Vs=!1;function kd(e,n,t){if(Vs)return e(n,t);Vs=!0;try{return Rs(e,n,t)}finally{Vs=!1,(er!==null||nr!==null)&&(Wt(),ua())}}function gl(e,n){var t=e.stateNode;if(t===null)return null;var r=ot(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(m(231,n,typeof t));return t}var Hs=!1;if(Wn)try{var yl={};Object.defineProperty(yl,"passive",{get:function(){Hs=!0}}),window.addEventListener("test",yl,yl),window.removeEventListener("test",yl,yl)}catch{Hs=!1}function Ui(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Wi(){return!0}function jd(){return!1}function tn(e){function n(t,r,l,i,o){this._reactName=t,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(t=e[s],this[s]=t?t(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Wi:jd,this.isPropagationStopped=jd,this}return E(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Wi)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Wi)},persist:function(){},isPersistent:Wi}),n}var Cr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vi=tn(Cr),vl=E({},Cr,{view:0,detail:0}),np=tn(vl),Qs,Ys,wl,Hi=E({},vl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wl&&(wl&&e.type==="mousemove"?(Qs=e.screenX-wl.screenX,Ys=e.screenY-wl.screenY):Ys=Qs=0,wl=e),Qs)},movementY:function(e){return"movementY"in e?e.movementY:Ys}}),Sd=tn(Hi),tp=E({},Hi,{dataTransfer:0}),rp=tn(tp),lp=E({},vl,{relatedTarget:0}),Xs=tn(lp),ip=E({},Cr,{animationName:0,elapsedTime:0,pseudoElement:0}),op=tn(ip),sp=E({},Cr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),cp=tn(sp),ap=E({},Cr,{data:0}),zd=tn(ap),up={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function mp(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=fp[e])?!!n[e]:!1}function Gs(){return mp}var pp=E({},vl,{key:function(e){if(e.key){var n=up[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ui(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?dp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gs,charCode:function(e){return e.type==="keypress"?Ui(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ui(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),hp=tn(pp),gp=E({},Hi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ed=tn(gp),yp=E({},vl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gs}),vp=tn(yp),wp=E({},Cr,{propertyName:0,elapsedTime:0,pseudoElement:0}),xp=tn(wp),kp=E({},Hi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),jp=tn(kp);function Sp(e,n,t,r,l){if(n==="submit"&&t&&t.stateNode===l){var i=ot(l).action,o=r.submitter;if(o&&(n=(n=ot(o))?n.formAction:o.getAttribute("formAction"),n!=null&&(i=n,o=null)),typeof i=="function"){var s=new Vi("action","action",null,r,l);e.push({event:s,listeners:[{instance:null,listener:function(){if(!r.defaultPrevented){if(s.preventDefault(),o){var a=o.ownerDocument.createElement("input");a.name=o.name,a.value=o.value,o.parentNode.insertBefore(a,o);var p=new FormData(l);a.parentNode.removeChild(a)}else p=new FormData(l);cu(t,{pending:!0,data:p,method:l.method,action:i},i,p)}},currentTarget:l}]})}}}var Ks=!1,xt=null,kt=null,jt=null,xl=new Map,kl=new Map,St=[],zp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Nd(e,n){switch(e){case"focusin":case"focusout":xt=null;break;case"dragenter":case"dragleave":kt=null;break;case"mouseover":case"mouseout":jt=null;break;case"pointerover":case"pointerout":xl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":kl.delete(n.pointerId)}}function jl(e,n,t,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},n!==null&&(n=Yt(n),n!==null&&xd(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function Ep(e,n,t,r,l){switch(n){case"focusin":return xt=jl(xt,e,n,t,r,l),!0;case"dragenter":return kt=jl(kt,e,n,t,r,l),!0;case"mouseover":return jt=jl(jt,e,n,t,r,l),!0;case"pointerover":var i=l.pointerId;return xl.set(i,jl(xl.get(i)||null,e,n,t,r,l)),!0;case"gotpointercapture":return i=l.pointerId,kl.set(i,jl(kl.get(i)||null,e,n,t,r,l)),!0}return!1}function Ld(e){var n=Lt(e.target);if(n!==null){var t=qt(n);if(t!==null){if(n=t.tag,n===13){if(n=da(t),n!==null){e.blockedOn=n,Gf(e.priority,function(){if(t.tag===13){var r=et(t),l=ut(t,r);l!==null&&Ae(l,t,r),Ws(t,r)}});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Qi(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Js(e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);_o=r,t.target.dispatchEvent(r),_o=null}else return n=Yt(t),n!==null&&xd(n),e.blockedOn=t,!1;n.shift()}return!0}function Cd(e,n,t){Qi(e)&&t.delete(n)}function Np(){Ks=!1,xt!==null&&Qi(xt)&&(xt=null),kt!==null&&Qi(kt)&&(kt=null),jt!==null&&Qi(jt)&&(jt=null),xl.forEach(Cd),kl.forEach(Cd)}function Yi(e,n){e.blockedOn===n&&(e.blockedOn=null,Ks||(Ks=!0,z.unstable_scheduleCallback(z.unstable_NormalPriority,Np)))}var Xi=null;function qd(e){Xi!==e&&(Xi=e,z.unstable_scheduleCallback(z.unstable_NormalPriority,function(){Xi===e&&(Xi=null);for(var n=0;n<e.length;n+=3){var t=e[n],r=e[n+1],l=e[n+2];if(typeof r!="function"){if(ec(r||t)===null)continue;break}var i=Yt(t);i!==null&&(e.splice(n,3),n-=3,cu(i,{pending:!0,data:l,method:t.method,action:r},r,l))}}))}function Sl(e){function n(a){return Yi(a,e)}xt!==null&&Yi(xt,e),kt!==null&&Yi(kt,e),jt!==null&&Yi(jt,e),xl.forEach(n),kl.forEach(n);for(var t=0;t<St.length;t++){var r=St[t];r.blockedOn===e&&(r.blockedOn=null)}for(;0<St.length&&(t=St[0],t.blockedOn===null);)Ld(t),t.blockedOn===null&&St.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(r=0;r<t.length;r+=3){var l=t[r],i=t[r+1],o=ot(l);if(typeof i=="function")o||qd(t);else if(o){var s=null;if(i&&i.hasAttribute("formAction")){if(l=i,o=ot(i))s=o.formAction;else if(ec(l)!==null)continue}else s=o.action;typeof s=="function"?t[r+1]=s:(t.splice(r,3),r-=3),qd(t)}}}var qr=D.ReactCurrentBatchConfig,Gi=!0;function Lp(e,n,t,r){var l=ue,i=qr.transition;qr.transition=null;try{ue=2,Zs(e,n,t,r)}finally{ue=l,qr.transition=i}}function Cp(e,n,t,r){var l=ue,i=qr.transition;qr.transition=null;try{ue=8,Zs(e,n,t,r)}finally{ue=l,qr.transition=i}}function Zs(e,n,t,r){if(Gi){var l=Js(r);if(l===null)fc(e,n,r,Ki,t),Nd(e,r);else if(Ep(l,e,n,t,r))r.stopPropagation();else if(Nd(e,r),n&4&&-1<zp.indexOf(e)){for(;l!==null;){var i=Yt(l);if(i!==null&&Jm(i),i=Js(r),i===null&&fc(e,n,r,Ki,t),i===l)break;l=i}l!==null&&r.stopPropagation()}else fc(e,n,r,null,t)}}function Js(e){return e=Po(e),ec(e)}var Ki=null;function ec(e){if(Ki=null,e=Lt(e),e!==null){var n=qt(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=da(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Ki=e,null}function _d(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(A()){case Y:return 2;case ie:return 8;case he:case te:return 32;case We:return 268435456;default:return 32}default:return 32}}var zt=null,nc=null,Zi=null;function Pd(){if(Zi)return Zi;var e,n=nc,t=n.length,r,l="value"in zt?zt.value:zt.textContent,i=l.length;for(e=0;e<t&&n[e]===l[e];e++);var o=t-e;for(r=1;r<=o&&n[t-r]===l[i-r];r++);return Zi=l.slice(e,1<r?1-r:void 0)}var qp=[9,13,27,32],tc=Wn&&"CompositionEvent"in window,zl=null;Wn&&"documentMode"in document&&(zl=document.documentMode);var _p=Wn&&"TextEvent"in window&&!zl,bd=Wn&&(!tc||zl&&8<zl&&11>=zl),Rd=" ",Id=!1;function Od(e,n){switch(e){case"keyup":return qp.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Td(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var _r=!1;function Pp(e,n){switch(e){case"compositionend":return Td(n);case"keypress":return n.which!==32?null:(Id=!0,Rd);case"textInput":return e=n.data,e===Rd&&Id?null:e;default:return null}}function bp(e,n){if(_r)return e==="compositionend"||!tc&&Od(e,n)?(e=Pd(),Zi=nc=zt=null,_r=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return bd&&n.locale!=="ko"?null:n.data;default:return null}}var Rp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Rp[e.type]:n==="textarea"}function Md(e,n,t,r){aa(r),n=ro(n,"onChange"),0<n.length&&(t=new Vi("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var El=null,Nl=null;function Ip(e){tf(e,0)}function Ji(e){var n=Xt(e);if(Zc(n))return e}function Op(e,n){if(e==="change")return n}var Fd=!1;if(Wn){var rc;if(Wn){var lc="oninput"in document;if(!lc){var $d=document.createElement("div");$d.setAttribute("oninput","return;"),lc=typeof $d.oninput=="function"}rc=lc}else rc=!1;Fd=rc&&(!document.documentMode||9<document.documentMode)}function Ad(){El&&(El.detachEvent("onpropertychange",Bd),Nl=El=null)}function Bd(e){if(e.propertyName==="value"&&Ji(Nl)){var n=[];Md(n,Nl,e,Po(e)),kd(Ip,n)}}function Tp(e,n,t){e==="focusin"?(Ad(),El=n,Nl=t,El.attachEvent("onpropertychange",Bd)):e==="focusout"&&Ad()}function Dp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ji(Nl)}function Mp(e,n){if(e==="click")return Ji(n)}function Fp(e,n){if(e==="input"||e==="change")return Ji(n)}function Ud(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Wd(e,n){var t=Ud(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Ud(t)}}function Vd(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Vd(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Hd(){for(var e=window,n=Ul();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Ul(e.document)}return n}function ic(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function $p(e){var n=Hd(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Vd(t.ownerDocument.documentElement,t)){if(r!==null&&ic(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=t.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=Wd(t,i);var o=Wd(t,r);l&&o&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(n),e.extend(o.node,o.offset)):(n.setEnd(o.node,o.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ap=Wn&&"documentMode"in document&&11>=document.documentMode,Pr=null,oc=null,Ll=null,sc=!1;function Qd(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;sc||Pr==null||Pr!==Ul(r)||(r=Pr,"selectionStart"in r&&ic(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ll&&Qr(Ll,r)||(Ll=r,r=ro(oc,"onSelect"),0<r.length&&(n=new Vi("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Pr)))}function eo(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var br={animationend:eo("Animation","AnimationEnd"),animationiteration:eo("Animation","AnimationIteration"),animationstart:eo("Animation","AnimationStart"),transitionend:eo("Transition","TransitionEnd")},cc={},Yd={};Wn&&(Yd=document.createElement("div").style,"AnimationEvent"in window||(delete br.animationend.animation,delete br.animationiteration.animation,delete br.animationstart.animation),"TransitionEvent"in window||delete br.transitionend.transition);function no(e){if(cc[e])return cc[e];if(!br[e])return e;var n=br[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Yd)return cc[e]=n[t];return e}var Xd=no("animationend"),Gd=no("animationiteration"),Kd=no("animationstart"),Zd=no("transitionend"),Jd=new Map,ef="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll scrollEnd toggle touchMove waiting wheel".split(" ");function Et(e,n){Jd.set(e,n),Ct(n,[e])}for(var ac=0;ac<ef.length;ac++){var uc=ef[ac],Bp=uc.toLowerCase(),Up=uc[0].toUpperCase()+uc.slice(1);Et(Bp,"on"+Up)}Et(Xd,"onAnimationEnd"),Et(Gd,"onAnimationIteration"),Et(Kd,"onAnimationStart"),Et("dblclick","onDoubleClick"),Et("focusin","onFocus"),Et("focusout","onBlur"),Et(Zd,"onTransitionEnd"),Kt("onMouseEnter",["mouseout","mouseover"]),Kt("onMouseLeave",["mouseout","mouseover"]),Kt("onPointerEnter",["pointerout","pointerover"]),Kt("onPointerLeave",["pointerout","pointerover"]),Ct("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ct("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ct("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ct("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ct("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ct("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wp=new Set("cancel close invalid load scroll scrollend toggle".split(" ").concat(Cl));function nf(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Om(r,n,void 0,e),e.currentTarget=null}function tf(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],l=r.event;r=r.listeners;e:{var i=void 0;if(n)for(var o=r.length-1;0<=o;o--){var s=r[o],a=s.instance,p=s.currentTarget;if(s=s.listener,a!==i&&l.isPropagationStopped())break e;nf(l,s,p),i=a}else for(o=0;o<r.length;o++){if(s=r[o],a=s.instance,p=s.currentTarget,s=s.listener,a!==i&&l.isPropagationStopped())break e;nf(l,s,p),i=a}}}if(Ci)throw e=gs,Ci=!1,gs=null,e}function re(e,n){var t=n[xo];t===void 0&&(t=n[xo]=new Set);var r=e+"__bubble";t.has(r)||(rf(n,e,2,!1),t.add(r))}function dc(e,n,t){var r=0;n&&(r|=4),rf(t,e,r,n)}var to="_reactListening"+Math.random().toString(36).slice(2);function ql(e){if(!e[to]){e[to]=!0,Hc.forEach(function(t){t!=="selectionchange"&&(Wp.has(t)||dc(t,!1,e),dc(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[to]||(n[to]=!0,dc("selectionchange",!1,n))}}function rf(e,n,t,r){switch(_d(n)){case 2:var l=Lp;break;case 8:l=Cp;break;default:l=Zs}t=l.bind(null,n,t,e),l=void 0,!Hs||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(n,t,{capture:!0,passive:l}):e.addEventListener(n,t,!0):l!==void 0?e.addEventListener(n,t,{passive:l}):e.addEventListener(n,t,!1)}function fc(e,n,t,r,l){var i=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===l||s.nodeType===8&&s.parentNode===l)break;if(o===4)for(o=r.return;o!==null;){var a=o.tag;if((a===3||a===4)&&(a=o.stateNode.containerInfo,a===l||a.nodeType===8&&a.parentNode===l))return;o=o.return}for(;s!==null;){if(o=Lt(s),o===null)return;if(a=o.tag,a===5||a===6||a===26||a===27){r=i=o;continue e}s=s.parentNode}}r=r.return}kd(function(){var p=i,w=Po(t),j=[];e:{var g=Jd.get(e);if(g!==void 0){var y=Vi,q=e;switch(e){case"keypress":if(Ui(t)===0)break e;case"keydown":case"keyup":y=hp;break;case"focusin":q="focus",y=Xs;break;case"focusout":q="blur",y=Xs;break;case"beforeblur":case"afterblur":y=Xs;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Sd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=rp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=vp;break;case Xd:case Gd:case Kd:y=op;break;case Zd:y=xp;break;case"scroll":case"scrollend":y=np;break;case"wheel":y=jp;break;case"copy":case"cut":case"paste":y=cp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Ed}var $=(n&4)!==0,me=!$&&(e==="scroll"||e==="scrollend"),f=$?g!==null?g+"Capture":null:g;$=[];for(var u=p,h;u!==null;){var k=u;if(h=k.stateNode,k=k.tag,k!==5&&k!==26&&k!==27||h===null||f===null||(k=gl(u,f),k!=null&&$.push(_l(u,k,h))),me)break;u=u.return}0<$.length&&(g=new y(g,q,null,t,w),j.push({event:g,listeners:$}))}}if((n&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",g&&t!==_o&&(q=t.relatedTarget||t.fromElement)&&(Lt(q)||q[Un]))break e;if((y||g)&&(g=w.window===w?w:(g=w.ownerDocument)?g.defaultView||g.parentWindow:window,y?(q=t.relatedTarget||t.toElement,y=p,q=q?Lt(q):null,q!==null&&(me=qt(q),$=q.tag,q!==me||$!==5&&$!==27&&$!==6)&&(q=null)):(y=null,q=p),y!==q)){if($=Sd,k="onMouseLeave",f="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&($=Ed,k="onPointerLeave",f="onPointerEnter",u="pointer"),me=y==null?g:Xt(y),h=q==null?g:Xt(q),g=new $(k,u+"leave",y,t,w),g.target=me,g.relatedTarget=h,k=null,Lt(w)===p&&($=new $(f,u+"enter",q,t,w),$.target=h,$.relatedTarget=me,k=$),me=k,y&&q)n:{for($=y,f=q,u=0,h=$;h;h=Rr(h))u++;for(h=0,k=f;k;k=Rr(k))h++;for(;0<u-h;)$=Rr($),u--;for(;0<h-u;)f=Rr(f),h--;for(;u--;){if($===f||f!==null&&$===f.alternate)break n;$=Rr($),f=Rr(f)}$=null}else $=null;y!==null&&lf(j,g,y,$,!1),q!==null&&me!==null&&lf(j,me,q,$,!0)}}e:{if(g=p?Xt(p):window,y=g.nodeName&&g.nodeName.toLowerCase(),y==="select"||y==="input"&&g.type==="file")var C=Op;else if(Dd(g))if(Fd)C=Fp;else{C=Dp;var P=Tp}else(y=g.nodeName)&&y.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(C=Mp);if(C&&(C=C(e,p))){Md(j,C,t,w);break e}P&&P(e,g,p),e==="focusout"&&p&&g.type==="number"&&p.memoizedProps.value!=null&&qo(g,"number",g.value)}switch(P=p?Xt(p):window,e){case"focusin":(Dd(P)||P.contentEditable==="true")&&(Pr=P,oc=p,Ll=null);break;case"focusout":Ll=oc=Pr=null;break;case"mousedown":sc=!0;break;case"contextmenu":case"mouseup":case"dragend":sc=!1,Qd(j,t,w);break;case"selectionchange":if(Ap)break;case"keydown":case"keyup":Qd(j,t,w)}var I;if(tc)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else _r?Od(e,t)&&(O="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(O="onCompositionStart");O&&(bd&&t.locale!=="ko"&&(_r||O!=="onCompositionStart"?O==="onCompositionEnd"&&_r&&(I=Pd()):(zt=w,nc="value"in zt?zt.value:zt.textContent,_r=!0)),P=ro(p,O),0<P.length&&(O=new zd(O,e,null,t,w),j.push({event:O,listeners:P}),I?O.data=I:(I=Td(t),I!==null&&(O.data=I)))),(I=_p?Pp(e,t):bp(e,t))&&(O=ro(p,"onBeforeInput"),0<O.length&&(P=new zd("onBeforeInput","beforeinput",null,t,w),j.push({event:P,listeners:O}),P.data=I)),Sp(j,e,p,t,w)}tf(j,n)})}function _l(e,n,t){return{instance:e,listener:n,currentTarget:t}}function ro(e,n){for(var t=n+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=gl(e,t),l!=null&&r.unshift(_l(e,l,i)),l=gl(e,n),l!=null&&r.push(_l(e,l,i))),e=e.return}return r}function Rr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function lf(e,n,t,r,l){for(var i=n._reactName,o=[];t!==null&&t!==r;){var s=t,a=s.alternate,p=s.stateNode;if(s=s.tag,a!==null&&a===r)break;s!==5&&s!==26&&s!==27||p===null||(a=p,l?(p=gl(t,i),p!=null&&o.unshift(_l(t,p,a))):l||(p=gl(t,i),p!=null&&o.push(_l(t,p,a)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var Vp=/\r\n?/g,Hp=/\u0000|\uFFFD/g;function of(e){return(typeof e=="string"?e:""+e).replace(Vp,`
`).replace(Hp,"")}function mc(e,n,t){if(n=of(n),of(e)!==n&&t)throw Error(m(425))}function lo(){}function fe(e,n,t,r,l,i){switch(t){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||Jt(e,r):typeof r=="number"&&n!=="body"&&Jt(e,""+r);break;case"className":So(e,"class",r);break;case"tabIndex":So(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":So(e,t,r);break;case"style":oa(e,r,i);break;case"src":case"href":if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(t);break}e.setAttribute(t,""+r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(n!=="input"&&fe(e,n,"name",l.name,l,null),fe(e,n,"formEncType",l.formEncType,l,null),fe(e,n,"formMethod",l.formMethod,l,null),fe(e,n,"formTarget",l.formTarget,l,null)):(fe(e,n,"encType",l.encType,l,null),fe(e,n,"method",l.method,l,null),fe(e,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(t);break}e.setAttribute(t,""+r);break;case"onClick":r!=null&&(e.onclick=lo);break;case"onScroll":r!=null&&re("scroll",e);break;case"onScrollEnd":r!=null&&re("scrollend",e);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(m(61));if(r=r.__html,r!=null){if(l.children!=null)throw Error(m(60));la(e,r)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",""+r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(t,""+r):e.removeAttribute(t);break;case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":r===!0?e.setAttribute(t,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(t,r):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(t,r):e.removeAttribute(t);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(t):e.setAttribute(t,r);break;case"xlinkActuate":Vn(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Vn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Vn(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Vn(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Vn(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Vn(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Vn(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Vn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Vn(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":jo(e,"is",r);break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(l=sm.get(t)||t,jo(e,l,r))}}function pc(e,n,t,r,l,i){switch(t){case"style":oa(e,r,i);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(m(61));if(n=r.__html,n!=null){if(l.children!=null)throw Error(m(60));la(e,n)}}break;case"children":typeof r=="string"?Jt(e,r):typeof r=="number"&&Jt(e,""+r);break;case"onScroll":r!=null&&re("scroll",e);break;case"onScrollEnd":r!=null&&re("scrollend",e);break;case"onClick":r!=null&&(e.onclick=lo);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;default:Qc.hasOwnProperty(t)||(typeof r=="boolean"&&(r=""+r),jo(e,t,r))}}function Ie(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":re("invalid",e);var r=null,l=null,i=null,o=null,s=null,a=null;for(w in t)if(t.hasOwnProperty(w)){var p=t[w];if(p!=null)switch(w){case"name":r=p;break;case"type":l=p;break;case"checked":s=p;break;case"defaultChecked":a=p;break;case"value":i=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(m(137,n));break;default:fe(e,n,w,p,t,null)}}Jc(e,i,o,s,a,l,r,!1),Bl(e);return;case"select":re("invalid",e);var w=l=i=null;for(r in t)if(t.hasOwnProperty(r)&&(o=t[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":l=o;break;case"multiple":w=o;default:fe(e,n,r,o,t,null)}n=i,t=l,e.multiple=!!w,n!=null?Zt(e,!!w,n,!1):t!=null&&Zt(e,!!w,t,!0);return;case"textarea":re("invalid",e),i=r=w=null;for(l in t)if(t.hasOwnProperty(l)&&(o=t[l],o!=null))switch(l){case"value":w=o;break;case"defaultValue":r=o;break;case"children":i=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(m(91));break;default:fe(e,n,l,o,t,null)}na(e,w,r,i),Bl(e);return;case"option":for(o in t)if(t.hasOwnProperty(o)&&(w=t[o],w!=null))switch(o){case"selected":e.selected=w&&typeof w!="function"&&typeof w!="symbol";break;default:fe(e,n,o,w,t,null)}return;case"dialog":re("cancel",e),re("close",e);break;case"iframe":case"object":re("load",e);break;case"video":case"audio":for(w=0;w<Cl.length;w++)re(Cl[w],e);break;case"image":re("error",e),re("load",e);break;case"details":re("toggle",e);break;case"embed":case"source":case"img":case"link":re("error",e),re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(s in t)if(t.hasOwnProperty(s)&&(w=t[s],w!=null))switch(s){case"children":case"dangerouslySetInnerHTML":throw Error(m(137,n));default:fe(e,n,s,w,t,null)}return;default:if(sa(n)){for(a in t)t.hasOwnProperty(a)&&(w=t[a],w!=null&&pc(e,n,a,w,t,null));return}}for(i in t)t.hasOwnProperty(i)&&(w=t[i],w!=null&&fe(e,n,i,w,t,null))}function sf(e,n,t,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,o=null,s=null,a=null,p=null,w=null;for(y in t){var j=t[y];if(t.hasOwnProperty(y)&&j!=null)switch(y){case"checked":break;case"value":break;case"defaultValue":a=j;default:r.hasOwnProperty(y)||fe(e,n,y,null,r,j)}}for(var g in r){var y=r[g];if(j=t[g],r.hasOwnProperty(g)&&(y!=null||j!=null))switch(g){case"type":i=y;break;case"name":l=y;break;case"checked":p=y;break;case"defaultChecked":w=y;break;case"value":o=y;break;case"defaultValue":s=y;break;case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(m(137,n));break;default:y!==j&&fe(e,n,g,y,r,j)}}Co(e,o,s,a,p,w,i,l);return;case"select":y=o=s=g=null;for(i in t)if(a=t[i],t.hasOwnProperty(i)&&a!=null)switch(i){case"value":break;case"multiple":y=a;default:r.hasOwnProperty(i)||fe(e,n,i,null,r,a)}for(l in r)if(i=r[l],a=t[l],r.hasOwnProperty(l)&&(i!=null||a!=null))switch(l){case"value":g=i;break;case"defaultValue":s=i;break;case"multiple":o=i;default:i!==a&&fe(e,n,l,i,r,a)}n=s,t=o,r=y,g!=null?Zt(e,!!t,g,!1):!!r!=!!t&&(n!=null?Zt(e,!!t,n,!0):Zt(e,!!t,t?[]:"",!1));return;case"textarea":y=g=null;for(s in t)if(l=t[s],t.hasOwnProperty(s)&&l!=null&&!r.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:fe(e,n,s,null,r,l)}for(o in r)if(l=r[o],i=t[o],r.hasOwnProperty(o)&&(l!=null||i!=null))switch(o){case"value":g=l;break;case"defaultValue":y=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(m(91));break;default:l!==i&&fe(e,n,o,l,r,i)}ea(e,g,y);return;case"option":for(var q in t)if(g=t[q],t.hasOwnProperty(q)&&g!=null&&!r.hasOwnProperty(q))switch(q){case"selected":e.selected=!1;break;default:fe(e,n,q,null,r,g)}for(a in r)if(g=r[a],y=t[a],r.hasOwnProperty(a)&&g!==y&&(g!=null||y!=null))switch(a){case"selected":e.selected=g&&typeof g!="function"&&typeof g!="symbol";break;default:fe(e,n,a,g,r,y)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var $ in t)g=t[$],t.hasOwnProperty($)&&g!=null&&!r.hasOwnProperty($)&&fe(e,n,$,null,r,g);for(p in r)if(g=r[p],y=t[p],r.hasOwnProperty(p)&&g!==y&&(g!=null||y!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(m(137,n));break;default:fe(e,n,p,g,r,y)}return;default:if(sa(n)){for(var me in t)g=t[me],t.hasOwnProperty(me)&&g!=null&&!r.hasOwnProperty(me)&&pc(e,n,me,null,r,g);for(w in r)g=r[w],y=t[w],!r.hasOwnProperty(w)||g===y||g==null&&y==null||pc(e,n,w,g,r,y);return}}for(var f in t)g=t[f],t.hasOwnProperty(f)&&g!=null&&!r.hasOwnProperty(f)&&fe(e,n,f,null,r,g);for(j in r)g=r[j],y=t[j],!r.hasOwnProperty(j)||g===y||g==null&&y==null||fe(e,n,j,g,r,y)}var hc=null,gc=null;function io(e){return e.nodeType===9?e:e.ownerDocument}function cf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function af(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function yc(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var vc=null;function Qp(){var e=window.event;return e&&e.type==="popstate"?e===vc?!1:(vc=e,!0):(vc=null,!1)}var uf=typeof setTimeout=="function"?setTimeout:void 0,Yp=typeof clearTimeout=="function"?clearTimeout:void 0,df=typeof Promise=="function"?Promise:void 0,Xp=typeof queueMicrotask=="function"?queueMicrotask:typeof df<"u"?function(e){return df.resolve(null).then(e).catch(Gp)}:uf;function Gp(e){setTimeout(function(){throw e})}function wc(e,n){var t=n,r=0;do{var l=t.nextSibling;if(e.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(r===0){e.removeChild(l),Sl(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=l}while(t);Sl(n)}function ff(e){var n=e.nodeType;if(n===9)xc(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":xc(e);break;default:e.textContent=""}}function xc(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":xc(t),ko(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function Kp(e,n,t,r){for(;e.nodeType===1;){var l=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Fr])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=wn(e),e===null)break}return null}function Zp(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=wn(e),e===null))return null;return e}function Pl(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="F!"||n==="F")break;if(n==="/$")return null}}return e}function wn(e){return Pl(e.nextSibling)}function mf(e,n,t,r,l){switch(e[De]=l,e[it]=t,r=(l.mode&1)!==0,n){case"dialog":re("cancel",e),re("close",e);break;case"iframe":case"object":case"embed":re("load",e);break;case"video":case"audio":for(l=0;l<Cl.length;l++)re(Cl[l],e);break;case"source":re("error",e);break;case"img":case"image":case"link":re("error",e),re("load",e);break;case"details":re("toggle",e);break;case"input":re("invalid",e),Jc(e,t.value,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name,!0),Bl(e);break;case"select":re("invalid",e);break;case"textarea":re("invalid",e),na(e,t.value,t.defaultValue,t.children),Bl(e)}l=t.children,typeof l!="string"&&typeof l!="number"||e.textContent===""+l||(t.suppressHydrationWarning!==!0&&mc(e.textContent,l,r),r||n==="body"||(e.textContent=l)),t.onScroll!=null&&re("scroll",e),t.onScrollEnd!=null&&re("scrollend",e),t.onClick!=null&&(e.onclick=lo)}function pf(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}function hf(e,n,t){switch(n=io(t),e){case"html":if(e=n.documentElement,!e)throw Error(m(452));return e;case"head":if(e=n.head,!e)throw Error(m(453));return e;case"body":if(e=n.body,!e)throw Error(m(454));return e;default:throw Error(m(451))}}var xn=new Map,gf=new Set;function oo(e){return typeof e.getRootNode=="function"?e.getRootNode():e.ownerDocument}var kc={prefetchDNS:Jp,preconnect:eh,preload:nh,preloadModule:th,preinitStyle:rh,preinitScript:lh,preinitModuleScript:ih};function yf(e,n,t){var r=document;if(typeof n=="string"&&n){var l=dn(n);l='link[rel="'+e+'"][href="'+l+'"]',typeof t=="string"&&(l+='[crossorigin="'+t+'"]'),gf.has(l)||(gf.add(l),e={rel:e,crossOrigin:t,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),Ie(n,"link",e),Ne(n),r.head.appendChild(n)))}}function Jp(e){yf("dns-prefetch",e,null)}function eh(e,n){yf("preconnect",e,n)}function nh(e,n,t){var r=document;if(e&&n&&r){var l='link[rel="preload"][as="'+dn(n)+'"]';n==="image"&&t&&t.imageSrcSet?(l+='[imagesrcset="'+dn(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(l+='[imagesizes="'+dn(t.imageSizes)+'"]')):l+='[href="'+dn(e)+'"]';var i=l;switch(n){case"style":i=Ir(e);break;case"script":i=Or(e)}xn.has(i)||(e=E({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),xn.set(i,e),r.querySelector(l)!==null||n==="style"&&r.querySelector(bl(i))||n==="script"&&r.querySelector(Rl(i))||(n=r.createElement("link"),Ie(n,"link",e),Ne(n),r.head.appendChild(n)))}}function th(e,n){var t=document;if(e){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+dn(r)+'"][href="'+dn(e)+'"]',i=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Or(e)}if(!xn.has(i)&&(e=E({rel:"modulepreload",href:e},n),xn.set(i,e),t.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Rl(i)))return}r=t.createElement("link"),Ie(r,"link",e),Ne(r),t.head.appendChild(r)}}}function rh(e,n,t){var r=document;if(e){var l=Gt(r).hoistableStyles,i=Ir(e);n=n||"default";var o=l.get(i);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(bl(i)))s.loading=5;else{e=E({rel:"stylesheet",href:e,"data-precedence":n},t),(t=xn.get(i))&&jc(e,t);var a=o=r.createElement("link");Ne(a),Ie(a,"link",e),a._p=new Promise(function(p,w){a.onload=p,a.onerror=w}),a.addEventListener("load",function(){s.loading|=1}),a.addEventListener("error",function(){s.loading|=2}),s.loading|=4,so(o,n,r)}o={type:"stylesheet",instance:o,count:1,state:s},l.set(i,o)}}}function lh(e,n){var t=document;if(e){var r=Gt(t).hoistableScripts,l=Or(e),i=r.get(l);i||(i=t.querySelector(Rl(l)),i||(e=E({src:e,async:!0},n),(n=xn.get(l))&&Sc(e,n),i=t.createElement("script"),Ne(i),Ie(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},r.set(l,i))}}function ih(e,n){var t=document;if(e){var r=Gt(t).hoistableScripts,l=Or(e),i=r.get(l);i||(i=t.querySelector(Rl(l)),i||(e=E({src:e,async:!0,type:"module"},n),(n=xn.get(l))&&Sc(e,n),i=t.createElement("script"),Ne(i),Ie(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},r.set(l,i))}}function oh(e,n,t){if(n=(n=T.current)?oo(n):null,!n)throw Error(m(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Ir(t.href),n=Gt(n).hoistableStyles,e=n.get(t),e||(e={type:"style",instance:null,count:0,state:null},n.set(t,e)),e):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Ir(t.href);var r=Gt(n).hoistableStyles,l=r.get(e);return l||(n=n.ownerDocument||n,l={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,l),xn.has(e)||sh(n,e,{rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},l.state)),l}return null;case"script":return typeof t.src=="string"&&t.async===!0?(t=Or(t.src),n=Gt(n).hoistableScripts,e=n.get(t),e||(e={type:"script",instance:null,count:0,state:null},n.set(t,e)),e):{type:"void",instance:null,count:0,state:null};default:throw Error(m(444,e))}}function Ir(e){return'href="'+dn(e)+'"'}function bl(e){return'link[rel="stylesheet"]['+e+"]"}function vf(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function sh(e,n,t,r){xn.set(n,t),e.querySelector(bl(n))||(e.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=e.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),Ie(n,"link",t),Ne(n),e.head.appendChild(n)))}function Or(e){return'[src="'+dn(e)+'"]'}function Rl(e){return"script[async]"+e}function wf(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+dn(t.href)+'"]');if(r)return n.instance=r,Ne(r),r;var l=E({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Ne(r),Ie(r,"style",l),so(r,t.precedence,e),n.instance=r;case"stylesheet":l=Ir(t.href);var i=e.querySelector(bl(l));if(i)return n.state.loading|=4,n.instance=i,Ne(i),i;r=vf(t),(l=xn.get(l))&&jc(r,l),i=(e.ownerDocument||e).createElement("link"),Ne(i);var o=i;return o._p=new Promise(function(s,a){o.onload=s,o.onerror=a}),Ie(i,"link",r),n.state.loading|=4,so(i,t.precedence,e),n.instance=i;case"script":return i=Or(t.src),(l=e.querySelector(Rl(i)))?(n.instance=l,Ne(l),l):(r=t,(l=xn.get(i))&&(r=E({},t),Sc(r,l)),e=e.ownerDocument||e,l=e.createElement("script"),Ne(l),Ie(l,"link",r),e.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(m(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,so(r,t.precedence,e));return n.instance}function so(e,n,t){for(var r=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,i=l,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===n)i=s;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function jc(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Sc(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var co=null;function xf(e,n,t){if(co===null){var r=new Map,l=co=new Map;l.set(t,r)}else l=co,r=l.get(t),r||(r=new Map,l.set(t,r));if(r.has(e))return r;for(r.set(e,null),t=t.getElementsByTagName(e),l=0;l<t.length;l++){var i=t[l];if(!(i[Fr]||i[De]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(n)||"";o=e+o;var s=r.get(o);s?s.push(i):r.set(o,[i])}}return r}function kf(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function ch(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async===!0&&!n.onLoad&&!n.onError&&typeof n.src=="string"&&n.src)return!0}return!1}var Il=null;function ah(){}function uh(e,n,t){if(Il===null)throw Error(m(475));var r=Il;if(n.type==="stylesheet"&&(typeof t.media!="string"||matchMedia(t.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var l=Ir(t.href),i=e.querySelector(bl(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(r.count++,r=ao.bind(r),e.then(r,r)),n.state.loading|=4,n.instance=i,Ne(i);return}i=e.ownerDocument||e,t=vf(t),(l=xn.get(l))&&jc(t,l),i=i.createElement("link"),Ne(i);var o=i;o._p=new Promise(function(s,a){o.onload=s,o.onerror=a}),Ie(i,"link",t),n.instance=i}r.stylesheets===null&&(r.stylesheets=new Map),r.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(r.count++,n=ao.bind(r),e.addEventListener("load",n),e.addEventListener("error",n))}}function dh(){if(Il===null)throw Error(m(475));var e=Il;return e.stylesheets&&e.count===0&&zc(e,e.stylesheets),0<e.count?function(n){var t=setTimeout(function(){if(e.stylesheets&&zc(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(t)}}:null}function ao(){if(this.count--,this.count===0){if(this.stylesheets)zc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var uo=null;function zc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,uo=new Map,n.forEach(fh,e),uo=null,ao.call(e))}function fh(e,n){if(!(n.state.loading&4)){var t=uo.get(e);if(t)var r=t.get(null);else{t=new Map,uo.set(e,t);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var o=l[i];(o.nodeName==="link"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),r=o)}r&&t.set(null,r)}l=n.instance,o=l.getAttribute("data-precedence"),i=t.get(o)||r,i===r&&t.set(null,l),t.set(o,l),this.count++,r=ao.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),n.state.loading|=4}}var Ec=N.Dispatcher;typeof document<"u"&&(Ec.current=kc);var jf=typeof reportError=="function"?reportError:function(e){console.error(e)};function Nc(e){this._internalRoot=e}fo.prototype.render=Nc.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(m(409));Ai(e,n,null,null)},fo.prototype.unmount=Nc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Wt(function(){Ai(null,e,null,null)}),n[Un]=null}};function fo(e){this._internalRoot=e}fo.prototype.unstable_scheduleHydration=function(e){if(e){var n=ue;e={blockedOn:null,target:e,priority:n};for(var t=0;t<St.length&&n!==0&&n<St[t].priority;t++);St.splice(t,0,e),t===0&&Ld(e)}};function Lc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function mo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Sf(){}function mh(e,n,t,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var p=Bi(o);i.call(p)}}var o=vd(n,r,e,0,null,!1,!1,"",Sf,null,null);return e._reactRootContainer=o,e[Un]=o.current,ql(e.nodeType===8?e.parentNode:e),Wt(),o}if(ff(e),typeof r=="function"){var s=r;r=function(){var p=Bi(a);s.call(p)}}var a=Us(e,0,!1,null,null,!1,!1,"",Sf,null,null);return e._reactRootContainer=a,e[Un]=a.current,ql(e.nodeType===8?e.parentNode:e),Wt(function(){Ai(n,a,t,r)}),a}function po(e,n,t,r,l){var i=t._reactRootContainer;if(i){var o=i;if(typeof l=="function"){var s=l;l=function(){var a=Bi(o);s.call(a)}}Ai(n,o,e,l)}else o=mh(t,n,e,l,r);return Bi(o)}function ho(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}var Tr=N.Dispatcher;N.Events=[Yt,Xt,ot,aa,ua,Rs];var Ol={findFiberByHostInstance:Lt,bundleType:0,version:"18.3.0-canary-14898b6a9-20240318",rendererPackageName:"react-dom"},ph={bundleType:Ol.bundleType,version:Ol.version,rendererPackageName:Ol.rendererPackageName,rendererConfig:Ol.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:D.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ma(e),e===null?null:e.stateNode},findFiberByHostInstance:Ol.findFiberByHostInstance||ep,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.0-canary-14898b6a9-20240318"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var go=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!go.isDisabled&&go.supportsFiber)try{Dr=go.inject(ph),Ge=go}catch{}}return ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=N,ve.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Lc(n))throw Error(m(299));return Zm(e,n,null,t)},ve.createRoot=function(e,n){if(!Lc(e))throw Error(m(299));var t=!1,r="",l=jf,i=null;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(i=n.unstable_transitionCallbacks)),n=Us(e,1,!1,null,null,t,!1,r,l,i,null),e[Un]=n.current,Ec.current=kc,ql(e.nodeType===8?e.parentNode:e),new Nc(n)},ve.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(m(188)):(e=Object.keys(e).join(","),Error(m(268,e)));return e=ma(n),e=e===null?null:e.stateNode,e},ve.flushSync=function(e){return Wt(e)},ve.hydrate=function(e,n,t){if(!mo(n))throw Error(m(299));return po(null,e,n,!0,t)},ve.hydrateRoot=function(e,n,t){if(!Lc(e))throw Error(m(299));var r=!1,l="",i=jf,o=null,s=null;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(o=t.unstable_transitionCallbacks),t.formState!==void 0&&(s=t.formState)),n=vd(n,null,e,1,t??null,r,!1,l,i,o,s),e[Un]=n.current,Ec.current=kc,ql(e),new fo(n)},ve.preconnect=function(e,n){var t=Tr.current;t&&typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,t.preconnect(e,n))},ve.prefetchDNS=function(e){var n=Tr.current;n&&typeof e=="string"&&n.prefetchDNS(e)},ve.preinit=function(e,n){var t=Tr.current;if(t&&typeof e=="string"&&n&&typeof n.as=="string"){var r=n.as,l=ho(r,n.crossOrigin),i=typeof n.integrity=="string"?n.integrity:void 0,o=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;r==="style"?t.preinitStyle(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:l,integrity:i,fetchPriority:o}):r==="script"&&t.preinitScript(e,{crossOrigin:l,integrity:i,fetchPriority:o,nonce:typeof n.nonce=="string"?n.nonce:void 0})}},ve.preinitModule=function(e,n){var t=Tr.current;if(t&&typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var r=ho(n.as,n.crossOrigin);t.preinitModuleScript(e,{crossOrigin:r,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0})}}else n==null&&t.preinitModuleScript(e)},ve.preload=function(e,n){var t=Tr.current;if(t&&typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var r=n.as,l=ho(r,n.crossOrigin);t.preload(e,r,{crossOrigin:l,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0})}},ve.preloadModule=function(e,n){var t=Tr.current;if(t&&typeof e=="string")if(n){var r=ho(n.as,n.crossOrigin);t.preloadModule(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:r,integrity:typeof n.integrity=="string"?n.integrity:void 0})}else t.preloadModule(e)},ve.render=function(e,n,t){if(!mo(n))throw Error(m(299));return po(null,e,n,!1,t)},ve.unmountComponentAtNode=function(e){if(!mo(e))throw Error(m(299));return e._reactRootContainer?(Wt(function(){po(null,null,e,!1,function(){e._reactRootContainer=null,e[Un]=null})}),!0):!1},ve.unstable_batchedUpdates=Rs,ve.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!mo(t))throw Error(m(299));if(e==null||e._reactInternals===void 0)throw Error(m(38));return po(e,n,t,!1,r)},ve.useFormState=function(e,n,t){return B.current.useFormState(e,n,t)},ve.useFormStatus=function(){return B.current.useHostTransitionStatus()},ve.version="18.3.0-canary-14898b6a9-20240318",ve}var Pf;function jh(){if(Pf)return _c.exports;Pf=1;function v(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(v)}catch(z){console.error(z)}}return v(),_c.exports=kh(),_c.exports}var bf;function Sh(){if(bf)return yo;bf=1;var v=jh();return yo.createRoot=v.createRoot,yo.hydrateRoot=v.hydrateRoot,yo}var zh=Sh(),rn=Mc();function Eh(...v){return v.length===1&&v[0]?v[0]:z=>{for(let N of v)typeof N=="function"?N(z):N!=null&&(N.current=z)}}var Tf=rn.createContext({assetBaseUrl:"/",imageLoader:({src:v})=>v,videoLoader:({src:v})=>v,resources:{},breakpoints:[],onError:v=>{console.error(v)}});const Nh=()=>document.readyState==="complete"||document.readyState==="interactive",Ml=[];let Rf=!1;const Lh=()=>{if(Nh()===!1){console.error("DOMContentLoaded event has not been fired yet");return}if(Rf)return;Rf=!0;const v=document.addEventListener,z=window.addEventListener,N=new Event("DOMContentLoaded"),m=new Event("load");window.addEventListener=(E,D,B)=>{E==="DOMContentLoaded"?Ml.push(()=>D.call(window,N)):(E==="load"&&Ml.push(()=>D.call(window,m)),z.call(window,E,D,B))},document.addEventListener=(E,D,B)=>{E==="DOMContentLoaded"?Ml.push(()=>D.call(document,N)):v.call(document,E,D,B)}},Ch=()=>{for(const v of Ml)v();Ml.length=0},qh={scriptTestIdPrefix:"client-"},_h=v=>new Promise((z,N)=>{const m=document.createElement("script"),E=v.hasAttribute("src"),D=v.type==="module";for(const{name:B,value:W}of v.attributes)m.setAttribute(B,W);if(m.dataset.testid!==void 0&&(m.dataset.testid=`${qh.scriptTestIdPrefix}${m.dataset.testid}`),E)m.addEventListener("load",()=>{z()}),m.addEventListener("error",N);else{if(D){const B=new Blob([v.innerText],{type:"text/javascript"}),W=URL.createObjectURL(B);import(W).then(z).catch(N).finally(()=>{URL.revokeObjectURL(W)});return}m.textContent=v.innerText}v.replaceWith(m),E===!1&&z()}),Rc=[];let Ic=!1;const Ph=async v=>{if(Rc.push(...v),await Promise.resolve(),!Ic){for(Lh(),Ic=!0;Rc.length>0;)await Rc.shift()();Ch(),Ic=!1}},bh=v=>{const z=v.querySelectorAll("script"),N=[],m=[];z.forEach(E=>{(E.hasAttribute("async")?m:N).push(()=>_h(E))});for(const E of m)E();Ph(N)},Rh=v=>{const{code:z,innerRef:N,...m}=v;return c.jsx("div",{ref:N,...m,style:{display:"block",padding:20},children:'Open the "Settings" panel to insert HTML code.'})},Df=()=>rn.useSyncExternalStore(()=>()=>{},()=>!1,()=>!0),Oc=v=>{if(!Df())return v.children},If=v=>{const{code:z,innerRef:N,...m}=v,E=rn.useRef(null),D=rn.useRef(!0),B=rn.useMemo(()=>({__html:z??""}),[z]);return rn.useEffect(()=>{const W=E.current;W&&D.current&&(D.current=!1,bh(W))},[]),c.jsx("div",{...m,ref:Eh(N,E),dangerouslySetInnerHTML:B})},Mf=v=>{const{code:z,innerRef:N,...m}=v;return c.jsx("div",{...m,ref:N,dangerouslySetInnerHTML:{__html:z??""}})},Ih=Mf,L=rn.forwardRef((v,z)=>{const{code:N,executeScriptOnCanvas:m,clientOnly:E,children:D,...B}=v,{renderer:W}=rn.useContext(Tf),se=Df(),[K]=rn.useState(se);return N===void 0||String(N).trim().length===0?c.jsx(Rh,{innerRef:z,...B}):K?E!==!0?c.jsx(Mf,{innerRef:z,code:N,...B}):c.jsx(Oc,{children:c.jsx(If,{innerRef:z,code:N,...B})}):W==="canvas"&&m!==!0?c.jsx(Oc,{children:c.jsx(Ih,{innerRef:z,code:N,...B})}):c.jsx(Oc,{children:c.jsx(If,{innerRef:z,code:N,...B},N)})});L.displayName="HtmlEmbed";const Ff=rn.forwardRef(({type:v="submit",children:z,...N},m)=>c.jsx("button",{type:v,...N,ref:m,children:z}));Ff.displayName="Button";var Oh=[16,32,48,64,96,128,256,384],Dc=[640,750,828,1080,1200,1920,2048,3840],Dl=[...Oh,...Dc],Th=(v,z)=>{if(z){const E=/(^|\s)(1?\d?\d)vw/g,D=[];for(let B;B=E.exec(z);B)D.push(Number.parseInt(B[2],10));if(D.length){const B=Math.min(...D)*.01;return{widths:Dl.filter(W=>W>=Dc[0]*B),kind:"w"}}return{widths:Dl,kind:"w"}}if(v==null)return{widths:Dc,kind:"w"};const N=2;let m=Dl.findIndex(E=>E>=N*v);return m=m<0?Dl.length:m,{widths:Dl.slice(0,m+1),kind:"w"}},Dh=({src:v,width:z,quality:N,sizes:m,loader:E})=>{const{widths:D,kind:B}=Th(z,m);return{sizes:!m&&B==="w"?"100vw":m,srcSet:D.map((W,se)=>`${E({src:v,quality:N,width:W})} ${B==="w"?W:se+1}${B}`).join(", "),src:E({src:v,quality:N,width:D[D.length-1]})}},Of=v=>{if(typeof v=="number")return Math.round(v);if(typeof v=="string"){const z=Number.parseFloat(v);if(!Number.isNaN(z))return Math.round(z)}},Mh="(min-width: 1280px) 50vw, 100vw",Fh=80,$h=v=>{try{return new URL(v),!0}catch{return!1}},Ah=v=>{const z=Of(v.width),N=Math.max(Math.min(Of(v.quality)??Fh,100),0);if(v.src!=null&&v.src!==""){if(v.srcSet==null&&v.optimize){const E=v.sizes??(v.width==null?Mh:void 0);return Dh({src:v.src,width:z,quality:N,sizes:E,loader:v.loader})}const m={src:$h(v.src)?v.src:v.loader({src:v.src,format:"raw"})};return v.srcSet!=null&&(m.srcSet=v.srcSet),v.sizes!=null&&(m.sizes=v.sizes),m}},$f=rn.forwardRef(({quality:v,loader:z,optimize:N=!0,loading:m="lazy",decoding:E="async",...D},B)=>{const W=Ah({src:D.src,srcSet:D.srcSet,sizes:D.sizes,width:D.width,quality:v,loader:z,optimize:N})??{src:Bh};return c.jsx("img",{alt:"",...D,...W,decoding:E,loading:m,ref:B})});$f.displayName="Image";var Bh=`data:image/svg+xml;base64,${btoa(`<svg
  width="140"
  height="140"
  viewBox="0 0 600 600"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  >
  <rect width="600" height="600" fill="#DFE3E6" />
  <path
    fill-rule="evenodd"
    clip-rule="evenodd"
    d="M450 170H150C141.716 170 135 176.716 135 185V415C135 423.284 141.716 430 150 430H450C458.284 430 465 423.284 465 415V185C465 176.716 458.284 170 450 170ZM150 145C127.909 145 110 162.909 110 185V415C110 437.091 127.909 455 150 455H450C472.091 455 490 437.091 490 415V185C490 162.909 472.091 145 450 145H150Z"
    fill="#C1C8CD"
  />
  <path
    d="M237.135 235.012C237.135 255.723 220.345 272.512 199.635 272.512C178.924 272.512 162.135 255.723 162.135 235.012C162.135 214.301 178.924 197.512 199.635 197.512C220.345 197.512 237.135 214.301 237.135 235.012Z"
    fill="#C1C8CD"
  />
  <path
    d="M160 405V367.205L221.609 306.364L256.552 338.628L358.161 234L440 316.043V405H160Z"
    fill="#C1C8CD"
  />
</svg>`)}`;const Oe=rn.forwardRef(({loading:v="lazy",width:z,height:N,optimize:m=!0,decoding:E,$webstudio$canvasOnly$assetId:D,...B},W)=>{const se=String(B.src??""),{imageLoader:K,renderer:pe}=rn.useContext(Tf);let b=E,_=se;return pe==="canvas"&&(v="eager",b="sync",_=D??se,z!==void 0&&N!==void 0&&Number.isNaN(z)&&Number.isNaN(N)&&(m=!1,z=void 0,N=void 0)),c.jsx($f,{loading:v,decoding:b,optimize:m,width:z,height:N,...B,loader:K,src:se,ref:W},_)});Oe.displayName="Image";const Vh="Ahmad Al-Atoum portfolio",Hh=[{id:"YCPIs8QcqE2azBt5Hl5TK"},{id:"F-CrB0B803_O7VRTyT29D",maxWidth:1024},{id:"4keWtw8gmevDDbImI-kpA",maxWidth:767},{id:"S0UDRz-02XlrMzIcW-THu",maxWidth:479}],Qh="a0-icon_kufO3Tx8uyWDSVARqOQ_Q.svg",Yh=["Nunito-VariableFont_wght_goDtAs4z9KN7IrciPk9C9.ttf"],Xh=[],Uh=()=>c.jsx(c.Fragment,{}),Gh=v=>c.jsxs("body",{className:"w-element c64f30i c5gnqr6",children:[c.jsxs("div",{className:"w-element c1k711ez c80onsy cg84maq cnfeclo c1mipx7o c16ecux4 cpfnxww conrv",children:[c.jsx(L,{code:`<style>
.conrv {
  pointer-events: none !important;
}
.conrv .a {
  pointer-events: auto !important;
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
.br { border-radius: clamp(25px, 3vw, 30px); }

/* tablet ≤1024px */
@media (max-width:1024px){
  .br { border-radius: 3vw; }
}

/* mobile ≤767px */
@media (max-width:767px){
  .br { border-radius: 4vw; }
}

/* mobile landscape ≤479px */
@media (max-width:479px){
  .br { border-radius: 4vw; }
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
.brs { border-radius: clamp(25px, 4.5vw, 40px); }

/* tablet ≤1024px */
@media (max-width:1024px){
  .brs { border-radius: 6vw; }
}

/* mobile ≤767px */
@media (max-width:767px){
  .brs { border-radius: 7vw; }
}

/* mobile landscape ≤479px */
@media (max-width:479px){
  .brs { border-radius: 7vw; }
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
.brr { border-top-right-radius: clamp(25px, 3vw, 30px); border-bottom-right-radius: clamp(25px, 3vw, 30px); }
.brl { border-top-left-radius: clamp(25px, 3vw, 30px); border-bottom-left-radius: clamp(25px, 3vw, 30px); }

@media (max-width:1024px){
  .brr { border-top-right-radius: 3vw; border-bottom-right-radius: 3vw; }
  .brl { border-top-left-radius: 3vw; border-bottom-left-radius: 3vw; }
}

@media (max-width:767px){
  .brr { border-top-right-radius: 4vw; border-bottom-right-radius: 4vw; }
  .brl { border-top-left-radius: 4vw; border-bottom-left-radius: 4vw; }
}

@media (max-width:479px){
  .brr { border-top-right-radius: 4vw; border-bottom-right-radius: 4vw; }
  .brl { border-top-left-radius: 4vw; border-bottom-left-radius: 4vw; }
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
.igt {
  height: auto;
  width: 75%;
}

@media (max-width:1024px){
  .igt { width: 80%; }
}

@media (max-width:767px){
  .igt { width: 85%; }
}

@media (max-width:479px){
  .igt { width: 90%; }
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
.ig {
  height: auto;
  width: 65%;
}

@media (max-width:1024px){
  .ig { width: 75%; }
}

@media (max-width:767px){
  .ig { width: 80%; }
}

@media (max-width:479px){
  .ig { width: 85%; }
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
.s { margin-bottom: 70px; }

@media (max-width:1024px){
  .s { margin-bottom: 60px; }
}

@media (max-width:767px){
  .s { margin-bottom: 50px; }
}

@media (max-width:479px){
  .s { margin-bottom: 40px; }
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
.sb { margin-bottom: 100px; }

@media (max-width:1024px){
  .sb { margin-bottom: 100px; }
}

@media (max-width:767px){
  .sb { margin-bottom: 75px; }
}

@media (max-width:479px){
  .sb { margin-bottom: 60px; }
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
.t { margin-bottom: 10px; }

@media (max-width:1024px){
  .t { margin-bottom: 10px; }
}

@media (max-width:767px){
  .t { margin-bottom: 6px; }
}

@media (max-width:479px){
  .t { margin-bottom: 4px; }
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
.ts { font-size: 20px; }

@media (max-width:1024px){
  .ts { font-size: 18px; }
}

@media (max-width:767px){
  .ts { font-size: 16px; }
}

@media (max-width:479px){
  .ts { font-size: 15px; }
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
.tsv { font-size: 20px; }

@media (max-width:1024px){
  .tsv { font-size: 18px; }
}

@media (max-width:767px){
  .tsv { font-size: 16px; }
}

@media (max-width:479px){
  .tsv { font-size: 12px; }
}
</style>
`,className:"w-html-embed"}),c.jsxs("div",{className:"w-element cpfnxww",children:[c.jsx(L,{code:`<style>
.tspik { font-size: 18px; }

@media (max-width:1024px){
  .tspik { font-size: 18px; }
}

@media (max-width:767px){
  .tspik { font-size: clamp(12px, 2.5vw, 16px); }
}

@media (max-width:479px){
  .tspik { font-size: 15px; }
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
.tspiks { font-size: 16px; }

@media (max-width:1024px){
  .tspiks { font-size: 16px; }
}

@media (max-width:767px){
  /* الحجم يعتمد على عرض الشاشة لكن بين 12px و 18px */
  .tspiks { font-size: clamp(10px, 2.5vw, 15px); }
}

@media (max-width:479px){
  .tspiks { font-size: 14px; }
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  .piksz {
    width: 30%;       /* الافتراضي لجميع الشاشات */
    min-width: 270px; /* أقل عرض ممكن */
    max-width: 307px; /* أكبر عرض ممكن */
  }

  /* Breakpoint ≤ 1024px */
  @media (max-width: 1024px) {
    .piksz {
      width: 45%;
      min-width: 300px;
      max-width: 400px;
    }
  }

  /* Breakpoint ≤ 767px */
  @media (max-width: 767px) {
    .piksz {
      width: 45%;
      min-width: 200px;
      max-width: 307px;
    }
  }

  /* Breakpoint ≤ 479px */
  @media (max-width: 479px) {
    .piksz {
      width: 80%;
      min-width: 230px;
      max-width: 350px;
    }
  }
</style>
`,className:"w-html-embed"})]})]}),c.jsxs("div",{id:"sheet",className:"w-element c4e84yo c4bjuep cg84maq c10n4nm8 c1j048c8 cpfnxww cnv7wc5 c1sj04rb c1k2mm99 cmg7rii c9ji1tw cbgszut c1kzetkc celkt3y c1bs3651 ccu1xbv c14r7808 c1vnd4sc c5q88ef cy4bl3o",children:[c.jsx(L,{code:`<style>
  #sheet {
    overflow: auto;
  }
</style>`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
/* Sheet styles - keep your existing styles */
#sheet {
  position: fixed;
  top: 0;
  right: -65%; /* Start off-screen */
  width: 65%;
  height: 100%;
  overflow: auto;
  transition: right 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94); /* Fast start, slow end */
  z-index: 1000;
}

#sheet > * {
  position: relative;
}

/* Backdrop overlay - this will be a separate element */
.sheet-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  backdrop-filter: blur(0px) brightness(100%) grayscale(0%);
  transition: backdrop-filter 0.25s ease, opacity 0.25s ease;
  opacity: 0;
  pointer-events: none;
  z-index: 999; /* Behind the sheet */
}

/* When sheet is active */
#sheet.active {
  right: 0;
}

.sheet-backdrop.active {
  backdrop-filter: blur(20px) brightness(50%) grayscale(100%);
  opacity: 1;
  pointer-events: all;
}

/* Optional: Prevent body scroll when sheet is open */
body.sheet-open {
  overflow: hidden;
}

/* Responsive adjustments - only width changes */
@media (max-width: 1024px) {
  #sheet {
    width: 65%;
    max-width: 600px;
    right: -65%;
  }
}

@media (max-width: 767px) {
  #sheet {
    width: 75%;
    right: -75%;
  }
}

@media (max-width: 479px) {
  #sheet {
    width: 85%;
    right: -85%;
  }
}
</style>

<script>
document.addEventListener('DOMContentLoaded', function() {
  const sheet = document.getElementById('sheet');
  const openButton = document.getElementById('butsht');
  const closeButton = document.getElementById('close');
  
  // Create backdrop element
  const backdrop = document.createElement('div');
  backdrop.className = 'sheet-backdrop';
  document.body.appendChild(backdrop);
  
  // Function to close sheet
  function closeSheet() {
    sheet.classList.remove('active');
    backdrop.classList.remove('active');
    document.body.classList.remove('sheet-open');
  }
  
  // Open sheet
  if (openButton) {
    openButton.addEventListener('click', function() {
      sheet.classList.add('active');
      backdrop.classList.add('active');
      document.body.classList.add('sheet-open');
    });
  }
  
  // Close sheet
  if (closeButton) {
    closeButton.addEventListener('click', closeSheet);
  }
  
  // Close when clicking on backdrop
  backdrop.addEventListener('click', closeSheet);
  
  // Close sheet when screen is above 1024px
  function handleResize() {
    if (window.innerWidth > 1024 && sheet.classList.contains('active')) {
      closeSheet();
    }
  }
  
  // Check on resize and initial load
  window.addEventListener('resize', handleResize);
  handleResize(); // Check on initial load
});
<\/script>`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
/* Individual classes - no inheritance issues */
.bggdnt1 {
  background: linear-gradient(to right, 
    #242424 0%, 
    #2a2a2a 30%, 
    #2a2a2a 70%, 
    #242424 100%);
  background-size: 150% 100%;
  animation: gradientFlow1 15s ease-in-out infinite;
}

.bggdnt2 {
  background: linear-gradient(to right, 
    #222222 0%, 
    #282828 30%, 
    #282828 70%, 
    #222222 100%);
  background-size: 150% 100%;
  animation: gradientFlow2 25s ease-in-out infinite;
}

.bggdnt3 {
  background: linear-gradient(to right, 
    #202020 0%, 
    #262626 30%, 
    #262626 70%, 
    #202020 100%);
  background-size: 150% 100%;
  animation: gradientFlow3 12s ease-in-out infinite;
}

.bggdnt4 {
  background: linear-gradient(to right, 
    #1e1e1e 0%, 
    #242424 30%, 
    #242424 70%, 
    #1e1e1e 100%);
  background-size: 150% 100%;
  animation: gradientFlow4 18s ease-in-out infinite;
}

/* Separate keyframes for each class to ensure they work */
@keyframes gradientFlow1 {
  0% { background-position: -50% 0%; }
  50% { background-position: 150% 0%; }
  100% { background-position: -50% 0%; }
}

@keyframes gradientFlow2 {
  0% { background-position: -50% 0%; }
  50% { background-position: 150% 0%; }
  100% { background-position: -50% 0%; }
}

@keyframes gradientFlow3 {
  0% { background-position: -50% 0%; }
  50% { background-position: 150% 0%; }
  100% { background-position: -50% 0%; }
}

@keyframes gradientFlow4 {
  0% { background-position: -50% 0%; }
  50% { background-position: 150% 0%; }
  100% { background-position: -50% 0%; }
}
</style>`,className:"w-html-embed"}),c.jsxs("div",{className:"w-element cj0wpx3",children:[c.jsx(L,{code:`<style>
/* Premium Reflection Effect - No Shadows */
.hvttq {
  position: relative;
  transition: all 280ms cubic-bezier(0.25, 1, 0.5, 1);
  will-change: transform;
  -webkit-tap-highlight-color: transparent;
  overflow: hidden;
  border-radius: 12px;
}

/* Multi-layer reflection system */
.hvttq::before,
.hvttq::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  transition: all 480ms cubic-bezier(0.25, 1, 0.3, 1);
}

/* Primary reflection layer */
.hvttq::before {
  background: linear-gradient(
    135deg,
    rgba(255,255,255,0) 0%,
    rgba(255,255,255,0.12) 15%,
    rgba(255,255,255,0.25) 35%,
    rgba(255,255,255,0.12) 55%,
    rgba(255,255,255,0) 70%
  );
  mix-blend-mode: soft-light;
  transform: translateX(-45%) skewX(-15deg) scaleX(1.2);
  opacity: 0;
  filter: blur(0.5px);
}

/* Secondary reflection layer for depth */
.hvttq::after {
  background: radial-gradient(
    circle at 30% 50%,
    rgba(255,255,255,0.2) 0%,
    rgba(255,255,255,0.1) 25%,
    rgba(255,255,255,0) 60%
  );
  mix-blend-mode: overlay;
  opacity: 0;
  transform: scale(1.5) translateX(-20%);
}

/* Hover States - Multi-layer activation */
.hvttq:hover {
  transform: translateY(-1px) scale(1.02);
}

.hvttq:hover::before {
  opacity: 0.8;
  transform: translateX(45%) skewX(-15deg) scaleX(1.2);
  transition-delay: 0ms;
}

.hvttq:hover::after {
  opacity: 0.4;
  transform: scale(1.2) translateX(10%);
  transition-delay: 80ms;
}

/* Pressed State */
.hvttq.pressed {
  transform: translateY(0px) scale(0.98);
  transition-duration: 180ms;
}

.hvttq.pressed::before {
  opacity: 0.9;
  transform: translateX(45%) skewX(-15deg) scaleX(1.1);
  transition-duration: 220ms;
  filter: blur(0.3px);
}

.hvttq.pressed::after {
  opacity: 0.3;
  transform: scale(1.1) translateX(8%);
  transition-duration: 180ms;
}

/* Active state for buttons */
.hvttq:active {
  transform: scale(0.97);
  transition-duration: 120ms;
}

/* Focus state for accessibility */
.hvttq:focus {
  outline: 2px solid rgba(255,255,255,0.3);
  outline-offset: 2px;
}

/* Different reflection angles for variety */
.hvttq.reflection-45::before {
  background: linear-gradient(
    45deg,
    rgba(255,255,255,0) 0%,
    rgba(255,255,255,0.12) 15%,
    rgba(255,255,255,0.25) 35%,
    rgba(255,255,255,0.12) 55%,
    rgba(255,255,255,0) 70%
  );
}

.hvttq.reflection-90::before {
  background: linear-gradient(
    90deg,
    rgba(255,255,255,0) 0%,
    rgba(255,255,255,0.12) 15%,
    rgba(255,255,255,0.25) 35%,
    rgba(255,255,255,0.12) 55%,
    rgba(255,255,255,0) 70%
  );
}

/* Reduced motion respect */
@media (prefers-reduced-motion: reduce) {
  .hvttq,
  .hvttq::before,
  .hvttq::after {
    transition: opacity 120ms ease !important;
    transform: none !important;
    animation: none !important;
  }
  
  .hvttq:hover {
    transform: none !important;
  }
}

/* Performance optimization */
@media (prefers-reduced-transparency: reduce) {
  .hvttq::before,
  .hvttq::after {
    opacity: 0.5 !important;
    mix-blend-mode: normal !important;
  }
}
</style>`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
@media (max-width:299px){
  .mns { font-size: 14px; }
}
</style>
<style>
@media (max-width:299px){
  .mnss { font-size: 8px; }
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  /* الحالة الابتدائية = قيم إطار 0% */
  #mynme, #abtnma, #potnma, #connma {
    display:inline-block;
    font-family:"Nunito",system-ui,-apple-system,"Segoe UI",Roboto,Arial;
    font-weight:900;
    letter-spacing:1px;
    -webkit-background-clip:text;
            background-clip:text;
    -webkit-text-fill-color:transparent;

    background-image: linear-gradient(90deg,
      hsl(0 0% 88%) 0%,
      hsl(0 0% 82%) 20%,
      hsl(0 0% 76%) 40%,
      hsl(0 0% 70%) 60%,
      hsl(0 0% 64%) 80%,
      hsl(0 0% 58%) 100%);
    background-position: 0% 50%;
    background-size: 300% 100%;
    text-shadow:
      0 0 6px rgba(255,255,255,0.18),
      0 0 20px rgba(220,220,220,0.08);
  }

  @keyframes moveGray {
    0%   { background-position: 0% 50%; }
    100% { background-position: 100% 50%; }
  }

  @keyframes pulseGlow {
    0% {
      text-shadow:
        0 0 6px rgba(255,255,255,0.18),
        0 0 20px rgba(220,220,220,0.08);
    }
    50% {
      text-shadow:
        0 0 14px rgba(255,255,255,0.45),
        0 0 40px rgba(240,240,240,0.25);
    }
    100% {
      text-shadow:
        0 0 6px rgba(255,255,255,0.18),
        0 0 20px rgba(220,220,220,0.08);
    }
  }

  #mynme.animate, #abtnma.animate, #potnma.animate, #connma.animate {
    animation:
      moveGray 8s linear infinite both,
      pulseGlow 3s ease-in-out infinite both;
    -webkit-animation:
      moveGray 8s linear infinite both,
      pulseGlow 3s ease-in-out infinite both;
    will-change: background-position, text-shadow;
  }

  #mynme:hover, #mynme:focus,
  #abtnma:hover, #abtnma:focus,
  #potnma:hover, #potnma:focus,
  #connma:hover, #connma:focus { transform: none; }

  @media (prefers-reduced-motion: reduce){
    #mynme, #abtnma, #potnma, #connma,
    #mynme.animate, #abtnma.animate, #potnma.animate, #connma.animate { 
      animation: none !important; 
      -webkit-animation: none !important; 
    }
  }
</style>

<script>
  (function(){
    const elements = ['mynme', 'abtnma', 'potnma', 'connma'];
    elements.forEach(id => {
      const el = document.getElementById(id);
      if(el) setTimeout(()=> el.classList.add('animate'), 80);
    });
  })();
<\/script>
`,className:"w-html-embed"})]}),c.jsxs("div",{className:"w-element c1k711ez cg84maq c80onsy cmnm5lp c4bjuep cysauo9 cnfesr3 c5pdrir c1yp7gry c10zw92d cqqsz73 c1rjny0j",children:[c.jsx("div",{className:"w-element c1ol47mi c15avxq2 cz5858k cb58feq c1d90cdb c16dq3wz csy4mmg c10mzwmn c9vj533 cmi4vz9 c1q5hbi cu0pw57 c16ojg6p c1ikqt4 chrbnni c7vzf21 cuzy1hj cszg1h0 cr7vtct cf4apxf clerann c1fc288l c19qu6nb c13urki2 c11w0xh9 cbzovzm c162bfh c1e5nqfa ckir6nt c5a0u9k cesdsum c139r6id czluxf"}),c.jsxs("button",{id:"close",className:"w-element cqyzrbs cpg872i cnfesr3 c162bfh c1awfcsr c1gjylz5 cfsp0r7 cjyuad1 c11berne c18uq1bw cwt5mma cerp04g cputrul c1nzouor c10tbj4p c16kfh3r c1mzjk79 c1tcnx8e c1ieks5j c26lehp cee95wv ceqd4lq c18rd5ub cgw2zoe c1ur5elw c1b2uix1 c1t2jeov c13dm5w9 clxg8dr c145qpv4 c15e4uqn c8zfiw9 c12z4ohs c1jry41h c1qdvjb9 a",children:[c.jsx(Oe,{src:"/assets/close_3vfjS_vUbeWzYCOht5Q0L.svg",width:800,height:800,alt:"",id:"",className:"w-image c1d90cdb cmnm5lp c4bjuep cnksjnh c2edt9i c17s4uyd cnyylhv c5dlpnz cm609h cxyrss2 cz24b4s cpg872i ceoofrt c112pa8d chys0j6 c1iful7x cjrbmhf c162bfh c5a0u9k c1e5nqfa ckir6nt c1acpaab clhqhjb c5gnqr6 calex4e c1po55lu"}),c.jsx("div",{className:"w-element cmxtnoj ctb7tk8 ckir6nt c162bfh c5a0u9k c1xbtjlb c13kezr cmg7rii c9ji1tw cbgszut c1kzetkc celkt3y c1e5nqfa czz0a2v c1tya1iv c1o9ahxo c13p8uj1 c2edt9i c1vnd4sc cewvm5n"}),c.jsx(L,{code:`<style>
#close {
  pointer-events: auto;
  cursor: pointer;
}
</style>`,className:"w-html-embed"})]})]}),c.jsx("div",{className:"w-element c1k711ez cg84maq c80onsy cmnm5lp c4bjuep cysauo9 cnfesr3 c1l7ipqg c45797g s",children:c.jsxs("div",{id:"",className:"w-element c6afaqd cnfesr3 c1rbrlxh c1mj7ed7 c1dllvho c1suzimk c1b5tg0f c1716jg5 c1d8x64a c1g37hm0 c1056g5z cd9qev0 c1hqs2s8 cmi7x3q c12sx8ra c1e8ss4p c1x239qc cggx8xz c1wp46mz c109n95i c1nlc8m c6tetxn c1otuhou c1iwifcx c1xcmxly c14r7808 cyokpxk cq24vc3 cocciek cxoijcu c1xb71wb ce8g8hd hvttq bggdnt1",children:[c.jsx("a",{href:"/",className:"w-element cqqj37n c18lp2fx c1l38v1n cvu7qsa c12mmh4v c15sed73 c1hfinzg ckir6nt c1xx3lum cnkwtxm c1iful7x ceoofrt cnksjnh a"}),c.jsxs("div",{className:"w-element c1lr52rc cyokpxk cocciek cq24vc3 cq0ksy6 c489oqq ceoofrt c6afaqd c1rbrlxh c1mj7ed7 cbflpsb c1b49m32",children:[c.jsx("div",{id:"mynme",className:"w-element cnfesr3 c1rbrlxh ctevtmg c1nkbsk1 c18hy4ps cvd25i5 c17z7xw4 c1ykpwxd c5pdrir cbquj72 c64etek c1hc0c10 clhqhjb mns",children:"Ahamad Al-Atoum"}),c.jsx("div",{id:"",className:"w-element cnfesr3 ctevtmg c1nkbsk1 cxi689 cvd25i5 c17z7xw4 ckw929k c5pdrir ckhq2br c1rbrlxh crpu0k4 c142qx8d clhqhjb mnss",children:"GRAPHIC DESIGNER"})]})]})}),c.jsx("div",{className:"w-element c1k711ez cg84maq c80onsy cmnm5lp c4bjuep cysauo9 cnfesr3 c1l7ipqg c45797g s",children:c.jsx("div",{id:"lnieas",className:"w-element cvibtew cudo4ul c1rbrlxh c1mj7ed7",children:c.jsx(L,{code:`<style>
#lnieas {
  position: relative;
  height: 2px; /* ارتفاع الخط */
  background: linear-gradient(90deg, #888 0%, #ccc 50%, #888 100%);
  overflow: hidden;

  /* توهج خفيف */
  box-shadow: 0 0 4px rgba(200,200,200,0.4);
}

/* الانيميشن لتدرج الرمادي يتحرك */
@keyframes graySlide {
  0% { background-position: -200% 0; }
  50% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

#lnieas {
  background-size: 300% 100%;
  animation: graySlide 4s linear infinite;
}
</style>
`,className:"w-html-embed"})})}),c.jsxs("div",{className:"w-element c1k711ez cg84maq c80onsy cmnm5lp c4bjuep cysauo9 cnfesr3 c1l7ipqg c1lr52rc cyokpxk cgh9g06 c5789rr c1y5t6mn cocciek c45797g c1xfpbhq c1n6v2ji",children:[c.jsxs("div",{id:"",className:"w-element cudo4ul cnfesr3 c1rbrlxh c1mj7ed7 c1dllvho c1suzimk cmvr6kw cmg7rii c9ji1tw cbgszut c1kzetkc celkt3y c1hqs2s8 cmi7x3q c12sx8ra c1e8ss4p c1x239qc cggx8xz c1wp46mz c109n95i c1nlc8m c6tetxn c1otuhou c1iwifcx c1xcmxly c14r7808 cyokpxk cq24vc3 cocciek cxoijcu c1xb71wb c1eruy8s c1wkxjza c5dlpnz cm609h cxyrss2 c1vnd4sc c1ds0pj7 cmn9vas c6frhfg c19x0szg hvttq bggdnt2",children:[c.jsx("a",{href:"/about",className:"w-element cqqj37n c18lp2fx c1l38v1n cvu7qsa c12mmh4v c15sed73 c1hfinzg ckir6nt c1xx3lum cnkwtxm c1iful7x ceoofrt cnksjnh a"}),c.jsxs("div",{className:"w-element c1lr52rc cyokpxk cocciek cq24vc3 ciw4043 cqrj8bi ceoofrt c6afaqd c1rbrlxh c1mj7ed7 cnfesr3 c1xbtjlb cu7r1wq c6qi8w5 c1j1v49v",children:[c.jsx("div",{id:"abtnma",className:"w-element cnfesr3 c1rbrlxh ctevtmg c1nkbsk1 c18hy4ps cvd25i5 c17z7xw4 c1ykpwxd c5pdrir cbquj72 c64etek c1hc0c10 clhqhjb mns",children:"About"}),c.jsx("div",{id:"",className:"w-element cnfesr3 ctevtmg c1nkbsk1 cxi689 cvd25i5 c17z7xw4 ckw929k c5pdrir ckhq2br c1rbrlxh crpu0k4 c142qx8d clhqhjb mnss",children:"Get To Know Me"})]})]}),c.jsxs("div",{id:"",className:"w-element cudo4ul cnfesr3 c1rbrlxh c1mj7ed7 c1dllvho c1suzimk cmvr6kw cmg7rii c9ji1tw cbgszut c1kzetkc celkt3y c1hqs2s8 cmi7x3q c12sx8ra c1e8ss4p c1x239qc cggx8xz c1wp46mz c109n95i c1nlc8m c6tetxn c1otuhou c1iwifcx c1xcmxly c14r7808 cyokpxk cq24vc3 cocciek cxoijcu c1xb71wb c1eruy8s c1wkxjza c5dlpnz cm609h cxyrss2 c1vnd4sc c1ds0pj7 cmn9vas c6frhfg c19x0szg hvttq bggdnt3",children:[c.jsx("a",{href:"/portfolio",className:"w-element cqqj37n c18lp2fx c1l38v1n cvu7qsa c12mmh4v c15sed73 c1hfinzg ckir6nt c1xx3lum cnkwtxm c1iful7x ceoofrt cnksjnh a"}),c.jsxs("div",{className:"w-element c1lr52rc cyokpxk cocciek cq24vc3 ciw4043 cqrj8bi ceoofrt c6afaqd c1rbrlxh c1mj7ed7 cnfesr3 c1xbtjlb cu7r1wq c6qi8w5 c1j1v49v",children:[c.jsx("div",{id:"potnma",className:"w-element cnfesr3 c1rbrlxh ctevtmg c1nkbsk1 c18hy4ps cvd25i5 c17z7xw4 c1ykpwxd c5pdrir cbquj72 c64etek c1hc0c10 clhqhjb mns",children:"Portfolio"}),c.jsx("div",{id:"",className:"w-element cnfesr3 ctevtmg c1nkbsk1 cxi689 cvd25i5 c17z7xw4 ckw929k c5pdrir ckhq2br c1rbrlxh crpu0k4 c142qx8d clhqhjb mnss",children:"Explore My Projects"})]})]}),c.jsxs("div",{id:"",className:"w-element cudo4ul cnfesr3 c1rbrlxh c1mj7ed7 c1dllvho c1suzimk cmvr6kw cmg7rii c9ji1tw cbgszut c1kzetkc celkt3y c1hqs2s8 cmi7x3q c12sx8ra c1e8ss4p c1x239qc cggx8xz c1wp46mz c109n95i c1nlc8m c6tetxn c1otuhou c1iwifcx c1xcmxly c14r7808 cyokpxk cq24vc3 cocciek cxoijcu c1xb71wb c1eruy8s c1wkxjza c5dlpnz cm609h cxyrss2 c1ml96fe c1vnd4sc c1ds0pj7 cmn9vas c6frhfg c19x0szg hvttq bggdnt4",children:[c.jsx("a",{href:"/contact",className:"w-element cqqj37n c18lp2fx c1l38v1n cvu7qsa c12mmh4v c15sed73 c1hfinzg ckir6nt c1xx3lum cnkwtxm c1iful7x ceoofrt cnksjnh a"}),c.jsxs("div",{className:"w-element c1lr52rc cyokpxk cocciek cq24vc3 ciw4043 cqrj8bi ceoofrt c6afaqd c1rbrlxh c1mj7ed7 cnfesr3 c1xbtjlb cu7r1wq c6qi8w5 c1j1v49v",children:[c.jsx("div",{id:"connma",className:"w-element cnfesr3 c1rbrlxh ctevtmg c1nkbsk1 c18hy4ps cvd25i5 c17z7xw4 c1ykpwxd c5pdrir cbquj72 c64etek c1hc0c10 clhqhjb mns",children:"Contact"}),c.jsx("div",{id:"",className:"w-element cnfesr3 ctevtmg c1nkbsk1 cxi689 cvd25i5 c17z7xw4 ckw929k c5pdrir ckhq2br c1rbrlxh crpu0k4 c142qx8d clhqhjb mnss",children:"Get In Touch"})]})]})]})]}),c.jsx("div",{id:"eflr",className:"w-element cxpd75l c4e84yo c80onsy cg84maq c1qopvmi cfjln0j c1492grr c1552qoi conrv"}),c.jsx("div",{className:"w-element cmnm5lp c64f30i c1d90cdb c1a2p5xx ceqp4yr cd31ti9 czk9wbn cb58feq cz5858k cgib29q csjpxoz c1iful7x c1gw4kzz c1l38v1n c124pka3 clhqhjb csoi4ow conrv",children:c.jsxs("div",{id:"topper",className:"w-element c1qkrsu2 c92quwq cz5858k cb58feq c1lrfg6m c1d90cdb ceqp4yr c17entnq c6dv0sd c7i92r c13xyh0y cn31wgw cnksjnh c1rs4vdq c1mxdzty c1ko6y21 c1d2kg3 c1l38v1n cbohlw7 c18jfrdt c1ct3c7h cxhs63o cyqn825 clhqhjb",children:[c.jsx("div",{className:"w-element cqy64qs cmnm5lp c4bjuep c1k711ez c80onsy cg84maq c1ntl1p ccx37m8 c1kceig3 cjn2s1c c1prrjrp cvb2c3z cdyho8i cr7jlrk c1ydd5jb",children:c.jsx("div",{id:"a1",className:"w-element cvnd9hk cb8isn9 c1thj0i8 c16em005 cg6qsc2 cydqdqr cl5qigq cpnbvqr c4qfzhe c1ydd5jb c1i7j3b0 c1q9n31j c163v3l7 csy9711 c5srny c1k711ez c124gqv9 c1a2p5xx c17sxl7x cdisd1d c13gh1ux c1ato09a cj4orvl ckmmcmk cev6695 c196rckx"})}),c.jsx("div",{className:"w-element cqy64qs cmnm5lp c4bjuep c1k711ez c80onsy cg84maq c1ntl1p ccx37m8 c1kceig3 cjn2s1c cysauo9 cvb2c3z cdyho8i cr7jlrk c1ydd5jb",children:c.jsx("a",{href:"/",id:"a0",className:"w-element cqqj37n cnyn761 a",children:c.jsx(Oe,{src:"/assets/a0_6QzAao58j50BvtF3hQfTI.svg",width:572,height:1e3,alt:"",id:"a0logo",className:"w-image c1qsq462 cxc4cjo c1ydd5jb cfm4wui copirpz c1k711ez c124gqv9 cdisd1d c1lgvdw1 czdrjjk cqfmxj8 cj4orvl cqoi44f cev6695"})})}),c.jsxs("div",{className:"w-element cqy64qs cmnm5lp c4bjuep c1k711ez c80onsy cg84maq cf6hq5c c233yfv c1d3pkac c13p50jg coqtah7",children:[c.jsx("div",{id:"bghigh",className:"w-element cqy64qs cmnm5lp c4bjuep c1k711ez c80onsy cg84maq cf6hq5c c233yfv c1blfqtx c6058ro cysauo9 c8h8f7l c16ojg6p c1ikqt4 chrbnni c7vzf21 cuzy1hj cr7vtct c4de5pr c1yrl3wj c14zjfaw cuxnnx0 chycxb0 c1dd2bt8 c1qnzvvc c1hs3a3h"}),c.jsx("div",{id:"bglow",className:"w-element c1thj0i8 cmnm5lp c4bjuep c1k711ez c80onsy cg84maq c1ntl1p ccx37m8 c1blfqtx c6058ro coqtah7 c4de5pr c1yrl3wj cuxnnx0 chycxb0 c1qnzvvc c1dd2bt8"})]}),c.jsxs("div",{className:"w-element cqy64qs cmnm5lp c4bjuep c1k711ez c80onsy cg84maq cf6hq5c c233yfv c1d3pkac c13p50jg cysauo9 cpfnxww capc5lg ctkbhiu c1vqo4rb ctx8fto cwqmg7 c1lr52rc",children:[c.jsx(Ff,{id:"butsht",className:"w-button cpfnxww capc5lg c1eyxdne c109lf5o cgaajm6 ci03kpq cs6lctk cpljg29 c1f1cdac cgioz8f c66t9c2 cumiz68 c7zfmfo c1gaqnl6 ctr4sho cgib29q cdpvf0y c1dgppr3 c113aaqi c2xc0ul c137b8yb cunm0ja c6xwsdv c1oodzbw c1mtc82g cxnet0s cefpi76 c1kq2w52 chlz2eu c113k67g c1bzn981 c1y106f5 c29h1qi c1fatnak c1uzgv2t a",children:c.jsx(Oe,{src:"/assets/burger_button_uBY6oZGDrf-z6ym7Q1-ma.svg",width:800,height:800,alt:"",className:"w-image"})}),c.jsx(L,{code:`<style>
#butsht {
  color: white;
  transition: all 0.5s ease; /* مدة ونعومة الانتقال */
  cursor: pointer;
}

#butsht:hover {
  background-color: rgba(49, 49, 49, 0.5);;
  color: #EEEEEE;
  transform: scale(1.03); /* تكبير خفيف عند المرور */
}
</style>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
#butsht:active {
  transform: scale(0.95); /* يصغر الزر قليلاً عند الضغط */
  background-color: transparent; /* لون أغمق عند النقر */
}
</style>
`,className:"w-html-embed"})]}),c.jsxs("div",{id:"pikboxc",className:"w-element cqy64qs cmnm5lp c4bjuep c1k711ez c80onsy cg84maq cf6hq5c c233yfv c1d3pkac c13p50jg cysauo9 cvb2c3z c1fsb27c c14y47bt ctx8fto cwqmg7 c1eyxdne cdyho8i cj0wpx3",children:[c.jsxs("div",{className:"w-element c15mohab cgeumvf ckwmlp1 cvb2c3z cu4lqcl capc5lg ctkbhiu cwef6ho c1ydd5jb c1k711ez cuye1wm c1kekxd2",children:[c.jsx("a",{id:"m3",href:"/about",className:"w-element c1pj9w6k c11si3o7 cxc4cjo c1fit5rc c64f30i c10y2glo cuapean c19jsvrh c1pyrh2n clvcioj cy6hdvr cvb2c3z capc5lg c1eyxdne cubedz0 a",children:c.jsx("div",{id:"b0",className:"w-element c1dgppr3 c11si3o7 cmnm5lp c1fit5rc cgeumvf c10y2glo cuapean c19jsvrh c1pyrh2n clvcioj cy6hdvr cvb2c3z capc5lg c1eyxdne cubedz0 ",children:"About"})}),c.jsx("div",{id:"c0",className:"w-element cmnm5lp cxcs99 c1thj0i8 cgv4u9h c1i6a6hl cgbhgvb c1rr3opm"})]}),c.jsxs("div",{className:"w-element c15mohab cgeumvf cvb2c3z cu4lqcl ctkbhiu capc5lg c1k711ez c1lpbtyl c1fqduyu center",children:[c.jsx("a",{id:"m2",href:"/portfolio",className:"w-element c1pj9w6k cysbz2p cxc4cjo c1fit5rc c64f30i c10y2glo cuapean c19jsvrh c1pyrh2n clvcioj cy6hdvr cvb2c3z capc5lg c1eyxdne cubedz0 a",children:c.jsx("div",{id:"b1",className:"w-element c1dgppr3 cysbz2p cmnm5lp c1fit5rc cgeumvf c10y2glo cuapean c19jsvrh c1pyrh2n clvcioj cy6hdvr cvb2c3z capc5lg c1eyxdne cubedz0",children:"Portfolio"})}),c.jsx("div",{id:"c1",className:"w-element cmnm5lp cxcs99 c1thj0i8 c1ntl1p ccx37m8 cgbhgvb c1rr3opm"})]}),c.jsxs("div",{className:"w-element c15mohab cgeumvf cvb2c3z ctkbhiu cu4lqcl capc5lg c1ydd5jb c1fhlgfr c1k711ez cfw3mg",children:[c.jsx("a",{id:"m1",href:"/contact",className:"w-element c1pj9w6k cysbz2p cxc4cjo c1fit5rc c64f30i c10y2glo cuapean c19jsvrh c1pyrh2n clvcioj cy6hdvr cvb2c3z capc5lg c1eyxdne cubedz0 a",children:c.jsx("div",{id:"b2",className:"w-element c1dgppr3 cysbz2p cmnm5lp c1fit5rc cgeumvf c10y2glo cuapean c19jsvrh c1pyrh2n clvcioj cy6hdvr cvb2c3z capc5lg c1eyxdne cubedz0 cnyn761",children:"Contact"})}),c.jsx("div",{id:"c2",className:"w-element cmnm5lp cxcs99 c1thj0i8 c1rr3opm cgbhgvb c1ntl1p ccx37m8"})]}),c.jsx(L,{code:`<style>
  #b0,
  #b1,
  #b2 {
    font-size: clamp(18px, 1.3vw, 20px); /* الحد الأدنى 16px، ديناميكي 1.3vw، الحد الأقصى 20px */
  }
</style>
`,className:"w-html-embed"})]}),c.jsxs("div",{className:"w-element cpfnxww",children:[c.jsx(L,{code:`<style>
  .fade-scale-target {
    transition: opacity 0.5s ease, transform 0.5s ease;
  }

  .fade-scale-target.faded {
    opacity: 0.65;
    transform: scale(0.95);
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const trigger = document.getElementById("a0");
    const target = document.getElementById("a0logo");
    if (!trigger || !target) return;
    
    target.classList.add("fade-scale-target");

    trigger.addEventListener("mouseenter", function () {
      target.classList.add("faded");
    });

    trigger.addEventListener("mouseleave", function () {
      target.classList.remove("faded");
    });
  });
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  /* تعريف حركة الدوران البطيء */
  @keyframes spinInf {
    from { transform: rotate(130deg); }  /* البداية بعد الركلة */
    to   { transform: rotate(490deg); }  /* 130 + 360 */
  }

  /* إعدادات العنصر الهدف */
  #a1 {
    transform: rotate(45deg);
    transition: transform 0.4s ease-out;
    animation: none;
    will-change: transform;
  }
</style>

<script>
(function () {
  function attachWhenReady() {
    const trigger = document.getElementById("a0");
    const target  = document.getElementById("a1");
    if (!trigger || !target) return setTimeout(attachWhenReady, 50);

    let hovered = false;

    trigger.addEventListener("mouseenter", () => {
      hovered = true;

      // إعادة تعيين التحول إلى 45° بدون تأثير
      target.style.transition = "none";
      target.style.transform  = "rotate(45deg)";
      void target.offsetWidth; // فرض إعادة حساب التخطيط

      // الركلة السريعة 45° → 130° (0.4 ثانية)
      target.style.transition = "transform 0.4s ease-out";
      target.style.transform  = "rotate(130deg)";

      // بعد الركلة يبدأ الدوران البطيء
      setTimeout(() => {
        if (!hovered) return;
        target.style.transition = "none";
        void target.offsetWidth; // فرض إعادة حساب التخطيط
        target.style.animation = "spinInf 16s linear infinite"; // أبطأ
      }, 400);
    });

    trigger.addEventListener("mouseleave", () => {
      hovered = false;
      target.style.animation = "none";
      void target.offsetWidth;
      target.style.transition = "transform 0.5s ease-out";
      target.style.transform  = "rotate(45deg)";
    });
  }

  attachWhenReady();
})();
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  .opacity-start {
    opacity: 0.80 !important; /* initial state */
    transition: opacity 0.4s ease;
  }

  .opacity-hover {
    opacity: 1 !important; /* hover state */
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const el = document.getElementById("b0");
    const trigger = document.getElementById("m3");
    if (!el || !trigger) return;

    // remove any inline opacity
    el.style.opacity = '';

    el.classList.add("opacity-start"); // starts at 0.80

    trigger.addEventListener("mouseenter", function () {
      el.classList.add("opacity-hover"); // d0 goes to 1
    });

    trigger.addEventListener("mouseleave", function () {
      el.classList.remove("opacity-hover"); // d0 back to 0.80
    });
  });
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  .hover-bounce {
    transition: transform 0.35s cubic-bezier(0.25, 0.1, 0.25, 1);
  }

  .hover-bounce.bounced {
    transform: translateY(5px);
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const trigger = document.getElementById("m3");
    const target = document.getElementById("c0");

    if (!trigger || !target) return;

    target.classList.add("hover-bounce");

    trigger.addEventListener("mouseenter", function () {
      target.classList.add("bounced");
    });

    trigger.addEventListener("mouseleave", function () {
      target.classList.remove("bounced");
    });
  });
<\/script>
&nbsp;`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  .opacity-start {
    opacity: 0.80 !important; /* initial state */
    transition: opacity 0.4s ease;
  }

  .opacity-hover {
    opacity: 1 !important; /* hover state */
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const el = document.getElementById("b1");
    const trigger = document.getElementById("m2");
    if (!el || !trigger) return;

    // remove any inline opacity
    el.style.opacity = '';

    el.classList.add("opacity-start"); // starts at 0.80

    trigger.addEventListener("mouseenter", function () {
      el.classList.add("opacity-hover"); // d0 goes to 1
    });

    trigger.addEventListener("mouseleave", function () {
      el.classList.remove("opacity-hover"); // d0 back to 0.80
    });
  });
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  .hover-bounce {
    transition: transform 0.35s cubic-bezier(0.25, 0.1, 0.25, 1);
  }

  .hover-bounce.bounced {
    transform: translateY(5px);
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const trigger = document.getElementById("m2");
    const target = document.getElementById("c1");

    if (!trigger || !target) return;

    target.classList.add("hover-bounce");

    trigger.addEventListener("mouseenter", function () {
      target.classList.add("bounced");
    });

    trigger.addEventListener("mouseleave", function () {
      target.classList.remove("bounced");
    });
  });
<\/script>
&nbsp;`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  .opacity-start {
    opacity: 0.80 !important; /* initial state */
    transition: opacity 0.4s ease;
  }

  .opacity-hover {
    opacity: 1 !important; /* hover state */
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const el = document.getElementById("b2");
    const trigger = document.getElementById("m1");
    if (!el || !trigger) return;

    // remove any inline opacity
    el.style.opacity = '';

    el.classList.add("opacity-start"); // starts at 0.80

    trigger.addEventListener("mouseenter", function () {
      el.classList.add("opacity-hover"); // d0 goes to 1
    });

    trigger.addEventListener("mouseleave", function () {
      el.classList.remove("opacity-hover"); // d0 back to 0.80
    });
  });
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  .hover-bounce {
    transition: transform 0.35s cubic-bezier(0.25, 0.1, 0.25, 1);
  }

  .hover-bounce.bounced {
    transform: translateY(5px);
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const trigger = document.getElementById("m1");
    const target = document.getElementById("c2");

    if (!trigger || !target) return;

    target.classList.add("hover-bounce");

    trigger.addEventListener("mouseenter", function () {
      target.classList.add("bounced");
    });

    trigger.addEventListener("mouseleave", function () {
      target.classList.remove("bounced");
    });
  });
<\/script>
&nbsp;`,className:"w-html-embed"})]}),c.jsx(L,{className:"w-html-embed cpfnxww"})]})}),c.jsxs("div",{className:"w-element cmnm5lp c1ajkvh0 c1d90cdb c1a2p5xx ceqp4yr cysauo9 cz5858k cb58feq cxwkh33 c4qfzhe c175w4py cvb2c3z c1ydq000 c1eyxdne cdyho8i czk9wbn cryznru c45797g c1nfcn5z c5gnqr6 conrv",children:[c.jsx(Oe,{src:"/assets/ahmad-atoum_3K7m23e7ijB3JHT1YKEP3.webp",width:2e3,height:1400,alt:"",className:"w-image c1d90cdb ceqp4yr c3d2vwc cysauo9 cqmr97g c64f30i cnrchb8 c9wn1tu c5vetuc cq5mbv4 c1a2p5xx c1vqo4rb c8x981f ceoofrt cn65rp3 cnfesr3 cyg4tsa c6ihkot c7utnda c47ts2k c1c1wsyl c45797g c10lv3b5 cm5bb2f c1ybe5mp c1l38v1n cxhs63o c3es0zz c1hpjtai c1dyn3wi clhqhjb conrv"}),c.jsx("div",{className:"w-element ceoofrt c4bjuep cqabclp c1d90cdb cyofrtq cm5bb2f c1np3pqx c17s8ew3 c1l38v1n c1dyn3wi ci4qlce c186zfhz"}),c.jsxs("div",{className:"w-element c4bjuep cp24bun c1d90cdb c1a2p5xx ceqp4yr c5vetuc cq5mbv4 cnx61gc c1l38v1n c10lv3b5 cm5bb2f",children:[c.jsx("div",{className:"w-element c1k711ez c1a9cksl cd31ti9 cuapean c1tifbu9 c1wsiffo cmlckxw cylgjaj czqv7pp cpfnxww cibp1vm c1bsyq91 c50vha0 c1bvyq72 c1l38v1n c29h1qi c1dgibye cyofrtq cm5bb2f c1i8afxb",children:"Ahmad Al-Atoum"}),c.jsx("div",{className:"w-element c1k711ez c43gn7c cd31ti9 cuapean c1tifbu9 c1wsiffo cmlckxw cylgjaj czqv7pp c18zhg5e cibp1vm c1bsyq91 c50vha0 c1bvyq72 c1l38v1n c29h1qi cz6s3w c1uql8z1",children:"Ahmad Al-Atoum"}),c.jsx("div",{className:"w-element c1d90cdb c1a2p5xx ceqp4yr cd31ti9 cuapean c1382fan c2dn2la cmlckxw c1a42y6p cpfnxww c1ykpwxd cj0wpx3 cucl15r cyofrtq c1l38v1n c29h1qi",children:"Graphic Designer"}),c.jsx("div",{className:"w-element c1d90cdb c1a2p5xx ceqp4yr cd31ti9 cuapean c1gkwvhj c17o9e89 cmlckxw c1a42y6p cpfnxww cjrlqse ctsymju cyofrtq c1l38v1n c29h1qi",children:"From vision to visual impact"}),c.jsxs("div",{className:"w-element c1k711ez czqv7pp c64f30i c18zhg5e c15e5oxy cu4lqcl c1eyxdne c16bvhrv c14pb5rt c1buybmj c1dn978u c1uql8z1 cx80m99",children:[c.jsx("div",{className:"w-element c1d90cdb c1a2p5xx ceqp4yr cd31ti9 cuapean c1382fan c2dn2la cmlckxw c1a42y6p c1ykpwxd c3kynrs",children:"Graphic Designer"}),c.jsx("div",{className:"w-element c1d90cdb c1a2p5xx ceqp4yr cd31ti9 cuapean c1gkwvhj c17o9e89 cmlckxw c1a42y6p cjrlqse couda6e",children:"From vision to visual impact"})]})]})]}),c.jsx("div",{className:"w-element c1ard7iy cmnm5lp c1d90cdb ceqp4yr c1a2p5xx cf0wth7 c12f3lnb c1v98hvt",children:c.jsx("div",{className:"w-element c1d90cdb c1cetwpx cmnm5lp czk9wbn c1aa3t3l cz5858k cb58feq c36588f cye0w38 cdqhnuv cs72zzc",children:c.jsx("div",{className:"w-element c1d90cdb c1uyh68n c1qkrsu2 czk9wbn c1aa3t3l cz5858k cb58feq c4lk0e0",children:c.jsxs("div",{className:"w-element cxkim5l c64f30i c1d90cdb cdisd1d c1a2p5xx cd31ti9 c1lpbtyl cb8isn9 c651itg ck8frmg c47ts2k c45797g c1vksmyv conrv",children:[c.jsx("div",{id:"y0",className:"w-element c1k711ez cf0wth7 csz1zfc crylk3l c16em005 cx449a1 cg3nf2m c1lf8xto cpgeypn cyn7wab czqtkok cd31ti9 c1c6kulm c16itr6j cvy5kht c1a3jhjl c18uq1bw cwt5mma cerp04g cputrul cflxpyn cct03ki c1iimkcm c1nfn1lf a"}),c.jsx("div",{className:"w-element c1k711ez c1thj0i8 cmnm5lp c4bjuep c16em005 cztqyue c1le88sh c1ndt8yz ce0trff c1856i45 cg84maq cysauo9 c80onsy c1lullxu c380r7l cf3tuvr cbleucj c1q5pxu1 cc6uw3x c1aoce9z c5ngtzt a"}),c.jsx(L,{code:`<script>
(function () {
  const el = document.getElementById("y0");
  if (!el) return;

  el.style.transformOrigin = "center center";
  el.style.willChange = "transform";
  el.style.transition = "none";

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  let scrollY = window.scrollY;
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  });

  function animate() {
    const rect = el.getBoundingClientRect();
    const elX = rect.left + rect.width / 2;
    const elY = rect.top + rect.height / 2;

    const deltaX = mouseX - elX;
    const deltaY = mouseY - elY;

    const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);

    // Subtle vertical parallax movement
    const parallaxFactor = 0.05;
    const translateY = scrollY * parallaxFactor;

    // Apply combined transform
    el.style.transform = \`translateY(\${translateY}px) rotate(\${angle}deg)\`;

    requestAnimationFrame(animate);
  }

  animate(); // start animation
})();
<\/script>
&nbsp;`,className:"w-html-embed"}),c.jsx(L,{code:`&nbsp;<script>
(function () {
  const interval = setInterval(() => {
    const el = document.getElementById('y0');
    if (!el) return;
    clearInterval(interval);

    const OFFSET = 10;      // Shadow offset magnitude
    const BLUR = 30;        // Shadow blur radius (soft)
    const COLOR = 'rgba(255,255,255,0.25)';  // White with 25% opacity

    el.style.transformOrigin = "center center";
    el.style.willChange = "transform, boxShadow";
    el.style.transition = "none";

    // Light coming from above (so shadow below)
    const lightDirX = 0;
    const lightDirY = -1;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    window.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animate() {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const dx = mouseX - cx;
      const dy = mouseY - cy;
      const angle = Math.atan2(dy, dx) * 180 / Math.PI;

      el.style.transform = \`rotate(\${angle}deg)\`;

      const rad = angle * Math.PI / 180;

      const lightVec = [lightDirX, lightDirY];
      const shadowDir = [-lightVec[0], -lightVec[1]];

      const cosA = Math.cos(-rad);
      const sinA = Math.sin(-rad);

      const shadowX = shadowDir[0] * cosA - shadowDir[1] * sinA;
      const shadowY = shadowDir[0] * sinA + shadowDir[1] * cosA;

      el.style.boxShadow = \`\${(shadowX * OFFSET).toFixed(2)}px \${(shadowY * OFFSET).toFixed(2)}px \${BLUR}px \${COLOR}\`;

      requestAnimationFrame(animate);
    }
    animate();
  }, 100);
})();
<\/script>
&nbsp;`,className:"w-html-embed"}),c.jsx(L,{code:`&nbsp;<script>
  (function () {
    const interval = setInterval(() => {
      const el = document.getElementById('y0');
      if (!el) return;

      clearInterval(interval); // نوقف الفحص بعد ما يظهر العنصر

      el.style.transformOrigin = "center center";
      el.style.willChange = "transform";
      el.style.transition = "none"; // نضمن عدم وجود تأثير خارجي

      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;

      window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      });

      function updateRotation() {
        const rect = el.getBoundingClientRect();
        const elX = rect.left + rect.width / 2;
        const elY = rect.top + rect.height / 2;

        const deltaX = mouseX - elX;
        const deltaY = mouseY - elY;

        const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
        el.style.transform = \`rotate(\${angle}deg)\`;

        requestAnimationFrame(updateRotation);
      }

      updateRotation(); // تشغيل التدوير

    }, 100);
  })();
<\/script>
&nbsp;&nbsp;`,className:"w-html-embed"})]})})})}),c.jsxs("div",{className:"w-element cmnm5lp c64f30i c1d90cdb c1a2p5xx ceqp4yr co1r9f3 cnpyqev cz5858k cb58feq cxwkh33 crukflm c1iful7x cjlouyg c1l38v1n clhqhjb conrv",children:[c.jsxs("div",{className:"w-element cxc4cjo c64f30i c1d90cdb c1a2p5xx ceqp4yr cysauo9 cy67e3r c1vqo4rb conrv",children:[c.jsx("div",{className:"w-element c1d90cdb cfoch24 c3rmlmr cv6m3i4 "}),c.jsxs("div",{id:"pikbgman",className:"w-element cmnm5lp c1p9tyxl c1d90cdb c1a2p5xx ceqp4yr cysauo9 cz5858k cb58feq cvb2c3z c1eyxdne czk9wbn c4qfzhe c120j683 conrv sb",children:[c.jsx("div",{id:"smb",className:"w-element cuapean c1fit5rc c1k711ez ccj36hr c1dgppr3 c1a42y6p c1uinzlg ctqvkrx c1fqduyu ce6aqnz c1ehij5n c1kwnb3 c1o7rdib",children:"Some of my best work"}),c.jsxs("div",{className:"w-element c4bjuep cxc4cjo cqy64qs cysauo9",children:[c.jsx(Oe,{src:"/assets/L1L_3bEGTc_HxqehoZPX0E7pg.svg",width:307,height:149,alt:"",id:"L2",className:"w-image c4bjuep c1a42y6p c1k711ez cysauo9 ceqp4yr c1hav5yi c1vqo4rb"}),c.jsx(Oe,{src:"/assets/middle_H0MVysPAjEK6m-UMvct8i.svg",width:307,height:149,alt:"",id:"lw",className:"w-image c4bjuep c1a42y6p c1k711ez cd31ti9 ceqp4yr cy67e3r"}),c.jsx(Oe,{src:"/assets/L2L_e3ZNeaSGpTAtm-LNS51Ao.svg",width:307,height:149,alt:"",className:"w-image c4bjuep c1a42y6p c1d90cdb ccj36hr ceqp4yr cy67e3r"})]}),c.jsx("div",{id:"zz",className:"w-element c4bjuep cfiuk24 c1thj0i8 cysauo9 c1d1ibrp c15f7u39 c1dq1pr7 cyeutlu"}),c.jsxs("div",{className:"w-element c4bjuep cxc4cjo cqy64qs cysauo9",children:[c.jsx(Oe,{src:"/assets/L1_dxmJrGT0M6RiUKlSklwUh.svg",width:307,height:149,alt:"",id:"L1",className:"w-image c4bjuep c1a42y6p c1k711ez cysauo9 ceqp4yr c1jr8p0x"}),c.jsx(Oe,{src:"/assets/middle_H0MVysPAjEK6m-UMvct8i.svg",width:307,height:149,alt:"",id:"rw",className:"w-image c4bjuep c1a42y6p c1k711ez cd31ti9 ceqp4yr cy67e3r"}),c.jsx(Oe,{src:"/assets/L2_Uy_LPG_GFPotJPl454fYh.svg",width:307,height:149,alt:"",className:"w-image c4bjuep c1a42y6p c1d90cdb ccj36hr ceqp4yr cy67e3r"})]}),c.jsx(L,{code:`<style>
#smb{
  transition:transform 0.5s ease-out;
  will-change:transform;
}
#rw,#lw{
  transition:transform .4s cubic-bezier(0,0,0.58,1);
  transform-origin:center center;
  will-change:transform;
}
#L1,#L2{
  transition:transform .5s ease;
  will-change:transform;
}
</style>

<script>
document.addEventListener('DOMContentLoaded',function(){
  const mm=document.getElementById('mm');
  const rw=document.getElementById('rw');
  const lw=document.getElementById('lw');
  const smb=document.getElementById('smb');
  const L1=document.getElementById('L1');
  const L2=document.getElementById('L2');
  if(!mm||!rw||!lw)return;

  let running=false, stop=false, timer=null, phase=0;
  const spinDur=400, pauseDur=800, backDur=600;
  const ease='cubic-bezier(0,0,0.58,1)';
  const rwBase=getComputedStyle(rw).transform==='none'?'':getComputedStyle(rw).transform;
  const lwBase=getComputedStyle(lw).transform==='none'?'':getComputedStyle(lw).transform;

  function rotate(el,base,deg,dur){
    el.style.transition='transform '+dur+'ms '+ease;
    el.style.transform=(base?base+' ':'')+'rotate('+deg+'deg)';
  }

  function loop(){
    if(stop)return;
    if(phase===0){
      rotate(rw,rwBase,90,spinDur);
      rotate(lw,lwBase,-90,spinDur);
      phase=1;
    }else{
      rotate(rw,rwBase,0,spinDur);
      rotate(lw,lwBase,0,spinDur);
      phase=0;
    }
    timer=setTimeout(loop,spinDur+pauseDur);
  }

  mm.addEventListener('pointerenter',()=>{
    if(running)return;
    stop=false;
    running=true;
    if(smb)smb.style.transform='scale(1.02)';
    if(L1)L1.style.transform='translateX(5px)';
    if(L2)L2.style.transform='translateX(-5px)';
    requestAnimationFrame(()=>requestAnimationFrame(loop));
  });

  mm.addEventListener('pointerleave',()=>{
    stop=true;
    if(timer){clearTimeout(timer);timer=null;}
    if(smb)smb.style.transform='';
    if(L1)L1.style.transform='';
    if(L2)L2.style.transform='';
    rw.style.transition='transform '+backDur+'ms '+ease;
    lw.style.transition='transform '+backDur+'ms '+ease;
    rw.style.transform=(rwBase?rwBase+' ':'')+'rotate(0deg)';
    lw.style.transform=(lwBase?lwBase+' ':'')+'rotate(0deg)';
    phase=0;
    running=false;
  });
});
<\/script>
`,executeScriptOnCanvas:!1,clientOnly:!1,className:"w-html-embed"})]})]}),c.jsx("div",{className:"w-element cxc4cjo c64f30i c1d90cdb c1a2p5xx ceqp4yr c1e361zy cy67e3r c1vqo4rb conrv",children:c.jsxs("div",{id:"man",className:"w-element c16iingg c64f30i c1d90cdb ceqp4yr c1a2p5xx c1e361zy cz5858k cb58feq cvb2c3z capc5lg c1eyxdne c19fr1xf c1umyfuc czk9wbn c18l48w1 conrv",children:[c.jsx(L,{code:`<script>
(function() {
  const effectLayer = document.getElementById("eflr");
  const elements = [
    { btnId: "ccgeo1", overlayId: ["kkli7i2","kkli7i3"] },
    { btnId: "ccgeo2", overlayId: ["kkli7i1","kkli7i3"] },
    { btnId: "ccgeo3", overlayId: ["kkli7i1","kkli7i2"] }
  ];

  if (!effectLayer) return;

  effectLayer.style.opacity = "0";
  effectLayer.style.visibility = "hidden";
  effectLayer.style.transition = "opacity 0.5s ease, backdrop-filter 0.5s ease, background-color 0.5s ease";
  effectLayer.style.pointerEvents = "none";
  effectLayer.style.willChange = "opacity, backdrop-filter";

  let hoveredElement = null;
  let fadeTimeout = null;

  elements.forEach(({btnId, overlayId}) => {
    const btn = document.getElementById(btnId);
    const overlays = overlayId.map(id => document.getElementById(id)).filter(el => el);

    if (!btn) return;
    if (getComputedStyle(btn).position === "static") btn.style.position = "relative";

    btn.classList.add("layer-transition", "normal");

    btn.addEventListener("mouseenter", () => {
      hoveredElement = btn;
      if (fadeTimeout) {
        clearTimeout(fadeTimeout);
        fadeTimeout = null;
      }

      // إظهار effectLayer و overlays
      [effectLayer, ...overlays].forEach(el => {
        el.style.visibility = "visible";
        el.style.opacity = "1";
        el.style.transition = "opacity 0.5s ease, backdrop-filter 0.5s ease, background-color 0.5s ease";
        el.style.backdropFilter = "grayscale(100%) blur(1px) brightness(98%)";
        el.style.backgroundColor = "rgba(0,0,0,0.1)";
      });

      // إضافة bump خفيف للعنصر الحالي (0.35s)
      btn.style.transform = "translateY(-3px)";
      btn.style.transition = "transform 0.35s ease";
    });

    btn.addEventListener("mouseleave", () => {
      hoveredElement = null;

      [effectLayer, ...overlays].forEach(el => {
        el.style.opacity = "0";
        el.style.backdropFilter = "none";
        el.style.backgroundColor = "transparent";
      });

      // إزالة bump بنفس المدة
      btn.style.transform = "translateY(0)";
      btn.style.transition = "transform 0.35s ease";

      fadeTimeout = setTimeout(() => {
        if (!hoveredElement) {
          [effectLayer, ...overlays].forEach(el => {
            el.style.visibility = "hidden";
          });
        }
        fadeTimeout = null;
      }, 500);
    });
  });
})();
<\/script>
`,executeScriptOnCanvas:!1,clientOnly:!1,className:"w-html-embed c1lrfg6m"}),c.jsxs("div",{id:"ccgeo1",className:"w-element c1d90cdb ceqp4yr c1a2p5xx c1ol75az c64f30i c1orkdfk cnm19fe c9lvqdf c4806am co1r9f3 cnyn761 cszfjd7 c1g7qnrs a piksz",children:[c.jsx("a",{href:"/portfolio",id:"",className:"w-element cqqj37n cmnm5lp c4bjuep c1k711ez ceqp4yr c1mt7amq c1fl47p5 c1jlk8an c1a8cau0 c1d612tv a"}),c.jsx("div",{id:"kkli7i1",className:"w-element c1k711ez cmnm5lp c4bjuep ceqp4yr c1a2p5xx ccj36hr c1fl47p5 c1jlk8an c1a8cau0 c1d612tv conrv"}),c.jsxs("div",{className:"w-element cmnm5lp c4bjuep c1k711ez cg84maq c80onsy cd31ti9 cz5858k cb58feq conrv",children:[c.jsx(Oe,{src:"/assets/product-bottle-before-after-comparison-2_m4S1xjAGIw6GQxj2kJdRL.webp",width:1920,height:1080,alt:"",id:"",className:"w-image c6o39r3 c1a2p5xx ceqp4yr cmnm5lp c64f30i c1jlk8an c1fl47p5 ctb30lw c1x4nrva "}),c.jsx("div",{id:"",className:"w-element c6o39r3 ck5xjry c4ugrlg cuapean cwl120x cubedz0 ctb30lw cq22ry0 c1a42y6p tspik",children:"Background Removal Ad"}),c.jsx("div",{id:"",className:"w-element c6o39r3 ck5xjry c1un08xc cuapean cysbz2p c1gkwvhj ctb30lw cq22ry0 tspiks",children:"Ad design"})]}),c.jsx("div",{id:"",className:"w-element c1d90cdb c80onsy cg84maq cmnm5lp c4bjuep c1fl47p5 c1jlk8an c1a8cau0 c1d612tv c1y8rjyt cysauo9 cf0wth7 "})]}),c.jsxs("div",{id:"ccgeo2",className:"w-element c1d90cdb ceqp4yr c1a2p5xx c1ol75az c64f30i c1orkdfk cnm19fe c9lvqdf c4806am co1r9f3 cnyn761 cszfjd7 c1g7qnrs a piksz",children:[c.jsx("a",{href:"/portfolio",id:"",className:"w-element cqqj37n cmnm5lp c4bjuep c1k711ez ceqp4yr c1mt7amq c1fl47p5 c1jlk8an c1a8cau0 c1d612tv a"}),c.jsx("div",{id:"kkli7i2",className:"w-element c1k711ez cmnm5lp c4bjuep ceqp4yr c1a2p5xx ccj36hr c1fl47p5 c1jlk8an c1a8cau0 c1d612tv conrv"}),c.jsxs("div",{className:"w-element cmnm5lp c4bjuep c1k711ez cg84maq c80onsy cd31ti9 cz5858k cb58feq conrv",children:[c.jsx(Oe,{src:"/assets/pink-photo-collage-banner_5dBvoE1W-je0UqgovzSoF.webp",width:1920,height:1080,alt:"",id:"",className:"w-image c6o39r3 c1a2p5xx ceqp4yr cmnm5lp c64f30i c1jlk8an c1fl47p5 ctb30lw c1x4nrva "}),c.jsx("div",{id:"",className:"w-element c6o39r3 ck5xjry c4ugrlg cuapean cwl120x cubedz0 ctb30lw cq22ry0 c1a42y6p tspik",children:"Social Media Designs"}),c.jsx("div",{id:"",className:"w-element c6o39r3 ck5xjry c1un08xc cuapean cysbz2p c1gkwvhj ctb30lw cq22ry0 tspiks",children:"Design Archive"})]}),c.jsx("div",{id:"",className:"w-element c1d90cdb c80onsy cg84maq cmnm5lp c4bjuep c1fl47p5 c1jlk8an c1a8cau0 c1d612tv c1y8rjyt cysauo9 cf0wth7 "})]}),c.jsxs("div",{id:"ccgeo3",className:"w-element c1d90cdb ceqp4yr c1a2p5xx c1ol75az c64f30i c1orkdfk cnm19fe c9lvqdf c4806am co1r9f3 cnyn761 cszfjd7 c1g7qnrs a piksz",children:[c.jsx("a",{href:"/portfolio",id:"",className:"w-element cqqj37n cmnm5lp c4bjuep c1k711ez ceqp4yr c1mt7amq c1fl47p5 c1jlk8an c1a8cau0 c1d612tv a"}),c.jsx("div",{id:"kkli7i3",className:"w-element c1k711ez cmnm5lp c4bjuep ceqp4yr c1a2p5xx ccj36hr c1fl47p5 c1jlk8an c1a8cau0 c1d612tv conrv"}),c.jsxs("div",{className:"w-element cmnm5lp c4bjuep c1k711ez cg84maq c80onsy cd31ti9 cz5858k cb58feq conrv",children:[c.jsx(Oe,{src:"/assets/3d-white-sphere-abstract-teal_EXhOR3_2lh9CaB1FXbrCl.webp",width:1920,height:1080,alt:"",id:"",className:"w-image c6o39r3 c1a2p5xx ceqp4yr cmnm5lp c64f30i c1jlk8an c1fl47p5 ctb30lw c1x4nrva "}),c.jsx("div",{id:"",className:"w-element c6o39r3 ck5xjry c4ugrlg cuapean cwl120x cubedz0 ctb30lw cq22ry0 c1a42y6p tspik",children:"Geometric Silence"}),c.jsx("div",{id:"",className:"w-element c6o39r3 ck5xjry c1un08xc cuapean cysbz2p c1gkwvhj ctb30lw cq22ry0 tspiks",children:"Design Experiment"})]}),c.jsx("div",{id:"",className:"w-element c1d90cdb c80onsy cg84maq cmnm5lp c4bjuep c1fl47p5 c1jlk8an c1a8cau0 c1d612tv c1y8rjyt cysauo9 cf0wth7 "})]})]})}),c.jsx("div",{className:"w-element c1d90cdb cfoch24 c3rmlmr cv6m3i4 "}),c.jsxs("div",{className:"w-element c1k711ez cmnm5lp c4bjuep coqtah7 cg84maq c80onsy conrv",children:[c.jsx("div",{id:"mm",className:"w-element c1k711ez c1e361zy c4bjuep cmnm5lp cg84maq c1nq1joh c80onsy a"}),c.jsx("div",{className:"w-element c4bjuep cmnm5lp c1k711ez c80onsy cg84maq c16vwobk ccj36hr c1ineen4 c16ojg6p c1ikqt4 chrbnni c7vzf21 cuzy1hj cr7vtct"}),c.jsx("div",{className:"w-element c4bjuep cmnm5lp c1k711ez c80onsy cg84maq cbs3me9 cd31ti9"})]})]}),c.jsx("div",{className:"w-element c1ard7iy cmnm5lp c1d90cdb ceqp4yr c1a2p5xx cf0wth7 c1mt7amq c1v98hvt sb"}),c.jsxs("div",{className:"w-element c1d90cdb c1a2p5xx ceqp4yr cmnm5lp c1199y9q cd31ti9 cvb2c3z c1eyxdne czk9wbn cz5858k cb58feq c1unaepg c9q0knt conrv",children:[c.jsxs("div",{id:"sl3",className:"w-element c1d90cdb cvb2c3z cwrzqvj cdyho8i c1uinzlg c1a42y6p ckqybws conrv",children:[c.jsxs("div",{id:"",className:"w-element c1d90cdb c1qnhy59 ckwmlp1",children:[c.jsx("a",{id:"at2",href:"/contact",className:"w-element cqqj37n c1d90cdb c1mt7amq c1a2p5xx ceqp4yr cxc4cjo c64f30i cpol3p1 c13oql11 c85v56d c1tawer3 c1lrfg6m c1hoa8cm a",children:c.jsx("div",{id:"aman1",className:"w-element c1d90cdb c80onsy cg84maq cuapean c17a8kta cubedz0 cysauo9 cmlckxw c9dknct c7kn34h c1rva66n c1dgjr1i",children:"About"})}),c.jsx("div",{className:"w-element cmnm5lp c1d90cdb",children:c.jsx("div",{id:"aman2",className:"w-element c1k711ez ceqp4yr cg84maq cuapean cwl120x c1gkwvhj cysauo9 cmlckxw cmnm5lp c1u62and csvgq65 c1oq4xl6 c7ekbdc cjrlqse c1qzbpvi c42hisu c3d9y92",children:"Get to Know Me"})})]}),c.jsxs("div",{id:"",className:"w-element c1d90cdb c1sul7y5 c1ay1rhc ckwmlp1 c5vetuc ctpdb5b c45797g clybzzr cvprxld c4gi96m c1dllvho c7apigg cyfvoyf",children:[c.jsx("a",{id:"at1",href:"/contact",className:"w-element cqqj37n c1k711ez c1mt7amq cg84maq c80onsy cmnm5lp c4bjuep c16em005 c1le88sh c1ndt8yz ce0trff c1856i45 c1lrfg6m c1lullxu c380r7l cf3tuvr cbleucj c14po59f cv220um c9ztr02 c193iedn a"}),c.jsx(Oe,{src:"/assets/book_pLKL78aEjgHWo9ybmW3pJ.svg",width:690,height:800,alt:"",id:"at3",className:"w-image c1k711ez ccj36hr c1fqduyu ctqvkrx c64f30i ckn703p cl08lh2 cz5858k ce6aqnz img"}),c.jsx("div",{id:"ra1",className:"w-element c1k711ez cd31ti9 cceoqqn c64f30i cf0wth7 cmia1x3 csvol63 ch4dha2 cdqzkc6 c16em005 c1fqduyu ctqvkrx ce6aqnz cb8isn9 c17ycvqk c1kdge7q cxksj11 cdc0tnw cytkmi1 c1l6yayi c12voluf c7wxs8c"}),c.jsx("div",{className:"w-element c1d90cdb cysauo9 c1sul7y5 c1ay1rhc c1thj0i8 c1le88sh c1ndt8yz ce0trff c1856i45 c16em005 c80onsy cg84maq c1l38v1n cvu7qsa c14po59f cv220um c9ztr02 c193iedn c1iful7x ceoofrt c1lullxu c380r7l cf3tuvr cbleucj"})]})]}),c.jsx("div",{className:"w-element c12kfoke"}),c.jsxs("div",{id:"sl2",className:"w-element c1d90cdb c1a2p5xx ceqp4yr c1a42y6p c1uinzlg cysauo9 c1q9n31j cvb2c3z cu4lqcl c15e5oxy ckqybws conrv",children:[c.jsxs("div",{id:"",className:"w-element c1d90cdb cpglbdg",children:[c.jsxs("div",{id:"aman4",className:"w-element c1d90cdb ceqp4yr c1a2p5xx cuapean cwl120x c1gkwvhj cysauo9 cmlckxw cgg64p4 c1hdqbf7 c1oq4xl6 c1p7g0se cjrlqse c1qzbpvi c42hisu",children:["Get in Touch",c.jsx("br",{}),""]}),c.jsx("a",{id:"ab2",href:"/contact",className:"w-element cqqj37n c1d90cdb c1mt7amq c1a2p5xx ceqp4yr cxc4cjo c64f30i cpol3p1 c13oql11 c85v56d c1tawer3 c1lrfg6m c1hoa8cm a",children:c.jsx("div",{id:"aman3",className:"w-element c1d90cdb c80onsy cg84maq cuapean c17a8kta cubedz0 cysauo9 cmlckxw c9dknct c7kn34h c1rva66n c1dgjr1i",children:"Contact"})})]}),c.jsxs("div",{id:"",className:"w-element c1d90cdb c1sul7y5 c1ay1rhc ctpdb5b c45797g clybzzr cvprxld c4gi96m c1dllvho cyfvoyf",children:[c.jsx("a",{id:"ab1",href:"/contact",className:"w-element cqqj37n c1k711ez c1mt7amq cg84maq c80onsy cmnm5lp c4bjuep c16em005 c1le88sh c1ndt8yz ce0trff c1856i45 c1lrfg6m c14po59f cv220um c9ztr02 c193iedn cdjs9t8 c5288gt cqteybu c11cxyow c1lullxu c380r7l cf3tuvr cbleucj a"}),c.jsx(Oe,{src:"/assets/phone_zi1_LcvoXMEbDTB8G1uEQ.svg",width:512,height:424,alt:"",id:"ab3",className:"w-image c1k711ez ccj36hr c1fqduyu ctqvkrx c64f30i ccm2cr cl08lh2 cz5858k ce6aqnz img"}),c.jsx("div",{id:"ra2",className:"w-element c1k711ez cd31ti9 cceoqqn c64f30i cf0wth7 cmia1x3 csvol63 ch4dha2 cdqzkc6 c16em005 c1fqduyu ctqvkrx ce6aqnz cb8isn9 c12s2erx ccdl734 c1f47btz c845ues c17ycvqk c1kdge7q cxksj11 cdc0tnw cytkmi1 c1l6yayi c12voluf c7wxs8c"}),c.jsx("div",{className:"w-element c1d90cdb cysauo9 c1sul7y5 c1ay1rhc c1thj0i8 c1le88sh c1ndt8yz ce0trff c1856i45 c16em005 c80onsy cg84maq c1l38v1n cvu7qsa cdjs9t8 c5288gt cqteybu c11cxyow c14po59f cv220um c9ztr02 c193iedn c1iful7x ceoofrt c1lullxu c380r7l cf3tuvr cbleucj"})]})]}),c.jsxs("div",{className:"w-element cpfnxww",children:[c.jsx(L,{code:`<style>
  /* تعريف حركة الدوران البطيء */
  @keyframes spinInf {
    from { transform: rotate(130deg); }  /* البداية بعد الركلة */
    to   { transform: rotate(490deg); }  /* 130 + 360 */
  }

  /* إعدادات العنصر الهدف */
  #ra1 {
    transform: rotate(45deg);
    transition: transform 1.2s ease-out;
    animation: none;
    will-change: transform;
  }
</style>

<script>
(function () {
  function attachWhenReady() {
    const triggers = [
      document.getElementById("at1"),
      document.getElementById("at2")
    ];
    const target = document.getElementById("ra1");

    if (!target || triggers.some(t => !t)) return setTimeout(attachWhenReady, 50);

    let hovered = false;

    function startSpin() {
      hovered = true;

      // إعادة تعيين التحول إلى 45° بدون تأثير
      target.style.transition = "none";
      target.style.transform  = "rotate(45deg)";
      void target.offsetWidth; // فرض إعادة حساب التخطيط

      // الركلة السريعة 45° → 130° (0.4 ثانية)
      target.style.transition = "transform 0.4s ease-out";
      target.style.transform  = "rotate(130deg)";

      // بعد الركلة يبدأ الدوران البطيء
      setTimeout(() => {
        if (!hovered) return;
        target.style.transition = "none";
        void target.offsetWidth;
        target.style.animation = "spinInf 16s linear infinite";
      }, 400);
    }

    function stopSpin() {
      hovered = false;
      target.style.animation = "none";
      void target.offsetWidth;
      target.style.transition = "transform 0.5s ease-out";
      target.style.transform  = "rotate(45deg)";
    }

    triggers.forEach(trigger => {
      trigger.addEventListener("mouseenter", startSpin);
      trigger.addEventListener("mouseleave", stopSpin);
    });
  }

  attachWhenReady();
})();
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  /* تعريف حركة الدوران البطيء */
  @keyframes spinInf {
    from { transform: rotate(130deg); }  /* البداية بعد الركلة */
    to   { transform: rotate(490deg); }  /* 130 + 360 */
  }

  /* إعدادات العنصر الهدف */
  #ra2 {
    transform: rotate(45deg);
    transition: transform 1.2s ease-out;
    animation: none;
    will-change: transform;
  }
</style>

<script>
(function () {
  function attachWhenReady() {
    const triggers = [
      document.getElementById("ab1"),
      document.getElementById("ab2")
    ];
    const target = document.getElementById("ra2");

    if (!target || triggers.some(t => !t)) return setTimeout(attachWhenReady, 50);

    let hovered = false;

    function startSpin() {
      hovered = true;

      // إعادة تعيين التحول إلى 45° بدون تأثير
      target.style.transition = "none";
      target.style.transform  = "rotate(45deg)";
      void target.offsetWidth; // فرض إعادة حساب التخطيط

      // الركلة السريعة 45° → 130° (0.4 ثانية)
      target.style.transition = "transform 0.4s ease-out";
      target.style.transform  = "rotate(130deg)";

      // بعد الركلة يبدأ الدوران البطيء
      setTimeout(() => {
        if (!hovered) return;
        target.style.transition = "none";
        void target.offsetWidth;
        target.style.animation = "spinInf 16s linear infinite";
      }, 400);
    }

    function stopSpin() {
      hovered = false;
      target.style.animation = "none";
      void target.offsetWidth;
      target.style.transition = "transform 0.5s ease-out";
      target.style.transform  = "rotate(45deg)";
    }

    triggers.forEach(trigger => {
      trigger.addEventListener("mouseenter", startSpin);
      trigger.addEventListener("mouseleave", stopSpin);
    });
  }

  attachWhenReady();
})();
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  #aman1, #aman2 {
    left: 0;           
    transition: left 0.9s ease-out;
  }
</style>

<script>
document.addEventListener('DOMContentLoaded', () => {
  const ab1 = document.getElementById('at1');
  const ab2 = document.getElementById('at2');
  const aman3 = document.getElementById('aman1');
  const aman4 = document.getElementById('aman2');

  if (!aman3 || !aman4) return; // إذا ما موجودين خلاص

  const enter = () => { aman3.style.left = '-10px'; aman4.style.left = '10px'; };
  const leave = () => { aman3.style.left = '0';    aman4.style.left = '0';    };

  [ab1, ab2].forEach(el => {
    if (!el) return;
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    // دعم اللمس: لمس يِعتبر "enter" ورفع الأصبع "leave"
    el.addEventListener('touchstart', (e) => { enter(); e.stopPropagation(); }, {passive:true});
    el.addEventListener('touchend', leave, {passive:true});
  });
});
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  #aman3, #aman4 {
    left: 0;           
    transition: left 0.9s ease-out;
  }
</style>

<script>
document.addEventListener('DOMContentLoaded', () => {
  const ab1 = document.getElementById('ab1');
  const ab2 = document.getElementById('ab2');
  const aman3 = document.getElementById('aman3');
  const aman4 = document.getElementById('aman4');

  if (!aman3 || !aman4) return; // إذا ما موجودين خلاص

  const enter = () => { aman3.style.left = '10px'; aman4.style.left = '-10px'; };
  const leave = () => { aman3.style.left = '0';    aman4.style.left = '0';    };

  [ab1, ab2].forEach(el => {
    if (!el) return;
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    // دعم اللمس: لمس يِعتبر "enter" ورفع الأصبع "leave"
    el.addEventListener('touchstart', (e) => { enter(); e.stopPropagation(); }, {passive:true});
    el.addEventListener('touchend', leave, {passive:true});
  });
});
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  #at3 {
    transform: scale(1) rotate(0deg);
    transition: transform 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55); /* نفس مرونة الهاتف */
  }

  #at3.animate {
    transform: scale(1.05) rotate(5deg); /* الحالة عند المؤشر */
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function() {
    const triggers = [document.getElementById("at1"), document.getElementById("ab2")];
    const target = document.getElementById("at3");

    if (!target) return;

    triggers.forEach(trigger => {
      if (!trigger) return;

      trigger.addEventListener("mouseenter", () => {
        target.classList.add("animate");
      });

      trigger.addEventListener("mouseleave", () => {
        target.classList.remove("animate"); // العودة بسلاسة
      });
    });
  });
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  #ab3 {
    transform: scale(1) rotate(0deg);
    transition: transform 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55); /* نفس مرونة الهاتف */
  }

  #ab3.animate {
    transform: scale(1.05) rotate(5deg); /* الحالة عند المؤشر */
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function() {
    const triggers = [document.getElementById("ab1"), document.getElementById("ab2")];
    const target = document.getElementById("ab3");

    if (!target) return;

    triggers.forEach(trigger => {
      if (!trigger) return;

      trigger.addEventListener("mouseenter", () => {
        target.classList.add("animate");
      });

      trigger.addEventListener("mouseleave", () => {
        target.classList.remove("animate"); // العودة بسلاسة
      });
    });
  });
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  #sl3 {
    transition: transform 0.8s cubic-bezier(0.68, 0, 0.35, 1),
                filter 0.8s cubic-bezier(0.68, 0, 0.35, 1);
    filter: drop-shadow(0px 0px 0px rgba(0,0,0,0)); /* البداية بدون ظل */
  }

  #sl3.scaled {
    transform: scale(1.005);
    filter: drop-shadow(3px 3px 5px rgba(0,0,0,0.36)); /* أثناء الـ hover */
  }
</style>

<script>
document.addEventListener("DOMContentLoaded", function () {
  const trigger1 = document.getElementById("at1");
  const trigger2 = document.getElementById("at2");
  const target = document.getElementById("sl3");

  if (!target) return;

  [trigger1, trigger2].forEach(trigger => {
    if (!trigger) return;

    trigger.addEventListener("mouseenter", () => {
      target.classList.add("scaled");
    });

    trigger.addEventListener("mouseleave", () => {
      target.classList.remove("scaled");
    });
  });
});
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  #sl2 {
    transition: transform 0.8s cubic-bezier(0.68, 0, 0.35, 1),
                filter 0.8s cubic-bezier(0.68, 0, 0.35, 1);
    filter: drop-shadow(0px 0px 0px rgba(0,0,0,0)); /* البداية بدون ظل */
  }

  #sl2.scaled {
    transform: scale(1.005);
    filter: drop-shadow(3px 3px 5px rgba(0,0,0,0.35)); /* أثناء الـ hover */
  }
</style>

<script>
document.addEventListener("DOMContentLoaded", function () {
  const trigger1 = document.getElementById("ab1");
  const trigger2 = document.getElementById("ab2");
  const target = document.getElementById("sl2");

  if (!target) return;

  [trigger1, trigger2].forEach(trigger => {
    if (!trigger) return;

    trigger.addEventListener("mouseenter", () => {
      target.classList.add("scaled");
    });

    trigger.addEventListener("mouseleave", () => {
      target.classList.remove("scaled");
    });
  });
});
<\/script>
`,className:"w-html-embed"})]})]}),c.jsx("div",{className:"w-element cmnm5lp c64f30i c1d90cdb c1a2p5xx ceqp4yr cd31ti9 czk9wbn cz5858k cb58feq cl7u6t7 c1iful7x cvu8460 c1l38v1n c3qp954 clhqhjb cpktuzh conrv",children:c.jsxs("div",{className:"w-element cxwkh33 cceoqqn cz5858k cb58feq c1lrfg6m c1d90cdb cdr9w73 cm9tg4g c4kar2z c1yy0o1s c18j954p c1rfzo2j c1pee07u cqhkmna cekjpj9 c5q88ef c1mtdb3d cf80nyl c4bu00v cu7r1wq",children:[c.jsx("div",{className:"w-element c1thj0i8 c1k711ez cmnm5lp c4bjuep cg84maq c80onsy coqtah7 c1sv73o c1nzdz2r cwxzylp ctv10ux cdjs9t8 c5288gt cdomtvt cupxvsw"}),c.jsxs("div",{className:"w-element cqy64qs cmnm5lp c4bjuep c1k711ez c80onsy cg84maq c1ntl1p ccx37m8 c1kceig3 cjn2s1c c1prrjrp cvb2c3z c10fcjx4 cr7jlrk c1ydd5jb",children:[c.jsx("div",{id:"x0",className:"w-element cnf8h2f cb8isn9 c1aa3t3l c16em005 cg6qsc2 cydqdqr cl5qigq cpnbvqr c4qfzhe c1ydd5jb c1i7j3b0 c1q9n31j c163v3l7 csy9711 c5srny c1k711ez cq5mbv4 cg84maq ce6aqnz c1euky0y cimidng cd31ti9 cvu7qsa cvot68b c5a0u9k clhxkst c1xx3lum cyg4tsa czqvmqo c1e5nqfa c6ageyk a"}),c.jsx(Oe,{src:"/assets/arrow_vtvGkIA7QdAhK0esZARQX.svg",width:794,height:794,alt:"",id:"x2",className:"w-image cxztelk cxc4cjo c1ydd5jb cfm4wui copirpz c1k711ez cq5mbv4 c1euky0y cbweb1i c21wveu cg84maq cysauo9 crwsym8 c47ts2k cm36w3l c5a0u9k clfitxv c1z0yyxe c6ageyk"}),c.jsx("div",{id:"x1",className:"w-element cnf8h2f cb8isn9 c1thj0i8 c16em005 cg6qsc2 cydqdqr cl5qigq cpnbvqr c4qfzhe c1ydd5jb c1i7j3b0 c1q9n31j c163v3l7 csy9711 c5srny c1k711ez cq5mbv4 cg84maq ce6aqnz c1euky0y cimidng coqtah7 cvu7qsa cvot68b c5a0u9k clhxkst c1xx3lum cyg4tsa czqvmqo c1e5nqfa c6ageyk"}),c.jsxs("div",{className:"w-element cpfnxww",children:[c.jsx(L,{code:`<script>
(function() {
  const element = document.getElementById('x0'); // العنصر اللي عندك
  if (!element) return;

  const duration = 1500; // المدة بالمللي ثانية (1.5 ثانية)

  // دالة للتسريع والتبطيء
  function easeInOutCubic(t) {
    return t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  element.addEventListener('click', function(event) {
    event.preventDefault();

    const start = window.pageYOffset;
    const startTime = performance.now();

    function scrollStep(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1); 
      const easeProgress = easeInOutCubic(progress);

      window.scrollTo(0, start * (1 - easeProgress));

      if (elapsed < duration) {
        window.requestAnimationFrame(scrollStep);
      }
    }

    window.requestAnimationFrame(scrollStep);
  });
})();
<\/script>
`,className:"w-html-embed cpfnxww"}),c.jsx(L,{code:`<style>
  #x0 {
    cursor: pointer;
  }
</style>`,className:"w-html-embed cpfnxww"}),c.jsx(L,{code:`<style>
  .move-target-up {
    transition: transform 0.5s cubic-bezier(0.25, 0.1, 0.25, 1);
  }

  .move-target-up.moved {
    transform: translate(0px, -7px) rotate(45deg); /* تحريك متساوي X و Y */
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const trigger = document.getElementById("x0");
    const target = document.getElementById("x1");

    if (!trigger || !target) return;

    target.classList.add("move-target-up");

    trigger.addEventListener("mouseenter", function () {
      target.classList.add("moved");
    });

    trigger.addEventListener("mouseleave", function () {
      target.classList.remove("moved");
    });
  });
<\/script>
`,className:"w-html-embed cpfnxww"}),c.jsx(L,{code:`<style>
  .hover-move {
    transition: transform 0.5s cubic-bezier(0.25, 0.1, 0.25, 1);
  }

  .hover-move.hover-moved {
    transform: translateY(-10px);
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const trigger = document.getElementById("x0");
    const target = document.getElementById("x2");

    if (!trigger || !target) return;

    target.classList.add("hover-move");

    trigger.addEventListener("mouseenter", function () {
      target.classList.add("hover-moved");
    });

    trigger.addEventListener("mouseleave", function () {
      target.classList.remove("hover-moved");
    });
  });
<\/script>
`,className:"w-html-embed cpfnxww"})]})]}),c.jsxs("div",{id:"pikboxc",className:"w-element cqy64qs cmnm5lp c4bjuep c1k711ez c80onsy cg84maq cf6hq5c c233yfv c1d3pkac c13p50jg cysauo9 cvb2c3z c1fsb27c c14y47bt ctx8fto cwqmg7 c1eyxdne c10fcjx4 cj0wpx3",children:[c.jsxs("div",{className:"w-element c1ol47mi cgeumvf ckwmlp1 cvb2c3z cu4lqcl capc5lg cr7jlrk cwef6ho c1ydd5jb c1k711ez cuye1wm c1kekxd2",children:[c.jsx("div",{id:"f2",className:"w-element cmnm5lp cxcs99 c1thj0i8 c1pjmily c1nv6qld cu7qzwh cff75mz"}),c.jsx("a",{id:"n1",href:"/about",className:"w-element c1pj9w6k c11si3o7 cxc4cjo c1fit5rc c64f30i c10y2glo cuapean c19jsvrh c1pyrh2n clvcioj cy6hdvr cvb2c3z capc5lg c1eyxdne cubedz0 a",children:c.jsx("div",{id:"e2",className:"w-element c1dgppr3 c11si3o7 cmnm5lp c1fit5rc cgeumvf c10y2glo cuapean c19jsvrh c1pyrh2n clvcioj cy6hdvr cvb2c3z capc5lg c1eyxdne cubedz0 ",children:"About"})})]}),c.jsxs("div",{className:"w-element c1ol47mi cgeumvf cvb2c3z cu4lqcl cr7jlrk capc5lg c1k711ez c1lpbtyl c1fqduyu center",children:[c.jsx("div",{id:"f1",className:"w-element cmnm5lp cxcs99 c1thj0i8 c11z2ffj cpxm0xs cu7qzwh cff75mz"}),c.jsx("a",{id:"n2",href:"/portfolio",className:"w-element c1pj9w6k cysbz2p cxc4cjo c1fit5rc c64f30i c10y2glo cuapean c19jsvrh c1pyrh2n clvcioj cy6hdvr cvb2c3z capc5lg c1eyxdne cubedz0 a",children:c.jsx("div",{id:"e1",className:"w-element c1dgppr3 cysbz2p cmnm5lp c1fit5rc cgeumvf c10y2glo cuapean c19jsvrh c1pyrh2n clvcioj cy6hdvr cvb2c3z capc5lg c1eyxdne cubedz0",children:"Portfolio"})})]}),c.jsxs("div",{className:"w-element c1ol47mi cgeumvf cvb2c3z cr7jlrk cu4lqcl capc5lg c1ydd5jb c1fhlgfr c1k711ez cfw3mg",children:[c.jsx("div",{id:"f5",className:"w-element cmnm5lp cxcs99 c1thj0i8 cff75mz cu7qzwh c11z2ffj cpxm0xs"}),c.jsx("a",{id:"n5",href:"/contact",className:"w-element c1pj9w6k cysbz2p cxc4cjo c1fit5rc c64f30i c10y2glo cuapean c19jsvrh c1pyrh2n clvcioj cy6hdvr cvb2c3z capc5lg c1eyxdne cubedz0 a",children:c.jsx("div",{id:"e5",className:"w-element c1dgppr3 cysbz2p cmnm5lp c1fit5rc cgeumvf c10y2glo cuapean c19jsvrh c1pyrh2n clvcioj cy6hdvr cvb2c3z capc5lg c1eyxdne cubedz0 cnyn761",children:"Contact"})})]}),c.jsx(L,{code:`<style>
  #e5,
  #e1,
  #e2 {
    font-size: clamp(16px, 1.3vw, 18px); /* الحد الأدنى 16px، ديناميكي 1.3vw، الحد الأقصى 20px */
  }
</style>
`,className:"w-html-embed"})]}),c.jsxs("div",{className:"w-element cpfnxww",children:[c.jsx(L,{code:`<style>
  .opacity-start {
    opacity: 0.80 !important; /* initial state */
    transition: opacity 0.4s ease;
  }

  .opacity-hover {
    opacity: 1 !important; /* hover state */
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const el = document.getElementById("e2");
    const trigger = document.getElementById("n1");
    if (!el || !trigger) return;

    // remove any inline opacity
    el.style.opacity = '';

    el.classList.add("opacity-start"); // starts at 0.80

    trigger.addEventListener("mouseenter", function () {
      el.classList.add("opacity-hover"); // d0 goes to 1
    });

    trigger.addEventListener("mouseleave", function () {
      el.classList.remove("opacity-hover"); // d0 back to 0.80
    });
  });
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  .move-target {
    transition: transform 0.35s cubic-bezier(0.25, 0.1, 0.25, 1);
  }

  .move-target.moved {
    transform: translateY(-5px);
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const trigger = document.getElementById("n1");
    const target = document.getElementById("f2");

    if (!trigger || !target) return;

    target.classList.add("move-target");

    trigger.addEventListener("mouseenter", function () {
      target.classList.add("moved");
    });

    trigger.addEventListener("mouseleave", function () {
      target.classList.remove("moved");
    });
  });
<\/script>
&nbsp;`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  .opacity-start {
    opacity: 0.80 !important; /* initial state */
    transition: opacity 0.4s ease;
  }

  .opacity-hover {
    opacity: 1 !important; /* hover state */
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const el = document.getElementById("e1");
    const trigger = document.getElementById("n2");
    if (!el || !trigger) return;

    // remove any inline opacity
    el.style.opacity = '';

    el.classList.add("opacity-start"); // starts at 0.80

    trigger.addEventListener("mouseenter", function () {
      el.classList.add("opacity-hover"); // d0 goes to 1
    });

    trigger.addEventListener("mouseleave", function () {
      el.classList.remove("opacity-hover"); // d0 back to 0.80
    });
  });
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  .move-target {
    transition: transform 0.35s cubic-bezier(0.25, 0.1, 0.25, 1);
  }

  .move-target.moved {
    transform: translateY(-5px);
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const trigger = document.getElementById("n2");
    const target = document.getElementById("f1");

    if (!trigger || !target) return;

    target.classList.add("move-target");

    trigger.addEventListener("mouseenter", function () {
      target.classList.add("moved");
    });

    trigger.addEventListener("mouseleave", function () {
      target.classList.remove("moved");
    });
  });
<\/script>
&nbsp;`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  .opacity-start {
    opacity: 0.80 !important; /* initial state */
    transition: opacity 0.4s ease;
  }

  .opacity-hover {
    opacity: 1 !important; /* hover state */
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const el = document.getElementById("e5");
    const trigger = document.getElementById("n5");
    if (!el || !trigger) return;

    // remove any inline opacity
    el.style.opacity = '';

    el.classList.add("opacity-start"); // starts at 0.80

    trigger.addEventListener("mouseenter", function () {
      el.classList.add("opacity-hover"); // d0 goes to 1
    });

    trigger.addEventListener("mouseleave", function () {
      el.classList.remove("opacity-hover"); // d0 back to 0.80
    });
  });
<\/script>
`,className:"w-html-embed"}),c.jsx(L,{code:`<style>
  .move-target {
    transition: transform 0.35s cubic-bezier(0.25, 0.1, 0.25, 1);
  }

  .move-target.moved {
    transform: translateY(-5px);
  }
</style>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    const trigger = document.getElementById("n5");
    const target = document.getElementById("f5");

    if (!trigger || !target) return;

    target.classList.add("move-target");

    trigger.addEventListener("mouseenter", function () {
      target.classList.add("moved");
    });

    trigger.addEventListener("mouseleave", function () {
      target.classList.remove("moved");
    });
  });
<\/script>
&nbsp;`,className:"w-html-embed"})]}),c.jsxs("div",{className:"w-element cqy64qs cmnm5lp c4bjuep c1k711ez c80onsy cg84maq c1ntl1p ccx37m8 c1kceig3 cjn2s1c cd31ti9 cvb2c3z cdyho8i ctkbhiu c1ydd5jb c1n7qatq",children:[c.jsx("a",{href:"/",id:"underln",className:"w-element cqqj37n cxc4cjo c3e7xbh c1wn8mr5 cis70lv a",children:c.jsx("div",{className:"w-element c1dgppr3 c18gmeql c1b9ahut ctwvrvo cuapean c1gkwvhj c1a42y6p c1uinzlg ckw929k c1p0rltv c142qx8d",children:"© 2025 Ahmad Al-Atoum"})}),c.jsx(L,{code:`<style>
#underln, #underln * {
  text-decoration: none !important;
}</style>
`,className:"w-html-embed"})]})]})})]});let Tc;const Wh=v=>{const z=v.data.pageMeta.language||"en",N=v.config.Head??(()=>c.jsx(c.Fragment,{})),m=v.Page??(()=>c.jsx(c.Fragment,{})),E=c.jsxs(c.Fragment,{children:[c.jsxs("head",{children:[c.jsx("meta",{charSet:"UTF-8"}),c.jsx("meta",{name:"viewport",content:"width=device-width,initial-scale=1"}),c.jsx(N,{data:v.data}),c.jsx(Uh,{})]}),c.jsx(m,{data:v.data})]});Tc===void 0&&(Tc=zh.createRoot(document.documentElement)),document.documentElement.lang=z,Tc.render(E)},Kh=Object.freeze(Object.defineProperty({__proto__:null,onRenderClient:Wh},Symbol.toStringTag,{value:"Module"})),Zh="/assets/",Jh=({src:v})=>v;export{L as P,Tf as R,Zh as a,Kh as b,rn as c,Hh as d,Gh as e,Xh as f,Qh as g,Jh as i,c as j,Ff as n,Yh as p,jh as r,Vh as s,Oe as y};
