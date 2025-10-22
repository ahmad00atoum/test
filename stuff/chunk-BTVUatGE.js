var _a={exports:{}},Ml={},Pa={exports:{}},V={},Nf;function gh(){if(Nf)return V;Nf=1;var y=Symbol.for("react.element"),N=Symbol.for("react.portal"),C=Symbol.for("react.fragment"),m=Symbol.for("react.strict_mode"),L=Symbol.for("react.profiler"),F=Symbol.for("react.provider"),W=Symbol.for("react.context"),H=Symbol.for("react.forward_ref"),se=Symbol.for("react.suspense"),q=Symbol.for("react.memo"),pe=Symbol.for("react.lazy"),I=Symbol.iterator;function z(d){return d===null||typeof d!="object"?null:(d=I&&d[I]||d["@@iterator"],typeof d=="function"?d:null)}var lt={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ze=Object.assign,Ae={};function Ge(d,k,$){this.props=d,this.context=k,this.refs=Ae,this.updater=$||lt}Ge.prototype.isReactComponent={},Ge.prototype.setState=function(d,k){if(typeof d!="object"&&typeof d!="function"&&d!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,d,k,"setState")},Ge.prototype.forceUpdate=function(d){this.updater.enqueueForceUpdate(this,d,"forceUpdate")};function $t(){}$t.prototype=Ge.prototype;function At(d,k,$){this.props=d,this.context=k,this.refs=Ae,this.updater=$||lt}var Ct=At.prototype=new $t;Ct.constructor=At,ze(Ct,Ge.prototype),Ct.isPureReactComponent=!0;var Me=Array.isArray,ae={current:null},it={current:null},ot={transition:null},Bt={ReactCurrentDispatcher:ae,ReactCurrentCache:it,ReactCurrentBatchConfig:ot,ReactCurrentOwner:{current:null}},We=Object.prototype.hasOwnProperty,en=Bt.ReactCurrentOwner;function kt(d,k,$){var O,U={},G=null,ie=null;if(k!=null)for(O in k.ref!==void 0&&(ie=k.ref),k.key!==void 0&&(G=""+k.key),k)We.call(k,O)&&O!=="key"&&O!=="ref"&&O!=="__self"&&O!=="__source"&&(U[O]=k[O]);var he=arguments.length-2;if(he===1)U.children=$;else if(1<he){for(var ne=Array(he),He=0;He<he;He++)ne[He]=arguments[He+2];U.children=ne}if(d&&d.defaultProps)for(O in he=d.defaultProps,he)U[O]===void 0&&(U[O]=he[O]);return{$$typeof:y,type:d,key:G,ref:ie,props:U,_owner:en.current}}function Xn(d,k){return{$$typeof:y,type:d.type,key:k,ref:d.ref,props:d.props,_owner:d._owner}}function Ut(d){return typeof d=="object"&&d!==null&&d.$$typeof===y}function tn(d){var k={"=":"=0",":":"=2"};return"$"+d.replace(/[=:]/g,function($){return k[$]})}var st=/\/+/g;function E(d,k){return typeof d=="object"&&d!==null&&d.key!=null?tn(""+d.key):k.toString(36)}function A(){}function M(d){switch(d.status){case"fulfilled":return d.value;case"rejected":throw d.reason;default:switch(typeof d.status=="string"?d.then(A,A):(d.status="pending",d.then(function(k){d.status==="pending"&&(d.status="fulfilled",d.value=k)},function(k){d.status==="pending"&&(d.status="rejected",d.reason=k)})),d.status){case"fulfilled":return d.value;case"rejected":throw d.reason}}throw d}function J(d,k,$,O,U){var G=typeof d;(G==="undefined"||G==="boolean")&&(d=null);var ie=!1;if(d===null)ie=!0;else switch(G){case"string":case"number":ie=!0;break;case"object":switch(d.$$typeof){case y:case N:ie=!0;break;case pe:return ie=d._init,J(ie(d._payload),k,$,O,U)}}if(ie)return U=U(d),ie=O===""?"."+E(d,0):O,Me(U)?($="",ie!=null&&($=ie.replace(st,"$&/")+"/"),J(U,k,$,"",function(He){return He})):U!=null&&(Ut(U)&&(U=Xn(U,$+(!U.key||d&&d.key===U.key?"":(""+U.key).replace(st,"$&/")+"/")+ie)),k.push(U)),1;ie=0;var he=O===""?".":O+":";if(Me(d))for(var ne=0;ne<d.length;ne++)O=d[ne],G=he+E(O,ne),ie+=J(O,k,$,G,U);else if(ne=z(d),typeof ne=="function")for(d=ne.call(d),ne=0;!(O=d.next()).done;)O=O.value,G=he+E(O,ne++),ie+=J(O,k,$,G,U);else if(G==="object"){if(typeof d.then=="function")return J(M(d),k,$,O,U);throw k=String(d),Error("Objects are not valid as a React child (found: "+(k==="[object Object]"?"object with keys {"+Object.keys(d).join(", ")+"}":k)+"). If you meant to render a collection of children, use an array instead.")}return ie}function le(d,k,$){if(d==null)return d;var O=[],U=0;return J(d,O,"","",function(G){return k.call($,G,U++)}),O}function jt(d){if(d._status===-1){var k=d._result;k=k(),k.then(function($){(d._status===0||d._status===-1)&&(d._status=1,d._result=$)},function($){(d._status===0||d._status===-1)&&(d._status=2,d._result=$)}),d._status===-1&&(d._status=0,d._result=k)}if(d._status===1)return d._result.default;throw d._result}function Ke(){return new WeakMap}function xt(){return{s:0,v:void 0,o:null,p:null}}function Ve(){}var St=typeof reportError=="function"?reportError:function(d){console.error(d)};return V.Children={map:le,forEach:function(d,k,$){le(d,function(){k.apply(this,arguments)},$)},count:function(d){var k=0;return le(d,function(){k++}),k},toArray:function(d){return le(d,function(k){return k})||[]},only:function(d){if(!Ut(d))throw Error("React.Children.only expected to receive a single React element child.");return d}},V.Component=Ge,V.Fragment=C,V.Profiler=L,V.PureComponent=At,V.StrictMode=m,V.Suspense=se,V.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Bt,V.act=function(){throw Error("act(...) is not supported in production builds of React.")},V.cache=function(d){return function(){var k=it.current;if(!k)return d.apply(null,arguments);var $=k.getCacheForType(Ke);k=$.get(d),k===void 0&&(k=xt(),$.set(d,k)),$=0;for(var O=arguments.length;$<O;$++){var U=arguments[$];if(typeof U=="function"||typeof U=="object"&&U!==null){var G=k.o;G===null&&(k.o=G=new WeakMap),k=G.get(U),k===void 0&&(k=xt(),G.set(U,k))}else G=k.p,G===null&&(k.p=G=new Map),k=G.get(U),k===void 0&&(k=xt(),G.set(U,k))}if(k.s===1)return k.v;if(k.s===2)throw k.v;try{var ie=d.apply(null,arguments);return $=k,$.s=1,$.v=ie}catch(he){throw ie=k,ie.s=2,ie.v=he,he}}},V.cloneElement=function(d,k,$){if(d==null)throw Error("The argument must be a React element, but you passed "+d+".");var O=ze({},d.props),U=d.key,G=d.ref,ie=d._owner;if(k!=null){if(k.ref!==void 0&&(G=k.ref,ie=en.current),k.key!==void 0&&(U=""+k.key),d.type&&d.type.defaultProps)var he=d.type.defaultProps;for(ne in k)We.call(k,ne)&&ne!=="key"&&ne!=="ref"&&ne!=="__self"&&ne!=="__source"&&(O[ne]=k[ne]===void 0&&he!==void 0?he[ne]:k[ne])}var ne=arguments.length-2;if(ne===1)O.children=$;else if(1<ne){he=Array(ne);for(var He=0;He<ne;He++)he[He]=arguments[He+2];O.children=he}return{$$typeof:y,type:d.type,key:U,ref:G,props:O,_owner:ie}},V.createContext=function(d){return d={$$typeof:W,_currentValue:d,_currentValue2:d,_threadCount:0,Provider:null,Consumer:null},d.Provider={$$typeof:F,_context:d},d.Consumer=d},V.createElement=kt,V.createFactory=function(d){var k=kt.bind(null,d);return k.type=d,k},V.createRef=function(){return{current:null}},V.forwardRef=function(d){return{$$typeof:H,render:d}},V.isValidElement=Ut,V.lazy=function(d){return{$$typeof:pe,_payload:{_status:-1,_result:d},_init:jt}},V.memo=function(d,k){return{$$typeof:q,type:d,compare:k===void 0?null:k}},V.startTransition=function(d){var k=ot.transition,$=new Set;ot.transition={_callbacks:$};var O=ot.transition;try{var U=d();typeof U=="object"&&U!==null&&typeof U.then=="function"&&($.forEach(function(G){return G(O,U)}),U.then(Ve,St))}catch(G){St(G)}finally{ot.transition=k}},V.unstable_useCacheRefresh=function(){return ae.current.useCacheRefresh()},V.use=function(d){return ae.current.use(d)},V.useCallback=function(d,k){return ae.current.useCallback(d,k)},V.useContext=function(d){return ae.current.useContext(d)},V.useDebugValue=function(){},V.useDeferredValue=function(d,k){return ae.current.useDeferredValue(d,k)},V.useEffect=function(d,k){return ae.current.useEffect(d,k)},V.useId=function(){return ae.current.useId()},V.useImperativeHandle=function(d,k,$){return ae.current.useImperativeHandle(d,k,$)},V.useInsertionEffect=function(d,k){return ae.current.useInsertionEffect(d,k)},V.useLayoutEffect=function(d,k){return ae.current.useLayoutEffect(d,k)},V.useMemo=function(d,k){return ae.current.useMemo(d,k)},V.useOptimistic=function(d,k){return ae.current.useOptimistic(d,k)},V.useReducer=function(d,k,$){return ae.current.useReducer(d,k,$)},V.useRef=function(d){return ae.current.useRef(d)},V.useState=function(d){return ae.current.useState(d)},V.useSyncExternalStore=function(d,k,$){return ae.current.useSyncExternalStore(d,k,$)},V.useTransition=function(){return ae.current.useTransition()},V.version="18.3.0-canary-14898b6a9-20240318",V}var Lf;function $a(){return Lf||(Lf=1,Pa.exports=gh()),Pa.exports}var Cf;function vh(){if(Cf)return Ml;Cf=1;var y=$a(),N=Symbol.for("react.element"),C=Symbol.for("react.fragment"),m=Object.prototype.hasOwnProperty,L=y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;function F(W,H,se){var q,pe={},I=null,z=null;se!==void 0&&(I=""+se),H.key!==void 0&&(I=""+H.key),H.ref!==void 0&&(z=H.ref);for(q in H)m.call(H,q)&&q!=="key"&&q!=="ref"&&(pe[q]=H[q]);if(W&&W.defaultProps)for(q in H=W.defaultProps,H)pe[q]===void 0&&(pe[q]=H[q]);return{$$typeof:N,type:W,key:I,ref:z,props:pe,_owner:L.current}}return Ml.Fragment=C,Ml.jsx=F,Ml.jsxs=F,Ml}var jf;function yh(){return jf||(jf=1,_a.exports=vh()),_a.exports}var a=yh(),vo={},za={exports:{}},ye={},Ra={exports:{}},Ia={},_f;function wh(){return _f||(_f=1,function(y){function N(E,A){var M=E.length;E.push(A);e:for(;0<M;){var J=M-1>>>1,le=E[J];if(0<L(le,A))E[J]=A,E[M]=le,M=J;else break e}}function C(E){return E.length===0?null:E[0]}function m(E){if(E.length===0)return null;var A=E[0],M=E.pop();if(M!==A){E[0]=M;e:for(var J=0,le=E.length,jt=le>>>1;J<jt;){var Ke=2*(J+1)-1,xt=E[Ke],Ve=Ke+1,St=E[Ve];if(0>L(xt,M))Ve<le&&0>L(St,xt)?(E[J]=St,E[Ve]=M,J=Ve):(E[J]=xt,E[Ke]=M,J=Ke);else if(Ve<le&&0>L(St,M))E[J]=St,E[Ve]=M,J=Ve;else break e}}return A}function L(E,A){var M=E.sortIndex-A.sortIndex;return M!==0?M:E.id-A.id}if(y.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var F=performance;y.unstable_now=function(){return F.now()}}else{var W=Date,H=W.now();y.unstable_now=function(){return W.now()-H}}var se=[],q=[],pe=1,I=null,z=3,lt=!1,ze=!1,Ae=!1,Ge=typeof setTimeout=="function"?setTimeout:null,$t=typeof clearTimeout=="function"?clearTimeout:null,At=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ct(E){for(var A=C(q);A!==null;){if(A.callback===null)m(q);else if(A.startTime<=E)m(q),A.sortIndex=A.expirationTime,N(se,A);else break;A=C(q)}}function Me(E){if(Ae=!1,Ct(E),!ze)if(C(se)!==null)ze=!0,tn();else{var A=C(q);A!==null&&st(Me,A.startTime-E)}}var ae=!1,it=-1,ot=5,Bt=-1;function We(){return!(y.unstable_now()-Bt<ot)}function en(){if(ae){var E=y.unstable_now();Bt=E;var A=!0;try{e:{ze=!1,Ae&&(Ae=!1,$t(it),it=-1),lt=!0;var M=z;try{t:{for(Ct(E),I=C(se);I!==null&&!(I.expirationTime>E&&We());){var J=I.callback;if(typeof J=="function"){I.callback=null,z=I.priorityLevel;var le=J(I.expirationTime<=E);if(E=y.unstable_now(),typeof le=="function"){I.callback=le,Ct(E),A=!0;break t}I===C(se)&&m(se),Ct(E)}else m(se);I=C(se)}if(I!==null)A=!0;else{var jt=C(q);jt!==null&&st(Me,jt.startTime-E),A=!1}}break e}finally{I=null,z=M,lt=!1}A=void 0}}finally{A?kt():ae=!1}}}var kt;if(typeof At=="function")kt=function(){At(en)};else if(typeof MessageChannel<"u"){var Xn=new MessageChannel,Ut=Xn.port2;Xn.port1.onmessage=en,kt=function(){Ut.postMessage(null)}}else kt=function(){Ge(en,0)};function tn(){ae||(ae=!0,kt())}function st(E,A){it=Ge(function(){E(y.unstable_now())},A)}y.unstable_IdlePriority=5,y.unstable_ImmediatePriority=1,y.unstable_LowPriority=4,y.unstable_NormalPriority=3,y.unstable_Profiling=null,y.unstable_UserBlockingPriority=2,y.unstable_cancelCallback=function(E){E.callback=null},y.unstable_continueExecution=function(){ze||lt||(ze=!0,tn())},y.unstable_forceFrameRate=function(E){0>E||125<E?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ot=0<E?Math.floor(1e3/E):5},y.unstable_getCurrentPriorityLevel=function(){return z},y.unstable_getFirstCallbackNode=function(){return C(se)},y.unstable_next=function(E){switch(z){case 1:case 2:case 3:var A=3;break;default:A=z}var M=z;z=A;try{return E()}finally{z=M}},y.unstable_pauseExecution=function(){},y.unstable_requestPaint=function(){},y.unstable_runWithPriority=function(E,A){switch(E){case 1:case 2:case 3:case 4:case 5:break;default:E=3}var M=z;z=E;try{return A()}finally{z=M}},y.unstable_scheduleCallback=function(E,A,M){var J=y.unstable_now();switch(typeof M=="object"&&M!==null?(M=M.delay,M=typeof M=="number"&&0<M?J+M:J):M=J,E){case 1:var le=-1;break;case 2:le=250;break;case 5:le=1073741823;break;case 4:le=1e4;break;default:le=5e3}return le=M+le,E={id:pe++,callback:A,priorityLevel:E,startTime:M,expirationTime:le,sortIndex:-1},M>J?(E.sortIndex=M,N(q,E),C(se)===null&&E===C(q)&&(Ae?($t(it),it=-1):Ae=!0,st(Me,M-J))):(E.sortIndex=le,N(se,E),ze||lt||(ze=!0,tn())),E},y.unstable_shouldYield=We,y.unstable_wrapCallback=function(E){var A=z;return function(){var M=z;z=A;try{return E.apply(this,arguments)}finally{z=M}}}}(Ia)),Ia}var Pf;function kh(){return Pf||(Pf=1,Ra.exports=wh()),Ra.exports}var zf;function xh(){if(zf)return ye;zf=1;var y=$a(),N=kh(),C={usingClientEntryPoint:!1,Events:null,Dispatcher:{current:null}};function m(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var L=Object.assign,F=y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,W=F.ReactCurrentDispatcher,H={pending:!1,data:null,method:null,action:null},se=[],q=-1;function pe(e){return{current:e}}function I(e){0>q||(e.current=se[q],se[q]=null,q--)}function z(e,t){q++,se[q]=e.current,e.current=t}var lt=Symbol.for("react.element"),ze=Symbol.for("react.portal"),Ae=Symbol.for("react.fragment"),Ge=Symbol.for("react.strict_mode"),$t=Symbol.for("react.profiler"),At=Symbol.for("react.provider"),Ct=Symbol.for("react.consumer"),Me=Symbol.for("react.context"),ae=Symbol.for("react.forward_ref"),it=Symbol.for("react.suspense"),ot=Symbol.for("react.suspense_list"),Bt=Symbol.for("react.memo"),We=Symbol.for("react.lazy"),en=Symbol.for("react.scope"),kt=Symbol.for("react.offscreen"),Xn=Symbol.for("react.legacy_hidden"),Ut=Symbol.for("react.cache"),tn=Symbol.iterator;function st(e){return e===null||typeof e!="object"?null:(e=tn&&e[tn]||e["@@iterator"],typeof e=="function"?e:null)}var E=pe(null),A=pe(null),M=pe(null),J=pe(null),le={$$typeof:Me,_currentValue:null,_currentValue2:null,_threadCount:0,Provider:null,Consumer:null};function jt(e,t){switch(z(M,t),z(A,e),z(E,null),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)&&(t=t.namespaceURI)?af(t):0;break;default:if(e=e===8?t.parentNode:t,t=e.tagName,e=e.namespaceURI)e=af(e),t=uf(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}I(E),z(E,t)}function Ke(){I(E),I(A),I(M)}function xt(e){e.memoizedState!==null&&z(J,e);var t=E.current,n=uf(t,e.type);t!==n&&(z(A,e),z(E,n))}function Ve(e){A.current===e&&(I(E),I(A)),J.current===e&&(I(J),le._currentValue=null)}var St=N.unstable_scheduleCallback,d=N.unstable_cancelCallback,k=N.unstable_shouldYield,$=N.unstable_requestPaint,O=N.unstable_now,U=N.unstable_getCurrentPriorityLevel,G=N.unstable_ImmediatePriority,ie=N.unstable_UserBlockingPriority,he=N.unstable_NormalPriority,ne=N.unstable_LowPriority,He=N.unstable_IdlePriority,Uf=N.log,Wf=N.unstable_setDisableYieldValue,Fr=null,Ze=null;function Vf(e){if(Ze&&typeof Ze.onCommitFiberRoot=="function")try{Ze.onCommitFiberRoot(Fr,e,void 0,(e.current.flags&128)===128)}catch{}}function nn(e){if(typeof Uf=="function"&&Wf(e),Ze&&typeof Ze.setStrictMode=="function")try{Ze.setStrictMode(Fr,e)}catch{}}var at=Math.clz32?Math.clz32:Yf,Hf=Math.log,Qf=Math.LN2;function Yf(e){return e>>>=0,e===0?32:31-(Hf(e)/Qf|0)|0}var Al=128,Bl=4194304;function $r(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194176;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ul(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes;e=e.pingedLanes;var i=n&134217727;return i!==0?(n=i&~l,n!==0?r=$r(n):(e&=i,e!==0&&(r=$r(e)))):(n&=~l,n!==0?r=$r(n):e!==0&&(r=$r(e))),r===0?0:t!==0&&t!==r&&(t&l)===0&&(l=r&-r,e=t&-t,l>=e||l===32&&(e&4194176)!==0)?t:r}function Xf(e,t){switch(e){case 1:case 2:case 4:case 8:return t+250;case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Aa(e,t){return e.errorRecoveryDisabledLanes&t?0:(e=e.pendingLanes&-536870913,e!==0?e:e&536870912?536870912:0)}function Ba(){var e=Al;return Al<<=1,(Al&4194176)===0&&(Al=128),e}function Ua(){var e=Bl;return Bl<<=1,(Bl&62914560)===0&&(Bl=4194304),e}function yo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Gf(e,t,n){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0,t=e.entanglements;for(var l=e.expirationTimes,i=e.hiddenUpdates;0<r;){var o=31-at(r),s=1<<o;t[o]=0,l[o]=-1;var u=i[o];if(u!==null)for(i[o]=null,o=0;o<u.length;o++){var p=u[o];p!==null&&(p.lane&=-536870913)}r&=~s}n!==0&&Wa(e,n,0)}function Wa(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-at(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&4194218}function Va(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-at(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}function Kf(e,t){for(e.pendingLanes|=2,e.entangledLanes|=2;t;){var n=1<<31-at(t);e.entanglements[1]|=n,t&=~n}}var ce=0;function Zf(e,t){var n=ce;try{return ce=e,t()}finally{ce=n}}function Ha(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}var wo=Object.prototype.hasOwnProperty,rn=Math.random().toString(36).slice(2),Fe="__reactFiber$"+rn,ln="__reactProps$"+rn,Wt="__reactContainer$"+rn,ko="__reactEvents$"+rn,qf="__reactListeners$"+rn,Jf="__reactHandles$"+rn,Qa="__reactResources$"+rn,Ar="__reactMarker$"+rn;function xo(e){delete e[Fe],delete e[ln],delete e[ko],delete e[qf],delete e[Jf]}function jn(e){var t=e[Fe];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Wt]||n[Fe]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=pf(e);e!==null;){if(n=e[Fe])return n;e=pf(e)}return t}e=n,n=e.parentNode}return null}function Gn(e){if(e=e[Fe]||e[Wt]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function Kn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(m(33))}function on(e){return e[ln]||null}function Zn(e){var t=e[Qa];return t||(t=e[Qa]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ce(e){e[Ar]=!0}var Ya=new Set,Xa={};function _n(e,t){qn(e,t),qn(e+"Capture",t)}function qn(e,t){for(Xa[e]=t,e=0;e<t.length;e++)Ya.add(t[e])}var Vt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bf=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ga={},Ka={};function em(e){return wo.call(Ka,e)?!0:wo.call(Ga,e)?!1:bf.test(e)?Ka[e]=!0:(Ga[e]=!0,!1)}function So(e,t,n){if(em(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var r=t.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Eo(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function Ht(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+r)}}var No;function Br(e){if(No===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);No=t&&t[1]||""}return`
`+No+e}var Lo=!1;function Co(e,t){if(!e||Lo)return"";Lo=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;var r={DetermineComponentFrameRoot:function(){try{if(t){var S=function(){throw Error()};if(Object.defineProperty(S.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(S,[])}catch(v){var g=v}Reflect.construct(e,[],S)}else{try{S.call()}catch(v){g=v}e.call(S.prototype)}}else{try{throw Error()}catch(v){g=v}(S=e())&&typeof S.catch=="function"&&S.catch(function(){})}}catch(v){if(v&&g&&typeof v.stack=="string")return[v.stack,g.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});try{var i=r.DetermineComponentFrameRoot(),o=i[0],s=i[1];if(o&&s){var u=o.split(`
`),p=s.split(`
`);for(l=r=0;r<u.length&&!u[r].includes("DetermineComponentFrameRoot");)r++;for(;l<p.length&&!p[l].includes("DetermineComponentFrameRoot");)l++;if(r===u.length||l===p.length)for(r=u.length-1,l=p.length-1;1<=r&&0<=l&&u[r]!==p[l];)l--;for(;1<=r&&0<=l;r--,l--)if(u[r]!==p[l]){if(r!==1||l!==1)do if(r--,l--,0>l||u[r]!==p[l]){var w=`
`+u[r].replace(" at new "," at ");return e.displayName&&w.includes("<anonymous>")&&(w=w.replace("<anonymous>",e.displayName)),w}while(1<=r&&0<=l);break}}}finally{Lo=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Br(n):""}function tm(e){switch(e.tag){case 26:case 27:case 5:return Br(e.type);case 16:return Br("Lazy");case 13:return Br("Suspense");case 19:return Br("SuspenseList");case 0:case 2:case 15:return e=Co(e.type,!1),e;case 11:return e=Co(e.type.render,!1),e;case 1:return e=Co(e.type,!0),e;default:return""}}function Za(e){try{var t="";do t+=tm(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var nm=Symbol.for("react.client.reference");function jo(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===nm?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ae:return"Fragment";case ze:return"Portal";case $t:return"Profiler";case Ge:return"StrictMode";case it:return"Suspense";case ot:return"SuspenseList";case Ut:return"Cache"}if(typeof e=="object")switch(e.$$typeof){case At:return(e._context.displayName||"Context")+".Provider";case Me:return(e.displayName||"Context")+".Consumer";case ae:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Bt:return t=e.displayName||null,t!==null?t:jo(e.type)||"Memo";case We:t=e._payload,e=e._init;try{return jo(e(t))}catch{}}return null}function rm(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 26:case 27:case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return jo(t);case 8:return t===Ge?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ut(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function qa(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function lm(e){var t=qa(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Wl(e){e._valueTracker||(e._valueTracker=lm(e))}function Ja(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=qa(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Vl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var im=/[\n"\\]/g;function ct(e){return e.replace(im,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function _o(e,t,n,r,l,i,o,s){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),t!=null?o==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ut(t)):e.value!==""+ut(t)&&(e.value=""+ut(t)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),t!=null?Po(e,o,ut(t)):n!=null?Po(e,o,ut(n)):r!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+ut(s):e.removeAttribute("name")}function ba(e,t,n,r,l,i,o,s){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null))return;n=n!=null?""+ut(n):"",t=t!=null?""+ut(t):n,s||t===e.value||(e.value=t),e.defaultValue=t}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o)}function Po(e,t,n){t==="number"&&Vl(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}var Ur=Array.isArray;function Jn(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+ut(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function eu(e,t,n){if(t!=null&&(t=""+ut(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ut(n):""}function tu(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(m(92));if(Ur(r)){if(1<r.length)throw Error(m(93));r=r[0]}n=r}n==null&&(n=""),t=n}n=ut(t),e.defaultValue=n,r=e.textContent,r===n&&r!==""&&r!==null&&(e.value=r)}var Hl;function nu(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Hl=Hl||document.createElement("div"),Hl.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Hl.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}}var ru=nu;typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction&&(ru=function(e,t){return MSApp.execUnsafeLocalFunction(function(){return nu(e,t)})});var lu=ru;function bn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var om=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function iu(e,t,n){var r=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?r?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":r?e.setProperty(t,n):typeof n!="number"||n===0||om.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function ou(e,t,n){if(t!=null&&typeof t!="object")throw Error(m(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="");for(var l in t)r=t[l],t.hasOwnProperty(l)&&n[l]!==r&&iu(e,l,r)}else for(var i in t)t.hasOwnProperty(i)&&iu(e,i,t[i])}function su(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var sm=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zo=null;function Ro(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var er=null,tr=null;function au(e){var t=Gn(e);if(t&&(e=t.stateNode)){var n=on(e);e:switch(e=t.stateNode,t.type){case"input":if(_o(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ct(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=on(r);if(!l)throw Error(m(90));_o(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Ja(r)}break e;case"textarea":eu(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Jn(e,!!n.multiple,t,!1)}}}function uu(e){er?tr?tr.push(e):tr=[e]:er=e}function cu(){if(er){var e=er,t=tr;if(tr=er=null,au(e),t)for(e=0;e<t.length;e++)au(t[e])}}function Pn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function du(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function fu(e){if(Pn(e)!==e)throw Error(m(188))}function am(e){var t=e.alternate;if(!t){if(t=Pn(e),t===null)throw Error(m(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return fu(l),e;if(i===r)return fu(l),t;i=i.sibling}throw Error(m(188))}if(n.return!==r.return)n=l,r=i;else{for(var o=!1,s=l.child;s;){if(s===n){o=!0,n=l,r=i;break}if(s===r){o=!0,r=l,n=i;break}s=s.sibling}if(!o){for(s=i.child;s;){if(s===n){o=!0,n=i,r=l;break}if(s===r){o=!0,r=i,n=l;break}s=s.sibling}if(!o)throw Error(m(189))}}if(n.alternate!==r)throw Error(m(190))}if(n.tag!==3)throw Error(m(188));return n.stateNode.current===n?e:t}function mu(e){return e=am(e),e!==null?pu(e):null}function pu(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=pu(e),t!==null)return t;e=e.sibling}return null}var sn={},Re=pe(sn),Qe=pe(!1),an=sn;function zn(e,t){var n=e.type.contextTypes;if(!n)return sn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in n)l[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function Be(e){return e=e.childContextTypes,e!=null}function Ql(){I(Qe),I(Re)}function hu(e,t,n){if(Re.current!==sn)throw Error(m(168));z(Re,t),z(Qe,n)}function gu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(m(108,rm(e)||"Unknown",l));return L({},n,r)}function Yl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||sn,an=Re.current,z(Re,e),z(Qe,Qe.current),!0}function vu(e,t,n){var r=e.stateNode;if(!r)throw Error(m(169));n?(e=gu(e,t,an),r.__reactInternalMemoizedMergedChildContext=e,I(Qe),I(Re),z(Re,e)):I(Qe),z(Qe,n)}function um(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var dt=typeof Object.is=="function"?Object.is:um,nr=[],rr=0,Xl=null,Gl=0,ft=[],mt=0,Rn=null,Qt=1,Yt="";function In(e,t){nr[rr++]=Gl,nr[rr++]=Xl,Xl=e,Gl=t}function yu(e,t,n){ft[mt++]=Qt,ft[mt++]=Yt,ft[mt++]=Rn,Rn=e;var r=Qt;e=Yt;var l=32-at(r)-1;r&=~(1<<l),n+=1;var i=32-at(t)+l;if(30<i){var o=l-l%5;i=(r&(1<<o)-1).toString(32),r>>=o,l-=o,Qt=1<<32-at(t)+l|n<<l|r,Yt=i+e}else Qt=1<<i|n<<l|r,Yt=e}function Kl(e){e.return!==null&&(In(e,1),yu(e,1,0))}function Io(e){for(;e===Xl;)Xl=nr[--rr],nr[rr]=null,Gl=nr[--rr],nr[rr]=null;for(;e===Rn;)Rn=ft[--mt],ft[mt]=null,Yt=ft[--mt],ft[mt]=null,Qt=ft[--mt],ft[mt]=null}var te=null,K=null,Q=!1,Et=null,_t=!1;function Zl(e,t){var n=tt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function lr(e,t){t.flags=t.flags&-4097|2}function wu(e,t){return t=qp(t,e.type,e.pendingProps,_t),t!==null?(e.stateNode=t,te=e,K=Rl(t.firstChild),_t=!1,!0):!1}function ku(e,t){return t=Jp(t,e.pendingProps,_t),t!==null?(e.stateNode=t,te=e,K=null,!0):!1}function xu(e,t){e:{var n=t;for(t=_t;n.nodeType!==8;){if(!t){t=null;break e}if(n=yt(n),n===null){t=null;break e}}t=n}return t!==null?(n=Rn!==null?{id:Qt,overflow:Yt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:536870912},n=tt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,te=e,K=null,!0):!1}function On(e){return(e.mode&1)!==0&&(e.flags&128)===0}function un(){throw Error(m(418))}function Su(e){for(te=e.return;te;)switch(te.tag){case 3:case 27:_t=!0;return;case 5:case 13:_t=!1;return;default:te=te.return}}function Wr(e){if(e!==te)return!1;if(!Q)return Su(e),Q=!0,!1;var t=!1,n;if((n=e.tag!==3&&e.tag!==27)&&((n=e.tag===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||va(e.type,e.memoizedProps)),n=!n),n&&(t=!0),t&&(t=K))if(On(e))Eu(),un();else for(;t;)Zl(e,t),t=yt(t);if(Su(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(m(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){K=yt(e);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}K=null}}else K=te?yt(e.stateNode):null;return!0}function Eu(){for(var e=K;e;)e=yt(e)}function ir(){K=te=null,Q=!1}function Oo(e){Et===null?Et=[e]:Et.push(e)}var pt=[],or=0,To=0;function ql(){for(var e=or,t=To=or=0;t<e;){var n=pt[t];pt[t++]=null;var r=pt[t];pt[t++]=null;var l=pt[t];pt[t++]=null;var i=pt[t];if(pt[t++]=null,r!==null&&l!==null){var o=r.pending;o===null?l.next=l:(l.next=o.next,o.next=l),r.pending=l}i!==0&&Nu(n,l,i)}}function Jl(e,t,n,r){pt[or++]=e,pt[or++]=t,pt[or++]=n,pt[or++]=r,To|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Do(e,t,n,r){return Jl(e,t,n,r),bl(e)}function cn(e,t){return Jl(e,null,null,t),bl(e)}function Nu(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var l=!1,i=e.return;i!==null;)i.childLanes|=n,r=i.alternate,r!==null&&(r.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;l&&t!==null&&e.tag===3&&(i=e.stateNode,l=31-at(n),i=i.hiddenUpdates,e=i[l],e===null?i[l]=[t]:e.push(t),t.lane=n|536870912)}function bl(e){$s();for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ei=null,sr=null,Mo=!1,ti=!1,Fo=!1,ar=0;function qe(e){e!==sr&&e.next===null&&(sr===null?ei=sr=e:sr=sr.next=e),ti=!0,Mo||(Mo=!0,Cu(dm))}function Tn(e){if(!Fo&&ti){var t=null;Fo=!0;do for(var n=!1,r=ei;r!==null;){if(!e||r.tag===0){var l=b,i=Ul(r,r===oe?l:0);if((i&3)!==0)try{if(n=!0,l=r,(Y&6)!==0)throw Error(m(327));if(!jr()){var o=Fi(l,i);if(l.tag!==0&&o===2){var s=i,u=Aa(l,s);u!==0&&(i=u,o=id(l,s,u))}if(o===1)throw s=Er,Qn(l,0),Ft(l,i,0),qe(l),s;o===6?Ft(l,i,Xe):(l.finishedWork=l.current.alternate,l.finishedLanes=i,Ms(l,Mt,dl,Lr,Xe))}qe(l)}catch(p){t===null?t=[p]:t.push(p)}}r=r.next}while(n);if(Fo=!1,t!==null){if(1<t.length){if(typeof AggregateError=="function")throw new AggregateError(t);for(e=1;e<t.length;e++)Cu(cm.bind(null,t[e]))}throw t[0]}}}function cm(e){throw e}function dm(){ti=Mo=!1;for(var e=O(),t=null,n=ei;n!==null;){var r=n.next;if(ar!==0&&Xp()){var l=n,i=ar;l.pendingLanes|=2,l.entangledLanes|=2,l.entanglements[1]|=i}l=Lu(n,e),l===0?(n.next=null,t===null?ei=r:t.next=r,r===null&&(sr=t)):(t=n,(l&3)!==0&&(ti=!0)),n=r}ar=0,Tn(!1)}function Lu(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var o=31-at(i),s=1<<o,u=l[o];u===-1?((s&n)===0||(s&r)!==0)&&(l[o]=Xf(s,t)):u<=t&&(e.expiredLanes|=s),i&=~s}if(t=oe,n=b,n=Ul(e,e===t?n:0),r=e.callbackNode,n===0||e===t&&ve===2||e.cancelPendingCommit!==null)return r!==null&&r!==null&&d(r),e.callbackNode=null,e.callbackPriority=0;if((n&3)!==0)return r!==null&&r!==null&&d(r),e.callbackPriority=2,e.callbackNode=null,2;if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&d(r),Ha(n)){case 2:n=G;break;case 8:n=ie;break;case 32:n=he;break;case 268435456:n=He;break;default:n=he}return r=ld.bind(null,e),n=St(n,r),e.callbackPriority=t,e.callbackNode=n,t}function Cu(e){Kp(function(){(Y&6)!==0?St(G,e):e()})}function $o(){return ar===0&&(ar=Ba()),ar}var Vr=null,Ao=0,ur=0,cr=null;function fm(e,t){if(Vr===null){var n=Vr=[];Ao=0,ur=$o(),cr={status:"pending",value:void 0,then:function(r){n.push(r)}}}return Ao++,t.then(ju,ju),t}function ju(){if(Vr!==null&&--Ao===0){cr!==null&&(cr.status="fulfilled");var e=Vr;Vr=null,ur=0,cr=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function mm(e,t){var n=[],r={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){r.status="fulfilled",r.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(r.status="rejected",r.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),r}var dn=!1;function ni(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Bo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Pt(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Xt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Y&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,t=bl(e),Nu(e,null,n),t}return Jl(e,r,t,n),bl(e)}function Hr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194176)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Va(e,n)}}function _u(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Uo=!1;function Qr(){if(Uo){var e=cr;if(e!==null)throw e}}function Yr(e,t,n,r){Uo=!1;var l=e.updateQueue;dn=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var u=s,p=u.next;u.next=null,o===null?i=p:o.next=p,o=u;var w=e.alternate;w!==null&&(w=w.updateQueue,s=w.lastBaseUpdate,s!==o&&(s===null?w.firstBaseUpdate=p:s.next=p,w.lastBaseUpdate=u))}if(i!==null){var S=l.baseState;o=0,w=p=u=null,s=i;do{var g=s.lane&-536870913,v=g!==s.lane;if(v?(b&g)===g:(r&g)===g){g!==0&&g===ur&&(Uo=!0),w!==null&&(w=w.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var P=e,B=s;g=t;var me=n;switch(B.tag){case 1:if(P=B.payload,typeof P=="function"){S=P.call(me,S,g);break e}S=P;break e;case 3:P.flags=P.flags&-65537|128;case 0:if(P=B.payload,g=typeof P=="function"?P.call(me,S,g):P,g==null)break e;S=L({},S,g);break e;case 2:dn=!0}}g=s.callback,g!==null&&(e.flags|=64,v&&(e.flags|=8192),v=l.callbacks,v===null?l.callbacks=[g]:v.push(g))}else v={lane:g,tag:s.tag,payload:s.payload,callback:s.callback,next:null},w===null?(p=w=v,u=S):w=w.next=v,o|=g;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;v=s,s=v.next,v.next=null,l.lastBaseUpdate=v,l.shared.pending=null}}while(!0);w===null&&(u=S),l.baseState=u,l.firstBaseUpdate=p,l.lastBaseUpdate=w,i===null&&(l.shared.lanes=0),vn|=o,e.lanes=o,e.memoizedState=S}}function Pu(e,t){if(typeof e!="function")throw Error(m(191,e));e.call(t)}function zu(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Pu(n[e],t)}function Xr(e,t){if(dt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!wo.call(t,l)||!dt(e[l],t[l]))return!1}return!0}var ri=Error(m(460)),Ru=Error(m(474)),Wo={then:function(){}};function Iu(e){return e=e.status,e==="fulfilled"||e==="rejected"}function li(){}function Ou(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(li,li),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,e===ri?Error(m(483)):e;default:if(typeof t.status=="string")t.then(li,li);else{if(e=oe,e!==null&&100<e.shellSuspendCounter)throw Error(m(482));e=t,e.status="pending",e.then(function(r){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=r}},function(r){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=r}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,e===ri?Error(m(483)):e}throw Gr=t,ri}}var Gr=null;function Tu(){if(Gr===null)throw Error(m(459));var e=Gr;return Gr=null,e}var dr=null,Kr=0;function ii(e){var t=Kr;return Kr+=1,dr===null&&(dr=[]),Ou(dr,e,t)}function pm(e,t,n,r){function l(s){var u=o.refs;s===null?delete u[i]:u[i]=s}if(e=n._owner,!e)throw Error(typeof r!="string"?m(284):m(290,r));if(e.tag!==1)throw Error(m(309));var i=""+r,o=e.stateNode;if(!o)throw Error(m(147,i));return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(l._stringRef=i,l)}function Zr(e,t,n,r){var l=r.ref;e=l!==null&&typeof l!="function"&&typeof l!="object"?pm(e,t,r,l):l,n.ref=e}function oi(e,t){throw e=Object.prototype.toString.call(t),Error(m(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Du(e){var t=e._init;return t(e._payload)}function Mu(e){function t(f,c){if(e){var h=f.deletions;h===null?(f.deletions=[c],f.flags|=16):h.push(c)}}function n(f,c){if(!e)return null;for(;c!==null;)t(f,c),c=c.sibling;return null}function r(f,c){for(f=new Map;c!==null;)c.key!==null?f.set(c.key,c):f.set(c.index,c),c=c.sibling;return f}function l(f,c){return f=wn(f,c),f.index=0,f.sibling=null,f}function i(f,c,h){return f.index=h,e?(h=f.alternate,h!==null?(h=h.index,h<c?(f.flags|=33554434,c):h):(f.flags|=33554434,c)):(f.flags|=1048576,c)}function o(f){return e&&f.alternate===null&&(f.flags|=33554434),f}function s(f,c,h,x){return c===null||c.tag!==6?(c=Us(h,f.mode,x),c.return=f,c):(c=l(c,h),c.return=f,c)}function u(f,c,h,x){var _=h.type;return _===Ae?w(f,c,h.props.children,x,h.key):c!==null&&(c.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===We&&Du(_)===c.type)?(x=l(c,h.props),Zr(f,c,x,h),x.return=f,x):(x=Ai(h.type,h.key,h.props,null,f.mode,x),Zr(f,c,x,h),x.return=f,x)}function p(f,c,h,x){return c===null||c.tag!==4||c.stateNode.containerInfo!==h.containerInfo||c.stateNode.implementation!==h.implementation?(c=Ws(h,f.mode,x),c.return=f,c):(c=l(c,h.children||[]),c.return=f,c)}function w(f,c,h,x,_){return c===null||c.tag!==7?(c=Yn(h,f.mode,x,_),c.return=f,c):(c=l(c,h),c.return=f,c)}function S(f,c,h){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Us(""+c,f.mode,h),c.return=f,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case lt:return h=Ai(c.type,c.key,c.props,null,f.mode,h),Zr(f,null,h,c),h.return=f,h;case ze:return c=Ws(c,f.mode,h),c.return=f,c;case We:var x=c._init;return S(f,x(c._payload),h)}if(Ur(c)||st(c))return c=Yn(c,f.mode,h,null),c.return=f,c;if(typeof c.then=="function")return S(f,ii(c),h);if(c.$$typeof===Me)return S(f,Li(f,c,h),h);oi(f,c)}return null}function g(f,c,h,x){var _=c!==null?c.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return _!==null?null:s(f,c,""+h,x);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case lt:return h.key===_?u(f,c,h,x):null;case ze:return h.key===_?p(f,c,h,x):null;case We:return _=h._init,g(f,c,_(h._payload),x)}if(Ur(h)||st(h))return _!==null?null:w(f,c,h,x,null);if(typeof h.then=="function")return g(f,c,ii(h),x);if(h.$$typeof===Me)return g(f,c,Li(f,h,x),x);oi(f,h)}return null}function v(f,c,h,x,_){if(typeof x=="string"&&x!==""||typeof x=="number")return f=f.get(h)||null,s(c,f,""+x,_);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case lt:return f=f.get(x.key===null?h:x.key)||null,u(c,f,x,_);case ze:return f=f.get(x.key===null?h:x.key)||null,p(c,f,x,_);case We:var R=x._init;return v(f,c,h,R(x._payload),_)}if(Ur(x)||st(x))return f=f.get(h)||null,w(c,f,x,_,null);if(typeof x.then=="function")return v(f,c,h,ii(x),_);if(x.$$typeof===Me)return v(f,c,h,Li(c,x,_),_);oi(c,x)}return null}function P(f,c,h,x){for(var _=null,R=null,T=c,D=c=0,Pe=null;T!==null&&D<h.length;D++){T.index>D?(Pe=T,T=null):Pe=T.sibling;var ee=g(f,T,h[D],x);if(ee===null){T===null&&(T=Pe);break}e&&T&&ee.alternate===null&&t(f,T),c=i(ee,c,D),R===null?_=ee:R.sibling=ee,R=ee,T=Pe}if(D===h.length)return n(f,T),Q&&In(f,D),_;if(T===null){for(;D<h.length;D++)T=S(f,h[D],x),T!==null&&(c=i(T,c,D),R===null?_=T:R.sibling=T,R=T);return Q&&In(f,D),_}for(T=r(f,T);D<h.length;D++)Pe=v(T,f,D,h[D],x),Pe!==null&&(e&&Pe.alternate!==null&&T.delete(Pe.key===null?D:Pe.key),c=i(Pe,c,D),R===null?_=Pe:R.sibling=Pe,R=Pe);return e&&T.forEach(function(Cn){return t(f,Cn)}),Q&&In(f,D),_}function B(f,c,h,x){var _=st(h);if(typeof _!="function")throw Error(m(150));if(h=_.call(h),h==null)throw Error(m(151));for(var R=_=null,T=c,D=c=0,Pe=null,ee=h.next();T!==null&&!ee.done;D++,ee=h.next()){T.index>D?(Pe=T,T=null):Pe=T.sibling;var Cn=g(f,T,ee.value,x);if(Cn===null){T===null&&(T=Pe);break}e&&T&&Cn.alternate===null&&t(f,T),c=i(Cn,c,D),R===null?_=Cn:R.sibling=Cn,R=Cn,T=Pe}if(ee.done)return n(f,T),Q&&In(f,D),_;if(T===null){for(;!ee.done;D++,ee=h.next())ee=S(f,ee.value,x),ee!==null&&(c=i(ee,c,D),R===null?_=ee:R.sibling=ee,R=ee);return Q&&In(f,D),_}for(T=r(f,T);!ee.done;D++,ee=h.next())ee=v(T,f,D,ee.value,x),ee!==null&&(e&&ee.alternate!==null&&T.delete(ee.key===null?D:ee.key),c=i(ee,c,D),R===null?_=ee:R.sibling=ee,R=ee);return e&&T.forEach(function(hh){return t(f,hh)}),Q&&In(f,D),_}function me(f,c,h,x){if(typeof h=="object"&&h!==null&&h.type===Ae&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case lt:e:{for(var _=h.key,R=c;R!==null;){if(R.key===_){if(_=h.type,_===Ae){if(R.tag===7){n(f,R.sibling),c=l(R,h.props.children),c.return=f,f=c;break e}}else if(R.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===We&&Du(_)===R.type){n(f,R.sibling),c=l(R,h.props),Zr(f,R,c,h),c.return=f,f=c;break e}n(f,R);break}else t(f,R);R=R.sibling}h.type===Ae?(c=Yn(h.props.children,f.mode,x,h.key),c.return=f,f=c):(x=Ai(h.type,h.key,h.props,null,f.mode,x),Zr(f,c,x,h),x.return=f,f=x)}return o(f);case ze:e:{for(R=h.key;c!==null;){if(c.key===R)if(c.tag===4&&c.stateNode.containerInfo===h.containerInfo&&c.stateNode.implementation===h.implementation){n(f,c.sibling),c=l(c,h.children||[]),c.return=f,f=c;break e}else{n(f,c);break}else t(f,c);c=c.sibling}c=Ws(h,f.mode,x),c.return=f,f=c}return o(f);case We:return R=h._init,me(f,c,R(h._payload),x)}if(Ur(h))return P(f,c,h,x);if(st(h))return B(f,c,h,x);if(typeof h.then=="function")return me(f,c,ii(h),x);if(h.$$typeof===Me)return me(f,c,Li(f,h,x),x);oi(f,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,c!==null&&c.tag===6?(n(f,c.sibling),c=l(c,h),c.return=f,f=c):(n(f,c),c=Us(h,f.mode,x),c.return=f,f=c),o(f)):n(f,c)}return function(f,c,h,x){return Kr=0,f=me(f,c,h,x),dr=null,f}}var Dn=Mu(!0),Fu=Mu(!1),fr=pe(null),si=pe(0);function $u(e,t){e=qt,z(si,e),z(fr,t),qt=e|t.baseLanes}function ai(){z(si,qt),z(fr,fr.current)}function Vo(){qt=si.current,I(fr),I(si)}var zt=pe(null),Rt=null;function fn(e){var t=e.alternate;z(Ee,Ee.current&1),z(zt,e),Rt===null&&(t===null||fr.current!==null||t.memoizedState!==null)&&(Rt=e)}function Ho(e){if(e.tag===22){if(z(Ee,Ee.current),z(zt,e),Rt===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Rt=e)}}else mn()}function mn(){z(Ee,Ee.current),z(zt,zt.current)}function Mn(e){I(zt),Rt===e&&(Rt=null),I(Ee)}var Ee=pe(0);function ui(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var mr=F.ReactCurrentDispatcher,pr=F.ReactCurrentBatchConfig,Fn=0,Z=null,de=null,we=null,ci=!1,hr=!1,$n=!1,di=0,qr=0,gr=null,hm=0;function Ne(){throw Error(m(321))}function Qo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!dt(e[n],t[n]))return!1;return!0}function fi(e,t,n,r,l,i){return Fn=i,Z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,mr.current=e===null||e.memoizedState===null?el:tl,$n=!1,e=n(r,l),$n=!1,hr&&(e=Bu(t,n,r,l)),Au(),e}function Au(){mr.current=pn;var e=de!==null&&de.next!==null;if(Fn=0,we=de=Z=null,ci=!1,qr=0,gr=null,e)throw Error(m(300))}function Bu(e,t,n,r){Z=e;var l=0;do{if(hr&&(gr=null),qr=0,hr=!1,25<=l)throw Error(m(301));l+=1,we=de=null,e.updateQueue=null,mr.current=nl;var i=t(n,r)}while(hr);return i}function gm(){var e=mr.current.useState()[0];return typeof e.then=="function"?Jr(e):e}function mi(){var e=di!==0;return di=0,e}function Yo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Xo(e){if(ci){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ci=!1}Fn=0,we=de=Z=null,hr=!1,qr=di=0,gr=null}function Ye(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return we===null?Z.memoizedState=we=e:we=we.next=e,we}function Le(){if(de===null){var e=Z.alternate;e=e!==null?e.memoizedState:null}else e=de.next;var t=we===null?Z.memoizedState:we.next;if(t!==null)we=t,de=e;else{if(e===null)throw Z.alternate===null?Error(m(467)):Error(m(310));de=e,e={memoizedState:de.memoizedState,baseState:de.baseState,baseQueue:de.baseQueue,queue:de.queue,next:null},we===null?Z.memoizedState=we=e:we=we.next=e}return we}var Go;Go=function(){return{lastEffect:null,events:null,stores:null}};function Jr(e){var t=qr;return qr+=1,gr===null&&(gr=[]),e=Ou(gr,e,t),Z.alternate===null&&(we===null?Z.memoizedState===null:we.next===null)&&(mr.current=el),e}function pi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Jr(e);if(e.$$typeof===Me)return Oe(e)}throw Error(m(438,String(e)))}function An(e,t){return typeof t=="function"?t(e):t}function Ko(e){var t=Le();return Zo(t,de,e)}function Zo(e,t,n){var r=e.queue;if(r===null)throw Error(m(311));r.lastRenderedReducer=n;var l=e.baseQueue,i=r.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}t.baseQueue=l=i,r.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var s=o=null,u=null,p=t,w=!1;do{var S=p.lane&-536870913;if(S!==p.lane?(b&S)===S:(Fn&S)===S){var g=p.revertLane;if(g===0)u!==null&&(u=u.next={lane:0,revertLane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),S===ur&&(w=!0);else if((Fn&g)===g){p=p.next,g===ur&&(w=!0);continue}else S={lane:0,revertLane:p.revertLane,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},u===null?(s=u=S,o=i):u=u.next=S,Z.lanes|=g,vn|=g;S=p.action,$n&&n(i,S),i=p.hasEagerState?p.eagerState:n(i,S)}else g={lane:S,revertLane:p.revertLane,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},u===null?(s=u=g,o=i):u=u.next=g,Z.lanes|=S,vn|=S;p=p.next}while(p!==null&&p!==t);if(u===null?o=i:u.next=s,!dt(i,e.memoizedState)&&(Ie=!0,w&&(n=cr,n!==null)))throw n;e.memoizedState=i,e.baseState=o,e.baseQueue=u,r.lastRenderedState=i}return l===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function qo(e){var t=Le(),n=t.queue;if(n===null)throw Error(m(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);dt(i,t.memoizedState)||(Ie=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function Uu(e,t,n){var r=Z,l=Le(),i=Q;if(i){if(n===void 0)throw Error(m(407));n=n()}else n=t();var o=!dt((de||l).memoizedState,n);if(o&&(l.memoizedState=n,Ie=!0),l=l.queue,Jo(Hu.bind(null,r,l,e),[e]),l.getSnapshot!==t||o||we!==null&&we.memoizedState.tag&1){if(r.flags|=2048,vr(9,Vu.bind(null,r,l,n,t),{destroy:void 0},null),oe===null)throw Error(m(349));i||(Fn&60)!==0||Wu(r,t,n)}return n}function Wu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Z.updateQueue,t===null?(t=Go(),Z.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Vu(e,t,n,r){t.value=n,t.getSnapshot=r,Qu(t)&&Yu(e)}function Hu(e,t,n){return n(function(){Qu(t)&&Yu(e)})}function Qu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!dt(e,n)}catch{return!0}}function Yu(e){var t=cn(e,2);t!==null&&Ue(t,e,2)}function Xu(e){var t=Ye();if(typeof e=="function"){var n=e;e=n(),$n&&(nn(!0),n(),nn(!1))}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:An,lastRenderedState:e},t}function Gu(e,t,n,r){return e.baseState=n,Zo(e,de,typeof r=="function"?r:An)}function vm(e,t,n,r){if(yi(e))throw Error(m(485));e=t.pending,e===null?(e={payload:r,next:null},e.next=t.pending=e,Ku(t,n,r)):t.pending=e.next={payload:r,next:e.next}}function Ku(e,t,n){var r=e.action,l=e.state,i=pr.transition,o={_callbacks:new Set};pr.transition=o;try{var s=r(l,n);s!==null&&typeof s=="object"&&typeof s.then=="function"?(Fc(o,s),s.then(function(u){e.state=u,hi(e,t)},function(){return hi(e,t)}),t(s)):(t(s),e.state=s,hi(e,t))}catch(u){t({then:function(){},status:"rejected",reason:u}),hi(e,t)}finally{pr.transition=i}}function hi(e,t){var n=e.pending;if(n!==null){var r=n.next;r===n?e.pending=null:(r=r.next,n.next=r,Ku(e,t,r.payload))}}function Zu(e,t){return t}function qu(e,t,n){e=Zo(e,t,Zu)[0],e=typeof e=="object"&&e!==null&&typeof e.then=="function"?Jr(e):e,t=Le();var r=t.queue,l=r.dispatch;return n!==t.memoizedState&&(Z.flags|=2048,vr(9,ym.bind(null,r,n),{destroy:void 0},null)),[e,l]}function ym(e,t){e.action=t}function vr(e,t,n,r){return e={tag:e,create:t,inst:n,deps:r,next:null},t=Z.updateQueue,t===null?(t=Go(),Z.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Ju(){return Le().memoizedState}function gi(e,t,n,r){var l=Ye();Z.flags|=e,l.memoizedState=vr(1|t,n,{destroy:void 0},r===void 0?null:r)}function vi(e,t,n,r){var l=Le();r=r===void 0?null:r;var i=l.memoizedState.inst;de!==null&&r!==null&&Qo(r,de.memoizedState.deps)?l.memoizedState=vr(t,n,i,r):(Z.flags|=e,l.memoizedState=vr(1|t,n,i,r))}function bu(e,t){gi(8390656,8,e,t)}function Jo(e,t){vi(2048,8,e,t)}function ec(e,t){return vi(4,2,e,t)}function tc(e,t){return vi(4,4,e,t)}function nc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function rc(e,t,n){n=n!=null?n.concat([e]):null,vi(4,4,nc.bind(null,t,e),n)}function bo(){}function lc(e,t){var n=Le();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Qo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ic(e,t){var n=Le();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Qo(t,r[1])?r[0]:(r=e(),$n&&(nn(!0),e(),nn(!1)),n.memoizedState=[r,t],r)}function oc(e,t,n){return dt(n,t)?n:fr.current!==null?(e.memoizedState=n,dt(n,t)||(Ie=!0),n):(Fn&42)===0?(Ie=!0,e.memoizedState=n):(Xe===0&&(Xe=(b&536870912)===0||Q?Ba():536870912),e=zt.current,e!==null&&(e.flags|=32),e=Xe,Z.lanes|=e,vn|=e,t)}function sc(e,t,n,r,l){var i=ce;ce=i!==0&&8>i?i:8;var o=pr.transition,s={_callbacks:new Set};pr.transition=s,dc(e,!1,t,n);try{var u=l();if(u!==null&&typeof u=="object"&&typeof u.then=="function"){Fc(s,u);var p=mm(u,r);br(e,t,p)}else br(e,t,r)}catch(w){br(e,t,{then:function(){},status:"rejected",reason:w})}finally{ce=i,pr.transition=o}}function ac(e,t,n,r){if(e.tag!==5)throw Error(m(476));if(e.memoizedState===null){var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:An,lastRenderedState:H},i=l;l={memoizedState:H,baseState:H,baseQueue:null,queue:l,next:null},e.memoizedState=l;var o=e.alternate;o!==null&&(o.memoizedState=l)}else i=e.memoizedState.queue;sc(e,i,t,H,function(){return n(r)})}function es(){var e=Oe(le);return e!==null?e:H}function uc(){return Le().memoizedState}function cc(){return Le().memoizedState}function wm(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=bt(t);e=Pt(n);var r=Xt(t,e,n);r!==null&&(Ue(r,t,n),Hr(r,t,n)),t={cache:ps()},e.payload=t;return}t=t.return}}function km(e,t,n){var r=bt(e);n={lane:r,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},yi(e)?fc(t,n):(n=Do(e,t,n,r),n!==null&&(Ue(n,e,r),mc(n,t,r)))}function br(e,t,n){var r=bt(e),l={lane:r,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(yi(e))fc(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,s=i(o,n);if(l.hasEagerState=!0,l.eagerState=s,dt(s,o)){Jl(e,t,l,0),oe===null&&ql();return}}catch{}finally{}n=Do(e,t,l,r),n!==null&&(Ue(n,e,r),mc(n,t,r))}}function dc(e,t,n,r){if(Mc(),r={lane:2,revertLane:$o(),action:r,hasEagerState:!1,eagerState:null,next:null},yi(e)){if(t)throw Error(m(479))}else t=Do(e,n,r,2),t!==null&&Ue(t,e,2)}function yi(e){var t=e.alternate;return e===Z||t!==null&&t===Z}function fc(e,t){hr=ci=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function mc(e,t,n){if((n&4194176)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Va(e,n)}}var pn={readContext:Oe,use:pi,useCallback:Ne,useContext:Ne,useEffect:Ne,useImperativeHandle:Ne,useInsertionEffect:Ne,useLayoutEffect:Ne,useMemo:Ne,useReducer:Ne,useRef:Ne,useState:Ne,useDebugValue:Ne,useDeferredValue:Ne,useTransition:Ne,useSyncExternalStore:Ne,useId:Ne};pn.useCacheRefresh=Ne,pn.useHostTransitionStatus=Ne,pn.useFormState=Ne,pn.useOptimistic=Ne;var el={readContext:Oe,use:pi,useCallback:function(e,t){return Ye().memoizedState=[e,t===void 0?null:t],e},useContext:Oe,useEffect:bu,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,gi(4194308,4,nc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return gi(4194308,4,e,t)},useInsertionEffect:function(e,t){gi(4,2,e,t)},useMemo:function(e,t){var n=Ye();t=t===void 0?null:t;var r=e();return $n&&(nn(!0),e(),nn(!1)),n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Ye();if(n!==void 0){var l=n(t);$n&&(nn(!0),n(t),nn(!1))}else l=t;return r.memoizedState=r.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},r.queue=e,e=e.dispatch=km.bind(null,Z,e),[r.memoizedState,e]},useRef:function(e){var t=Ye();return e={current:e},t.memoizedState=e},useState:function(e){e=Xu(e);var t=e.queue,n=br.bind(null,Z,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:bo,useDeferredValue:function(e){return Ye().memoizedState=e,e},useTransition:function(){var e=Xu(!1);return e=sc.bind(null,Z,e.queue,!0,!1),Ye().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=Z,l=Ye();if(Q){if(n===void 0)throw Error(m(407));n=n()}else{if(n=t(),oe===null)throw Error(m(349));(b&60)!==0||Wu(r,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,bu(Hu.bind(null,r,i,e),[e]),r.flags|=2048,vr(9,Vu.bind(null,r,i,n,t),{destroy:void 0},null),n},useId:function(){var e=Ye(),t=oe.identifierPrefix;if(Q){var n=Yt,r=Qt;n=(r&~(1<<32-at(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=di++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=hm++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},useCacheRefresh:function(){return Ye().memoizedState=wm.bind(null,Z)}};el.useHostTransitionStatus=es,el.useFormState=function(e,t){if(Q){var n=oe.formState;if(n!==null){e:{if(Q){if(K){t:{for(var r=K,l=_t;r.nodeType!==8;){if(!l){r=null;break t}if(r=yt(r),r===null){r=null;break t}}l=r.data,r=l==="F!"||l==="F"?r:null}if(r){K=yt(r),r=r.data==="F!";break e}}un()}r=!1}r&&(t=n[0])}}return n=Ye(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zu,lastRenderedState:t},n.queue=r,n=br.bind(null,Z,r),r.dispatch=n,r=Ye(),l={state:t,dispatch:null,action:e,pending:null},r.queue=l,n=vm.bind(null,Z,l,n),l.dispatch=n,r.memoizedState=e,[t,n]},el.useOptimistic=function(e){var t=Ye();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=dc.bind(null,Z,!0,n),n.dispatch=t,[e,t]};var tl={readContext:Oe,use:pi,useCallback:lc,useContext:Oe,useEffect:Jo,useImperativeHandle:rc,useInsertionEffect:ec,useLayoutEffect:tc,useMemo:ic,useReducer:Ko,useRef:Ju,useState:function(){return Ko(An)},useDebugValue:bo,useDeferredValue:function(e){var t=Le();return oc(t,de.memoizedState,e)},useTransition:function(){var e=Ko(An)[0],t=Le().memoizedState;return[typeof e=="boolean"?e:Jr(e),t]},useSyncExternalStore:Uu,useId:uc};tl.useCacheRefresh=cc,tl.useHostTransitionStatus=es,tl.useFormState=function(e){var t=Le();return qu(t,de,e)},tl.useOptimistic=function(e,t){var n=Le();return Gu(n,de,e,t)};var nl={readContext:Oe,use:pi,useCallback:lc,useContext:Oe,useEffect:Jo,useImperativeHandle:rc,useInsertionEffect:ec,useLayoutEffect:tc,useMemo:ic,useReducer:qo,useRef:Ju,useState:function(){return qo(An)},useDebugValue:bo,useDeferredValue:function(e){var t=Le();return de===null?(t.memoizedState=e,e):oc(t,de.memoizedState,e)},useTransition:function(){var e=qo(An)[0],t=Le().memoizedState;return[typeof e=="boolean"?e:Jr(e),t]},useSyncExternalStore:Uu,useId:uc};nl.useCacheRefresh=cc,nl.useHostTransitionStatus=es,nl.useFormState=function(e){var t=Le(),n=de;if(n!==null)return qu(t,n,e);t=t.memoizedState,n=Le();var r=n.queue.dispatch;return n.memoizedState=e,[t,r]},nl.useOptimistic=function(e,t){var n=Le();return de!==null?Gu(n,de,e,t):(n.baseState=e,[e,n.queue.dispatch])};function Je(e,t){if(e&&e.defaultProps){t=L({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ts(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:L({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var wi={isMounted:function(e){return(e=e._reactInternals)?Pn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=bt(e),l=Pt(r);l.payload=t,n!=null&&(l.callback=n),t=Xt(e,l,r),t!==null&&(Ue(t,e,r),Hr(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=bt(e),l=Pt(r);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Xt(e,l,r),t!==null&&(Ue(t,e,r),Hr(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=bt(e),r=Pt(n);r.tag=2,t!=null&&(r.callback=t),t=Xt(e,r,n),t!==null&&(Ue(t,e,n),Hr(t,e,n))}};function pc(e,t,n,r,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):t.prototype&&t.prototype.isPureReactComponent?!Xr(n,r)||!Xr(l,i):!0}function hc(e,t,n){var r=!1,l=sn,i=t.contextType;return typeof i=="object"&&i!==null?i=Oe(i):(l=Be(t)?an:Re.current,r=t.contextTypes,i=(r=r!=null)?zn(e,l):sn),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=wi,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),t}function gc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&wi.enqueueReplaceState(t,t.state,null)}function ns(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},ni(e);var i=t.contextType;typeof i=="object"&&i!==null?l.context=Oe(i):(i=Be(t)?an:Re.current,l.context=zn(e,i)),l.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(ts(e,t,i,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&wi.enqueueReplaceState(l,l.state,null),Yr(e,n,l,r),Qr(),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}var vc=new WeakMap;function yr(e,t){if(typeof e=="object"&&e!==null){var n=vc.get(e);typeof n!="string"&&(n=Za(t),vc.set(e,n))}else n=Za(t);return{value:e,source:t,stack:n,digest:null}}function yc(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function rs(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}function wc(e,t,n){n=Pt(n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Di||(Di=!0,_s=r),rs(e,t)},n}function kc(e,t,n){n=Pt(n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){rs(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){rs(e,t),typeof r!="function"&&(yn===null?yn=new Set([this]):yn.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function xc(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Pt(2),t.tag=2,Xt(n,t,2))),n.lanes|=2),e):(e.flags|=65536,e.lanes=l,e)}function xm(e,t,n,r,l){if(n.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){var i=n.tag;if((n.mode&1)!==0||i!==0&&i!==11&&i!==15||((i=n.alternate)?(n.updateQueue=i.updateQueue,n.memoizedState=i.memoizedState,n.lanes=i.lanes):(n.updateQueue=null,n.memoizedState=null)),i=zt.current,i!==null){switch(i.tag){case 13:return n.mode&1&&(Rt===null?Ds():i.alternate===null&&Se===0&&(Se=3)),i.flags&=-257,xc(i,t,n,e,l),r===Wo?i.flags|=16384:(t=i.updateQueue,t===null?i.updateQueue=new Set([r]):t.add(r),i.mode&1&&Fs(e,r,l)),!1;case 22:if(i.mode&1)return i.flags|=65536,r===Wo?i.flags|=16384:(t=i.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Fs(e,r,l)),!1}throw Error(m(435,i.tag))}if(e.tag===1)return Fs(e,r,l),Ds(),!1;r=Error(m(426))}if(Q&&n.mode&1&&(i=zt.current,i!==null))return(i.flags&65536)===0&&(i.flags|=256),xc(i,t,n,e,l),Oo(yr(r,n)),!1;if(e=r=yr(r,n),Se!==4&&(Se=2),cl===null?cl=[e]:cl.push(e),t===null)return!0;e=t;do{switch(e.tag){case 3:return e.flags|=65536,l&=-l,e.lanes|=l,l=wc(e,r,l),_u(e,l),!1;case 1:if(t=r,n=e.type,i=e.stateNode,(e.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(yn===null||!yn.has(i))))return e.flags|=65536,l&=-l,e.lanes|=l,l=kc(e,t,l),_u(e,l),!1}e=e.return}while(e!==null);return!1}var Sm=F.ReactCurrentOwner,Sc=Error(m(461)),Ie=!1;function je(e,t,n,r){t.child=e===null?Fu(t,null,n,r):Dn(t,e.child,n,r)}function Ec(e,t,n,r,l){n=n.render;var i=t.ref;return Kt(t,l),r=fi(e,t,n,r,i,l),n=mi(),e!==null&&!Ie?(Yo(e,t,l),It(e,t,l)):(Q&&n&&Kl(t),t.flags|=1,je(e,t,r,l),t.child)}function Nc(e,t,n,r,l){if(e===null){var i=n.type;return typeof i=="function"&&!Bs(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,Lc(e,t,i,r,l)):(e=Ai(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&l)===0){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Xr,n(o,r)&&e.ref===t.ref)return It(e,t,l)}return t.flags|=1,e=wn(i,r),e.ref=t.ref,e.return=t,t.child=e}function Lc(e,t,n,r,l){if(e!==null){var i=e.memoizedProps;if(Xr(i,r)&&e.ref===t.ref)if(Ie=!1,t.pendingProps=r=i,(e.lanes&l)!==0)(e.flags&131072)!==0&&(Ie=!0);else return t.lanes=e.lanes,It(e,t,l)}return ls(e,t,n,r,l)}function Cc(e,t,n){var r=t.pendingProps,l=r.children,i=(t.stateNode._pendingVisibility&2)!==0,o=e!==null?e.memoizedState:null;if(rl(e,t),r.mode==="hidden"||i){if((t.flags&128)!==0){if(n=o!==null?o.baseLanes|n:n,e!==null){for(r=t.child=e.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;t.childLanes=l&~n}else t.childLanes=0,t.child=null;return jc(e,t,n)}if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&il(t,null),ai(),Ho(t);else if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&il(t,o!==null?o.cachePool:null),o!==null?$u(t,o):ai(),Ho(t);else return t.lanes=t.childLanes=536870912,jc(e,t,o!==null?o.baseLanes|n:n)}else o!==null?(il(t,o.cachePool),$u(t,o),mn(),t.memoizedState=null):(e!==null&&il(t,null),ai(),mn());return je(e,t,l,n),t.child}function jc(e,t,n){var r=hs();return r=r===null?null:{parent:ke._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&il(t,null),ai(),Ho(t),null}function rl(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ls(e,t,n,r,l){var i=Be(n)?an:Re.current;return i=zn(t,i),Kt(t,l),n=fi(e,t,n,r,i,l),r=mi(),e!==null&&!Ie?(Yo(e,t,l),It(e,t,l)):(Q&&r&&Kl(t),t.flags|=1,je(e,t,n,l),t.child)}function _c(e,t,n,r,l,i){return Kt(t,i),n=Bu(t,r,n,l),Au(),r=mi(),e!==null&&!Ie?(Yo(e,t,i),It(e,t,i)):(Q&&r&&Kl(t),t.flags|=1,je(e,t,n,i),t.child)}function Pc(e,t,n,r,l){if(Be(n)){var i=!0;Yl(t)}else i=!1;if(Kt(t,l),t.stateNode===null)xi(e,t),hc(t,n,r),ns(t,n,r,l),r=!0;else if(e===null){var o=t.stateNode,s=t.memoizedProps;o.props=s;var u=o.context,p=n.contextType;typeof p=="object"&&p!==null?p=Oe(p):(p=Be(n)?an:Re.current,p=zn(t,p));var w=n.getDerivedStateFromProps,S=typeof w=="function"||typeof o.getSnapshotBeforeUpdate=="function";S||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==r||u!==p)&&gc(t,o,r,p),dn=!1;var g=t.memoizedState;o.state=g,Yr(t,r,o,l),Qr(),u=t.memoizedState,s!==r||g!==u||Qe.current||dn?(typeof w=="function"&&(ts(t,n,w,r),u=t.memoizedState),(s=dn||pc(t,n,s,r,g,u,p))?(S||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),o.props=r,o.state=u,o.context=p,r=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Bo(e,t),s=t.memoizedProps,p=t.type===t.elementType?s:Je(t.type,s),o.props=p,S=t.pendingProps,g=o.context,u=n.contextType,typeof u=="object"&&u!==null?u=Oe(u):(u=Be(n)?an:Re.current,u=zn(t,u));var v=n.getDerivedStateFromProps;(w=typeof v=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==S||g!==u)&&gc(t,o,r,u),dn=!1,g=t.memoizedState,o.state=g,Yr(t,r,o,l),Qr();var P=t.memoizedState;s!==S||g!==P||Qe.current||dn?(typeof v=="function"&&(ts(t,n,v,r),P=t.memoizedState),(p=dn||pc(t,n,p,r,g,P,u)||!1)?(w||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,P,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,P,u)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=P),o.props=r,o.state=P,o.context=u,r=p):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return is(e,t,n,r,i,l)}function is(e,t,n,r,l,i){rl(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return l&&vu(t,n,!1),It(e,t,i);r=t.stateNode,Sm.current=t;var s=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=Dn(t,e.child,null,i),t.child=Dn(t,null,s,i)):je(e,t,s,i),t.memoizedState=r.state,l&&vu(t,n,!0),t.child}function zc(e){var t=e.stateNode;t.pendingContext?hu(e,t.pendingContext,t.pendingContext!==t.context):t.context&&hu(e,t.context,!1),jt(e,t.containerInfo)}function Rc(e,t,n,r,l){return ir(),Oo(l),t.flags|=256,je(e,t,n,r),t.child}var os={dehydrated:null,treeContext:null,retryLane:0};function ss(e){return{baseLanes:e,cachePool:$c()}}function as(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Xe),e}function Ic(e,t,n){var r=t.pendingProps,l=!1,i=(t.flags&128)!==0,o;if((o=i)||(o=e!==null&&e.memoizedState===null?!1:(Ee.current&2)!==0),o&&(l=!0,t.flags&=-129),o=(t.flags&32)!==0,t.flags&=-33,e===null){if(Q){if(l?fn(t):mn(),Q){var s=i=K;if(!s)On(t)&&un(),lr(te,t),Q=!1,te=t,K=i;else if(!xu(t,s)){On(t)&&un(),K=yt(s);var u=te;K&&xu(t,K)?Zl(u,s):(lr(te,t),Q=!1,te=t,K=i)}}if(i=t.memoizedState,i!==null&&(i=i.dehydrated,i!==null))return(t.mode&1)===0?t.lanes=2:i.data==="$!"?t.lanes=16:t.lanes=536870912,null;Mn(t)}return i=r.children,r=r.fallback,l?(mn(),l=t.mode,s=t.child,i={mode:"hidden",children:i},(l&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=i):s=Bi(i,l,0,null),r=Yn(r,l,n,null),s.return=t,r.return=t,s.sibling=r,t.child=s,l=t.child,l.memoizedState=ss(n),l.childLanes=as(e,o,n),t.memoizedState=os,r):(fn(t),us(t,i))}if(s=e.memoizedState,s!==null&&(u=s.dehydrated,u!==null))return Em(e,t,i,o,r,u,s,n);if(l){mn(),l=r.fallback,i=t.mode,s=e.child,u=s.sibling;var p={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==s?(r=t.child,r.childLanes=0,r.pendingProps=p,t.deletions=null):(r=wn(s,p),r.subtreeFlags=s.subtreeFlags&31457280),u!==null?l=wn(u,l):(l=Yn(l,i,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,i=e.child.memoizedState,i===null?i=ss(n):(s=i.cachePool,s!==null?(u=ke._currentValue,s=s.parent!==u?{parent:u,pool:u}:s):s=$c(),i={baseLanes:i.baseLanes|n,cachePool:s}),l.memoizedState=i,l.childLanes=as(e,o,n),t.memoizedState=os,r}return fn(t),o=e.child,e=o.sibling,o=wn(o,{mode:"visible",children:r.children}),(t.mode&1)===0&&(o.lanes=n),o.return=t,o.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=o,t.memoizedState=null,o}function us(e,t){return t=Bi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function ki(e,t,n,r){return r!==null&&Oo(r),Dn(t,e.child,null,n),e=us(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Em(e,t,n,r,l,i,o,s){if(n)return t.flags&256?(fn(t),t.flags&=-257,i=yc(Error(m(422))),ki(e,t,s,i)):t.memoizedState!==null?(mn(),t.child=e.child,t.flags|=128,null):(mn(),i=l.fallback,o=t.mode,l=Bi({mode:"visible",children:l.children},o,0,null),i=Yn(i,o,s,null),i.flags|=2,l.return=t,i.return=t,l.sibling=i,t.child=l,(t.mode&1)!==0&&Dn(t,e.child,null,s),o=t.child,o.memoizedState=ss(s),o.childLanes=as(e,r,s),t.memoizedState=os,i);if(fn(t),(t.mode&1)===0)return ki(e,t,s,null);if(i.data==="$!"){if(i=i.nextSibling&&i.nextSibling.dataset,i)var u=i.dgst;return i=u,r=Error(m(419)),r.digest=i,i=yc(r,i,void 0),ki(e,t,s,i)}if(r=(s&e.childLanes)!==0,Ie||r){if(r=oe,r!==null){if(l=s&-s,(l&42)!==0)l=1;else switch(l){case 2:l=1;break;case 8:l=4;break;case 32:l=16;break;case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:l=64;break;case 268435456:l=134217728;break;default:l=0}if(l=(l&(r.suspendedLanes|s))!==0?0:l,l!==0&&l!==o.retryLane)throw o.retryLane=l,cn(e,l),Ue(r,e,l),Sc}return i.data!=="$?"&&Ds(),ki(e,t,s,null)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=Ym.bind(null,e),i._reactRetry=t,null):(e=o.treeContext,K=Rl(i.nextSibling),te=t,Q=!0,Et=null,_t=!1,e!==null&&(ft[mt++]=Qt,ft[mt++]=Yt,ft[mt++]=Rn,Qt=e.id,Yt=e.overflow,Rn=t),t=us(t,l.children),t.flags|=4096,t)}function Oc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ms(e.return,t,n)}function cs(e,t,n,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=l)}function Tc(e,t,n){var r=t.pendingProps,l=r.revealOrder,i=r.tail;if(je(e,t,r.children,n),r=Ee.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Oc(e,n,t);else if(e.tag===19)Oc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(z(Ee,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&ui(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),cs(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&ui(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}cs(t,!0,n,null,i);break;case"together":cs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function xi(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function It(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),vn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(m(153));if(t.child!==null){for(e=t.child,n=wn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=wn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Nm(e,t,n){switch(t.tag){case 3:zc(t),hn(t,ke,e.memoizedState.cache),ir();break;case 27:case 5:xt(t);break;case 1:Be(t.type)&&Yl(t);break;case 4:jt(t,t.stateNode.containerInfo);break;case 10:hn(t,t.type._context,t.memoizedProps.value);break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated!==null?(fn(t),t.flags|=128,null):(n&t.child.childLanes)!==0?Ic(e,t,n):(fn(t),e=It(e,t,n),e!==null?e.sibling:null);fn(t);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Tc(e,t,n);t.flags|=128}var l=t.memoizedState;if(l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),z(Ee,Ee.current),r)break;return null;case 22:case 23:return t.lanes=0,Cc(e,t,n);case 24:hn(t,ke,e.memoizedState.cache)}return It(e,t,n)}var ds=pe(null),Si=null,wr=null,fs=null;function Ei(){fs=wr=Si=null}function hn(e,t,n){z(ds,t._currentValue),t._currentValue=n}function Gt(e){e._currentValue=ds.current,I(ds)}function ms(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Ni(e,t,n){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var l=r.dependencies;if(l!==null)for(var i=r.child,o=l.firstContext;o!==null;){if(o.context===t){if(r.tag===1){o=Pt(n&-n),o.tag=2;var s=r.updateQueue;if(s!==null){s=s.shared;var u=s.pending;u===null?o.next=o:(o.next=u.next,u.next=o),s.pending=o}}r.lanes|=n,o=r.alternate,o!==null&&(o.lanes|=n),ms(r.return,n,e),l.lanes|=n;break}o=o.next}else if(r.tag===10)i=r.type===e.type?null:r.child;else if(r.tag===18){if(i=r.return,i===null)throw Error(m(341));i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),ms(i,n,e),i=r.sibling}else i=r.child;if(i!==null)i.return=r;else for(i=r;i!==null;){if(i===e){i=null;break}if(r=i.sibling,r!==null){r.return=i.return,i=r;break}i=i.return}r=i}}function Kt(e,t){Si=e,fs=wr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ie=!0),e.firstContext=null)}function Oe(e){return Dc(Si,e)}function Li(e,t,n){return Si===null&&Kt(e,n),Dc(e,t)}function Dc(e,t){var n=t._currentValue;if(fs!==t)if(t={context:t,memoizedValue:n,next:null},wr===null){if(e===null)throw Error(m(308));wr=t,e.dependencies={lanes:0,firstContext:t}}else wr=wr.next=t;return n}var Lm=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,r){e.push(r)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Cm=N.unstable_scheduleCallback,jm=N.unstable_NormalPriority,ke={$$typeof:Me,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ps(){return{controller:new Lm,data:new Map,refCount:0}}function ll(e){e.refCount--,e.refCount===0&&Cm(jm,function(){e.controller.abort()})}var _m=F.ReactCurrentBatchConfig;function Mc(){var e=_m.transition;return e!==null&&e._callbacks.add(Pm),e}function Pm(e,t){fm(e,t)}function Fc(e,t){e._callbacks.forEach(function(n){return n(e,t)})}var Bn=pe(null);function hs(){var e=Bn.current;return e!==null?e:oe.pooledCache}function il(e,t){t===null?z(Bn,Bn.current):z(Bn,t.pool)}function $c(){var e=hs();return e===null?null:{parent:ke._currentValue,pool:e}}function Ot(e){e.flags|=4}function Ac(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,(b&42)===0&&(t=!(t.type==="stylesheet"&&(t.state.loading&3)===0),!t))if(ad())e.flags|=8192;else throw Gr=Wo,Ru}function Ci(e,t){t!==null?e.flags|=4:e.flags&16384&&(t=e.tag!==22?Ua():536870912,e.lanes|=t)}function ol(e,t){if(!Q)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ge(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&31457280,r|=l.flags&31457280,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function zm(e,t,n){var r=t.pendingProps;switch(Io(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ge(t),null;case 1:return Be(t.type)&&Ql(),ge(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Gt(ke),Ke(),I(Qe),I(Re),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Wr(t)?Ot(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Et!==null&&(Is(Et),Et=null))),ge(t),null;case 26:if(n=t.memoizedState,e===null)Ot(t),n!==null?(ge(t),Ac(t,n)):(ge(t),t.flags&=-16777217);else{var l=e.memoizedState;n!==l&&Ot(t),n!==null?(ge(t),n===l?t.flags&=-16777217:Ac(t,n)):(e.memoizedProps!==r&&Ot(t),ge(t),t.flags&=-16777217)}return null;case 27:if(Ve(t),n=M.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Ot(t);else{if(!r){if(t.stateNode===null)throw Error(m(166));return ge(t),null}e=E.current,Wr(t)?mf(t.stateNode,t.type,t.memoizedProps,e,t):(e=hf(l,r,n),t.stateNode=e,Ot(t))}return ge(t),null;case 5:if(Ve(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Ot(t);else{if(!r){if(t.stateNode===null)throw Error(m(166));return ge(t),null}if(e=E.current,Wr(t))mf(t.stateNode,t.type,t.memoizedProps,e,t);else{switch(l=io(M.current),e){case 1:e=l.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=l.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=l.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=l.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof r.is=="string"?l.createElement("select",{is:r.is}):l.createElement("select"),r.multiple?e.multiple=!0:r.size&&(e.size=r.size);break;default:e=typeof r.is=="string"?l.createElement(n,{is:r.is}):l.createElement(n)}}e[Fe]=t,e[ln]=r;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)e.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=e;e:switch(Te(e,n,r),n){case"button":case"input":case"select":case"textarea":e=!!r.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&Ot(t)}}return ge(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Ot(t);else{if(typeof r!="string"&&t.stateNode===null)throw Error(m(166));if(e=M.current,Wr(t)){e:{if(e=t.stateNode,n=t.memoizedProps,e[Fe]=t,(r=e.nodeValue!==n)&&(l=te,l!==null))switch(l.tag){case 3:if(l=(l.mode&1)!==0,ma(e.nodeValue,n,l),l){e=!1;break e}break;case 27:case 5:var i=(l.mode&1)!==0;if(l.memoizedProps.suppressHydrationWarning!==!0&&ma(e.nodeValue,n,i),i){e=!1;break e}}e=r}e&&Ot(t)}else e=io(e).createTextNode(r),e[Fe]=t,t.stateNode=e}return ge(t),null;case 13:if(Mn(t),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Q&&K!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Eu(),ir(),t.flags|=384,l=!1;else if(l=Wr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(m(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(m(317));l[Fe]=t}else ir(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ge(t),l=!1}else Et!==null&&(Is(Et),Et=null),l=!0;if(!l)return t.flags&256?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),i=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(i=r.memoizedState.cachePool.pool),i!==l&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Ci(t,t.updateQueue),ge(t),null);case 4:return Ke(),e===null&&Pl(t.stateNode.containerInfo),ge(t),null;case 10:return Gt(t.type._context),ge(t),null;case 17:return Be(t.type)&&Ql(),ge(t),null;case 19:if(I(Ee),l=t.memoizedState,l===null)return ge(t),null;if(r=(t.flags&128)!==0,i=l.rendering,i===null)if(r)ol(l,!1);else{if(Se!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=ui(e),i!==null){for(t.flags|=128,ol(l,!1),e=i.updateQueue,t.updateQueue=e,Ci(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)gd(n,e),n=n.sibling;return z(Ee,Ee.current&1|2),t.child}e=e.sibling}l.tail!==null&&O()>Cr&&(t.flags|=128,r=!0,ol(l,!1),t.lanes=4194304)}else{if(!r)if(e=ui(i),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,Ci(t,e),ol(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!Q)return ge(t),null}else 2*O()-l.renderingStartTime>Cr&&n!==536870912&&(t.flags|=128,r=!0,ol(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=O(),t.sibling=null,e=Ee.current,z(Ee,r?e&1|2:e&1),t):(ge(t),null);case 22:case 23:return Mn(t),Vo(),r=t.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(t.flags|=8192):r&&(t.flags|=8192),r&&(t.mode&1)!==0?(n&536870912)!==0&&(t.flags&128)===0&&(ge(t),t.subtreeFlags&6&&(t.flags|=8192)):ge(t),n=t.updateQueue,n!==null&&Ci(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&I(Bn),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Gt(ke),ge(t),null;case 25:return null}throw Error(m(156,t.tag))}function Rm(e,t){switch(Io(t),t.tag){case 1:return Be(t.type)&&Ql(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Gt(ke),Ke(),I(Qe),I(Re),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ve(t),null;case 13:if(Mn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(m(340));ir()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return I(Ee),null;case 4:return Ke(),null;case 10:return Gt(t.type._context),null;case 22:case 23:return Mn(t),Vo(),e!==null&&I(Bn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Gt(ke),null;case 25:return null;default:return null}}function Bc(e,t){switch(Io(t),t.tag){case 1:e=t.type.childContextTypes,e!=null&&Ql();break;case 3:Gt(ke),Ke(),I(Qe),I(Re);break;case 26:case 27:case 5:Ve(t);break;case 4:Ke();break;case 13:Mn(t);break;case 19:I(Ee);break;case 10:Gt(t.type._context);break;case 22:case 23:Mn(t),Vo(),e!==null&&I(Bn);break;case 24:Gt(ke)}}function Im(e,t,n){var r=Array.prototype.slice.call(arguments,3);try{t.apply(n,r)}catch(l){this.onError(l)}}var sl=!1,ji=null,_i=!1,gs=null,Om={onError:function(e){sl=!0,ji=e}};function Tm(e,t,n,r,l,i,o,s,u){sl=!1,ji=null,Im.apply(Om,arguments)}function Dm(e,t,n,r,l,i,o,s,u){if(Tm.apply(this,arguments),sl){if(sl){var p=ji;sl=!1,ji=null}else throw Error(m(198));_i||(_i=!0,gs=p)}}var Zt=!1,$e=!1,Uc=typeof WeakSet=="function"?WeakSet:Set,_e=null;function Un(e,t){try{var n=e.ref;if(n!==null){var r=e.stateNode;switch(e.tag){case 26:case 27:case 5:var l=r;break;default:l=r}typeof n=="function"?e.refCleanup=n(l):n.current=l}}catch(i){ue(e,t,i)}}function be(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r=="function")try{r()}catch(l){ue(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){ue(e,t,l)}else n.current=null}function vs(e,t,n){try{n()}catch(r){ue(e,t,r)}}var Wc=!1;function Mm(e,t){if(ha=Zi,e=Yd(),ia(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,s=-1,u=-1,p=0,w=0,S=e,g=null;t:for(;;){for(var v;S!==n||l!==0&&S.nodeType!==3||(s=o+l),S!==i||r!==0&&S.nodeType!==3||(u=o+r),S.nodeType===3&&(o+=S.nodeValue.length),(v=S.firstChild)!==null;)g=S,S=v;for(;;){if(S===e)break t;if(g===n&&++p===l&&(s=o),g===i&&++w===r&&(u=o),(v=S.nextSibling)!==null)break;S=g,g=S.parentNode}S=v}n=s===-1||u===-1?null:{start:s,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(ga={focusedElem:e,selectionRange:n},Zi=!1,_e=t;_e!==null;)if(t=_e,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,_e=e;else for(;_e!==null;){t=_e;try{var P=t.alternate,B=t.flags;switch(t.tag){case 0:break;case 11:case 15:break;case 1:if((B&1024)!==0&&P!==null){var me=P.memoizedProps,f=P.memoizedState,c=t.stateNode,h=c.getSnapshotBeforeUpdate(t.elementType===t.type?me:Je(t.type,me),f);c.__reactInternalSnapshotBeforeUpdate=h}break;case 3:(B&1024)!==0&&ff(t.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((B&1024)!==0)throw Error(m(163))}}catch(x){ue(t,t.return,x)}if(e=t.sibling,e!==null){e.return=t.return,_e=e;break}_e=t.return}return P=Wc,Wc=!1,P}function kr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.inst,o=i.destroy;o!==void 0&&(i.destroy=void 0,vs(t,n,o))}l=l.next}while(l!==r)}}function ys(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create,l=n.inst;r=r(),l.destroy=r}n=n.next}while(n!==t)}}function Vc(e,t){try{ys(t,e)}catch(n){ue(e,e.return,n)}}function Hc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{zu(t,n)}catch(r){ue(e,e.return,r)}}}function Qc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&r.focus();break e;case"img":n.src&&(r.src=n.src)}}catch(l){ue(e,e.return,l)}}function Yc(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Dt(e,n),r&4&&Vc(n,5);break;case 1:if(Dt(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(s){ue(n,n.return,s)}else{var l=n.elementType===n.type?t.memoizedProps:Je(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){ue(n,n.return,s)}}r&64&&Hc(n),r&512&&Un(n,n.return);break;case 3:if(Dt(e,n),r&64&&(r=n.updateQueue,r!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{zu(r,e)}catch(s){ue(n,n.return,s)}}break;case 26:Dt(e,n),r&512&&Un(n,n.return);break;case 27:case 5:Dt(e,n),t===null&&r&4&&Qc(n),r&512&&Un(n,n.return);break;case 12:Dt(e,n);break;case 13:Dt(e,n),r&4&&Zc(e,n);break;case 22:if((n.mode&1)!==0){if(l=n.memoizedState!==null||Zt,!l){t=t!==null&&t.memoizedState!==null||$e;var i=Zt,o=$e;Zt=l,($e=t)&&!o?gn(e,n,(n.subtreeFlags&8772)!==0):Dt(e,n),Zt=i,$e=o}}else Dt(e,n);r&512&&(n.memoizedProps.mode==="manual"?Un(n,n.return):be(n,n.return));break;default:Dt(e,n)}}function Xc(e){var t=e.alternate;t!==null&&(e.alternate=null,Xc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&xo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Gc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27||e.tag===4}function ws(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Gc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==27&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ks(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=lo));else if(r!==4&&r!==27&&(e=e.child,e!==null))for(ks(e,t,n),e=e.sibling;e!==null;)ks(e,t,n),e=e.sibling}function Pi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&r!==27&&(e=e.child,e!==null))for(Pi(e,t,n),e=e.sibling;e!==null;)Pi(e,t,n),e=e.sibling}var xe=null,et=!1;function Tt(e,t,n){for(n=n.child;n!==null;)Kc(e,t,n),n=n.sibling}function Kc(e,t,n){if(Ze&&typeof Ze.onCommitFiberUnmount=="function")try{Ze.onCommitFiberUnmount(Fr,n)}catch{}switch(n.tag){case 26:$e||be(n,t),Tt(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:$e||be(n,t);var r=xe,l=et;for(xe=n.stateNode,Tt(e,t,n),n=n.stateNode,e=n.attributes;e.length;)n.removeAttributeNode(e[0]);xo(n),xe=r,et=l;break;case 5:$e||be(n,t);case 6:r=xe,l=et,xe=null,Tt(e,t,n),xe=r,et=l,xe!==null&&(et?(e=xe,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):xe.removeChild(n.stateNode));break;case 18:xe!==null&&(et?(e=xe,n=n.stateNode,e.nodeType===8?wa(e.parentNode,n):e.nodeType===1&&wa(e,n),El(e)):wa(xe,n.stateNode));break;case 4:r=xe,l=et,xe=n.stateNode.containerInfo,et=!0,Tt(e,t,n),xe=r,et=l;break;case 0:case 11:case 14:case 15:if(!$e&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l.tag,o=l.inst,s=o.destroy;s!==void 0&&((i&2)!==0||(i&4)!==0)&&(o.destroy=void 0,vs(n,t,s)),l=l.next}while(l!==r)}Tt(e,t,n);break;case 1:if(!$e&&(be(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(u){ue(n,t,u)}Tt(e,t,n);break;case 21:Tt(e,t,n);break;case 22:be(n,t),n.mode&1?($e=(r=$e)||n.memoizedState!==null,Tt(e,t,n),$e=r):Tt(e,t,n);break;default:Tt(e,t,n)}}function Zc(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{El(e)}catch(n){ue(t,t.return,n)}}function Fm(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Uc),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Uc),t;default:throw Error(m(435,e.tag))}}function xs(e,t){var n=Fm(e);t.forEach(function(r){var l=Xm.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}function ht(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var i=e,o=t,s=o;e:for(;s!==null;){switch(s.tag){case 27:case 5:xe=s.stateNode,et=!1;break e;case 3:xe=s.stateNode.containerInfo,et=!0;break e;case 4:xe=s.stateNode.containerInfo,et=!0;break e}s=s.return}if(xe===null)throw Error(m(160));Kc(i,o,l),xe=null,et=!1;var u=l.alternate;u!==null&&(u.return=null),l.return=null}catch(p){ue(l,t,p)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)qc(t,e),t=t.sibling}var Nt=null;function qc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ht(t,e),Lt(e),r&4){try{kr(3,e,e.return),ys(3,e)}catch(v){ue(e,e.return,v)}try{kr(5,e,e.return)}catch(v){ue(e,e.return,v)}}break;case 1:ht(t,e),Lt(e),r&512&&n!==null&&be(n,n.return),r&64&&Zt&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?n:r.concat(n))));break;case 26:var l=Nt;if(ht(t,e),Lt(e),r&512&&n!==null&&be(n,n.return),r&4){if(t=n!==null?n.memoizedState:null,r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){e:{n=e.type,r=e.memoizedProps,t=l.ownerDocument||l;t:switch(n){case"title":l=t.getElementsByTagName("title")[0],(!l||l[Ar]||l[Fe]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=t.createElement(n),t.head.insertBefore(l,t.querySelector("head > title"))),Te(l,n,r),l[Fe]=e,Ce(l),n=l;break e;case"link":var i=kf("link","href",t).get(n+(r.href||""));if(i){for(var o=0;o<i.length;o++)if(l=i[o],l.getAttribute("href")===(r.href==null?null:r.href)&&l.getAttribute("rel")===(r.rel==null?null:r.rel)&&l.getAttribute("title")===(r.title==null?null:r.title)&&l.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){i.splice(o,1);break t}}l=t.createElement(n),Te(l,n,r),t.head.appendChild(l);break;case"meta":if(i=kf("meta","content",t).get(n+(r.content||""))){for(o=0;o<i.length;o++)if(l=i[o],l.getAttribute("content")===(r.content==null?null:""+r.content)&&l.getAttribute("name")===(r.name==null?null:r.name)&&l.getAttribute("property")===(r.property==null?null:r.property)&&l.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&l.getAttribute("charset")===(r.charSet==null?null:r.charSet)){i.splice(o,1);break t}}l=t.createElement(n),Te(l,n,r),t.head.appendChild(l);break;default:throw Error(m(468,n))}l[Fe]=e,Ce(l),n=l}e.stateNode=n}else xf(l,e.type,e.stateNode);else e.stateNode=wf(l,r,e.memoizedProps);else if(t!==r)t===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):t.count--,r===null?xf(l,e.type,e.stateNode):wf(l,r,e.memoizedProps);else if(r===null&&e.stateNode!==null){e.updateQueue=null;try{var s=e.stateNode,u=e.memoizedProps;sf(s,e.type,n.memoizedProps,u),s[ln]=u}catch(v){ue(e,e.return,v)}}}break;case 27:if(r&4&&e.alternate===null){for(l=e.stateNode,i=e.memoizedProps,o=l.firstChild;o;){var p=o.nextSibling,w=o.nodeName;o[Ar]||w==="HEAD"||w==="BODY"||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&o.rel.toLowerCase()==="stylesheet"||l.removeChild(o),o=p}for(o=e.type,p=l.attributes;p.length;)l.removeAttributeNode(p[0]);Te(l,o,i),l[Fe]=e,l[ln]=i}case 5:if(ht(t,e),Lt(e),r&512&&n!==null&&be(n,n.return),e.flags&32){t=e.stateNode;try{bn(t,"")}catch(v){ue(e,e.return,v)}}if(r&4&&(r=e.stateNode,r!=null)){t=e.memoizedProps,n=n!==null?n.memoizedProps:t,l=e.type,e.updateQueue=null;try{sf(r,l,n,t),r[ln]=t}catch(v){ue(e,e.return,v)}}break;case 6:if(ht(t,e),Lt(e),r&4){if(e.stateNode===null)throw Error(m(162));n=e.stateNode,r=e.memoizedProps;try{n.nodeValue=r}catch(v){ue(e,e.return,v)}}break;case 3:if(ao=null,l=Nt,Nt=oo(t.containerInfo),ht(t,e),Nt=l,Lt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{El(t.containerInfo)}catch(v){ue(e,e.return,v)}break;case 4:n=Nt,Nt=oo(e.stateNode.containerInfo),ht(t,e),Lt(e),Nt=n;break;case 13:ht(t,e),Lt(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(js=O()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,xs(e,n)));break;case 22:if(r&512&&n!==null&&be(n,n.return),s=e.memoizedState!==null,u=n!==null&&n.memoizedState!==null,e.mode&1){var S=Zt,g=$e;Zt=S||s,$e=g||u,ht(t,e),$e=g,Zt=S}else ht(t,e);if(Lt(e),t=e.stateNode,t._current=e,t._visibility&=-3,t._visibility|=t._pendingVisibility&2,r&8192&&(t._visibility=s?t._visibility&-2:t._visibility|1,s&&(t=Zt||$e,n===null||u||t||(e.mode&1)!==0&&xr(e)),e.memoizedProps===null||e.memoizedProps.mode!=="manual"))e:for(n=null,t=e;;){if(t.tag===5||t.tag===26||t.tag===27){if(n===null){n=t;try{l=t.stateNode,s?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(o=t.stateNode,p=t.memoizedProps.style,w=p!=null&&p.hasOwnProperty("display")?p.display:null,o.style.display=w==null||typeof w=="boolean"?"":(""+w).trim())}catch(v){ue(e,e.return,v)}}}else if(t.tag===6){if(n===null)try{t.stateNode.nodeValue=s?"":t.memoizedProps}catch(v){ue(e,e.return,v)}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(n=e.updateQueue,n!==null&&(r=n.retryQueue,r!==null&&(n.retryQueue=null,xs(e,r))));break;case 19:ht(t,e),Lt(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,xs(e,n)));break;case 21:break;default:ht(t,e),Lt(e)}}function Lt(e){var t=e.flags;if(t&2){try{if(e.tag!==27){e:{for(var n=e.return;n!==null;){if(Gc(n)){var r=n;break e}n=n.return}throw Error(m(160))}switch(r.tag){case 27:var l=r.stateNode,i=ws(e);Pi(e,i,l);break;case 5:var o=r.stateNode;r.flags&32&&(bn(o,""),r.flags&=-33);var s=ws(e);Pi(e,s,o);break;case 3:case 4:var u=r.stateNode.containerInfo,p=ws(e);ks(e,p,u);break;default:throw Error(m(161))}}}catch(w){ue(e,e.return,w)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Dt(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Yc(e,t.alternate,t),t=t.sibling}function xr(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:kr(4,t,t.return),xr(t);break;case 1:be(t,t.return);var n=t.stateNode;if(typeof n.componentWillUnmount=="function"){var r=t,l=t.return;try{var i=r;n.props=i.memoizedProps,n.state=i.memoizedState,n.componentWillUnmount()}catch(o){ue(r,l,o)}}xr(t);break;case 26:case 27:case 5:be(t,t.return),xr(t);break;case 22:be(t,t.return),t.memoizedState===null&&xr(t);break;default:xr(t)}e=e.sibling}}function gn(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var r=t.alternate,l=e,i=t,o=i.flags;switch(i.tag){case 0:case 11:case 15:gn(l,i,n),Vc(i,4);break;case 1:if(gn(l,i,n),l=i.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(u){ue(i,i.return,u)}if(r=i.updateQueue,r!==null){var s=r.shared.hiddenCallbacks;if(s!==null)for(r.shared.hiddenCallbacks=null,r=0;r<s.length;r++)Pu(s[r],l)}n&&o&64&&Hc(i),Un(i,i.return);break;case 26:case 27:case 5:gn(l,i,n),n&&r===null&&o&4&&Qc(i),Un(i,i.return);break;case 12:gn(l,i,n);break;case 13:gn(l,i,n),n&&o&4&&Zc(l,i);break;case 22:i.memoizedState===null&&gn(l,i,n),Un(i,i.return);break;default:gn(l,i,n)}t=t.sibling}}function Jc(e,t){try{ys(t,e)}catch(n){ue(e,e.return,n)}}function Ss(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ll(n))}function Es(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ll(e))}function Wn(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)bc(e,t,n,r),t=t.sibling}function bc(e,t,n,r){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Wn(e,t,n,r),l&2048&&Jc(t,9);break;case 3:Wn(e,t,n,r),l&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ll(e)));break;case 23:break;case 22:var i=t.stateNode;t.memoizedState!==null?i._visibility&4?Wn(e,t,n,r):t.mode&1?al(e,t):(i._visibility|=4,Wn(e,t,n,r)):i._visibility&4?Wn(e,t,n,r):(i._visibility|=4,Vn(e,t,n,r,(t.subtreeFlags&10256)!==0)),l&2048&&Ss(t.alternate,t);break;case 24:Wn(e,t,n,r),l&2048&&Es(t.alternate,t);break;default:Wn(e,t,n,r)}}function Vn(e,t,n,r,l){for(l=l&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var i=e,o=t,s=n,u=r,p=o.flags;switch(o.tag){case 0:case 11:case 15:Vn(i,o,s,u,l),Jc(o,8);break;case 23:break;case 22:var w=o.stateNode;o.memoizedState!==null?w._visibility&4?Vn(i,o,s,u,l):o.mode&1?al(i,o):(w._visibility|=4,Vn(i,o,s,u,l)):(w._visibility|=4,Vn(i,o,s,u,l)),l&&p&2048&&Ss(o.alternate,o);break;case 24:Vn(i,o,s,u,l),l&&p&2048&&Es(o.alternate,o);break;default:Vn(i,o,s,u,l)}t=t.sibling}}function al(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,l=r.flags;switch(r.tag){case 22:al(n,r),l&2048&&Ss(r.alternate,r);break;case 24:al(n,r),l&2048&&Es(r.alternate,r);break;default:al(n,r)}t=t.sibling}}var ul=8192;function Sr(e){if(e.subtreeFlags&ul)for(e=e.child;e!==null;)ed(e),e=e.sibling}function ed(e){switch(e.tag){case 26:Sr(e),e.flags&ul&&e.memoizedState!==null&&ch(Nt,e.memoizedState,e.memoizedProps);break;case 5:Sr(e);break;case 3:case 4:var t=Nt;Nt=oo(e.stateNode.containerInfo),Sr(e),Nt=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=ul,ul=16777216,Sr(e),ul=t):Sr(e));break;default:Sr(e)}}function td(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ns(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];_e=r,rd(r,e)}td(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)nd(e),e=e.sibling}function nd(e){switch(e.tag){case 0:case 11:case 15:Ns(e),e.flags&2048&&kr(9,e,e.return);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&4&&(e.return===null||e.return.tag!==13)?(t._visibility&=-5,zi(e)):Ns(e);break;default:Ns(e)}}function zi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];_e=r,rd(r,e)}td(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:kr(8,t,t.return),zi(t);break;case 22:n=t.stateNode,n._visibility&4&&(n._visibility&=-5,zi(t));break;default:zi(t)}e=e.sibling}}function rd(e,t){for(;_e!==null;){var n=_e;switch(n.tag){case 0:case 11:case 15:kr(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ll(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,_e=r;else e:for(n=e;_e!==null;){r=_e;var l=r.sibling,i=r.return;if(Xc(r),r===n){_e=null;break e}if(l!==null){l.return=i,_e=l;break e}_e=i}}}var $m={getCacheSignal:function(){return Oe(ke).controller.signal},getCacheForType:function(e){var t=Oe(ke),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},Am=typeof WeakMap=="function"?WeakMap:Map,Ri=F.ReactCurrentDispatcher,Ii=F.ReactCurrentCache,Oi=F.ReactCurrentOwner,gt=F.ReactCurrentBatchConfig,Y=0,oe=null,X=null,b=0,ve=0,vt=null,Ls=!1,qt=0,Se=0,Er=null,vn=0,Nr=0,Cs=0,Xe=0,cl=null,Mt=null,Lr=!1,Ti=!1,js=0,Cr=1/0,dl=null,Di=!1,_s=null,yn=null,Mi=!1,Jt=null,fl=0,Ps=0,zs=null,ml=0,Rs=null;function bt(e){return(e.mode&1)===0?2:(Y&2)!==0&&b!==0?b&-b:Mc()!==null?(e=ur,e!==0?e:$o()):(e=ce,e!==0||(e=window.event,e=e===void 0?32:zd(e.type)),e)}function Ue(e,t,n){(e===oe&&ve===2||e.cancelPendingCommit!==null)&&(Qn(e,0),Ft(e,b,Xe)),pl(e,n),((Y&2)===0||e!==oe)&&(e===oe&&((Y&2)===0&&(Nr|=n),Se===4&&Ft(e,b,Xe)),qe(e),n===2&&Y===0&&(t.mode&1)===0&&(Cr=O()+500,Tn(!0)))}function ld(e,t){if((Y&6)!==0)throw Error(m(327));var n=e.callbackNode;if(jr()&&e.callbackNode!==n)return null;var r=Ul(e,e===oe?b:0);if(r===0)return null;var l=(r&60)===0&&(r&e.expiredLanes)===0&&!t;if(t=l?Wm(e,r):Fi(e,r),t!==0){var i=l;do{if(t===6)Ft(e,r,0);else{if(l=e.current.alternate,i&&!Bm(l)){t=Fi(e,r),i=!1;continue}if(t===2){i=r;var o=Aa(e,i);o!==0&&(r=o,t=id(e,i,o))}if(t===1)throw n=Er,Qn(e,0),Ft(e,r,0),qe(e),n;e.finishedWork=l,e.finishedLanes=r;e:{switch(i=e,t){case 0:case 1:throw Error(m(345));case 4:if((r&4194176)===r){Ft(i,r,Xe);break e}break;case 2:case 3:case 5:break;default:throw Error(m(329))}if((r&62914560)===r&&(t=js+300-O(),10<t)){if(Ft(i,r,Xe),Ul(i,0)!==0)break e;i.timeoutHandle=cf(od.bind(null,i,l,Mt,dl,Lr,r,Xe),t);break e}od(i,l,Mt,dl,Lr,r,Xe)}}break}while(!0)}return qe(e),Lu(e,O()),e=e.callbackNode===n?ld.bind(null,e):null,e}function id(e,t,n){var r=cl,l=e.current.memoizedState.isDehydrated;if(l&&(Qn(e,n).flags|=256),n=Fi(e,n),n!==2){if(Ls&&!l)return e.errorRecoveryDisabledLanes|=t,Nr|=t,4;e=Mt,Mt=r,e!==null&&Is(e)}return n}function Is(e){Mt===null?Mt=e:Mt.push.apply(Mt,e)}function od(e,t,n,r,l,i,o){if((i&42)===0&&(Tl={stylesheets:null,count:0,unsuspend:uh},ed(t),t=dh(),t!==null)){e.cancelPendingCommit=t(Ms.bind(null,e,n,r,l)),Ft(e,i,o);return}Ms(e,n,r,l,o)}function Bm(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],i=l.getSnapshot;l=l.value;try{if(!dt(i(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function pl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0),Y&2?Lr=!0:Y&4&&(Ti=!0),$s()}function Ft(e,t,n){t&=~Cs,t&=~Nr,e.suspendedLanes|=t,e.pingedLanes&=~t;for(var r=e.expirationTimes,l=t;0<l;){var i=31-at(l),o=1<<i;r[i]=-1,l&=~o}n!==0&&Wa(e,n,t)}function Os(e,t){var n=Y;Y|=1;try{return e(t)}finally{Y=n,Y===0&&(Cr=O()+500,Tn(!0))}}function Hn(e){Jt!==null&&Jt.tag===0&&(Y&6)===0&&jr();var t=Y;Y|=1;var n=gt.transition,r=ce;try{if(gt.transition=null,ce=2,e)return e()}finally{ce=r,gt.transition=n,Y=t,(Y&6)===0&&Tn(!1)}}function Ts(){if(X!==null){if(ve===0)var e=X.return;else e=X,Ei(),Xo(e),dr=null,Kr=0,e=X;for(;e!==null;)Bc(e.alternate,e),e=e.return;X=null}}function Qn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Gp(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Ts(),oe=e,X=n=wn(e.current,null),b=t,ve=0,vt=null,Ls=!1,Se=0,Er=null,Xe=Cs=Nr=vn=0,Mt=cl=null,Lr=!1,(t&8)!==0&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var l=31-at(r),i=1<<l;t|=e[l],r&=~i}return qt=t,ql(),n}function sd(e,t){Z=null,mr.current=pn,Oi.current=null,t===ri?(t=Tu(),ve=ad()&&(vn&134217727)===0&&(Nr&134217727)===0?2:3):t===Ru?(t=Tu(),ve=4):ve=t===Sc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,vt=t,X===null&&(Se=1,Er=t)}function ad(){var e=zt.current;return e===null?!0:(b&4194176)===b?Rt===null:(b&62914560)===b||(b&536870912)!==0?e===Rt:!1}function ud(){var e=Ri.current;return Ri.current=pn,e===null?pn:e}function cd(){var e=Ii.current;return Ii.current=$m,e}function Ds(){Se=4,(vn&134217727)===0&&(Nr&134217727)===0||oe===null||Ft(oe,b,Xe)}function Fi(e,t){var n=Y;Y|=2;var r=ud(),l=cd();(oe!==e||b!==t)&&(dl=null,Qn(e,t)),t=!1;e:do try{if(ve!==0&&X!==null){var i=X,o=vt;switch(ve){case 8:Ts(),Se=6;break e;case 3:case 2:t||zt.current!==null||(t=!0);default:ve=0,vt=null,hl(e,i,o)}}Um();break}catch(s){sd(e,s)}while(!0);if(t&&e.shellSuspendCounter++,Ei(),Y=n,Ri.current=r,Ii.current=l,X!==null)throw Error(m(261));return oe=null,b=0,ql(),Se}function Um(){for(;X!==null;)dd(X)}function Wm(e,t){var n=Y;Y|=2;var r=ud(),l=cd();(oe!==e||b!==t)&&(dl=null,Cr=O()+500,Qn(e,t));e:do try{if(ve!==0&&X!==null){t=X;var i=vt;t:switch(ve){case 1:ve=0,vt=null,hl(e,t,i);break;case 2:if(Iu(i)){ve=0,vt=null,fd(t);break}t=function(){ve===2&&oe===e&&(ve=7),qe(e)},i.then(t,t);break e;case 3:ve=7;break e;case 4:ve=5;break e;case 7:Iu(i)?(ve=0,vt=null,fd(t)):(ve=0,vt=null,hl(e,t,i));break;case 5:switch(X.tag){case 5:case 26:case 27:t=X,ve=0,vt=null;var o=t.sibling;if(o!==null)X=o;else{var s=t.return;s!==null?(X=s,$i(s)):X=null}break t}ve=0,vt=null,hl(e,t,i);break;case 6:ve=0,vt=null,hl(e,t,i);break;case 8:Ts(),Se=6;break e;default:throw Error(m(462))}}Vm();break}catch(u){sd(e,u)}while(!0);return Ei(),Ri.current=r,Ii.current=l,Y=n,X!==null?0:(oe=null,b=0,ql(),Se)}function Vm(){for(;X!==null&&!k();)dd(X)}function dd(e){var t=As(e.alternate,e,qt);e.memoizedProps=e.pendingProps,t===null?$i(e):X=t,Oi.current=null}function fd(e){var t=e.alternate;switch(e.tag){case 2:e.tag=0;case 15:case 0:var n=e.type,r=e.pendingProps;r=e.elementType===n?r:Je(n,r);var l=Be(n)?an:Re.current;l=zn(e,l),t=_c(t,e,r,n,l,b);break;case 11:n=e.type.render,r=e.pendingProps,r=e.elementType===n?r:Je(n,r),t=_c(t,e,r,n,e.ref,b);break;case 5:Xo(e);default:Bc(t,e),e=X=gd(e,qt),t=As(t,e,qt)}e.memoizedProps=e.pendingProps,t===null?$i(e):X=t,Oi.current=null}function hl(e,t,n){Ei(),Xo(t),dr=null,Kr=0;var r=t.return;try{if(xm(e,r,t,n,b)){Se=1,Er=n,X=null;return}}catch(l){if(r!==null)throw X=r,l;Se=1,Er=n,X=null;return}if(t.flags&32768)e:{e=t;do{if(t=Rm(e.alternate,e),t!==null){t.flags&=32767,X=t;break e}e=e.return,e!==null&&(e.flags|=32768,e.subtreeFlags=0,e.deletions=null),X=e}while(e!==null);Se=6,X=null}else $i(t)}function $i(e){var t=e;do{e=t.return;var n=zm(t.alternate,t,qt);if(n!==null){X=n;return}if(t=t.sibling,t!==null){X=t;return}X=t=e}while(t!==null);Se===0&&(Se=5)}function Ms(e,t,n,r,l){var i=ce,o=gt.transition;try{gt.transition=null,ce=2,Hm(e,t,n,r,i,l)}finally{gt.transition=o,ce=i}return null}function Hm(e,t,n,r,l,i){do jr();while(Jt!==null);if((Y&6)!==0)throw Error(m(327));var o=e.finishedWork,s=e.finishedLanes;if(o===null)return null;if(e.finishedWork=null,e.finishedLanes=0,o===e.current)throw Error(m(177));e.callbackNode=null,e.callbackPriority=0,e.cancelPendingCommit=null;var u=o.lanes|o.childLanes;if(u|=To,Gf(e,u,i),Ti=!1,e===oe&&(X=oe=null,b=0),(o.subtreeFlags&10256)===0&&(o.flags&10256)===0||Mi||(Mi=!0,Ps=u,zs=n,Gm(he,function(){return jr(),null})),n=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||n){n=gt.transition,gt.transition=null,i=ce,ce=2;var p=Y;Y|=4,Oi.current=null,Mm(e,o),qc(o,e),Bp(ga),Zi=!!ha,ga=ha=null,e.current=o,Yc(e,o.alternate,o),$(),Y=p,ce=i,gt.transition=n}else e.current=o;if(Mi?(Mi=!1,Jt=e,fl=s):md(e,u),u=e.pendingLanes,u===0&&(yn=null),Vf(o.stateNode),qe(e),t!==null)for(l=e.onRecoverableError,o=0;o<t.length;o++)u=t[o],n={digest:u.digest,componentStack:u.stack},l(u.value,n);if(Di)throw Di=!1,e=_s,_s=null,e;return(fl&3)!==0&&e.tag!==0&&jr(),u=e.pendingLanes,r||Ti||(s&4194218)!==0&&(u&42)!==0?e===Rs?ml++:(ml=0,Rs=e):ml=0,Tn(!1),null}function md(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ll(t)))}function jr(){if(Jt!==null){var e=Jt,t=Ps;Ps=0;var n=Ha(fl),r=32>n?32:n;n=gt.transition;var l=ce;try{if(gt.transition=null,ce=r,Jt===null)var i=!1;else{r=zs,zs=null;var o=Jt,s=fl;if(Jt=null,fl=0,(Y&6)!==0)throw Error(m(331));var u=Y;if(Y|=4,nd(o.current),bc(o,o.current,s,r),Y=u,Tn(!1),Ze&&typeof Ze.onPostCommitFiberRoot=="function")try{Ze.onPostCommitFiberRoot(Fr,o)}catch{}i=!0}return i}finally{ce=l,gt.transition=n,md(e,t)}}return!1}function pd(e,t,n){t=yr(n,t),t=wc(e,t,2),e=Xt(e,t,2),e!==null&&(pl(e,2),qe(e))}function ue(e,t,n){if(e.tag===3)pd(e,e,n);else for(;t!==null;){if(t.tag===3){pd(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(yn===null||!yn.has(r))){e=yr(n,e),e=kc(t,e,2),t=Xt(t,e,2),t!==null&&(pl(t,2),qe(t));break}}t=t.return}}function Fs(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Am;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(Ls=!0,l.add(n),e=Qm.bind(null,e,t,n),t.then(e,e))}function Qm(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,Y&2?Lr=!0:Y&4&&(Ti=!0),$s(),oe===e&&(b&n)===n&&(Se===4||Se===3&&(b&62914560)===b&&300>O()-js?(Y&2)===0&&Qn(e,0):Cs|=n),qe(e)}function hd(e,t){t===0&&(t=(e.mode&1)===0?2:Ua()),e=cn(e,t),e!==null&&(pl(e,t),qe(e))}function Ym(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),hd(e,n)}function Xm(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(m(314))}r!==null&&r.delete(t),hd(e,n)}function $s(){if(50<ml)throw ml=0,Rs=null,Y&2&&oe!==null&&(oe.errorRecoveryDisabledLanes|=b),Error(m(185))}var As;As=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Qe.current)Ie=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Ie=!1,Nm(e,t,n);Ie=(e.flags&131072)!==0}else Ie=!1,Q&&(t.flags&1048576)!==0&&yu(t,Gl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;xi(e,t),e=t.pendingProps;var l=zn(t,Re.current);Kt(t,n),l=fi(null,t,r,e,l,n);var i=mi();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Be(r)?(i=!0,Yl(t)):i=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,ni(t),l.updater=wi,t.stateNode=l,l._reactInternals=t,ns(t,r,e,n),t=is(null,t,r,!0,i,n)):(t.tag=0,Q&&i&&Kl(t),je(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(xi(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=Zm(r),e=Je(r,e),l){case 0:t=ls(null,t,r,e,n);break e;case 1:t=Pc(null,t,r,e,n);break e;case 11:t=Ec(null,t,r,e,n);break e;case 14:t=Nc(null,t,r,Je(r.type,e),n);break e}throw Error(m(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Je(r,l),ls(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Je(r,l),Pc(e,t,r,l,n);case 3:e:{if(zc(t),e===null)throw Error(m(387));l=t.pendingProps,i=t.memoizedState,r=i.element,Bo(e,t),Yr(t,l,null,n);var o=t.memoizedState;if(l=o.cache,hn(t,ke,l),l!==i.cache&&Ni(t,ke,n),Qr(),l=o.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){r=yr(Error(m(423)),t),t=Rc(e,t,l,n,r);break e}else if(l!==r){r=yr(Error(m(424)),t),t=Rc(e,t,l,n,r);break e}else for(K=Rl(t.stateNode.containerInfo.firstChild),te=t,Q=!0,Et=null,_t=!0,n=Fu(t,null,l,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ir(),l===r){t=It(e,t,n);break e}je(e,t,l,n)}t=t.child}return t;case 26:return rl(e,t),n=t.memoizedState=oh(t.type,e===null?null:e.memoizedProps,t.pendingProps),e!==null||Q||n!==null||(n=t.type,e=t.pendingProps,r=io(M.current).createElement(n),r[Fe]=t,r[ln]=e,Te(r,n,e),Ce(r),t.stateNode=r),null;case 27:return xt(t),e===null&&Q&&(r=t.stateNode=hf(t.type,t.pendingProps,M.current),te=t,_t=!0,K=Rl(r.firstChild)),r=t.pendingProps.children,e!==null||Q?je(e,t,r,n):t.child=Dn(t,null,r,n),rl(e,t),t.child;case 5:return e===null&&Q&&(l=r=K,l?wu(t,l)||(On(t)&&un(),K=yt(l),i=te,K&&wu(t,K)?Zl(i,l):(lr(te,t),Q=!1,te=t,K=r)):(On(t)&&un(),lr(te,t),Q=!1,te=t,K=r)),xt(t),l=t.type,i=t.pendingProps,o=e!==null?e.memoizedProps:null,r=i.children,va(l,i)?r=null:o!==null&&va(l,o)&&(t.flags|=32),t.memoizedState!==null&&(l=fi(e,t,gm,null,null,n),le._currentValue=l,Ie&&e!==null&&e.memoizedState.memoizedState!==l&&Ni(t,le,n)),rl(e,t),je(e,t,r,n),t.child;case 6:return e===null&&Q&&(r=t.pendingProps!=="",e=n=K,e&&r?ku(t,e)||(On(t)&&un(),K=yt(e),r=te,K&&ku(t,K)?Zl(r,e):(lr(te,t),Q=!1,te=t,K=n)):(On(t)&&un(),lr(te,t),Q=!1,te=t,K=n)),null;case 13:return Ic(e,t,n);case 4:return jt(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Dn(t,null,r,n):je(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Je(r,l),Ec(e,t,r,l,n);case 7:return je(e,t,t.pendingProps,n),t.child;case 8:return je(e,t,t.pendingProps.children,n),t.child;case 12:return je(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,i=t.memoizedProps,o=l.value,hn(t,r,o),i!==null)if(dt(i.value,o)){if(i.children===l.children&&!Qe.current){t=It(e,t,n);break e}}else Ni(t,r,n);je(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,Kt(t,n),l=Oe(l),r=r(l),t.flags|=1,je(e,t,r,n),t.child;case 14:return r=t.type,l=Je(r,t.pendingProps),l=Je(r.type,l),Nc(e,t,r,l,n);case 15:return Lc(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Je(r,l),xi(e,t),t.tag=1,Be(r)?(e=!0,Yl(t)):e=!1,Kt(t,n),hc(t,r,l),ns(t,r,l,n),is(null,t,r,!0,e,n);case 19:return Tc(e,t,n);case 22:return Cc(e,t,n);case 24:return Kt(t,n),r=Oe(ke),e===null?(l=hs(),l===null&&(l=oe,i=ps(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),t.memoizedState={parent:r,cache:l},ni(t),hn(t,ke,l)):((e.lanes&n)!==0&&(Bo(e,t),Yr(t,null,null,n),Qr()),l=e.memoizedState,i=t.memoizedState,l.parent!==r?(l={parent:r,cache:r},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),hn(t,ke,r)):(r=i.cache,hn(t,ke,r),r!==l.cache&&Ni(t,ke,n))),je(e,t,t.pendingProps.children,n),t.child}throw Error(m(156,t.tag))};function Gm(e,t){return St(e,t)}function Km(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function tt(e,t,n,r){return new Km(e,t,n,r)}function Bs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Zm(e){if(typeof e=="function")return Bs(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ae)return 11;if(e===Bt)return 14}return 2}function wn(e,t){var n=e.alternate;return n===null?(n=tt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&31457280,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function gd(e,t){e.flags&=31457282;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ai(e,t,n,r,l,i){var o=2;if(r=e,typeof e=="function")Bs(e)&&(o=1);else if(typeof e=="string")o=ah(e,n,E.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Ae:return Yn(n.children,l,i,t);case Ge:o=8,l|=8,(l&1)!==0&&(l|=16);break;case $t:return e=tt(12,n,t,l|2),e.elementType=$t,e.lanes=i,e;case it:return e=tt(13,n,t,l),e.elementType=it,e.lanes=i,e;case ot:return e=tt(19,n,t,l),e.elementType=ot,e.lanes=i,e;case kt:return Bi(n,l,i,t);case Xn:case en:case Ut:return e=tt(24,n,t,l),e.elementType=Ut,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case At:o=10;break e;case Me:o=9;break e;case Ct:case ae:o=11;break e;case Bt:o=14;break e;case We:o=16,r=null;break e}throw Error(m(130,e==null?e:typeof e,""))}return t=tt(o,n,t,l),t.elementType=e,t.type=r,t.lanes=i,t}function Yn(e,t,n,r){return e=tt(7,e,r,t),e.lanes=n,e}function Bi(e,t,n,r){e=tt(22,e,r,t),e.elementType=kt,e.lanes=n;var l={_visibility:1,_pendingVisibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null,_current:null,detach:function(){var i=l._current;if(i===null)throw Error(m(456));if((l._pendingVisibility&2)===0){var o=cn(i,2);o!==null&&(l._pendingVisibility|=2,Ue(o,i,2))}},attach:function(){var i=l._current;if(i===null)throw Error(m(456));if((l._pendingVisibility&2)!==0){var o=cn(i,2);o!==null&&(l._pendingVisibility&=-3,Ue(o,i,2))}}};return e.stateNode=l,e}function Us(e,t,n){return e=tt(6,e,null,t),e.lanes=n,e}function Ws(e,t,n){return t=tt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function qm(e,t,n,r,l,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=yo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.finishedLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yo(0),this.hiddenUpdates=yo(null),this.identifierPrefix=r,this.onRecoverableError=l,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=i,this.incompleteTransitions=new Map}function Vs(e,t,n,r,l,i,o,s,u,p,w){return e=new qm(e,t,n,s,u,w),t===1?(t=1,i===!0&&(t|=24)):t=0,i=tt(3,null,null,t),e.current=i,i.stateNode=e,t=ps(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:r,isDehydrated:n,cache:t},ni(i),e}function Jm(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ze,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function vd(e){if(!e)return sn;e=e._reactInternals;e:{if(Pn(e)!==e||e.tag!==1)throw Error(m(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Be(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(m(171))}if(e.tag===1){var n=e.type;if(Be(n))return gu(e,n,t)}return t}function yd(e,t,n,r,l,i,o,s,u,p,w){return e=Vs(n,r,!0,e,l,i,o,s,u,p,w),e.context=vd(null),n=e.current,r=bt(n),l=Pt(r),l.callback=t??null,Xt(n,l,r),e.current.lanes=r,pl(e,r),qe(e),e}function Ui(e,t,n,r){var l=t.current,i=bt(l);return n=vd(n),t.context===null?t.context=n:t.pendingContext=n,t=Pt(i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Xt(l,t,i),e!==null&&(Ue(e,l,i),Hr(e,l,i)),i}function Wi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 27:case 5:return e.child.stateNode;default:return e.child.stateNode}}function bm(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=$r(t.pendingLanes);n!==0&&(Kf(t,n),qe(t),(Y&6)===0&&(Cr=O()+500,Tn(!1)))}break;case 13:Hn(function(){var r=cn(e,2);r!==null&&Ue(r,e,2)}),Hs(e,2)}}function wd(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Hs(e,t){wd(e,t),(e=e.alternate)&&wd(e,t)}function kd(e){if(e.tag===13){var t=cn(e,67108864);t!==null&&Ue(t,e,67108864),Hs(e,67108864)}}function ep(){return null}var Qs=!1;function xd(e,t,n){if(Qs)return e(t,n);Qs=!0;try{return Os(e,t,n)}finally{Qs=!1,(er!==null||tr!==null)&&(Hn(),cu())}}function gl(e,t){var n=e.stateNode;if(n===null)return null;var r=on(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(m(231,t,typeof n));return n}var Ys=!1;if(Vt)try{var vl={};Object.defineProperty(vl,"passive",{get:function(){Ys=!0}}),window.addEventListener("test",vl,vl),window.removeEventListener("test",vl,vl)}catch{Ys=!1}function Vi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Hi(){return!0}function Sd(){return!1}function nt(e){function t(n,r,l,i,o){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Hi:Sd,this.isPropagationStopped=Sd,this}return L(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Hi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Hi)},persist:function(){},isPersistent:Hi}),t}var _r={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qi=nt(_r),yl=L({},_r,{view:0,detail:0}),tp=nt(yl),Xs,Gs,wl,Yi=L({},yl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wl&&(wl&&e.type==="mousemove"?(Xs=e.screenX-wl.screenX,Gs=e.screenY-wl.screenY):Gs=Xs=0,wl=e),Xs)},movementY:function(e){return"movementY"in e?e.movementY:Gs}}),Ed=nt(Yi),np=L({},Yi,{dataTransfer:0}),rp=nt(np),lp=L({},yl,{relatedTarget:0}),Ks=nt(lp),ip=L({},_r,{animationName:0,elapsedTime:0,pseudoElement:0}),op=nt(ip),sp=L({},_r,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ap=nt(sp),up=L({},_r,{data:0}),Nd=nt(up),cp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function mp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=fp[e])?!!t[e]:!1}function Zs(){return mp}var pp=L({},yl,{key:function(e){if(e.key){var t=cp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Vi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?dp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zs,charCode:function(e){return e.type==="keypress"?Vi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Vi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),hp=nt(pp),gp=L({},Yi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ld=nt(gp),vp=L({},yl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zs}),yp=nt(vp),wp=L({},_r,{propertyName:0,elapsedTime:0,pseudoElement:0}),kp=nt(wp),xp=L({},Yi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Sp=nt(xp);function Ep(e,t,n,r,l){if(t==="submit"&&n&&n.stateNode===l){var i=on(l).action,o=r.submitter;if(o&&(t=(t=on(o))?t.formAction:o.getAttribute("formAction"),t!=null&&(i=t,o=null)),typeof i=="function"){var s=new Qi("action","action",null,r,l);e.push({event:s,listeners:[{instance:null,listener:function(){if(!r.defaultPrevented){if(s.preventDefault(),o){var u=o.ownerDocument.createElement("input");u.name=o.name,u.value=o.value,o.parentNode.insertBefore(u,o);var p=new FormData(l);u.parentNode.removeChild(u)}else p=new FormData(l);ac(n,{pending:!0,data:p,method:l.method,action:i},i,p)}},currentTarget:l}]})}}}var qs=!1,kn=null,xn=null,Sn=null,kl=new Map,xl=new Map,En=[],Np="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Cd(e,t){switch(e){case"focusin":case"focusout":kn=null;break;case"dragenter":case"dragleave":xn=null;break;case"mouseover":case"mouseout":Sn=null;break;case"pointerover":case"pointerout":kl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":xl.delete(t.pointerId)}}function Sl(e,t,n,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Gn(t),t!==null&&kd(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Lp(e,t,n,r,l){switch(t){case"focusin":return kn=Sl(kn,e,t,n,r,l),!0;case"dragenter":return xn=Sl(xn,e,t,n,r,l),!0;case"mouseover":return Sn=Sl(Sn,e,t,n,r,l),!0;case"pointerover":var i=l.pointerId;return kl.set(i,Sl(kl.get(i)||null,e,t,n,r,l)),!0;case"gotpointercapture":return i=l.pointerId,xl.set(i,Sl(xl.get(i)||null,e,t,n,r,l)),!0}return!1}function jd(e){var t=jn(e.target);if(t!==null){var n=Pn(t);if(n!==null){if(t=n.tag,t===13){if(t=du(n),t!==null){e.blockedOn=t,Zf(e.priority,function(){if(n.tag===13){var r=bt(n),l=cn(n,r);l!==null&&Ue(l,n,r),Hs(n,r)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Xi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bs(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);zo=r,n.target.dispatchEvent(r),zo=null}else return t=Gn(n),t!==null&&kd(t),e.blockedOn=n,!1;t.shift()}return!0}function _d(e,t,n){Xi(e)&&n.delete(t)}function Cp(){qs=!1,kn!==null&&Xi(kn)&&(kn=null),xn!==null&&Xi(xn)&&(xn=null),Sn!==null&&Xi(Sn)&&(Sn=null),kl.forEach(_d),xl.forEach(_d)}function Gi(e,t){e.blockedOn===t&&(e.blockedOn=null,qs||(qs=!0,N.unstable_scheduleCallback(N.unstable_NormalPriority,Cp)))}var Ki=null;function Pd(e){Ki!==e&&(Ki=e,N.unstable_scheduleCallback(N.unstable_NormalPriority,function(){Ki===e&&(Ki=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],l=e[t+2];if(typeof r!="function"){if(ea(r||n)===null)continue;break}var i=Gn(n);i!==null&&(e.splice(t,3),t-=3,ac(i,{pending:!0,data:l,method:n.method,action:r},r,l))}}))}function El(e){function t(u){return Gi(u,e)}kn!==null&&Gi(kn,e),xn!==null&&Gi(xn,e),Sn!==null&&Gi(Sn,e),kl.forEach(t),xl.forEach(t);for(var n=0;n<En.length;n++){var r=En[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<En.length&&(n=En[0],n.blockedOn===null);)jd(n),n.blockedOn===null&&En.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var l=n[r],i=n[r+1],o=on(l);if(typeof i=="function")o||Pd(n);else if(o){var s=null;if(i&&i.hasAttribute("formAction")){if(l=i,o=on(i))s=o.formAction;else if(ea(l)!==null)continue}else s=o.action;typeof s=="function"?n[r+1]=s:(n.splice(r,3),r-=3),Pd(n)}}}var Pr=F.ReactCurrentBatchConfig,Zi=!0;function jp(e,t,n,r){var l=ce,i=Pr.transition;Pr.transition=null;try{ce=2,Js(e,t,n,r)}finally{ce=l,Pr.transition=i}}function _p(e,t,n,r){var l=ce,i=Pr.transition;Pr.transition=null;try{ce=8,Js(e,t,n,r)}finally{ce=l,Pr.transition=i}}function Js(e,t,n,r){if(Zi){var l=bs(r);if(l===null)fa(e,t,r,qi,n),Cd(e,r);else if(Lp(l,e,t,n,r))r.stopPropagation();else if(Cd(e,r),t&4&&-1<Np.indexOf(e)){for(;l!==null;){var i=Gn(l);if(i!==null&&bm(i),i=bs(r),i===null&&fa(e,t,r,qi,n),i===l)break;l=i}l!==null&&r.stopPropagation()}else fa(e,t,r,null,n)}}function bs(e){return e=Ro(e),ea(e)}var qi=null;function ea(e){if(qi=null,e=jn(e),e!==null){var t=Pn(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=du(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return qi=e,null}function zd(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(U()){case G:return 2;case ie:return 8;case he:case ne:return 32;case He:return 268435456;default:return 32}default:return 32}}var Nn=null,ta=null,Ji=null;function Rd(){if(Ji)return Ji;var e,t=ta,n=t.length,r,l="value"in Nn?Nn.value:Nn.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===l[i-r];r++);return Ji=l.slice(e,1<r?1-r:void 0)}var Pp=[9,13,27,32],na=Vt&&"CompositionEvent"in window,Nl=null;Vt&&"documentMode"in document&&(Nl=document.documentMode);var zp=Vt&&"TextEvent"in window&&!Nl,Id=Vt&&(!na||Nl&&8<Nl&&11>=Nl),Od=" ",Td=!1;function Dd(e,t){switch(e){case"keyup":return Pp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Md(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var zr=!1;function Rp(e,t){switch(e){case"compositionend":return Md(t);case"keypress":return t.which!==32?null:(Td=!0,Od);case"textInput":return e=t.data,e===Od&&Td?null:e;default:return null}}function Ip(e,t){if(zr)return e==="compositionend"||!na&&Dd(e,t)?(e=Rd(),Ji=ta=Nn=null,zr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Id&&t.locale!=="ko"?null:t.data;default:return null}}var Op={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Fd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Op[e.type]:t==="textarea"}function $d(e,t,n,r){uu(r),t=ro(t,"onChange"),0<t.length&&(n=new Qi("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Ll=null,Cl=null;function Tp(e){nf(e,0)}function bi(e){var t=Kn(e);if(Ja(t))return e}function Dp(e,t){if(e==="change")return t}var Ad=!1;if(Vt){var ra;if(Vt){var la="oninput"in document;if(!la){var Bd=document.createElement("div");Bd.setAttribute("oninput","return;"),la=typeof Bd.oninput=="function"}ra=la}else ra=!1;Ad=ra&&(!document.documentMode||9<document.documentMode)}function Ud(){Ll&&(Ll.detachEvent("onpropertychange",Wd),Cl=Ll=null)}function Wd(e){if(e.propertyName==="value"&&bi(Cl)){var t=[];$d(t,Cl,e,Ro(e)),xd(Tp,t)}}function Mp(e,t,n){e==="focusin"?(Ud(),Ll=t,Cl=n,Ll.attachEvent("onpropertychange",Wd)):e==="focusout"&&Ud()}function Fp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return bi(Cl)}function $p(e,t){if(e==="click")return bi(t)}function Ap(e,t){if(e==="input"||e==="change")return bi(t)}function Vd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Hd(e,t){var n=Vd(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Vd(n)}}function Qd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Qd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Yd(){for(var e=window,t=Vl();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Vl(e.document)}return t}function ia(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Bp(e){var t=Yd(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Qd(n.ownerDocument.documentElement,n)){if(r!==null&&ia(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=Hd(n,i);var o=Hd(n,r);l&&o&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Up=Vt&&"documentMode"in document&&11>=document.documentMode,Rr=null,oa=null,jl=null,sa=!1;function Xd(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;sa||Rr==null||Rr!==Vl(r)||(r=Rr,"selectionStart"in r&&ia(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),jl&&Xr(jl,r)||(jl=r,r=ro(oa,"onSelect"),0<r.length&&(t=new Qi("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Rr)))}function eo(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ir={animationend:eo("Animation","AnimationEnd"),animationiteration:eo("Animation","AnimationIteration"),animationstart:eo("Animation","AnimationStart"),transitionend:eo("Transition","TransitionEnd")},aa={},Gd={};Vt&&(Gd=document.createElement("div").style,"AnimationEvent"in window||(delete Ir.animationend.animation,delete Ir.animationiteration.animation,delete Ir.animationstart.animation),"TransitionEvent"in window||delete Ir.transitionend.transition);function to(e){if(aa[e])return aa[e];if(!Ir[e])return e;var t=Ir[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Gd)return aa[e]=t[n];return e}var Kd=to("animationend"),Zd=to("animationiteration"),qd=to("animationstart"),Jd=to("transitionend"),bd=new Map,ef="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll scrollEnd toggle touchMove waiting wheel".split(" ");function Ln(e,t){bd.set(e,t),_n(t,[e])}for(var ua=0;ua<ef.length;ua++){var ca=ef[ua],Wp=ca.toLowerCase(),Vp=ca[0].toUpperCase()+ca.slice(1);Ln(Wp,"on"+Vp)}Ln(Kd,"onAnimationEnd"),Ln(Zd,"onAnimationIteration"),Ln(qd,"onAnimationStart"),Ln("dblclick","onDoubleClick"),Ln("focusin","onFocus"),Ln("focusout","onBlur"),Ln(Jd,"onTransitionEnd"),qn("onMouseEnter",["mouseout","mouseover"]),qn("onMouseLeave",["mouseout","mouseover"]),qn("onPointerEnter",["pointerout","pointerover"]),qn("onPointerLeave",["pointerout","pointerover"]),_n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),_n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),_n("onBeforeInput",["compositionend","keypress","textInput","paste"]),_n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),_n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),_n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _l="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Hp=new Set("cancel close invalid load scroll scrollend toggle".split(" ").concat(_l));function tf(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Dm(r,t,void 0,e),e.currentTarget=null}function nf(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],u=s.instance,p=s.currentTarget;if(s=s.listener,u!==i&&l.isPropagationStopped())break e;tf(l,s,p),i=u}else for(o=0;o<r.length;o++){if(s=r[o],u=s.instance,p=s.currentTarget,s=s.listener,u!==i&&l.isPropagationStopped())break e;tf(l,s,p),i=u}}}if(_i)throw e=gs,_i=!1,gs=null,e}function re(e,t){var n=t[ko];n===void 0&&(n=t[ko]=new Set);var r=e+"__bubble";n.has(r)||(rf(t,e,2,!1),n.add(r))}function da(e,t,n){var r=0;t&&(r|=4),rf(n,e,r,t)}var no="_reactListening"+Math.random().toString(36).slice(2);function Pl(e){if(!e[no]){e[no]=!0,Ya.forEach(function(n){n!=="selectionchange"&&(Hp.has(n)||da(n,!1,e),da(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[no]||(t[no]=!0,da("selectionchange",!1,t))}}function rf(e,t,n,r){switch(zd(t)){case 2:var l=jp;break;case 8:l=_p;break;default:l=Js}n=l.bind(null,t,n,e),l=void 0,!Ys||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function fa(e,t,n,r,l){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===l||s.nodeType===8&&s.parentNode===l)break;if(o===4)for(o=r.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===l||u.nodeType===8&&u.parentNode===l))return;o=o.return}for(;s!==null;){if(o=jn(s),o===null)return;if(u=o.tag,u===5||u===6||u===26||u===27){r=i=o;continue e}s=s.parentNode}}r=r.return}xd(function(){var p=i,w=Ro(n),S=[];e:{var g=bd.get(e);if(g!==void 0){var v=Qi,P=e;switch(e){case"keypress":if(Vi(n)===0)break e;case"keydown":case"keyup":v=hp;break;case"focusin":P="focus",v=Ks;break;case"focusout":P="blur",v=Ks;break;case"beforeblur":case"afterblur":v=Ks;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=Ed;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=rp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=yp;break;case Kd:case Zd:case qd:v=op;break;case Jd:v=kp;break;case"scroll":case"scrollend":v=tp;break;case"wheel":v=Sp;break;case"copy":case"cut":case"paste":v=ap;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=Ld}var B=(t&4)!==0,me=!B&&(e==="scroll"||e==="scrollend"),f=B?g!==null?g+"Capture":null:g;B=[];for(var c=p,h;c!==null;){var x=c;if(h=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||h===null||f===null||(x=gl(c,f),x!=null&&B.push(zl(c,x,h))),me)break;c=c.return}0<B.length&&(g=new v(g,P,null,n,w),S.push({event:g,listeners:B}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",g&&n!==zo&&(P=n.relatedTarget||n.fromElement)&&(jn(P)||P[Wt]))break e;if((v||g)&&(g=w.window===w?w:(g=w.ownerDocument)?g.defaultView||g.parentWindow:window,v?(P=n.relatedTarget||n.toElement,v=p,P=P?jn(P):null,P!==null&&(me=Pn(P),B=P.tag,P!==me||B!==5&&B!==27&&B!==6)&&(P=null)):(v=null,P=p),v!==P)){if(B=Ed,x="onMouseLeave",f="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(B=Ld,x="onPointerLeave",f="onPointerEnter",c="pointer"),me=v==null?g:Kn(v),h=P==null?g:Kn(P),g=new B(x,c+"leave",v,n,w),g.target=me,g.relatedTarget=h,x=null,jn(w)===p&&(B=new B(f,c+"enter",P,n,w),B.target=h,B.relatedTarget=me,x=B),me=x,v&&P)t:{for(B=v,f=P,c=0,h=B;h;h=Or(h))c++;for(h=0,x=f;x;x=Or(x))h++;for(;0<c-h;)B=Or(B),c--;for(;0<h-c;)f=Or(f),h--;for(;c--;){if(B===f||f!==null&&B===f.alternate)break t;B=Or(B),f=Or(f)}B=null}else B=null;v!==null&&lf(S,g,v,B,!1),P!==null&&me!==null&&lf(S,me,P,B,!0)}}e:{if(g=p?Kn(p):window,v=g.nodeName&&g.nodeName.toLowerCase(),v==="select"||v==="input"&&g.type==="file")var _=Dp;else if(Fd(g))if(Ad)_=Ap;else{_=Fp;var R=Mp}else(v=g.nodeName)&&v.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(_=$p);if(_&&(_=_(e,p))){$d(S,_,n,w);break e}R&&R(e,g,p),e==="focusout"&&p&&g.type==="number"&&p.memoizedProps.value!=null&&Po(g,"number",g.value)}switch(R=p?Kn(p):window,e){case"focusin":(Fd(R)||R.contentEditable==="true")&&(Rr=R,oa=p,jl=null);break;case"focusout":jl=oa=Rr=null;break;case"mousedown":sa=!0;break;case"contextmenu":case"mouseup":case"dragend":sa=!1,Xd(S,n,w);break;case"selectionchange":if(Up)break;case"keydown":case"keyup":Xd(S,n,w)}var T;if(na)e:{switch(e){case"compositionstart":var D="onCompositionStart";break e;case"compositionend":D="onCompositionEnd";break e;case"compositionupdate":D="onCompositionUpdate";break e}D=void 0}else zr?Dd(e,n)&&(D="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(D="onCompositionStart");D&&(Id&&n.locale!=="ko"&&(zr||D!=="onCompositionStart"?D==="onCompositionEnd"&&zr&&(T=Rd()):(Nn=w,ta="value"in Nn?Nn.value:Nn.textContent,zr=!0)),R=ro(p,D),0<R.length&&(D=new Nd(D,e,null,n,w),S.push({event:D,listeners:R}),T?D.data=T:(T=Md(n),T!==null&&(D.data=T)))),(T=zp?Rp(e,n):Ip(e,n))&&(D=ro(p,"onBeforeInput"),0<D.length&&(R=new Nd("onBeforeInput","beforeinput",null,n,w),S.push({event:R,listeners:D}),R.data=T)),Ep(S,e,p,n,w)}nf(S,t)})}function zl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ro(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=gl(e,n),l!=null&&r.unshift(zl(e,l,i)),l=gl(e,t),l!=null&&r.push(zl(e,l,i))),e=e.return}return r}function Or(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function lf(e,t,n,r,l){for(var i=t._reactName,o=[];n!==null&&n!==r;){var s=n,u=s.alternate,p=s.stateNode;if(s=s.tag,u!==null&&u===r)break;s!==5&&s!==26&&s!==27||p===null||(u=p,l?(p=gl(n,i),p!=null&&o.unshift(zl(n,p,u))):l||(p=gl(n,i),p!=null&&o.push(zl(n,p,u)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Qp=/\r\n?/g,Yp=/\u0000|\uFFFD/g;function of(e){return(typeof e=="string"?e:""+e).replace(Qp,`
`).replace(Yp,"")}function ma(e,t,n){if(t=of(t),of(e)!==t&&n)throw Error(m(425))}function lo(){}function fe(e,t,n,r,l,i){switch(n){case"children":typeof r=="string"?t==="body"||t==="textarea"&&r===""||bn(e,r):typeof r=="number"&&t!=="body"&&bn(e,""+r);break;case"className":Eo(e,"class",r);break;case"tabIndex":Eo(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Eo(e,n,r);break;case"style":ou(e,r,i);break;case"src":case"href":if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(n);break}e.setAttribute(n,""+r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&fe(e,t,"name",l.name,l,null),fe(e,t,"formEncType",l.formEncType,l,null),fe(e,t,"formMethod",l.formMethod,l,null),fe(e,t,"formTarget",l.formTarget,l,null)):(fe(e,t,"encType",l.encType,l,null),fe(e,t,"method",l.method,l,null),fe(e,t,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(n);break}e.setAttribute(n,""+r);break;case"onClick":r!=null&&(e.onclick=lo);break;case"onScroll":r!=null&&re("scroll",e);break;case"onScrollEnd":r!=null&&re("scrollend",e);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(m(61));if(r=r.__html,r!=null){if(l.children!=null)throw Error(m(60));lu(e,r)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",""+r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,""+r):e.removeAttribute(n);break;case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":r===!0?e.setAttribute(n,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,r):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case"xlinkActuate":Ht(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ht(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ht(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ht(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ht(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ht(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ht(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ht(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ht(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":So(e,"is",r);break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(l=sm.get(n)||n,So(e,l,r))}}function pa(e,t,n,r,l,i){switch(n){case"style":ou(e,r,i);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(m(61));if(t=r.__html,t!=null){if(l.children!=null)throw Error(m(60));lu(e,t)}}break;case"children":typeof r=="string"?bn(e,r):typeof r=="number"&&bn(e,""+r);break;case"onScroll":r!=null&&re("scroll",e);break;case"onScrollEnd":r!=null&&re("scrollend",e);break;case"onClick":r!=null&&(e.onclick=lo);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;default:Xa.hasOwnProperty(n)||(typeof r=="boolean"&&(r=""+r),So(e,n,r))}}function Te(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":re("invalid",e);var r=null,l=null,i=null,o=null,s=null,u=null;for(w in n)if(n.hasOwnProperty(w)){var p=n[w];if(p!=null)switch(w){case"name":r=p;break;case"type":l=p;break;case"checked":s=p;break;case"defaultChecked":u=p;break;case"value":i=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(m(137,t));break;default:fe(e,t,w,p,n,null)}}ba(e,i,o,s,u,l,r,!1),Wl(e);return;case"select":re("invalid",e);var w=l=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":l=o;break;case"multiple":w=o;default:fe(e,t,r,o,n,null)}t=i,n=l,e.multiple=!!w,t!=null?Jn(e,!!w,t,!1):n!=null&&Jn(e,!!w,n,!0);return;case"textarea":re("invalid",e),i=r=w=null;for(l in n)if(n.hasOwnProperty(l)&&(o=n[l],o!=null))switch(l){case"value":w=o;break;case"defaultValue":r=o;break;case"children":i=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(m(91));break;default:fe(e,t,l,o,n,null)}tu(e,w,r,i),Wl(e);return;case"option":for(o in n)if(n.hasOwnProperty(o)&&(w=n[o],w!=null))switch(o){case"selected":e.selected=w&&typeof w!="function"&&typeof w!="symbol";break;default:fe(e,t,o,w,n,null)}return;case"dialog":re("cancel",e),re("close",e);break;case"iframe":case"object":re("load",e);break;case"video":case"audio":for(w=0;w<_l.length;w++)re(_l[w],e);break;case"image":re("error",e),re("load",e);break;case"details":re("toggle",e);break;case"embed":case"source":case"img":case"link":re("error",e),re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(s in n)if(n.hasOwnProperty(s)&&(w=n[s],w!=null))switch(s){case"children":case"dangerouslySetInnerHTML":throw Error(m(137,t));default:fe(e,t,s,w,n,null)}return;default:if(su(t)){for(u in n)n.hasOwnProperty(u)&&(w=n[u],w!=null&&pa(e,t,u,w,n,null));return}}for(i in n)n.hasOwnProperty(i)&&(w=n[i],w!=null&&fe(e,t,i,w,n,null))}function sf(e,t,n,r){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,o=null,s=null,u=null,p=null,w=null;for(v in n){var S=n[v];if(n.hasOwnProperty(v)&&S!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":u=S;default:r.hasOwnProperty(v)||fe(e,t,v,null,r,S)}}for(var g in r){var v=r[g];if(S=n[g],r.hasOwnProperty(g)&&(v!=null||S!=null))switch(g){case"type":i=v;break;case"name":l=v;break;case"checked":p=v;break;case"defaultChecked":w=v;break;case"value":o=v;break;case"defaultValue":s=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(m(137,t));break;default:v!==S&&fe(e,t,g,v,r,S)}}_o(e,o,s,u,p,w,i,l);return;case"select":v=o=s=g=null;for(i in n)if(u=n[i],n.hasOwnProperty(i)&&u!=null)switch(i){case"value":break;case"multiple":v=u;default:r.hasOwnProperty(i)||fe(e,t,i,null,r,u)}for(l in r)if(i=r[l],u=n[l],r.hasOwnProperty(l)&&(i!=null||u!=null))switch(l){case"value":g=i;break;case"defaultValue":s=i;break;case"multiple":o=i;default:i!==u&&fe(e,t,l,i,r,u)}t=s,n=o,r=v,g!=null?Jn(e,!!n,g,!1):!!r!=!!n&&(t!=null?Jn(e,!!n,t,!0):Jn(e,!!n,n?[]:"",!1));return;case"textarea":v=g=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null&&!r.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:fe(e,t,s,null,r,l)}for(o in r)if(l=r[o],i=n[o],r.hasOwnProperty(o)&&(l!=null||i!=null))switch(o){case"value":g=l;break;case"defaultValue":v=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(m(91));break;default:l!==i&&fe(e,t,o,l,r,i)}eu(e,g,v);return;case"option":for(var P in n)if(g=n[P],n.hasOwnProperty(P)&&g!=null&&!r.hasOwnProperty(P))switch(P){case"selected":e.selected=!1;break;default:fe(e,t,P,null,r,g)}for(u in r)if(g=r[u],v=n[u],r.hasOwnProperty(u)&&g!==v&&(g!=null||v!=null))switch(u){case"selected":e.selected=g&&typeof g!="function"&&typeof g!="symbol";break;default:fe(e,t,u,g,r,v)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var B in n)g=n[B],n.hasOwnProperty(B)&&g!=null&&!r.hasOwnProperty(B)&&fe(e,t,B,null,r,g);for(p in r)if(g=r[p],v=n[p],r.hasOwnProperty(p)&&g!==v&&(g!=null||v!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(m(137,t));break;default:fe(e,t,p,g,r,v)}return;default:if(su(t)){for(var me in n)g=n[me],n.hasOwnProperty(me)&&g!=null&&!r.hasOwnProperty(me)&&pa(e,t,me,null,r,g);for(w in r)g=r[w],v=n[w],!r.hasOwnProperty(w)||g===v||g==null&&v==null||pa(e,t,w,g,r,v);return}}for(var f in n)g=n[f],n.hasOwnProperty(f)&&g!=null&&!r.hasOwnProperty(f)&&fe(e,t,f,null,r,g);for(S in r)g=r[S],v=n[S],!r.hasOwnProperty(S)||g===v||g==null&&v==null||fe(e,t,S,g,r,v)}var ha=null,ga=null;function io(e){return e.nodeType===9?e:e.ownerDocument}function af(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function uf(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function va(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ya=null;function Xp(){var e=window.event;return e&&e.type==="popstate"?e===ya?!1:(ya=e,!0):(ya=null,!1)}var cf=typeof setTimeout=="function"?setTimeout:void 0,Gp=typeof clearTimeout=="function"?clearTimeout:void 0,df=typeof Promise=="function"?Promise:void 0,Kp=typeof queueMicrotask=="function"?queueMicrotask:typeof df<"u"?function(e){return df.resolve(null).then(e).catch(Zp)}:cf;function Zp(e){setTimeout(function(){throw e})}function wa(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),El(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);El(t)}function ff(e){var t=e.nodeType;if(t===9)ka(e);else if(t===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":ka(e);break;default:e.textContent=""}}function ka(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":ka(n),xo(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function qp(e,t,n,r){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Ar])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=yt(e),e===null)break}return null}function Jp(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=yt(e),e===null))return null;return e}function Rl(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}function yt(e){return Rl(e.nextSibling)}function mf(e,t,n,r,l){switch(e[Fe]=l,e[ln]=n,r=(l.mode&1)!==0,t){case"dialog":re("cancel",e),re("close",e);break;case"iframe":case"object":case"embed":re("load",e);break;case"video":case"audio":for(l=0;l<_l.length;l++)re(_l[l],e);break;case"source":re("error",e);break;case"img":case"image":case"link":re("error",e),re("load",e);break;case"details":re("toggle",e);break;case"input":re("invalid",e),ba(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0),Wl(e);break;case"select":re("invalid",e);break;case"textarea":re("invalid",e),tu(e,n.value,n.defaultValue,n.children),Wl(e)}l=n.children,typeof l!="string"&&typeof l!="number"||e.textContent===""+l||(n.suppressHydrationWarning!==!0&&ma(e.textContent,l,r),r||t==="body"||(e.textContent=l)),n.onScroll!=null&&re("scroll",e),n.onScrollEnd!=null&&re("scrollend",e),n.onClick!=null&&(e.onclick=lo)}function pf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function hf(e,t,n){switch(t=io(n),e){case"html":if(e=t.documentElement,!e)throw Error(m(452));return e;case"head":if(e=t.head,!e)throw Error(m(453));return e;case"body":if(e=t.body,!e)throw Error(m(454));return e;default:throw Error(m(451))}}var wt=new Map,gf=new Set;function oo(e){return typeof e.getRootNode=="function"?e.getRootNode():e.ownerDocument}var xa={prefetchDNS:bp,preconnect:eh,preload:th,preloadModule:nh,preinitStyle:rh,preinitScript:lh,preinitModuleScript:ih};function vf(e,t,n){var r=document;if(typeof t=="string"&&t){var l=ct(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),gf.has(l)||(gf.add(l),e={rel:e,crossOrigin:n,href:t},r.querySelector(l)===null&&(t=r.createElement("link"),Te(t,"link",e),Ce(t),r.head.appendChild(t)))}}function bp(e){vf("dns-prefetch",e,null)}function eh(e,t){vf("preconnect",e,t)}function th(e,t,n){var r=document;if(e&&t&&r){var l='link[rel="preload"][as="'+ct(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+ct(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+ct(n.imageSizes)+'"]')):l+='[href="'+ct(e)+'"]';var i=l;switch(t){case"style":i=Tr(e);break;case"script":i=Dr(e)}wt.has(i)||(e=L({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),wt.set(i,e),r.querySelector(l)!==null||t==="style"&&r.querySelector(Il(i))||t==="script"&&r.querySelector(Ol(i))||(t=r.createElement("link"),Te(t,"link",e),Ce(t),r.head.appendChild(t)))}}function nh(e,t){var n=document;if(e){var r=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+ct(r)+'"][href="'+ct(e)+'"]',i=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Dr(e)}if(!wt.has(i)&&(e=L({rel:"modulepreload",href:e},t),wt.set(i,e),n.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ol(i)))return}r=n.createElement("link"),Te(r,"link",e),Ce(r),n.head.appendChild(r)}}}function rh(e,t,n){var r=document;if(e){var l=Zn(r).hoistableStyles,i=Tr(e);t=t||"default";var o=l.get(i);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Il(i)))s.loading=5;else{e=L({rel:"stylesheet",href:e,"data-precedence":t},n),(n=wt.get(i))&&Sa(e,n);var u=o=r.createElement("link");Ce(u),Te(u,"link",e),u._p=new Promise(function(p,w){u.onload=p,u.onerror=w}),u.addEventListener("load",function(){s.loading|=1}),u.addEventListener("error",function(){s.loading|=2}),s.loading|=4,so(o,t,r)}o={type:"stylesheet",instance:o,count:1,state:s},l.set(i,o)}}}function lh(e,t){var n=document;if(e){var r=Zn(n).hoistableScripts,l=Dr(e),i=r.get(l);i||(i=n.querySelector(Ol(l)),i||(e=L({src:e,async:!0},t),(t=wt.get(l))&&Ea(e,t),i=n.createElement("script"),Ce(i),Te(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},r.set(l,i))}}function ih(e,t){var n=document;if(e){var r=Zn(n).hoistableScripts,l=Dr(e),i=r.get(l);i||(i=n.querySelector(Ol(l)),i||(e=L({src:e,async:!0,type:"module"},t),(t=wt.get(l))&&Ea(e,t),i=n.createElement("script"),Ce(i),Te(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},r.set(l,i))}}function oh(e,t,n){if(t=(t=M.current)?oo(t):null,!t)throw Error(m(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Tr(n.href),t=Zn(t).hoistableStyles,e=t.get(n),e||(e={type:"style",instance:null,count:0,state:null},t.set(n,e)),e):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Tr(n.href);var r=Zn(t).hoistableStyles,l=r.get(e);return l||(t=t.ownerDocument||t,l={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,l),wt.has(e)||sh(t,e,{rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},l.state)),l}return null;case"script":return typeof n.src=="string"&&n.async===!0?(n=Dr(n.src),t=Zn(t).hoistableScripts,e=t.get(n),e||(e={type:"script",instance:null,count:0,state:null},t.set(n,e)),e):{type:"void",instance:null,count:0,state:null};default:throw Error(m(444,e))}}function Tr(e){return'href="'+ct(e)+'"'}function Il(e){return'link[rel="stylesheet"]['+e+"]"}function yf(e){return L({},e,{"data-precedence":e.precedence,precedence:null})}function sh(e,t,n,r){wt.set(t,n),e.querySelector(Il(t))||(e.querySelector('link[rel="preload"][as="style"]['+t+"]")?r.loading=1:(t=e.createElement("link"),r.preload=t,t.addEventListener("load",function(){return r.loading|=1}),t.addEventListener("error",function(){return r.loading|=2}),Te(t,"link",n),Ce(t),e.head.appendChild(t)))}function Dr(e){return'[src="'+ct(e)+'"]'}function Ol(e){return"script[async]"+e}function wf(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var r=e.querySelector('style[data-href~="'+ct(n.href)+'"]');if(r)return t.instance=r,Ce(r),r;var l=L({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Ce(r),Te(r,"style",l),so(r,n.precedence,e),t.instance=r;case"stylesheet":l=Tr(n.href);var i=e.querySelector(Il(l));if(i)return t.state.loading|=4,t.instance=i,Ce(i),i;r=yf(n),(l=wt.get(l))&&Sa(r,l),i=(e.ownerDocument||e).createElement("link"),Ce(i);var o=i;return o._p=new Promise(function(s,u){o.onload=s,o.onerror=u}),Te(i,"link",r),t.state.loading|=4,so(i,n.precedence,e),t.instance=i;case"script":return i=Dr(n.src),(l=e.querySelector(Ol(i)))?(t.instance=l,Ce(l),l):(r=n,(l=wt.get(i))&&(r=L({},n),Ea(r,l)),e=e.ownerDocument||e,l=e.createElement("script"),Ce(l),Te(l,"link",r),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(m(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(r=t.instance,t.state.loading|=4,so(r,n.precedence,e));return t.instance}function so(e,t,n){for(var r=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,i=l,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)i=s;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Sa(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Ea(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ao=null;function kf(e,t,n){if(ao===null){var r=new Map,l=ao=new Map;l.set(n,r)}else l=ao,r=l.get(n),r||(r=new Map,l.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var i=n[l];if(!(i[Ar]||i[Fe]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(t)||"";o=e+o;var s=r.get(o);s?s.push(i):r.set(o,[i])}}return r}function xf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function ah(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async===!0&&!t.onLoad&&!t.onError&&typeof t.src=="string"&&t.src)return!0}return!1}var Tl=null;function uh(){}function ch(e,t,n){if(Tl===null)throw Error(m(475));var r=Tl;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=Tr(n.href),i=e.querySelector(Il(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(r.count++,r=uo.bind(r),e.then(r,r)),t.state.loading|=4,t.instance=i,Ce(i);return}i=e.ownerDocument||e,n=yf(n),(l=wt.get(l))&&Sa(n,l),i=i.createElement("link"),Ce(i);var o=i;o._p=new Promise(function(s,u){o.onload=s,o.onerror=u}),Te(i,"link",n),t.instance=i}r.stylesheets===null&&(r.stylesheets=new Map),r.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(r.count++,t=uo.bind(r),e.addEventListener("load",t),e.addEventListener("error",t))}}function dh(){if(Tl===null)throw Error(m(475));var e=Tl;return e.stylesheets&&e.count===0&&Na(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&Na(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function uo(){if(this.count--,this.count===0){if(this.stylesheets)Na(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var co=null;function Na(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,co=new Map,t.forEach(fh,e),co=null,uo.call(e))}function fh(e,t){if(!(t.state.loading&4)){var n=co.get(e);if(n)var r=n.get(null);else{n=new Map,co.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var o=l[i];(o.nodeName==="link"||o.getAttribute("media")!=="not all")&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}l=t.instance,o=l.getAttribute("data-precedence"),i=n.get(o)||r,i===r&&n.set(null,l),n.set(o,l),this.count++,r=uo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var La=C.Dispatcher;typeof document<"u"&&(La.current=xa);var Sf=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ca(e){this._internalRoot=e}fo.prototype.render=Ca.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(m(409));Ui(e,t,null,null)},fo.prototype.unmount=Ca.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Hn(function(){Ui(null,e,null,null)}),t[Wt]=null}};function fo(e){this._internalRoot=e}fo.prototype.unstable_scheduleHydration=function(e){if(e){var t=ce;e={blockedOn:null,target:e,priority:t};for(var n=0;n<En.length&&t!==0&&t<En[n].priority;n++);En.splice(n,0,e),n===0&&jd(e)}};function ja(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function mo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ef(){}function mh(e,t,n,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var p=Wi(o);i.call(p)}}var o=yd(t,r,e,0,null,!1,!1,"",Ef,null,null);return e._reactRootContainer=o,e[Wt]=o.current,Pl(e.nodeType===8?e.parentNode:e),Hn(),o}if(ff(e),typeof r=="function"){var s=r;r=function(){var p=Wi(u);s.call(p)}}var u=Vs(e,0,!1,null,null,!1,!1,"",Ef,null,null);return e._reactRootContainer=u,e[Wt]=u.current,Pl(e.nodeType===8?e.parentNode:e),Hn(function(){Ui(t,u,n,r)}),u}function po(e,t,n,r,l){var i=n._reactRootContainer;if(i){var o=i;if(typeof l=="function"){var s=l;l=function(){var u=Wi(o);s.call(u)}}Ui(t,o,e,l)}else o=mh(n,t,e,l,r);return Wi(o)}function ho(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}var Mr=C.Dispatcher;C.Events=[Gn,Kn,on,uu,cu,Os];var Dl={findFiberByHostInstance:jn,bundleType:0,version:"18.3.0-canary-14898b6a9-20240318",rendererPackageName:"react-dom"},ph={bundleType:Dl.bundleType,version:Dl.version,rendererPackageName:Dl.rendererPackageName,rendererConfig:Dl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:F.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=mu(e),e===null?null:e.stateNode},findFiberByHostInstance:Dl.findFiberByHostInstance||ep,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.0-canary-14898b6a9-20240318"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var go=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!go.isDisabled&&go.supportsFiber)try{Fr=go.inject(ph),Ze=go}catch{}}return ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=C,ye.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ja(t))throw Error(m(299));return Jm(e,t,null,n)},ye.createRoot=function(e,t){if(!ja(e))throw Error(m(299));var n=!1,r="",l=Sf,i=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(i=t.unstable_transitionCallbacks)),t=Vs(e,1,!1,null,null,n,!1,r,l,i,null),e[Wt]=t.current,La.current=xa,Pl(e.nodeType===8?e.parentNode:e),new Ca(t)},ye.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(m(188)):(e=Object.keys(e).join(","),Error(m(268,e)));return e=mu(t),e=e===null?null:e.stateNode,e},ye.flushSync=function(e){return Hn(e)},ye.hydrate=function(e,t,n){if(!mo(t))throw Error(m(299));return po(null,e,t,!0,n)},ye.hydrateRoot=function(e,t,n){if(!ja(e))throw Error(m(299));var r=!1,l="",i=Sf,o=null,s=null;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(o=n.unstable_transitionCallbacks),n.formState!==void 0&&(s=n.formState)),t=yd(t,null,e,1,n??null,r,!1,l,i,o,s),e[Wt]=t.current,La.current=xa,Pl(e),new fo(t)},ye.preconnect=function(e,t){var n=Mr.current;n&&typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,n.preconnect(e,t))},ye.prefetchDNS=function(e){var t=Mr.current;t&&typeof e=="string"&&t.prefetchDNS(e)},ye.preinit=function(e,t){var n=Mr.current;if(n&&typeof e=="string"&&t&&typeof t.as=="string"){var r=t.as,l=ho(r,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;r==="style"?n.preinitStyle(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:l,integrity:i,fetchPriority:o}):r==="script"&&n.preinitScript(e,{crossOrigin:l,integrity:i,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}},ye.preinitModule=function(e,t){var n=Mr.current;if(n&&typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var r=ho(t.as,t.crossOrigin);n.preinitModuleScript(e,{crossOrigin:r,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&n.preinitModuleScript(e)},ye.preload=function(e,t){var n=Mr.current;if(n&&typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var r=t.as,l=ho(r,t.crossOrigin);n.preload(e,r,{crossOrigin:l,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0})}},ye.preloadModule=function(e,t){var n=Mr.current;if(n&&typeof e=="string")if(t){var r=ho(t.as,t.crossOrigin);n.preloadModule(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:r,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else n.preloadModule(e)},ye.render=function(e,t,n){if(!mo(t))throw Error(m(299));return po(null,e,t,!1,n)},ye.unmountComponentAtNode=function(e){if(!mo(e))throw Error(m(299));return e._reactRootContainer?(Hn(function(){po(null,null,e,!1,function(){e._reactRootContainer=null,e[Wt]=null})}),!0):!1},ye.unstable_batchedUpdates=Os,ye.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!mo(n))throw Error(m(299));if(e==null||e._reactInternals===void 0)throw Error(m(38));return po(e,t,n,!1,r)},ye.useFormState=function(e,t,n){return W.current.useFormState(e,t,n)},ye.useFormStatus=function(){return W.current.useHostTransitionStatus()},ye.version="18.3.0-canary-14898b6a9-20240318",ye}var Rf;function Sh(){if(Rf)return za.exports;Rf=1;function y(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y)}catch(N){console.error(N)}}return y(),za.exports=xh(),za.exports}var If;function Eh(){if(If)return vo;If=1;var y=Sh();return vo.createRoot=y.createRoot,vo.hydrateRoot=y.hydrateRoot,vo}var Nh=Eh(),rt=$a();function Lh(...y){return y.length===1&&y[0]?y[0]:N=>{for(let C of y)typeof C=="function"?C(N):C!=null&&(C.current=N)}}var Mf=rt.createContext({assetBaseUrl:"/",imageLoader:({src:y})=>y,videoLoader:({src:y})=>y,resources:{},breakpoints:[],onError:y=>{console.error(y)}});const Ch=()=>document.readyState==="complete"||document.readyState==="interactive",$l=[];let Of=!1;const jh=()=>{if(Ch()===!1){console.error("DOMContentLoaded event has not been fired yet");return}if(Of)return;Of=!0;const y=document.addEventListener,N=window.addEventListener,C=new Event("DOMContentLoaded"),m=new Event("load");window.addEventListener=(L,F,W)=>{L==="DOMContentLoaded"?$l.push(()=>F.call(window,C)):(L==="load"&&$l.push(()=>F.call(window,m)),N.call(window,L,F,W))},document.addEventListener=(L,F,W)=>{L==="DOMContentLoaded"?$l.push(()=>F.call(document,C)):y.call(document,L,F,W)}},_h=()=>{for(const y of $l)y();$l.length=0},Ph={scriptTestIdPrefix:"client-"},zh=y=>new Promise((N,C)=>{const m=document.createElement("script"),L=y.hasAttribute("src"),F=y.type==="module";for(const{name:W,value:H}of y.attributes)m.setAttribute(W,H);if(m.dataset.testid!==void 0&&(m.dataset.testid=`${Ph.scriptTestIdPrefix}${m.dataset.testid}`),L)m.addEventListener("load",()=>{N()}),m.addEventListener("error",C);else{if(F){const W=new Blob([y.innerText],{type:"text/javascript"}),H=URL.createObjectURL(W);import(H).then(N).catch(C).finally(()=>{URL.revokeObjectURL(H)});return}m.textContent=y.innerText}y.replaceWith(m),L===!1&&N()}),Oa=[];let Ta=!1;const Rh=async y=>{if(Oa.push(...y),await Promise.resolve(),!Ta){for(jh(),Ta=!0;Oa.length>0;)await Oa.shift()();_h(),Ta=!1}},Ih=y=>{const N=y.querySelectorAll("script"),C=[],m=[];N.forEach(L=>{(L.hasAttribute("async")?m:C).push(()=>zh(L))});for(const L of m)L();Rh(C)},Oh=y=>{const{code:N,innerRef:C,...m}=y;return a.jsx("div",{ref:C,...m,style:{display:"block",padding:20},children:'Open the "Settings" panel to insert HTML code.'})},Ff=()=>rt.useSyncExternalStore(()=>()=>{},()=>!1,()=>!0),Da=y=>{if(!Ff())return y.children},Tf=y=>{const{code:N,innerRef:C,...m}=y,L=rt.useRef(null),F=rt.useRef(!0),W=rt.useMemo(()=>({__html:N??""}),[N]);return rt.useEffect(()=>{const H=L.current;H&&F.current&&(F.current=!1,Ih(H))},[]),a.jsx("div",{...m,ref:Lh(C,L),dangerouslySetInnerHTML:W})},$f=y=>{const{code:N,innerRef:C,...m}=y;return a.jsx("div",{...m,ref:C,dangerouslySetInnerHTML:{__html:N??""}})},Th=$f,j=rt.forwardRef((y,N)=>{const{code:C,executeScriptOnCanvas:m,clientOnly:L,children:F,...W}=y,{renderer:H}=rt.useContext(Mf),se=Ff(),[q]=rt.useState(se);return C===void 0||String(C).trim().length===0?a.jsx(Oh,{innerRef:N,...W}):q?L!==!0?a.jsx($f,{innerRef:N,code:C,...W}):a.jsx(Da,{children:a.jsx(Tf,{innerRef:N,code:C,...W})}):H==="canvas"&&m!==!0?a.jsx(Da,{children:a.jsx(Th,{innerRef:N,code:C,...W})}):a.jsx(Da,{children:a.jsx(Tf,{innerRef:N,code:C,...W},C)})});j.displayName="HtmlEmbed";const Af=rt.forwardRef(({type:y="submit",children:N,...C},m)=>a.jsx("button",{type:y,...C,ref:m,children:N}));Af.displayName="Button";var Dh=[16,32,48,64,96,128,256,384],Fa=[640,750,828,1080,1200,1920,2048,3840],Fl=[...Dh,...Fa],Mh=(y,N)=>{if(N){const L=/(^|\s)(1?\d?\d)vw/g,F=[];for(let W;W=L.exec(N);W)F.push(Number.parseInt(W[2],10));if(F.length){const W=Math.min(...F)*.01;return{widths:Fl.filter(H=>H>=Fa[0]*W),kind:"w"}}return{widths:Fl,kind:"w"}}if(y==null)return{widths:Fa,kind:"w"};const C=2;let m=Fl.findIndex(L=>L>=C*y);return m=m<0?Fl.length:m,{widths:Fl.slice(0,m+1),kind:"w"}},Fh=({src:y,width:N,quality:C,sizes:m,loader:L})=>{const{widths:F,kind:W}=Mh(N,m);return{sizes:!m&&W==="w"?"100vw":m,srcSet:F.map((H,se)=>`${L({src:y,quality:C,width:H})} ${W==="w"?H:se+1}${W}`).join(", "),src:L({src:y,quality:C,width:F[F.length-1]})}},Df=y=>{if(typeof y=="number")return Math.round(y);if(typeof y=="string"){const N=Number.parseFloat(y);if(!Number.isNaN(N))return Math.round(N)}},$h="(min-width: 1280px) 50vw, 100vw",Ah=80,Bh=y=>{try{return new URL(y),!0}catch{return!1}},Uh=y=>{const N=Df(y.width),C=Math.max(Math.min(Df(y.quality)??Ah,100),0);if(y.src!=null&&y.src!==""){if(y.srcSet==null&&y.optimize){const L=y.sizes??(y.width==null?$h:void 0);return Fh({src:y.src,width:N,quality:C,sizes:L,loader:y.loader})}const m={src:Bh(y.src)?y.src:y.loader({src:y.src,format:"raw"})};return y.srcSet!=null&&(m.srcSet=y.srcSet),y.sizes!=null&&(m.sizes=y.sizes),m}},Bf=rt.forwardRef(({quality:y,loader:N,optimize:C=!0,loading:m="lazy",decoding:L="async",...F},W)=>{const H=Uh({src:F.src,srcSet:F.srcSet,sizes:F.sizes,width:F.width,quality:y,loader:N,optimize:C})??{src:Wh};return a.jsx("img",{alt:"",...F,...H,decoding:L,loading:m,ref:W})});Bf.displayName="Image";var Wh=`data:image/svg+xml;base64,${btoa(`<svg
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
</svg>`)}`;const De=rt.forwardRef(({loading:y="lazy",width:N,height:C,optimize:m=!0,decoding:L,$webstudio$canvasOnly$assetId:F,...W},H)=>{const se=String(W.src??""),{imageLoader:q,renderer:pe}=rt.useContext(Mf);let I=L,z=se;return pe==="canvas"&&(y="eager",I="sync",z=F??se,N!==void 0&&C!==void 0&&Number.isNaN(N)&&Number.isNaN(C)&&(m=!1,N=void 0,C=void 0)),a.jsx(Bf,{loading:y,decoding:I,optimize:m,width:N,height:C,...W,loader:q,src:se,ref:H},z)});De.displayName="Image";const Qh="Ahmad Al-Atoum portfolio",Yh=[{id:"YCPIs8QcqE2azBt5Hl5TK"},{id:"F-CrB0B803_O7VRTyT29D",maxWidth:1024},{id:"4keWtw8gmevDDbImI-kpA",maxWidth:767},{id:"S0UDRz-02XlrMzIcW-THu",maxWidth:479}],Xh="a0-icon_kufO3Tx8uyWDSVARqOQ_Q.svg",Gh=["Nunito-VariableFont_wght_goDtAs4z9KN7IrciPk9C9.ttf"],Kh=[],Vh=()=>a.jsx(a.Fragment,{}),Zh=y=>a.jsxs("body",{className:"w-element w-element-1",children:[a.jsxs("div",{className:"w-element w-classes-3 conrv",children:[a.jsx(j,{code:`<style>
.conrv {
  pointer-events: none !important;
}
.conrv .a {
  pointer-events: auto !important;
}
</style>
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsxs("div",{className:"w-element w-pik-21",children:[a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"})]})]}),a.jsxs("div",{id:"sheet",className:"w-element w-sheet-3",children:[a.jsx(j,{code:`<style>
  #sheet {
    overflow: auto;
  }
</style>`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
<\/script>`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
</style>`,className:"w-html-embed"}),a.jsxs("div",{className:"w-element w-general-cods-3",children:[a.jsx(j,{code:`<style>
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
</style>`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
@media (max-width:299px){
  .mns { font-size: 14px; }
}
</style>
<style>
@media (max-width:299px){
  .mnss { font-size: 8px; }
}
</style>
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"})]}),a.jsxs("div",{className:"w-element w-x-3",children:[a.jsx("div",{className:"w-element w-element-253"}),a.jsxs("button",{id:"close",className:"w-element w-element-254 a",children:[a.jsx(De,{src:"/assets/close_3vfjS_vUbeWzYCOht5Q0L.svg",width:800,height:800,alt:"",id:"",className:"w-image w-image-115"}),a.jsx("div",{className:"w-element w-element-255"}),a.jsx(j,{code:`<style>
#close {
  pointer-events: auto;
  cursor: pointer;
}
</style>`,className:"w-html-embed"})]})]}),a.jsx("div",{className:"w-element w-my-name-3 s",children:a.jsxs("div",{id:"",className:"w-element w-element-256 hvttq bggdnt1",children:[a.jsx("a",{href:"/",className:"w-element w-element-257 a"}),a.jsxs("div",{className:"w-element w-element-258",children:[a.jsx("div",{id:"mynme",className:"w-element w-element-259 mns",children:"Ahamad Al-Atoum"}),a.jsx("div",{id:"",className:"w-element w-element-260 mnss",children:"GRAPHIC DESIGNER"})]})]})}),a.jsx("div",{className:"w-element w-line-3 s",children:a.jsx("div",{id:"lnieas",className:"w-element w-element-261",children:a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"})})}),a.jsxs("div",{className:"w-element w-pik-22",children:[a.jsxs("div",{id:"",className:"w-element w-about-3 hvttq bggdnt2",children:[a.jsx("a",{href:"/about",className:"w-element w-element-262 a"}),a.jsxs("div",{className:"w-element w-element-263",children:[a.jsx("div",{id:"abtnma",className:"w-element w-element-264 mns",children:"About"}),a.jsx("div",{id:"",className:"w-element w-element-265 mnss",children:"Get To Know Me"})]})]}),a.jsxs("div",{id:"",className:"w-element w-portfolio-3 hvttq bggdnt3",children:[a.jsx("a",{href:"/portfolio",className:"w-element w-element-266 a"}),a.jsxs("div",{className:"w-element w-element-267",children:[a.jsx("div",{id:"potnma",className:"w-element w-element-268 mns",children:"Portfolio"}),a.jsx("div",{id:"",className:"w-element w-element-269 mnss",children:"Explore My Projects"})]})]}),a.jsxs("div",{id:"",className:"w-element w-contact-3 hvttq bggdnt4",children:[a.jsx("a",{href:"/contact",className:"w-element w-element-270 a"}),a.jsxs("div",{className:"w-element w-element-271",children:[a.jsx("div",{id:"connma",className:"w-element w-element-272 mns",children:"Contact"}),a.jsx("div",{id:"",className:"w-element w-element-273 mnss",children:"Get In Touch"})]})]})]})]}),a.jsx("div",{id:"eflr",className:"w-element w-effect-layer-pik-3 conrv"}),a.jsx("header",{className:"w-element w-topper-6 conrv",children:a.jsxs("div",{id:"topper",className:"w-element w-topper-7",children:[a.jsx("div",{className:"w-element w-logo-bg-3",children:a.jsx("div",{id:"a1",className:"w-element w-dimond-9"})}),a.jsx("div",{className:"w-element w-logo-3",children:a.jsx("a",{href:"/",id:"a0",className:"w-element w-element-274 a",children:a.jsx(De,{src:"/assets/a0_6QzAao58j50BvtF3hQfTI.svg",width:572,height:1e3,alt:"",id:"a0logo",className:"w-image w-image-116"})})}),a.jsxs("div",{className:"w-element w-bg-18",children:[a.jsx("div",{id:"bghigh",className:"w-element w-bg-19"}),a.jsx("div",{id:"bglow",className:"w-element w-bg-20"})]}),a.jsxs("div",{className:"w-element w-berger-3",children:[a.jsx(Af,{id:"butsht",className:"w-button w-button-4 a",children:a.jsx(De,{src:"/assets/burger_button_uBY6oZGDrf-z6ym7Q1-ma.svg",width:800,height:800,alt:"",className:"w-image"})}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
#butsht:active {
  transform: scale(0.95); /* يصغر الزر قليلاً عند الضغط */
  background-color: transparent; /* لون أغمق عند النقر */
}
</style>
`,className:"w-html-embed"})]}),a.jsxs("nav",{id:"pikboxc",className:"w-element w-pik-23",children:[a.jsxs("div",{className:"w-element w-element-275",children:[a.jsx("a",{id:"m3",href:"/about",className:"w-element w-element-276 a",children:a.jsx("div",{id:"b0",className:"w-element w-element-277 ",children:"About"})}),a.jsx("div",{id:"c0",className:"w-element w-element-278"})]}),a.jsxs("div",{className:"w-element w-element-279 center",children:[a.jsx("a",{id:"m2",href:"/portfolio",className:"w-element w-element-280 a",children:a.jsx("div",{id:"b1",className:"w-element w-element-281",children:"Portfolio"})}),a.jsx("div",{id:"c1",className:"w-element w-element-282"})]}),a.jsxs("div",{className:"w-element w-element-283",children:[a.jsx("a",{id:"m1",href:"/contact",className:"w-element w-element-284 a",children:a.jsx("div",{id:"b2",className:"w-element w-element-285",children:"Contact"})}),a.jsx("div",{id:"c2",className:"w-element w-element-286"})]}),a.jsx(j,{code:`<style>
  #b0,
  #b1,
  #b2 {
    font-size: clamp(18px, 1.3vw, 20px); /* الحد الأدنى 16px، ديناميكي 1.3vw، الحد الأقصى 20px */
  }
</style>
`,className:"w-html-embed"})]}),a.jsxs("div",{className:"w-element w-animations-6",children:[a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
&nbsp;`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
&nbsp;`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
&nbsp;`,className:"w-html-embed"})]}),a.jsx(j,{className:"w-html-embed w-topper-size-3"})]})}),a.jsxs("div",{className:"w-element w-me conrv",children:[a.jsx(De,{src:"/assets/ahmad-atoum_3K7m23e7ijB3JHT1YKEP3.webp",width:2e3,height:1400,alt:"",className:"w-image w-image-117 conrv"}),a.jsx("div",{className:"w-element w-space-9"}),a.jsxs("div",{className:"w-element w-name",children:[a.jsx("div",{className:"w-element w-name-mobile",children:"Ahmad Al-Atoum"}),a.jsx("div",{className:"w-element w-name-pc",children:"Ahmad Al-Atoum"}),a.jsx("div",{className:"w-element w-text-mobile",children:"Graphic Designer"}),a.jsx("div",{className:"w-element w-text-mobile-1",children:"From vision to visual impact"}),a.jsxs("div",{className:"w-element w-text-pc",children:[a.jsx("div",{className:"w-element w-element-287",children:"Graphic Designer"}),a.jsx("div",{className:"w-element w-element-288",children:"From vision to visual impact"})]})]})]}),a.jsx("div",{className:"w-element w-space-between-3",children:a.jsx("div",{className:"w-element w-element-289",children:a.jsx("div",{className:"w-element w-element-290",children:a.jsxs("div",{className:"w-element w-a0 conrv",children:[a.jsx("div",{id:"y0",className:"w-element w-element-291 a"}),a.jsx("div",{className:"w-element w-element-292 a"}),a.jsx(j,{code:`<script>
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
&nbsp;`,className:"w-html-embed"}),a.jsx(j,{code:`&nbsp;<script>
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
&nbsp;`,className:"w-html-embed"}),a.jsx(j,{code:`&nbsp;<script>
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
&nbsp;&nbsp;`,className:"w-html-embed"})]})})})}),a.jsxs("div",{className:"w-element w-pik-24 conrv",children:[a.jsxs("div",{className:"w-element w-pik-bg-3 conrv",children:[a.jsx("div",{className:"w-element w-element-295 "}),a.jsxs("div",{id:"pikbgman",className:"w-element w-bg-21 conrv sb",children:[a.jsx("div",{id:"smb",className:"w-element w-element-296",children:"Some of my best work"}),a.jsxs("div",{className:"w-element w-element-297",children:[a.jsx(De,{src:"/assets/L1L_3bEGTc_HxqehoZPX0E7pg.svg",width:307,height:149,alt:"",id:"L2",className:"w-image w-image-118"}),a.jsx(De,{src:"/assets/middle_H0MVysPAjEK6m-UMvct8i.svg",width:307,height:149,alt:"",id:"lw",className:"w-image w-image-119"}),a.jsx(De,{src:"/assets/L2L_e3ZNeaSGpTAtm-LNS51Ao.svg",width:307,height:149,alt:"",className:"w-image w-image-120"})]}),a.jsx("div",{id:"zz",className:"w-element w-element-298"}),a.jsxs("div",{className:"w-element w-element-299",children:[a.jsx(De,{src:"/assets/L1_dxmJrGT0M6RiUKlSklwUh.svg",width:307,height:149,alt:"",id:"L1",className:"w-image w-image-121"}),a.jsx(De,{src:"/assets/middle_H0MVysPAjEK6m-UMvct8i.svg",width:307,height:149,alt:"",id:"rw",className:"w-image w-image-122"}),a.jsx(De,{src:"/assets/L2_Uy_LPG_GFPotJPl454fYh.svg",width:307,height:149,alt:"",className:"w-image w-image-123"})]}),a.jsx(j,{code:`<style>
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
`,executeScriptOnCanvas:!1,clientOnly:!1,className:"w-html-embed"})]})]}),a.jsx("div",{className:"w-element w-pik-25 conrv",children:a.jsxs("div",{id:"man",className:"w-element w-pik-26 conrv",children:[a.jsx(j,{code:`<script>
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
`,executeScriptOnCanvas:!1,clientOnly:!1,className:"w-html-embed w-aim-6"}),a.jsxs("div",{id:"ccgeo1",className:"w-element w-gp1-6 a piksz",children:[a.jsx("a",{href:"/portfolio",id:"",className:"w-element w-3-24 a"}),a.jsx("div",{id:"kkli7i1",className:"w-element w-eff-3-6 conrv"}),a.jsxs("div",{className:"w-element w-group-9 conrv",children:[a.jsx(De,{src:"/assets/product-bottle-before-after-comparison-2_m4S1xjAGIw6GQxj2kJdRL.webp",width:1920,height:1080,alt:"",id:"",className:"w-image w-3-25 "}),a.jsx("div",{id:"",className:"w-element w-3-26 tspik",children:"Background Removal Ad"}),a.jsx("div",{id:"",className:"w-element w-3-27 tspiks",children:"Ad design"})]}),a.jsx("div",{id:"",className:"w-element w-3-28 "})]}),a.jsxs("div",{id:"ccgeo2",className:"w-element w-gp1-7 a piksz",children:[a.jsx("a",{href:"/portfolio",id:"",className:"w-element w-3-29 a"}),a.jsx("div",{id:"kkli7i2",className:"w-element w-eff-3-7 conrv"}),a.jsxs("div",{className:"w-element w-group-10 conrv",children:[a.jsx(De,{src:"/assets/pink-photo-collage-banner_5dBvoE1W-je0UqgovzSoF.webp",width:1920,height:1080,alt:"",id:"",className:"w-image w-3-30 "}),a.jsx("div",{id:"",className:"w-element w-3-31 tspik",children:"Social Media Designs"}),a.jsx("div",{id:"",className:"w-element w-3-32 tspiks",children:"Design Archive"})]}),a.jsx("div",{id:"",className:"w-element w-3-33 "})]}),a.jsxs("div",{id:"ccgeo3",className:"w-element w-gp2 a piksz",children:[a.jsx("a",{href:"/portfolio",id:"",className:"w-element w-3-34 a"}),a.jsx("div",{id:"kkli7i3",className:"w-element w-eff-3-8 conrv"}),a.jsxs("div",{className:"w-element w-group-11 conrv",children:[a.jsx(De,{src:"/assets/3d-white-sphere-abstract-teal_EXhOR3_2lh9CaB1FXbrCl.webp",width:1920,height:1080,alt:"",id:"",className:"w-image w-3-35 "}),a.jsx("div",{id:"",className:"w-element w-3-36 tspik",children:"Geometric Silence"}),a.jsx("div",{id:"",className:"w-element w-3-37 tspiks",children:"Design Experiment"})]}),a.jsx("div",{id:"",className:"w-element w-3-38 "})]})]})}),a.jsx("div",{className:"w-element w-element-300 "}),a.jsxs("div",{className:"w-element w-bg-22 conrv",children:[a.jsx("div",{id:"mm",className:"w-element w-aim-7 a"}),a.jsx("div",{className:"w-element w-element-301"}),a.jsx("div",{className:"w-element w-element-302"})]})]}),a.jsx("div",{className:"w-element w-space-between-4 sb"}),a.jsxs("div",{className:"w-element w-ab-ct conrv",children:[a.jsxs("div",{id:"sl3",className:"w-element w-gp1-8 conrv",children:[a.jsxs("div",{id:"",className:"w-element w-about-4",children:[a.jsx("a",{id:"at2",href:"/contact",className:"w-element w-element-303 a",children:a.jsx("div",{id:"aman1",className:"w-element w-element-304",children:"About"})}),a.jsx("div",{className:"w-element w-div-28",children:a.jsx("div",{id:"aman2",className:"w-element w-element-305",children:"Get to Know Me"})})]}),a.jsxs("div",{id:"",className:"w-element w-book",children:[a.jsx("a",{id:"at1",href:"/contact",className:"w-element w-a a"}),a.jsx(De,{src:"/assets/book_pLKL78aEjgHWo9ybmW3pJ.svg",width:690,height:800,alt:"",id:"at3",className:"w-image w-image-124 img"}),a.jsx("div",{id:"ra1",className:"w-element w-element-306"}),a.jsx("div",{className:"w-element w-element-307"})]})]}),a.jsx("div",{className:"w-element w-element-308"}),a.jsxs("div",{id:"sl2",className:"w-element w-gp2-1 conrv",children:[a.jsxs("div",{id:"",className:"w-element w-contact-4",children:[a.jsxs("div",{id:"aman4",className:"w-element w-element-309",children:["Get in Touch",a.jsx("br",{}),""]}),a.jsx("a",{id:"ab2",href:"/contact",className:"w-element w-element-310 a",children:a.jsx("div",{id:"aman3",className:"w-element w-element-311",children:"Contact"})})]}),a.jsxs("div",{id:"",className:"w-element w-phone",children:[a.jsx("a",{id:"ab1",href:"/contact",className:"w-element w-a-1 a"}),a.jsx(De,{src:"/assets/phone_zi1_LcvoXMEbDTB8G1uEQ.svg",width:512,height:424,alt:"",id:"ab3",className:"w-image w-image-125 img"}),a.jsx("div",{id:"ra2",className:"w-element w-element-312"}),a.jsx("div",{className:"w-element w-element-313"})]})]}),a.jsxs("div",{className:"w-element w-animations-7",children:[a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"})]})]}),a.jsx("div",{className:"w-element w-footer-6 conrv",children:a.jsxs("div",{className:"w-element w-footer-7",children:[a.jsx("div",{className:"w-element w-bg-23"}),a.jsxs("div",{className:"w-element w-up-bg-3",children:[a.jsx("div",{id:"x0",className:"w-element w-dimond-10 a"}),a.jsx(De,{src:"/assets/arrow_vtvGkIA7QdAhK0esZARQX.svg",width:794,height:794,alt:"",id:"x2",className:"w-image w-image-126"}),a.jsx("div",{id:"x1",className:"w-element w-dimond-11"}),a.jsxs("div",{className:"w-element w-cods-3",children:[a.jsx(j,{code:`<script>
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
`,className:"w-html-embed w-scroll-3"}),a.jsx(j,{code:`<style>
  #x0 {
    cursor: pointer;
  }
</style>`,className:"w-html-embed w-cursor-3"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed w-move-box-3"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed w-move-image-3"})]})]}),a.jsxs("div",{id:"pikboxc",className:"w-element w-pik-27",children:[a.jsxs("div",{className:"w-element w-element-314",children:[a.jsx("div",{id:"f2",className:"w-element w-element-315"}),a.jsx("a",{id:"n1",href:"/about",className:"w-element w-element-316 a",children:a.jsx("div",{id:"e2",className:"w-element w-element-317 ",children:"About"})})]}),a.jsxs("div",{className:"w-element w-element-318 center",children:[a.jsx("div",{id:"f1",className:"w-element w-element-319"}),a.jsx("a",{id:"n2",href:"/portfolio",className:"w-element w-element-320 a",children:a.jsx("div",{id:"e1",className:"w-element w-element-321",children:"Portfolio"})})]}),a.jsxs("div",{className:"w-element w-element-322",children:[a.jsx("div",{id:"f5",className:"w-element w-element-323"}),a.jsx("a",{id:"n5",href:"/contact",className:"w-element w-element-324 a",children:a.jsx("div",{id:"e5",className:"w-element w-element-325",children:"Contact"})})]}),a.jsx(j,{code:`<style>
  #e5,
  #e1,
  #e2 {
    font-size: clamp(16px, 1.3vw, 18px); /* الحد الأدنى 16px، ديناميكي 1.3vw، الحد الأقصى 20px */
  }
</style>
`,className:"w-html-embed"})]}),a.jsxs("div",{className:"w-element w-animations-8",children:[a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
&nbsp;`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
&nbsp;`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
`,className:"w-html-embed"}),a.jsx(j,{code:`<style>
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
&nbsp;`,className:"w-html-embed"})]}),a.jsxs("div",{className:"w-element w-copy-right-3",children:[a.jsx("a",{href:"/",id:"underln",className:"w-element w-element-326 a",children:a.jsx("div",{className:"w-element w-element-327",children:"© 2025 Ahmad Al-Atoum"})}),a.jsx(j,{code:`<style>
#underln, #underln * {
  text-decoration: none !important;
}</style>
`,className:"w-html-embed"})]})]})})]});let Ma;const Hh=y=>{const N=y.data.pageMeta.language||"en",C=y.config.Head??(()=>a.jsx(a.Fragment,{})),m=y.Page??(()=>a.jsx(a.Fragment,{})),L=a.jsxs(a.Fragment,{children:[a.jsxs("head",{children:[a.jsx("meta",{charSet:"UTF-8"}),a.jsx("meta",{name:"viewport",content:"width=device-width,initial-scale=1"}),a.jsx(C,{data:y.data}),a.jsx(Vh,{})]}),a.jsx(m,{data:y.data})]});Ma===void 0&&(Ma=Nh.createRoot(document.documentElement)),document.documentElement.lang=N,Ma.render(L)},qh=Object.freeze(Object.defineProperty({__proto__:null,onRenderClient:Hh},Symbol.toStringTag,{value:"Module"})),Jh="/assets/",bh=({src:y})=>y;export{j as P,Mf as R,Jh as a,qh as b,rt as c,Yh as d,Zh as e,Kh as f,Xh as g,bh as i,a as j,Af as n,Gh as p,Sh as r,Qh as s,De as y};
