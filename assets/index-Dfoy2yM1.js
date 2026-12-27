const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index.esm-B0jjzmzK.js","./index.esm-B87Ag1-7.js","./index.esm-DNmlrX0J.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var Hu={exports:{}},Ya={},Vu={exports:{}},Mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var um;function __(){if(um)return Mt;um=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),g=Symbol.iterator;function v(k){return k===null||typeof k!="object"?null:(k=g&&k[g]||k["@@iterator"],typeof k=="function"?k:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,T={};function S(k,re,De){this.props=k,this.context=re,this.refs=T,this.updater=De||M}S.prototype.isReactComponent={},S.prototype.setState=function(k,re){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,re,"setState")},S.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function _(){}_.prototype=S.prototype;function L(k,re,De){this.props=k,this.context=re,this.refs=T,this.updater=De||M}var N=L.prototype=new _;N.constructor=L,E(N,S.prototype),N.isPureReactComponent=!0;var A=Array.isArray,B=Object.prototype.hasOwnProperty,I={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function V(k,re,De){var Q,he={},Se=null,xe=null;if(re!=null)for(Q in re.ref!==void 0&&(xe=re.ref),re.key!==void 0&&(Se=""+re.key),re)B.call(re,Q)&&!U.hasOwnProperty(Q)&&(he[Q]=re[Q]);var we=arguments.length-2;if(we===1)he.children=De;else if(1<we){for(var Ie=Array(we),Je=0;Je<we;Je++)Ie[Je]=arguments[Je+2];he.children=Ie}if(k&&k.defaultProps)for(Q in we=k.defaultProps,we)he[Q]===void 0&&(he[Q]=we[Q]);return{$$typeof:r,type:k,key:Se,ref:xe,props:he,_owner:I.current}}function P(k,re){return{$$typeof:r,type:k.type,key:re,ref:k.ref,props:k.props,_owner:k._owner}}function R(k){return typeof k=="object"&&k!==null&&k.$$typeof===r}function z(k){var re={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(De){return re[De]})}var ie=/\/+/g;function q(k,re){return typeof k=="object"&&k!==null&&k.key!=null?z(""+k.key):re.toString(36)}function ae(k,re,De,Q,he){var Se=typeof k;(Se==="undefined"||Se==="boolean")&&(k=null);var xe=!1;if(k===null)xe=!0;else switch(Se){case"string":case"number":xe=!0;break;case"object":switch(k.$$typeof){case r:case e:xe=!0}}if(xe)return xe=k,he=he(xe),k=Q===""?"."+q(xe,0):Q,A(he)?(De="",k!=null&&(De=k.replace(ie,"$&/")+"/"),ae(he,re,De,"",function(Je){return Je})):he!=null&&(R(he)&&(he=P(he,De+(!he.key||xe&&xe.key===he.key?"":(""+he.key).replace(ie,"$&/")+"/")+k)),re.push(he)),1;if(xe=0,Q=Q===""?".":Q+":",A(k))for(var we=0;we<k.length;we++){Se=k[we];var Ie=Q+q(Se,we);xe+=ae(Se,re,De,Ie,he)}else if(Ie=v(k),typeof Ie=="function")for(k=Ie.call(k),we=0;!(Se=k.next()).done;)Se=Se.value,Ie=Q+q(Se,we++),xe+=ae(Se,re,De,Ie,he);else if(Se==="object")throw re=String(k),Error("Objects are not valid as a React child (found: "+(re==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":re)+"). If you meant to render a collection of children, use an array instead.");return xe}function ue(k,re,De){if(k==null)return k;var Q=[],he=0;return ae(k,Q,"","",function(Se){return re.call(De,Se,he++)}),Q}function K(k){if(k._status===-1){var re=k._result;re=re(),re.then(function(De){(k._status===0||k._status===-1)&&(k._status=1,k._result=De)},function(De){(k._status===0||k._status===-1)&&(k._status=2,k._result=De)}),k._status===-1&&(k._status=0,k._result=re)}if(k._status===1)return k._result.default;throw k._result}var de={current:null},H={transition:null},ce={ReactCurrentDispatcher:de,ReactCurrentBatchConfig:H,ReactCurrentOwner:I};function oe(){throw Error("act(...) is not supported in production builds of React.")}return Mt.Children={map:ue,forEach:function(k,re,De){ue(k,function(){re.apply(this,arguments)},De)},count:function(k){var re=0;return ue(k,function(){re++}),re},toArray:function(k){return ue(k,function(re){return re})||[]},only:function(k){if(!R(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},Mt.Component=S,Mt.Fragment=t,Mt.Profiler=o,Mt.PureComponent=L,Mt.StrictMode=s,Mt.Suspense=h,Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ce,Mt.act=oe,Mt.cloneElement=function(k,re,De){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var Q=E({},k.props),he=k.key,Se=k.ref,xe=k._owner;if(re!=null){if(re.ref!==void 0&&(Se=re.ref,xe=I.current),re.key!==void 0&&(he=""+re.key),k.type&&k.type.defaultProps)var we=k.type.defaultProps;for(Ie in re)B.call(re,Ie)&&!U.hasOwnProperty(Ie)&&(Q[Ie]=re[Ie]===void 0&&we!==void 0?we[Ie]:re[Ie])}var Ie=arguments.length-2;if(Ie===1)Q.children=De;else if(1<Ie){we=Array(Ie);for(var Je=0;Je<Ie;Je++)we[Je]=arguments[Je+2];Q.children=we}return{$$typeof:r,type:k.type,key:he,ref:Se,props:Q,_owner:xe}},Mt.createContext=function(k){return k={$$typeof:u,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:l,_context:k},k.Consumer=k},Mt.createElement=V,Mt.createFactory=function(k){var re=V.bind(null,k);return re.type=k,re},Mt.createRef=function(){return{current:null}},Mt.forwardRef=function(k){return{$$typeof:d,render:k}},Mt.isValidElement=R,Mt.lazy=function(k){return{$$typeof:x,_payload:{_status:-1,_result:k},_init:K}},Mt.memo=function(k,re){return{$$typeof:m,type:k,compare:re===void 0?null:re}},Mt.startTransition=function(k){var re=H.transition;H.transition={};try{k()}finally{H.transition=re}},Mt.unstable_act=oe,Mt.useCallback=function(k,re){return de.current.useCallback(k,re)},Mt.useContext=function(k){return de.current.useContext(k)},Mt.useDebugValue=function(){},Mt.useDeferredValue=function(k){return de.current.useDeferredValue(k)},Mt.useEffect=function(k,re){return de.current.useEffect(k,re)},Mt.useId=function(){return de.current.useId()},Mt.useImperativeHandle=function(k,re,De){return de.current.useImperativeHandle(k,re,De)},Mt.useInsertionEffect=function(k,re){return de.current.useInsertionEffect(k,re)},Mt.useLayoutEffect=function(k,re){return de.current.useLayoutEffect(k,re)},Mt.useMemo=function(k,re){return de.current.useMemo(k,re)},Mt.useReducer=function(k,re,De){return de.current.useReducer(k,re,De)},Mt.useRef=function(k){return de.current.useRef(k)},Mt.useState=function(k){return de.current.useState(k)},Mt.useSyncExternalStore=function(k,re,De){return de.current.useSyncExternalStore(k,re,De)},Mt.useTransition=function(){return de.current.useTransition()},Mt.version="18.3.1",Mt}var dm;function _f(){return dm||(dm=1,Vu.exports=__()),Vu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fm;function v_(){if(fm)return Ya;fm=1;var r=_f(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,m){var x,g={},v=null,M=null;m!==void 0&&(v=""+m),h.key!==void 0&&(v=""+h.key),h.ref!==void 0&&(M=h.ref);for(x in h)s.call(h,x)&&!l.hasOwnProperty(x)&&(g[x]=h[x]);if(d&&d.defaultProps)for(x in h=d.defaultProps,h)g[x]===void 0&&(g[x]=h[x]);return{$$typeof:e,type:d,key:v,ref:M,props:g,_owner:o.current}}return Ya.Fragment=t,Ya.jsx=u,Ya.jsxs=u,Ya}var hm;function y_(){return hm||(hm=1,Hu.exports=v_()),Hu.exports}var y=y_(),Ce=_f(),vl={},Gu={exports:{}},kn={},ju={exports:{}},Wu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pm;function S_(){return pm||(pm=1,(function(r){function e(H,ce){var oe=H.length;H.push(ce);e:for(;0<oe;){var k=oe-1>>>1,re=H[k];if(0<o(re,ce))H[k]=ce,H[oe]=re,oe=k;else break e}}function t(H){return H.length===0?null:H[0]}function s(H){if(H.length===0)return null;var ce=H[0],oe=H.pop();if(oe!==ce){H[0]=oe;e:for(var k=0,re=H.length,De=re>>>1;k<De;){var Q=2*(k+1)-1,he=H[Q],Se=Q+1,xe=H[Se];if(0>o(he,oe))Se<re&&0>o(xe,he)?(H[k]=xe,H[Se]=oe,k=Se):(H[k]=he,H[Q]=oe,k=Q);else if(Se<re&&0>o(xe,oe))H[k]=xe,H[Se]=oe,k=Se;else break e}}return ce}function o(H,ce){var oe=H.sortIndex-ce.sortIndex;return oe!==0?oe:H.id-ce.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();r.unstable_now=function(){return u.now()-d}}var h=[],m=[],x=1,g=null,v=3,M=!1,E=!1,T=!1,S=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(H){for(var ce=t(m);ce!==null;){if(ce.callback===null)s(m);else if(ce.startTime<=H)s(m),ce.sortIndex=ce.expirationTime,e(h,ce);else break;ce=t(m)}}function A(H){if(T=!1,N(H),!E)if(t(h)!==null)E=!0,K(B);else{var ce=t(m);ce!==null&&de(A,ce.startTime-H)}}function B(H,ce){E=!1,T&&(T=!1,_(V),V=-1),M=!0;var oe=v;try{for(N(ce),g=t(h);g!==null&&(!(g.expirationTime>ce)||H&&!z());){var k=g.callback;if(typeof k=="function"){g.callback=null,v=g.priorityLevel;var re=k(g.expirationTime<=ce);ce=r.unstable_now(),typeof re=="function"?g.callback=re:g===t(h)&&s(h),N(ce)}else s(h);g=t(h)}if(g!==null)var De=!0;else{var Q=t(m);Q!==null&&de(A,Q.startTime-ce),De=!1}return De}finally{g=null,v=oe,M=!1}}var I=!1,U=null,V=-1,P=5,R=-1;function z(){return!(r.unstable_now()-R<P)}function ie(){if(U!==null){var H=r.unstable_now();R=H;var ce=!0;try{ce=U(!0,H)}finally{ce?q():(I=!1,U=null)}}else I=!1}var q;if(typeof L=="function")q=function(){L(ie)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,ue=ae.port2;ae.port1.onmessage=ie,q=function(){ue.postMessage(null)}}else q=function(){S(ie,0)};function K(H){U=H,I||(I=!0,q())}function de(H,ce){V=S(function(){H(r.unstable_now())},ce)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(H){H.callback=null},r.unstable_continueExecution=function(){E||M||(E=!0,K(B))},r.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<H?Math.floor(1e3/H):5},r.unstable_getCurrentPriorityLevel=function(){return v},r.unstable_getFirstCallbackNode=function(){return t(h)},r.unstable_next=function(H){switch(v){case 1:case 2:case 3:var ce=3;break;default:ce=v}var oe=v;v=ce;try{return H()}finally{v=oe}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(H,ce){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var oe=v;v=H;try{return ce()}finally{v=oe}},r.unstable_scheduleCallback=function(H,ce,oe){var k=r.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?k+oe:k):oe=k,H){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=oe+re,H={id:x++,callback:ce,priorityLevel:H,startTime:oe,expirationTime:re,sortIndex:-1},oe>k?(H.sortIndex=oe,e(m,H),t(h)===null&&H===t(m)&&(T?(_(V),V=-1):T=!0,de(A,oe-k))):(H.sortIndex=re,e(h,H),E||M||(E=!0,K(B))),H},r.unstable_shouldYield=z,r.unstable_wrapCallback=function(H){var ce=v;return function(){var oe=v;v=ce;try{return H.apply(this,arguments)}finally{v=oe}}}})(Wu)),Wu}var mm;function M_(){return mm||(mm=1,ju.exports=S_()),ju.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gm;function E_(){if(gm)return kn;gm=1;var r=_f(),e=M_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)s.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},g={};function v(n){return h.call(g,n)?!0:h.call(x,n)?!1:m.test(n)?g[n]=!0:(x[n]=!0,!1)}function M(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,c){if(i===null||typeof i>"u"||M(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,a,c,f,p,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=p,this.removeEmptyString=w}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];S[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,L);S[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,L);S[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,L);S[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function N(n,i,a,c){var f=S.hasOwnProperty(i)?S[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,f,c)&&(a=null),c||f===null?v(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,c=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var A=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,B=Symbol.for("react.element"),I=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),R=Symbol.for("react.provider"),z=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),ue=Symbol.for("react.memo"),K=Symbol.for("react.lazy"),de=Symbol.for("react.offscreen"),H=Symbol.iterator;function ce(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var oe=Object.assign,k;function re(n){if(k===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+n}var De=!1;function Q(n,i){if(!n||De)return"";De=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(se){var c=se}Reflect.construct(n,[],i)}else{try{i.call()}catch(se){c=se}n.call(i.prototype)}else{try{throw Error()}catch(se){c=se}n()}}catch(se){if(se&&c&&typeof se.stack=="string"){for(var f=se.stack.split(`
`),p=c.stack.split(`
`),w=f.length-1,F=p.length-1;1<=w&&0<=F&&f[w]!==p[F];)F--;for(;1<=w&&0<=F;w--,F--)if(f[w]!==p[F]){if(w!==1||F!==1)do if(w--,F--,0>F||f[w]!==p[F]){var G=`
`+f[w].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=w&&0<=F);break}}}finally{De=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?re(n):""}function he(n){switch(n.tag){case 5:return re(n.type);case 16:return re("Lazy");case 13:return re("Suspense");case 19:return re("SuspenseList");case 0:case 2:case 15:return n=Q(n.type,!1),n;case 11:return n=Q(n.type.render,!1),n;case 1:return n=Q(n.type,!0),n;default:return""}}function Se(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case U:return"Fragment";case I:return"Portal";case P:return"Profiler";case V:return"StrictMode";case q:return"Suspense";case ae:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case z:return(n.displayName||"Context")+".Consumer";case R:return(n._context.displayName||"Context")+".Provider";case ie:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ue:return i=n.displayName||null,i!==null?i:Se(n.type)||"Memo";case K:i=n._payload,n=n._init;try{return Se(n(i))}catch{}}return null}function xe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(i);case 8:return i===V?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function we(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ie(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Je(n){var i=Ie(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,p=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(w){c=""+w,p.call(this,w)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(w){c=""+w},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Et(n){n._valueTracker||(n._valueTracker=Je(n))}function ge(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Ie(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function ze(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function j(n,i){var a=i.checked;return oe({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function wt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=we(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function tt(n,i){i=i.checked,i!=null&&N(n,"checked",i,!1)}function at(n,i){tt(n,i);var a=we(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?yt(n,i.type,a):i.hasOwnProperty("defaultValue")&&yt(n,i.type,we(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ke(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function yt(n,i,a){(i!=="number"||ze(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var je=Array.isArray;function D(n,i,a,c){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&c&&(n[a].defaultSelected=!0)}else{for(a=""+we(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function C(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return oe({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function te(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(je(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:we(a)}}function me(n,i){var a=we(i.value),c=we(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function _e(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function We(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ne,Ue=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ne=Ne||document.createElement("div"),Ne.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ne.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ht(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ke=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(n){ke.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Me[i]=Me[n]})});function qe(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Me.hasOwnProperty(n)&&Me[n]?(""+i).trim():i+"px"}function nt(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,f=qe(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,f):n[a]=f}}var Oe=oe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pt(n,i){if(i){if(Oe[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function st(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _t=null;function X(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Re=null,le=null,fe=null;function Pe(n){if(n=La(n)){if(typeof Re!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Io(i),Re(n.stateNode,n.type,i))}}function Le(n){le?fe?fe.push(n):fe=[n]:le=n}function ot(){if(le){var n=le,i=fe;if(fe=le=null,Pe(n),i)for(n=0;n<i.length;n++)Pe(i[n])}}function It(n,i){return n(i)}function $t(){}var St=!1;function Kt(n,i,a){if(St)return n(i,a);St=!0;try{return It(n,i,a)}finally{St=!1,(le!==null||fe!==null)&&($t(),ot())}}function ln(n,i){var a=n.stateNode;if(a===null)return null;var c=Io(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Oi=!1;if(d)try{var di={};Object.defineProperty(di,"passive",{get:function(){Oi=!0}}),window.addEventListener("test",di,di),window.removeEventListener("test",di,di)}catch{Oi=!1}function Kn(n,i,a,c,f,p,w,F,G){var se=Array.prototype.slice.call(arguments,3);try{i.apply(a,se)}catch(ye){this.onError(ye)}}var Zn=!1,Ri=null,fi=!1,hi=null,ms={onError:function(n){Zn=!0,Ri=n}};function lr(n,i,a,c,f,p,w,F,G){Zn=!1,Ri=null,Kn.apply(ms,arguments)}function gs(n,i,a,c,f,p,w,F,G){if(lr.apply(this,arguments),Zn){if(Zn){var se=Ri;Zn=!1,Ri=null}else throw Error(t(198));fi||(fi=!0,hi=se)}}function Qn(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function xs(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function zr(n){if(Qn(n)!==n)throw Error(t(188))}function ga(n){var i=n.alternate;if(!i){if(i=Qn(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var f=a.return;if(f===null)break;var p=f.alternate;if(p===null){if(c=f.return,c!==null){a=c;continue}break}if(f.child===p.child){for(p=f.child;p;){if(p===a)return zr(f),n;if(p===c)return zr(f),i;p=p.sibling}throw Error(t(188))}if(a.return!==c.return)a=f,c=p;else{for(var w=!1,F=f.child;F;){if(F===a){w=!0,a=f,c=p;break}if(F===c){w=!0,c=f,a=p;break}F=F.sibling}if(!w){for(F=p.child;F;){if(F===a){w=!0,a=p,c=f;break}if(F===c){w=!0,c=p,a=f;break}F=F.sibling}if(!w)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function b(n){return n=ga(n),n!==null?O(n):null}function O(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=O(n);if(i!==null)return i;n=n.sibling}return null}var $=e.unstable_scheduleCallback,ne=e.unstable_cancelCallback,Y=e.unstable_shouldYield,Te=e.unstable_requestPaint,Ee=e.unstable_now,Xe=e.unstable_getCurrentPriorityLevel,Ve=e.unstable_ImmediatePriority,lt=e.unstable_UserBlockingPriority,dt=e.unstable_NormalPriority,Ze=e.unstable_LowPriority,Ct=e.unstable_IdlePriority,Lt=null,bt=null;function xn(n){if(bt&&typeof bt.onCommitFiberRoot=="function")try{bt.onCommitFiberRoot(Lt,n,void 0,(n.current.flags&128)===128)}catch{}}var mt=Math.clz32?Math.clz32:Nt,et=Math.log,pi=Math.LN2;function Nt(n){return n>>>=0,n===0?32:31-(et(n)/pi|0)|0}var _n=64,mi=4194304;function tn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Pi(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,f=n.suspendedLanes,p=n.pingedLanes,w=a&268435455;if(w!==0){var F=w&~f;F!==0?c=tn(F):(p&=w,p!==0&&(c=tn(p)))}else w=a&~f,w!==0?c=tn(w):p!==0&&(c=tn(p));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,p=i&-i,f>=p||f===16&&(p&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-mt(i),f=1<<a,c|=n[a],i&=~f;return c}function Ot(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,p=n.pendingLanes;0<p;){var w=31-mt(p),F=1<<w,G=f[w];G===-1?((F&a)===0||(F&c)!==0)&&(f[w]=Ot(F,i)):G<=i&&(n.expiredLanes|=F),p&=~F}}function zi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function An(){var n=_n;return _n<<=1,(_n&4194240)===0&&(_n=64),n}function ei(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Nn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-mt(i),n[i]=a}function _o(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-mt(a),p=1<<f;i[f]=0,c[f]=-1,n[f]=-1,a&=~p}}function uc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-mt(a),f=1<<c;f&i|n[c]&i&&(n[c]|=i),a&=~f}}var Ft=0;function Vf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Gf,dc,jf,Wf,Xf,fc=!1,vo=[],cr=null,ur=null,dr=null,xa=new Map,_a=new Map,fr=[],z0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function $f(n,i){switch(n){case"focusin":case"focusout":cr=null;break;case"dragenter":case"dragleave":ur=null;break;case"mouseover":case"mouseout":dr=null;break;case"pointerover":case"pointerout":xa.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":_a.delete(i.pointerId)}}function va(n,i,a,c,f,p){return n===null||n.nativeEvent!==p?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:p,targetContainers:[f]},i!==null&&(i=La(i),i!==null&&dc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function H0(n,i,a,c,f){switch(i){case"focusin":return cr=va(cr,n,i,a,c,f),!0;case"dragenter":return ur=va(ur,n,i,a,c,f),!0;case"mouseover":return dr=va(dr,n,i,a,c,f),!0;case"pointerover":var p=f.pointerId;return xa.set(p,va(xa.get(p)||null,n,i,a,c,f)),!0;case"gotpointercapture":return p=f.pointerId,_a.set(p,va(_a.get(p)||null,n,i,a,c,f)),!0}return!1}function Yf(n){var i=Hr(n.target);if(i!==null){var a=Qn(i);if(a!==null){if(i=a.tag,i===13){if(i=xs(a),i!==null){n.blockedOn=i,Xf(n.priority,function(){jf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function yo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=pc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);_t=c,a.target.dispatchEvent(c),_t=null}else return i=La(a),i!==null&&dc(i),n.blockedOn=a,!1;i.shift()}return!0}function qf(n,i,a){yo(n)&&a.delete(i)}function V0(){fc=!1,cr!==null&&yo(cr)&&(cr=null),ur!==null&&yo(ur)&&(ur=null),dr!==null&&yo(dr)&&(dr=null),xa.forEach(qf),_a.forEach(qf)}function ya(n,i){n.blockedOn===i&&(n.blockedOn=null,fc||(fc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,V0)))}function Sa(n){function i(f){return ya(f,n)}if(0<vo.length){ya(vo[0],n);for(var a=1;a<vo.length;a++){var c=vo[a];c.blockedOn===n&&(c.blockedOn=null)}}for(cr!==null&&ya(cr,n),ur!==null&&ya(ur,n),dr!==null&&ya(dr,n),xa.forEach(i),_a.forEach(i),a=0;a<fr.length;a++)c=fr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<fr.length&&(a=fr[0],a.blockedOn===null);)Yf(a),a.blockedOn===null&&fr.shift()}var _s=A.ReactCurrentBatchConfig,So=!0;function G0(n,i,a,c){var f=Ft,p=_s.transition;_s.transition=null;try{Ft=1,hc(n,i,a,c)}finally{Ft=f,_s.transition=p}}function j0(n,i,a,c){var f=Ft,p=_s.transition;_s.transition=null;try{Ft=4,hc(n,i,a,c)}finally{Ft=f,_s.transition=p}}function hc(n,i,a,c){if(So){var f=pc(n,i,a,c);if(f===null)Nc(n,i,c,Mo,a),$f(n,c);else if(H0(f,n,i,a,c))c.stopPropagation();else if($f(n,c),i&4&&-1<z0.indexOf(n)){for(;f!==null;){var p=La(f);if(p!==null&&Gf(p),p=pc(n,i,a,c),p===null&&Nc(n,i,c,Mo,a),p===f)break;f=p}f!==null&&c.stopPropagation()}else Nc(n,i,c,null,a)}}var Mo=null;function pc(n,i,a,c){if(Mo=null,n=X(c),n=Hr(n),n!==null)if(i=Qn(n),i===null)n=null;else if(a=i.tag,a===13){if(n=xs(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Mo=n,null}function Kf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xe()){case Ve:return 1;case lt:return 4;case dt:case Ze:return 16;case Ct:return 536870912;default:return 16}default:return 16}}var hr=null,mc=null,Eo=null;function Zf(){if(Eo)return Eo;var n,i=mc,a=i.length,c,f="value"in hr?hr.value:hr.textContent,p=f.length;for(n=0;n<a&&i[n]===f[n];n++);var w=a-n;for(c=1;c<=w&&i[a-c]===f[p-c];c++);return Eo=f.slice(n,1<c?1-c:void 0)}function wo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function To(){return!0}function Qf(){return!1}function Vn(n){function i(a,c,f,p,w){this._reactName=a,this._targetInst=f,this.type=c,this.nativeEvent=p,this.target=w,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(a=n[F],this[F]=a?a(p):p[F]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?To:Qf,this.isPropagationStopped=Qf,this}return oe(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=To)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=To)},persist:function(){},isPersistent:To}),i}var vs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gc=Vn(vs),Ma=oe({},vs,{view:0,detail:0}),W0=Vn(Ma),xc,_c,Ea,bo=oe({},Ma,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:yc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ea&&(Ea&&n.type==="mousemove"?(xc=n.screenX-Ea.screenX,_c=n.screenY-Ea.screenY):_c=xc=0,Ea=n),xc)},movementY:function(n){return"movementY"in n?n.movementY:_c}}),Jf=Vn(bo),X0=oe({},bo,{dataTransfer:0}),$0=Vn(X0),Y0=oe({},Ma,{relatedTarget:0}),vc=Vn(Y0),q0=oe({},vs,{animationName:0,elapsedTime:0,pseudoElement:0}),K0=Vn(q0),Z0=oe({},vs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Q0=Vn(Z0),J0=oe({},vs,{data:0}),eh=Vn(J0),ex={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},tx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},nx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ix(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=nx[n])?!!i[n]:!1}function yc(){return ix}var rx=oe({},Ma,{key:function(n){if(n.key){var i=ex[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=wo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?tx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:yc,charCode:function(n){return n.type==="keypress"?wo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?wo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),sx=Vn(rx),ax=oe({},bo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),th=Vn(ax),ox=oe({},Ma,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:yc}),lx=Vn(ox),cx=oe({},vs,{propertyName:0,elapsedTime:0,pseudoElement:0}),ux=Vn(cx),dx=oe({},bo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),fx=Vn(dx),hx=[9,13,27,32],Sc=d&&"CompositionEvent"in window,wa=null;d&&"documentMode"in document&&(wa=document.documentMode);var px=d&&"TextEvent"in window&&!wa,nh=d&&(!Sc||wa&&8<wa&&11>=wa),ih=" ",rh=!1;function sh(n,i){switch(n){case"keyup":return hx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ah(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ys=!1;function mx(n,i){switch(n){case"compositionend":return ah(i);case"keypress":return i.which!==32?null:(rh=!0,ih);case"textInput":return n=i.data,n===ih&&rh?null:n;default:return null}}function gx(n,i){if(ys)return n==="compositionend"||!Sc&&sh(n,i)?(n=Zf(),Eo=mc=hr=null,ys=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return nh&&i.locale!=="ko"?null:i.data;default:return null}}var xx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function oh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!xx[n.type]:i==="textarea"}function lh(n,i,a,c){Le(c),i=No(i,"onChange"),0<i.length&&(a=new gc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Ta=null,ba=null;function _x(n){bh(n,0)}function Ao(n){var i=Ts(n);if(ge(i))return n}function vx(n,i){if(n==="change")return i}var ch=!1;if(d){var Mc;if(d){var Ec="oninput"in document;if(!Ec){var uh=document.createElement("div");uh.setAttribute("oninput","return;"),Ec=typeof uh.oninput=="function"}Mc=Ec}else Mc=!1;ch=Mc&&(!document.documentMode||9<document.documentMode)}function dh(){Ta&&(Ta.detachEvent("onpropertychange",fh),ba=Ta=null)}function fh(n){if(n.propertyName==="value"&&Ao(ba)){var i=[];lh(i,ba,n,X(n)),Kt(_x,i)}}function yx(n,i,a){n==="focusin"?(dh(),Ta=i,ba=a,Ta.attachEvent("onpropertychange",fh)):n==="focusout"&&dh()}function Sx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ao(ba)}function Mx(n,i){if(n==="click")return Ao(i)}function Ex(n,i){if(n==="input"||n==="change")return Ao(i)}function wx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var gi=typeof Object.is=="function"?Object.is:wx;function Aa(n,i){if(gi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var f=a[c];if(!h.call(i,f)||!gi(n[f],i[f]))return!1}return!0}function hh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function ph(n,i){var a=hh(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=hh(a)}}function mh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?mh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function gh(){for(var n=window,i=ze();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=ze(n.document)}return i}function wc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Tx(n){var i=gh(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&mh(a.ownerDocument.documentElement,a)){if(c!==null&&wc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,p=Math.min(c.start,f);c=c.end===void 0?p:Math.min(c.end,f),!n.extend&&p>c&&(f=c,c=p,p=f),f=ph(a,p);var w=ph(a,c);f&&w&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==w.node||n.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),p>c?(n.addRange(i),n.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var bx=d&&"documentMode"in document&&11>=document.documentMode,Ss=null,Tc=null,Ca=null,bc=!1;function xh(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;bc||Ss==null||Ss!==ze(c)||(c=Ss,"selectionStart"in c&&wc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ca&&Aa(Ca,c)||(Ca=c,c=No(Tc,"onSelect"),0<c.length&&(i=new gc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Ss)))}function Co(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Ms={animationend:Co("Animation","AnimationEnd"),animationiteration:Co("Animation","AnimationIteration"),animationstart:Co("Animation","AnimationStart"),transitionend:Co("Transition","TransitionEnd")},Ac={},_h={};d&&(_h=document.createElement("div").style,"AnimationEvent"in window||(delete Ms.animationend.animation,delete Ms.animationiteration.animation,delete Ms.animationstart.animation),"TransitionEvent"in window||delete Ms.transitionend.transition);function Ro(n){if(Ac[n])return Ac[n];if(!Ms[n])return n;var i=Ms[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in _h)return Ac[n]=i[a];return n}var vh=Ro("animationend"),yh=Ro("animationiteration"),Sh=Ro("animationstart"),Mh=Ro("transitionend"),Eh=new Map,wh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function pr(n,i){Eh.set(n,i),l(i,[n])}for(var Cc=0;Cc<wh.length;Cc++){var Rc=wh[Cc],Ax=Rc.toLowerCase(),Cx=Rc[0].toUpperCase()+Rc.slice(1);pr(Ax,"on"+Cx)}pr(vh,"onAnimationEnd"),pr(yh,"onAnimationIteration"),pr(Sh,"onAnimationStart"),pr("dblclick","onDoubleClick"),pr("focusin","onFocus"),pr("focusout","onBlur"),pr(Mh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ra="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Rx=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ra));function Th(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,gs(c,i,void 0,n),n.currentTarget=null}function bh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],f=c.event;c=c.listeners;e:{var p=void 0;if(i)for(var w=c.length-1;0<=w;w--){var F=c[w],G=F.instance,se=F.currentTarget;if(F=F.listener,G!==p&&f.isPropagationStopped())break e;Th(f,F,se),p=G}else for(w=0;w<c.length;w++){if(F=c[w],G=F.instance,se=F.currentTarget,F=F.listener,G!==p&&f.isPropagationStopped())break e;Th(f,F,se),p=G}}}if(fi)throw n=hi,fi=!1,hi=null,n}function Ht(n,i){var a=i[kc];a===void 0&&(a=i[kc]=new Set);var c=n+"__bubble";a.has(c)||(Ah(i,n,2,!1),a.add(c))}function Pc(n,i,a){var c=0;i&&(c|=4),Ah(a,n,c,i)}var Po="_reactListening"+Math.random().toString(36).slice(2);function Pa(n){if(!n[Po]){n[Po]=!0,s.forEach(function(a){a!=="selectionchange"&&(Rx.has(a)||Pc(a,!1,n),Pc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Po]||(i[Po]=!0,Pc("selectionchange",!1,i))}}function Ah(n,i,a,c){switch(Kf(i)){case 1:var f=G0;break;case 4:f=j0;break;default:f=hc}a=f.bind(null,i,a,n),f=void 0,!Oi||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function Nc(n,i,a,c,f){var p=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var w=c.tag;if(w===3||w===4){var F=c.stateNode.containerInfo;if(F===f||F.nodeType===8&&F.parentNode===f)break;if(w===4)for(w=c.return;w!==null;){var G=w.tag;if((G===3||G===4)&&(G=w.stateNode.containerInfo,G===f||G.nodeType===8&&G.parentNode===f))return;w=w.return}for(;F!==null;){if(w=Hr(F),w===null)return;if(G=w.tag,G===5||G===6){c=p=w;continue e}F=F.parentNode}}c=c.return}Kt(function(){var se=p,ye=X(a),be=[];e:{var ve=Eh.get(n);if(ve!==void 0){var Be=gc,Ge=n;switch(n){case"keypress":if(wo(a)===0)break e;case"keydown":case"keyup":Be=sx;break;case"focusin":Ge="focus",Be=vc;break;case"focusout":Ge="blur",Be=vc;break;case"beforeblur":case"afterblur":Be=vc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Be=Jf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Be=$0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Be=lx;break;case vh:case yh:case Sh:Be=K0;break;case Mh:Be=ux;break;case"scroll":Be=W0;break;case"wheel":Be=fx;break;case"copy":case"cut":case"paste":Be=Q0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Be=th}var $e=(i&4)!==0,Zt=!$e&&n==="scroll",Z=$e?ve!==null?ve+"Capture":null:ve;$e=[];for(var W=se,ee;W!==null;){ee=W;var Ae=ee.stateNode;if(ee.tag===5&&Ae!==null&&(ee=Ae,Z!==null&&(Ae=ln(W,Z),Ae!=null&&$e.push(Na(W,Ae,ee)))),Zt)break;W=W.return}0<$e.length&&(ve=new Be(ve,Ge,null,a,ye),be.push({event:ve,listeners:$e}))}}if((i&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",Be=n==="mouseout"||n==="pointerout",ve&&a!==_t&&(Ge=a.relatedTarget||a.fromElement)&&(Hr(Ge)||Ge[Hi]))break e;if((Be||ve)&&(ve=ye.window===ye?ye:(ve=ye.ownerDocument)?ve.defaultView||ve.parentWindow:window,Be?(Ge=a.relatedTarget||a.toElement,Be=se,Ge=Ge?Hr(Ge):null,Ge!==null&&(Zt=Qn(Ge),Ge!==Zt||Ge.tag!==5&&Ge.tag!==6)&&(Ge=null)):(Be=null,Ge=se),Be!==Ge)){if($e=Jf,Ae="onMouseLeave",Z="onMouseEnter",W="mouse",(n==="pointerout"||n==="pointerover")&&($e=th,Ae="onPointerLeave",Z="onPointerEnter",W="pointer"),Zt=Be==null?ve:Ts(Be),ee=Ge==null?ve:Ts(Ge),ve=new $e(Ae,W+"leave",Be,a,ye),ve.target=Zt,ve.relatedTarget=ee,Ae=null,Hr(ye)===se&&($e=new $e(Z,W+"enter",Ge,a,ye),$e.target=ee,$e.relatedTarget=Zt,Ae=$e),Zt=Ae,Be&&Ge)t:{for($e=Be,Z=Ge,W=0,ee=$e;ee;ee=Es(ee))W++;for(ee=0,Ae=Z;Ae;Ae=Es(Ae))ee++;for(;0<W-ee;)$e=Es($e),W--;for(;0<ee-W;)Z=Es(Z),ee--;for(;W--;){if($e===Z||Z!==null&&$e===Z.alternate)break t;$e=Es($e),Z=Es(Z)}$e=null}else $e=null;Be!==null&&Ch(be,ve,Be,$e,!1),Ge!==null&&Zt!==null&&Ch(be,Zt,Ge,$e,!0)}}e:{if(ve=se?Ts(se):window,Be=ve.nodeName&&ve.nodeName.toLowerCase(),Be==="select"||Be==="input"&&ve.type==="file")var Qe=vx;else if(oh(ve))if(ch)Qe=Ex;else{Qe=Sx;var it=yx}else(Be=ve.nodeName)&&Be.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&(Qe=Mx);if(Qe&&(Qe=Qe(n,se))){lh(be,Qe,a,ye);break e}it&&it(n,ve,se),n==="focusout"&&(it=ve._wrapperState)&&it.controlled&&ve.type==="number"&&yt(ve,"number",ve.value)}switch(it=se?Ts(se):window,n){case"focusin":(oh(it)||it.contentEditable==="true")&&(Ss=it,Tc=se,Ca=null);break;case"focusout":Ca=Tc=Ss=null;break;case"mousedown":bc=!0;break;case"contextmenu":case"mouseup":case"dragend":bc=!1,xh(be,a,ye);break;case"selectionchange":if(bx)break;case"keydown":case"keyup":xh(be,a,ye)}var rt;if(Sc)e:{switch(n){case"compositionstart":var ct="onCompositionStart";break e;case"compositionend":ct="onCompositionEnd";break e;case"compositionupdate":ct="onCompositionUpdate";break e}ct=void 0}else ys?sh(n,a)&&(ct="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ct="onCompositionStart");ct&&(nh&&a.locale!=="ko"&&(ys||ct!=="onCompositionStart"?ct==="onCompositionEnd"&&ys&&(rt=Zf()):(hr=ye,mc="value"in hr?hr.value:hr.textContent,ys=!0)),it=No(se,ct),0<it.length&&(ct=new eh(ct,n,null,a,ye),be.push({event:ct,listeners:it}),rt?ct.data=rt:(rt=ah(a),rt!==null&&(ct.data=rt)))),(rt=px?mx(n,a):gx(n,a))&&(se=No(se,"onBeforeInput"),0<se.length&&(ye=new eh("onBeforeInput","beforeinput",null,a,ye),be.push({event:ye,listeners:se}),ye.data=rt))}bh(be,i)})}function Na(n,i,a){return{instance:n,listener:i,currentTarget:a}}function No(n,i){for(var a=i+"Capture",c=[];n!==null;){var f=n,p=f.stateNode;f.tag===5&&p!==null&&(f=p,p=ln(n,a),p!=null&&c.unshift(Na(n,p,f)),p=ln(n,i),p!=null&&c.push(Na(n,p,f))),n=n.return}return c}function Es(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Ch(n,i,a,c,f){for(var p=i._reactName,w=[];a!==null&&a!==c;){var F=a,G=F.alternate,se=F.stateNode;if(G!==null&&G===c)break;F.tag===5&&se!==null&&(F=se,f?(G=ln(a,p),G!=null&&w.unshift(Na(a,G,F))):f||(G=ln(a,p),G!=null&&w.push(Na(a,G,F)))),a=a.return}w.length!==0&&n.push({event:i,listeners:w})}var Px=/\r\n?/g,Nx=/\u0000|\uFFFD/g;function Rh(n){return(typeof n=="string"?n:""+n).replace(Px,`
`).replace(Nx,"")}function Do(n,i,a){if(i=Rh(i),Rh(n)!==i&&a)throw Error(t(425))}function Lo(){}var Dc=null,Lc=null;function Ic(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Fc=typeof setTimeout=="function"?setTimeout:void 0,Dx=typeof clearTimeout=="function"?clearTimeout:void 0,Ph=typeof Promise=="function"?Promise:void 0,Lx=typeof queueMicrotask=="function"?queueMicrotask:typeof Ph<"u"?function(n){return Ph.resolve(null).then(n).catch(Ix)}:Fc;function Ix(n){setTimeout(function(){throw n})}function Uc(n,i){var a=i,c=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(c===0){n.removeChild(f),Sa(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=f}while(a);Sa(i)}function mr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Nh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var ws=Math.random().toString(36).slice(2),Ni="__reactFiber$"+ws,Da="__reactProps$"+ws,Hi="__reactContainer$"+ws,kc="__reactEvents$"+ws,Fx="__reactListeners$"+ws,Ux="__reactHandles$"+ws;function Hr(n){var i=n[Ni];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Hi]||a[Ni]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Nh(n);n!==null;){if(a=n[Ni])return a;n=Nh(n)}return i}n=a,a=n.parentNode}return null}function La(n){return n=n[Ni]||n[Hi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ts(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Io(n){return n[Da]||null}var Bc=[],bs=-1;function gr(n){return{current:n}}function Vt(n){0>bs||(n.current=Bc[bs],Bc[bs]=null,bs--)}function zt(n,i){bs++,Bc[bs]=n.current,n.current=i}var xr={},vn=gr(xr),Dn=gr(!1),Vr=xr;function As(n,i){var a=n.type.contextTypes;if(!a)return xr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},p;for(p in a)f[p]=i[p];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Ln(n){return n=n.childContextTypes,n!=null}function Fo(){Vt(Dn),Vt(vn)}function Dh(n,i,a){if(vn.current!==xr)throw Error(t(168));zt(vn,i),zt(Dn,a)}function Lh(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,xe(n)||"Unknown",f));return oe({},a,c)}function Uo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||xr,Vr=vn.current,zt(vn,n),zt(Dn,Dn.current),!0}function Ih(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Lh(n,i,Vr),c.__reactInternalMemoizedMergedChildContext=n,Vt(Dn),Vt(vn),zt(vn,n)):Vt(Dn),zt(Dn,a)}var Vi=null,ko=!1,Oc=!1;function Fh(n){Vi===null?Vi=[n]:Vi.push(n)}function kx(n){ko=!0,Fh(n)}function _r(){if(!Oc&&Vi!==null){Oc=!0;var n=0,i=Ft;try{var a=Vi;for(Ft=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Vi=null,ko=!1}catch(f){throw Vi!==null&&(Vi=Vi.slice(n+1)),$(Ve,_r),f}finally{Ft=i,Oc=!1}}return null}var Cs=[],Rs=0,Bo=null,Oo=0,ti=[],ni=0,Gr=null,Gi=1,ji="";function jr(n,i){Cs[Rs++]=Oo,Cs[Rs++]=Bo,Bo=n,Oo=i}function Uh(n,i,a){ti[ni++]=Gi,ti[ni++]=ji,ti[ni++]=Gr,Gr=n;var c=Gi;n=ji;var f=32-mt(c)-1;c&=~(1<<f),a+=1;var p=32-mt(i)+f;if(30<p){var w=f-f%5;p=(c&(1<<w)-1).toString(32),c>>=w,f-=w,Gi=1<<32-mt(i)+f|a<<f|c,ji=p+n}else Gi=1<<p|a<<f|c,ji=n}function zc(n){n.return!==null&&(jr(n,1),Uh(n,1,0))}function Hc(n){for(;n===Bo;)Bo=Cs[--Rs],Cs[Rs]=null,Oo=Cs[--Rs],Cs[Rs]=null;for(;n===Gr;)Gr=ti[--ni],ti[ni]=null,ji=ti[--ni],ti[ni]=null,Gi=ti[--ni],ti[ni]=null}var Gn=null,jn=null,Gt=!1,xi=null;function kh(n,i){var a=ai(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Bh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Gn=n,jn=mr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Gn=n,jn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Gr!==null?{id:Gi,overflow:ji}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ai(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Gn=n,jn=null,!0):!1;default:return!1}}function Vc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Gc(n){if(Gt){var i=jn;if(i){var a=i;if(!Bh(n,i)){if(Vc(n))throw Error(t(418));i=mr(a.nextSibling);var c=Gn;i&&Bh(n,i)?kh(c,a):(n.flags=n.flags&-4097|2,Gt=!1,Gn=n)}}else{if(Vc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Gt=!1,Gn=n}}}function Oh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Gn=n}function zo(n){if(n!==Gn)return!1;if(!Gt)return Oh(n),Gt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Ic(n.type,n.memoizedProps)),i&&(i=jn)){if(Vc(n))throw zh(),Error(t(418));for(;i;)kh(n,i),i=mr(i.nextSibling)}if(Oh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){jn=mr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}jn=null}}else jn=Gn?mr(n.stateNode.nextSibling):null;return!0}function zh(){for(var n=jn;n;)n=mr(n.nextSibling)}function Ps(){jn=Gn=null,Gt=!1}function jc(n){xi===null?xi=[n]:xi.push(n)}var Bx=A.ReactCurrentBatchConfig;function Ia(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var f=c,p=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(w){var F=f.refs;w===null?delete F[p]:F[p]=w},i._stringRef=p,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Ho(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Hh(n){var i=n._init;return i(n._payload)}function Vh(n){function i(Z,W){if(n){var ee=Z.deletions;ee===null?(Z.deletions=[W],Z.flags|=16):ee.push(W)}}function a(Z,W){if(!n)return null;for(;W!==null;)i(Z,W),W=W.sibling;return null}function c(Z,W){for(Z=new Map;W!==null;)W.key!==null?Z.set(W.key,W):Z.set(W.index,W),W=W.sibling;return Z}function f(Z,W){return Z=br(Z,W),Z.index=0,Z.sibling=null,Z}function p(Z,W,ee){return Z.index=ee,n?(ee=Z.alternate,ee!==null?(ee=ee.index,ee<W?(Z.flags|=2,W):ee):(Z.flags|=2,W)):(Z.flags|=1048576,W)}function w(Z){return n&&Z.alternate===null&&(Z.flags|=2),Z}function F(Z,W,ee,Ae){return W===null||W.tag!==6?(W=Fu(ee,Z.mode,Ae),W.return=Z,W):(W=f(W,ee),W.return=Z,W)}function G(Z,W,ee,Ae){var Qe=ee.type;return Qe===U?ye(Z,W,ee.props.children,Ae,ee.key):W!==null&&(W.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===K&&Hh(Qe)===W.type)?(Ae=f(W,ee.props),Ae.ref=Ia(Z,W,ee),Ae.return=Z,Ae):(Ae=dl(ee.type,ee.key,ee.props,null,Z.mode,Ae),Ae.ref=Ia(Z,W,ee),Ae.return=Z,Ae)}function se(Z,W,ee,Ae){return W===null||W.tag!==4||W.stateNode.containerInfo!==ee.containerInfo||W.stateNode.implementation!==ee.implementation?(W=Uu(ee,Z.mode,Ae),W.return=Z,W):(W=f(W,ee.children||[]),W.return=Z,W)}function ye(Z,W,ee,Ae,Qe){return W===null||W.tag!==7?(W=Qr(ee,Z.mode,Ae,Qe),W.return=Z,W):(W=f(W,ee),W.return=Z,W)}function be(Z,W,ee){if(typeof W=="string"&&W!==""||typeof W=="number")return W=Fu(""+W,Z.mode,ee),W.return=Z,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case B:return ee=dl(W.type,W.key,W.props,null,Z.mode,ee),ee.ref=Ia(Z,null,W),ee.return=Z,ee;case I:return W=Uu(W,Z.mode,ee),W.return=Z,W;case K:var Ae=W._init;return be(Z,Ae(W._payload),ee)}if(je(W)||ce(W))return W=Qr(W,Z.mode,ee,null),W.return=Z,W;Ho(Z,W)}return null}function ve(Z,W,ee,Ae){var Qe=W!==null?W.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return Qe!==null?null:F(Z,W,""+ee,Ae);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case B:return ee.key===Qe?G(Z,W,ee,Ae):null;case I:return ee.key===Qe?se(Z,W,ee,Ae):null;case K:return Qe=ee._init,ve(Z,W,Qe(ee._payload),Ae)}if(je(ee)||ce(ee))return Qe!==null?null:ye(Z,W,ee,Ae,null);Ho(Z,ee)}return null}function Be(Z,W,ee,Ae,Qe){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return Z=Z.get(ee)||null,F(W,Z,""+Ae,Qe);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case B:return Z=Z.get(Ae.key===null?ee:Ae.key)||null,G(W,Z,Ae,Qe);case I:return Z=Z.get(Ae.key===null?ee:Ae.key)||null,se(W,Z,Ae,Qe);case K:var it=Ae._init;return Be(Z,W,ee,it(Ae._payload),Qe)}if(je(Ae)||ce(Ae))return Z=Z.get(ee)||null,ye(W,Z,Ae,Qe,null);Ho(W,Ae)}return null}function Ge(Z,W,ee,Ae){for(var Qe=null,it=null,rt=W,ct=W=0,dn=null;rt!==null&&ct<ee.length;ct++){rt.index>ct?(dn=rt,rt=null):dn=rt.sibling;var Dt=ve(Z,rt,ee[ct],Ae);if(Dt===null){rt===null&&(rt=dn);break}n&&rt&&Dt.alternate===null&&i(Z,rt),W=p(Dt,W,ct),it===null?Qe=Dt:it.sibling=Dt,it=Dt,rt=dn}if(ct===ee.length)return a(Z,rt),Gt&&jr(Z,ct),Qe;if(rt===null){for(;ct<ee.length;ct++)rt=be(Z,ee[ct],Ae),rt!==null&&(W=p(rt,W,ct),it===null?Qe=rt:it.sibling=rt,it=rt);return Gt&&jr(Z,ct),Qe}for(rt=c(Z,rt);ct<ee.length;ct++)dn=Be(rt,Z,ct,ee[ct],Ae),dn!==null&&(n&&dn.alternate!==null&&rt.delete(dn.key===null?ct:dn.key),W=p(dn,W,ct),it===null?Qe=dn:it.sibling=dn,it=dn);return n&&rt.forEach(function(Ar){return i(Z,Ar)}),Gt&&jr(Z,ct),Qe}function $e(Z,W,ee,Ae){var Qe=ce(ee);if(typeof Qe!="function")throw Error(t(150));if(ee=Qe.call(ee),ee==null)throw Error(t(151));for(var it=Qe=null,rt=W,ct=W=0,dn=null,Dt=ee.next();rt!==null&&!Dt.done;ct++,Dt=ee.next()){rt.index>ct?(dn=rt,rt=null):dn=rt.sibling;var Ar=ve(Z,rt,Dt.value,Ae);if(Ar===null){rt===null&&(rt=dn);break}n&&rt&&Ar.alternate===null&&i(Z,rt),W=p(Ar,W,ct),it===null?Qe=Ar:it.sibling=Ar,it=Ar,rt=dn}if(Dt.done)return a(Z,rt),Gt&&jr(Z,ct),Qe;if(rt===null){for(;!Dt.done;ct++,Dt=ee.next())Dt=be(Z,Dt.value,Ae),Dt!==null&&(W=p(Dt,W,ct),it===null?Qe=Dt:it.sibling=Dt,it=Dt);return Gt&&jr(Z,ct),Qe}for(rt=c(Z,rt);!Dt.done;ct++,Dt=ee.next())Dt=Be(rt,Z,ct,Dt.value,Ae),Dt!==null&&(n&&Dt.alternate!==null&&rt.delete(Dt.key===null?ct:Dt.key),W=p(Dt,W,ct),it===null?Qe=Dt:it.sibling=Dt,it=Dt);return n&&rt.forEach(function(x_){return i(Z,x_)}),Gt&&jr(Z,ct),Qe}function Zt(Z,W,ee,Ae){if(typeof ee=="object"&&ee!==null&&ee.type===U&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case B:e:{for(var Qe=ee.key,it=W;it!==null;){if(it.key===Qe){if(Qe=ee.type,Qe===U){if(it.tag===7){a(Z,it.sibling),W=f(it,ee.props.children),W.return=Z,Z=W;break e}}else if(it.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===K&&Hh(Qe)===it.type){a(Z,it.sibling),W=f(it,ee.props),W.ref=Ia(Z,it,ee),W.return=Z,Z=W;break e}a(Z,it);break}else i(Z,it);it=it.sibling}ee.type===U?(W=Qr(ee.props.children,Z.mode,Ae,ee.key),W.return=Z,Z=W):(Ae=dl(ee.type,ee.key,ee.props,null,Z.mode,Ae),Ae.ref=Ia(Z,W,ee),Ae.return=Z,Z=Ae)}return w(Z);case I:e:{for(it=ee.key;W!==null;){if(W.key===it)if(W.tag===4&&W.stateNode.containerInfo===ee.containerInfo&&W.stateNode.implementation===ee.implementation){a(Z,W.sibling),W=f(W,ee.children||[]),W.return=Z,Z=W;break e}else{a(Z,W);break}else i(Z,W);W=W.sibling}W=Uu(ee,Z.mode,Ae),W.return=Z,Z=W}return w(Z);case K:return it=ee._init,Zt(Z,W,it(ee._payload),Ae)}if(je(ee))return Ge(Z,W,ee,Ae);if(ce(ee))return $e(Z,W,ee,Ae);Ho(Z,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,W!==null&&W.tag===6?(a(Z,W.sibling),W=f(W,ee),W.return=Z,Z=W):(a(Z,W),W=Fu(ee,Z.mode,Ae),W.return=Z,Z=W),w(Z)):a(Z,W)}return Zt}var Ns=Vh(!0),Gh=Vh(!1),Vo=gr(null),Go=null,Ds=null,Wc=null;function Xc(){Wc=Ds=Go=null}function $c(n){var i=Vo.current;Vt(Vo),n._currentValue=i}function Yc(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Ls(n,i){Go=n,Wc=Ds=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(In=!0),n.firstContext=null)}function ii(n){var i=n._currentValue;if(Wc!==n)if(n={context:n,memoizedValue:i,next:null},Ds===null){if(Go===null)throw Error(t(308));Ds=n,Go.dependencies={lanes:0,firstContext:n}}else Ds=Ds.next=n;return i}var Wr=null;function qc(n){Wr===null?Wr=[n]:Wr.push(n)}function jh(n,i,a,c){var f=i.interleaved;return f===null?(a.next=a,qc(i)):(a.next=f.next,f.next=a),i.interleaved=a,Wi(n,c)}function Wi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var vr=!1;function Kc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Wh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Xi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function yr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Rt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Wi(n,a)}return f=c.interleaved,f===null?(i.next=i,qc(c)):(i.next=f.next,f.next=i),c.interleaved=i,Wi(n,a)}function jo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,uc(n,a)}}function Xh(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var f=null,p=null;if(a=a.firstBaseUpdate,a!==null){do{var w={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};p===null?f=p=w:p=p.next=w,a=a.next}while(a!==null);p===null?f=p=i:p=p.next=i}else f=p=i;a={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:p,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Wo(n,i,a,c){var f=n.updateQueue;vr=!1;var p=f.firstBaseUpdate,w=f.lastBaseUpdate,F=f.shared.pending;if(F!==null){f.shared.pending=null;var G=F,se=G.next;G.next=null,w===null?p=se:w.next=se,w=G;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,F=ye.lastBaseUpdate,F!==w&&(F===null?ye.firstBaseUpdate=se:F.next=se,ye.lastBaseUpdate=G))}if(p!==null){var be=f.baseState;w=0,ye=se=G=null,F=p;do{var ve=F.lane,Be=F.eventTime;if((c&ve)===ve){ye!==null&&(ye=ye.next={eventTime:Be,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var Ge=n,$e=F;switch(ve=i,Be=a,$e.tag){case 1:if(Ge=$e.payload,typeof Ge=="function"){be=Ge.call(Be,be,ve);break e}be=Ge;break e;case 3:Ge.flags=Ge.flags&-65537|128;case 0:if(Ge=$e.payload,ve=typeof Ge=="function"?Ge.call(Be,be,ve):Ge,ve==null)break e;be=oe({},be,ve);break e;case 2:vr=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,ve=f.effects,ve===null?f.effects=[F]:ve.push(F))}else Be={eventTime:Be,lane:ve,tag:F.tag,payload:F.payload,callback:F.callback,next:null},ye===null?(se=ye=Be,G=be):ye=ye.next=Be,w|=ve;if(F=F.next,F===null){if(F=f.shared.pending,F===null)break;ve=F,F=ve.next,ve.next=null,f.lastBaseUpdate=ve,f.shared.pending=null}}while(!0);if(ye===null&&(G=be),f.baseState=G,f.firstBaseUpdate=se,f.lastBaseUpdate=ye,i=f.shared.interleaved,i!==null){f=i;do w|=f.lane,f=f.next;while(f!==i)}else p===null&&(f.shared.lanes=0);Yr|=w,n.lanes=w,n.memoizedState=be}}function $h(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=a,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var Fa={},Di=gr(Fa),Ua=gr(Fa),ka=gr(Fa);function Xr(n){if(n===Fa)throw Error(t(174));return n}function Zc(n,i){switch(zt(ka,i),zt(Ua,n),zt(Di,Fa),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:We(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=We(i,n)}Vt(Di),zt(Di,i)}function Is(){Vt(Di),Vt(Ua),Vt(ka)}function Yh(n){Xr(ka.current);var i=Xr(Di.current),a=We(i,n.type);i!==a&&(zt(Ua,n),zt(Di,a))}function Qc(n){Ua.current===n&&(Vt(Di),Vt(Ua))}var jt=gr(0);function Xo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Jc=[];function eu(){for(var n=0;n<Jc.length;n++)Jc[n]._workInProgressVersionPrimary=null;Jc.length=0}var $o=A.ReactCurrentDispatcher,tu=A.ReactCurrentBatchConfig,$r=0,Wt=null,nn=null,cn=null,Yo=!1,Ba=!1,Oa=0,Ox=0;function yn(){throw Error(t(321))}function nu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!gi(n[a],i[a]))return!1;return!0}function iu(n,i,a,c,f,p){if($r=p,Wt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,$o.current=n===null||n.memoizedState===null?Gx:jx,n=a(c,f),Ba){p=0;do{if(Ba=!1,Oa=0,25<=p)throw Error(t(301));p+=1,cn=nn=null,i.updateQueue=null,$o.current=Wx,n=a(c,f)}while(Ba)}if($o.current=Zo,i=nn!==null&&nn.next!==null,$r=0,cn=nn=Wt=null,Yo=!1,i)throw Error(t(300));return n}function ru(){var n=Oa!==0;return Oa=0,n}function Li(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?Wt.memoizedState=cn=n:cn=cn.next=n,cn}function ri(){if(nn===null){var n=Wt.alternate;n=n!==null?n.memoizedState:null}else n=nn.next;var i=cn===null?Wt.memoizedState:cn.next;if(i!==null)cn=i,nn=n;else{if(n===null)throw Error(t(310));nn=n,n={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},cn===null?Wt.memoizedState=cn=n:cn=cn.next=n}return cn}function za(n,i){return typeof i=="function"?i(n):i}function su(n){var i=ri(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=nn,f=c.baseQueue,p=a.pending;if(p!==null){if(f!==null){var w=f.next;f.next=p.next,p.next=w}c.baseQueue=f=p,a.pending=null}if(f!==null){p=f.next,c=c.baseState;var F=w=null,G=null,se=p;do{var ye=se.lane;if(($r&ye)===ye)G!==null&&(G=G.next={lane:0,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null}),c=se.hasEagerState?se.eagerState:n(c,se.action);else{var be={lane:ye,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null};G===null?(F=G=be,w=c):G=G.next=be,Wt.lanes|=ye,Yr|=ye}se=se.next}while(se!==null&&se!==p);G===null?w=c:G.next=F,gi(c,i.memoizedState)||(In=!0),i.memoizedState=c,i.baseState=w,i.baseQueue=G,a.lastRenderedState=c}if(n=a.interleaved,n!==null){f=n;do p=f.lane,Wt.lanes|=p,Yr|=p,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function au(n){var i=ri(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,f=a.pending,p=i.memoizedState;if(f!==null){a.pending=null;var w=f=f.next;do p=n(p,w.action),w=w.next;while(w!==f);gi(p,i.memoizedState)||(In=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),a.lastRenderedState=p}return[p,c]}function qh(){}function Kh(n,i){var a=Wt,c=ri(),f=i(),p=!gi(c.memoizedState,f);if(p&&(c.memoizedState=f,In=!0),c=c.queue,ou(Jh.bind(null,a,c,n),[n]),c.getSnapshot!==i||p||cn!==null&&cn.memoizedState.tag&1){if(a.flags|=2048,Ha(9,Qh.bind(null,a,c,f,i),void 0,null),un===null)throw Error(t(349));($r&30)!==0||Zh(a,i,f)}return f}function Zh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Qh(n,i,a,c){i.value=a,i.getSnapshot=c,ep(i)&&tp(n)}function Jh(n,i,a){return a(function(){ep(i)&&tp(n)})}function ep(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!gi(n,a)}catch{return!0}}function tp(n){var i=Wi(n,1);i!==null&&Si(i,n,1,-1)}function np(n){var i=Li();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:za,lastRenderedState:n},i.queue=n,n=n.dispatch=Vx.bind(null,Wt,n),[i.memoizedState,n]}function Ha(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function ip(){return ri().memoizedState}function qo(n,i,a,c){var f=Li();Wt.flags|=n,f.memoizedState=Ha(1|i,a,void 0,c===void 0?null:c)}function Ko(n,i,a,c){var f=ri();c=c===void 0?null:c;var p=void 0;if(nn!==null){var w=nn.memoizedState;if(p=w.destroy,c!==null&&nu(c,w.deps)){f.memoizedState=Ha(i,a,p,c);return}}Wt.flags|=n,f.memoizedState=Ha(1|i,a,p,c)}function rp(n,i){return qo(8390656,8,n,i)}function ou(n,i){return Ko(2048,8,n,i)}function sp(n,i){return Ko(4,2,n,i)}function ap(n,i){return Ko(4,4,n,i)}function op(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function lp(n,i,a){return a=a!=null?a.concat([n]):null,Ko(4,4,op.bind(null,i,n),a)}function lu(){}function cp(n,i){var a=ri();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&nu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function up(n,i){var a=ri();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&nu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function dp(n,i,a){return($r&21)===0?(n.baseState&&(n.baseState=!1,In=!0),n.memoizedState=a):(gi(a,i)||(a=An(),Wt.lanes|=a,Yr|=a,n.baseState=!0),i)}function zx(n,i){var a=Ft;Ft=a!==0&&4>a?a:4,n(!0);var c=tu.transition;tu.transition={};try{n(!1),i()}finally{Ft=a,tu.transition=c}}function fp(){return ri().memoizedState}function Hx(n,i,a){var c=wr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},hp(n))pp(i,a);else if(a=jh(n,i,a,c),a!==null){var f=Rn();Si(a,n,c,f),mp(a,i,c)}}function Vx(n,i,a){var c=wr(n),f={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(hp(n))pp(i,f);else{var p=n.alternate;if(n.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var w=i.lastRenderedState,F=p(w,a);if(f.hasEagerState=!0,f.eagerState=F,gi(F,w)){var G=i.interleaved;G===null?(f.next=f,qc(i)):(f.next=G.next,G.next=f),i.interleaved=f;return}}catch{}finally{}a=jh(n,i,f,c),a!==null&&(f=Rn(),Si(a,n,c,f),mp(a,i,c))}}function hp(n){var i=n.alternate;return n===Wt||i!==null&&i===Wt}function pp(n,i){Ba=Yo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function mp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,uc(n,a)}}var Zo={readContext:ii,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},Gx={readContext:ii,useCallback:function(n,i){return Li().memoizedState=[n,i===void 0?null:i],n},useContext:ii,useEffect:rp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,qo(4194308,4,op.bind(null,i,n),a)},useLayoutEffect:function(n,i){return qo(4194308,4,n,i)},useInsertionEffect:function(n,i){return qo(4,2,n,i)},useMemo:function(n,i){var a=Li();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Li();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=Hx.bind(null,Wt,n),[c.memoizedState,n]},useRef:function(n){var i=Li();return n={current:n},i.memoizedState=n},useState:np,useDebugValue:lu,useDeferredValue:function(n){return Li().memoizedState=n},useTransition:function(){var n=np(!1),i=n[0];return n=zx.bind(null,n[1]),Li().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Wt,f=Li();if(Gt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),un===null)throw Error(t(349));($r&30)!==0||Zh(c,i,a)}f.memoizedState=a;var p={value:a,getSnapshot:i};return f.queue=p,rp(Jh.bind(null,c,p,n),[n]),c.flags|=2048,Ha(9,Qh.bind(null,c,p,a,i),void 0,null),a},useId:function(){var n=Li(),i=un.identifierPrefix;if(Gt){var a=ji,c=Gi;a=(c&~(1<<32-mt(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Oa++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Ox++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},jx={readContext:ii,useCallback:cp,useContext:ii,useEffect:ou,useImperativeHandle:lp,useInsertionEffect:sp,useLayoutEffect:ap,useMemo:up,useReducer:su,useRef:ip,useState:function(){return su(za)},useDebugValue:lu,useDeferredValue:function(n){var i=ri();return dp(i,nn.memoizedState,n)},useTransition:function(){var n=su(za)[0],i=ri().memoizedState;return[n,i]},useMutableSource:qh,useSyncExternalStore:Kh,useId:fp,unstable_isNewReconciler:!1},Wx={readContext:ii,useCallback:cp,useContext:ii,useEffect:ou,useImperativeHandle:lp,useInsertionEffect:sp,useLayoutEffect:ap,useMemo:up,useReducer:au,useRef:ip,useState:function(){return au(za)},useDebugValue:lu,useDeferredValue:function(n){var i=ri();return nn===null?i.memoizedState=n:dp(i,nn.memoizedState,n)},useTransition:function(){var n=au(za)[0],i=ri().memoizedState;return[n,i]},useMutableSource:qh,useSyncExternalStore:Kh,useId:fp,unstable_isNewReconciler:!1};function _i(n,i){if(n&&n.defaultProps){i=oe({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function cu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:oe({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Qo={isMounted:function(n){return(n=n._reactInternals)?Qn(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Rn(),f=wr(n),p=Xi(c,f);p.payload=i,a!=null&&(p.callback=a),i=yr(n,p,f),i!==null&&(Si(i,n,f,c),jo(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Rn(),f=wr(n),p=Xi(c,f);p.tag=1,p.payload=i,a!=null&&(p.callback=a),i=yr(n,p,f),i!==null&&(Si(i,n,f,c),jo(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Rn(),c=wr(n),f=Xi(a,c);f.tag=2,i!=null&&(f.callback=i),i=yr(n,f,c),i!==null&&(Si(i,n,c,a),jo(i,n,c))}};function gp(n,i,a,c,f,p,w){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,p,w):i.prototype&&i.prototype.isPureReactComponent?!Aa(a,c)||!Aa(f,p):!0}function xp(n,i,a){var c=!1,f=xr,p=i.contextType;return typeof p=="object"&&p!==null?p=ii(p):(f=Ln(i)?Vr:vn.current,c=i.contextTypes,p=(c=c!=null)?As(n,f):xr),i=new i(a,p),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Qo,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=p),i}function _p(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Qo.enqueueReplaceState(i,i.state,null)}function uu(n,i,a,c){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},Kc(n);var p=i.contextType;typeof p=="object"&&p!==null?f.context=ii(p):(p=Ln(i)?Vr:vn.current,f.context=As(n,p)),f.state=n.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(cu(n,i,p,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Qo.enqueueReplaceState(f,f.state,null),Wo(n,a,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function Fs(n,i){try{var a="",c=i;do a+=he(c),c=c.return;while(c);var f=a}catch(p){f=`
Error generating stack: `+p.message+`
`+p.stack}return{value:n,source:i,stack:f,digest:null}}function du(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function fu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Xx=typeof WeakMap=="function"?WeakMap:Map;function vp(n,i,a){a=Xi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){sl||(sl=!0,Au=c),fu(n,i)},a}function yp(n,i,a){a=Xi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;a.payload=function(){return c(f)},a.callback=function(){fu(n,i)}}var p=n.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(a.callback=function(){fu(n,i),typeof c!="function"&&(Mr===null?Mr=new Set([this]):Mr.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),a}function Sp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new Xx;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(a)||(f.add(a),n=a_.bind(null,n,i,a),i.then(n,n))}function Mp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Ep(n,i,a,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Xi(-1,1),i.tag=2,yr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var $x=A.ReactCurrentOwner,In=!1;function Cn(n,i,a,c){i.child=n===null?Gh(i,null,a,c):Ns(i,n.child,a,c)}function wp(n,i,a,c,f){a=a.render;var p=i.ref;return Ls(i,f),c=iu(n,i,a,c,p,f),a=ru(),n!==null&&!In?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,$i(n,i,f)):(Gt&&a&&zc(i),i.flags|=1,Cn(n,i,c,f),i.child)}function Tp(n,i,a,c,f){if(n===null){var p=a.type;return typeof p=="function"&&!Iu(p)&&p.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=p,bp(n,i,p,c,f)):(n=dl(a.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(p=n.child,(n.lanes&f)===0){var w=p.memoizedProps;if(a=a.compare,a=a!==null?a:Aa,a(w,c)&&n.ref===i.ref)return $i(n,i,f)}return i.flags|=1,n=br(p,c),n.ref=i.ref,n.return=i,i.child=n}function bp(n,i,a,c,f){if(n!==null){var p=n.memoizedProps;if(Aa(p,c)&&n.ref===i.ref)if(In=!1,i.pendingProps=c=p,(n.lanes&f)!==0)(n.flags&131072)!==0&&(In=!0);else return i.lanes=n.lanes,$i(n,i,f)}return hu(n,i,a,c,f)}function Ap(n,i,a){var c=i.pendingProps,f=c.children,p=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},zt(ks,Wn),Wn|=a;else{if((a&1073741824)===0)return n=p!==null?p.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,zt(ks,Wn),Wn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=p!==null?p.baseLanes:a,zt(ks,Wn),Wn|=c}else p!==null?(c=p.baseLanes|a,i.memoizedState=null):c=a,zt(ks,Wn),Wn|=c;return Cn(n,i,f,a),i.child}function Cp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function hu(n,i,a,c,f){var p=Ln(a)?Vr:vn.current;return p=As(i,p),Ls(i,f),a=iu(n,i,a,c,p,f),c=ru(),n!==null&&!In?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,$i(n,i,f)):(Gt&&c&&zc(i),i.flags|=1,Cn(n,i,a,f),i.child)}function Rp(n,i,a,c,f){if(Ln(a)){var p=!0;Uo(i)}else p=!1;if(Ls(i,f),i.stateNode===null)el(n,i),xp(i,a,c),uu(i,a,c,f),c=!0;else if(n===null){var w=i.stateNode,F=i.memoizedProps;w.props=F;var G=w.context,se=a.contextType;typeof se=="object"&&se!==null?se=ii(se):(se=Ln(a)?Vr:vn.current,se=As(i,se));var ye=a.getDerivedStateFromProps,be=typeof ye=="function"||typeof w.getSnapshotBeforeUpdate=="function";be||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(F!==c||G!==se)&&_p(i,w,c,se),vr=!1;var ve=i.memoizedState;w.state=ve,Wo(i,c,w,f),G=i.memoizedState,F!==c||ve!==G||Dn.current||vr?(typeof ye=="function"&&(cu(i,a,ye,c),G=i.memoizedState),(F=vr||gp(i,a,F,c,ve,G,se))?(be||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=G),w.props=c,w.state=G,w.context=se,c=F):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{w=i.stateNode,Wh(n,i),F=i.memoizedProps,se=i.type===i.elementType?F:_i(i.type,F),w.props=se,be=i.pendingProps,ve=w.context,G=a.contextType,typeof G=="object"&&G!==null?G=ii(G):(G=Ln(a)?Vr:vn.current,G=As(i,G));var Be=a.getDerivedStateFromProps;(ye=typeof Be=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(F!==be||ve!==G)&&_p(i,w,c,G),vr=!1,ve=i.memoizedState,w.state=ve,Wo(i,c,w,f);var Ge=i.memoizedState;F!==be||ve!==Ge||Dn.current||vr?(typeof Be=="function"&&(cu(i,a,Be,c),Ge=i.memoizedState),(se=vr||gp(i,a,se,c,ve,Ge,G)||!1)?(ye||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(c,Ge,G),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(c,Ge,G)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||F===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ge),w.props=c,w.state=Ge,w.context=G,c=se):(typeof w.componentDidUpdate!="function"||F===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),c=!1)}return pu(n,i,a,c,p,f)}function pu(n,i,a,c,f,p){Cp(n,i);var w=(i.flags&128)!==0;if(!c&&!w)return f&&Ih(i,a,!1),$i(n,i,p);c=i.stateNode,$x.current=i;var F=w&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&w?(i.child=Ns(i,n.child,null,p),i.child=Ns(i,null,F,p)):Cn(n,i,F,p),i.memoizedState=c.state,f&&Ih(i,a,!0),i.child}function Pp(n){var i=n.stateNode;i.pendingContext?Dh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Dh(n,i.context,!1),Zc(n,i.containerInfo)}function Np(n,i,a,c,f){return Ps(),jc(f),i.flags|=256,Cn(n,i,a,c),i.child}var mu={dehydrated:null,treeContext:null,retryLane:0};function gu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Dp(n,i,a){var c=i.pendingProps,f=jt.current,p=!1,w=(i.flags&128)!==0,F;if((F=w)||(F=n!==null&&n.memoizedState===null?!1:(f&2)!==0),F?(p=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),zt(jt,f&1),n===null)return Gc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=c.children,n=c.fallback,p?(c=i.mode,p=i.child,w={mode:"hidden",children:w},(c&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=w):p=fl(w,c,0,null),n=Qr(n,c,a,null),p.return=i,n.return=i,p.sibling=n,i.child=p,i.child.memoizedState=gu(a),i.memoizedState=mu,n):xu(i,w));if(f=n.memoizedState,f!==null&&(F=f.dehydrated,F!==null))return Yx(n,i,w,c,F,f,a);if(p){p=c.fallback,w=i.mode,f=n.child,F=f.sibling;var G={mode:"hidden",children:c.children};return(w&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=G,i.deletions=null):(c=br(f,G),c.subtreeFlags=f.subtreeFlags&14680064),F!==null?p=br(F,p):(p=Qr(p,w,a,null),p.flags|=2),p.return=i,c.return=i,c.sibling=p,i.child=c,c=p,p=i.child,w=n.child.memoizedState,w=w===null?gu(a):{baseLanes:w.baseLanes|a,cachePool:null,transitions:w.transitions},p.memoizedState=w,p.childLanes=n.childLanes&~a,i.memoizedState=mu,c}return p=n.child,n=p.sibling,c=br(p,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function xu(n,i){return i=fl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Jo(n,i,a,c){return c!==null&&jc(c),Ns(i,n.child,null,a),n=xu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Yx(n,i,a,c,f,p,w){if(a)return i.flags&256?(i.flags&=-257,c=du(Error(t(422))),Jo(n,i,w,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(p=c.fallback,f=i.mode,c=fl({mode:"visible",children:c.children},f,0,null),p=Qr(p,f,w,null),p.flags|=2,c.return=i,p.return=i,c.sibling=p,i.child=c,(i.mode&1)!==0&&Ns(i,n.child,null,w),i.child.memoizedState=gu(w),i.memoizedState=mu,p);if((i.mode&1)===0)return Jo(n,i,w,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var F=c.dgst;return c=F,p=Error(t(419)),c=du(p,c,void 0),Jo(n,i,w,c)}if(F=(w&n.childLanes)!==0,In||F){if(c=un,c!==null){switch(w&-w){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|w))!==0?0:f,f!==0&&f!==p.retryLane&&(p.retryLane=f,Wi(n,f),Si(c,n,f,-1))}return Lu(),c=du(Error(t(421))),Jo(n,i,w,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=o_.bind(null,n),f._reactRetry=i,null):(n=p.treeContext,jn=mr(f.nextSibling),Gn=i,Gt=!0,xi=null,n!==null&&(ti[ni++]=Gi,ti[ni++]=ji,ti[ni++]=Gr,Gi=n.id,ji=n.overflow,Gr=i),i=xu(i,c.children),i.flags|=4096,i)}function Lp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Yc(n.return,i,a)}function _u(n,i,a,c,f){var p=n.memoizedState;p===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:f}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=c,p.tail=a,p.tailMode=f)}function Ip(n,i,a){var c=i.pendingProps,f=c.revealOrder,p=c.tail;if(Cn(n,i,c.children,a),c=jt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Lp(n,a,i);else if(n.tag===19)Lp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(zt(jt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&Xo(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),_u(i,!1,f,a,p);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Xo(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}_u(i,!0,a,null,p);break;case"together":_u(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function el(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function $i(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Yr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=br(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=br(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function qx(n,i,a){switch(i.tag){case 3:Pp(i),Ps();break;case 5:Yh(i);break;case 1:Ln(i.type)&&Uo(i);break;case 4:Zc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;zt(Vo,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(zt(jt,jt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Dp(n,i,a):(zt(jt,jt.current&1),n=$i(n,i,a),n!==null?n.sibling:null);zt(jt,jt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Ip(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),zt(jt,jt.current),c)break;return null;case 22:case 23:return i.lanes=0,Ap(n,i,a)}return $i(n,i,a)}var Fp,vu,Up,kp;Fp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},vu=function(){},Up=function(n,i,a,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,Xr(Di.current);var p=null;switch(a){case"input":f=j(n,f),c=j(n,c),p=[];break;case"select":f=oe({},f,{value:void 0}),c=oe({},c,{value:void 0}),p=[];break;case"textarea":f=C(n,f),c=C(n,c),p=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Lo)}pt(a,c);var w;a=null;for(se in f)if(!c.hasOwnProperty(se)&&f.hasOwnProperty(se)&&f[se]!=null)if(se==="style"){var F=f[se];for(w in F)F.hasOwnProperty(w)&&(a||(a={}),a[w]="")}else se!=="dangerouslySetInnerHTML"&&se!=="children"&&se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&se!=="autoFocus"&&(o.hasOwnProperty(se)?p||(p=[]):(p=p||[]).push(se,null));for(se in c){var G=c[se];if(F=f!=null?f[se]:void 0,c.hasOwnProperty(se)&&G!==F&&(G!=null||F!=null))if(se==="style")if(F){for(w in F)!F.hasOwnProperty(w)||G&&G.hasOwnProperty(w)||(a||(a={}),a[w]="");for(w in G)G.hasOwnProperty(w)&&F[w]!==G[w]&&(a||(a={}),a[w]=G[w])}else a||(p||(p=[]),p.push(se,a)),a=G;else se==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,F=F?F.__html:void 0,G!=null&&F!==G&&(p=p||[]).push(se,G)):se==="children"?typeof G!="string"&&typeof G!="number"||(p=p||[]).push(se,""+G):se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&(o.hasOwnProperty(se)?(G!=null&&se==="onScroll"&&Ht("scroll",n),p||F===G||(p=[])):(p=p||[]).push(se,G))}a&&(p=p||[]).push("style",a);var se=p;(i.updateQueue=se)&&(i.flags|=4)}},kp=function(n,i,a,c){a!==c&&(i.flags|=4)};function Va(n,i){if(!Gt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Sn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function Kx(n,i,a){var c=i.pendingProps;switch(Hc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Sn(i),null;case 1:return Ln(i.type)&&Fo(),Sn(i),null;case 3:return c=i.stateNode,Is(),Vt(Dn),Vt(vn),eu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(zo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,xi!==null&&(Pu(xi),xi=null))),vu(n,i),Sn(i),null;case 5:Qc(i);var f=Xr(ka.current);if(a=i.type,n!==null&&i.stateNode!=null)Up(n,i,a,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Sn(i),null}if(n=Xr(Di.current),zo(i)){c=i.stateNode,a=i.type;var p=i.memoizedProps;switch(c[Ni]=i,c[Da]=p,n=(i.mode&1)!==0,a){case"dialog":Ht("cancel",c),Ht("close",c);break;case"iframe":case"object":case"embed":Ht("load",c);break;case"video":case"audio":for(f=0;f<Ra.length;f++)Ht(Ra[f],c);break;case"source":Ht("error",c);break;case"img":case"image":case"link":Ht("error",c),Ht("load",c);break;case"details":Ht("toggle",c);break;case"input":wt(c,p),Ht("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!p.multiple},Ht("invalid",c);break;case"textarea":te(c,p),Ht("invalid",c)}pt(a,p),f=null;for(var w in p)if(p.hasOwnProperty(w)){var F=p[w];w==="children"?typeof F=="string"?c.textContent!==F&&(p.suppressHydrationWarning!==!0&&Do(c.textContent,F,n),f=["children",F]):typeof F=="number"&&c.textContent!==""+F&&(p.suppressHydrationWarning!==!0&&Do(c.textContent,F,n),f=["children",""+F]):o.hasOwnProperty(w)&&F!=null&&w==="onScroll"&&Ht("scroll",c)}switch(a){case"input":Et(c),Ke(c,p,!0);break;case"textarea":Et(c),_e(c);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(c.onclick=Lo)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{w=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=w.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=w.createElement(a,{is:c.is}):(n=w.createElement(a),a==="select"&&(w=n,c.multiple?w.multiple=!0:c.size&&(w.size=c.size))):n=w.createElementNS(n,a),n[Ni]=i,n[Da]=c,Fp(n,i,!1,!1),i.stateNode=n;e:{switch(w=st(a,c),a){case"dialog":Ht("cancel",n),Ht("close",n),f=c;break;case"iframe":case"object":case"embed":Ht("load",n),f=c;break;case"video":case"audio":for(f=0;f<Ra.length;f++)Ht(Ra[f],n);f=c;break;case"source":Ht("error",n),f=c;break;case"img":case"image":case"link":Ht("error",n),Ht("load",n),f=c;break;case"details":Ht("toggle",n),f=c;break;case"input":wt(n,c),f=j(n,c),Ht("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=oe({},c,{value:void 0}),Ht("invalid",n);break;case"textarea":te(n,c),f=C(n,c),Ht("invalid",n);break;default:f=c}pt(a,f),F=f;for(p in F)if(F.hasOwnProperty(p)){var G=F[p];p==="style"?nt(n,G):p==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&Ue(n,G)):p==="children"?typeof G=="string"?(a!=="textarea"||G!=="")&&ht(n,G):typeof G=="number"&&ht(n,""+G):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(o.hasOwnProperty(p)?G!=null&&p==="onScroll"&&Ht("scroll",n):G!=null&&N(n,p,G,w))}switch(a){case"input":Et(n),Ke(n,c,!1);break;case"textarea":Et(n),_e(n);break;case"option":c.value!=null&&n.setAttribute("value",""+we(c.value));break;case"select":n.multiple=!!c.multiple,p=c.value,p!=null?D(n,!!c.multiple,p,!1):c.defaultValue!=null&&D(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=Lo)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Sn(i),null;case 6:if(n&&i.stateNode!=null)kp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Xr(ka.current),Xr(Di.current),zo(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ni]=i,(p=c.nodeValue!==a)&&(n=Gn,n!==null))switch(n.tag){case 3:Do(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Do(c.nodeValue,a,(n.mode&1)!==0)}p&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ni]=i,i.stateNode=c}return Sn(i),null;case 13:if(Vt(jt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Gt&&jn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)zh(),Ps(),i.flags|=98560,p=!1;else if(p=zo(i),c!==null&&c.dehydrated!==null){if(n===null){if(!p)throw Error(t(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(t(317));p[Ni]=i}else Ps(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Sn(i),p=!1}else xi!==null&&(Pu(xi),xi=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(jt.current&1)!==0?rn===0&&(rn=3):Lu())),i.updateQueue!==null&&(i.flags|=4),Sn(i),null);case 4:return Is(),vu(n,i),n===null&&Pa(i.stateNode.containerInfo),Sn(i),null;case 10:return $c(i.type._context),Sn(i),null;case 17:return Ln(i.type)&&Fo(),Sn(i),null;case 19:if(Vt(jt),p=i.memoizedState,p===null)return Sn(i),null;if(c=(i.flags&128)!==0,w=p.rendering,w===null)if(c)Va(p,!1);else{if(rn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(w=Xo(n),w!==null){for(i.flags|=128,Va(p,!1),c=w.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)p=a,n=c,p.flags&=14680066,w=p.alternate,w===null?(p.childLanes=0,p.lanes=n,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=w.childLanes,p.lanes=w.lanes,p.child=w.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=w.memoizedProps,p.memoizedState=w.memoizedState,p.updateQueue=w.updateQueue,p.type=w.type,n=w.dependencies,p.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return zt(jt,jt.current&1|2),i.child}n=n.sibling}p.tail!==null&&Ee()>Bs&&(i.flags|=128,c=!0,Va(p,!1),i.lanes=4194304)}else{if(!c)if(n=Xo(w),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Va(p,!0),p.tail===null&&p.tailMode==="hidden"&&!w.alternate&&!Gt)return Sn(i),null}else 2*Ee()-p.renderingStartTime>Bs&&a!==1073741824&&(i.flags|=128,c=!0,Va(p,!1),i.lanes=4194304);p.isBackwards?(w.sibling=i.child,i.child=w):(a=p.last,a!==null?a.sibling=w:i.child=w,p.last=w)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=Ee(),i.sibling=null,a=jt.current,zt(jt,c?a&1|2:a&1),i):(Sn(i),null);case 22:case 23:return Du(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Wn&1073741824)!==0&&(Sn(i),i.subtreeFlags&6&&(i.flags|=8192)):Sn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Zx(n,i){switch(Hc(i),i.tag){case 1:return Ln(i.type)&&Fo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Is(),Vt(Dn),Vt(vn),eu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Qc(i),null;case 13:if(Vt(jt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ps()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Vt(jt),null;case 4:return Is(),null;case 10:return $c(i.type._context),null;case 22:case 23:return Du(),null;case 24:return null;default:return null}}var tl=!1,Mn=!1,Qx=typeof WeakSet=="function"?WeakSet:Set,He=null;function Us(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Yt(n,i,c)}else a.current=null}function yu(n,i,a){try{a()}catch(c){Yt(n,i,c)}}var Bp=!1;function Jx(n,i){if(Dc=So,n=gh(),wc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var f=c.anchorOffset,p=c.focusNode;c=c.focusOffset;try{a.nodeType,p.nodeType}catch{a=null;break e}var w=0,F=-1,G=-1,se=0,ye=0,be=n,ve=null;t:for(;;){for(var Be;be!==a||f!==0&&be.nodeType!==3||(F=w+f),be!==p||c!==0&&be.nodeType!==3||(G=w+c),be.nodeType===3&&(w+=be.nodeValue.length),(Be=be.firstChild)!==null;)ve=be,be=Be;for(;;){if(be===n)break t;if(ve===a&&++se===f&&(F=w),ve===p&&++ye===c&&(G=w),(Be=be.nextSibling)!==null)break;be=ve,ve=be.parentNode}be=Be}a=F===-1||G===-1?null:{start:F,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(Lc={focusedElem:n,selectionRange:a},So=!1,He=i;He!==null;)if(i=He,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,He=n;else for(;He!==null;){i=He;try{var Ge=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ge!==null){var $e=Ge.memoizedProps,Zt=Ge.memoizedState,Z=i.stateNode,W=Z.getSnapshotBeforeUpdate(i.elementType===i.type?$e:_i(i.type,$e),Zt);Z.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){Yt(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,He=n;break}He=i.return}return Ge=Bp,Bp=!1,Ge}function Ga(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var p=f.destroy;f.destroy=void 0,p!==void 0&&yu(i,a,p)}f=f.next}while(f!==c)}}function nl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Su(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Op(n){var i=n.alternate;i!==null&&(n.alternate=null,Op(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ni],delete i[Da],delete i[kc],delete i[Fx],delete i[Ux])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function zp(n){return n.tag===5||n.tag===3||n.tag===4}function Hp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||zp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Mu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Lo));else if(c!==4&&(n=n.child,n!==null))for(Mu(n,i,a),n=n.sibling;n!==null;)Mu(n,i,a),n=n.sibling}function Eu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Eu(n,i,a),n=n.sibling;n!==null;)Eu(n,i,a),n=n.sibling}var hn=null,vi=!1;function Sr(n,i,a){for(a=a.child;a!==null;)Vp(n,i,a),a=a.sibling}function Vp(n,i,a){if(bt&&typeof bt.onCommitFiberUnmount=="function")try{bt.onCommitFiberUnmount(Lt,a)}catch{}switch(a.tag){case 5:Mn||Us(a,i);case 6:var c=hn,f=vi;hn=null,Sr(n,i,a),hn=c,vi=f,hn!==null&&(vi?(n=hn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):hn.removeChild(a.stateNode));break;case 18:hn!==null&&(vi?(n=hn,a=a.stateNode,n.nodeType===8?Uc(n.parentNode,a):n.nodeType===1&&Uc(n,a),Sa(n)):Uc(hn,a.stateNode));break;case 4:c=hn,f=vi,hn=a.stateNode.containerInfo,vi=!0,Sr(n,i,a),hn=c,vi=f;break;case 0:case 11:case 14:case 15:if(!Mn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var p=f,w=p.destroy;p=p.tag,w!==void 0&&((p&2)!==0||(p&4)!==0)&&yu(a,i,w),f=f.next}while(f!==c)}Sr(n,i,a);break;case 1:if(!Mn&&(Us(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(F){Yt(a,i,F)}Sr(n,i,a);break;case 21:Sr(n,i,a);break;case 22:a.mode&1?(Mn=(c=Mn)||a.memoizedState!==null,Sr(n,i,a),Mn=c):Sr(n,i,a);break;default:Sr(n,i,a)}}function Gp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Qx),i.forEach(function(c){var f=l_.bind(null,n,c);a.has(c)||(a.add(c),c.then(f,f))})}}function yi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var f=a[c];try{var p=n,w=i,F=w;e:for(;F!==null;){switch(F.tag){case 5:hn=F.stateNode,vi=!1;break e;case 3:hn=F.stateNode.containerInfo,vi=!0;break e;case 4:hn=F.stateNode.containerInfo,vi=!0;break e}F=F.return}if(hn===null)throw Error(t(160));Vp(p,w,f),hn=null,vi=!1;var G=f.alternate;G!==null&&(G.return=null),f.return=null}catch(se){Yt(f,i,se)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)jp(i,n),i=i.sibling}function jp(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(yi(i,n),Ii(n),c&4){try{Ga(3,n,n.return),nl(3,n)}catch($e){Yt(n,n.return,$e)}try{Ga(5,n,n.return)}catch($e){Yt(n,n.return,$e)}}break;case 1:yi(i,n),Ii(n),c&512&&a!==null&&Us(a,a.return);break;case 5:if(yi(i,n),Ii(n),c&512&&a!==null&&Us(a,a.return),n.flags&32){var f=n.stateNode;try{ht(f,"")}catch($e){Yt(n,n.return,$e)}}if(c&4&&(f=n.stateNode,f!=null)){var p=n.memoizedProps,w=a!==null?a.memoizedProps:p,F=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{F==="input"&&p.type==="radio"&&p.name!=null&&tt(f,p),st(F,w);var se=st(F,p);for(w=0;w<G.length;w+=2){var ye=G[w],be=G[w+1];ye==="style"?nt(f,be):ye==="dangerouslySetInnerHTML"?Ue(f,be):ye==="children"?ht(f,be):N(f,ye,be,se)}switch(F){case"input":at(f,p);break;case"textarea":me(f,p);break;case"select":var ve=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!p.multiple;var Be=p.value;Be!=null?D(f,!!p.multiple,Be,!1):ve!==!!p.multiple&&(p.defaultValue!=null?D(f,!!p.multiple,p.defaultValue,!0):D(f,!!p.multiple,p.multiple?[]:"",!1))}f[Da]=p}catch($e){Yt(n,n.return,$e)}}break;case 6:if(yi(i,n),Ii(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,p=n.memoizedProps;try{f.nodeValue=p}catch($e){Yt(n,n.return,$e)}}break;case 3:if(yi(i,n),Ii(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Sa(i.containerInfo)}catch($e){Yt(n,n.return,$e)}break;case 4:yi(i,n),Ii(n);break;case 13:yi(i,n),Ii(n),f=n.child,f.flags&8192&&(p=f.memoizedState!==null,f.stateNode.isHidden=p,!p||f.alternate!==null&&f.alternate.memoizedState!==null||(bu=Ee())),c&4&&Gp(n);break;case 22:if(ye=a!==null&&a.memoizedState!==null,n.mode&1?(Mn=(se=Mn)||ye,yi(i,n),Mn=se):yi(i,n),Ii(n),c&8192){if(se=n.memoizedState!==null,(n.stateNode.isHidden=se)&&!ye&&(n.mode&1)!==0)for(He=n,ye=n.child;ye!==null;){for(be=He=ye;He!==null;){switch(ve=He,Be=ve.child,ve.tag){case 0:case 11:case 14:case 15:Ga(4,ve,ve.return);break;case 1:Us(ve,ve.return);var Ge=ve.stateNode;if(typeof Ge.componentWillUnmount=="function"){c=ve,a=ve.return;try{i=c,Ge.props=i.memoizedProps,Ge.state=i.memoizedState,Ge.componentWillUnmount()}catch($e){Yt(c,a,$e)}}break;case 5:Us(ve,ve.return);break;case 22:if(ve.memoizedState!==null){$p(be);continue}}Be!==null?(Be.return=ve,He=Be):$p(be)}ye=ye.sibling}e:for(ye=null,be=n;;){if(be.tag===5){if(ye===null){ye=be;try{f=be.stateNode,se?(p=f.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(F=be.stateNode,G=be.memoizedProps.style,w=G!=null&&G.hasOwnProperty("display")?G.display:null,F.style.display=qe("display",w))}catch($e){Yt(n,n.return,$e)}}}else if(be.tag===6){if(ye===null)try{be.stateNode.nodeValue=se?"":be.memoizedProps}catch($e){Yt(n,n.return,$e)}}else if((be.tag!==22&&be.tag!==23||be.memoizedState===null||be===n)&&be.child!==null){be.child.return=be,be=be.child;continue}if(be===n)break e;for(;be.sibling===null;){if(be.return===null||be.return===n)break e;ye===be&&(ye=null),be=be.return}ye===be&&(ye=null),be.sibling.return=be.return,be=be.sibling}}break;case 19:yi(i,n),Ii(n),c&4&&Gp(n);break;case 21:break;default:yi(i,n),Ii(n)}}function Ii(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(zp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(ht(f,""),c.flags&=-33);var p=Hp(n);Eu(n,p,f);break;case 3:case 4:var w=c.stateNode.containerInfo,F=Hp(n);Mu(n,F,w);break;default:throw Error(t(161))}}catch(G){Yt(n,n.return,G)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function e_(n,i,a){He=n,Wp(n)}function Wp(n,i,a){for(var c=(n.mode&1)!==0;He!==null;){var f=He,p=f.child;if(f.tag===22&&c){var w=f.memoizedState!==null||tl;if(!w){var F=f.alternate,G=F!==null&&F.memoizedState!==null||Mn;F=tl;var se=Mn;if(tl=w,(Mn=G)&&!se)for(He=f;He!==null;)w=He,G=w.child,w.tag===22&&w.memoizedState!==null?Yp(f):G!==null?(G.return=w,He=G):Yp(f);for(;p!==null;)He=p,Wp(p),p=p.sibling;He=f,tl=F,Mn=se}Xp(n)}else(f.subtreeFlags&8772)!==0&&p!==null?(p.return=f,He=p):Xp(n)}}function Xp(n){for(;He!==null;){var i=He;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Mn||nl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Mn)if(a===null)c.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:_i(i.type,a.memoizedProps);c.componentDidUpdate(f,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&$h(i,p,c);break;case 3:var w=i.updateQueue;if(w!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}$h(i,w,a)}break;case 5:var F=i.stateNode;if(a===null&&i.flags&4){a=F;var G=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&a.focus();break;case"img":G.src&&(a.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var se=i.alternate;if(se!==null){var ye=se.memoizedState;if(ye!==null){var be=ye.dehydrated;be!==null&&Sa(be)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Mn||i.flags&512&&Su(i)}catch(ve){Yt(i,i.return,ve)}}if(i===n){He=null;break}if(a=i.sibling,a!==null){a.return=i.return,He=a;break}He=i.return}}function $p(n){for(;He!==null;){var i=He;if(i===n){He=null;break}var a=i.sibling;if(a!==null){a.return=i.return,He=a;break}He=i.return}}function Yp(n){for(;He!==null;){var i=He;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{nl(4,i)}catch(G){Yt(i,a,G)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(G){Yt(i,f,G)}}var p=i.return;try{Su(i)}catch(G){Yt(i,p,G)}break;case 5:var w=i.return;try{Su(i)}catch(G){Yt(i,w,G)}}}catch(G){Yt(i,i.return,G)}if(i===n){He=null;break}var F=i.sibling;if(F!==null){F.return=i.return,He=F;break}He=i.return}}var t_=Math.ceil,il=A.ReactCurrentDispatcher,wu=A.ReactCurrentOwner,si=A.ReactCurrentBatchConfig,Rt=0,un=null,Qt=null,pn=0,Wn=0,ks=gr(0),rn=0,ja=null,Yr=0,rl=0,Tu=0,Wa=null,Fn=null,bu=0,Bs=1/0,Yi=null,sl=!1,Au=null,Mr=null,al=!1,Er=null,ol=0,Xa=0,Cu=null,ll=-1,cl=0;function Rn(){return(Rt&6)!==0?Ee():ll!==-1?ll:ll=Ee()}function wr(n){return(n.mode&1)===0?1:(Rt&2)!==0&&pn!==0?pn&-pn:Bx.transition!==null?(cl===0&&(cl=An()),cl):(n=Ft,n!==0||(n=window.event,n=n===void 0?16:Kf(n.type)),n)}function Si(n,i,a,c){if(50<Xa)throw Xa=0,Cu=null,Error(t(185));Nn(n,a,c),((Rt&2)===0||n!==un)&&(n===un&&((Rt&2)===0&&(rl|=a),rn===4&&Tr(n,pn)),Un(n,c),a===1&&Rt===0&&(i.mode&1)===0&&(Bs=Ee()+500,ko&&_r()))}function Un(n,i){var a=n.callbackNode;Jn(n,i);var c=Pi(n,n===un?pn:0);if(c===0)a!==null&&ne(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&ne(a),i===1)n.tag===0?kx(Kp.bind(null,n)):Fh(Kp.bind(null,n)),Lx(function(){(Rt&6)===0&&_r()}),a=null;else{switch(Vf(c)){case 1:a=Ve;break;case 4:a=lt;break;case 16:a=dt;break;case 536870912:a=Ct;break;default:a=dt}a=rm(a,qp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function qp(n,i){if(ll=-1,cl=0,(Rt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Os()&&n.callbackNode!==a)return null;var c=Pi(n,n===un?pn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=ul(n,c);else{i=c;var f=Rt;Rt|=2;var p=Qp();(un!==n||pn!==i)&&(Yi=null,Bs=Ee()+500,Kr(n,i));do try{r_();break}catch(F){Zp(n,F)}while(!0);Xc(),il.current=p,Rt=f,Qt!==null?i=0:(un=null,pn=0,i=rn)}if(i!==0){if(i===2&&(f=zi(n),f!==0&&(c=f,i=Ru(n,f))),i===1)throw a=ja,Kr(n,0),Tr(n,c),Un(n,Ee()),a;if(i===6)Tr(n,c);else{if(f=n.current.alternate,(c&30)===0&&!n_(f)&&(i=ul(n,c),i===2&&(p=zi(n),p!==0&&(c=p,i=Ru(n,p))),i===1))throw a=ja,Kr(n,0),Tr(n,c),Un(n,Ee()),a;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Zr(n,Fn,Yi);break;case 3:if(Tr(n,c),(c&130023424)===c&&(i=bu+500-Ee(),10<i)){if(Pi(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){Rn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Fc(Zr.bind(null,n,Fn,Yi),i);break}Zr(n,Fn,Yi);break;case 4:if(Tr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var w=31-mt(c);p=1<<w,w=i[w],w>f&&(f=w),c&=~p}if(c=f,c=Ee()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*t_(c/1960))-c,10<c){n.timeoutHandle=Fc(Zr.bind(null,n,Fn,Yi),c);break}Zr(n,Fn,Yi);break;case 5:Zr(n,Fn,Yi);break;default:throw Error(t(329))}}}return Un(n,Ee()),n.callbackNode===a?qp.bind(null,n):null}function Ru(n,i){var a=Wa;return n.current.memoizedState.isDehydrated&&(Kr(n,i).flags|=256),n=ul(n,i),n!==2&&(i=Fn,Fn=a,i!==null&&Pu(i)),n}function Pu(n){Fn===null?Fn=n:Fn.push.apply(Fn,n)}function n_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var f=a[c],p=f.getSnapshot;f=f.value;try{if(!gi(p(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Tr(n,i){for(i&=~Tu,i&=~rl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-mt(i),c=1<<a;n[a]=-1,i&=~c}}function Kp(n){if((Rt&6)!==0)throw Error(t(327));Os();var i=Pi(n,0);if((i&1)===0)return Un(n,Ee()),null;var a=ul(n,i);if(n.tag!==0&&a===2){var c=zi(n);c!==0&&(i=c,a=Ru(n,c))}if(a===1)throw a=ja,Kr(n,0),Tr(n,i),Un(n,Ee()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Zr(n,Fn,Yi),Un(n,Ee()),null}function Nu(n,i){var a=Rt;Rt|=1;try{return n(i)}finally{Rt=a,Rt===0&&(Bs=Ee()+500,ko&&_r())}}function qr(n){Er!==null&&Er.tag===0&&(Rt&6)===0&&Os();var i=Rt;Rt|=1;var a=si.transition,c=Ft;try{if(si.transition=null,Ft=1,n)return n()}finally{Ft=c,si.transition=a,Rt=i,(Rt&6)===0&&_r()}}function Du(){Wn=ks.current,Vt(ks)}function Kr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Dx(a)),Qt!==null)for(a=Qt.return;a!==null;){var c=a;switch(Hc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Fo();break;case 3:Is(),Vt(Dn),Vt(vn),eu();break;case 5:Qc(c);break;case 4:Is();break;case 13:Vt(jt);break;case 19:Vt(jt);break;case 10:$c(c.type._context);break;case 22:case 23:Du()}a=a.return}if(un=n,Qt=n=br(n.current,null),pn=Wn=i,rn=0,ja=null,Tu=rl=Yr=0,Fn=Wa=null,Wr!==null){for(i=0;i<Wr.length;i++)if(a=Wr[i],c=a.interleaved,c!==null){a.interleaved=null;var f=c.next,p=a.pending;if(p!==null){var w=p.next;p.next=f,c.next=w}a.pending=c}Wr=null}return n}function Zp(n,i){do{var a=Qt;try{if(Xc(),$o.current=Zo,Yo){for(var c=Wt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Yo=!1}if($r=0,cn=nn=Wt=null,Ba=!1,Oa=0,wu.current=null,a===null||a.return===null){rn=1,ja=i,Qt=null;break}e:{var p=n,w=a.return,F=a,G=i;if(i=pn,F.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var se=G,ye=F,be=ye.tag;if((ye.mode&1)===0&&(be===0||be===11||be===15)){var ve=ye.alternate;ve?(ye.updateQueue=ve.updateQueue,ye.memoizedState=ve.memoizedState,ye.lanes=ve.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var Be=Mp(w);if(Be!==null){Be.flags&=-257,Ep(Be,w,F,p,i),Be.mode&1&&Sp(p,se,i),i=Be,G=se;var Ge=i.updateQueue;if(Ge===null){var $e=new Set;$e.add(G),i.updateQueue=$e}else Ge.add(G);break e}else{if((i&1)===0){Sp(p,se,i),Lu();break e}G=Error(t(426))}}else if(Gt&&F.mode&1){var Zt=Mp(w);if(Zt!==null){(Zt.flags&65536)===0&&(Zt.flags|=256),Ep(Zt,w,F,p,i),jc(Fs(G,F));break e}}p=G=Fs(G,F),rn!==4&&(rn=2),Wa===null?Wa=[p]:Wa.push(p),p=w;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var Z=vp(p,G,i);Xh(p,Z);break e;case 1:F=G;var W=p.type,ee=p.stateNode;if((p.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(Mr===null||!Mr.has(ee)))){p.flags|=65536,i&=-i,p.lanes|=i;var Ae=yp(p,F,i);Xh(p,Ae);break e}}p=p.return}while(p!==null)}em(a)}catch(Qe){i=Qe,Qt===a&&a!==null&&(Qt=a=a.return);continue}break}while(!0)}function Qp(){var n=il.current;return il.current=Zo,n===null?Zo:n}function Lu(){(rn===0||rn===3||rn===2)&&(rn=4),un===null||(Yr&268435455)===0&&(rl&268435455)===0||Tr(un,pn)}function ul(n,i){var a=Rt;Rt|=2;var c=Qp();(un!==n||pn!==i)&&(Yi=null,Kr(n,i));do try{i_();break}catch(f){Zp(n,f)}while(!0);if(Xc(),Rt=a,il.current=c,Qt!==null)throw Error(t(261));return un=null,pn=0,rn}function i_(){for(;Qt!==null;)Jp(Qt)}function r_(){for(;Qt!==null&&!Y();)Jp(Qt)}function Jp(n){var i=im(n.alternate,n,Wn);n.memoizedProps=n.pendingProps,i===null?em(n):Qt=i,wu.current=null}function em(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=Kx(a,i,Wn),a!==null){Qt=a;return}}else{if(a=Zx(a,i),a!==null){a.flags&=32767,Qt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{rn=6,Qt=null;return}}if(i=i.sibling,i!==null){Qt=i;return}Qt=i=n}while(i!==null);rn===0&&(rn=5)}function Zr(n,i,a){var c=Ft,f=si.transition;try{si.transition=null,Ft=1,s_(n,i,a,c)}finally{si.transition=f,Ft=c}return null}function s_(n,i,a,c){do Os();while(Er!==null);if((Rt&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var p=a.lanes|a.childLanes;if(_o(n,p),n===un&&(Qt=un=null,pn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||al||(al=!0,rm(dt,function(){return Os(),null})),p=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||p){p=si.transition,si.transition=null;var w=Ft;Ft=1;var F=Rt;Rt|=4,wu.current=null,Jx(n,a),jp(a,n),Tx(Lc),So=!!Dc,Lc=Dc=null,n.current=a,e_(a),Te(),Rt=F,Ft=w,si.transition=p}else n.current=a;if(al&&(al=!1,Er=n,ol=f),p=n.pendingLanes,p===0&&(Mr=null),xn(a.stateNode),Un(n,Ee()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],c(f.value,{componentStack:f.stack,digest:f.digest});if(sl)throw sl=!1,n=Au,Au=null,n;return(ol&1)!==0&&n.tag!==0&&Os(),p=n.pendingLanes,(p&1)!==0?n===Cu?Xa++:(Xa=0,Cu=n):Xa=0,_r(),null}function Os(){if(Er!==null){var n=Vf(ol),i=si.transition,a=Ft;try{if(si.transition=null,Ft=16>n?16:n,Er===null)var c=!1;else{if(n=Er,Er=null,ol=0,(Rt&6)!==0)throw Error(t(331));var f=Rt;for(Rt|=4,He=n.current;He!==null;){var p=He,w=p.child;if((He.flags&16)!==0){var F=p.deletions;if(F!==null){for(var G=0;G<F.length;G++){var se=F[G];for(He=se;He!==null;){var ye=He;switch(ye.tag){case 0:case 11:case 15:Ga(8,ye,p)}var be=ye.child;if(be!==null)be.return=ye,He=be;else for(;He!==null;){ye=He;var ve=ye.sibling,Be=ye.return;if(Op(ye),ye===se){He=null;break}if(ve!==null){ve.return=Be,He=ve;break}He=Be}}}var Ge=p.alternate;if(Ge!==null){var $e=Ge.child;if($e!==null){Ge.child=null;do{var Zt=$e.sibling;$e.sibling=null,$e=Zt}while($e!==null)}}He=p}}if((p.subtreeFlags&2064)!==0&&w!==null)w.return=p,He=w;else e:for(;He!==null;){if(p=He,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:Ga(9,p,p.return)}var Z=p.sibling;if(Z!==null){Z.return=p.return,He=Z;break e}He=p.return}}var W=n.current;for(He=W;He!==null;){w=He;var ee=w.child;if((w.subtreeFlags&2064)!==0&&ee!==null)ee.return=w,He=ee;else e:for(w=W;He!==null;){if(F=He,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:nl(9,F)}}catch(Qe){Yt(F,F.return,Qe)}if(F===w){He=null;break e}var Ae=F.sibling;if(Ae!==null){Ae.return=F.return,He=Ae;break e}He=F.return}}if(Rt=f,_r(),bt&&typeof bt.onPostCommitFiberRoot=="function")try{bt.onPostCommitFiberRoot(Lt,n)}catch{}c=!0}return c}finally{Ft=a,si.transition=i}}return!1}function tm(n,i,a){i=Fs(a,i),i=vp(n,i,1),n=yr(n,i,1),i=Rn(),n!==null&&(Nn(n,1,i),Un(n,i))}function Yt(n,i,a){if(n.tag===3)tm(n,n,a);else for(;i!==null;){if(i.tag===3){tm(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Mr===null||!Mr.has(c))){n=Fs(a,n),n=yp(i,n,1),i=yr(i,n,1),n=Rn(),i!==null&&(Nn(i,1,n),Un(i,n));break}}i=i.return}}function a_(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Rn(),n.pingedLanes|=n.suspendedLanes&a,un===n&&(pn&a)===a&&(rn===4||rn===3&&(pn&130023424)===pn&&500>Ee()-bu?Kr(n,0):Tu|=a),Un(n,i)}function nm(n,i){i===0&&((n.mode&1)===0?i=1:(i=mi,mi<<=1,(mi&130023424)===0&&(mi=4194304)));var a=Rn();n=Wi(n,i),n!==null&&(Nn(n,i,a),Un(n,a))}function o_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),nm(n,a)}function l_(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),nm(n,a)}var im;im=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Dn.current)In=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return In=!1,qx(n,i,a);In=(n.flags&131072)!==0}else In=!1,Gt&&(i.flags&1048576)!==0&&Uh(i,Oo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;el(n,i),n=i.pendingProps;var f=As(i,vn.current);Ls(i,a),f=iu(null,i,c,n,f,a);var p=ru();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Ln(c)?(p=!0,Uo(i)):p=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Kc(i),f.updater=Qo,i.stateNode=f,f._reactInternals=i,uu(i,c,n,a),i=pu(null,i,c,!0,p,a)):(i.tag=0,Gt&&p&&zc(i),Cn(null,i,f,a),i=i.child),i;case 16:c=i.elementType;e:{switch(el(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=u_(c),n=_i(c,n),f){case 0:i=hu(null,i,c,n,a);break e;case 1:i=Rp(null,i,c,n,a);break e;case 11:i=wp(null,i,c,n,a);break e;case 14:i=Tp(null,i,c,_i(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),hu(n,i,c,f,a);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),Rp(n,i,c,f,a);case 3:e:{if(Pp(i),n===null)throw Error(t(387));c=i.pendingProps,p=i.memoizedState,f=p.element,Wh(n,i),Wo(i,c,null,a);var w=i.memoizedState;if(c=w.element,p.isDehydrated)if(p={element:c,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){f=Fs(Error(t(423)),i),i=Np(n,i,c,a,f);break e}else if(c!==f){f=Fs(Error(t(424)),i),i=Np(n,i,c,a,f);break e}else for(jn=mr(i.stateNode.containerInfo.firstChild),Gn=i,Gt=!0,xi=null,a=Gh(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ps(),c===f){i=$i(n,i,a);break e}Cn(n,i,c,a)}i=i.child}return i;case 5:return Yh(i),n===null&&Gc(i),c=i.type,f=i.pendingProps,p=n!==null?n.memoizedProps:null,w=f.children,Ic(c,f)?w=null:p!==null&&Ic(c,p)&&(i.flags|=32),Cp(n,i),Cn(n,i,w,a),i.child;case 6:return n===null&&Gc(i),null;case 13:return Dp(n,i,a);case 4:return Zc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ns(i,null,c,a):Cn(n,i,c,a),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),wp(n,i,c,f,a);case 7:return Cn(n,i,i.pendingProps,a),i.child;case 8:return Cn(n,i,i.pendingProps.children,a),i.child;case 12:return Cn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,p=i.memoizedProps,w=f.value,zt(Vo,c._currentValue),c._currentValue=w,p!==null)if(gi(p.value,w)){if(p.children===f.children&&!Dn.current){i=$i(n,i,a);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var F=p.dependencies;if(F!==null){w=p.child;for(var G=F.firstContext;G!==null;){if(G.context===c){if(p.tag===1){G=Xi(-1,a&-a),G.tag=2;var se=p.updateQueue;if(se!==null){se=se.shared;var ye=se.pending;ye===null?G.next=G:(G.next=ye.next,ye.next=G),se.pending=G}}p.lanes|=a,G=p.alternate,G!==null&&(G.lanes|=a),Yc(p.return,a,i),F.lanes|=a;break}G=G.next}}else if(p.tag===10)w=p.type===i.type?null:p.child;else if(p.tag===18){if(w=p.return,w===null)throw Error(t(341));w.lanes|=a,F=w.alternate,F!==null&&(F.lanes|=a),Yc(w,a,i),w=p.sibling}else w=p.child;if(w!==null)w.return=p;else for(w=p;w!==null;){if(w===i){w=null;break}if(p=w.sibling,p!==null){p.return=w.return,w=p;break}w=w.return}p=w}Cn(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,Ls(i,a),f=ii(f),c=c(f),i.flags|=1,Cn(n,i,c,a),i.child;case 14:return c=i.type,f=_i(c,i.pendingProps),f=_i(c.type,f),Tp(n,i,c,f,a);case 15:return bp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),el(n,i),i.tag=1,Ln(c)?(n=!0,Uo(i)):n=!1,Ls(i,a),xp(i,c,f),uu(i,c,f,a),pu(null,i,c,!0,n,a);case 19:return Ip(n,i,a);case 22:return Ap(n,i,a)}throw Error(t(156,i.tag))};function rm(n,i){return $(n,i)}function c_(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(n,i,a,c){return new c_(n,i,a,c)}function Iu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function u_(n){if(typeof n=="function")return Iu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ie)return 11;if(n===ue)return 14}return 2}function br(n,i){var a=n.alternate;return a===null?(a=ai(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function dl(n,i,a,c,f,p){var w=2;if(c=n,typeof n=="function")Iu(n)&&(w=1);else if(typeof n=="string")w=5;else e:switch(n){case U:return Qr(a.children,f,p,i);case V:w=8,f|=8;break;case P:return n=ai(12,a,i,f|2),n.elementType=P,n.lanes=p,n;case q:return n=ai(13,a,i,f),n.elementType=q,n.lanes=p,n;case ae:return n=ai(19,a,i,f),n.elementType=ae,n.lanes=p,n;case de:return fl(a,f,p,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case R:w=10;break e;case z:w=9;break e;case ie:w=11;break e;case ue:w=14;break e;case K:w=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ai(w,a,i,f),i.elementType=n,i.type=c,i.lanes=p,i}function Qr(n,i,a,c){return n=ai(7,n,c,i),n.lanes=a,n}function fl(n,i,a,c){return n=ai(22,n,c,i),n.elementType=de,n.lanes=a,n.stateNode={isHidden:!1},n}function Fu(n,i,a){return n=ai(6,n,null,i),n.lanes=a,n}function Uu(n,i,a){return i=ai(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function d_(n,i,a,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ei(0),this.expirationTimes=ei(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ei(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function ku(n,i,a,c,f,p,w,F,G){return n=new d_(n,i,a,F,G),i===1?(i=1,p===!0&&(i|=8)):i=0,p=ai(3,null,null,i),n.current=p,p.stateNode=n,p.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Kc(p),n}function f_(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function sm(n){if(!n)return xr;n=n._reactInternals;e:{if(Qn(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Ln(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Ln(a))return Lh(n,a,i)}return i}function am(n,i,a,c,f,p,w,F,G){return n=ku(a,c,!0,n,f,p,w,F,G),n.context=sm(null),a=n.current,c=Rn(),f=wr(a),p=Xi(c,f),p.callback=i??null,yr(a,p,f),n.current.lanes=f,Nn(n,f,c),Un(n,c),n}function hl(n,i,a,c){var f=i.current,p=Rn(),w=wr(f);return a=sm(a),i.context===null?i.context=a:i.pendingContext=a,i=Xi(p,w),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=yr(f,i,w),n!==null&&(Si(n,f,w,p),jo(n,f,w)),w}function pl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function om(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Bu(n,i){om(n,i),(n=n.alternate)&&om(n,i)}function h_(){return null}var lm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ou(n){this._internalRoot=n}ml.prototype.render=Ou.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));hl(n,i,null,null)},ml.prototype.unmount=Ou.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;qr(function(){hl(null,n,null,null)}),i[Hi]=null}};function ml(n){this._internalRoot=n}ml.prototype.unstable_scheduleHydration=function(n){if(n){var i=Wf();n={blockedOn:null,target:n,priority:i};for(var a=0;a<fr.length&&i!==0&&i<fr[a].priority;a++);fr.splice(a,0,n),a===0&&Yf(n)}};function zu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function gl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function cm(){}function p_(n,i,a,c,f){if(f){if(typeof c=="function"){var p=c;c=function(){var se=pl(w);p.call(se)}}var w=am(i,c,n,0,null,!1,!1,"",cm);return n._reactRootContainer=w,n[Hi]=w.current,Pa(n.nodeType===8?n.parentNode:n),qr(),w}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var F=c;c=function(){var se=pl(G);F.call(se)}}var G=ku(n,0,!1,null,null,!1,!1,"",cm);return n._reactRootContainer=G,n[Hi]=G.current,Pa(n.nodeType===8?n.parentNode:n),qr(function(){hl(i,G,a,c)}),G}function xl(n,i,a,c,f){var p=a._reactRootContainer;if(p){var w=p;if(typeof f=="function"){var F=f;f=function(){var G=pl(w);F.call(G)}}hl(i,w,n,f)}else w=p_(a,i,n,f,c);return pl(w)}Gf=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=tn(i.pendingLanes);a!==0&&(uc(i,a|1),Un(i,Ee()),(Rt&6)===0&&(Bs=Ee()+500,_r()))}break;case 13:qr(function(){var c=Wi(n,1);if(c!==null){var f=Rn();Si(c,n,1,f)}}),Bu(n,1)}},dc=function(n){if(n.tag===13){var i=Wi(n,134217728);if(i!==null){var a=Rn();Si(i,n,134217728,a)}Bu(n,134217728)}},jf=function(n){if(n.tag===13){var i=wr(n),a=Wi(n,i);if(a!==null){var c=Rn();Si(a,n,i,c)}Bu(n,i)}},Wf=function(){return Ft},Xf=function(n,i){var a=Ft;try{return Ft=n,i()}finally{Ft=a}},Re=function(n,i,a){switch(i){case"input":if(at(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var f=Io(c);if(!f)throw Error(t(90));ge(c),at(c,f)}}}break;case"textarea":me(n,a);break;case"select":i=a.value,i!=null&&D(n,!!a.multiple,i,!1)}},It=Nu,$t=qr;var m_={usingClientEntryPoint:!1,Events:[La,Ts,Io,Le,ot,Nu]},$a={findFiberByHostInstance:Hr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},g_={bundleType:$a.bundleType,version:$a.version,rendererPackageName:$a.rendererPackageName,rendererConfig:$a.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=b(n),n===null?null:n.stateNode},findFiberByHostInstance:$a.findFiberByHostInstance||h_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _l=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_l.isDisabled&&_l.supportsFiber)try{Lt=_l.inject(g_),bt=_l}catch{}}return kn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=m_,kn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!zu(i))throw Error(t(200));return f_(n,i,null,a)},kn.createRoot=function(n,i){if(!zu(n))throw Error(t(299));var a=!1,c="",f=lm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=ku(n,1,!1,null,null,a,!1,c,f),n[Hi]=i.current,Pa(n.nodeType===8?n.parentNode:n),new Ou(i)},kn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=b(i),n=n===null?null:n.stateNode,n},kn.flushSync=function(n){return qr(n)},kn.hydrate=function(n,i,a){if(!gl(i))throw Error(t(200));return xl(null,n,i,!0,a)},kn.hydrateRoot=function(n,i,a){if(!zu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,f=!1,p="",w=lm;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(p=a.identifierPrefix),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),i=am(i,null,n,1,a??null,f,!1,p,w),n[Hi]=i.current,Pa(n),c)for(n=0;n<c.length;n++)a=c[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new ml(i)},kn.render=function(n,i,a){if(!gl(i))throw Error(t(200));return xl(null,n,i,!1,a)},kn.unmountComponentAtNode=function(n){if(!gl(n))throw Error(t(40));return n._reactRootContainer?(qr(function(){xl(null,null,n,!1,function(){n._reactRootContainer=null,n[Hi]=null})}),!0):!1},kn.unstable_batchedUpdates=Nu,kn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!gl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return xl(n,i,a,!1,c)},kn.version="18.3.1-next-f1338f8080-20240426",kn}var xm;function w_(){if(xm)return Gu.exports;xm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Gu.exports=E_(),Gu.exports}var _m;function T_(){if(_m)return vl;_m=1;var r=w_();return vl.createRoot=r.createRoot,vl.hydrateRoot=r.hydrateRoot,vl}var b_=T_();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A_=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Vg=(...r)=>r.filter((e,t,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var C_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R_=Ce.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:s,className:o="",children:l,iconNode:u,...d},h)=>Ce.createElement("svg",{ref:h,...C_,width:e,height:e,stroke:r,strokeWidth:s?Number(t)*24/Number(e):t,className:Vg("lucide",o),...d},[...u.map(([m,x])=>Ce.createElement(m,x)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=(r,e)=>{const t=Ce.forwardRef(({className:s,...o},l)=>Ce.createElement(R_,{ref:l,iconNode:e,className:Vg(`lucide-${A_(r)}`,s),...o}));return t.displayName=`${r}`,t};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vf=vt("ArrowDownLeft",[["path",{d:"M17 7 7 17",key:"15tmo1"}],["path",{d:"M17 17H7V7",key:"1org7z"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xu=vt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yf=vt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P_=vt("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=vt("BellRing",[["path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",key:"1qo2s2"}],["path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0",key:"qgo35s"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8",key:"tap9e0"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6",key:"5bb3ad"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D_=vt("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=vt("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I_=vt("ChartPie",[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",key:"pzmjnu"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83",key:"k2fpak"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rc=vt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sf=vt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_=vt("CirclePlus",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U_=vt("CircleUserRound",[["path",{d:"M18 20a6 6 0 0 0-12 0",key:"1qehca"}],["circle",{cx:"12",cy:"10",r:"4",key:"1h16sb"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=vt("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B_=vt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O_=vt("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z_=vt("Filter",[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=vt("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=vt("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=vt("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gg=vt("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=vt("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=vt("MessageCircleQuestion",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=vt("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=vt("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=vt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=vt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=vt("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Td=vt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg=vt("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wg=vt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=vt("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const co=vt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=vt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=vt("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=vt("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=vt("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=vt("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=vt("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bd=vt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function Ut(r){const e=Math.round((r+Number.EPSILON)*100)/100;return Object.is(e,-0)?0:e}function Ye(r){const e=Ut(r),t=Math.abs(e),s=new Intl.NumberFormat("en-IN",{minimumFractionDigits:Number.isInteger(t)?0:2,maximumFractionDigits:2}).format(t);return e<0?`-₹${s}`:`₹${s}`}const rv=864e5,sv=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function Mf(r){const[e,t,s]=r.split("-").map(Number);return[e,t,s]}function vm(r){const[e,t,s]=Mf(r);return Date.UTC(e,t-1,s)}function Yn(r=new Date){const e=r.getFullYear(),t=String(r.getMonth()+1).padStart(2,"0"),s=String(r.getDate()).padStart(2,"0");return`${e}-${t}-${s}`}function ea(r,e){return Math.round((vm(e)-vm(r))/rv)}function uo(r,e){const[t,s,o]=Mf(r),l=new Date(Date.UTC(t,s-1,o+e)),u=l.getUTCFullYear(),d=String(l.getUTCMonth()+1).padStart(2,"0"),h=String(l.getUTCDate()).padStart(2,"0");return`${u}-${d}-${h}`}function av(r,e=Yn()){const t=uo(e,-6);return r>=t&&r<=e}function ov(r,e=Yn()){const t=uo(e,-13),s=uo(e,-7);return r>=t&&r<=s}function lv(r,e=Yn()){return r.slice(0,7)===e.slice(0,7)}function cv(r){const[e,t,s]=Mf(r),o=new Date(Date.UTC(e,t-1,s)).getUTCDay();return sv[o]}function uv(r,e,t=Yn()){const s=[],{goal:o}=r,{goalProgress:l,categoryBreakdown:u,totalSpent:d,thisWeekSpent:h,currentBalance:m,monthlyBudget:x}=e;if(!o||!l)s.push({id:"goal-pace",title:"Set a Savings Goal",severity:"info",message:"Add a target amount and date in Savings Goal to unlock live daily savings pace alerts."});else if(l.isAchieved)s.push({id:"goal-pace",title:"Goal Reached",severity:"success",message:`Goal reached! You've saved ${Ye(l.savedTowardGoal)} toward ${o.title}.`});else if(l.remainingDays<0)s.push({id:"goal-pace",title:"Target Date Passed",severity:"warning",message:`Target date (${o.targetDate}) passed ${Math.abs(l.remainingDays)} day(s) ago — ${Ye(l.amountRemaining)} still needed for ${o.title}.`});else if(l.remainingDays===0)s.push({id:"goal-pace",title:"Target Date Is Today",severity:"warning",message:`Target date is today! You need ${Ye(l.amountRemaining)} today to reach ${o.title}.`});else{const g=Ut(l.amountRemaining/l.remainingDays);s.push({id:"goal-pace",title:"Daily Savings Pace",severity:"info",message:`Save ${Ye(g)}/day over the next ${l.remainingDays} day(s) to reach your ${Ye(o.targetAmount)} ${o.title} goal.`})}if(d>0&&u.length>0){const g=u[0];s.push({id:"category-week",title:"Category & Weekly Pulse",severity:g.percentage>=45?"warning":"info",message:`${g.category} is ${g.percentage}% of your spending (${Ye(g.amount)}). This week (last 7 days): ${Ye(h)} spent.`})}else s.push({id:"category-week",title:"Weekly Spending Pulse",severity:"info",message:`No expenses logged yet (${Ye(0)} spent this week). Log your first real entry to track category share.`});return m<0?s.push({id:"budget-balance",title:"Balance Deficit",severity:"danger",message:`Balance is in deficit by ${Ye(Math.abs(m))}. Pause non-essential spends or log income received.`}):x?x.usagePercent>100?s.push({id:"budget-balance",title:"Monthly Budget Exceeded",severity:"danger",message:`Monthly budget exceeded (${x.usagePercent}% of ${Ye(x.limit)} used this month).`}):x.usagePercent>=80?s.push({id:"budget-balance",title:"Budget Watch",severity:"warning",message:`Heads up: ${x.usagePercent}% of your ${Ye(x.limit)} monthly budget is used.`}):s.push({id:"budget-balance",title:"Budget Healthy",severity:"success",message:`Budget healthy: ${Ye(x.remaining)} left of your ${Ye(x.limit)} monthly budget.`}):s.push({id:"budget-balance",title:"Set a Monthly Budget",severity:"info",message:"Add a monthly spending limit to track remaining headroom and get budget warnings."}),s}function dv(r,e){const t=r.filter(g=>g.date<=e),s=new Set;let o=null;for(const g of t)(o===null||g.date<o)&&(o=g.date),g.type==="out"&&s.add(g.date);const l=[];for(let g=-6;g<=0;g+=1){const v=uo(e,g),M=s.has(v),E=o===null||v<o?"untracked":M?"spend":"no-spend";l.push({date:v,label:cv(v),hasSpend:M,status:E})}if(o===null)return{currentStreak:0,bestStreak:0,last7Days:l};const u=Array.from(s).sort();if(u.length===0){const g=ea(o,e)+1;return{currentStreak:g,bestStreak:g,last7Days:l}}const d=u[0],h=u[u.length-1],m=Math.max(0,ea(h,e));let x=Math.max(m,Math.max(0,ea(o,d)));for(let g=0;g<u.length-1;g+=1){const v=ea(u[g],u[g+1])-1;v>x&&(x=v)}return{currentStreak:m,bestStreak:x,last7Days:l}}function $u(r,e=Yn()){let t=0,s=0,o=0,l=0,u=0;const d=new Map;for(const A of r.entries){if(A.type==="in"){t+=A.amount;continue}s+=A.amount,av(A.date,e)&&(o+=A.amount),ov(A.date,e)&&(l+=A.amount),lv(A.date,e)&&(u+=A.amount);const B=d.get(A.category);B?(B.amount+=A.amount,B.count+=1):d.set(A.category,{amount:A.amount,count:1})}const h=Ut(t),m=Ut(s),x=Ut(h-m),g=Ut(o),v=Ut(l),M=Array.from(d.entries()).map(([A,B])=>{const I=Ut(B.amount),U=m>0?Ut(I/m*100):0;return{category:A,amount:I,percentage:U,count:B.count}}).sort((A,B)=>{const I=B.amount-A.amount;return I!==0?I:A.category.localeCompare(B.category)}),E=Ut(Math.max(0,x)),T=r.goal?(()=>{const A=Ut(Math.max(0,r.goal.targetAmount-E)),B=r.goal.targetAmount>0?Math.min(100,Ut(E/r.goal.targetAmount*100)):0,I=E>=r.goal.targetAmount,U=ea(e,r.goal.targetDate),V=!I&&U>0?Ut(A/U):null;return{savedTowardGoal:E,amountRemaining:A,progressPercent:B,isAchieved:I,remainingDays:U,dailyNeeded:V}})():null,S=Ut(u),_=r.monthlyBudget?(()=>{const A=r.monthlyBudget.limit,B=Ut(A-S),I=A>0?Ut(S/A*100):0,U=I>=100?"over":I>=75?"caution":"on-track";return{limit:A,thisMonthSpent:S,remaining:B,usagePercent:I,status:U}})():null,L=dv(r.entries,e),N=[{id:"first-entry",title:"First Entry",description:"Logged at least 1 money transaction.",unlocked:r.entries.length>=1},{id:"quarter-goal",title:"Quarter Way",description:"Reached 25% of your savings goal.",unlocked:T!==null&&T.progressPercent>=25},{id:"half-goal",title:"Halfway Hero",description:"Reached 50% of your savings goal.",unlocked:T!==null&&T.progressPercent>=50},{id:"goal-crusher",title:"Goal Crusher",description:"Hit 100% of your target savings goal.",unlocked:T!==null&&T.isAchieved},{id:"streak-3",title:"Streak Keeper",description:"Maintained a 3+ day no-spend streak.",unlocked:L.bestStreak>=3},{id:"budget-boss",title:"Budget Boss",description:"Tracked spending this month within your budget limit.",unlocked:_!==null&&S>0&&S<=_.limit}];return{totalReceived:h,totalSpent:m,currentBalance:x,thisWeekSpent:g,previousWeekSpent:v,categoryBreakdown:M,goalProgress:T,monthlyBudget:_,noSpendStreak:L,badges:N}}function fv(r,e,t=Yn()){const{thisWeekSpent:s,previousWeekSpent:o,categoryBreakdown:l,goalProgress:u,currentBalance:d,monthlyBudget:h,noSpendStreak:m}=e,x=r.goal,g=x?x.title:"your savings goal",v=Ut(s-o);let M=null,E;r.entries.length===0?E="No entries logged yet — add your first income or expense to compare weeks.":o===0?(M=null,E=`${Ye(s)} spent this week (${Ye(0)} last week).`):(M=Ut(v/o*100),v>0?E=`${Ye(s)} spent this week — up ${M}% vs last week (${Ye(o)}).`:v<0?E=`${Ye(s)} spent this week — down ${Math.abs(M)}% vs last week (${Ye(o)}).`:E=`${Ye(s)} spent this week — matching last week (${Ye(o)}).`);const T=r.entries.filter(ue=>ue.date<=t);let S=null;for(const ue of T)(S===null||ue.date<S)&&(S=ue.date);const _=S===null?1:Math.max(1,ea(S,t)+1),L=T.length===0?0:Ut(d/_),N=l[0]??null;let A=null,B=0,I=0,U=null,V;if(!N)V="Log your first expense to spot top spending leaks and 20% trim opportunities.";else if(A=N.category,B=N.amount,I=Ut(N.amount*.2),u!=null&&u.isAchieved)U=null,V=`Goal achieved! Trimming ${N.category} by 20% would keep an extra ${Ye(I)} in reserve.`;else if(u&&L>0&&I>0){const ue=Math.min(u.amountRemaining,I);U=Math.max(1,Math.round(ue/L)),V=`Trimming ${N.category} by 20% frees ${Ye(I)}, shaving roughly ${U} day(s) off your ${g} timeline.`}else U=null,V=`Trimming ${N.category} by 20% frees ${Ye(I)} toward ${g} once net savings turn positive.`;const P=(u==null?void 0:u.dailyNeeded)??null;let R;if(!x||!u)R=T.length===0?"Set a savings goal and log your first entry to see live daily pace coaching.":`You're averaging ${Ye(L)}/day net — set a savings goal to measure against a target date.`;else if(u.isAchieved)R=`You've already hit your ${Ye(x.targetAmount)} target for ${x.title}!`;else if(L<=0)R=P!==null?`Net savings pace is currently ${Ye(L)}/day; aim for ${Ye(P)}/day to stay on schedule.`:`Net savings pace is currently ${Ye(L)}/day; add income or pause spends to rebuild momentum.`;else if(P!==null)if(L>=P)R=`On track! Your ${Ye(L)}/day net pace beats the ${Ye(P)}/day needed.`;else{const ue=Ut(P-L);R=`Close the gap: your ${Ye(L)}/day pace trails the ${Ye(P)}/day target by ${Ye(ue)}/day.`}else R=`You're saving ${Ye(L)}/day overall — update your target date to lock in a fresh daily milestone.`;let z;r.entries.length===0&&!x?z="Welcome to MoneyWise! Set your first goal and log an entry to activate personal coaching.":u!=null&&u.isAchieved&&x?z=`Goal unlocked! Keep guarding your ${Ye(d)} balance.`:d<0?z=`Deficit alert: recover ${Ye(Math.abs(d))} before resuming extra spends.`:(h==null?void 0:h.status)==="over"?z=`Budget cap crossed this month — lean on no-spend days to protect ${g}.`:x&&u&&P!==null&&L>=P?z=`Steady pace! At ${Ye(L)}/day, ${x.title} is well within reach.`:x&&u?z=`${Ye(u.amountRemaining)} left for ${x.title} — small daily trims add up fast.`:z=`Current balance is ${Ye(d)} — add a target goal to turn tracking into a plan.`;const ie=h?m.currentStreak>=3?`${m.currentStreak}-day no-spend streak active with ${Ye(h.remaining)} remaining in your monthly budget.`:`Current no-spend streak: ${m.currentStreak} day(s) (best: ${m.bestStreak}). Monthly budget usage is ${h.usagePercent}%.`:r.entries.length===0?"Start logging transactions to track your no-spend streak. Set a monthly budget cap for spend warnings.":`Current no-spend streak: ${m.currentStreak} day(s) (best: ${m.bestStreak}). Add a monthly budget cap for spend alerts.`,q=[{id:"pace",title:"Goal Pace Check",detail:R,tone:u!=null&&u.isAchieved||P!==null&&L>=P?"positive":L<0?"caution":"neutral"},{id:"leak",title:"20% Category Trim",detail:V,tone:N?"neutral":"positive"},{id:"streak-budget",title:"Streak & Budget Guard",detail:ie,tone:(h==null?void 0:h.status)==="over"?"caution":m.currentStreak>=3?"positive":"neutral"}],ae=[{id:"hit-goal-faster",question:"How do I hit my goal faster?",answer:!x||!u?"Set a target amount and date in the Savings Goal card first so I can calculate your daily saving target.":u.isAchieved?`You've already reached ${x.title}! Set a higher stretch target or keep building your ${m.currentStreak}-day streak.`:N?h?`${V} Stacking 2 more no-spend days this week also protects your ${Ye(h.limit)} budget.`:`${V} Stacking 2 more no-spend days this week will push you closer to ${x.title}.`:`Log pocket money or side-gig income and protect no-spend days to close the ${Ye(u.amountRemaining)} gap.`},{id:"where-money-going",question:"Where is my money going?",answer:N?`Your #1 expense is ${N.category} at ${Ye(N.amount)} (${N.percentage}% of ${Ye(e.totalSpent)} total spent across ${l.length} categor${l.length===1?"y":"ies"}).`:"You have ₹0 in expenses logged so far — every rupee received is still in your balance."},{id:"week-vs-last-week",question:"How is this week vs last week?",answer:E}];return{coachHeadline:z,weeklyComparison:{thisWeekSpent:s,prevWeekSpent:o,deltaAmount:v,deltaPercent:M,summary:E},topLeakSimulation:{category:A,currentSpent:B,trim20Savings:I,daysSaved:U,summary:V},paceVerdict:{dailyNetPace:L,dailyNeeded:P,summary:R},insights:q,qaItems:ae}}const hv="modulepreload",pv=function(r,e){return new URL(r,e).href},ym={},Sm=function(e,t,s){let o=Promise.resolve();if(t&&t.length>0){let u=function(x){return Promise.all(x.map(g=>Promise.resolve(g).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};const d=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),m=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));o=u(t.map(x=>{if(x=pv(x,s),x in ym)return;ym[x]=!0;const g=x.endsWith(".css"),v=g?'[rel="stylesheet"]':"";if(!!s)for(let T=d.length-1;T>=0;T--){const S=d[T];if(S.href===x&&(!g||S.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${x}"]${v}`))return;const E=document.createElement("link");if(E.rel=g?"stylesheet":hv,g||(E.as="script"),E.crossOrigin="",E.href=x,m&&E.setAttribute("nonce",m),document.head.appendChild(E),g)return new Promise((T,S)=>{E.addEventListener("load",T),E.addEventListener("error",()=>S(new Error(`Unable to preload CSS for ${x}`)))})}))}function l(u){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=u,window.dispatchEvent(d),!d.defaultPrevented)throw u}return o.then(u=>{for(const d of u||[])d.status==="rejected"&&l(d.reason);return e().catch(l)})};function Xg(){const r="AIzaSyAMCWXK2LwWRcaDZvgMr2dWIf0bBixwnwI".trim()||"",e="moneywise-prabhas-2026.firebaseapp.com".trim()||"",t="moneywise-prabhas-2026".trim()||"",s="1:611254455605:web:f52c5ca6675ea0e060907c".trim()||"";return!r||!e||!t||!s?null:{apiKey:r,authDomain:e,projectId:t,appId:s}}function mv(){return Xg()!==null}let yl=null;async function Ef(){const r=Xg();return r?(yl||(yl=(async()=>{try{const[{initializeApp:e,getApps:t},s]=await Promise.all([Sm(()=>import("./index.esm-B0jjzmzK.js"),__vite__mapDeps([0,1]),import.meta.url),Sm(()=>import("./index.esm-DNmlrX0J.js"),__vite__mapDeps([2,1]),import.meta.url)]),o=t().length>0?t()[0]:e(r);return{auth:s.getAuth(o),GoogleAuthProvider:s.GoogleAuthProvider,signInWithPopup:s.signInWithPopup,signOut:s.signOut,onAuthStateChanged:s.onAuthStateChanged}}catch{return yl=null,null}})()),yl):null}function $g(r){var e;return r?{uid:r.uid,displayName:r.displayName||((e=r.email)==null?void 0:e.split("@")[0])||"Google User",email:r.email||"",photoURL:r.photoURL||null}:null}async function gv(r){const e=await Ef();return e?e.onAuthStateChanged(e.auth,t=>{r($g(t))}):(r(null),()=>{})}async function xv(){const r=await Ef();if(!r)return{ok:!1,error:"Google Sign-In is not connected to a Firebase project yet. Configure VITE_FIREBASE_* environment variables to enable it."};try{const e=new r.GoogleAuthProvider;e.setCustomParameters({prompt:"select_account"});const t=await r.signInWithPopup(r.auth,e),s=$g(t.user);return s?{ok:!0,user:s}:{ok:!1,error:"Google sign-in returned no user profile."}}catch(e){const t=typeof e=="object"&&e!==null&&"code"in e?String(e.code):"";return t==="auth/popup-closed-by-user"?{ok:!1,error:"Sign-in popup was closed before completing."}:t==="auth/unauthorized-domain"?{ok:!1,error:"This domain is not yet authorized in Firebase Authentication settings."}:{ok:!1,error:"Google Sign-In failed. Please try again."}}}async function _v(){const r=await Ef();if(r)try{await r.signOut(r.auth)}catch{}}const vv="0x4AAAAAAHEDtslpxUUp3s1p".trim()||"0x4AAAAAAHEDtslpxUUp3s1p",Yg=("https://moneywise-security-api.vmasprabhas09.workers.dev".trim()||"https://moneywise-security-api.vmasprabhas09.workers.dev").replace(/\/+$/,""),Ql="moneywise:v1:human_pass",yv=2*1024*1024,qg=5e3,Sv=new Set(["__proto__","constructor","prototype"]);function Kg(r){return JSON.parse(r,(e,t)=>{if(Sv.has(e))throw new Error("Unsafe key detected in JSON payload.");return t})}function Mv(r){return/^[=+\-@\t\r]/.test(r)?`'${r}`:r}const Mm=new Map;function Ev(r,e=350){const t=Date.now(),s=Mm.get(r)??0;return t-s<e?!1:(Mm.set(r,t),!0)}function wv(){try{const r=window.sessionStorage.getItem(Ql);if(!r)return null;const e=Kg(r);return!e||typeof e.token!="string"||typeof e.expiresAt!="number"||e.expiresAt<=Date.now()||e.action!=="verify_human"&&e.action!=="auth_gate"||typeof e.hostname!="string"?(window.sessionStorage.removeItem(Ql),null):e}catch{return null}}function Tv(r){try{window.sessionStorage.setItem(Ql,JSON.stringify(r))}catch{}}function bv(){try{window.sessionStorage.removeItem(Ql)}catch{}}async function Av(r){if(r.websiteHoneypot&&r.websiteHoneypot.trim().length>0)return{ok:!1,error:"Verification rejected."};if(!r.token||r.token.length>2048)return{ok:!1,error:"Please complete the human verification challenge."};try{const e=await fetch(`${Yg}/api/verify-turnstile`,{method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(12e3),body:JSON.stringify({token:r.token,action:r.action,website:r.websiteHoneypot??""})}),t=await e.json().catch(()=>null);if(!e.ok||!(t!=null&&t.verified)||!t.verificationToken||!t.expiresAt)return{ok:!1,error:(t==null?void 0:t.error)||(e.status===429?"Too many verification attempts. Please wait a minute.":"Bot verification failed. Please retry the challenge.")};const s={token:t.verificationToken,action:t.action??r.action,hostname:t.hostname??window.location.hostname,expiresAt:t.expiresAt};return Tv(s),{ok:!0,pass:s}}catch{return{ok:!1,error:"Could not reach the verification server. Please retry."}}}async function Cv(r){try{const e=await fetch(`${Yg}/api/verify-session`,{method:"GET",headers:{Authorization:`Bearer ${r.token}`},signal:AbortSignal.timeout(8e3)});if(!e.ok)return!1;const t=await e.json().catch(()=>null);return!!(t!=null&&t.valid)}catch{return!1}}const Zg="moneywise:v1:sound";let qa=null,Ad=null;const Em=new Map,Rv={click:35,toggle:40,coin:80,spend:80,edit:80,delete:60,error:140,jar:110,celebrate:300};function Jl(){try{if(typeof globalThis<"u"&&"localStorage"in globalThis)return globalThis.localStorage}catch{return}}function Pv(){if(typeof window>"u")return;const r=window;return r.AudioContext??r.webkitAudioContext}function Nv(){if(typeof window>"u"||typeof window.matchMedia!="function")return!1;try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Dv(r=Jl()){if(!r)return null;try{const e=r.getItem(Zg);return e==="on"||e==="off"?e:null}catch{return null}}function Cd(r=Jl(),e=Nv()){const t=r===Jl()&&Ad!==null?Ad:Dv(r);return t==="on"?!0:t==="off"?!1:!e}function Lv(r,e=Jl()){const t=r?"on":"off";if(Ad=t,e)try{e.setItem(Zg,t)}catch{}return r&&wf(),r}function wf(){try{if(!qa){const r=Pv();if(!r)return null;qa=new r}return qa.state==="suspended"&&qa.resume().catch(()=>{}),qa}catch{return null}}function mn(r,e){const t=r.currentTime+e.startOffset,s=Math.min(e.attack??.005,e.duration*.4),o=t+e.duration,l=r.createOscillator(),u=r.createGain();l.type=e.type??"triangle",l.frequency.setValueAtTime(e.freq,t),e.endFreq!==void 0&&e.endFreq>0&&l.frequency.exponentialRampToValueAtTime(e.endFreq,o),u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(e.peakGain,t+s),u.gain.exponentialRampToValueAtTime(1e-4,o),l.connect(u),u.connect(r.destination),l.start(t),l.stop(o+.015)}function Ka(r,e,t,s,o){const l=Math.max(1,Math.floor(r.sampleRate*t)),u=r.createBuffer(1,l,r.sampleRate),d=u.getChannelData(0);for(let g=0;g<l;g+=1){const v=1-g/l;d[g]=(Math.random()*2-1)*v*v}const h=r.createBufferSource();h.buffer=u;const m=r.createBiquadFilter();m.type="bandpass",m.frequency.setValueAtTime(s,r.currentTime+e),m.Q.setValueAtTime(1.8,r.currentTime+e);const x=r.createGain();x.gain.setValueAtTime(o,r.currentTime+e),h.connect(m),m.connect(x),x.connect(r.destination),h.start(r.currentTime+e)}function ut(r,e){if(!(e!=null&&e.force)&&!Cd())return!1;const t=Date.now(),s=Em.get(r)??0;if(t-s<Rv[r])return!1;Em.set(r,t);const o=wf();if(!o||o.state==="closed")return!1;try{switch(r){case"click":Ka(o,0,.018,2600,.055),mn(o,{freq:760,endFreq:420,type:"triangle",startOffset:0,duration:.032,peakGain:.07,attack:.002});break;case"toggle":mn(o,{freq:620,endFreq:940,type:"sine",startOffset:0,duration:.04,peakGain:.065,attack:.003}),Ka(o,.008,.014,3200,.035);break;case"coin":mn(o,{freq:1046.5,type:"sine",startOffset:0,duration:.14,peakGain:.11,attack:.004}),mn(o,{freq:1568,type:"sine",startOffset:.055,duration:.21,peakGain:.12,attack:.004}),mn(o,{freq:2093,type:"triangle",startOffset:.055,duration:.12,peakGain:.035,attack:.004});break;case"spend":mn(o,{freq:330,endFreq:247,type:"triangle",startOffset:0,duration:.11,peakGain:.11,attack:.005}),Ka(o,0,.02,950,.045);break;case"edit":mn(o,{freq:659.25,type:"triangle",startOffset:0,duration:.075,peakGain:.085,attack:.004}),mn(o,{freq:880,type:"sine",startOffset:.055,duration:.12,peakGain:.095,attack:.004});break;case"delete":Ka(o,0,.045,1400,.06),mn(o,{freq:390,endFreq:175,type:"sine",startOffset:0,duration:.095,peakGain:.085,attack:.004});break;case"error":mn(o,{freq:196,endFreq:165,type:"sawtooth",startOffset:0,duration:.07,peakGain:.045,attack:.005}),mn(o,{freq:165,endFreq:138,type:"triangle",startOffset:.08,duration:.095,peakGain:.075,attack:.005});break;case"jar":mn(o,{freq:880,endFreq:865,type:"sine",startOffset:0,duration:.18,peakGain:.075,attack:.002}),mn(o,{freq:1318.5,type:"sine",startOffset:.025,duration:.22,peakGain:.065,attack:.002}),Ka(o,0,.015,4200,.04);break;case"celebrate":mn(o,{freq:523.25,type:"triangle",startOffset:0,duration:.14,peakGain:.09}),mn(o,{freq:659.25,type:"triangle",startOffset:.07,duration:.14,peakGain:.095}),mn(o,{freq:783.99,type:"sine",startOffset:.14,duration:.18,peakGain:.1}),mn(o,{freq:1046.5,type:"sine",startOffset:.22,duration:.28,peakGain:.11});break}return!0}catch{return!1}}const Iv=1e7,wm=160,Tm=60,bm=40;function Fv(r){const e=typeof r=="string"?r.trim():"";return e.length>bm?{ok:!1,error:`Name must be ${bm} characters or fewer.`}:{ok:!0,value:e}}function oa(r){if(typeof r!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(r))return!1;const[e,t,s]=r.split("-"),o=Number(e),l=Number(t),u=Number(s),d=new Date(o,l-1,u);return d.getFullYear()===o&&d.getMonth()===l-1&&d.getDate()===u}function Tf(r){const e=typeof r=="number"?Number.isFinite(r)?String(r):"":typeof r=="string"?r.trim():"";if(!e)return{ok:!1,error:"Please enter a positive amount greater than ₹0."};if(!/^\d+(\.\d+)?$/.test(e))return{ok:!1,error:"Enter a valid positive number using digits and at most one decimal point."};const t=Number(e);if(!Number.isFinite(t))return{ok:!1,error:"Amount must be a finite number."};if(t>Iv)return{ok:!1,error:"Amount cannot exceed ₹1,00,00,000."};const s=Ut(t);return s<=0?{ok:!1,error:"Amount must be greater than ₹0.00."}:{ok:!0,value:s}}function Uv(r){const e=typeof r.date=="string"?r.date.trim():"";if(!e)return{ok:!1,error:"Date is required (YYYY-MM-DD)."};if(!oa(e))return{ok:!1,error:"Please enter a valid calendar date in YYYY-MM-DD format."};if(r.type!=="in"&&r.type!=="out")return{ok:!1,error:"Entry type must be Money In or Money Out."};const t=typeof r.category=="string"?r.category.trim():"";if(!t)return{ok:!1,error:"Please select a category."};const s=Tf(r.amount);if(!s.ok)return s;const o=typeof r.note=="string"?r.note.trim():"";return o.length>wm?{ok:!1,error:`Note must be ${wm} characters or fewer.`}:{ok:!0,value:{date:e,type:r.type,category:t,amount:s.value,note:o}}}function kv(r){const e=typeof r.title=="string"?r.title.trim():"";if(!e)return{ok:!1,error:"Goal title is required."};if(e.length>Tm)return{ok:!1,error:`Goal title must be ${Tm} characters or fewer.`};const t=Tf(r.targetAmount);if(!t.ok)return t;const s=typeof r.targetDate=="string"?r.targetDate.trim():"";return s?oa(s)?{ok:!0,value:{title:e,targetAmount:t.value,targetDate:s}}:{ok:!1,error:"Please enter a valid target calendar date in YYYY-MM-DD format."}:{ok:!1,error:"Target date is required (YYYY-MM-DD)."}}function Bv(r){const e=Tf(r.limit);return e.ok?{ok:!0,value:{limit:e.value}}:e}const bf="moneywise:v2:state",Qg="moneywise:v1:state",Sl={type:"all",category:"all",dateFrom:"",dateTo:"",search:""};function so(){return{version:2,studentName:"",entries:[],goal:null,monthlyBudget:null}}function Br(r){return[...r].sort((e,t)=>{const s=t.date.localeCompare(e.date);if(s!==0)return s;const o=t.createdAt-e.createdAt;return o!==0?o:t.id.localeCompare(e.id)})}function Ov(r,e){const t=e.dateFrom.trim(),s=e.dateTo.trim(),o=t.length>0&&oa(t),l=s.length>0&&oa(s),u=e.search.trim().toLowerCase();return r.filter(d=>!(e.type!=="all"&&d.type!==e.type||e.category!=="all"&&d.category!==e.category||o&&d.date<t||l&&d.date>s||u.length>0&&![d.note.toLowerCase(),d.category.toLowerCase(),d.date.toLowerCase(),String(d.amount).toLowerCase()].some(m=>m.includes(u))))}function Jg(r){if(!r||typeof r!="object")return!1;const e=r;return!(typeof e.title!="string"||e.title.trim().length===0||typeof e.targetAmount!="number"||!Number.isFinite(e.targetAmount)||Ut(e.targetAmount)<=0||e.targetAmount>1e7||typeof e.targetDate!="string"||!oa(e.targetDate))}function e0(r){if(!r||typeof r!="object")return!1;const e=r;return!(typeof e.limit!="number"||!Number.isFinite(e.limit)||Ut(e.limit)<=0||e.limit>1e7)}function t0(r){if(!r||typeof r!="object")return!1;const e=r;return!(typeof e.id!="string"||e.id.trim().length===0||typeof e.date!="string"||!oa(e.date)||e.type!=="in"&&e.type!=="out"||typeof e.category!="string"||e.category.trim().length===0||typeof e.amount!="number"||!Number.isFinite(e.amount)||Ut(e.amount)<=0||e.amount>1e7||typeof e.note!="string"||typeof e.createdAt!="number"||!Number.isFinite(e.createdAt)||typeof e.updatedAt!="number"||!Number.isFinite(e.updatedAt))}function n0(r){if(!r||typeof r!="object")return!1;const e=r;return!(e.version!==2||typeof e.studentName!="string"||e.studentName.length>40||!Array.isArray(e.entries)||e.entries.length>qg||!e.entries.every(t0)||e.goal!==null&&!Jg(e.goal)||e.monthlyBudget!==null&&!e0(e.monthlyBudget))}function i0(r){if(!r||typeof r!="object")return!1;const e=r;return!(e.version!==1||typeof e.studentName!="string"||e.studentName.trim().length===0||!Array.isArray(e.entries)||e.entries.length>qg||!e.entries.every(t0)||!Jg(e.goal)||!e0(e.monthlyBudget))}function zv(r){return r.studentName.trim()==="Kabir"&&r.goal.title.trim()==="Headphones"&&r.goal.targetAmount===2e3&&r.monthlyBudget.limit===1500?r.entries.every(t=>t.id.startsWith("sample-entry-")):!1}function r0(r){return{version:2,studentName:r.studentName.trim()==="Kabir"?"":r.studentName.trim(),entries:Br(r.entries),goal:{title:r.goal.title.trim(),targetAmount:Ut(r.goal.targetAmount),targetDate:r.goal.targetDate},monthlyBudget:{limit:Ut(r.monthlyBudget.limit)}}}function Af(){try{if(typeof globalThis<"u"&&"localStorage"in globalThis)return globalThis.localStorage}catch{return}}function Hv(r=Af()){if(!r)return so();try{const e=r.getItem(bf);if(e){const s=JSON.parse(e);return n0(s)?{...s,studentName:s.studentName.trim(),entries:Br(s.entries)}:so()}const t=r.getItem(Qg);if(t){const s=JSON.parse(t);if(i0(s)&&!zv(s))return r0(s)}return so()}catch{return so()}}function Ml(r,e=Af()){if(!e)return!1;try{const t={...r,version:2,studentName:r.studentName.trim(),entries:Br(r.entries)};return e.setItem(bf,JSON.stringify(t)),!0}catch{return!1}}function Vv(r=Af()){if(!r)return!1;try{return r.removeItem(bf),r.removeItem(Qg),!0}catch{return!1}}function Gv(r){const e={...r,version:2,studentName:r.studentName.trim(),entries:Br(r.entries)};return JSON.stringify(e,null,2)}function jv(r){if(typeof r!="string"||r.trim().length===0)return{ok:!1,error:"Backup file is empty."};if(r.length>yv)return{ok:!1,error:"Backup file exceeds the 2 MB safety limit."};let e;try{e=Kg(r)}catch{return{ok:!1,error:"Invalid or unsafe JSON file. Choose a valid MoneyWise backup."}}return n0(e)?{ok:!0,value:{...e,studentName:e.studentName.trim(),entries:Br(e.entries)}}:i0(e)?{ok:!0,value:r0(e)}:{ok:!1,error:"Backup schema does not match MoneyWise. Export a fresh backup and try again."}}function Za(r,e=!0){const t=String(r),s=e?Mv(t):t;return/[",\r\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s}function Wv(r){const e=["Date","Type","Category","Amount (INR)","Note"],s=Br(r).map(o=>[Za(o.date,!1),Za(o.type==="in"?"Money In":"Money Out"),Za(o.category),Za(Ut(o.amount).toFixed(2),!1),Za(o.note)]);return[e.join(","),...s.map(o=>o.join(","))].join(`\r
`)}function Xv(){return typeof globalThis<"u"&&globalThis.crypto&&typeof globalThis.crypto.randomUUID=="function"?globalThis.crypto.randomUUID():`mw_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}const Am="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",$v=12e3;let Qa=null;function Yv(){return typeof window>"u"||window.turnstile?Promise.resolve():(Qa||(Qa=new Promise((r,e)=>{const t=document.querySelector(`script[src="${Am}"]`);if(t){t.addEventListener("load",()=>r(),{once:!0}),t.addEventListener("error",()=>{Qa=null,e(new Error("turnstile_load_failed"))},{once:!0});return}const s=document.createElement("script");s.src=Am,s.async=!0,s.defer=!0,s.onload=()=>r(),s.onerror=()=>{Qa=null,e(new Error("turnstile_load_failed"))},document.head.appendChild(s)})),Qa)}function qv({action:r,resetNonce:e,onToken:t,onError:s}){const o=Ce.useRef(null),l=Ce.useRef(null),u=Ce.useRef(null),[d,h]=Ce.useState(!1),[m,x]=Ce.useState(null),[g,v]=Ce.useState(!1),[M,E]=Ce.useState(0),T=Ce.useRef(t);T.current=t;const S=Ce.useRef(s);S.current=s;const _=()=>{u.current!==null&&(window.clearTimeout(u.current),u.current=null)},L=()=>{_(),v(!1),u.current=window.setTimeout(()=>{v(!0)},$v)};Ce.useEffect(()=>{let A=!0;return h(!1),x(null),L(),Yv().then(()=>{if(!(!A||!o.current||!window.turnstile)){if(l.current){try{window.turnstile.remove(l.current)}catch{}l.current=null}o.current.innerHTML="",l.current=window.turnstile.render(o.current,{sitekey:vv,action:r,theme:"light",callback:B=>{_(),v(!1),x(null),T.current(B)},"expired-callback":()=>{T.current(null),x("Challenge expired. Click Retry Check to get a fresh one."),L()},"timeout-callback":()=>{var I;_(),T.current(null);const B="Verification timed out. Click Retry Check to try again.";x(B),(I=S.current)==null||I.call(S,B)},"unsupported-callback":()=>{var I;_(),T.current(null);const B="This browser or embedded WebView is unsupported by Turnstile. Open the app in Chrome, Edge, Firefox, or Safari.";x(B),(I=S.current)==null||I.call(S,B)},"error-callback":B=>{var U;_(),T.current(null);const I=B?`Cloudflare Turnstile error (${B}). Click Retry Check or open in a standard browser tab.`:"Verification challenge encountered an error. Click Retry Check.";return x(I),(U=S.current)==null||U.call(S,I),!0}})}}).catch(()=>{var B;A&&(_(),h(!0),T.current(null),(B=S.current)==null||B.call(S,"Unable to load Cloudflare Turnstile script (check connection or blocker)."))}),()=>{if(A=!1,_(),l.current&&window.turnstile){try{window.turnstile.remove(l.current)}catch{}l.current=null}}},[r,M]),Ce.useEffect(()=>{if(e!==0){if(x(null),L(),l.current&&window.turnstile)try{window.turnstile.reset(l.current)}catch{E(A=>A+1)}else E(A=>A+1);T.current(null)}},[e]);const N=()=>{if(ut("click"),x(null),h(!1),T.current(null),L(),l.current&&window.turnstile)try{window.turnstile.reset(l.current);return}catch{}E(A=>A+1)};return y.jsxs("div",{className:"min-h-[68px] min-w-0 space-y-2",children:[y.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[y.jsx("div",{ref:o,"data-testid":"turnstile-widget-container"}),y.jsxs("button",{type:"button","data-testid":"turnstile-retry-btn",onClick:N,className:"inline-flex items-center gap-1 rounded-lg border-2 border-[#18181B] bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B] hover:bg-[#FFD84D]",children:[y.jsx($_,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:"Retry Check"})]})]}),(d||m)&&y.jsx("p",{className:"rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-2.5 py-1.5 text-xs font-bold text-[#C82A0E]",children:m||"Could not load Cloudflare Turnstile challenge. Check your internet connection or ad blocker."}),g&&!d&&!m&&y.jsxs("p",{role:"status","data-testid":"turnstile-slow-hint",className:"rounded-lg border-2 border-[#18181B] bg-[#FFFBEA] px-2.5 py-2 text-xs font-semibold leading-snug text-[#18181B]",children:["Still verifying? Embedded / in-app browsers, ad blockers, VPNs, or an off-sync system clock can stall Cloudflare Turnstile. Try"," ",y.jsx("strong",{children:"Retry Check"}),", pause content blockers, or open this page in a regular Chrome, Edge, or Safari tab."]})]})}function Kv({user:r,humanPass:e,onHumanVerified:t,onClearHumanPass:s,onUserSignedIn:o,onUserSignedOut:l}){const[u,d]=Ce.useState(null),[h,m]=Ce.useState(0),[x,g]=Ce.useState(""),[v,M]=Ce.useState(!1),[E,T]=Ce.useState(!1),[S,_]=Ce.useState(null),L=mv(),N=!!(e&&e.expiresAt>Date.now()),A=async()=>{if(!u){ut("error"),_({tone:"error",text:"Please complete the Cloudflare Turnstile check first."});return}M(!0),_(null);const V=await Av({token:u,action:"verify_human",websiteHoneypot:x});if(M(!1),m(P=>P+1),d(null),!V.ok){ut("error"),_({tone:"error",text:V.error});return}ut("edit"),t(V.pass),_({tone:"ok",text:"Human check verified via Cloudflare Worker (valid for 15 minutes)."})},B=async()=>{if(!N){ut("error"),_({tone:"error",text:"Complete the Cloudflare Turnstile check first to guard sign-in against bots."});return}T(!0),_(null);const V=await xv();if(T(!1),!V.ok){ut("error"),_({tone:L?"error":"info",text:V.error});return}ut("celebrate"),o(V.user),_({tone:"ok",text:`Signed in as ${V.user.email}.`})},I=async()=>{ut("click"),await _v(),l(),_({tone:"info",text:"Signed out. Continuing in local guest mode."})},U=()=>{ut("click"),bv(),s(),m(V=>V+1),_({tone:"info",text:"Verification pass cleared."})};return y.jsxs("div",{id:"security-account-panel","data-testid":"security-account-panel",className:"mt-4 rounded-2xl border-2 border-[#18181B] bg-white p-4 shadow-[4px_4px_0px_#18181B]",children:[y.jsxs("div",{className:"grid grid-cols-1 gap-4 lg:grid-cols-2",children:[y.jsxs("div",{className:"rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3.5",children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("span",{"aria-hidden":"true",className:`flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#18181B] ${N?"bg-[#B8F26B]":"bg-[#FFD84D]"}`,children:N?y.jsx(Td,{className:"h-4 w-4 text-[#18181B]"}):y.jsx(jg,{className:"h-4 w-4 text-[#18181B]"})}),y.jsxs("div",{children:[y.jsx("h3",{className:"text-sm font-extrabold text-[#18181B]",children:"Bot Protection (Cloudflare Turnstile)"}),y.jsx("p",{className:"text-[11px] font-semibold text-[#52525B]",children:"Verified server-side with rate limiting & origin binding"})]})]}),y.jsx("span",{className:`zine-pill px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${N?"bg-[#B8F26B] text-[#18181B]":"bg-[#F3EFE4] text-[#52525B]"}`,children:N?"Verified":"Optional / Before Sign-In"})]}),y.jsxs("div",{"aria-hidden":"true",className:"hidden",children:[y.jsx("label",{htmlFor:"security-website-trap",children:"Leave empty"}),y.jsx("input",{id:"security-website-trap",type:"text",tabIndex:-1,autoComplete:"off",value:x,onChange:V=>g(V.target.value)})]}),N&&e?y.jsxs("div",{className:"mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#18181B] bg-[#F4FCE8] px-3 py-2 text-xs font-bold text-[#15803D]",children:[y.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[y.jsx(Sf,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),"Verified on ",e.hostname," until"," ",new Date(e.expiresAt).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})]}),y.jsx("button",{type:"button",onClick:U,className:"rounded-md border border-[#18181B] bg-white px-2 py-0.5 text-[11px] font-extrabold text-[#18181B] hover:bg-[#FFD84D]",children:"Re-verify"})]}):y.jsxs("div",{className:"mt-3 space-y-2.5",children:[y.jsx(qv,{action:"verify_human",resetNonce:h,onToken:d,onError:V=>_({tone:"error",text:V})}),y.jsxs("button",{type:"button","data-testid":"verify-human-btn",disabled:v||!u,onClick:A,className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#FFD84D] px-3.5 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#B8F26B] disabled:cursor-not-allowed disabled:opacity-55",children:[y.jsx(Td,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:v?"Verifying...":"Confirm I Am Human"})]})]})]}),y.jsxs("div",{className:"flex flex-col justify-between rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3.5",children:[y.jsxs("div",{children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:y.jsx(U_,{className:"h-4 w-4"})}),y.jsxs("div",{children:[y.jsx("h3",{className:"text-sm font-extrabold text-[#18181B]",children:"Optional Google Sign-In"}),y.jsx("p",{className:"text-[11px] font-semibold text-[#52525B]",children:"Guest mode stays open • Sign-in guarded by Turnstile"})]})]}),y.jsx("span",{className:"zine-pill bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#18181B]",children:r?"Signed In":L?"Ready":"Setup Pending"})]}),r?y.jsxs("div",{className:"mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-[#18181B] bg-white p-3",children:[y.jsxs("div",{className:"flex min-w-0 items-center gap-2.5",children:[r.photoURL?y.jsx("img",{src:r.photoURL,alt:r.displayName,className:"h-9 w-9 shrink-0 rounded-full border-2 border-[#18181B] object-cover"}):y.jsx("span",{className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#18181B] bg-[#B8F26B] text-sm font-extrabold text-[#18181B]",children:r.displayName.slice(0,1).toUpperCase()}),y.jsxs("div",{className:"min-w-0",children:[y.jsx("p",{className:"truncate text-sm font-extrabold text-[#18181B]",children:r.displayName}),y.jsx("p",{className:"truncate text-xs font-semibold text-[#52525B]",children:r.email})]})]}),y.jsxs("button",{type:"button","data-testid":"google-signout-btn",onClick:I,className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-1.5 text-xs font-extrabold text-[#18181B] hover:bg-[#FFF1EE]",children:[y.jsx(j_,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:"Sign Out"})]})]}):y.jsxs("div",{className:"mt-3 space-y-2.5",children:[y.jsx("p",{className:"text-xs font-medium leading-relaxed text-[#52525B]",children:L?"Complete the Turnstile check on the left, then sign in with your Google account.":"Guest mode is active with zero login required. Link a Firebase project (VITE_FIREBASE_*) to enable live Google Sign-In."}),y.jsxs("button",{type:"button","data-testid":"google-signin-btn",disabled:E,onClick:B,className:"zine-btn inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#F3EFE4] disabled:cursor-not-allowed disabled:opacity-55",children:[y.jsx("span",{"aria-hidden":"true",className:"flex h-4 w-4 items-center justify-center rounded-full border border-[#18181B] bg-[#3B5BFF] text-[10px] font-extrabold text-white",children:"G"}),y.jsx("span",{children:E?"Opening Google...":L?"Sign in with Google":"Google Sign-In (Awaiting Firebase Setup)"})]})]})]}),y.jsx("p",{className:"mt-3 text-[11px] font-semibold text-[#52525B]",children:"Active protections: Strict CSP • Origin-locked CORS • Honeypot trap • Rate limiting • CSV formula guard • Safe JSON parser"})]})]}),S&&y.jsx("p",{role:S.tone==="error"?"alert":"status","data-testid":"security-panel-status",className:`mt-3 rounded-xl border-2 border-[#18181B] px-3 py-2 text-xs font-bold ${S.tone==="error"?"bg-[#FFF1EE] text-[#C82A0E]":S.tone==="ok"?"bg-[#F4FCE8] text-[#15803D]":"bg-[#F3EFE4] text-[#18181B]"}`,children:S.text})]})}function Zv({studentName:r,entriesCount:e,soundEnabled:t,user:s,humanPass:o,onToggleSound:l,onUpdateStudentName:u,onExportJson:d,onExportCsv:h,onImportJson:m,onClearAllData:x,onHumanVerified:g,onClearHumanPass:v,onUserSignedIn:M,onUserSignedOut:E}){const[T,S]=Ce.useState("none"),_=T==="data",L=T==="security",N=!!(o&&o.expiresAt>Date.now()),[A,B]=Ce.useState(r),[I,U]=Ce.useState(!1),[V,P]=Ce.useState(null),[R,z]=Ce.useState(!1),ie=Ce.useRef(null);Ce.useEffect(()=>{B(r)},[r]);const q=K=>{K.preventDefault();const de=Fv(A);if(!de.ok){ut("error"),P({tone:"error",text:de.error});return}u(de.value),ut("edit"),U(!0),P({tone:"ok",text:de.value?`Profile name updated to ${de.value}.`:"Profile name cleared."}),window.setTimeout(()=>U(!1),1800)},ae=K=>{var ce;const de=(ce=K.target.files)==null?void 0:ce[0];if(K.target.value="",!de)return;const H=new FileReader;H.onload=()=>{const oe=typeof H.result=="string"?H.result:"",k=m(oe);if(!k.ok){ut("error"),P({tone:"error",text:k.error});return}ut("edit"),z(!1),P({tone:"ok",text:`Imported backup with ${k.count} entr${k.count===1?"y":"ies"}.`})},H.onerror=()=>{ut("error"),P({tone:"error",text:"Could not read the selected file. Please try again."})},H.readAsText(de)},ue=()=>{x(),ut("delete"),z(!1),P({tone:"ok",text:"All local data cleared. You are starting fresh."})};return y.jsx("header",{className:"w-full border-b-2 border-[#18181B] bg-[#FBF8F1]/95 backdrop-blur-sm",children:y.jsxs("div",{className:"mx-auto max-w-7xl px-4 py-4 sm:px-6",children:[y.jsxs("div",{className:"flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",children:[y.jsx("div",{className:"flex min-w-0 flex-wrap items-center gap-3",children:y.jsxs("div",{className:"flex items-center gap-2.5",children:[y.jsx("span",{"aria-hidden":"true",className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#B8F26B] font-display text-xl font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B]",children:"₹"}),y.jsxs("div",{className:"min-w-0",children:[y.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[y.jsx("h1",{className:"font-display text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl",children:"MoneyWise"}),y.jsxs("span",{className:"zine-pill hidden items-center gap-1 bg-[#B8F26B] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#18181B] sm:inline-flex",children:[y.jsx(Gg,{className:"h-3 w-3","aria-hidden":"true"}),"On-Device"]})]}),y.jsx("p",{className:"mt-0.5 truncate text-xs font-semibold text-[#52525B] sm:text-sm",children:r?`${r}'s Pocket Ledger • Saved locally in your browser`:"Personal Pocket Ledger • Saved locally in your browser"})]})]})}),y.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[y.jsxs("button",{type:"button","data-testid":"sound-toggle-btn","aria-pressed":t,"aria-label":t?"Mute sound effects":"Enable sound effects",onClick:l,className:`zine-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${t?"bg-[#FFD84D] text-[#18181B]":"bg-[#F3EFE4] text-[#52525B]"}`,children:[t?y.jsx(tv,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}):y.jsx(nv,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:t?"Sound On":"Muted"})]}),y.jsxs("button",{type:"button","data-testid":"security-menu-btn","aria-expanded":L,"aria-controls":"security-account-panel",onClick:()=>{ut("click"),S(K=>K==="security"?"none":"security"),z(!1),P(null)},className:`zine-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold text-[#18181B] sm:text-sm ${L?"bg-[#B8F26B]":N||s?"bg-[#F4FCE8] hover:bg-[#B8F26B]":"bg-white hover:bg-[#F3EFE4]"}`,children:[L?y.jsx(bd,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}):N||s?y.jsx(Td,{className:"h-4 w-4 shrink-0 text-[#15803D]","aria-hidden":"true"}):y.jsx(jg,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:s?s.displayName.split(" ")[0]:N?"Verified":"Security & Login"})]}),y.jsxs("button",{type:"button","data-testid":"data-menu-btn","aria-expanded":_,"aria-controls":"data-backup-panel",onClick:()=>{ut("click"),S(K=>K==="data"?"none":"data"),z(!1),P(null)},className:`zine-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold text-[#18181B] sm:text-sm ${_?"bg-[#B8F26B]":"bg-white hover:bg-[#F3EFE4]"}`,children:[_?y.jsx(bd,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}):y.jsx(k_,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:"Data & Backup"})]})]})]}),L&&y.jsx(Kv,{user:s,humanPass:o,onHumanVerified:g,onClearHumanPass:v,onUserSignedIn:M,onUserSignedOut:E}),_&&y.jsxs("div",{id:"data-backup-panel","data-testid":"data-backup-panel",className:"mt-4 rounded-2xl border-2 border-[#18181B] bg-white p-4 shadow-[4px_4px_0px_#18181B]",children:[y.jsxs("div",{className:"grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end",children:[y.jsxs("form",{onSubmit:q,className:"flex min-w-0 flex-wrap items-end gap-2 lg:col-span-5",children:[y.jsxs("label",{className:"min-w-[160px] flex-1",children:[y.jsx("span",{className:"mb-1 block text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Your Display Name (Optional)"}),y.jsx("input",{type:"text",maxLength:40,"data-testid":"student-name-input",value:A,onChange:K=>B(K.target.value),placeholder:"e.g. Aanya, Rohan, Me",className:"zine-input w-full px-3 py-1.5 text-sm font-semibold"})]}),y.jsxs("button",{type:"submit","data-testid":"student-name-save-btn",className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#3B5BFF] px-3 py-2 text-xs font-extrabold text-white",children:[y.jsx(rc,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:I?"Saved!":"Save Name"})]})]}),y.jsxs("div",{className:"flex flex-wrap items-center gap-2 lg:col-span-7 lg:justify-end",children:[y.jsxs("button",{type:"button","data-testid":"export-json-btn",onClick:()=>{d(),ut("edit"),P({tone:"ok",text:"JSON backup downloaded."})},className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D]",children:[y.jsx(B_,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:"Export JSON"})]}),y.jsxs("button",{type:"button","data-testid":"export-csv-btn",disabled:e===0,onClick:()=>{h(),ut("edit"),P({tone:"ok",text:"CSV ledger downloaded."})},className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D] disabled:cursor-not-allowed disabled:opacity-50",children:[y.jsx(O_,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:"Export CSV"})]}),y.jsx("input",{ref:ie,type:"file",accept:".json,application/json","data-testid":"import-json-input",onChange:ae,className:"hidden"}),y.jsxs("button",{type:"button","data-testid":"import-json-trigger-btn",onClick:()=>{var K;ut("click"),(K=ie.current)==null||K.click()},className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#B8F26B]",children:[y.jsx(ev,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:"Import JSON"})]}),R?y.jsxs("div",{className:"flex items-center gap-1.5",children:[y.jsxs("button",{type:"button","data-testid":"confirm-clear-data-btn",onClick:ue,className:"zine-btn inline-flex items-center gap-1 rounded-xl bg-[#FF6B4A] px-3 py-2 text-xs font-extrabold text-white",children:[y.jsx(co,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:"Confirm Clear"})]}),y.jsx("button",{type:"button","data-testid":"cancel-clear-data-btn",onClick:()=>{ut("click"),z(!1)},className:"zine-btn inline-flex items-center rounded-xl bg-[#F3EFE4] px-2.5 py-2 text-xs font-extrabold text-[#18181B]",children:"Cancel"})]}):y.jsxs("button",{type:"button","data-testid":"clear-data-btn",onClick:()=>{ut("click"),z(!0)},className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-[#C82A0E] hover:bg-[#FFF1EE]",children:[y.jsx(co,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:"Clear All Data"})]})]})]}),V&&y.jsx("p",{role:V.tone==="error"?"alert":"status","data-testid":"data-menu-status",className:`mt-3 rounded-xl border-2 border-[#18181B] px-3 py-2 text-xs font-bold ${V.tone==="error"?"bg-[#FFF1EE] text-[#C82A0E]":"bg-[#F4FCE8] text-[#15803D]"}`,children:V.text})]})]})})}function Qv({totalReceived:r,totalSpent:e,currentBalance:t}){const s=t<0;return y.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4",children:[y.jsxs("article",{className:"zine-card min-w-0 bg-white p-4",children:[y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[y.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Money Received"}),y.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#B8F26B] text-[#18181B]",children:y.jsx(vf,{className:"h-4 w-4"})})]}),y.jsx("p",{"data-testid":"kpi-received",className:"font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold text-[#18181B]",children:Ye(r)}),y.jsx("p",{className:"mt-1 text-xs font-medium text-[#52525B]",children:"Pocket money, gigs & cashback"})]}),y.jsxs("article",{className:"zine-card min-w-0 bg-white p-4",children:[y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[y.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Money Spent"}),y.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FF6B4A] text-white",children:y.jsx(yf,{className:"h-4 w-4"})})]}),y.jsx("p",{"data-testid":"kpi-spent",className:"font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold text-[#18181B]",children:Ye(e)}),y.jsx("p",{className:"mt-1 text-xs font-medium text-[#52525B]",children:"Total tracked expenses"})]}),y.jsxs("article",{className:`zine-card min-w-0 p-4 ${s?"bg-[#FFF0EC]":"bg-[#F3EFE4]"}`,children:[y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[y.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Current Balance"}),y.jsx("span",{"aria-hidden":"true",className:`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] ${s?"bg-[#FF6B4A] text-white":"bg-[#FFD84D] text-[#18181B]"}`,children:y.jsx(iv,{className:"h-4 w-4"})})]}),y.jsx("p",{"data-testid":"kpi-balance",className:`font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold ${s?"text-[#C82A0E]":"text-[#18181B]"}`,children:Ye(t)}),y.jsx("p",{className:"mt-1 text-xs font-medium text-[#52525B]",children:s?"Deficit — pause extra spends":"Available toward goal"})]})]})}function Jv({goal:r,progress:e,onUpdateGoal:t,onClearGoal:s}){const[o,l]=Ce.useState((r==null?void 0:r.title)??""),[u,d]=Ce.useState(r?String(r.targetAmount):""),[h,m]=Ce.useState((r==null?void 0:r.targetDate)??""),[x,g]=Ce.useState(null),[v,M]=Ce.useState(!1);Ce.useEffect(()=>{l((r==null?void 0:r.title)??""),d(r?String(r.targetAmount):""),m((r==null?void 0:r.targetDate)??""),g(null)},[r==null?void 0:r.title,r==null?void 0:r.targetAmount,r==null?void 0:r.targetDate]);const E=S=>{S.preventDefault();const _=kv({title:o,targetAmount:u,targetDate:h});if(!_.ok){ut("error"),g(_.error),M(!1);return}g(null),t(_.value),M(!0),window.setTimeout(()=>M(!1),1800)},T=e?e.remainingDays>0?`${e.remainingDays} day(s) left`:e.remainingDays===0?"Target date is today":`${Math.abs(e.remainingDays)} day(s) past target`:"Not set yet";return y.jsxs("section",{"data-testid":"goal-card","aria-labelledby":"savings-goal-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[y.jsx("div",{className:"flex flex-wrap items-start justify-between gap-2",children:y.jsxs("div",{className:"min-w-0 flex-1",children:[y.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[y.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:y.jsx(Z_,{className:"h-4 w-4"})}),y.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Savings Goal"}),y.jsx("span",{className:`zine-pill px-2.5 py-0.5 text-[11px] font-extrabold ${e!=null&&e.isAchieved?"bg-[#B8F26B] text-[#18181B]":"bg-[#F3EFE4] text-[#18181B]"}`,children:e!=null&&e.isAchieved?"Goal Achieved!":T}),r&&y.jsxs("button",{type:"button","data-testid":"goal-clear-btn","aria-label":"Clear savings goal",onClick:()=>{ut("delete"),s()},className:"ml-auto inline-flex items-center gap-1 rounded-lg border border-[#18181B]/30 bg-white px-2 py-0.5 text-[11px] font-bold text-[#52525B] hover:border-[#18181B] hover:bg-[#FFF1EE] hover:text-[#C82A0E]",children:[y.jsx(co,{className:"h-3 w-3","aria-hidden":"true"}),y.jsx("span",{children:"Clear"})]})]}),r&&e?y.jsxs("div",{className:"mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",children:[y.jsx("h2",{id:"savings-goal-heading",className:"font-display truncate text-xl font-extrabold text-[#18181B] sm:text-2xl",children:r.title}),y.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#52525B]",children:[y.jsxs("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:["Target: ",Ye(r.targetAmount)]}),y.jsxs("span",{className:"inline-flex items-center gap-1",children:[y.jsx(L_,{className:"h-3.5 w-3.5","aria-hidden":"true"}),"By ",r.targetDate]})]})]}):y.jsxs("div",{className:"mt-2",children:[y.jsx("h2",{id:"savings-goal-heading",className:"font-display text-xl font-extrabold text-[#18181B] sm:text-2xl",children:"Set your savings goal"}),y.jsx("p",{className:"mt-0.5 text-xs font-medium text-[#52525B]",children:"Choose something you're saving for, a rupee target, and a deadline to fill the 3D vault."})]})]})}),r&&e?y.jsxs("div",{className:"mt-3",children:[y.jsxs("div",{className:"mb-1.5 flex flex-wrap items-baseline justify-between gap-2",children:[y.jsxs("p",{"data-testid":"goal-progress-text",className:"text-sm font-extrabold text-[#18181B]",children:[y.jsxs("span",{className:"font-mono-num tabular-nums",children:[e.progressPercent,"%"]})," ","funded (",Ye(e.savedTowardGoal)," of"," ",Ye(r.targetAmount),")"]}),y.jsx("span",{className:"font-mono-num tabular-nums text-xs font-bold text-[#52525B]",children:e.isAchieved?"Ready to buy!":`${Ye(e.amountRemaining)} to go`})]}),y.jsx("div",{className:"h-4 w-full overflow-hidden rounded-full border-2 border-[#18181B] bg-[#F3EFE4]",children:y.jsx("div",{"data-testid":"goal-progress-bar",role:"progressbar","aria-label":"Savings goal progress","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":e.progressPercent,style:{width:`${e.progressPercent}%`},className:`h-full transition-[width,background-color] duration-300 ${e.isAchieved?"bg-[#B8F26B]":"bg-[#3B5BFF]"}`})})]}):y.jsx("div",{"data-testid":"goal-progress-text",className:"mt-3 rounded-xl border-2 border-dashed border-[#18181B]/30 bg-[#FBF8F1] px-3 py-2 text-xs font-semibold text-[#52525B]",children:"No goal active yet — once saved, your progress bar and daily target appear here."}),y.jsxs("form",{noValidate:!0,"data-testid":"goal-form",onSubmit:E,className:"mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[y.jsxs("div",{className:"grid grid-cols-1 gap-2.5 sm:grid-cols-[1.2fr_0.9fr_1fr_auto] sm:items-end",children:[y.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[y.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Goal Title"}),y.jsx("input",{type:"text","data-testid":"goal-title-input",value:o,onChange:S=>l(S.target.value),placeholder:"e.g. Headphones",className:"zine-input w-full px-2.5 py-1.5 text-sm font-semibold"})]}),y.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[y.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Target (₹)"}),y.jsx("input",{type:"text",inputMode:"decimal","data-testid":"goal-amount-input",value:u,onChange:S=>d(S.target.value),placeholder:"e.g. 2000",className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"})]}),y.jsxs("div",{className:"flex min-w-0 flex-col gap-1",children:[y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[y.jsx("label",{htmlFor:"goal-date-field",className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Target Date"}),y.jsx("button",{type:"button",onClick:()=>{ut("click"),m(uo(Yn(),30)),g(null)},className:"rounded-md border border-[#18181B] bg-[#F3EFE4] px-1.5 py-0.5 text-[10px] font-bold text-[#18181B] hover:bg-[#FFD84D]",children:"+30d"})]}),y.jsx("input",{id:"goal-date-field",type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"goal-date-input",value:h,onChange:S=>m(S.target.value),className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"})]}),y.jsxs("button",{type:"submit","data-testid":"goal-submit-btn",className:"zine-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FFD84D] px-3.5 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#B8F26B]",children:[y.jsx(rc,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:v?"Saved!":r?"Update Goal":"Save Goal"})]})]}),x&&y.jsx("p",{role:"alert","data-testid":"goal-error",className:"mt-2.5 rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-3 py-1.5 text-xs font-bold text-[#C82A0E]",children:x})]})]})}const Cm={info:{card:"bg-white",badge:"bg-[#3B5BFF] text-white",label:"Insight",Icon:G_},success:{card:"bg-[#F4FCE8]",badge:"bg-[#B8F26B] text-[#18181B]",label:"On Track",Icon:Sf},warning:{card:"bg-[#FFFBEA]",badge:"bg-[#FFD84D] text-[#18181B]",label:"Watch",Icon:Q_},danger:{card:"bg-[#FFF1EE]",badge:"bg-[#FF6B4A] text-white",label:"Alert",Icon:K_}};function ey({alerts:r}){return y.jsxs("section",{"aria-labelledby":"smart-alerts-heading",className:"min-w-0",children:[y.jsxs("div",{className:"mb-3 flex flex-wrap items-center justify-between gap-2",children:[y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FFD84D]",children:y.jsx(N_,{className:"h-4 w-4 text-[#18181B]"})}),y.jsx("h2",{id:"smart-alerts-heading",className:"font-display text-xl font-extrabold text-[#18181B]",children:"Smart Alerts"})]}),y.jsx("span",{className:"zine-pill bg-[#F3EFE4] px-2.5 py-0.5 text-xs font-bold text-[#52525B]",children:"Live recalculation • Last 7 days = This week"})]}),y.jsx("div",{"data-testid":"smart-alerts-list",className:"grid grid-cols-1 gap-3 md:grid-cols-3",children:r.map(e=>{const t=Cm[e.severity]??Cm.info,{Icon:s}=t;return y.jsxs("article",{"data-testid":"smart-alert-item",className:`zine-card flex min-w-0 flex-col justify-between gap-2 p-4 ${t.card}`,children:[y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[y.jsx("h3",{className:"text-sm font-extrabold text-[#18181B]",children:e.title}),y.jsxs("span",{className:`zine-pill inline-flex shrink-0 items-center gap-1 px-2 py-0.5 text-[11px] font-extrabold ${t.badge}`,children:[y.jsx(s,{className:"h-3 w-3","aria-hidden":"true"}),t.label]})]}),y.jsx("p",{className:"text-sm font-medium leading-snug text-[#18181B]",children:e.message})]},e.id)})})]})}const Rm=["#FF6B4A","#3B5BFF","#FFD84D","#B8F26B","#A855F7","#14B8A6"];function ty({breakdown:r,totalSpent:e}){const s=2*Math.PI*56;let o=0;const l=r.map((u,d)=>{const h=e>0?u.amount/e:0,m=h*s,x=-o*s;return o+=h,{...u,color:Rm[d%Rm.length],dashLength:m,dashOffset:x}});return y.jsxs("section",{"data-testid":"category-chart","aria-labelledby":"category-chart-heading",className:"zine-card flex min-w-0 flex-col justify-between bg-white p-4 sm:p-5",children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#FF6B4A] text-white",children:y.jsx(I_,{className:"h-4 w-4"})}),y.jsxs("div",{children:[y.jsx("h2",{id:"category-chart-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Spending by Category"}),y.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"Full ledger expense breakdown"})]})]}),y.jsx("span",{className:"font-mono-num tabular-nums zine-pill bg-[#F3EFE4] px-3 py-1 text-xs font-extrabold text-[#18181B]",children:Ye(e)})]}),e<=0||r.length===0?y.jsxs("div",{className:"mt-5 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#18181B]/35 bg-[#FBF8F1] px-4 py-10 text-center",children:[y.jsx("p",{className:"text-sm font-extrabold text-[#18181B]",children:"No expenses logged yet"}),y.jsx("p",{className:"mt-1 max-w-xs text-xs font-medium text-[#52525B]",children:"Add a Money Out entry below to see your donut breakdown and top spending categories."})]}):y.jsxs("div",{className:"mt-5 grid grid-cols-1 items-center gap-5 sm:grid-cols-[160px_1fr]",children:[y.jsxs("div",{className:"relative mx-auto flex h-40 w-40 shrink-0 items-center justify-center",children:[y.jsxs("svg",{viewBox:"0 0 148 148",className:"h-full w-full -rotate-90",role:"img","aria-label":`Category spending chart totaling ${Ye(e)}`,children:[y.jsx("circle",{cx:"74",cy:"74",r:56,fill:"none",stroke:"#F3EFE4",strokeWidth:"22"}),l.map(u=>y.jsx("circle",{cx:"74",cy:"74",r:56,fill:"none",stroke:u.color,strokeWidth:"22",strokeDasharray:`${u.dashLength} ${s}`,strokeDashoffset:u.dashOffset,strokeLinecap:"butt"},u.category)),y.jsx("circle",{cx:"74",cy:"74",r:45,fill:"none",stroke:"#18181B",strokeWidth:"2"}),y.jsx("circle",{cx:"74",cy:"74",r:67,fill:"none",stroke:"#18181B",strokeWidth:"2"})]}),y.jsxs("div",{className:"pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center",children:[y.jsx("span",{className:"text-[10px] font-extrabold uppercase tracking-wider text-[#52525B]",children:"Spent"}),y.jsx("span",{className:"font-mono-num tabular-nums text-sm font-extrabold text-[#18181B]",children:Ye(e)})]})]}),y.jsx("ul",{className:"min-w-0 space-y-2.5",children:l.map(u=>y.jsxs("li",{className:"min-w-0",children:[y.jsxs("div",{className:"mb-1 flex items-center justify-between gap-2 text-xs font-bold",children:[y.jsxs("span",{className:"flex min-w-0 items-center gap-2 text-[#18181B]",children:[y.jsx("span",{"aria-hidden":"true",className:"inline-block h-3 w-3 shrink-0 rounded-sm border border-[#18181B]",style:{backgroundColor:u.color}}),y.jsx("span",{className:"truncate",children:u.category})]}),y.jsxs("span",{className:"font-mono-num tabular-nums shrink-0 text-[#18181B]",children:[Ye(u.amount)," ",y.jsxs("span",{className:"text-[#52525B]",children:["(",u.percentage,"%)"]})]})]}),y.jsx("div",{className:"h-2.5 w-full overflow-hidden rounded-full border border-[#18181B] bg-[#F3EFE4]",children:y.jsx("div",{style:{width:`${Math.max(4,u.percentage)}%`,backgroundColor:u.color},className:"h-full"})})]},u.category))})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cf="170",ia={ROTATE:0,DOLLY:1,PAN:2},ta={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ny=0,Pm=1,iy=2,s0=1,a0=2,er=3,sr=0,zn=1,tr=2,Ur=0,ra=1,Nm=2,Dm=3,Lm=4,ry=5,as=100,sy=101,ay=102,oy=103,ly=104,cy=200,uy=201,dy=202,fy=203,Rd=204,Pd=205,hy=206,py=207,my=208,gy=209,xy=210,_y=211,vy=212,yy=213,Sy=214,Nd=0,Dd=1,Ld=2,la=3,Id=4,Fd=5,Ud=6,kd=7,o0=0,My=1,Ey=2,kr=0,wy=1,Ty=2,by=3,l0=4,Ay=5,Cy=6,Ry=7,c0=300,ca=301,ua=302,Bd=303,Od=304,sc=306,zd=1e3,cs=1001,Hd=1002,Ci=1003,Py=1004,El=1005,Ui=1006,Yu=1007,us=1008,ar=1009,u0=1010,d0=1011,fo=1012,Rf=1013,ds=1014,nr=1015,po=1016,Pf=1017,Nf=1018,da=1020,f0=35902,h0=1021,p0=1022,Ai=1023,m0=1024,g0=1025,sa=1026,fa=1027,x0=1028,Df=1029,_0=1030,Lf=1031,If=1033,Wl=33776,Xl=33777,$l=33778,Yl=33779,Vd=35840,Gd=35841,jd=35842,Wd=35843,Xd=36196,$d=37492,Yd=37496,qd=37808,Kd=37809,Zd=37810,Qd=37811,Jd=37812,ef=37813,tf=37814,nf=37815,rf=37816,sf=37817,af=37818,of=37819,lf=37820,cf=37821,ql=36492,uf=36494,df=36495,v0=36283,ff=36284,hf=36285,pf=36286,Ny=3200,Dy=3201,y0=0,Ly=1,Fr="",ci="srgb",pa="srgb-linear",ac="linear",kt="srgb",zs=7680,Im=519,Iy=512,Fy=513,Uy=514,S0=515,ky=516,By=517,Oy=518,zy=519,Fm=35044,Um="300 es",ir=2e3,ec=2001;class ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kl=Math.PI/180,mf=180/Math.PI;function mo(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(En[r&255]+En[r>>8&255]+En[r>>16&255]+En[r>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]).toLowerCase()}function bn(r,e,t){return Math.max(e,Math.min(t,r))}function Hy(r,e){return(r%e+e)%e}function qu(r,e,t){return(1-t)*r+t*e}function Ja(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Bn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Vy={DEG2RAD:Kl};class ft{constructor(e=0,t=0){ft.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(bn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*s-u*o+e.x,this.y=l*o+u*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gt{constructor(e,t,s,o,l,u,d,h,m){gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,d,h,m)}set(e,t,s,o,l,u,d,h,m){const x=this.elements;return x[0]=e,x[1]=o,x[2]=d,x[3]=t,x[4]=l,x[5]=h,x[6]=s,x[7]=u,x[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],d=s[3],h=s[6],m=s[1],x=s[4],g=s[7],v=s[2],M=s[5],E=s[8],T=o[0],S=o[3],_=o[6],L=o[1],N=o[4],A=o[7],B=o[2],I=o[5],U=o[8];return l[0]=u*T+d*L+h*B,l[3]=u*S+d*N+h*I,l[6]=u*_+d*A+h*U,l[1]=m*T+x*L+g*B,l[4]=m*S+x*N+g*I,l[7]=m*_+x*A+g*U,l[2]=v*T+M*L+E*B,l[5]=v*S+M*N+E*I,l[8]=v*_+M*A+E*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],x=e[8];return t*u*x-t*d*m-s*l*x+s*d*h+o*l*m-o*u*h}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],x=e[8],g=x*u-d*m,v=d*h-x*l,M=m*l-u*h,E=t*g+s*v+o*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=g*T,e[1]=(o*m-x*s)*T,e[2]=(d*s-o*u)*T,e[3]=v*T,e[4]=(x*t-o*h)*T,e[5]=(o*l-d*t)*T,e[6]=M*T,e[7]=(s*h-m*t)*T,e[8]=(u*t-s*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,u,d){const h=Math.cos(l),m=Math.sin(l);return this.set(s*h,s*m,-s*(h*u+m*d)+u+e,-o*m,o*h,-o*(-m*u+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(Ku.makeScale(e,t)),this}rotate(e){return this.premultiply(Ku.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ku=new gt;function M0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function tc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Gy(){const r=tc("canvas");return r.style.display="block",r}const km={};function ao(r){r in km||(km[r]=!0,console.warn(r))}function jy(r,e,t){return new Promise(function(s,o){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}function Wy(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xy(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Pt={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===kt&&(r.r=rr(r.r),r.g=rr(r.g),r.b=rr(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===kt&&(r.r=aa(r.r),r.g=aa(r.g),r.b=aa(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fr?ac:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function rr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function aa(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Bm=[.64,.33,.3,.6,.15,.06],Om=[.2126,.7152,.0722],zm=[.3127,.329],Hm=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vm=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pt.define({[pa]:{primaries:Bm,whitePoint:zm,transfer:ac,toXYZ:Hm,fromXYZ:Vm,luminanceCoefficients:Om,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:Bm,whitePoint:zm,transfer:kt,toXYZ:Hm,fromXYZ:Vm,luminanceCoefficients:Om,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}});let Hs;class $y{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hs===void 0&&(Hs=tc("canvas")),Hs.width=e.width,Hs.height=e.height;const s=Hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),t=Hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=tc("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=rr(l[u]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(rr(t[s]/255)*255):t[s]=rr(t[s]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yy=0;class E0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=mo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(Zu(o[u].image)):l.push(Zu(o[u]))}else l=Zu(o);s.url=l}return t||(e.images[this.uuid]=s),s}}function Zu(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?$y.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qy=0;class Hn extends ps{constructor(e=Hn.DEFAULT_IMAGE,t=Hn.DEFAULT_MAPPING,s=cs,o=cs,l=Ui,u=us,d=Ai,h=ar,m=Hn.DEFAULT_ANISOTROPY,x=Fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=mo(),this.name="",this.source=new E0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=h,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==c0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zd:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case Hd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zd:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case Hd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=c0;Hn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,t=0,s=0,o=1){qt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*s+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*s+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*s+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*s+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l;const h=e.elements,m=h[0],x=h[4],g=h[8],v=h[1],M=h[5],E=h[9],T=h[2],S=h[6],_=h[10];if(Math.abs(x-v)<.01&&Math.abs(g-T)<.01&&Math.abs(E-S)<.01){if(Math.abs(x+v)<.1&&Math.abs(g+T)<.1&&Math.abs(E+S)<.1&&Math.abs(m+M+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(m+1)/2,A=(M+1)/2,B=(_+1)/2,I=(x+v)/4,U=(g+T)/4,V=(E+S)/4;return N>A&&N>B?N<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(N),o=I/s,l=U/s):A>B?A<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(A),s=I/o,l=V/o):B<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(B),s=U/l,o=V/l),this.set(s,o,l,t),this}let L=Math.sqrt((S-E)*(S-E)+(g-T)*(g-T)+(v-x)*(v-x));return Math.abs(L)<.001&&(L=1),this.x=(S-E)/L,this.y=(g-T)/L,this.z=(v-x)/L,this.w=Math.acos((m+M+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ky extends ps{constructor(e=1,t=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);const o={width:e,height:t,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const l=new Hn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);l.flipY=!1,l.generateMipmaps=s.generateMipmaps,l.internalFormat=s.internalFormat,this.textures=[];const u=s.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,o=e.textures.length;s<o;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new E0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fs extends Ky{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class w0 extends Hn{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zy extends Hn{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hs{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,u,d){let h=s[o+0],m=s[o+1],x=s[o+2],g=s[o+3];const v=l[u+0],M=l[u+1],E=l[u+2],T=l[u+3];if(d===0){e[t+0]=h,e[t+1]=m,e[t+2]=x,e[t+3]=g;return}if(d===1){e[t+0]=v,e[t+1]=M,e[t+2]=E,e[t+3]=T;return}if(g!==T||h!==v||m!==M||x!==E){let S=1-d;const _=h*v+m*M+x*E+g*T,L=_>=0?1:-1,N=1-_*_;if(N>Number.EPSILON){const B=Math.sqrt(N),I=Math.atan2(B,_*L);S=Math.sin(S*I)/B,d=Math.sin(d*I)/B}const A=d*L;if(h=h*S+v*A,m=m*S+M*A,x=x*S+E*A,g=g*S+T*A,S===1-d){const B=1/Math.sqrt(h*h+m*m+x*x+g*g);h*=B,m*=B,x*=B,g*=B}}e[t]=h,e[t+1]=m,e[t+2]=x,e[t+3]=g}static multiplyQuaternionsFlat(e,t,s,o,l,u){const d=s[o],h=s[o+1],m=s[o+2],x=s[o+3],g=l[u],v=l[u+1],M=l[u+2],E=l[u+3];return e[t]=d*E+x*g+h*M-m*v,e[t+1]=h*E+x*v+m*g-d*M,e[t+2]=m*E+x*M+d*v-h*g,e[t+3]=x*E-d*g-h*v-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,m=d(s/2),x=d(o/2),g=d(l/2),v=h(s/2),M=h(o/2),E=h(l/2);switch(u){case"XYZ":this._x=v*x*g+m*M*E,this._y=m*M*g-v*x*E,this._z=m*x*E+v*M*g,this._w=m*x*g-v*M*E;break;case"YXZ":this._x=v*x*g+m*M*E,this._y=m*M*g-v*x*E,this._z=m*x*E-v*M*g,this._w=m*x*g+v*M*E;break;case"ZXY":this._x=v*x*g-m*M*E,this._y=m*M*g+v*x*E,this._z=m*x*E+v*M*g,this._w=m*x*g-v*M*E;break;case"ZYX":this._x=v*x*g-m*M*E,this._y=m*M*g+v*x*E,this._z=m*x*E-v*M*g,this._w=m*x*g+v*M*E;break;case"YZX":this._x=v*x*g+m*M*E,this._y=m*M*g+v*x*E,this._z=m*x*E-v*M*g,this._w=m*x*g-v*M*E;break;case"XZY":this._x=v*x*g-m*M*E,this._y=m*M*g-v*x*E,this._z=m*x*E+v*M*g,this._w=m*x*g+v*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],o=t[4],l=t[8],u=t[1],d=t[5],h=t[9],m=t[2],x=t[6],g=t[10],v=s+d+g;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(x-h)*M,this._y=(l-m)*M,this._z=(u-o)*M}else if(s>d&&s>g){const M=2*Math.sqrt(1+s-d-g);this._w=(x-h)/M,this._x=.25*M,this._y=(o+u)/M,this._z=(l+m)/M}else if(d>g){const M=2*Math.sqrt(1+d-s-g);this._w=(l-m)/M,this._x=(o+u)/M,this._y=.25*M,this._z=(h+x)/M}else{const M=2*Math.sqrt(1+g-s-d);this._w=(u-o)/M,this._x=(l+m)/M,this._y=(h+x)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bn(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,o=e._y,l=e._z,u=e._w,d=t._x,h=t._y,m=t._z,x=t._w;return this._x=s*x+u*d+o*m-l*h,this._y=o*x+u*h+l*d-s*m,this._z=l*x+u*m+s*h-o*d,this._w=u*x-s*d-o*h-l*m,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const s=this._x,o=this._y,l=this._z,u=this._w;let d=u*e._w+s*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=s,this._y=o,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const M=1-t;return this._w=M*u+t*this._w,this._x=M*s+t*this._x,this._y=M*o+t*this._y,this._z=M*l+t*this._z,this.normalize(),this}const m=Math.sqrt(h),x=Math.atan2(m,d),g=Math.sin((1-t)*x)/m,v=Math.sin(t*x)/m;return this._w=u*g+this._w*v,this._x=s*g+this._x*v,this._y=o*g+this._y*v,this._z=l*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,t=0,s=0){J.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,s=this.y,o=this.z,l=e.x,u=e.y,d=e.z,h=e.w,m=2*(u*o-d*s),x=2*(d*t-l*o),g=2*(l*s-u*t);return this.x=t+h*m+u*g-d*x,this.y=s+h*x+d*m-l*g,this.z=o+h*g+l*x-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,o=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*u-s*h,this.z=s*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Qu.copy(this).projectOnVector(e),this.sub(Qu)}reflect(e){return this.sub(Qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(bn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qu=new J,Gm=new hs;class go{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,Mi):Mi.fromBufferAttribute(l,u),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wl.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),wl.copy(s.boundingBox)),wl.applyMatrix4(e.matrixWorld),this.union(wl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(eo),Tl.subVectors(this.max,eo),Vs.subVectors(e.a,eo),Gs.subVectors(e.b,eo),js.subVectors(e.c,eo),Cr.subVectors(Gs,Vs),Rr.subVectors(js,Gs),Jr.subVectors(Vs,js);let t=[0,-Cr.z,Cr.y,0,-Rr.z,Rr.y,0,-Jr.z,Jr.y,Cr.z,0,-Cr.x,Rr.z,0,-Rr.x,Jr.z,0,-Jr.x,-Cr.y,Cr.x,0,-Rr.y,Rr.x,0,-Jr.y,Jr.x,0];return!Ju(t,Vs,Gs,js,Tl)||(t=[1,0,0,0,1,0,0,0,1],!Ju(t,Vs,Gs,js,Tl))?!1:(bl.crossVectors(Cr,Rr),t=[bl.x,bl.y,bl.z],Ju(t,Vs,Gs,js,Tl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const qi=[new J,new J,new J,new J,new J,new J,new J,new J],Mi=new J,wl=new go,Vs=new J,Gs=new J,js=new J,Cr=new J,Rr=new J,Jr=new J,eo=new J,Tl=new J,bl=new J,es=new J;function Ju(r,e,t,s,o){for(let l=0,u=r.length-3;l<=u;l+=3){es.fromArray(r,l);const d=o.x*Math.abs(es.x)+o.y*Math.abs(es.y)+o.z*Math.abs(es.z),h=e.dot(es),m=t.dot(es),x=s.dot(es);if(Math.max(-Math.max(h,m,x),Math.min(h,m,x))>d)return!1}return!0}const Qy=new go,to=new J,ed=new J;class Ff{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):Qy.setFromPoints(e).getCenter(s);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);const t=to.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(to,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(ed)),this.expandByPoint(to.copy(e.center).sub(ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ki=new J,td=new J,Al=new J,Pr=new J,nd=new J,Cl=new J,id=new J;class Uf{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){td.copy(e).add(t).multiplyScalar(.5),Al.copy(t).sub(e).normalize(),Pr.copy(this.origin).sub(td);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Al),d=Pr.dot(this.direction),h=-Pr.dot(Al),m=Pr.lengthSq(),x=Math.abs(1-u*u);let g,v,M,E;if(x>0)if(g=u*h-d,v=u*d-h,E=l*x,g>=0)if(v>=-E)if(v<=E){const T=1/x;g*=T,v*=T,M=g*(g+u*v+2*d)+v*(u*g+v+2*h)+m}else v=l,g=Math.max(0,-(u*v+d)),M=-g*g+v*(v+2*h)+m;else v=-l,g=Math.max(0,-(u*v+d)),M=-g*g+v*(v+2*h)+m;else v<=-E?(g=Math.max(0,-(-u*l+d)),v=g>0?-l:Math.min(Math.max(-l,-h),l),M=-g*g+v*(v+2*h)+m):v<=E?(g=0,v=Math.min(Math.max(-l,-h),l),M=v*(v+2*h)+m):(g=Math.max(0,-(u*l+d)),v=g>0?l:Math.min(Math.max(-l,-h),l),M=-g*g+v*(v+2*h)+m);else v=u>0?-l:l,g=Math.max(0,-(u*v+d)),M=-g*g+v*(v+2*h)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(td).addScaledVector(Al,v),M}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);const s=Ki.dot(this.direction),o=Ki.dot(Ki)-s*s,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=s-u,h=s+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,u,d,h;const m=1/this.direction.x,x=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(s=(e.min.x-v.x)*m,o=(e.max.x-v.x)*m):(s=(e.max.x-v.x)*m,o=(e.min.x-v.x)*m),x>=0?(l=(e.min.y-v.y)*x,u=(e.max.y-v.y)*x):(l=(e.max.y-v.y)*x,u=(e.min.y-v.y)*x),s>u||l>o||((l>s||isNaN(s))&&(s=l),(u<o||isNaN(o))&&(o=u),g>=0?(d=(e.min.z-v.z)*g,h=(e.max.z-v.z)*g):(d=(e.max.z-v.z)*g,h=(e.min.z-v.z)*g),s>h||d>o)||((d>s||s!==s)&&(s=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,s,o,l){nd.subVectors(t,e),Cl.subVectors(s,e),id.crossVectors(nd,Cl);let u=this.direction.dot(id),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Pr.subVectors(this.origin,e);const h=d*this.direction.dot(Cl.crossVectors(Pr,Cl));if(h<0)return null;const m=d*this.direction.dot(nd.cross(Pr));if(m<0||h+m>u)return null;const x=-d*Pr.dot(id);return x<0?null:this.at(x/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt{constructor(e,t,s,o,l,u,d,h,m,x,g,v,M,E,T,S){Xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,d,h,m,x,g,v,M,E,T,S)}set(e,t,s,o,l,u,d,h,m,x,g,v,M,E,T,S){const _=this.elements;return _[0]=e,_[4]=t,_[8]=s,_[12]=o,_[1]=l,_[5]=u,_[9]=d,_[13]=h,_[2]=m,_[6]=x,_[10]=g,_[14]=v,_[3]=M,_[7]=E,_[11]=T,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,s=e.elements,o=1/Ws.setFromMatrixColumn(e,0).length(),l=1/Ws.setFromMatrixColumn(e,1).length(),u=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*u,t[9]=s[9]*u,t[10]=s[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,o=e.y,l=e.z,u=Math.cos(s),d=Math.sin(s),h=Math.cos(o),m=Math.sin(o),x=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const v=u*x,M=u*g,E=d*x,T=d*g;t[0]=h*x,t[4]=-h*g,t[8]=m,t[1]=M+E*m,t[5]=v-T*m,t[9]=-d*h,t[2]=T-v*m,t[6]=E+M*m,t[10]=u*h}else if(e.order==="YXZ"){const v=h*x,M=h*g,E=m*x,T=m*g;t[0]=v+T*d,t[4]=E*d-M,t[8]=u*m,t[1]=u*g,t[5]=u*x,t[9]=-d,t[2]=M*d-E,t[6]=T+v*d,t[10]=u*h}else if(e.order==="ZXY"){const v=h*x,M=h*g,E=m*x,T=m*g;t[0]=v-T*d,t[4]=-u*g,t[8]=E+M*d,t[1]=M+E*d,t[5]=u*x,t[9]=T-v*d,t[2]=-u*m,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const v=u*x,M=u*g,E=d*x,T=d*g;t[0]=h*x,t[4]=E*m-M,t[8]=v*m+T,t[1]=h*g,t[5]=T*m+v,t[9]=M*m-E,t[2]=-m,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const v=u*h,M=u*m,E=d*h,T=d*m;t[0]=h*x,t[4]=T-v*g,t[8]=E*g+M,t[1]=g,t[5]=u*x,t[9]=-d*x,t[2]=-m*x,t[6]=M*g+E,t[10]=v-T*g}else if(e.order==="XZY"){const v=u*h,M=u*m,E=d*h,T=d*m;t[0]=h*x,t[4]=-g,t[8]=m*x,t[1]=v*g+T,t[5]=u*x,t[9]=M*g-E,t[2]=E*g-M,t[6]=d*x,t[10]=T*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jy,e,e1)}lookAt(e,t,s){const o=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Nr.crossVectors(s,Xn),Nr.lengthSq()===0&&(Math.abs(s.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Nr.crossVectors(s,Xn)),Nr.normalize(),Rl.crossVectors(Xn,Nr),o[0]=Nr.x,o[4]=Rl.x,o[8]=Xn.x,o[1]=Nr.y,o[5]=Rl.y,o[9]=Xn.y,o[2]=Nr.z,o[6]=Rl.z,o[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],d=s[4],h=s[8],m=s[12],x=s[1],g=s[5],v=s[9],M=s[13],E=s[2],T=s[6],S=s[10],_=s[14],L=s[3],N=s[7],A=s[11],B=s[15],I=o[0],U=o[4],V=o[8],P=o[12],R=o[1],z=o[5],ie=o[9],q=o[13],ae=o[2],ue=o[6],K=o[10],de=o[14],H=o[3],ce=o[7],oe=o[11],k=o[15];return l[0]=u*I+d*R+h*ae+m*H,l[4]=u*U+d*z+h*ue+m*ce,l[8]=u*V+d*ie+h*K+m*oe,l[12]=u*P+d*q+h*de+m*k,l[1]=x*I+g*R+v*ae+M*H,l[5]=x*U+g*z+v*ue+M*ce,l[9]=x*V+g*ie+v*K+M*oe,l[13]=x*P+g*q+v*de+M*k,l[2]=E*I+T*R+S*ae+_*H,l[6]=E*U+T*z+S*ue+_*ce,l[10]=E*V+T*ie+S*K+_*oe,l[14]=E*P+T*q+S*de+_*k,l[3]=L*I+N*R+A*ae+B*H,l[7]=L*U+N*z+A*ue+B*ce,l[11]=L*V+N*ie+A*K+B*oe,l[15]=L*P+N*q+A*de+B*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],u=e[1],d=e[5],h=e[9],m=e[13],x=e[2],g=e[6],v=e[10],M=e[14],E=e[3],T=e[7],S=e[11],_=e[15];return E*(+l*h*g-o*m*g-l*d*v+s*m*v+o*d*M-s*h*M)+T*(+t*h*M-t*m*v+l*u*v-o*u*M+o*m*x-l*h*x)+S*(+t*m*g-t*d*M-l*u*g+s*u*M+l*d*x-s*m*x)+_*(-o*d*x-t*h*g+t*d*v+o*u*g-s*u*v+s*h*x)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],x=e[8],g=e[9],v=e[10],M=e[11],E=e[12],T=e[13],S=e[14],_=e[15],L=g*S*m-T*v*m+T*h*M-d*S*M-g*h*_+d*v*_,N=E*v*m-x*S*m-E*h*M+u*S*M+x*h*_-u*v*_,A=x*T*m-E*g*m+E*d*M-u*T*M-x*d*_+u*g*_,B=E*g*h-x*T*h-E*d*v+u*T*v+x*d*S-u*g*S,I=t*L+s*N+o*A+l*B;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/I;return e[0]=L*U,e[1]=(T*v*l-g*S*l-T*o*M+s*S*M+g*o*_-s*v*_)*U,e[2]=(d*S*l-T*h*l+T*o*m-s*S*m-d*o*_+s*h*_)*U,e[3]=(g*h*l-d*v*l-g*o*m+s*v*m+d*o*M-s*h*M)*U,e[4]=N*U,e[5]=(x*S*l-E*v*l+E*o*M-t*S*M-x*o*_+t*v*_)*U,e[6]=(E*h*l-u*S*l-E*o*m+t*S*m+u*o*_-t*h*_)*U,e[7]=(u*v*l-x*h*l+x*o*m-t*v*m-u*o*M+t*h*M)*U,e[8]=A*U,e[9]=(E*g*l-x*T*l-E*s*M+t*T*M+x*s*_-t*g*_)*U,e[10]=(u*T*l-E*d*l+E*s*m-t*T*m-u*s*_+t*d*_)*U,e[11]=(x*d*l-u*g*l-x*s*m+t*g*m+u*s*M-t*d*M)*U,e[12]=B*U,e[13]=(x*T*o-E*g*o+E*s*v-t*T*v-x*s*S+t*g*S)*U,e[14]=(E*d*o-u*T*o-E*s*h+t*T*h+u*s*S-t*d*S)*U,e[15]=(u*g*o-x*d*o+x*s*h-t*g*h-u*s*v+t*d*v)*U,this}scale(e){const t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),o=Math.sin(t),l=1-s,u=e.x,d=e.y,h=e.z,m=l*u,x=l*d;return this.set(m*u+s,m*d-o*h,m*h+o*d,0,m*d+o*h,x*d+s,x*h-o*u,0,m*h-o*d,x*h+o*u,l*h*h+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,u){return this.set(1,s,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){const o=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,m=l+l,x=u+u,g=d+d,v=l*m,M=l*x,E=l*g,T=u*x,S=u*g,_=d*g,L=h*m,N=h*x,A=h*g,B=s.x,I=s.y,U=s.z;return o[0]=(1-(T+_))*B,o[1]=(M+A)*B,o[2]=(E-N)*B,o[3]=0,o[4]=(M-A)*I,o[5]=(1-(v+_))*I,o[6]=(S+L)*I,o[7]=0,o[8]=(E+N)*U,o[9]=(S-L)*U,o[10]=(1-(v+T))*U,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){const o=this.elements;let l=Ws.set(o[0],o[1],o[2]).length();const u=Ws.set(o[4],o[5],o[6]).length(),d=Ws.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Ei.copy(this);const m=1/l,x=1/u,g=1/d;return Ei.elements[0]*=m,Ei.elements[1]*=m,Ei.elements[2]*=m,Ei.elements[4]*=x,Ei.elements[5]*=x,Ei.elements[6]*=x,Ei.elements[8]*=g,Ei.elements[9]*=g,Ei.elements[10]*=g,t.setFromRotationMatrix(Ei),s.x=l,s.y=u,s.z=d,this}makePerspective(e,t,s,o,l,u,d=ir){const h=this.elements,m=2*l/(t-e),x=2*l/(s-o),g=(t+e)/(t-e),v=(s+o)/(s-o);let M,E;if(d===ir)M=-(u+l)/(u-l),E=-2*u*l/(u-l);else if(d===ec)M=-u/(u-l),E=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=m,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=x,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,s,o,l,u,d=ir){const h=this.elements,m=1/(t-e),x=1/(s-o),g=1/(u-l),v=(t+e)*m,M=(s+o)*x;let E,T;if(d===ir)E=(u+l)*g,T=-2*g;else if(d===ec)E=l*g,T=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*m,h[4]=0,h[8]=0,h[12]=-v,h[1]=0,h[5]=2*x,h[9]=0,h[13]=-M,h[2]=0,h[6]=0,h[10]=T,h[14]=-E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const Ws=new J,Ei=new Xt,Jy=new J(0,0,0),e1=new J(1,1,1),Nr=new J,Rl=new J,Xn=new J,jm=new Xt,Wm=new hs;class Bi{constructor(e=0,t=0,s=0,o=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],m=o[5],x=o[9],g=o[2],v=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(bn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,M),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(bn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-bn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(bn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,m),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-bn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-x,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return jm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jm,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wm.setFromEuler(this),this.setFromQuaternion(Wm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class kf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let t1=0;const Xm=new J,Xs=new hs,Zi=new Xt,Pl=new J,no=new J,n1=new J,i1=new hs,$m=new J(1,0,0),Ym=new J(0,1,0),qm=new J(0,0,1),Km={type:"added"},r1={type:"removed"},$s={type:"childadded",child:null},rd={type:"childremoved",child:null};class gn extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new J,t=new Bi,s=new hs,o=new J(1,1,1);function l(){s.setFromEuler(t,!1)}function u(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Xt},normalMatrix:{value:new gt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis($m,e)}rotateY(e){return this.rotateOnAxis(Ym,e)}rotateZ(e){return this.rotateOnAxis(qm,e)}translateOnAxis(e,t){return Xm.copy(e).applyQuaternion(this.quaternion),this.position.add(Xm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($m,e)}translateY(e){return this.translateOnAxis(Ym,e)}translateZ(e){return this.translateOnAxis(qm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Pl.copy(e):Pl.set(e,t,s);const o=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(no,Pl,this.up):Zi.lookAt(Pl,no,this.up),this.quaternion.setFromRotationMatrix(Zi),o&&(Zi.extractRotation(o.matrixWorld),Xs.setFromRotationMatrix(Zi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Km),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(r1),rd.child=e,this.dispatchEvent(rd),rd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Km),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){const u=this.children[s].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,n1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,i1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let m=0,x=h.length;m<x;m++){const g=h[m];l(e.shapes,g)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,m=this.material.length;h<m;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),m=u(e.textures),x=u(e.images),g=u(e.shapes),v=u(e.skeletons),M=u(e.animations),E=u(e.nodes);d.length>0&&(s.geometries=d),h.length>0&&(s.materials=h),m.length>0&&(s.textures=m),x.length>0&&(s.images=x),g.length>0&&(s.shapes=g),v.length>0&&(s.skeletons=v),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=o,s;function u(d){const h=[];for(const m in d){const x=d[m];delete x.metadata,h.push(x)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}}gn.DEFAULT_UP=new J(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new J,Qi=new J,sd=new J,Ji=new J,Ys=new J,qs=new J,Zm=new J,ad=new J,od=new J,ld=new J,cd=new qt,ud=new qt,dd=new qt;class bi{constructor(e=new J,t=new J,s=new J){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),wi.subVectors(e,t),o.cross(wi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){wi.subVectors(o,t),Qi.subVectors(s,t),sd.subVectors(e,t);const u=wi.dot(wi),d=wi.dot(Qi),h=wi.dot(sd),m=Qi.dot(Qi),x=Qi.dot(sd),g=u*m-d*d;if(g===0)return l.set(0,0,0),null;const v=1/g,M=(m*h-d*x)*v,E=(u*x-d*h)*v;return l.set(1-M-E,E,M)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,s,o,l,u,d,h){return this.getBarycoord(e,t,s,o,Ji)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Ji.x),h.addScaledVector(u,Ji.y),h.addScaledVector(d,Ji.z),h)}static getInterpolatedAttribute(e,t,s,o,l,u){return cd.setScalar(0),ud.setScalar(0),dd.setScalar(0),cd.fromBufferAttribute(e,t),ud.fromBufferAttribute(e,s),dd.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(cd,l.x),u.addScaledVector(ud,l.y),u.addScaledVector(dd,l.z),u}static isFrontFacing(e,t,s,o){return wi.subVectors(s,t),Qi.subVectors(e,t),wi.cross(Qi).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),wi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return bi.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,o=this.b,l=this.c;let u,d;Ys.subVectors(o,s),qs.subVectors(l,s),ad.subVectors(e,s);const h=Ys.dot(ad),m=qs.dot(ad);if(h<=0&&m<=0)return t.copy(s);od.subVectors(e,o);const x=Ys.dot(od),g=qs.dot(od);if(x>=0&&g<=x)return t.copy(o);const v=h*g-x*m;if(v<=0&&h>=0&&x<=0)return u=h/(h-x),t.copy(s).addScaledVector(Ys,u);ld.subVectors(e,l);const M=Ys.dot(ld),E=qs.dot(ld);if(E>=0&&M<=E)return t.copy(l);const T=M*m-h*E;if(T<=0&&m>=0&&E<=0)return d=m/(m-E),t.copy(s).addScaledVector(qs,d);const S=x*E-M*g;if(S<=0&&g-x>=0&&M-E>=0)return Zm.subVectors(l,o),d=(g-x)/(g-x+(M-E)),t.copy(o).addScaledVector(Zm,d);const _=1/(S+T+v);return u=T*_,d=v*_,t.copy(s).addScaledVector(Ys,u).addScaledVector(qs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const T0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function fd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class At{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.toWorkingColorSpace(this,t),this}setRGB(e,t,s,o=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=s,Pt.toWorkingColorSpace(this,o),this}setHSL(e,t,s,o=Pt.workingColorSpace){if(e=Hy(e,1),t=bn(t,0,1),s=bn(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,u=2*s-l;this.r=fd(u,l,e+1/3),this.g=fd(u,l,e),this.b=fd(u,l,e-1/3)}return Pt.toWorkingColorSpace(this,o),this}setStyle(e,t=ci){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ci){const s=T0[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return Pt.fromWorkingColorSpace(wn.copy(this),e),Math.round(bn(wn.r*255,0,255))*65536+Math.round(bn(wn.g*255,0,255))*256+Math.round(bn(wn.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.fromWorkingColorSpace(wn.copy(this),t);const s=wn.r,o=wn.g,l=wn.b,u=Math.max(s,o,l),d=Math.min(s,o,l);let h,m;const x=(d+u)/2;if(d===u)h=0,m=0;else{const g=u-d;switch(m=x<=.5?g/(u+d):g/(2-u-d),u){case s:h=(o-l)/g+(o<l?6:0);break;case o:h=(l-s)/g+2;break;case l:h=(s-o)/g+4;break}h/=6}return e.h=h,e.s=m,e.l=x,e}getRGB(e,t=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=ci){Pt.fromWorkingColorSpace(wn.copy(this),e);const t=wn.r,s=wn.g,o=wn.b;return e!==ci?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,t,s){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(Nl);const s=qu(Dr.h,Nl.h,t),o=qu(Dr.s,Nl.s,t),l=qu(Dr.l,Nl.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new At;At.NAMES=T0;let s1=0;class xo extends ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=mo(),this.name="",this.blending=ra,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rd,this.blendDst=Pd,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==ra&&(s.blending=this.blending),this.side!==sr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Rd&&(s.blendSrc=this.blendSrc),this.blendDst!==Pd&&(s.blendDst=this.blendDst),this.blendEquation!==as&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==la&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Im&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(s.textures=l),u.length>0&&(s.images=u)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class nc extends xo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=o0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new J,Dl=new ft;class ki{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=Fm,this.updateRanges=[],this.gpuType=nr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Dl.fromBufferAttribute(this,t),Dl.applyMatrix3(e),this.setXY(t,Dl.x,Dl.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=Ja(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Bn(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ja(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ja(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ja(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ja(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),s=Bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),s=Bn(s,this.array),o=Bn(o,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),s=Bn(s,this.array),o=Bn(o,this.array),l=Bn(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fm&&(e.usage=this.usage),e}}class b0 extends ki{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class A0 extends ki{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class qn extends ki{constructor(e,t,s){super(new Float32Array(e),t,s)}}let a1=0;const oi=new Xt,hd=new gn,Ks=new J,$n=new go,io=new go,fn=new J;class or extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(M0(e)?A0:b0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new gt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,s){return oi.makeTranslation(e,t,s),this.applyMatrix4(oi),this}scale(e,t,s){return oi.makeScale(e,t,s),this.applyMatrix4(oi),this}lookAt(e){return hd.lookAt(e),hd.updateMatrix(),this.applyMatrix4(hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];s.push(u.x,u.y,u.z||0)}this.setAttribute("position",new qn(s,3))}else{for(let s=0,o=t.count;s<o;s++){const l=e[s];t.setXYZ(s,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new go);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];$n.setFromBufferAttribute(l),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ff);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const s=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];io.setFromBufferAttribute(d),this.morphTargetsRelative?(fn.addVectors($n.min,io.min),$n.expandByPoint(fn),fn.addVectors($n.max,io.max),$n.expandByPoint(fn)):($n.expandByPoint(io.min),$n.expandByPoint(io.max))}$n.getCenter(s);let o=0;for(let l=0,u=e.count;l<u;l++)fn.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(fn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let m=0,x=d.count;m<x;m++)fn.fromBufferAttribute(d,m),h&&(Ks.fromBufferAttribute(e,m),fn.add(Ks)),o=Math.max(o,s.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ki(new Float32Array(4*s.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let V=0;V<s.count;V++)d[V]=new J,h[V]=new J;const m=new J,x=new J,g=new J,v=new ft,M=new ft,E=new ft,T=new J,S=new J;function _(V,P,R){m.fromBufferAttribute(s,V),x.fromBufferAttribute(s,P),g.fromBufferAttribute(s,R),v.fromBufferAttribute(l,V),M.fromBufferAttribute(l,P),E.fromBufferAttribute(l,R),x.sub(m),g.sub(m),M.sub(v),E.sub(v);const z=1/(M.x*E.y-E.x*M.y);isFinite(z)&&(T.copy(x).multiplyScalar(E.y).addScaledVector(g,-M.y).multiplyScalar(z),S.copy(g).multiplyScalar(M.x).addScaledVector(x,-E.x).multiplyScalar(z),d[V].add(T),d[P].add(T),d[R].add(T),h[V].add(S),h[P].add(S),h[R].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let V=0,P=L.length;V<P;++V){const R=L[V],z=R.start,ie=R.count;for(let q=z,ae=z+ie;q<ae;q+=3)_(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const N=new J,A=new J,B=new J,I=new J;function U(V){B.fromBufferAttribute(o,V),I.copy(B);const P=d[V];N.copy(P),N.sub(B.multiplyScalar(B.dot(P))).normalize(),A.crossVectors(I,P);const z=A.dot(h[V])<0?-1:1;u.setXYZW(V,N.x,N.y,N.z,z)}for(let V=0,P=L.length;V<P;++V){const R=L[V],z=R.start,ie=R.count;for(let q=z,ae=z+ie;q<ae;q+=3)U(e.getX(q+0)),U(e.getX(q+1)),U(e.getX(q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ki(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let v=0,M=s.count;v<M;v++)s.setXYZ(v,0,0,0);const o=new J,l=new J,u=new J,d=new J,h=new J,m=new J,x=new J,g=new J;if(e)for(let v=0,M=e.count;v<M;v+=3){const E=e.getX(v+0),T=e.getX(v+1),S=e.getX(v+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,T),u.fromBufferAttribute(t,S),x.subVectors(u,l),g.subVectors(o,l),x.cross(g),d.fromBufferAttribute(s,E),h.fromBufferAttribute(s,T),m.fromBufferAttribute(s,S),d.add(x),h.add(x),m.add(x),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let v=0,M=t.count;v<M;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),x.subVectors(u,l),g.subVectors(o,l),x.cross(g),s.setXYZ(v+0,x.x,x.y,x.z),s.setXYZ(v+1,x.x,x.y,x.z),s.setXYZ(v+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(d,h){const m=d.array,x=d.itemSize,g=d.normalized,v=new m.constructor(h.length*x);let M=0,E=0;for(let T=0,S=h.length;T<S;T++){d.isInterleavedBufferAttribute?M=h[T]*d.data.stride+d.offset:M=h[T]*x;for(let _=0;_<x;_++)v[E++]=m[M++]}return new ki(v,x,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new or,s=this.index.array,o=this.attributes;for(const d in o){const h=o[d],m=e(h,s);t.setAttribute(d,m)}const l=this.morphAttributes;for(const d in l){const h=[],m=l[d];for(let x=0,g=m.length;x<g;x++){const v=m[x],M=e(v,s);h.push(M)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const m=u[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(e[m]=h[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const h in s){const m=s[h];e.data.attributes[h]=m.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],x=[];for(let g=0,v=m.length;g<v;g++){const M=m[g];x.push(M.toJSON(e.data))}x.length>0&&(o[h]=x,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(t));const o=e.attributes;for(const m in o){const x=o[m];this.setAttribute(m,x.clone(t))}const l=e.morphAttributes;for(const m in l){const x=[],g=l[m];for(let v=0,M=g.length;v<M;v++)x.push(g[v].clone(t));this.morphAttributes[m]=x}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,x=u.length;m<x;m++){const g=u[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qm=new Xt,ts=new Uf,Ll=new Ff,Jm=new J,Il=new J,Fl=new J,Ul=new J,pd=new J,kl=new J,eg=new J,Bl=new J;class Tt extends gn{constructor(e=new or,t=new nc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const s=this.geometry,o=s.attributes.position,l=s.morphAttributes.position,u=s.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){kl.set(0,0,0);for(let h=0,m=l.length;h<m;h++){const x=d[h],g=l[h];x!==0&&(pd.fromBufferAttribute(g,e),u?kl.addScaledVector(pd,x):kl.addScaledVector(pd.sub(t),x))}t.add(kl)}return t}raycast(e,t){const s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Ll.copy(s.boundingSphere),Ll.applyMatrix4(l),ts.copy(e.ray).recast(e.near),!(Ll.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ll,Jm)===null||ts.origin.distanceToSquared(Jm)>(e.far-e.near)**2))&&(Qm.copy(l).invert(),ts.copy(e.ray).applyMatrix4(Qm),!(s.boundingBox!==null&&ts.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,s){let o;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,m=l.attributes.uv,x=l.attributes.uv1,g=l.attributes.normal,v=l.groups,M=l.drawRange;if(d!==null)if(Array.isArray(u))for(let E=0,T=v.length;E<T;E++){const S=v[E],_=u[S.materialIndex],L=Math.max(S.start,M.start),N=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let A=L,B=N;A<B;A+=3){const I=d.getX(A),U=d.getX(A+1),V=d.getX(A+2);o=Ol(this,_,e,s,m,x,g,I,U,V),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),T=Math.min(d.count,M.start+M.count);for(let S=E,_=T;S<_;S+=3){const L=d.getX(S),N=d.getX(S+1),A=d.getX(S+2);o=Ol(this,u,e,s,m,x,g,L,N,A),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let E=0,T=v.length;E<T;E++){const S=v[E],_=u[S.materialIndex],L=Math.max(S.start,M.start),N=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let A=L,B=N;A<B;A+=3){const I=A,U=A+1,V=A+2;o=Ol(this,_,e,s,m,x,g,I,U,V),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),T=Math.min(h.count,M.start+M.count);for(let S=E,_=T;S<_;S+=3){const L=S,N=S+1,A=S+2;o=Ol(this,u,e,s,m,x,g,L,N,A),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function o1(r,e,t,s,o,l,u,d){let h;if(e.side===zn?h=s.intersectTriangle(u,l,o,!0,d):h=s.intersectTriangle(o,l,u,e.side===sr,d),h===null)return null;Bl.copy(d),Bl.applyMatrix4(r.matrixWorld);const m=t.ray.origin.distanceTo(Bl);return m<t.near||m>t.far?null:{distance:m,point:Bl.clone(),object:r}}function Ol(r,e,t,s,o,l,u,d,h,m){r.getVertexPosition(d,Il),r.getVertexPosition(h,Fl),r.getVertexPosition(m,Ul);const x=o1(r,e,t,s,Il,Fl,Ul,eg);if(x){const g=new J;bi.getBarycoord(eg,Il,Fl,Ul,g),o&&(x.uv=bi.getInterpolatedAttribute(o,d,h,m,g,new ft)),l&&(x.uv1=bi.getInterpolatedAttribute(l,d,h,m,g,new ft)),u&&(x.normal=bi.getInterpolatedAttribute(u,d,h,m,g,new J),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const v={a:d,b:h,c:m,normal:new J,materialIndex:0};bi.getNormal(Il,Fl,Ul,v.normal),x.face=v,x.barycoord=g}return x}class Tn extends or{constructor(e=1,t=1,s=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],m=[],x=[],g=[];let v=0,M=0;E("z","y","x",-1,-1,s,t,e,u,l,0),E("z","y","x",1,-1,s,t,-e,u,l,1),E("x","z","y",1,1,e,s,t,o,u,2),E("x","z","y",1,-1,e,s,-t,o,u,3),E("x","y","z",1,-1,e,t,s,o,l,4),E("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(h),this.setAttribute("position",new qn(m,3)),this.setAttribute("normal",new qn(x,3)),this.setAttribute("uv",new qn(g,2));function E(T,S,_,L,N,A,B,I,U,V,P){const R=A/U,z=B/V,ie=A/2,q=B/2,ae=I/2,ue=U+1,K=V+1;let de=0,H=0;const ce=new J;for(let oe=0;oe<K;oe++){const k=oe*z-q;for(let re=0;re<ue;re++){const De=re*R-ie;ce[T]=De*L,ce[S]=k*N,ce[_]=ae,m.push(ce.x,ce.y,ce.z),ce[T]=0,ce[S]=0,ce[_]=I>0?1:-1,x.push(ce.x,ce.y,ce.z),g.push(re/U),g.push(1-oe/V),de+=1}}for(let oe=0;oe<V;oe++)for(let k=0;k<U;k++){const re=v+k+ue*oe,De=v+k+ue*(oe+1),Q=v+(k+1)+ue*(oe+1),he=v+(k+1)+ue*oe;h.push(re,De,he),h.push(De,Q,he),H+=6}d.addGroup(M,H,P),M+=H,v+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ha(r){const e={};for(const t in r){e[t]={};for(const s in r[t]){const o=r[t][s];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone():Array.isArray(o)?e[t][s]=o.slice():e[t][s]=o}}return e}function Pn(r){const e={};for(let t=0;t<r.length;t++){const s=ha(r[t]);for(const o in s)e[o]=s[o]}return e}function l1(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function C0(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}const c1={clone:ha,merge:Pn};var u1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Or extends xo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u1,this.fragmentShader=d1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=l1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}}class R0 extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=ir}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Lr=new J,tg=new ft,ng=new ft;class ui extends R0{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=mf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Kl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mf*2*Math.atan(Math.tan(Kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,tg,ng),t.subVectors(ng,tg)}setViewOffset(e,t,s,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Kl*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,m=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*s/m,o*=u.width/h,s*=u.height/m}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Zs=-90,Qs=1;class f1 extends gn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ui(Zs,Qs,e,t);o.layers=this.layers,this.add(o);const l=new ui(Zs,Qs,e,t);l.layers=this.layers,this.add(l);const u=new ui(Zs,Qs,e,t);u.layers=this.layers,this.add(u);const d=new ui(Zs,Qs,e,t);d.layers=this.layers,this.add(d);const h=new ui(Zs,Qs,e,t);h.layers=this.layers,this.add(h);const m=new ui(Zs,Qs,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,o,l,u,d,h]=t;for(const m of t)this.remove(m);if(e===ir)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ec)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,m,x]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,o),e.render(t,l),e.setRenderTarget(s,1,o),e.render(t,u),e.setRenderTarget(s,2,o),e.render(t,d),e.setRenderTarget(s,3,o),e.render(t,h),e.setRenderTarget(s,4,o),e.render(t,m),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,o),e.render(t,x),e.setRenderTarget(g,v,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class P0 extends Hn{constructor(e,t,s,o,l,u,d,h,m,x){e=e!==void 0?e:[],t=t!==void 0?t:ca,super(e,t,s,o,l,u,d,h,m,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class h1 extends fs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new P0(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ui}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Tn(5,5,5),l=new Or({name:"CubemapFromEquirect",uniforms:ha(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:zn,blending:Ur});l.uniforms.tEquirect.value=t;const u=new Tt(o,l),d=t.minFilter;return t.minFilter===us&&(t.minFilter=Ui),new f1(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,s,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,s,o);e.setRenderTarget(l)}}const md=new J,p1=new J,m1=new gt;class Ir{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const o=md.subVectors(s,t).cross(p1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const s=e.delta(md),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||m1.getNormalMatrix(e),o=this.coplanarPoint(md).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new Ff,zl=new J;class Bf{constructor(e=new Ir,t=new Ir,s=new Ir,o=new Ir,l=new Ir,u=new Ir){this.planes=[e,t,s,o,l,u]}set(e,t,s,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(s),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=ir){const s=this.planes,o=e.elements,l=o[0],u=o[1],d=o[2],h=o[3],m=o[4],x=o[5],g=o[6],v=o[7],M=o[8],E=o[9],T=o[10],S=o[11],_=o[12],L=o[13],N=o[14],A=o[15];if(s[0].setComponents(h-l,v-m,S-M,A-_).normalize(),s[1].setComponents(h+l,v+m,S+M,A+_).normalize(),s[2].setComponents(h+u,v+x,S+E,A+L).normalize(),s[3].setComponents(h-u,v-x,S-E,A-L).normalize(),s[4].setComponents(h-d,v-g,S-T,A-N).normalize(),t===ir)s[5].setComponents(h+d,v+g,S+T,A+N).normalize();else if(t===ec)s[5].setComponents(d,g,T,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const o=t[s];if(zl.x=o.normal.x>0?e.max.x:e.min.x,zl.y=o.normal.y>0?e.max.y:e.min.y,zl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function N0(){let r=null,e=!1,t=null,s=null;function o(l,u){t(l,u),s=r.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(s=r.requestAnimationFrame(o),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function g1(r){const e=new WeakMap;function t(d,h){const m=d.array,x=d.usage,g=m.byteLength,v=r.createBuffer();r.bindBuffer(h,v),r.bufferData(h,m,x),d.onUploadCallback();let M;if(m instanceof Float32Array)M=r.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=r.HALF_FLOAT:M=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=r.SHORT;else if(m instanceof Uint32Array)M=r.UNSIGNED_INT;else if(m instanceof Int32Array)M=r.INT;else if(m instanceof Int8Array)M=r.BYTE;else if(m instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,h,m){const x=h.array,g=h.updateRanges;if(r.bindBuffer(m,d),g.length===0)r.bufferSubData(m,0,x);else{g.sort((M,E)=>M.start-E.start);let v=0;for(let M=1;M<g.length;M++){const E=g[v],T=g[M];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++v,g[v]=T)}g.length=v+1;for(let M=0,E=g.length;M<E;M++){const T=g[M];r.bufferSubData(m,T.start*x.BYTES_PER_ELEMENT,x,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(r.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const x=e.get(d);(!x||x.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,h));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,h),m.version=d.version}}return{get:o,remove:l,update:u}}class oc extends or{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(s),h=Math.floor(o),m=d+1,x=h+1,g=e/d,v=t/h,M=[],E=[],T=[],S=[];for(let _=0;_<x;_++){const L=_*v-u;for(let N=0;N<m;N++){const A=N*g-l;E.push(A,-L,0),T.push(0,0,1),S.push(N/d),S.push(1-_/h)}}for(let _=0;_<h;_++)for(let L=0;L<d;L++){const N=L+m*_,A=L+m*(_+1),B=L+1+m*(_+1),I=L+1+m*_;M.push(N,A,I),M.push(A,B,I)}this.setIndex(M),this.setAttribute("position",new qn(E,3)),this.setAttribute("normal",new qn(T,3)),this.setAttribute("uv",new qn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oc(e.width,e.height,e.widthSegments,e.heightSegments)}}var x1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_1=`#ifdef USE_ALPHAHASH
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
#endif`,v1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E1=`#ifdef USE_AOMAP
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
#endif`,w1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T1=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,b1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P1=`#ifdef USE_IRIDESCENCE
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
#endif`,N1=`#ifdef USE_BUMPMAP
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,z1=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,H1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,V1=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,K1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,eS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rS=`#ifdef USE_GRADIENTMAP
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
}`,sS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lS=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,cS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,uS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,mS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gS=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_S=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ES=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bS=`#if defined( USE_POINTS_UV )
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
#endif`,AS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,RS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,PS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,NS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DS=`#ifdef USE_MORPHTARGETS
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
#endif`,LS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,IS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,FS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,US=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,OS=`#ifdef USE_NORMALMAP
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
#endif`,zS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,VS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,GS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,WS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,XS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$S=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,KS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ZS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,JS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,eM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,tM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,nM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iM=`#ifdef USE_SKINNING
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
#endif`,rM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sM=`#ifdef USE_SKINNING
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
#endif`,aM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uM=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dM=`#ifdef USE_TRANSMISSION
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xM=`uniform sampler2D t2D;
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MM=`#include <common>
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
}`,EM=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wM=`#define DISTANCE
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
}`,TM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CM=`uniform float scale;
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
}`,RM=`uniform vec3 diffuse;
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
}`,PM=`#include <common>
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
}`,NM=`uniform vec3 diffuse;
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
}`,DM=`#define LAMBERT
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
}`,LM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,IM=`#define MATCAP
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
}`,FM=`#define MATCAP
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
}`,UM=`#define NORMAL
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
}`,kM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,BM=`#define PHONG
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
}`,OM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zM=`#define STANDARD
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
}`,HM=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,VM=`#define TOON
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
}`,GM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jM=`uniform float size;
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
}`,WM=`uniform vec3 diffuse;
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
}`,XM=`#include <common>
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
}`,$M=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,YM=`uniform float rotation;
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
}`,qM=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:x1,alphahash_pars_fragment:_1,alphamap_fragment:v1,alphamap_pars_fragment:y1,alphatest_fragment:S1,alphatest_pars_fragment:M1,aomap_fragment:E1,aomap_pars_fragment:w1,batching_pars_vertex:T1,batching_vertex:b1,begin_vertex:A1,beginnormal_vertex:C1,bsdfs:R1,iridescence_fragment:P1,bumpmap_pars_fragment:N1,clipping_planes_fragment:D1,clipping_planes_pars_fragment:L1,clipping_planes_pars_vertex:I1,clipping_planes_vertex:F1,color_fragment:U1,color_pars_fragment:k1,color_pars_vertex:B1,color_vertex:O1,common:z1,cube_uv_reflection_fragment:H1,defaultnormal_vertex:V1,displacementmap_pars_vertex:G1,displacementmap_vertex:j1,emissivemap_fragment:W1,emissivemap_pars_fragment:X1,colorspace_fragment:$1,colorspace_pars_fragment:Y1,envmap_fragment:q1,envmap_common_pars_fragment:K1,envmap_pars_fragment:Z1,envmap_pars_vertex:Q1,envmap_physical_pars_fragment:cS,envmap_vertex:J1,fog_vertex:eS,fog_pars_vertex:tS,fog_fragment:nS,fog_pars_fragment:iS,gradientmap_pars_fragment:rS,lightmap_pars_fragment:sS,lights_lambert_fragment:aS,lights_lambert_pars_fragment:oS,lights_pars_begin:lS,lights_toon_fragment:uS,lights_toon_pars_fragment:dS,lights_phong_fragment:fS,lights_phong_pars_fragment:hS,lights_physical_fragment:pS,lights_physical_pars_fragment:mS,lights_fragment_begin:gS,lights_fragment_maps:xS,lights_fragment_end:_S,logdepthbuf_fragment:vS,logdepthbuf_pars_fragment:yS,logdepthbuf_pars_vertex:SS,logdepthbuf_vertex:MS,map_fragment:ES,map_pars_fragment:wS,map_particle_fragment:TS,map_particle_pars_fragment:bS,metalnessmap_fragment:AS,metalnessmap_pars_fragment:CS,morphinstance_vertex:RS,morphcolor_vertex:PS,morphnormal_vertex:NS,morphtarget_pars_vertex:DS,morphtarget_vertex:LS,normal_fragment_begin:IS,normal_fragment_maps:FS,normal_pars_fragment:US,normal_pars_vertex:kS,normal_vertex:BS,normalmap_pars_fragment:OS,clearcoat_normal_fragment_begin:zS,clearcoat_normal_fragment_maps:HS,clearcoat_pars_fragment:VS,iridescence_pars_fragment:GS,opaque_fragment:jS,packing:WS,premultiplied_alpha_fragment:XS,project_vertex:$S,dithering_fragment:YS,dithering_pars_fragment:qS,roughnessmap_fragment:KS,roughnessmap_pars_fragment:ZS,shadowmap_pars_fragment:QS,shadowmap_pars_vertex:JS,shadowmap_vertex:eM,shadowmask_pars_fragment:tM,skinbase_vertex:nM,skinning_pars_vertex:iM,skinning_vertex:rM,skinnormal_vertex:sM,specularmap_fragment:aM,specularmap_pars_fragment:oM,tonemapping_fragment:lM,tonemapping_pars_fragment:cM,transmission_fragment:uM,transmission_pars_fragment:dM,uv_pars_fragment:fM,uv_pars_vertex:hM,uv_vertex:pM,worldpos_vertex:mM,background_vert:gM,background_frag:xM,backgroundCube_vert:_M,backgroundCube_frag:vM,cube_vert:yM,cube_frag:SM,depth_vert:MM,depth_frag:EM,distanceRGBA_vert:wM,distanceRGBA_frag:TM,equirect_vert:bM,equirect_frag:AM,linedashed_vert:CM,linedashed_frag:RM,meshbasic_vert:PM,meshbasic_frag:NM,meshlambert_vert:DM,meshlambert_frag:LM,meshmatcap_vert:IM,meshmatcap_frag:FM,meshnormal_vert:UM,meshnormal_frag:kM,meshphong_vert:BM,meshphong_frag:OM,meshphysical_vert:zM,meshphysical_frag:HM,meshtoon_vert:VM,meshtoon_frag:GM,points_vert:jM,points_frag:WM,shadow_vert:XM,shadow_frag:$M,sprite_vert:YM,sprite_frag:qM},Fe={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Fi={basic:{uniforms:Pn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Pn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new At(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Pn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Pn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Pn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new At(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Pn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Pn([Fe.points,Fe.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Pn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Pn([Fe.common,Fe.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Pn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Pn([Fe.sprite,Fe.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Pn([Fe.common,Fe.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Pn([Fe.lights,Fe.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Fi.physical={uniforms:Pn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Hl={r:0,b:0,g:0},is=new Bi,KM=new Xt;function ZM(r,e,t,s,o,l,u){const d=new At(0);let h=l===!0?0:1,m,x,g=null,v=0,M=null;function E(L){let N=L.isScene===!0?L.background:null;return N&&N.isTexture&&(N=(L.backgroundBlurriness>0?t:e).get(N)),N}function T(L){let N=!1;const A=E(L);A===null?_(d,h):A&&A.isColor&&(_(A,1),N=!0);const B=r.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,u):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,u),(r.autoClear||N)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function S(L,N){const A=E(N);A&&(A.isCubeTexture||A.mapping===sc)?(x===void 0&&(x=new Tt(new Tn(1,1,1),new Or({name:"BackgroundCubeMaterial",uniforms:ha(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(B,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(x)),is.copy(N.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),x.material.uniforms.envMap.value=A,x.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(KM.makeRotationFromEuler(is)),x.material.toneMapped=Pt.getTransfer(A.colorSpace)!==kt,(g!==A||v!==A.version||M!==r.toneMapping)&&(x.material.needsUpdate=!0,g=A,v=A.version,M=r.toneMapping),x.layers.enableAll(),L.unshift(x,x.geometry,x.material,0,0,null)):A&&A.isTexture&&(m===void 0&&(m=new Tt(new oc(2,2),new Or({name:"BackgroundMaterial",uniforms:ha(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=A,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.toneMapped=Pt.getTransfer(A.colorSpace)!==kt,A.matrixAutoUpdate===!0&&A.updateMatrix(),m.material.uniforms.uvTransform.value.copy(A.matrix),(g!==A||v!==A.version||M!==r.toneMapping)&&(m.material.needsUpdate=!0,g=A,v=A.version,M=r.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function _(L,N){L.getRGB(Hl,C0(r)),s.buffers.color.setClear(Hl.r,Hl.g,Hl.b,N,u)}return{getClearColor:function(){return d},setClearColor:function(L,N=1){d.set(L),h=N,_(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(L){h=L,_(d,h)},render:T,addToRenderList:S}}function QM(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},o=v(null);let l=o,u=!1;function d(R,z,ie,q,ae){let ue=!1;const K=g(q,ie,z);l!==K&&(l=K,m(l.object)),ue=M(R,q,ie,ae),ue&&E(R,q,ie,ae),ae!==null&&e.update(ae,r.ELEMENT_ARRAY_BUFFER),(ue||u)&&(u=!1,A(R,z,ie,q),ae!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function h(){return r.createVertexArray()}function m(R){return r.bindVertexArray(R)}function x(R){return r.deleteVertexArray(R)}function g(R,z,ie){const q=ie.wireframe===!0;let ae=s[R.id];ae===void 0&&(ae={},s[R.id]=ae);let ue=ae[z.id];ue===void 0&&(ue={},ae[z.id]=ue);let K=ue[q];return K===void 0&&(K=v(h()),ue[q]=K),K}function v(R){const z=[],ie=[],q=[];for(let ae=0;ae<t;ae++)z[ae]=0,ie[ae]=0,q[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:ie,attributeDivisors:q,object:R,attributes:{},index:null}}function M(R,z,ie,q){const ae=l.attributes,ue=z.attributes;let K=0;const de=ie.getAttributes();for(const H in de)if(de[H].location>=0){const oe=ae[H];let k=ue[H];if(k===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(k=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(k=R.instanceColor)),oe===void 0||oe.attribute!==k||k&&oe.data!==k.data)return!0;K++}return l.attributesNum!==K||l.index!==q}function E(R,z,ie,q){const ae={},ue=z.attributes;let K=0;const de=ie.getAttributes();for(const H in de)if(de[H].location>=0){let oe=ue[H];oe===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(oe=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(oe=R.instanceColor));const k={};k.attribute=oe,oe&&oe.data&&(k.data=oe.data),ae[H]=k,K++}l.attributes=ae,l.attributesNum=K,l.index=q}function T(){const R=l.newAttributes;for(let z=0,ie=R.length;z<ie;z++)R[z]=0}function S(R){_(R,0)}function _(R,z){const ie=l.newAttributes,q=l.enabledAttributes,ae=l.attributeDivisors;ie[R]=1,q[R]===0&&(r.enableVertexAttribArray(R),q[R]=1),ae[R]!==z&&(r.vertexAttribDivisor(R,z),ae[R]=z)}function L(){const R=l.newAttributes,z=l.enabledAttributes;for(let ie=0,q=z.length;ie<q;ie++)z[ie]!==R[ie]&&(r.disableVertexAttribArray(ie),z[ie]=0)}function N(R,z,ie,q,ae,ue,K){K===!0?r.vertexAttribIPointer(R,z,ie,ae,ue):r.vertexAttribPointer(R,z,ie,q,ae,ue)}function A(R,z,ie,q){T();const ae=q.attributes,ue=ie.getAttributes(),K=z.defaultAttributeValues;for(const de in ue){const H=ue[de];if(H.location>=0){let ce=ae[de];if(ce===void 0&&(de==="instanceMatrix"&&R.instanceMatrix&&(ce=R.instanceMatrix),de==="instanceColor"&&R.instanceColor&&(ce=R.instanceColor)),ce!==void 0){const oe=ce.normalized,k=ce.itemSize,re=e.get(ce);if(re===void 0)continue;const De=re.buffer,Q=re.type,he=re.bytesPerElement,Se=Q===r.INT||Q===r.UNSIGNED_INT||ce.gpuType===Rf;if(ce.isInterleavedBufferAttribute){const xe=ce.data,we=xe.stride,Ie=ce.offset;if(xe.isInstancedInterleavedBuffer){for(let Je=0;Je<H.locationSize;Je++)_(H.location+Je,xe.meshPerAttribute);R.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Je=0;Je<H.locationSize;Je++)S(H.location+Je);r.bindBuffer(r.ARRAY_BUFFER,De);for(let Je=0;Je<H.locationSize;Je++)N(H.location+Je,k/H.locationSize,Q,oe,we*he,(Ie+k/H.locationSize*Je)*he,Se)}else{if(ce.isInstancedBufferAttribute){for(let xe=0;xe<H.locationSize;xe++)_(H.location+xe,ce.meshPerAttribute);R.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let xe=0;xe<H.locationSize;xe++)S(H.location+xe);r.bindBuffer(r.ARRAY_BUFFER,De);for(let xe=0;xe<H.locationSize;xe++)N(H.location+xe,k/H.locationSize,Q,oe,k*he,k/H.locationSize*xe*he,Se)}}else if(K!==void 0){const oe=K[de];if(oe!==void 0)switch(oe.length){case 2:r.vertexAttrib2fv(H.location,oe);break;case 3:r.vertexAttrib3fv(H.location,oe);break;case 4:r.vertexAttrib4fv(H.location,oe);break;default:r.vertexAttrib1fv(H.location,oe)}}}}L()}function B(){V();for(const R in s){const z=s[R];for(const ie in z){const q=z[ie];for(const ae in q)x(q[ae].object),delete q[ae];delete z[ie]}delete s[R]}}function I(R){if(s[R.id]===void 0)return;const z=s[R.id];for(const ie in z){const q=z[ie];for(const ae in q)x(q[ae].object),delete q[ae];delete z[ie]}delete s[R.id]}function U(R){for(const z in s){const ie=s[z];if(ie[R.id]===void 0)continue;const q=ie[R.id];for(const ae in q)x(q[ae].object),delete q[ae];delete ie[R.id]}}function V(){P(),u=!0,l!==o&&(l=o,m(l.object))}function P(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:V,resetDefaultState:P,dispose:B,releaseStatesOfGeometry:I,releaseStatesOfProgram:U,initAttributes:T,enableAttribute:S,disableUnusedAttributes:L}}function JM(r,e,t){let s;function o(m){s=m}function l(m,x){r.drawArrays(s,m,x),t.update(x,s,1)}function u(m,x,g){g!==0&&(r.drawArraysInstanced(s,m,x,g),t.update(x,s,g))}function d(m,x,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,x,0,g);let M=0;for(let E=0;E<g;E++)M+=x[E];t.update(M,s,1)}function h(m,x,g,v){if(g===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<m.length;E++)u(m[E],x[E],v[E]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,x,0,v,0,g);let E=0;for(let T=0;T<g;T++)E+=x[T]*v[T];t.update(E,s,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function eE(r,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");o=r.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(U){return!(U!==Ai&&s.convert(U)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(U){const V=U===po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==ar&&s.convert(U)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==nr&&!V)}function h(U){if(U==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const x=h(m);x!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",x,"instead."),m=x);const g=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),S=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),L=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),N=r.getParameter(r.MAX_VARYING_VECTORS),A=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),B=E>0,I=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:M,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:A,vertexTextures:B,maxSamples:I}}function tE(r){const e=this;let t=null,s=0,o=!1,l=!1;const u=new Ir,d=new gt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const M=g.length!==0||v||s!==0||o;return o=v,s=g.length,M},this.beginShadows=function(){l=!0,x(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,v){t=x(g,v,0)},this.setState=function(g,v,M){const E=g.clippingPlanes,T=g.clipIntersection,S=g.clipShadows,_=r.get(g);if(!o||E===null||E.length===0||l&&!S)l?x(null):m();else{const L=l?0:s,N=L*4;let A=_.clippingState||null;h.value=A,A=x(E,v,N,M);for(let B=0;B!==N;++B)A[B]=t[B];_.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function m(){h.value!==t&&(h.value=t,h.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(g,v,M,E){const T=g!==null?g.length:0;let S=null;if(T!==0){if(S=h.value,E!==!0||S===null){const _=M+T*4,L=v.matrixWorldInverse;d.getNormalMatrix(L),(S===null||S.length<_)&&(S=new Float32Array(_));for(let N=0,A=M;N!==T;++N,A+=4)u.copy(g[N]).applyMatrix4(L,d),u.normal.toArray(S,A),S[A+3]=u.constant}h.value=S,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,S}}function nE(r){let e=new WeakMap;function t(u,d){return d===Bd?u.mapping=ca:d===Od&&(u.mapping=ua),u}function s(u){if(u&&u.isTexture){const d=u.mapping;if(d===Bd||d===Od)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const m=new h1(h.height);return m.fromEquirectangularTexture(r,u),e.set(u,m),u.addEventListener("dispose",o),t(m.texture,u.mapping)}else return null}}return u}function o(u){const d=u.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}class D0 extends R0{constructor(e=-1,t=1,s=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,u=s+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,u=l+m*this.view.width,d-=x*this.view.offsetY,h=d-x*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const na=4,ig=[.125,.215,.35,.446,.526,.582],os=20,gd=new D0,rg=new At;let xd=null,_d=0,vd=0,yd=!1;const ss=(1+Math.sqrt(5))/2,Js=1/ss,sg=[new J(-ss,Js,0),new J(ss,Js,0),new J(-Js,0,ss),new J(Js,0,ss),new J(0,ss,-Js),new J(0,ss,Js),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class ag{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,o=100){xd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xd,_d,vd),this._renderer.xr.enabled=yd,e.scissorTest=!1,Vl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ca||e.mapping===ua?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Ui,minFilter:Ui,generateMipmaps:!1,type:po,format:Ai,colorSpace:pa,depthBuffer:!1},o=og(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=og(e,t,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iE(l)),this._blurMaterial=rE(l,e,t)}return o}_compileMaterial(e){const t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,gd)}_sceneToCubeUV(e,t,s,o){const d=new ui(90,1,t,s),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],x=this._renderer,g=x.autoClear,v=x.toneMapping;x.getClearColor(rg),x.toneMapping=kr,x.autoClear=!1;const M=new nc({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),E=new Tt(new Tn,M);let T=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,T=!0):(M.color.copy(rg),T=!0);for(let _=0;_<6;_++){const L=_%3;L===0?(d.up.set(0,h[_],0),d.lookAt(m[_],0,0)):L===1?(d.up.set(0,0,h[_]),d.lookAt(0,m[_],0)):(d.up.set(0,h[_],0),d.lookAt(0,0,m[_]));const N=this._cubeSize;Vl(o,L*N,_>2?N:0,N,N),x.setRenderTarget(o),T&&x.render(E,d),x.render(e,d)}E.geometry.dispose(),E.material.dispose(),x.toneMapping=v,x.autoClear=g,e.background=S}_textureToCubeUV(e,t){const s=this._renderer,o=e.mapping===ca||e.mapping===ua;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lg());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new Tt(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;Vl(t,0,0,3*h,2*h),s.setRenderTarget(t),s.render(u,gd)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=sg[(o-l-1)%sg.length];this._blur(e,l-1,l,u,d)}t.autoClear=s}_blur(e,t,s,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,s,o,"latitudinal",l),this._halfBlur(u,e,s,s,o,"longitudinal",l)}_halfBlur(e,t,s,o,l,u,d){const h=this._renderer,m=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,g=new Tt(this._lodPlanes[o],m),v=m.uniforms,M=this._sizeLods[s]-1,E=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*os-1),T=l/E,S=isFinite(l)?1+Math.floor(x*T):os;S>os&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${os}`);const _=[];let L=0;for(let U=0;U<os;++U){const V=U/T,P=Math.exp(-V*V/2);_.push(P),U===0?L+=P:U<S&&(L+=2*P)}for(let U=0;U<_.length;U++)_[U]=_[U]/L;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=_,v.latitudinal.value=u==="latitudinal",d&&(v.poleAxis.value=d);const{_lodMax:N}=this;v.dTheta.value=E,v.mipInt.value=N-s;const A=this._sizeLods[o],B=3*A*(o>N-na?o-N+na:0),I=4*(this._cubeSize-A);Vl(t,B,I,3*A,2*A),h.setRenderTarget(t),h.render(g,gd)}}function iE(r){const e=[],t=[],s=[];let o=r;const l=r-na+1+ig.length;for(let u=0;u<l;u++){const d=Math.pow(2,o);t.push(d);let h=1/d;u>r-na?h=ig[u-r+na-1]:u===0&&(h=0),s.push(h);const m=1/(d-2),x=-m,g=1+m,v=[x,x,g,x,g,g,x,x,g,g,x,g],M=6,E=6,T=3,S=2,_=1,L=new Float32Array(T*E*M),N=new Float32Array(S*E*M),A=new Float32Array(_*E*M);for(let I=0;I<M;I++){const U=I%3*2/3-1,V=I>2?0:-1,P=[U,V,0,U+2/3,V,0,U+2/3,V+1,0,U,V,0,U+2/3,V+1,0,U,V+1,0];L.set(P,T*E*I),N.set(v,S*E*I);const R=[I,I,I,I,I,I];A.set(R,_*E*I)}const B=new or;B.setAttribute("position",new ki(L,T)),B.setAttribute("uv",new ki(N,S)),B.setAttribute("faceIndex",new ki(A,_)),e.push(B),o>na&&o--}return{lodPlanes:e,sizeLods:t,sigmas:s}}function og(r,e,t){const s=new fs(r,e,t);return s.texture.mapping=sc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Vl(r,e,t,s,o){r.viewport.set(e,t,s,o),r.scissor.set(e,t,s,o)}function rE(r,e,t){const s=new Float32Array(os),o=new J(0,1,0);return new Or({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function lg(){return new Or({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function cg(){return new Or({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function Of(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sE(r){let e=new WeakMap,t=null;function s(d){if(d&&d.isTexture){const h=d.mapping,m=h===Bd||h===Od,x=h===ca||h===ua;if(m||x){let g=e.get(d);const v=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return t===null&&(t=new ag(r)),g=m?t.fromEquirectangular(d,g):t.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return m&&M&&M.height>0||x&&M&&o(M)?(t===null&&(t=new ag(r)),g=m?t.fromEquirectangular(d):t.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",l),g.texture):null}}}return d}function o(d){let h=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&h++;return h===m}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:s,dispose:u}}function aE(r){const e={};function t(s){if(e[s]!==void 0)return e[s];let o;switch(s){case"WEBGL_depth_texture":o=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=r.getExtension(s)}return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const o=t(s);return o===null&&ao("THREE.WebGLRenderer: "+s+" extension not supported."),o}}}function oE(r,e,t,s){const o={},l=new WeakMap;function u(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const E in v.attributes)e.remove(v.attributes[E]);for(const E in v.morphAttributes){const T=v.morphAttributes[E];for(let S=0,_=T.length;S<_;S++)e.remove(T[S])}v.removeEventListener("dispose",u),delete o[v.id];const M=l.get(v);M&&(e.remove(M),l.delete(v)),s.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function d(g,v){return o[v.id]===!0||(v.addEventListener("dispose",u),o[v.id]=!0,t.memory.geometries++),v}function h(g){const v=g.attributes;for(const E in v)e.update(v[E],r.ARRAY_BUFFER);const M=g.morphAttributes;for(const E in M){const T=M[E];for(let S=0,_=T.length;S<_;S++)e.update(T[S],r.ARRAY_BUFFER)}}function m(g){const v=[],M=g.index,E=g.attributes.position;let T=0;if(M!==null){const L=M.array;T=M.version;for(let N=0,A=L.length;N<A;N+=3){const B=L[N+0],I=L[N+1],U=L[N+2];v.push(B,I,I,U,U,B)}}else if(E!==void 0){const L=E.array;T=E.version;for(let N=0,A=L.length/3-1;N<A;N+=3){const B=N+0,I=N+1,U=N+2;v.push(B,I,I,U,U,B)}}else return;const S=new(M0(v)?A0:b0)(v,1);S.version=T;const _=l.get(g);_&&e.remove(_),l.set(g,S)}function x(g){const v=l.get(g);if(v){const M=g.index;M!==null&&v.version<M.version&&m(g)}else m(g);return l.get(g)}return{get:d,update:h,getWireframeAttribute:x}}function lE(r,e,t){let s;function o(v){s=v}let l,u;function d(v){l=v.type,u=v.bytesPerElement}function h(v,M){r.drawElements(s,M,l,v*u),t.update(M,s,1)}function m(v,M,E){E!==0&&(r.drawElementsInstanced(s,M,l,v*u,E),t.update(M,s,E))}function x(v,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,l,v,0,E);let S=0;for(let _=0;_<E;_++)S+=M[_];t.update(S,s,1)}function g(v,M,E,T){if(E===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let _=0;_<v.length;_++)m(v[_]/u,M[_],T[_]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,l,v,0,T,0,E);let _=0;for(let L=0;L<E;L++)_+=M[L]*T[L];t.update(_,s,1)}}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=m,this.renderMultiDraw=x,this.renderMultiDrawInstances=g}function cE(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,u,d){switch(t.calls++,u){case r.TRIANGLES:t.triangles+=d*(l/3);break;case r.LINES:t.lines+=d*(l/2);break;case r.LINE_STRIP:t.lines+=d*(l-1);break;case r.LINE_LOOP:t.lines+=d*l;break;case r.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function uE(r,e,t){const s=new WeakMap,o=new qt;function l(u,d,h){const m=u.morphTargetInfluences,x=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=x!==void 0?x.length:0;let v=s.get(d);if(v===void 0||v.count!==g){let P=function(){U.dispose(),s.delete(d),d.removeEventListener("dispose",P)};v!==void 0&&v.texture.dispose();const M=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,T=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],_=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let N=0;M===!0&&(N=1),E===!0&&(N=2),T===!0&&(N=3);let A=d.attributes.position.count*N,B=1;A>e.maxTextureSize&&(B=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const I=new Float32Array(A*B*4*g),U=new w0(I,A,B,g);U.type=nr,U.needsUpdate=!0;const V=N*4;for(let R=0;R<g;R++){const z=S[R],ie=_[R],q=L[R],ae=A*B*4*R;for(let ue=0;ue<z.count;ue++){const K=ue*V;M===!0&&(o.fromBufferAttribute(z,ue),I[ae+K+0]=o.x,I[ae+K+1]=o.y,I[ae+K+2]=o.z,I[ae+K+3]=0),E===!0&&(o.fromBufferAttribute(ie,ue),I[ae+K+4]=o.x,I[ae+K+5]=o.y,I[ae+K+6]=o.z,I[ae+K+7]=0),T===!0&&(o.fromBufferAttribute(q,ue),I[ae+K+8]=o.x,I[ae+K+9]=o.y,I[ae+K+10]=o.z,I[ae+K+11]=q.itemSize===4?o.w:1)}}v={count:g,texture:U,size:new ft(A,B)},s.set(d,v),d.addEventListener("dispose",P)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(r,"morphTexture",u.morphTexture,t);else{let M=0;for(let T=0;T<m.length;T++)M+=m[T];const E=d.morphTargetsRelative?1:1-M;h.getUniforms().setValue(r,"morphTargetBaseInfluence",E),h.getUniforms().setValue(r,"morphTargetInfluences",m)}h.getUniforms().setValue(r,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",v.size)}return{update:l}}function dE(r,e,t,s){let o=new WeakMap;function l(h){const m=s.render.frame,x=h.geometry,g=e.get(h,x);if(o.get(g)!==m&&(e.update(g),o.set(g,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==m&&(t.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,r.ARRAY_BUFFER),o.set(h,m))),h.isSkinnedMesh){const v=h.skeleton;o.get(v)!==m&&(v.update(),o.set(v,m))}return g}function u(){o=new WeakMap}function d(h){const m=h.target;m.removeEventListener("dispose",d),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:u}}class L0 extends Hn{constructor(e,t,s,o,l,u,d,h,m,x=sa){if(x!==sa&&x!==fa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&x===sa&&(s=ds),s===void 0&&x===fa&&(s=da),super(null,o,l,u,d,h,x,s,m),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:Ci,this.minFilter=h!==void 0?h:Ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const I0=new Hn,ug=new L0(1,1),F0=new w0,U0=new Zy,k0=new P0,dg=[],fg=[],hg=new Float32Array(16),pg=new Float32Array(9),mg=new Float32Array(4);function ma(r,e,t){const s=r[0];if(s<=0||s>0)return r;const o=e*t;let l=dg[o];if(l===void 0&&(l=new Float32Array(o),dg[o]=l),e!==0){s.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,r[u].toArray(l,d)}return l}function an(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function on(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function lc(r,e){let t=fg[e];t===void 0&&(t=new Int32Array(e),fg[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function fE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function hE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2fv(this.addr,e),on(t,e)}}function pE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;r.uniform3fv(this.addr,e),on(t,e)}}function mE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4fv(this.addr,e),on(t,e)}}function gE(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(an(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,s))return;mg.set(s),r.uniformMatrix2fv(this.addr,!1,mg),on(t,s)}}function xE(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(an(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,s))return;pg.set(s),r.uniformMatrix3fv(this.addr,!1,pg),on(t,s)}}function _E(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(an(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,s))return;hg.set(s),r.uniformMatrix4fv(this.addr,!1,hg),on(t,s)}}function vE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function yE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2iv(this.addr,e),on(t,e)}}function SE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;r.uniform3iv(this.addr,e),on(t,e)}}function ME(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4iv(this.addr,e),on(t,e)}}function EE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function wE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2uiv(this.addr,e),on(t,e)}}function TE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;r.uniform3uiv(this.addr,e),on(t,e)}}function bE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4uiv(this.addr,e),on(t,e)}}function AE(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_2D_SHADOW?(ug.compareFunction=S0,l=ug):l=I0,t.setTexture2D(e||l,o)}function CE(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||U0,o)}function RE(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTextureCube(e||k0,o)}function PE(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||F0,o)}function NE(r){switch(r){case 5126:return fE;case 35664:return hE;case 35665:return pE;case 35666:return mE;case 35674:return gE;case 35675:return xE;case 35676:return _E;case 5124:case 35670:return vE;case 35667:case 35671:return yE;case 35668:case 35672:return SE;case 35669:case 35673:return ME;case 5125:return EE;case 36294:return wE;case 36295:return TE;case 36296:return bE;case 35678:case 36198:case 36298:case 36306:case 35682:return AE;case 35679:case 36299:case 36307:return CE;case 35680:case 36300:case 36308:case 36293:return RE;case 36289:case 36303:case 36311:case 36292:return PE}}function DE(r,e){r.uniform1fv(this.addr,e)}function LE(r,e){const t=ma(e,this.size,2);r.uniform2fv(this.addr,t)}function IE(r,e){const t=ma(e,this.size,3);r.uniform3fv(this.addr,t)}function FE(r,e){const t=ma(e,this.size,4);r.uniform4fv(this.addr,t)}function UE(r,e){const t=ma(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function kE(r,e){const t=ma(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function BE(r,e){const t=ma(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function OE(r,e){r.uniform1iv(this.addr,e)}function zE(r,e){r.uniform2iv(this.addr,e)}function HE(r,e){r.uniform3iv(this.addr,e)}function VE(r,e){r.uniform4iv(this.addr,e)}function GE(r,e){r.uniform1uiv(this.addr,e)}function jE(r,e){r.uniform2uiv(this.addr,e)}function WE(r,e){r.uniform3uiv(this.addr,e)}function XE(r,e){r.uniform4uiv(this.addr,e)}function $E(r,e,t){const s=this.cache,o=e.length,l=lc(t,o);an(s,l)||(r.uniform1iv(this.addr,l),on(s,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||I0,l[u])}function YE(r,e,t){const s=this.cache,o=e.length,l=lc(t,o);an(s,l)||(r.uniform1iv(this.addr,l),on(s,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||U0,l[u])}function qE(r,e,t){const s=this.cache,o=e.length,l=lc(t,o);an(s,l)||(r.uniform1iv(this.addr,l),on(s,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||k0,l[u])}function KE(r,e,t){const s=this.cache,o=e.length,l=lc(t,o);an(s,l)||(r.uniform1iv(this.addr,l),on(s,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||F0,l[u])}function ZE(r){switch(r){case 5126:return DE;case 35664:return LE;case 35665:return IE;case 35666:return FE;case 35674:return UE;case 35675:return kE;case 35676:return BE;case 5124:case 35670:return OE;case 35667:case 35671:return zE;case 35668:case 35672:return HE;case 35669:case 35673:return VE;case 5125:return GE;case 36294:return jE;case 36295:return WE;case 36296:return XE;case 35678:case 36198:case 36298:case 36306:case 35682:return $E;case 35679:case 36299:case 36307:return YE;case 35680:case 36300:case 36308:case 36293:return qE;case 36289:case 36303:case 36311:case 36292:return KE}}class QE{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=NE(t.type)}}class JE{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ZE(t.type)}}class ew{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],s)}}}const Sd=/(\w+)(\])?(\[|\.)?/g;function gg(r,e){r.seq.push(e),r.map[e.id]=e}function tw(r,e,t){const s=r.name,o=s.length;for(Sd.lastIndex=0;;){const l=Sd.exec(s),u=Sd.lastIndex;let d=l[1];const h=l[2]==="]",m=l[3];if(h&&(d=d|0),m===void 0||m==="["&&u+2===o){gg(t,m===void 0?new QE(d,r,e):new JE(d,r,e));break}else{let g=t.map[d];g===void 0&&(g=new ew(d),gg(t,g)),t=g}}}class Zl{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);tw(l,u,this)}}setValue(e,t,s,o){const l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){const o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=s[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const s=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&s.push(u)}return s}}function xg(r,e,t){const s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}const nw=37297;let iw=0;function rw(r,e){const t=r.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;s.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return s.join(`
`)}const _g=new gt;function sw(r){Pt._getMatrix(_g,Pt.workingColorSpace,r);const e=`mat3( ${_g.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(r)){case ac:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function vg(r,e,t){const s=r.getShaderParameter(e,r.COMPILE_STATUS),o=r.getShaderInfoLog(e).trim();if(s&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+rw(r.getShaderSource(e),u)}else return o}function aw(r,e){const t=sw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ow(r,e){let t;switch(e){case wy:t="Linear";break;case Ty:t="Reinhard";break;case by:t="Cineon";break;case l0:t="ACESFilmic";break;case Cy:t="AgX";break;case Ry:t="Neutral";break;case Ay:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gl=new J;function lw(){Pt.getLuminanceCoefficients(Gl);const r=Gl.x.toFixed(4),e=Gl.y.toFixed(4),t=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function uw(r){const e=[];for(const t in r){const s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function dw(r,e){const t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const l=r.getActiveAttrib(e,o),u=l.name;let d=1;l.type===r.FLOAT_MAT2&&(d=2),l.type===r.FLOAT_MAT3&&(d=3),l.type===r.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:r.getAttribLocation(e,u),locationSize:d}}return t}function oo(r){return r!==""}function yg(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sg(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fw=/^[ \t]*#include +<([\w\d./]+)>/gm;function gf(r){return r.replace(fw,pw)}const hw=new Map;function pw(r,e){let t=xt[e];if(t===void 0){const s=hw.get(e);if(s!==void 0)t=xt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return gf(t)}const mw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mg(r){return r.replace(mw,gw)}function gw(r,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Eg(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function xw(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===s0?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===a0?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function _w(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ca:case ua:e="ENVMAP_TYPE_CUBE";break;case sc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vw(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ua:e="ENVMAP_MODE_REFRACTION";break}return e}function yw(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case o0:e="ENVMAP_BLENDING_MULTIPLY";break;case My:e="ENVMAP_BLENDING_MIX";break;case Ey:e="ENVMAP_BLENDING_ADD";break}return e}function Sw(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function Mw(r,e,t,s){const o=r.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=xw(t),m=_w(t),x=vw(t),g=yw(t),v=Sw(t),M=cw(t),E=uw(l),T=o.createProgram();let S,_,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(oo).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(oo).join(`
`),_.length>0&&(_+=`
`)):(S=[Eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),_=[Eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+x:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kr?"#define TONE_MAPPING":"",t.toneMapping!==kr?xt.tonemapping_pars_fragment:"",t.toneMapping!==kr?ow("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,aw("linearToOutputTexel",t.outputColorSpace),lw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),u=gf(u),u=yg(u,t),u=Sg(u,t),d=gf(d),d=yg(d,t),d=Sg(d,t),u=Mg(u),d=Mg(d),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===Um?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Um?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const N=L+S+u,A=L+_+d,B=xg(o,o.VERTEX_SHADER,N),I=xg(o,o.FRAGMENT_SHADER,A);o.attachShader(T,B),o.attachShader(T,I),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function U(z){if(r.debug.checkShaderErrors){const ie=o.getProgramInfoLog(T).trim(),q=o.getShaderInfoLog(B).trim(),ae=o.getShaderInfoLog(I).trim();let ue=!0,K=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(ue=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,T,B,I);else{const de=vg(o,B,"vertex"),H=vg(o,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+ie+`
`+de+`
`+H)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(q===""||ae==="")&&(K=!1);K&&(z.diagnostics={runnable:ue,programLog:ie,vertexShader:{log:q,prefix:S},fragmentShader:{log:ae,prefix:_}})}o.deleteShader(B),o.deleteShader(I),V=new Zl(o,T),P=dw(o,T)}let V;this.getUniforms=function(){return V===void 0&&U(this),V};let P;this.getAttributes=function(){return P===void 0&&U(this),P};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=o.getProgramParameter(T,nw)),R},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iw++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=B,this.fragmentShader=I,this}let Ew=0;class ww{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,s=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(s),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new Tw(e),t.set(e,s)),s}}class Tw{constructor(e){this.id=Ew++,this.code=e,this.usedTimes=0}}function bw(r,e,t,s,o,l,u){const d=new kf,h=new ww,m=new Set,x=[],g=o.logarithmicDepthBuffer,v=o.vertexTextures;let M=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(P){return m.add(P),P===0?"uv":`uv${P}`}function S(P,R,z,ie,q){const ae=ie.fog,ue=q.geometry,K=P.isMeshStandardMaterial?ie.environment:null,de=(P.isMeshStandardMaterial?t:e).get(P.envMap||K),H=de&&de.mapping===sc?de.image.height:null,ce=E[P.type];P.precision!==null&&(M=o.getMaxPrecision(P.precision),M!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",M,"instead."));const oe=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,k=oe!==void 0?oe.length:0;let re=0;ue.morphAttributes.position!==void 0&&(re=1),ue.morphAttributes.normal!==void 0&&(re=2),ue.morphAttributes.color!==void 0&&(re=3);let De,Q,he,Se;if(ce){const St=Fi[ce];De=St.vertexShader,Q=St.fragmentShader}else De=P.vertexShader,Q=P.fragmentShader,h.update(P),he=h.getVertexShaderID(P),Se=h.getFragmentShaderID(P);const xe=r.getRenderTarget(),we=r.state.buffers.depth.getReversed(),Ie=q.isInstancedMesh===!0,Je=q.isBatchedMesh===!0,Et=!!P.map,ge=!!P.matcap,ze=!!de,j=!!P.aoMap,wt=!!P.lightMap,tt=!!P.bumpMap,at=!!P.normalMap,Ke=!!P.displacementMap,yt=!!P.emissiveMap,je=!!P.metalnessMap,D=!!P.roughnessMap,C=P.anisotropy>0,te=P.clearcoat>0,me=P.dispersion>0,_e=P.iridescence>0,pe=P.sheen>0,We=P.transmission>0,Ne=C&&!!P.anisotropyMap,Ue=te&&!!P.clearcoatMap,ht=te&&!!P.clearcoatNormalMap,Me=te&&!!P.clearcoatRoughnessMap,ke=_e&&!!P.iridescenceMap,qe=_e&&!!P.iridescenceThicknessMap,nt=pe&&!!P.sheenColorMap,Oe=pe&&!!P.sheenRoughnessMap,pt=!!P.specularMap,st=!!P.specularColorMap,_t=!!P.specularIntensityMap,X=We&&!!P.transmissionMap,Re=We&&!!P.thicknessMap,le=!!P.gradientMap,fe=!!P.alphaMap,Pe=P.alphaTest>0,Le=!!P.alphaHash,ot=!!P.extensions;let It=kr;P.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(It=r.toneMapping);const $t={shaderID:ce,shaderType:P.type,shaderName:P.name,vertexShader:De,fragmentShader:Q,defines:P.defines,customVertexShaderID:he,customFragmentShaderID:Se,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:M,batching:Je,batchingColor:Je&&q._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&q.instanceColor!==null,instancingMorph:Ie&&q.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:xe===null?r.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:pa,alphaToCoverage:!!P.alphaToCoverage,map:Et,matcap:ge,envMap:ze,envMapMode:ze&&de.mapping,envMapCubeUVHeight:H,aoMap:j,lightMap:wt,bumpMap:tt,normalMap:at,displacementMap:v&&Ke,emissiveMap:yt,normalMapObjectSpace:at&&P.normalMapType===Ly,normalMapTangentSpace:at&&P.normalMapType===y0,metalnessMap:je,roughnessMap:D,anisotropy:C,anisotropyMap:Ne,clearcoat:te,clearcoatMap:Ue,clearcoatNormalMap:ht,clearcoatRoughnessMap:Me,dispersion:me,iridescence:_e,iridescenceMap:ke,iridescenceThicknessMap:qe,sheen:pe,sheenColorMap:nt,sheenRoughnessMap:Oe,specularMap:pt,specularColorMap:st,specularIntensityMap:_t,transmission:We,transmissionMap:X,thicknessMap:Re,gradientMap:le,opaque:P.transparent===!1&&P.blending===ra&&P.alphaToCoverage===!1,alphaMap:fe,alphaTest:Pe,alphaHash:Le,combine:P.combine,mapUv:Et&&T(P.map.channel),aoMapUv:j&&T(P.aoMap.channel),lightMapUv:wt&&T(P.lightMap.channel),bumpMapUv:tt&&T(P.bumpMap.channel),normalMapUv:at&&T(P.normalMap.channel),displacementMapUv:Ke&&T(P.displacementMap.channel),emissiveMapUv:yt&&T(P.emissiveMap.channel),metalnessMapUv:je&&T(P.metalnessMap.channel),roughnessMapUv:D&&T(P.roughnessMap.channel),anisotropyMapUv:Ne&&T(P.anisotropyMap.channel),clearcoatMapUv:Ue&&T(P.clearcoatMap.channel),clearcoatNormalMapUv:ht&&T(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&T(P.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&T(P.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&T(P.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&T(P.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&T(P.sheenRoughnessMap.channel),specularMapUv:pt&&T(P.specularMap.channel),specularColorMapUv:st&&T(P.specularColorMap.channel),specularIntensityMapUv:_t&&T(P.specularIntensityMap.channel),transmissionMapUv:X&&T(P.transmissionMap.channel),thicknessMapUv:Re&&T(P.thicknessMap.channel),alphaMapUv:fe&&T(P.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(at||C),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!ue.attributes.uv&&(Et||fe),fog:!!ae,useFog:P.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:we,skinning:q.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:re,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:r.shadowMap.enabled&&z.length>0,shadowMapType:r.shadowMap.type,toneMapping:It,decodeVideoTexture:Et&&P.map.isVideoTexture===!0&&Pt.getTransfer(P.map.colorSpace)===kt,decodeVideoTextureEmissive:yt&&P.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(P.emissiveMap.colorSpace)===kt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===tr,flipSided:P.side===zn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:ot&&P.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&P.extensions.multiDraw===!0||Je)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return $t.vertexUv1s=m.has(1),$t.vertexUv2s=m.has(2),$t.vertexUv3s=m.has(3),m.clear(),$t}function _(P){const R=[];if(P.shaderID?R.push(P.shaderID):(R.push(P.customVertexShaderID),R.push(P.customFragmentShaderID)),P.defines!==void 0)for(const z in P.defines)R.push(z),R.push(P.defines[z]);return P.isRawShaderMaterial===!1&&(L(R,P),N(R,P),R.push(r.outputColorSpace)),R.push(P.customProgramCacheKey),R.join()}function L(P,R){P.push(R.precision),P.push(R.outputColorSpace),P.push(R.envMapMode),P.push(R.envMapCubeUVHeight),P.push(R.mapUv),P.push(R.alphaMapUv),P.push(R.lightMapUv),P.push(R.aoMapUv),P.push(R.bumpMapUv),P.push(R.normalMapUv),P.push(R.displacementMapUv),P.push(R.emissiveMapUv),P.push(R.metalnessMapUv),P.push(R.roughnessMapUv),P.push(R.anisotropyMapUv),P.push(R.clearcoatMapUv),P.push(R.clearcoatNormalMapUv),P.push(R.clearcoatRoughnessMapUv),P.push(R.iridescenceMapUv),P.push(R.iridescenceThicknessMapUv),P.push(R.sheenColorMapUv),P.push(R.sheenRoughnessMapUv),P.push(R.specularMapUv),P.push(R.specularColorMapUv),P.push(R.specularIntensityMapUv),P.push(R.transmissionMapUv),P.push(R.thicknessMapUv),P.push(R.combine),P.push(R.fogExp2),P.push(R.sizeAttenuation),P.push(R.morphTargetsCount),P.push(R.morphAttributeCount),P.push(R.numDirLights),P.push(R.numPointLights),P.push(R.numSpotLights),P.push(R.numSpotLightMaps),P.push(R.numHemiLights),P.push(R.numRectAreaLights),P.push(R.numDirLightShadows),P.push(R.numPointLightShadows),P.push(R.numSpotLightShadows),P.push(R.numSpotLightShadowsWithMaps),P.push(R.numLightProbes),P.push(R.shadowMapType),P.push(R.toneMapping),P.push(R.numClippingPlanes),P.push(R.numClipIntersection),P.push(R.depthPacking)}function N(P,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),P.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),P.push(d.mask)}function A(P){const R=E[P.type];let z;if(R){const ie=Fi[R];z=c1.clone(ie.uniforms)}else z=P.uniforms;return z}function B(P,R){let z;for(let ie=0,q=x.length;ie<q;ie++){const ae=x[ie];if(ae.cacheKey===R){z=ae,++z.usedTimes;break}}return z===void 0&&(z=new Mw(r,R,P,l),x.push(z)),z}function I(P){if(--P.usedTimes===0){const R=x.indexOf(P);x[R]=x[x.length-1],x.pop(),P.destroy()}}function U(P){h.remove(P)}function V(){h.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:A,acquireProgram:B,releaseProgram:I,releaseShaderCache:U,programs:x,dispose:V}}function Aw(){let r=new WeakMap;function e(u){return r.has(u)}function t(u){let d=r.get(u);return d===void 0&&(d={},r.set(u,d)),d}function s(u){r.delete(u)}function o(u,d,h){r.get(u)[d]=h}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function Cw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function wg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Tg(){const r=[];let e=0;const t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function u(g,v,M,E,T,S){let _=r[e];return _===void 0?(_={id:g.id,object:g,geometry:v,material:M,groupOrder:E,renderOrder:g.renderOrder,z:T,group:S},r[e]=_):(_.id=g.id,_.object=g,_.geometry=v,_.material=M,_.groupOrder=E,_.renderOrder=g.renderOrder,_.z=T,_.group=S),e++,_}function d(g,v,M,E,T,S){const _=u(g,v,M,E,T,S);M.transmission>0?s.push(_):M.transparent===!0?o.push(_):t.push(_)}function h(g,v,M,E,T,S){const _=u(g,v,M,E,T,S);M.transmission>0?s.unshift(_):M.transparent===!0?o.unshift(_):t.unshift(_)}function m(g,v){t.length>1&&t.sort(g||Cw),s.length>1&&s.sort(v||wg),o.length>1&&o.sort(v||wg)}function x(){for(let g=e,v=r.length;g<v;g++){const M=r[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:d,unshift:h,finish:x,sort:m}}function Rw(){let r=new WeakMap;function e(s,o){const l=r.get(s);let u;return l===void 0?(u=new Tg,r.set(s,[u])):o>=l.length?(u=new Tg,l.push(u)):u=l[o],u}function t(){r=new WeakMap}return{get:e,dispose:t}}function Pw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new At};break;case"SpotLight":t={position:new J,direction:new J,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new At,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new At,groundColor:new At};break;case"RectAreaLight":t={color:new At,position:new J,halfWidth:new J,halfHeight:new J};break}return r[e.id]=t,t}}}function Nw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Dw=0;function Lw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Iw(r){const e=new Pw,t=Nw(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new J);const o=new J,l=new Xt,u=new Xt;function d(m){let x=0,g=0,v=0;for(let P=0;P<9;P++)s.probe[P].set(0,0,0);let M=0,E=0,T=0,S=0,_=0,L=0,N=0,A=0,B=0,I=0,U=0;m.sort(Lw);for(let P=0,R=m.length;P<R;P++){const z=m[P],ie=z.color,q=z.intensity,ae=z.distance,ue=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)x+=ie.r*q,g+=ie.g*q,v+=ie.b*q;else if(z.isLightProbe){for(let K=0;K<9;K++)s.probe[K].addScaledVector(z.sh.coefficients[K],q);U++}else if(z.isDirectionalLight){const K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const de=z.shadow,H=t.get(z);H.shadowIntensity=de.intensity,H.shadowBias=de.bias,H.shadowNormalBias=de.normalBias,H.shadowRadius=de.radius,H.shadowMapSize=de.mapSize,s.directionalShadow[M]=H,s.directionalShadowMap[M]=ue,s.directionalShadowMatrix[M]=z.shadow.matrix,L++}s.directional[M]=K,M++}else if(z.isSpotLight){const K=e.get(z);K.position.setFromMatrixPosition(z.matrixWorld),K.color.copy(ie).multiplyScalar(q),K.distance=ae,K.coneCos=Math.cos(z.angle),K.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),K.decay=z.decay,s.spot[T]=K;const de=z.shadow;if(z.map&&(s.spotLightMap[B]=z.map,B++,de.updateMatrices(z),z.castShadow&&I++),s.spotLightMatrix[T]=de.matrix,z.castShadow){const H=t.get(z);H.shadowIntensity=de.intensity,H.shadowBias=de.bias,H.shadowNormalBias=de.normalBias,H.shadowRadius=de.radius,H.shadowMapSize=de.mapSize,s.spotShadow[T]=H,s.spotShadowMap[T]=ue,A++}T++}else if(z.isRectAreaLight){const K=e.get(z);K.color.copy(ie).multiplyScalar(q),K.halfWidth.set(z.width*.5,0,0),K.halfHeight.set(0,z.height*.5,0),s.rectArea[S]=K,S++}else if(z.isPointLight){const K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),K.distance=z.distance,K.decay=z.decay,z.castShadow){const de=z.shadow,H=t.get(z);H.shadowIntensity=de.intensity,H.shadowBias=de.bias,H.shadowNormalBias=de.normalBias,H.shadowRadius=de.radius,H.shadowMapSize=de.mapSize,H.shadowCameraNear=de.camera.near,H.shadowCameraFar=de.camera.far,s.pointShadow[E]=H,s.pointShadowMap[E]=ue,s.pointShadowMatrix[E]=z.shadow.matrix,N++}s.point[E]=K,E++}else if(z.isHemisphereLight){const K=e.get(z);K.skyColor.copy(z.color).multiplyScalar(q),K.groundColor.copy(z.groundColor).multiplyScalar(q),s.hemi[_]=K,_++}}S>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Fe.LTC_FLOAT_1,s.rectAreaLTC2=Fe.LTC_FLOAT_2):(s.rectAreaLTC1=Fe.LTC_HALF_1,s.rectAreaLTC2=Fe.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=g,s.ambient[2]=v;const V=s.hash;(V.directionalLength!==M||V.pointLength!==E||V.spotLength!==T||V.rectAreaLength!==S||V.hemiLength!==_||V.numDirectionalShadows!==L||V.numPointShadows!==N||V.numSpotShadows!==A||V.numSpotMaps!==B||V.numLightProbes!==U)&&(s.directional.length=M,s.spot.length=T,s.rectArea.length=S,s.point.length=E,s.hemi.length=_,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=A+B-I,s.spotLightMap.length=B,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=U,V.directionalLength=M,V.pointLength=E,V.spotLength=T,V.rectAreaLength=S,V.hemiLength=_,V.numDirectionalShadows=L,V.numPointShadows=N,V.numSpotShadows=A,V.numSpotMaps=B,V.numLightProbes=U,s.version=Dw++)}function h(m,x){let g=0,v=0,M=0,E=0,T=0;const S=x.matrixWorldInverse;for(let _=0,L=m.length;_<L;_++){const N=m[_];if(N.isDirectionalLight){const A=s.directional[g];A.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(S),g++}else if(N.isSpotLight){const A=s.spot[M];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(S),A.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(S),M++}else if(N.isRectAreaLight){const A=s.rectArea[E];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(S),u.identity(),l.copy(N.matrixWorld),l.premultiply(S),u.extractRotation(l),A.halfWidth.set(N.width*.5,0,0),A.halfHeight.set(0,N.height*.5,0),A.halfWidth.applyMatrix4(u),A.halfHeight.applyMatrix4(u),E++}else if(N.isPointLight){const A=s.point[v];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(S),v++}else if(N.isHemisphereLight){const A=s.hemi[T];A.direction.setFromMatrixPosition(N.matrixWorld),A.direction.transformDirection(S),T++}}}return{setup:d,setupView:h,state:s}}function bg(r){const e=new Iw(r),t=[],s=[];function o(x){m.camera=x,t.length=0,s.length=0}function l(x){t.push(x)}function u(x){s.push(x)}function d(){e.setup(t)}function h(x){e.setupView(t,x)}const m={lightsArray:t,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:m,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function Fw(r){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new bg(r),e.set(o,[d])):l>=u.length?(d=new bg(r),u.push(d)):d=u[l],d}function s(){e=new WeakMap}return{get:t,dispose:s}}class Uw extends xo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ny,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kw extends xo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Bw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ow=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function zw(r,e,t){let s=new Bf;const o=new ft,l=new ft,u=new qt,d=new Uw({depthPacking:Dy}),h=new kw,m={},x=t.maxTextureSize,g={[sr]:zn,[zn]:sr,[tr]:tr},v=new Or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Bw,fragmentShader:Ow}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const E=new or;E.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Tt(E,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=s0;let _=this.type;this.render=function(I,U,V){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||I.length===0)return;const P=r.getRenderTarget(),R=r.getActiveCubeFace(),z=r.getActiveMipmapLevel(),ie=r.state;ie.setBlending(Ur),ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);const q=_!==er&&this.type===er,ae=_===er&&this.type!==er;for(let ue=0,K=I.length;ue<K;ue++){const de=I[ue],H=de.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const ce=H.getFrameExtents();if(o.multiply(ce),l.copy(H.mapSize),(o.x>x||o.y>x)&&(o.x>x&&(l.x=Math.floor(x/ce.x),o.x=l.x*ce.x,H.mapSize.x=l.x),o.y>x&&(l.y=Math.floor(x/ce.y),o.y=l.y*ce.y,H.mapSize.y=l.y)),H.map===null||q===!0||ae===!0){const k=this.type!==er?{minFilter:Ci,magFilter:Ci}:{};H.map!==null&&H.map.dispose(),H.map=new fs(o.x,o.y,k),H.map.texture.name=de.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();const oe=H.getViewportCount();for(let k=0;k<oe;k++){const re=H.getViewport(k);u.set(l.x*re.x,l.y*re.y,l.x*re.z,l.y*re.w),ie.viewport(u),H.updateMatrices(de,k),s=H.getFrustum(),A(U,V,H.camera,de,this.type)}H.isPointLightShadow!==!0&&this.type===er&&L(H,V),H.needsUpdate=!1}_=this.type,S.needsUpdate=!1,r.setRenderTarget(P,R,z)};function L(I,U){const V=e.update(T);v.defines.VSM_SAMPLES!==I.blurSamples&&(v.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new fs(o.x,o.y)),v.uniforms.shadow_pass.value=I.map.texture,v.uniforms.resolution.value=I.mapSize,v.uniforms.radius.value=I.radius,r.setRenderTarget(I.mapPass),r.clear(),r.renderBufferDirect(U,null,V,v,T,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value=I.mapSize,M.uniforms.radius.value=I.radius,r.setRenderTarget(I.map),r.clear(),r.renderBufferDirect(U,null,V,M,T,null)}function N(I,U,V,P){let R=null;const z=V.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(z!==void 0)R=z;else if(R=V.isPointLight===!0?h:d,r.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const ie=R.uuid,q=U.uuid;let ae=m[ie];ae===void 0&&(ae={},m[ie]=ae);let ue=ae[q];ue===void 0&&(ue=R.clone(),ae[q]=ue,U.addEventListener("dispose",B)),R=ue}if(R.visible=U.visible,R.wireframe=U.wireframe,P===er?R.side=U.shadowSide!==null?U.shadowSide:U.side:R.side=U.shadowSide!==null?U.shadowSide:g[U.side],R.alphaMap=U.alphaMap,R.alphaTest=U.alphaTest,R.map=U.map,R.clipShadows=U.clipShadows,R.clippingPlanes=U.clippingPlanes,R.clipIntersection=U.clipIntersection,R.displacementMap=U.displacementMap,R.displacementScale=U.displacementScale,R.displacementBias=U.displacementBias,R.wireframeLinewidth=U.wireframeLinewidth,R.linewidth=U.linewidth,V.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const ie=r.properties.get(R);ie.light=V}return R}function A(I,U,V,P,R){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&R===er)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,I.matrixWorld);const q=e.update(I),ae=I.material;if(Array.isArray(ae)){const ue=q.groups;for(let K=0,de=ue.length;K<de;K++){const H=ue[K],ce=ae[H.materialIndex];if(ce&&ce.visible){const oe=N(I,ce,P,R);I.onBeforeShadow(r,I,U,V,q,oe,H),r.renderBufferDirect(V,null,q,oe,I,H),I.onAfterShadow(r,I,U,V,q,oe,H)}}}else if(ae.visible){const ue=N(I,ae,P,R);I.onBeforeShadow(r,I,U,V,q,ue,null),r.renderBufferDirect(V,null,q,ue,I,null),I.onAfterShadow(r,I,U,V,q,ue,null)}}const ie=I.children;for(let q=0,ae=ie.length;q<ae;q++)A(ie[q],U,V,P,R)}function B(I){I.target.removeEventListener("dispose",B);for(const V in m){const P=m[V],R=I.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}const Hw={[Nd]:Dd,[Ld]:Ud,[Id]:kd,[la]:Fd,[Dd]:Nd,[Ud]:Ld,[kd]:Id,[Fd]:la};function Vw(r,e){function t(){let X=!1;const Re=new qt;let le=null;const fe=new qt(0,0,0,0);return{setMask:function(Pe){le!==Pe&&!X&&(r.colorMask(Pe,Pe,Pe,Pe),le=Pe)},setLocked:function(Pe){X=Pe},setClear:function(Pe,Le,ot,It,$t){$t===!0&&(Pe*=It,Le*=It,ot*=It),Re.set(Pe,Le,ot,It),fe.equals(Re)===!1&&(r.clearColor(Pe,Le,ot,It),fe.copy(Re))},reset:function(){X=!1,le=null,fe.set(-1,0,0,0)}}}function s(){let X=!1,Re=!1,le=null,fe=null,Pe=null;return{setReversed:function(Le){if(Re!==Le){const ot=e.get("EXT_clip_control");Re?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);const It=Pe;Pe=null,this.setClear(It)}Re=Le},getReversed:function(){return Re},setTest:function(Le){Le?xe(r.DEPTH_TEST):we(r.DEPTH_TEST)},setMask:function(Le){le!==Le&&!X&&(r.depthMask(Le),le=Le)},setFunc:function(Le){if(Re&&(Le=Hw[Le]),fe!==Le){switch(Le){case Nd:r.depthFunc(r.NEVER);break;case Dd:r.depthFunc(r.ALWAYS);break;case Ld:r.depthFunc(r.LESS);break;case la:r.depthFunc(r.LEQUAL);break;case Id:r.depthFunc(r.EQUAL);break;case Fd:r.depthFunc(r.GEQUAL);break;case Ud:r.depthFunc(r.GREATER);break;case kd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}fe=Le}},setLocked:function(Le){X=Le},setClear:function(Le){Pe!==Le&&(Re&&(Le=1-Le),r.clearDepth(Le),Pe=Le)},reset:function(){X=!1,le=null,fe=null,Pe=null,Re=!1}}}function o(){let X=!1,Re=null,le=null,fe=null,Pe=null,Le=null,ot=null,It=null,$t=null;return{setTest:function(St){X||(St?xe(r.STENCIL_TEST):we(r.STENCIL_TEST))},setMask:function(St){Re!==St&&!X&&(r.stencilMask(St),Re=St)},setFunc:function(St,Kt,ln){(le!==St||fe!==Kt||Pe!==ln)&&(r.stencilFunc(St,Kt,ln),le=St,fe=Kt,Pe=ln)},setOp:function(St,Kt,ln){(Le!==St||ot!==Kt||It!==ln)&&(r.stencilOp(St,Kt,ln),Le=St,ot=Kt,It=ln)},setLocked:function(St){X=St},setClear:function(St){$t!==St&&(r.clearStencil(St),$t=St)},reset:function(){X=!1,Re=null,le=null,fe=null,Pe=null,Le=null,ot=null,It=null,$t=null}}}const l=new t,u=new s,d=new o,h=new WeakMap,m=new WeakMap;let x={},g={},v=new WeakMap,M=[],E=null,T=!1,S=null,_=null,L=null,N=null,A=null,B=null,I=null,U=new At(0,0,0),V=0,P=!1,R=null,z=null,ie=null,q=null,ae=null;const ue=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,de=0;const H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(H)[1]),K=de>=1):H.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),K=de>=2);let ce=null,oe={};const k=r.getParameter(r.SCISSOR_BOX),re=r.getParameter(r.VIEWPORT),De=new qt().fromArray(k),Q=new qt().fromArray(re);function he(X,Re,le,fe){const Pe=new Uint8Array(4),Le=r.createTexture();r.bindTexture(X,Le),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ot=0;ot<le;ot++)X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?r.texImage3D(Re,0,r.RGBA,1,1,fe,0,r.RGBA,r.UNSIGNED_BYTE,Pe):r.texImage2D(Re+ot,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Pe);return Le}const Se={};Se[r.TEXTURE_2D]=he(r.TEXTURE_2D,r.TEXTURE_2D,1),Se[r.TEXTURE_CUBE_MAP]=he(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[r.TEXTURE_2D_ARRAY]=he(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Se[r.TEXTURE_3D]=he(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),xe(r.DEPTH_TEST),u.setFunc(la),tt(!1),at(Pm),xe(r.CULL_FACE),j(Ur);function xe(X){x[X]!==!0&&(r.enable(X),x[X]=!0)}function we(X){x[X]!==!1&&(r.disable(X),x[X]=!1)}function Ie(X,Re){return g[X]!==Re?(r.bindFramebuffer(X,Re),g[X]=Re,X===r.DRAW_FRAMEBUFFER&&(g[r.FRAMEBUFFER]=Re),X===r.FRAMEBUFFER&&(g[r.DRAW_FRAMEBUFFER]=Re),!0):!1}function Je(X,Re){let le=M,fe=!1;if(X){le=v.get(Re),le===void 0&&(le=[],v.set(Re,le));const Pe=X.textures;if(le.length!==Pe.length||le[0]!==r.COLOR_ATTACHMENT0){for(let Le=0,ot=Pe.length;Le<ot;Le++)le[Le]=r.COLOR_ATTACHMENT0+Le;le.length=Pe.length,fe=!0}}else le[0]!==r.BACK&&(le[0]=r.BACK,fe=!0);fe&&r.drawBuffers(le)}function Et(X){return E!==X?(r.useProgram(X),E=X,!0):!1}const ge={[as]:r.FUNC_ADD,[sy]:r.FUNC_SUBTRACT,[ay]:r.FUNC_REVERSE_SUBTRACT};ge[oy]=r.MIN,ge[ly]=r.MAX;const ze={[cy]:r.ZERO,[uy]:r.ONE,[dy]:r.SRC_COLOR,[Rd]:r.SRC_ALPHA,[xy]:r.SRC_ALPHA_SATURATE,[my]:r.DST_COLOR,[hy]:r.DST_ALPHA,[fy]:r.ONE_MINUS_SRC_COLOR,[Pd]:r.ONE_MINUS_SRC_ALPHA,[gy]:r.ONE_MINUS_DST_COLOR,[py]:r.ONE_MINUS_DST_ALPHA,[_y]:r.CONSTANT_COLOR,[vy]:r.ONE_MINUS_CONSTANT_COLOR,[yy]:r.CONSTANT_ALPHA,[Sy]:r.ONE_MINUS_CONSTANT_ALPHA};function j(X,Re,le,fe,Pe,Le,ot,It,$t,St){if(X===Ur){T===!0&&(we(r.BLEND),T=!1);return}if(T===!1&&(xe(r.BLEND),T=!0),X!==ry){if(X!==S||St!==P){if((_!==as||A!==as)&&(r.blendEquation(r.FUNC_ADD),_=as,A=as),St)switch(X){case ra:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Nm:r.blendFunc(r.ONE,r.ONE);break;case Dm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Lm:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ra:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Nm:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Dm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Lm:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}L=null,N=null,B=null,I=null,U.set(0,0,0),V=0,S=X,P=St}return}Pe=Pe||Re,Le=Le||le,ot=ot||fe,(Re!==_||Pe!==A)&&(r.blendEquationSeparate(ge[Re],ge[Pe]),_=Re,A=Pe),(le!==L||fe!==N||Le!==B||ot!==I)&&(r.blendFuncSeparate(ze[le],ze[fe],ze[Le],ze[ot]),L=le,N=fe,B=Le,I=ot),(It.equals(U)===!1||$t!==V)&&(r.blendColor(It.r,It.g,It.b,$t),U.copy(It),V=$t),S=X,P=!1}function wt(X,Re){X.side===tr?we(r.CULL_FACE):xe(r.CULL_FACE);let le=X.side===zn;Re&&(le=!le),tt(le),X.blending===ra&&X.transparent===!1?j(Ur):j(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),u.setFunc(X.depthFunc),u.setTest(X.depthTest),u.setMask(X.depthWrite),l.setMask(X.colorWrite);const fe=X.stencilWrite;d.setTest(fe),fe&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),yt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?xe(r.SAMPLE_ALPHA_TO_COVERAGE):we(r.SAMPLE_ALPHA_TO_COVERAGE)}function tt(X){R!==X&&(X?r.frontFace(r.CW):r.frontFace(r.CCW),R=X)}function at(X){X!==ny?(xe(r.CULL_FACE),X!==z&&(X===Pm?r.cullFace(r.BACK):X===iy?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):we(r.CULL_FACE),z=X}function Ke(X){X!==ie&&(K&&r.lineWidth(X),ie=X)}function yt(X,Re,le){X?(xe(r.POLYGON_OFFSET_FILL),(q!==Re||ae!==le)&&(r.polygonOffset(Re,le),q=Re,ae=le)):we(r.POLYGON_OFFSET_FILL)}function je(X){X?xe(r.SCISSOR_TEST):we(r.SCISSOR_TEST)}function D(X){X===void 0&&(X=r.TEXTURE0+ue-1),ce!==X&&(r.activeTexture(X),ce=X)}function C(X,Re,le){le===void 0&&(ce===null?le=r.TEXTURE0+ue-1:le=ce);let fe=oe[le];fe===void 0&&(fe={type:void 0,texture:void 0},oe[le]=fe),(fe.type!==X||fe.texture!==Re)&&(ce!==le&&(r.activeTexture(le),ce=le),r.bindTexture(X,Re||Se[X]),fe.type=X,fe.texture=Re)}function te(){const X=oe[ce];X!==void 0&&X.type!==void 0&&(r.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function me(){try{r.compressedTexImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{r.compressedTexImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pe(){try{r.texSubImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function We(){try{r.texSubImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ue(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{r.texStorage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{r.texStorage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ke(){try{r.texImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function qe(){try{r.texImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(X){De.equals(X)===!1&&(r.scissor(X.x,X.y,X.z,X.w),De.copy(X))}function Oe(X){Q.equals(X)===!1&&(r.viewport(X.x,X.y,X.z,X.w),Q.copy(X))}function pt(X,Re){let le=m.get(Re);le===void 0&&(le=new WeakMap,m.set(Re,le));let fe=le.get(X);fe===void 0&&(fe=r.getUniformBlockIndex(Re,X.name),le.set(X,fe))}function st(X,Re){const fe=m.get(Re).get(X);h.get(Re)!==fe&&(r.uniformBlockBinding(Re,fe,X.__bindingPointIndex),h.set(Re,fe))}function _t(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),x={},ce=null,oe={},g={},v=new WeakMap,M=[],E=null,T=!1,S=null,_=null,L=null,N=null,A=null,B=null,I=null,U=new At(0,0,0),V=0,P=!1,R=null,z=null,ie=null,q=null,ae=null,De.set(0,0,r.canvas.width,r.canvas.height),Q.set(0,0,r.canvas.width,r.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:xe,disable:we,bindFramebuffer:Ie,drawBuffers:Je,useProgram:Et,setBlending:j,setMaterial:wt,setFlipSided:tt,setCullFace:at,setLineWidth:Ke,setPolygonOffset:yt,setScissorTest:je,activeTexture:D,bindTexture:C,unbindTexture:te,compressedTexImage2D:me,compressedTexImage3D:_e,texImage2D:ke,texImage3D:qe,updateUBOMapping:pt,uniformBlockBinding:st,texStorage2D:ht,texStorage3D:Me,texSubImage2D:pe,texSubImage3D:We,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ue,scissor:nt,viewport:Oe,reset:_t}}function Ag(r,e,t,s){const o=Gw(s);switch(t){case h0:return r*e;case m0:return r*e;case g0:return r*e*2;case x0:return r*e/o.components*o.byteLength;case Df:return r*e/o.components*o.byteLength;case _0:return r*e*2/o.components*o.byteLength;case Lf:return r*e*2/o.components*o.byteLength;case p0:return r*e*3/o.components*o.byteLength;case Ai:return r*e*4/o.components*o.byteLength;case If:return r*e*4/o.components*o.byteLength;case Wl:case Xl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case $l:case Yl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Gd:case Wd:return Math.max(r,16)*Math.max(e,8)/4;case Vd:case jd:return Math.max(r,8)*Math.max(e,8)/2;case Xd:case $d:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Yd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case qd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Kd:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Zd:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Qd:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ef:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case tf:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case nf:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case rf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case sf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case af:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case of:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case lf:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case cf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ql:case uf:case df:return Math.ceil(r/4)*Math.ceil(e/4)*16;case v0:case ff:return Math.ceil(r/4)*Math.ceil(e/4)*8;case hf:case pf:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gw(r){switch(r){case ar:case u0:return{byteLength:1,components:1};case fo:case d0:case po:return{byteLength:2,components:1};case Pf:case Nf:return{byteLength:2,components:4};case ds:case Rf:case nr:return{byteLength:4,components:1};case f0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function jw(r,e,t,s,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ft,x=new WeakMap;let g;const v=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(D,C){return M?new OffscreenCanvas(D,C):tc("canvas")}function T(D,C,te){let me=1;const _e=je(D);if((_e.width>te||_e.height>te)&&(me=te/Math.max(_e.width,_e.height)),me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const pe=Math.floor(me*_e.width),We=Math.floor(me*_e.height);g===void 0&&(g=E(pe,We));const Ne=C?E(pe,We):g;return Ne.width=pe,Ne.height=We,Ne.getContext("2d").drawImage(D,0,0,pe,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+pe+"x"+We+")."),Ne}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),D;return D}function S(D){return D.generateMipmaps}function _(D){r.generateMipmap(D)}function L(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function N(D,C,te,me,_e=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let pe=C;if(C===r.RED&&(te===r.FLOAT&&(pe=r.R32F),te===r.HALF_FLOAT&&(pe=r.R16F),te===r.UNSIGNED_BYTE&&(pe=r.R8)),C===r.RED_INTEGER&&(te===r.UNSIGNED_BYTE&&(pe=r.R8UI),te===r.UNSIGNED_SHORT&&(pe=r.R16UI),te===r.UNSIGNED_INT&&(pe=r.R32UI),te===r.BYTE&&(pe=r.R8I),te===r.SHORT&&(pe=r.R16I),te===r.INT&&(pe=r.R32I)),C===r.RG&&(te===r.FLOAT&&(pe=r.RG32F),te===r.HALF_FLOAT&&(pe=r.RG16F),te===r.UNSIGNED_BYTE&&(pe=r.RG8)),C===r.RG_INTEGER&&(te===r.UNSIGNED_BYTE&&(pe=r.RG8UI),te===r.UNSIGNED_SHORT&&(pe=r.RG16UI),te===r.UNSIGNED_INT&&(pe=r.RG32UI),te===r.BYTE&&(pe=r.RG8I),te===r.SHORT&&(pe=r.RG16I),te===r.INT&&(pe=r.RG32I)),C===r.RGB_INTEGER&&(te===r.UNSIGNED_BYTE&&(pe=r.RGB8UI),te===r.UNSIGNED_SHORT&&(pe=r.RGB16UI),te===r.UNSIGNED_INT&&(pe=r.RGB32UI),te===r.BYTE&&(pe=r.RGB8I),te===r.SHORT&&(pe=r.RGB16I),te===r.INT&&(pe=r.RGB32I)),C===r.RGBA_INTEGER&&(te===r.UNSIGNED_BYTE&&(pe=r.RGBA8UI),te===r.UNSIGNED_SHORT&&(pe=r.RGBA16UI),te===r.UNSIGNED_INT&&(pe=r.RGBA32UI),te===r.BYTE&&(pe=r.RGBA8I),te===r.SHORT&&(pe=r.RGBA16I),te===r.INT&&(pe=r.RGBA32I)),C===r.RGB&&te===r.UNSIGNED_INT_5_9_9_9_REV&&(pe=r.RGB9_E5),C===r.RGBA){const We=_e?ac:Pt.getTransfer(me);te===r.FLOAT&&(pe=r.RGBA32F),te===r.HALF_FLOAT&&(pe=r.RGBA16F),te===r.UNSIGNED_BYTE&&(pe=We===kt?r.SRGB8_ALPHA8:r.RGBA8),te===r.UNSIGNED_SHORT_4_4_4_4&&(pe=r.RGBA4),te===r.UNSIGNED_SHORT_5_5_5_1&&(pe=r.RGB5_A1)}return(pe===r.R16F||pe===r.R32F||pe===r.RG16F||pe===r.RG32F||pe===r.RGBA16F||pe===r.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function A(D,C){let te;return D?C===null||C===ds||C===da?te=r.DEPTH24_STENCIL8:C===nr?te=r.DEPTH32F_STENCIL8:C===fo&&(te=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ds||C===da?te=r.DEPTH_COMPONENT24:C===nr?te=r.DEPTH_COMPONENT32F:C===fo&&(te=r.DEPTH_COMPONENT16),te}function B(D,C){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ci&&D.minFilter!==Ui?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function I(D){const C=D.target;C.removeEventListener("dispose",I),V(C),C.isVideoTexture&&x.delete(C)}function U(D){const C=D.target;C.removeEventListener("dispose",U),R(C)}function V(D){const C=s.get(D);if(C.__webglInit===void 0)return;const te=D.source,me=v.get(te);if(me){const _e=me[C.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&P(D),Object.keys(me).length===0&&v.delete(te)}s.remove(D)}function P(D){const C=s.get(D);r.deleteTexture(C.__webglTexture);const te=D.source,me=v.get(te);delete me[C.__cacheKey],u.memory.textures--}function R(D){const C=s.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),s.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(C.__webglFramebuffer[me]))for(let _e=0;_e<C.__webglFramebuffer[me].length;_e++)r.deleteFramebuffer(C.__webglFramebuffer[me][_e]);else r.deleteFramebuffer(C.__webglFramebuffer[me]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[me])}else{if(Array.isArray(C.__webglFramebuffer))for(let me=0;me<C.__webglFramebuffer.length;me++)r.deleteFramebuffer(C.__webglFramebuffer[me]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let me=0;me<C.__webglColorRenderbuffer.length;me++)C.__webglColorRenderbuffer[me]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[me]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const te=D.textures;for(let me=0,_e=te.length;me<_e;me++){const pe=s.get(te[me]);pe.__webglTexture&&(r.deleteTexture(pe.__webglTexture),u.memory.textures--),s.remove(te[me])}s.remove(D)}let z=0;function ie(){z=0}function q(){const D=z;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),z+=1,D}function ae(D){const C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function ue(D,C){const te=s.get(D);if(D.isVideoTexture&&Ke(D),D.isRenderTargetTexture===!1&&D.version>0&&te.__version!==D.version){const me=D.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(te,D,C);return}}t.bindTexture(r.TEXTURE_2D,te.__webglTexture,r.TEXTURE0+C)}function K(D,C){const te=s.get(D);if(D.version>0&&te.__version!==D.version){Q(te,D,C);return}t.bindTexture(r.TEXTURE_2D_ARRAY,te.__webglTexture,r.TEXTURE0+C)}function de(D,C){const te=s.get(D);if(D.version>0&&te.__version!==D.version){Q(te,D,C);return}t.bindTexture(r.TEXTURE_3D,te.__webglTexture,r.TEXTURE0+C)}function H(D,C){const te=s.get(D);if(D.version>0&&te.__version!==D.version){he(te,D,C);return}t.bindTexture(r.TEXTURE_CUBE_MAP,te.__webglTexture,r.TEXTURE0+C)}const ce={[zd]:r.REPEAT,[cs]:r.CLAMP_TO_EDGE,[Hd]:r.MIRRORED_REPEAT},oe={[Ci]:r.NEAREST,[Py]:r.NEAREST_MIPMAP_NEAREST,[El]:r.NEAREST_MIPMAP_LINEAR,[Ui]:r.LINEAR,[Yu]:r.LINEAR_MIPMAP_NEAREST,[us]:r.LINEAR_MIPMAP_LINEAR},k={[Iy]:r.NEVER,[zy]:r.ALWAYS,[Fy]:r.LESS,[S0]:r.LEQUAL,[Uy]:r.EQUAL,[Oy]:r.GEQUAL,[ky]:r.GREATER,[By]:r.NOTEQUAL};function re(D,C){if(C.type===nr&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Ui||C.magFilter===Yu||C.magFilter===El||C.magFilter===us||C.minFilter===Ui||C.minFilter===Yu||C.minFilter===El||C.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,ce[C.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,ce[C.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,ce[C.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,oe[C.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,oe[C.minFilter]),C.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,k[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ci||C.minFilter!==El&&C.minFilter!==us||C.type===nr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||s.get(C).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),s.get(C).__currentAnisotropy=C.anisotropy}}}function De(D,C){let te=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",I));const me=C.source;let _e=v.get(me);_e===void 0&&(_e={},v.set(me,_e));const pe=ae(C);if(pe!==D.__cacheKey){_e[pe]===void 0&&(_e[pe]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,te=!0),_e[pe].usedTimes++;const We=_e[D.__cacheKey];We!==void 0&&(_e[D.__cacheKey].usedTimes--,We.usedTimes===0&&P(C)),D.__cacheKey=pe,D.__webglTexture=_e[pe].texture}return te}function Q(D,C,te){let me=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(me=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(me=r.TEXTURE_3D);const _e=De(D,C),pe=C.source;t.bindTexture(me,D.__webglTexture,r.TEXTURE0+te);const We=s.get(pe);if(pe.version!==We.__version||_e===!0){t.activeTexture(r.TEXTURE0+te);const Ne=Pt.getPrimaries(Pt.workingColorSpace),Ue=C.colorSpace===Fr?null:Pt.getPrimaries(C.colorSpace),ht=C.colorSpace===Fr||Ne===Ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Me=T(C.image,!1,o.maxTextureSize);Me=yt(C,Me);const ke=l.convert(C.format,C.colorSpace),qe=l.convert(C.type);let nt=N(C.internalFormat,ke,qe,C.colorSpace,C.isVideoTexture);re(me,C);let Oe;const pt=C.mipmaps,st=C.isVideoTexture!==!0,_t=We.__version===void 0||_e===!0,X=pe.dataReady,Re=B(C,Me);if(C.isDepthTexture)nt=A(C.format===fa,C.type),_t&&(st?t.texStorage2D(r.TEXTURE_2D,1,nt,Me.width,Me.height):t.texImage2D(r.TEXTURE_2D,0,nt,Me.width,Me.height,0,ke,qe,null));else if(C.isDataTexture)if(pt.length>0){st&&_t&&t.texStorage2D(r.TEXTURE_2D,Re,nt,pt[0].width,pt[0].height);for(let le=0,fe=pt.length;le<fe;le++)Oe=pt[le],st?X&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,Oe.width,Oe.height,ke,qe,Oe.data):t.texImage2D(r.TEXTURE_2D,le,nt,Oe.width,Oe.height,0,ke,qe,Oe.data);C.generateMipmaps=!1}else st?(_t&&t.texStorage2D(r.TEXTURE_2D,Re,nt,Me.width,Me.height),X&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Me.width,Me.height,ke,qe,Me.data)):t.texImage2D(r.TEXTURE_2D,0,nt,Me.width,Me.height,0,ke,qe,Me.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){st&&_t&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Re,nt,pt[0].width,pt[0].height,Me.depth);for(let le=0,fe=pt.length;le<fe;le++)if(Oe=pt[le],C.format!==Ai)if(ke!==null)if(st){if(X)if(C.layerUpdates.size>0){const Pe=Ag(Oe.width,Oe.height,C.format,C.type);for(const Le of C.layerUpdates){const ot=Oe.data.subarray(Le*Pe/Oe.data.BYTES_PER_ELEMENT,(Le+1)*Pe/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,Le,Oe.width,Oe.height,1,ke,ot)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,0,Oe.width,Oe.height,Me.depth,ke,Oe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,le,nt,Oe.width,Oe.height,Me.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?X&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,0,Oe.width,Oe.height,Me.depth,ke,qe,Oe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,le,nt,Oe.width,Oe.height,Me.depth,0,ke,qe,Oe.data)}else{st&&_t&&t.texStorage2D(r.TEXTURE_2D,Re,nt,pt[0].width,pt[0].height);for(let le=0,fe=pt.length;le<fe;le++)Oe=pt[le],C.format!==Ai?ke!==null?st?X&&t.compressedTexSubImage2D(r.TEXTURE_2D,le,0,0,Oe.width,Oe.height,ke,Oe.data):t.compressedTexImage2D(r.TEXTURE_2D,le,nt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?X&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,Oe.width,Oe.height,ke,qe,Oe.data):t.texImage2D(r.TEXTURE_2D,le,nt,Oe.width,Oe.height,0,ke,qe,Oe.data)}else if(C.isDataArrayTexture)if(st){if(_t&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Re,nt,Me.width,Me.height,Me.depth),X)if(C.layerUpdates.size>0){const le=Ag(Me.width,Me.height,C.format,C.type);for(const fe of C.layerUpdates){const Pe=Me.data.subarray(fe*le/Me.data.BYTES_PER_ELEMENT,(fe+1)*le/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,fe,Me.width,Me.height,1,ke,qe,Pe)}C.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,ke,qe,Me.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,nt,Me.width,Me.height,Me.depth,0,ke,qe,Me.data);else if(C.isData3DTexture)st?(_t&&t.texStorage3D(r.TEXTURE_3D,Re,nt,Me.width,Me.height,Me.depth),X&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,ke,qe,Me.data)):t.texImage3D(r.TEXTURE_3D,0,nt,Me.width,Me.height,Me.depth,0,ke,qe,Me.data);else if(C.isFramebufferTexture){if(_t)if(st)t.texStorage2D(r.TEXTURE_2D,Re,nt,Me.width,Me.height);else{let le=Me.width,fe=Me.height;for(let Pe=0;Pe<Re;Pe++)t.texImage2D(r.TEXTURE_2D,Pe,nt,le,fe,0,ke,qe,null),le>>=1,fe>>=1}}else if(pt.length>0){if(st&&_t){const le=je(pt[0]);t.texStorage2D(r.TEXTURE_2D,Re,nt,le.width,le.height)}for(let le=0,fe=pt.length;le<fe;le++)Oe=pt[le],st?X&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,ke,qe,Oe):t.texImage2D(r.TEXTURE_2D,le,nt,ke,qe,Oe);C.generateMipmaps=!1}else if(st){if(_t){const le=je(Me);t.texStorage2D(r.TEXTURE_2D,Re,nt,le.width,le.height)}X&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ke,qe,Me)}else t.texImage2D(r.TEXTURE_2D,0,nt,ke,qe,Me);S(C)&&_(me),We.__version=pe.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function he(D,C,te){if(C.image.length!==6)return;const me=De(D,C),_e=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+te);const pe=s.get(_e);if(_e.version!==pe.__version||me===!0){t.activeTexture(r.TEXTURE0+te);const We=Pt.getPrimaries(Pt.workingColorSpace),Ne=C.colorSpace===Fr?null:Pt.getPrimaries(C.colorSpace),Ue=C.colorSpace===Fr||We===Ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const ht=C.isCompressedTexture||C.image[0].isCompressedTexture,Me=C.image[0]&&C.image[0].isDataTexture,ke=[];for(let fe=0;fe<6;fe++)!ht&&!Me?ke[fe]=T(C.image[fe],!0,o.maxCubemapSize):ke[fe]=Me?C.image[fe].image:C.image[fe],ke[fe]=yt(C,ke[fe]);const qe=ke[0],nt=l.convert(C.format,C.colorSpace),Oe=l.convert(C.type),pt=N(C.internalFormat,nt,Oe,C.colorSpace),st=C.isVideoTexture!==!0,_t=pe.__version===void 0||me===!0,X=_e.dataReady;let Re=B(C,qe);re(r.TEXTURE_CUBE_MAP,C);let le;if(ht){st&&_t&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,pt,qe.width,qe.height);for(let fe=0;fe<6;fe++){le=ke[fe].mipmaps;for(let Pe=0;Pe<le.length;Pe++){const Le=le[Pe];C.format!==Ai?nt!==null?st?X&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Pe,0,0,Le.width,Le.height,nt,Le.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Pe,pt,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Pe,0,0,Le.width,Le.height,nt,Oe,Le.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Pe,pt,Le.width,Le.height,0,nt,Oe,Le.data)}}}else{if(le=C.mipmaps,st&&_t){le.length>0&&Re++;const fe=je(ke[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,pt,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(Me){st?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ke[fe].width,ke[fe].height,nt,Oe,ke[fe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,pt,ke[fe].width,ke[fe].height,0,nt,Oe,ke[fe].data);for(let Pe=0;Pe<le.length;Pe++){const ot=le[Pe].image[fe].image;st?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Pe+1,0,0,ot.width,ot.height,nt,Oe,ot.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Pe+1,pt,ot.width,ot.height,0,nt,Oe,ot.data)}}else{st?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,nt,Oe,ke[fe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,pt,nt,Oe,ke[fe]);for(let Pe=0;Pe<le.length;Pe++){const Le=le[Pe];st?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Pe+1,0,0,nt,Oe,Le.image[fe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Pe+1,pt,nt,Oe,Le.image[fe])}}}S(C)&&_(r.TEXTURE_CUBE_MAP),pe.__version=_e.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Se(D,C,te,me,_e,pe){const We=l.convert(te.format,te.colorSpace),Ne=l.convert(te.type),Ue=N(te.internalFormat,We,Ne,te.colorSpace),ht=s.get(C),Me=s.get(te);if(Me.__renderTarget=C,!ht.__hasExternalTextures){const ke=Math.max(1,C.width>>pe),qe=Math.max(1,C.height>>pe);_e===r.TEXTURE_3D||_e===r.TEXTURE_2D_ARRAY?t.texImage3D(_e,pe,Ue,ke,qe,C.depth,0,We,Ne,null):t.texImage2D(_e,pe,Ue,ke,qe,0,We,Ne,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),at(C)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,_e,Me.__webglTexture,0,tt(C)):(_e===r.TEXTURE_2D||_e>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,me,_e,Me.__webglTexture,pe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function xe(D,C,te){if(r.bindRenderbuffer(r.RENDERBUFFER,D),C.depthBuffer){const me=C.depthTexture,_e=me&&me.isDepthTexture?me.type:null,pe=A(C.stencilBuffer,_e),We=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ne=tt(C);at(C)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ne,pe,C.width,C.height):te?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ne,pe,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,pe,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,We,r.RENDERBUFFER,D)}else{const me=C.textures;for(let _e=0;_e<me.length;_e++){const pe=me[_e],We=l.convert(pe.format,pe.colorSpace),Ne=l.convert(pe.type),Ue=N(pe.internalFormat,We,Ne,pe.colorSpace),ht=tt(C);te&&at(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ht,Ue,C.width,C.height):at(C)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ht,Ue,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,Ue,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function we(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=s.get(C.depthTexture);me.__renderTarget=C,(!me.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ue(C.depthTexture,0);const _e=me.__webglTexture,pe=tt(C);if(C.depthTexture.format===sa)at(C)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,_e,0,pe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,_e,0);else if(C.depthTexture.format===fa)at(C)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,_e,0,pe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Ie(D){const C=s.get(D),te=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){const me=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),me){const _e=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,me.removeEventListener("dispose",_e)};me.addEventListener("dispose",_e),C.__depthDisposeCallback=_e}C.__boundDepthTexture=me}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");we(C.__webglFramebuffer,D)}else if(te){C.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[me]),C.__webglDepthbuffer[me]===void 0)C.__webglDepthbuffer[me]=r.createRenderbuffer(),xe(C.__webglDepthbuffer[me],D,!1);else{const _e=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=C.__webglDepthbuffer[me];r.bindRenderbuffer(r.RENDERBUFFER,pe),r.framebufferRenderbuffer(r.FRAMEBUFFER,_e,r.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),xe(C.__webglDepthbuffer,D,!1);else{const me=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,_e),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,_e)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Je(D,C,te){const me=s.get(D);C!==void 0&&Se(me.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),te!==void 0&&Ie(D)}function Et(D){const C=D.texture,te=s.get(D),me=s.get(C);D.addEventListener("dispose",U);const _e=D.textures,pe=D.isWebGLCubeRenderTarget===!0,We=_e.length>1;if(We||(me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture()),me.__version=C.version,u.memory.textures++),pe){te.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(C.mipmaps&&C.mipmaps.length>0){te.__webglFramebuffer[Ne]=[];for(let Ue=0;Ue<C.mipmaps.length;Ue++)te.__webglFramebuffer[Ne][Ue]=r.createFramebuffer()}else te.__webglFramebuffer[Ne]=r.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ne=0;Ne<C.mipmaps.length;Ne++)te.__webglFramebuffer[Ne]=r.createFramebuffer()}else te.__webglFramebuffer=r.createFramebuffer();if(We)for(let Ne=0,Ue=_e.length;Ne<Ue;Ne++){const ht=s.get(_e[Ne]);ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture(),u.memory.textures++)}if(D.samples>0&&at(D)===!1){te.__webglMultisampledFramebuffer=r.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ne=0;Ne<_e.length;Ne++){const Ue=_e[Ne];te.__webglColorRenderbuffer[Ne]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,te.__webglColorRenderbuffer[Ne]);const ht=l.convert(Ue.format,Ue.colorSpace),Me=l.convert(Ue.type),ke=N(Ue.internalFormat,ht,Me,Ue.colorSpace,D.isXRRenderTarget===!0),qe=tt(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,qe,ke,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.RENDERBUFFER,te.__webglColorRenderbuffer[Ne])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(te.__webglDepthRenderbuffer=r.createRenderbuffer(),xe(te.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(pe){t.bindTexture(r.TEXTURE_CUBE_MAP,me.__webglTexture),re(r.TEXTURE_CUBE_MAP,C);for(let Ne=0;Ne<6;Ne++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ue=0;Ue<C.mipmaps.length;Ue++)Se(te.__webglFramebuffer[Ne][Ue],D,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ue);else Se(te.__webglFramebuffer[Ne],D,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);S(C)&&_(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Ne=0,Ue=_e.length;Ne<Ue;Ne++){const ht=_e[Ne],Me=s.get(ht);t.bindTexture(r.TEXTURE_2D,Me.__webglTexture),re(r.TEXTURE_2D,ht),Se(te.__webglFramebuffer,D,ht,r.COLOR_ATTACHMENT0+Ne,r.TEXTURE_2D,0),S(ht)&&_(r.TEXTURE_2D)}t.unbindTexture()}else{let Ne=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ne=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ne,me.__webglTexture),re(Ne,C),C.mipmaps&&C.mipmaps.length>0)for(let Ue=0;Ue<C.mipmaps.length;Ue++)Se(te.__webglFramebuffer[Ue],D,C,r.COLOR_ATTACHMENT0,Ne,Ue);else Se(te.__webglFramebuffer,D,C,r.COLOR_ATTACHMENT0,Ne,0);S(C)&&_(Ne),t.unbindTexture()}D.depthBuffer&&Ie(D)}function ge(D){const C=D.textures;for(let te=0,me=C.length;te<me;te++){const _e=C[te];if(S(_e)){const pe=L(D),We=s.get(_e).__webglTexture;t.bindTexture(pe,We),_(pe),t.unbindTexture()}}}const ze=[],j=[];function wt(D){if(D.samples>0){if(at(D)===!1){const C=D.textures,te=D.width,me=D.height;let _e=r.COLOR_BUFFER_BIT;const pe=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,We=s.get(D),Ne=C.length>1;if(Ne)for(let Ue=0;Ue<C.length;Ue++)t.bindFramebuffer(r.FRAMEBUFFER,We.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,We.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Ue=0;Ue<C.length;Ue++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(_e|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(_e|=r.STENCIL_BUFFER_BIT)),Ne){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,We.__webglColorRenderbuffer[Ue]);const ht=s.get(C[Ue]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ht,0)}r.blitFramebuffer(0,0,te,me,0,0,te,me,_e,r.NEAREST),h===!0&&(ze.length=0,j.length=0,ze.push(r.COLOR_ATTACHMENT0+Ue),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ze.push(pe),j.push(pe),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,j)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ne)for(let Ue=0;Ue<C.length;Ue++){t.bindFramebuffer(r.FRAMEBUFFER,We.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.RENDERBUFFER,We.__webglColorRenderbuffer[Ue]);const ht=s.get(C[Ue]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,We.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.TEXTURE_2D,ht,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&h){const C=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function tt(D){return Math.min(o.maxSamples,D.samples)}function at(D){const C=s.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ke(D){const C=u.render.frame;x.get(D)!==C&&(x.set(D,C),D.update())}function yt(D,C){const te=D.colorSpace,me=D.format,_e=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||te!==pa&&te!==Fr&&(Pt.getTransfer(te)===kt?(me!==Ai||_e!==ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),C}function je(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(m.width=D.naturalWidth||D.width,m.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(m.width=D.displayWidth,m.height=D.displayHeight):(m.width=D.width,m.height=D.height),m}this.allocateTextureUnit=q,this.resetTextureUnits=ie,this.setTexture2D=ue,this.setTexture2DArray=K,this.setTexture3D=de,this.setTextureCube=H,this.rebindTextures=Je,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=at}function Ww(r,e){function t(s,o=Fr){let l;const u=Pt.getTransfer(o);if(s===ar)return r.UNSIGNED_BYTE;if(s===Pf)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Nf)return r.UNSIGNED_SHORT_5_5_5_1;if(s===f0)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===u0)return r.BYTE;if(s===d0)return r.SHORT;if(s===fo)return r.UNSIGNED_SHORT;if(s===Rf)return r.INT;if(s===ds)return r.UNSIGNED_INT;if(s===nr)return r.FLOAT;if(s===po)return r.HALF_FLOAT;if(s===h0)return r.ALPHA;if(s===p0)return r.RGB;if(s===Ai)return r.RGBA;if(s===m0)return r.LUMINANCE;if(s===g0)return r.LUMINANCE_ALPHA;if(s===sa)return r.DEPTH_COMPONENT;if(s===fa)return r.DEPTH_STENCIL;if(s===x0)return r.RED;if(s===Df)return r.RED_INTEGER;if(s===_0)return r.RG;if(s===Lf)return r.RG_INTEGER;if(s===If)return r.RGBA_INTEGER;if(s===Wl||s===Xl||s===$l||s===Yl)if(u===kt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===Wl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Xl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===$l)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Yl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===Wl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Xl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===$l)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Yl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Vd||s===Gd||s===jd||s===Wd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===Vd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Gd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===jd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Wd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Xd||s===$d||s===Yd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===Xd||s===$d)return u===kt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===Yd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===qd||s===Kd||s===Zd||s===Qd||s===Jd||s===ef||s===tf||s===nf||s===rf||s===sf||s===af||s===of||s===lf||s===cf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===qd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Kd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Zd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Qd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Jd)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ef)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===tf)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===nf)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===rf)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===sf)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===af)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===of)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===lf)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===cf)return u===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ql||s===uf||s===df)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===ql)return u===kt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===uf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===df)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===v0||s===ff||s===hf||s===pf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===ql)return l.COMPRESSED_RED_RGTC1_EXT;if(s===ff)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===hf)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===pf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===da?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}class Xw extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class li extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $w={type:"move"};class Md{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,u=null;const d=this._targetRay,h=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const T of e.hand.values()){const S=t.getJointPose(T,s),_=this._getHandJoint(m,T);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const x=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=x.position.distanceTo(g.position),M=.02,E=.005;m.inputState.pinching&&v>M+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=M-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent($w)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new li;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const Yw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qw=`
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

}`;class Kw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,s){if(this.texture===null){const o=new Hn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=s.depthNear||t.depthFar!=s.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new Or({vertexShader:Yw,fragmentShader:qw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new oc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zw extends ps{constructor(e,t){super();const s=this;let o=null,l=1,u=null,d="local-floor",h=1,m=null,x=null,g=null,v=null,M=null,E=null;const T=new Kw,S=t.getContextAttributes();let _=null,L=null;const N=[],A=[],B=new ft;let I=null;const U=new ui;U.viewport=new qt;const V=new ui;V.viewport=new qt;const P=[U,V],R=new Xw;let z=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let he=N[Q];return he===void 0&&(he=new Md,N[Q]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Q){let he=N[Q];return he===void 0&&(he=new Md,N[Q]=he),he.getGripSpace()},this.getHand=function(Q){let he=N[Q];return he===void 0&&(he=new Md,N[Q]=he),he.getHandSpace()};function q(Q){const he=A.indexOf(Q.inputSource);if(he===-1)return;const Se=N[he];Se!==void 0&&(Se.update(Q.inputSource,Q.frame,m||u),Se.dispatchEvent({type:Q.type,data:Q.inputSource}))}function ae(){o.removeEventListener("select",q),o.removeEventListener("selectstart",q),o.removeEventListener("selectend",q),o.removeEventListener("squeeze",q),o.removeEventListener("squeezestart",q),o.removeEventListener("squeezeend",q),o.removeEventListener("end",ae),o.removeEventListener("inputsourceschange",ue);for(let Q=0;Q<N.length;Q++){const he=A[Q];he!==null&&(A[Q]=null,N[Q].disconnect(he))}z=null,ie=null,T.reset(),e.setRenderTarget(_),M=null,v=null,g=null,o=null,L=null,De.stop(),s.isPresenting=!1,e.setPixelRatio(I),e.setSize(B.width,B.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){l=Q,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){d=Q,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(Q){m=Q},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(Q){if(o=Q,o!==null){if(_=e.getRenderTarget(),o.addEventListener("select",q),o.addEventListener("selectstart",q),o.addEventListener("selectend",q),o.addEventListener("squeeze",q),o.addEventListener("squeezestart",q),o.addEventListener("squeezeend",q),o.addEventListener("end",ae),o.addEventListener("inputsourceschange",ue),S.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(B),o.renderState.layers===void 0){const he={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,he),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new fs(M.framebufferWidth,M.framebufferHeight,{format:Ai,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let he=null,Se=null,xe=null;S.depth&&(xe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=S.stencil?fa:sa,Se=S.stencil?da:ds);const we={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:l};g=new XRWebGLBinding(o,t),v=g.createProjectionLayer(we),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new fs(v.textureWidth,v.textureHeight,{format:Ai,type:ar,depthTexture:new L0(v.textureWidth,v.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(h),m=null,u=await o.requestReferenceSpace(d),De.setContext(o),De.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ue(Q){for(let he=0;he<Q.removed.length;he++){const Se=Q.removed[he],xe=A.indexOf(Se);xe>=0&&(A[xe]=null,N[xe].disconnect(Se))}for(let he=0;he<Q.added.length;he++){const Se=Q.added[he];let xe=A.indexOf(Se);if(xe===-1){for(let Ie=0;Ie<N.length;Ie++)if(Ie>=A.length){A.push(Se),xe=Ie;break}else if(A[Ie]===null){A[Ie]=Se,xe=Ie;break}if(xe===-1)break}const we=N[xe];we&&we.connect(Se)}}const K=new J,de=new J;function H(Q,he,Se){K.setFromMatrixPosition(he.matrixWorld),de.setFromMatrixPosition(Se.matrixWorld);const xe=K.distanceTo(de),we=he.projectionMatrix.elements,Ie=Se.projectionMatrix.elements,Je=we[14]/(we[10]-1),Et=we[14]/(we[10]+1),ge=(we[9]+1)/we[5],ze=(we[9]-1)/we[5],j=(we[8]-1)/we[0],wt=(Ie[8]+1)/Ie[0],tt=Je*j,at=Je*wt,Ke=xe/(-j+wt),yt=Ke*-j;if(he.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(yt),Q.translateZ(Ke),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),we[10]===-1)Q.projectionMatrix.copy(he.projectionMatrix),Q.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const je=Je+Ke,D=Et+Ke,C=tt-yt,te=at+(xe-yt),me=ge*Et/D*je,_e=ze*Et/D*je;Q.projectionMatrix.makePerspective(C,te,me,_e,je,D),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ce(Q,he){he===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(he.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(o===null)return;let he=Q.near,Se=Q.far;T.texture!==null&&(T.depthNear>0&&(he=T.depthNear),T.depthFar>0&&(Se=T.depthFar)),R.near=V.near=U.near=he,R.far=V.far=U.far=Se,(z!==R.near||ie!==R.far)&&(o.updateRenderState({depthNear:R.near,depthFar:R.far}),z=R.near,ie=R.far),U.layers.mask=Q.layers.mask|2,V.layers.mask=Q.layers.mask|4,R.layers.mask=U.layers.mask|V.layers.mask;const xe=Q.parent,we=R.cameras;ce(R,xe);for(let Ie=0;Ie<we.length;Ie++)ce(we[Ie],xe);we.length===2?H(R,U,V):R.projectionMatrix.copy(U.projectionMatrix),oe(Q,R,xe)};function oe(Q,he,Se){Se===null?Q.matrix.copy(he.matrixWorld):(Q.matrix.copy(Se.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(he.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(he.projectionMatrix),Q.projectionMatrixInverse.copy(he.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=mf*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(v===null&&M===null))return h},this.setFoveation=function(Q){h=Q,v!==null&&(v.fixedFoveation=Q),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Q)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(R)};let k=null;function re(Q,he){if(x=he.getViewerPose(m||u),E=he,x!==null){const Se=x.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let xe=!1;Se.length!==R.cameras.length&&(R.cameras.length=0,xe=!0);for(let Ie=0;Ie<Se.length;Ie++){const Je=Se[Ie];let Et=null;if(M!==null)Et=M.getViewport(Je);else{const ze=g.getViewSubImage(v,Je);Et=ze.viewport,Ie===0&&(e.setRenderTargetTextures(L,ze.colorTexture,v.ignoreDepthValues?void 0:ze.depthStencilTexture),e.setRenderTarget(L))}let ge=P[Ie];ge===void 0&&(ge=new ui,ge.layers.enable(Ie),ge.viewport=new qt,P[Ie]=ge),ge.matrix.fromArray(Je.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Je.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Et.x,Et.y,Et.width,Et.height),Ie===0&&(R.matrix.copy(ge.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),xe===!0&&R.cameras.push(ge)}const we=o.enabledFeatures;if(we&&we.includes("depth-sensing")){const Ie=g.getDepthInformation(Se[0]);Ie&&Ie.isValid&&Ie.texture&&T.init(e,Ie,o.renderState)}}for(let Se=0;Se<N.length;Se++){const xe=A[Se],we=N[Se];xe!==null&&we!==void 0&&we.update(xe,he,m||u)}k&&k(Q,he),he.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:he}),E=null}const De=new N0;De.setAnimationLoop(re),this.setAnimationLoop=function(Q){k=Q},this.dispose=function(){}}}const rs=new Bi,Qw=new Xt;function Jw(r,e){function t(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function s(S,_){_.color.getRGB(S.fogColor.value,C0(r)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function o(S,_,L,N,A){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(S,_):_.isMeshToonMaterial?(l(S,_),g(S,_)):_.isMeshPhongMaterial?(l(S,_),x(S,_)):_.isMeshStandardMaterial?(l(S,_),v(S,_),_.isMeshPhysicalMaterial&&M(S,_,A)):_.isMeshMatcapMaterial?(l(S,_),E(S,_)):_.isMeshDepthMaterial?l(S,_):_.isMeshDistanceMaterial?(l(S,_),T(S,_)):_.isMeshNormalMaterial?l(S,_):_.isLineBasicMaterial?(u(S,_),_.isLineDashedMaterial&&d(S,_)):_.isPointsMaterial?h(S,_,L,N):_.isSpriteMaterial?m(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,t(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===zn&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,t(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===zn&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,t(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,t(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const L=e.get(_),N=L.envMap,A=L.envMapRotation;N&&(S.envMap.value=N,rs.copy(A),rs.x*=-1,rs.y*=-1,rs.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),S.envMapRotation.value.setFromMatrix4(Qw.makeRotationFromEuler(rs)),S.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,S.aoMapTransform))}function u(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform))}function d(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function h(S,_,L,N){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*L,S.scale.value=N*.5,_.map&&(S.map.value=_.map,t(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function m(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function x(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function g(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function v(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function M(S,_,L){S.ior.value=_.ior,_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===zn&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,_){_.matcap&&(S.matcap.value=_.matcap)}function T(S,_){const L=e.get(_).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function eT(r,e,t,s){let o={},l={},u=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,N){const A=N.program;s.uniformBlockBinding(L,A)}function m(L,N){let A=o[L.id];A===void 0&&(E(L),A=x(L),o[L.id]=A,L.addEventListener("dispose",S));const B=N.program;s.updateUBOMapping(L,B);const I=e.render.frame;l[L.id]!==I&&(v(L),l[L.id]=I)}function x(L){const N=g();L.__bindingPointIndex=N;const A=r.createBuffer(),B=L.__size,I=L.usage;return r.bindBuffer(r.UNIFORM_BUFFER,A),r.bufferData(r.UNIFORM_BUFFER,B,I),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,N,A),A}function g(){for(let L=0;L<d;L++)if(u.indexOf(L)===-1)return u.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(L){const N=o[L.id],A=L.uniforms,B=L.__cache;r.bindBuffer(r.UNIFORM_BUFFER,N);for(let I=0,U=A.length;I<U;I++){const V=Array.isArray(A[I])?A[I]:[A[I]];for(let P=0,R=V.length;P<R;P++){const z=V[P];if(M(z,I,P,B)===!0){const ie=z.__offset,q=Array.isArray(z.value)?z.value:[z.value];let ae=0;for(let ue=0;ue<q.length;ue++){const K=q[ue],de=T(K);typeof K=="number"||typeof K=="boolean"?(z.__data[0]=K,r.bufferSubData(r.UNIFORM_BUFFER,ie+ae,z.__data)):K.isMatrix3?(z.__data[0]=K.elements[0],z.__data[1]=K.elements[1],z.__data[2]=K.elements[2],z.__data[3]=0,z.__data[4]=K.elements[3],z.__data[5]=K.elements[4],z.__data[6]=K.elements[5],z.__data[7]=0,z.__data[8]=K.elements[6],z.__data[9]=K.elements[7],z.__data[10]=K.elements[8],z.__data[11]=0):(K.toArray(z.__data,ae),ae+=de.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ie,z.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function M(L,N,A,B){const I=L.value,U=N+"_"+A;if(B[U]===void 0)return typeof I=="number"||typeof I=="boolean"?B[U]=I:B[U]=I.clone(),!0;{const V=B[U];if(typeof I=="number"||typeof I=="boolean"){if(V!==I)return B[U]=I,!0}else if(V.equals(I)===!1)return V.copy(I),!0}return!1}function E(L){const N=L.uniforms;let A=0;const B=16;for(let U=0,V=N.length;U<V;U++){const P=Array.isArray(N[U])?N[U]:[N[U]];for(let R=0,z=P.length;R<z;R++){const ie=P[R],q=Array.isArray(ie.value)?ie.value:[ie.value];for(let ae=0,ue=q.length;ae<ue;ae++){const K=q[ae],de=T(K),H=A%B,ce=H%de.boundary,oe=H+ce;A+=ce,oe!==0&&B-oe<de.storage&&(A+=B-oe),ie.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=A,A+=de.storage}}}const I=A%B;return I>0&&(A+=B-I),L.__size=A,L.__cache={},this}function T(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function S(L){const N=L.target;N.removeEventListener("dispose",S);const A=u.indexOf(N.__bindingPointIndex);u.splice(A,1),r.deleteBuffer(o[N.id]),delete o[N.id],delete l[N.id]}function _(){for(const L in o)r.deleteBuffer(o[L]);u=[],o={},l={}}return{bind:h,update:m,dispose:_}}class tT{constructor(e={}){const{canvas:t=Gy(),context:s=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=u;const E=new Uint32Array(4),T=new Int32Array(4);let S=null,_=null;const L=[],N=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ci,this.toneMapping=kr,this.toneMappingExposure=1;const A=this;let B=!1,I=0,U=0,V=null,P=-1,R=null;const z=new qt,ie=new qt;let q=null;const ae=new At(0);let ue=0,K=t.width,de=t.height,H=1,ce=null,oe=null;const k=new qt(0,0,K,de),re=new qt(0,0,K,de);let De=!1;const Q=new Bf;let he=!1,Se=!1;const xe=new Xt,we=new Xt,Ie=new J,Je=new qt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ge=!1;function ze(){return V===null?H:1}let j=s;function wt(b,O){return t.getContext(b,O)}try{const b={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:x,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cf}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Le,!1),j===null){const O="webgl2";if(j=wt(O,b),j===null)throw wt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let tt,at,Ke,yt,je,D,C,te,me,_e,pe,We,Ne,Ue,ht,Me,ke,qe,nt,Oe,pt,st,_t,X;function Re(){tt=new aE(j),tt.init(),st=new Ww(j,tt),at=new eE(j,tt,e,st),Ke=new Vw(j,tt),at.reverseDepthBuffer&&v&&Ke.buffers.depth.setReversed(!0),yt=new cE(j),je=new Aw,D=new jw(j,tt,Ke,je,at,st,yt),C=new nE(A),te=new sE(A),me=new g1(j),_t=new QM(j,me),_e=new oE(j,me,yt,_t),pe=new dE(j,_e,me,yt),nt=new uE(j,at,D),Me=new tE(je),We=new bw(A,C,te,tt,at,_t,Me),Ne=new Jw(A,je),Ue=new Rw,ht=new Fw(tt),qe=new ZM(A,C,te,Ke,pe,M,h),ke=new zw(A,pe,at),X=new eT(j,yt,at,Ke),Oe=new JM(j,tt,yt),pt=new lE(j,tt,yt),yt.programs=We.programs,A.capabilities=at,A.extensions=tt,A.properties=je,A.renderLists=Ue,A.shadowMap=ke,A.state=Ke,A.info=yt}Re();const le=new Zw(A,j);this.xr=le,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const b=tt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=tt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(K,de,!1))},this.getSize=function(b){return b.set(K,de)},this.setSize=function(b,O,$=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,de=O,t.width=Math.floor(b*H),t.height=Math.floor(O*H),$===!0&&(t.style.width=b+"px",t.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(K*H,de*H).floor()},this.setDrawingBufferSize=function(b,O,$){K=b,de=O,H=$,t.width=Math.floor(b*$),t.height=Math.floor(O*$),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(z)},this.getViewport=function(b){return b.copy(k)},this.setViewport=function(b,O,$,ne){b.isVector4?k.set(b.x,b.y,b.z,b.w):k.set(b,O,$,ne),Ke.viewport(z.copy(k).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy(re)},this.setScissor=function(b,O,$,ne){b.isVector4?re.set(b.x,b.y,b.z,b.w):re.set(b,O,$,ne),Ke.scissor(ie.copy(re).multiplyScalar(H).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(b){Ke.setScissorTest(De=b)},this.setOpaqueSort=function(b){ce=b},this.setTransparentSort=function(b){oe=b},this.getClearColor=function(b){return b.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(b=!0,O=!0,$=!0){let ne=0;if(b){let Y=!1;if(V!==null){const Te=V.texture.format;Y=Te===If||Te===Lf||Te===Df}if(Y){const Te=V.texture.type,Ee=Te===ar||Te===ds||Te===fo||Te===da||Te===Pf||Te===Nf,Xe=qe.getClearColor(),Ve=qe.getClearAlpha(),lt=Xe.r,dt=Xe.g,Ze=Xe.b;Ee?(E[0]=lt,E[1]=dt,E[2]=Ze,E[3]=Ve,j.clearBufferuiv(j.COLOR,0,E)):(T[0]=lt,T[1]=dt,T[2]=Ze,T[3]=Ve,j.clearBufferiv(j.COLOR,0,T))}else ne|=j.COLOR_BUFFER_BIT}O&&(ne|=j.DEPTH_BUFFER_BIT),$&&(ne|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Ue.dispose(),ht.dispose(),je.dispose(),C.dispose(),te.dispose(),pe.dispose(),_t.dispose(),X.dispose(),We.dispose(),le.dispose(),le.removeEventListener("sessionstart",Oi),le.removeEventListener("sessionend",di),Kn.stop()};function fe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const b=yt.autoReset,O=ke.enabled,$=ke.autoUpdate,ne=ke.needsUpdate,Y=ke.type;Re(),yt.autoReset=b,ke.enabled=O,ke.autoUpdate=$,ke.needsUpdate=ne,ke.type=Y}function Le(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ot(b){const O=b.target;O.removeEventListener("dispose",ot),It(O)}function It(b){$t(b),je.remove(b)}function $t(b){const O=je.get(b).programs;O!==void 0&&(O.forEach(function($){We.releaseProgram($)}),b.isShaderMaterial&&We.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,$,ne,Y,Te){O===null&&(O=Et);const Ee=Y.isMesh&&Y.matrixWorld.determinant()<0,Xe=xs(b,O,$,ne,Y);Ke.setMaterial(ne,Ee);let Ve=$.index,lt=1;if(ne.wireframe===!0){if(Ve=_e.getWireframeAttribute($),Ve===void 0)return;lt=2}const dt=$.drawRange,Ze=$.attributes.position;let Ct=dt.start*lt,Lt=(dt.start+dt.count)*lt;Te!==null&&(Ct=Math.max(Ct,Te.start*lt),Lt=Math.min(Lt,(Te.start+Te.count)*lt)),Ve!==null?(Ct=Math.max(Ct,0),Lt=Math.min(Lt,Ve.count)):Ze!=null&&(Ct=Math.max(Ct,0),Lt=Math.min(Lt,Ze.count));const bt=Lt-Ct;if(bt<0||bt===1/0)return;_t.setup(Y,ne,Xe,$,Ve);let xn,mt=Oe;if(Ve!==null&&(xn=me.get(Ve),mt=pt,mt.setIndex(xn)),Y.isMesh)ne.wireframe===!0?(Ke.setLineWidth(ne.wireframeLinewidth*ze()),mt.setMode(j.LINES)):mt.setMode(j.TRIANGLES);else if(Y.isLine){let et=ne.linewidth;et===void 0&&(et=1),Ke.setLineWidth(et*ze()),Y.isLineSegments?mt.setMode(j.LINES):Y.isLineLoop?mt.setMode(j.LINE_LOOP):mt.setMode(j.LINE_STRIP)}else Y.isPoints?mt.setMode(j.POINTS):Y.isSprite&&mt.setMode(j.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)mt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))mt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const et=Y._multiDrawStarts,pi=Y._multiDrawCounts,Nt=Y._multiDrawCount,_n=Ve?me.get(Ve).bytesPerElement:1,mi=je.get(ne).currentProgram.getUniforms();for(let tn=0;tn<Nt;tn++)mi.setValue(j,"_gl_DrawID",tn),mt.render(et[tn]/_n,pi[tn])}else if(Y.isInstancedMesh)mt.renderInstances(Ct,bt,Y.count);else if($.isInstancedBufferGeometry){const et=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,pi=Math.min($.instanceCount,et);mt.renderInstances(Ct,bt,pi)}else mt.render(Ct,bt)};function St(b,O,$){b.transparent===!0&&b.side===tr&&b.forceSinglePass===!1?(b.side=zn,b.needsUpdate=!0,lr(b,O,$),b.side=sr,b.needsUpdate=!0,lr(b,O,$),b.side=tr):lr(b,O,$)}this.compile=function(b,O,$=null){$===null&&($=b),_=ht.get($),_.init(O),N.push(_),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),b!==$&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),_.setupLights();const ne=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Te=Y.material;if(Te)if(Array.isArray(Te))for(let Ee=0;Ee<Te.length;Ee++){const Xe=Te[Ee];St(Xe,$,Y),ne.add(Xe)}else St(Te,$,Y),ne.add(Te)}),N.pop(),_=null,ne},this.compileAsync=function(b,O,$=null){const ne=this.compile(b,O,$);return new Promise(Y=>{function Te(){if(ne.forEach(function(Ee){je.get(Ee).currentProgram.isReady()&&ne.delete(Ee)}),ne.size===0){Y(b);return}setTimeout(Te,10)}tt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Kt=null;function ln(b){Kt&&Kt(b)}function Oi(){Kn.stop()}function di(){Kn.start()}const Kn=new N0;Kn.setAnimationLoop(ln),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(b){Kt=b,le.setAnimationLoop(b),b===null?Kn.stop():Kn.start()},le.addEventListener("sessionstart",Oi),le.addEventListener("sessionend",di),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(O),O=le.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,O,V),_=ht.get(b,N.length),_.init(O),N.push(_),we.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Q.setFromProjectionMatrix(we),Se=this.localClippingEnabled,he=Me.init(this.clippingPlanes,Se),S=Ue.get(b,L.length),S.init(),L.push(S),le.enabled===!0&&le.isPresenting===!0){const Te=A.xr.getDepthSensingMesh();Te!==null&&Zn(Te,O,-1/0,A.sortObjects)}Zn(b,O,0,A.sortObjects),S.finish(),A.sortObjects===!0&&S.sort(ce,oe),ge=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ge&&qe.addToRenderList(S,b),this.info.render.frame++,he===!0&&Me.beginShadows();const $=_.state.shadowsArray;ke.render($,b,O),he===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=S.opaque,Y=S.transmissive;if(_.setupLights(),O.isArrayCamera){const Te=O.cameras;if(Y.length>0)for(let Ee=0,Xe=Te.length;Ee<Xe;Ee++){const Ve=Te[Ee];fi(ne,Y,b,Ve)}ge&&qe.render(b);for(let Ee=0,Xe=Te.length;Ee<Xe;Ee++){const Ve=Te[Ee];Ri(S,b,Ve,Ve.viewport)}}else Y.length>0&&fi(ne,Y,b,O),ge&&qe.render(b),Ri(S,b,O);V!==null&&(D.updateMultisampleRenderTarget(V),D.updateRenderTargetMipmap(V)),b.isScene===!0&&b.onAfterRender(A,b,O),_t.resetDefaultState(),P=-1,R=null,N.pop(),N.length>0?(_=N[N.length-1],he===!0&&Me.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function Zn(b,O,$,ne){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)_.pushLight(b),b.castShadow&&_.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Q.intersectsSprite(b)){ne&&Je.setFromMatrixPosition(b.matrixWorld).applyMatrix4(we);const Ee=pe.update(b),Xe=b.material;Xe.visible&&S.push(b,Ee,Xe,$,Je.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Q.intersectsObject(b))){const Ee=pe.update(b),Xe=b.material;if(ne&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Je.copy(b.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Je.copy(Ee.boundingSphere.center)),Je.applyMatrix4(b.matrixWorld).applyMatrix4(we)),Array.isArray(Xe)){const Ve=Ee.groups;for(let lt=0,dt=Ve.length;lt<dt;lt++){const Ze=Ve[lt],Ct=Xe[Ze.materialIndex];Ct&&Ct.visible&&S.push(b,Ee,Ct,$,Je.z,Ze)}}else Xe.visible&&S.push(b,Ee,Xe,$,Je.z,null)}}const Te=b.children;for(let Ee=0,Xe=Te.length;Ee<Xe;Ee++)Zn(Te[Ee],O,$,ne)}function Ri(b,O,$,ne){const Y=b.opaque,Te=b.transmissive,Ee=b.transparent;_.setupLightsView($),he===!0&&Me.setGlobalState(A.clippingPlanes,$),ne&&Ke.viewport(z.copy(ne)),Y.length>0&&hi(Y,O,$),Te.length>0&&hi(Te,O,$),Ee.length>0&&hi(Ee,O,$),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function fi(b,O,$,ne){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ne.id]===void 0&&(_.state.transmissionRenderTarget[ne.id]=new fs(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?po:ar,minFilter:us,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));const Te=_.state.transmissionRenderTarget[ne.id],Ee=ne.viewport||z;Te.setSize(Ee.z,Ee.w);const Xe=A.getRenderTarget();A.setRenderTarget(Te),A.getClearColor(ae),ue=A.getClearAlpha(),ue<1&&A.setClearColor(16777215,.5),A.clear(),ge&&qe.render($);const Ve=A.toneMapping;A.toneMapping=kr;const lt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),_.setupLightsView(ne),he===!0&&Me.setGlobalState(A.clippingPlanes,ne),hi(b,$,ne),D.updateMultisampleRenderTarget(Te),D.updateRenderTargetMipmap(Te),tt.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Ze=0,Ct=O.length;Ze<Ct;Ze++){const Lt=O[Ze],bt=Lt.object,xn=Lt.geometry,mt=Lt.material,et=Lt.group;if(mt.side===tr&&bt.layers.test(ne.layers)){const pi=mt.side;mt.side=zn,mt.needsUpdate=!0,ms(bt,$,ne,xn,mt,et),mt.side=pi,mt.needsUpdate=!0,dt=!0}}dt===!0&&(D.updateMultisampleRenderTarget(Te),D.updateRenderTargetMipmap(Te))}A.setRenderTarget(Xe),A.setClearColor(ae,ue),lt!==void 0&&(ne.viewport=lt),A.toneMapping=Ve}function hi(b,O,$){const ne=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Te=b.length;Y<Te;Y++){const Ee=b[Y],Xe=Ee.object,Ve=Ee.geometry,lt=ne===null?Ee.material:ne,dt=Ee.group;Xe.layers.test($.layers)&&ms(Xe,O,$,Ve,lt,dt)}}function ms(b,O,$,ne,Y,Te){b.onBeforeRender(A,O,$,ne,Y,Te),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(A,O,$,ne,b,Te),Y.transparent===!0&&Y.side===tr&&Y.forceSinglePass===!1?(Y.side=zn,Y.needsUpdate=!0,A.renderBufferDirect($,O,ne,Y,b,Te),Y.side=sr,Y.needsUpdate=!0,A.renderBufferDirect($,O,ne,Y,b,Te),Y.side=tr):A.renderBufferDirect($,O,ne,Y,b,Te),b.onAfterRender(A,O,$,ne,Y,Te)}function lr(b,O,$){O.isScene!==!0&&(O=Et);const ne=je.get(b),Y=_.state.lights,Te=_.state.shadowsArray,Ee=Y.state.version,Xe=We.getParameters(b,Y.state,Te,O,$),Ve=We.getProgramCacheKey(Xe);let lt=ne.programs;ne.environment=b.isMeshStandardMaterial?O.environment:null,ne.fog=O.fog,ne.envMap=(b.isMeshStandardMaterial?te:C).get(b.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,lt===void 0&&(b.addEventListener("dispose",ot),lt=new Map,ne.programs=lt);let dt=lt.get(Ve);if(dt!==void 0){if(ne.currentProgram===dt&&ne.lightsStateVersion===Ee)return Qn(b,Xe),dt}else Xe.uniforms=We.getUniforms(b),b.onBeforeCompile(Xe,A),dt=We.acquireProgram(Xe,Ve),lt.set(Ve,dt),ne.uniforms=Xe.uniforms;const Ze=ne.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ze.clippingPlanes=Me.uniform),Qn(b,Xe),ne.needsLights=ga(b),ne.lightsStateVersion=Ee,ne.needsLights&&(Ze.ambientLightColor.value=Y.state.ambient,Ze.lightProbe.value=Y.state.probe,Ze.directionalLights.value=Y.state.directional,Ze.directionalLightShadows.value=Y.state.directionalShadow,Ze.spotLights.value=Y.state.spot,Ze.spotLightShadows.value=Y.state.spotShadow,Ze.rectAreaLights.value=Y.state.rectArea,Ze.ltc_1.value=Y.state.rectAreaLTC1,Ze.ltc_2.value=Y.state.rectAreaLTC2,Ze.pointLights.value=Y.state.point,Ze.pointLightShadows.value=Y.state.pointShadow,Ze.hemisphereLights.value=Y.state.hemi,Ze.directionalShadowMap.value=Y.state.directionalShadowMap,Ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ze.spotShadowMap.value=Y.state.spotShadowMap,Ze.spotLightMatrix.value=Y.state.spotLightMatrix,Ze.spotLightMap.value=Y.state.spotLightMap,Ze.pointShadowMap.value=Y.state.pointShadowMap,Ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),ne.currentProgram=dt,ne.uniformsList=null,dt}function gs(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=Zl.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Qn(b,O){const $=je.get(b);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function xs(b,O,$,ne,Y){O.isScene!==!0&&(O=Et),D.resetTextureUnits();const Te=O.fog,Ee=ne.isMeshStandardMaterial?O.environment:null,Xe=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:pa,Ve=(ne.isMeshStandardMaterial?te:C).get(ne.envMap||Ee),lt=ne.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,dt=!!$.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ze=!!$.morphAttributes.position,Ct=!!$.morphAttributes.normal,Lt=!!$.morphAttributes.color;let bt=kr;ne.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(bt=A.toneMapping);const xn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,mt=xn!==void 0?xn.length:0,et=je.get(ne),pi=_.state.lights;if(he===!0&&(Se===!0||b!==R)){const An=b===R&&ne.id===P;Me.setState(ne,b,An)}let Nt=!1;ne.version===et.__version?(et.needsLights&&et.lightsStateVersion!==pi.state.version||et.outputColorSpace!==Xe||Y.isBatchedMesh&&et.batching===!1||!Y.isBatchedMesh&&et.batching===!0||Y.isBatchedMesh&&et.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&et.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&et.instancing===!1||!Y.isInstancedMesh&&et.instancing===!0||Y.isSkinnedMesh&&et.skinning===!1||!Y.isSkinnedMesh&&et.skinning===!0||Y.isInstancedMesh&&et.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&et.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&et.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&et.instancingMorph===!1&&Y.morphTexture!==null||et.envMap!==Ve||ne.fog===!0&&et.fog!==Te||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Me.numPlanes||et.numIntersection!==Me.numIntersection)||et.vertexAlphas!==lt||et.vertexTangents!==dt||et.morphTargets!==Ze||et.morphNormals!==Ct||et.morphColors!==Lt||et.toneMapping!==bt||et.morphTargetsCount!==mt)&&(Nt=!0):(Nt=!0,et.__version=ne.version);let _n=et.currentProgram;Nt===!0&&(_n=lr(ne,O,Y));let mi=!1,tn=!1,Pi=!1;const Ot=_n.getUniforms(),Jn=et.uniforms;if(Ke.useProgram(_n.program)&&(mi=!0,tn=!0,Pi=!0),ne.id!==P&&(P=ne.id,tn=!0),mi||R!==b){Ke.buffers.depth.getReversed()?(xe.copy(b.projectionMatrix),Wy(xe),Xy(xe),Ot.setValue(j,"projectionMatrix",xe)):Ot.setValue(j,"projectionMatrix",b.projectionMatrix),Ot.setValue(j,"viewMatrix",b.matrixWorldInverse);const ei=Ot.map.cameraPosition;ei!==void 0&&ei.setValue(j,Ie.setFromMatrixPosition(b.matrixWorld)),at.logarithmicDepthBuffer&&Ot.setValue(j,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Ot.setValue(j,"isOrthographic",b.isOrthographicCamera===!0),R!==b&&(R=b,tn=!0,Pi=!0)}if(Y.isSkinnedMesh){Ot.setOptional(j,Y,"bindMatrix"),Ot.setOptional(j,Y,"bindMatrixInverse");const An=Y.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Ot.setValue(j,"boneTexture",An.boneTexture,D))}Y.isBatchedMesh&&(Ot.setOptional(j,Y,"batchingTexture"),Ot.setValue(j,"batchingTexture",Y._matricesTexture,D),Ot.setOptional(j,Y,"batchingIdTexture"),Ot.setValue(j,"batchingIdTexture",Y._indirectTexture,D),Ot.setOptional(j,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ot.setValue(j,"batchingColorTexture",Y._colorsTexture,D));const zi=$.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&nt.update(Y,$,_n),(tn||et.receiveShadow!==Y.receiveShadow)&&(et.receiveShadow=Y.receiveShadow,Ot.setValue(j,"receiveShadow",Y.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Jn.envMap.value=Ve,Jn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&O.environment!==null&&(Jn.envMapIntensity.value=O.environmentIntensity),tn&&(Ot.setValue(j,"toneMappingExposure",A.toneMappingExposure),et.needsLights&&zr(Jn,Pi),Te&&ne.fog===!0&&Ne.refreshFogUniforms(Jn,Te),Ne.refreshMaterialUniforms(Jn,ne,H,de,_.state.transmissionRenderTarget[b.id]),Zl.upload(j,gs(et),Jn,D)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Zl.upload(j,gs(et),Jn,D),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Ot.setValue(j,"center",Y.center),Ot.setValue(j,"modelViewMatrix",Y.modelViewMatrix),Ot.setValue(j,"normalMatrix",Y.normalMatrix),Ot.setValue(j,"modelMatrix",Y.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const An=ne.uniformsGroups;for(let ei=0,Nn=An.length;ei<Nn;ei++){const _o=An[ei];X.update(_o,_n),X.bind(_o,_n)}}return _n}function zr(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function ga(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(b,O,$){je.get(b.texture).__webglTexture=O,je.get(b.depthTexture).__webglTexture=$;const ne=je.get(b);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=$===void 0,ne.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,O){const $=je.get(b);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,$=0){V=b,I=O,U=$;let ne=!0,Y=null,Te=!1,Ee=!1;if(b){const Ve=je.get(b);if(Ve.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(j.FRAMEBUFFER,null),ne=!1;else if(Ve.__webglFramebuffer===void 0)D.setupRenderTarget(b);else if(Ve.__hasExternalTextures)D.rebindTextures(b,je.get(b.texture).__webglTexture,je.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ze=b.depthTexture;if(Ve.__boundDepthTexture!==Ze){if(Ze!==null&&je.has(Ze)&&(b.width!==Ze.image.width||b.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(b)}}const lt=b.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(Ee=!0);const dt=je.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(dt[O])?Y=dt[O][$]:Y=dt[O],Te=!0):b.samples>0&&D.useMultisampledRTT(b)===!1?Y=je.get(b).__webglMultisampledFramebuffer:Array.isArray(dt)?Y=dt[$]:Y=dt,z.copy(b.viewport),ie.copy(b.scissor),q=b.scissorTest}else z.copy(k).multiplyScalar(H).floor(),ie.copy(re).multiplyScalar(H).floor(),q=De;if(Ke.bindFramebuffer(j.FRAMEBUFFER,Y)&&ne&&Ke.drawBuffers(b,Y),Ke.viewport(z),Ke.scissor(ie),Ke.setScissorTest(q),Te){const Ve=je.get(b.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ve.__webglTexture,$)}else if(Ee){const Ve=je.get(b.texture),lt=O||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ve.__webglTexture,$||0,lt)}P=-1},this.readRenderTargetPixels=function(b,O,$,ne,Y,Te,Ee){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(Xe=Xe[Ee]),Xe){Ke.bindFramebuffer(j.FRAMEBUFFER,Xe);try{const Ve=b.texture,lt=Ve.format,dt=Ve.type;if(!at.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-ne&&$>=0&&$<=b.height-Y&&j.readPixels(O,$,ne,Y,st.convert(lt),st.convert(dt),Te)}finally{const Ve=V!==null?je.get(V).__webglFramebuffer:null;Ke.bindFramebuffer(j.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(b,O,$,ne,Y,Te,Ee){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(Xe=Xe[Ee]),Xe){const Ve=b.texture,lt=Ve.format,dt=Ve.type;if(!at.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=b.width-ne&&$>=0&&$<=b.height-Y){Ke.bindFramebuffer(j.FRAMEBUFFER,Xe);const Ze=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Ze),j.bufferData(j.PIXEL_PACK_BUFFER,Te.byteLength,j.STREAM_READ),j.readPixels(O,$,ne,Y,st.convert(lt),st.convert(dt),0);const Ct=V!==null?je.get(V).__webglFramebuffer:null;Ke.bindFramebuffer(j.FRAMEBUFFER,Ct);const Lt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await jy(j,Lt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Ze),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Te),j.deleteBuffer(Ze),j.deleteSync(Lt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,O=null,$=0){b.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1]);const ne=Math.pow(2,-$),Y=Math.floor(b.image.width*ne),Te=Math.floor(b.image.height*ne),Ee=O!==null?O.x:0,Xe=O!==null?O.y:0;D.setTexture2D(b,0),j.copyTexSubImage2D(j.TEXTURE_2D,$,0,0,Ee,Xe,Y,Te),Ke.unbindTexture()},this.copyTextureToTexture=function(b,O,$=null,ne=null,Y=0){b.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,b=arguments[1],O=arguments[2],Y=arguments[3]||0,$=null);let Te,Ee,Xe,Ve,lt,dt,Ze,Ct,Lt;const bt=b.isCompressedTexture?b.mipmaps[Y]:b.image;$!==null?(Te=$.max.x-$.min.x,Ee=$.max.y-$.min.y,Xe=$.isBox3?$.max.z-$.min.z:1,Ve=$.min.x,lt=$.min.y,dt=$.isBox3?$.min.z:0):(Te=bt.width,Ee=bt.height,Xe=bt.depth||1,Ve=0,lt=0,dt=0),ne!==null?(Ze=ne.x,Ct=ne.y,Lt=ne.z):(Ze=0,Ct=0,Lt=0);const xn=st.convert(O.format),mt=st.convert(O.type);let et;O.isData3DTexture?(D.setTexture3D(O,0),et=j.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(D.setTexture2DArray(O,0),et=j.TEXTURE_2D_ARRAY):(D.setTexture2D(O,0),et=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,O.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,O.unpackAlignment);const pi=j.getParameter(j.UNPACK_ROW_LENGTH),Nt=j.getParameter(j.UNPACK_IMAGE_HEIGHT),_n=j.getParameter(j.UNPACK_SKIP_PIXELS),mi=j.getParameter(j.UNPACK_SKIP_ROWS),tn=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,bt.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,bt.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Ve),j.pixelStorei(j.UNPACK_SKIP_ROWS,lt),j.pixelStorei(j.UNPACK_SKIP_IMAGES,dt);const Pi=b.isDataArrayTexture||b.isData3DTexture,Ot=O.isDataArrayTexture||O.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const Jn=je.get(b),zi=je.get(O),An=je.get(Jn.__renderTarget),ei=je.get(zi.__renderTarget);Ke.bindFramebuffer(j.READ_FRAMEBUFFER,An.__webglFramebuffer),Ke.bindFramebuffer(j.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let Nn=0;Nn<Xe;Nn++)Pi&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,je.get(b).__webglTexture,Y,dt+Nn),b.isDepthTexture?(Ot&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,je.get(O).__webglTexture,Y,Lt+Nn),j.blitFramebuffer(Ve,lt,Te,Ee,Ze,Ct,Te,Ee,j.DEPTH_BUFFER_BIT,j.NEAREST)):Ot?j.copyTexSubImage3D(et,Y,Ze,Ct,Lt+Nn,Ve,lt,Te,Ee):j.copyTexSubImage2D(et,Y,Ze,Ct,Lt+Nn,Ve,lt,Te,Ee);Ke.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Ot?b.isDataTexture||b.isData3DTexture?j.texSubImage3D(et,Y,Ze,Ct,Lt,Te,Ee,Xe,xn,mt,bt.data):O.isCompressedArrayTexture?j.compressedTexSubImage3D(et,Y,Ze,Ct,Lt,Te,Ee,Xe,xn,bt.data):j.texSubImage3D(et,Y,Ze,Ct,Lt,Te,Ee,Xe,xn,mt,bt):b.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Y,Ze,Ct,Te,Ee,xn,mt,bt.data):b.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Y,Ze,Ct,bt.width,bt.height,xn,bt.data):j.texSubImage2D(j.TEXTURE_2D,Y,Ze,Ct,Te,Ee,xn,mt,bt);j.pixelStorei(j.UNPACK_ROW_LENGTH,pi),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Nt),j.pixelStorei(j.UNPACK_SKIP_PIXELS,_n),j.pixelStorei(j.UNPACK_SKIP_ROWS,mi),j.pixelStorei(j.UNPACK_SKIP_IMAGES,tn),Y===0&&O.generateMipmaps&&j.generateMipmap(et),Ke.unbindTexture()},this.copyTextureToTexture3D=function(b,O,$=null,ne=null,Y=0){return b.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,ne=arguments[1]||null,b=arguments[2],O=arguments[3],Y=arguments[4]||0),ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,O,$,ne,Y)},this.initRenderTarget=function(b){je.get(b).__webglFramebuffer===void 0&&D.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?D.setTextureCube(b,0):b.isData3DTexture?D.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?D.setTexture2DArray(b,0):D.setTexture2D(b,0),Ke.unbindTexture()},this.resetState=function(){I=0,U=0,V=null,Ke.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}}class nT extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ti extends or{constructor(e=1,t=1,s=1,o=32,l=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:s,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h};const m=this;o=Math.floor(o),l=Math.floor(l);const x=[],g=[],v=[],M=[];let E=0;const T=[],S=s/2;let _=0;L(),u===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(x),this.setAttribute("position",new qn(g,3)),this.setAttribute("normal",new qn(v,3)),this.setAttribute("uv",new qn(M,2));function L(){const A=new J,B=new J;let I=0;const U=(t-e)/s;for(let V=0;V<=l;V++){const P=[],R=V/l,z=R*(t-e)+e;for(let ie=0;ie<=o;ie++){const q=ie/o,ae=q*h+d,ue=Math.sin(ae),K=Math.cos(ae);B.x=z*ue,B.y=-R*s+S,B.z=z*K,g.push(B.x,B.y,B.z),A.set(ue,U,K).normalize(),v.push(A.x,A.y,A.z),M.push(q,1-R),P.push(E++)}T.push(P)}for(let V=0;V<o;V++)for(let P=0;P<l;P++){const R=T[P][V],z=T[P+1][V],ie=T[P+1][V+1],q=T[P][V+1];(e>0||P!==0)&&(x.push(R,z,q),I+=3),(t>0||P!==l-1)&&(x.push(z,ie,q),I+=3)}m.addGroup(_,I,0),_+=I}function N(A){const B=E,I=new ft,U=new J;let V=0;const P=A===!0?e:t,R=A===!0?1:-1;for(let ie=1;ie<=o;ie++)g.push(0,S*R,0),v.push(0,R,0),M.push(.5,.5),E++;const z=E;for(let ie=0;ie<=o;ie++){const ae=ie/o*h+d,ue=Math.cos(ae),K=Math.sin(ae);U.x=P*K,U.y=S*R,U.z=P*ue,g.push(U.x,U.y,U.z),v.push(0,R,0),I.x=ue*.5+.5,I.y=K*.5*R+.5,M.push(I.x,I.y),E++}for(let ie=0;ie<o;ie++){const q=B+ie,ae=z+ie;A===!0?x.push(ae,ae+1,q):x.push(ae+1,ae,q),V+=3}m.addGroup(_,V,A===!0?1:2),_+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lo extends Ti{constructor(e=1,t=1,s=32,o=1,l=!1,u=0,d=Math.PI*2){super(0,e,t,s,o,l,u,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:s,heightSegments:o,openEnded:l,thetaStart:u,thetaLength:d}}static fromJSON(e){return new lo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls extends or{constructor(e=1,t=.4,s=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:s,tubularSegments:o,arc:l},s=Math.floor(s),o=Math.floor(o);const u=[],d=[],h=[],m=[],x=new J,g=new J,v=new J;for(let M=0;M<=s;M++)for(let E=0;E<=o;E++){const T=E/o*l,S=M/s*Math.PI*2;g.x=(e+t*Math.cos(S))*Math.cos(T),g.y=(e+t*Math.cos(S))*Math.sin(T),g.z=t*Math.sin(S),d.push(g.x,g.y,g.z),x.x=e*Math.cos(T),x.y=e*Math.sin(T),v.subVectors(g,x).normalize(),h.push(v.x,v.y,v.z),m.push(E/o),m.push(M/s)}for(let M=1;M<=s;M++)for(let E=1;E<=o;E++){const T=(o+1)*M+E-1,S=(o+1)*(M-1)+E-1,_=(o+1)*(M-1)+E,L=(o+1)*M+E;u.push(T,S,L),u.push(S,_,L)}this.setIndex(u),this.setAttribute("position",new qn(d,3)),this.setAttribute("normal",new qn(h,3)),this.setAttribute("uv",new qn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class en extends xo{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=y0,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class iT extends en{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class zf extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new At(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class rT extends zf{constructor(e,t,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ed=new Xt,Cg=new J,Rg=new J;class sT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bf,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,s=this.matrix;Cg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cg),Rg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rg),t.updateMatrixWorld(),Ed.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ed),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class aT extends sT{constructor(){super(new D0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pg extends zf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new aT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class oT extends zf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ng=new Xt;class lT{constructor(e,t,s=0,o=1/0){this.ray=new Uf(e,t),this.near=s,this.far=o,this.camera=null,this.layers=new kf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ng.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ng),this}intersectObject(e,t=!0,s=[]){return xf(e,this,s,t),s.sort(Dg),s}intersectObjects(e,t=!0,s=[]){for(let o=0,l=e.length;o<l;o++)xf(e[o],this,s,t);return s.sort(Dg),s}}function Dg(r,e){return r.distance-e.distance}function xf(r,e,t,s){let o=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(o=!1),o===!0&&s===!0){const l=r.children;for(let u=0,d=l.length;u<d;u++)xf(l[u],e,t,!0)}}class Lg{constructor(e=1,t=0,s=0){return this.radius=e,this.phi=t,this.theta=s,this}set(e,t,s){return this.radius=e,this.phi=t,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,s){return this.radius=Math.sqrt(e*e+t*t+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(bn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class cT extends ps{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cf);const Ig={type:"change"},Hf={type:"start"},B0={type:"end"},jl=new Uf,Fg=new Ir,uT=Math.cos(70*Vy.DEG2RAD),sn=new J,On=2*Math.PI,Bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wd=1e-6;class dT extends cT{constructor(e,t=null){super(e,t),this.state=Bt.NONE,this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ia.ROTATE,MIDDLE:ia.DOLLY,RIGHT:ia.PAN},this.touches={ONE:ta.ROTATE,TWO:ta.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new hs,this._lastTargetPosition=new J,this._quat=new hs().setFromUnitVectors(e.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Lg,this._sphericalDelta=new Lg,this._scale=1,this._panOffset=new J,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new J,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hT.bind(this),this._onPointerDown=fT.bind(this),this._onPointerUp=pT.bind(this),this._onContextMenu=ST.bind(this),this._onMouseWheel=xT.bind(this),this._onKeyDown=_T.bind(this),this._onTouchStart=vT.bind(this),this._onTouchMove=yT.bind(this),this._onMouseDown=mT.bind(this),this._onMouseMove=gT.bind(this),this._interceptControlDown=MT.bind(this),this._interceptControlUp=ET.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ig),this.update(),this.state=Bt.NONE}update(e=null){const t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(s)&&isFinite(o)&&(s<-Math.PI?s+=On:s>Math.PI&&(s-=On),o<-Math.PI?o+=On:o>Math.PI&&(o-=On),s<=o?this._spherical.theta=Math.max(s,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+o)/2?Math.max(s,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=sn.length();u=this._clampDistance(d*this._scale);const h=d-u;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new J(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const m=new J(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),u=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(jl.origin.copy(this.object.position),jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jl.direction))<uT?this.object.lookAt(this.target):(Fg.setFromNormalAndCoplanarPoint(this.object.up,this.target),jl.intersectPlane(Fg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>wd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wd||this._lastTargetPosition.distanceToSquared(this.target)>wd?(this.dispatchEvent(Ig),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){const s=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;sn.copy(o).sub(this.target);let l=sn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/s.clientHeight,this.object.matrix),this._panUp(2*t*l/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),o=e-s.left,l=t-s.top,u=s.width,d=s.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(s,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(s,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(s*s+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),o=.5*(e.pageX+s.x),l=.5*(e.pageY+s.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(s,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(s*s+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ft,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function fT(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function hT(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function pT(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(B0),this.state=Bt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function mT(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ia.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=Bt.DOLLY;break;case ia.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=Bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=Bt.ROTATE}break;case ia.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=Bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=Bt.PAN}break;default:this.state=Bt.NONE}this.state!==Bt.NONE&&this.dispatchEvent(Hf)}function gT(r){switch(this.state){case Bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case Bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case Bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function xT(r){this.enabled===!1||this.enableZoom===!1||this.state!==Bt.NONE||(r.preventDefault(),this.dispatchEvent(Hf),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(B0))}function _T(r){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(r)}function vT(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case ta.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=Bt.TOUCH_ROTATE;break;case ta.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=Bt.TOUCH_PAN;break;default:this.state=Bt.NONE}break;case 2:switch(this.touches.TWO){case ta.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=Bt.TOUCH_DOLLY_PAN;break;case ta.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=Bt.TOUCH_DOLLY_ROTATE;break;default:this.state=Bt.NONE}break;default:this.state=Bt.NONE}this.state!==Bt.NONE&&this.dispatchEvent(Hf)}function yT(r){switch(this._trackPointer(r),this.state){case Bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case Bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case Bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case Bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=Bt.NONE}}function ST(r){this.enabled!==!1&&r.preventDefault()}function MT(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ET(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ic=16,Ug=[{x:0,y:.23,z:0,rotX:.02,rotZ:-.02,phase:0},{x:-.34,y:.23,z:.22,rotX:-.03,rotZ:.04,phase:.4},{x:.35,y:.23,z:.2,rotX:.04,rotZ:.02,phase:.8},{x:-.28,y:.23,z:-.3,rotX:-.02,rotZ:-.03,phase:1.2},{x:.3,y:.23,z:-.28,rotX:.03,rotZ:-.04,phase:1.6},{x:-.18,y:.31,z:.14,rotX:.06,rotZ:-.05,phase:2},{x:.2,y:.31,z:.1,rotX:-.05,rotZ:.06,phase:2.4},{x:-.14,y:.31,z:-.2,rotX:.04,rotZ:.05,phase:2.8},{x:.18,y:.31,z:-.18,rotX:-.06,rotZ:-.04,phase:3.2},{x:.02,y:.4,z:.02,rotX:-.04,rotZ:.05,phase:3.6},{x:-.26,y:.42,z:-.04,rotX:.09,rotZ:-.08,phase:4},{x:.26,y:.42,z:-.02,rotX:-.08,rotZ:.07,phase:4.4},{x:0,y:.43,z:.26,rotX:.1,rotZ:.03,phase:4.8},{x:-.14,y:.52,z:-.1,rotX:-.07,rotZ:-.08,phase:5.2},{x:.16,y:.53,z:.08,rotX:.08,rotZ:.09,phase:5.6},{x:0,y:.62,z:0,rotX:.02,rotZ:-.02,phase:6}],ro={unset:3890175,"on-track":12120683,caution:16767053,over:16739146},kg=new J(3.6,3.05,5.1),Bg=new J(0,.78,0);function wT(r){const e=Math.max(0,Math.min(100,Number.isFinite(r)?r:0));return e<=0?0:Math.min(ic,Math.max(1,Math.round(e/100*ic)))}function TT(r,e={}){const t=new tT({canvas:r,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=a0,t.toneMapping=l0,t.toneMappingExposure=1.06;const s=new nT,o=Math.max(r.clientWidth||320,1),l=Math.max(r.clientHeight||280,1);t.setSize(o,l,!1);const u=new ui(38,o/l,.1,40);u.position.copy(kg);const d=new dT(u,r);d.target.copy(Bg),d.enableDamping=!0,d.dampingFactor=.08,d.enablePan=!1,d.minDistance=4,d.maxDistance=9.2,d.minPolarAngle=Math.PI*.18,d.maxPolarAngle=Math.PI*.46,d.update();const h=new oT(16775662,.85);s.add(h);const m=new rT(16776695,15063748,.7);s.add(m);const x=new Pg(16774885,1.45);x.position.set(4.5,7.2,5),x.castShadow=!0,x.shadow.mapSize.set(1024,1024),x.shadow.camera.near=1.5,x.shadow.camera.far=18,x.shadow.camera.left=-4,x.shadow.camera.right=4,x.shadow.camera.top=4,x.shadow.camera.bottom=-4,x.shadow.bias=-5e-4,s.add(x);const g=new Pg(13096959,.65);g.position.set(-4.5,4,-3.5),s.add(g);const v=new li;s.add(v);const M=new en({color:15853783,roughness:.82,metalness:.04}),E=new Tt(new Tn(6.2,.24,4.2),M);E.position.set(0,-.12,0),E.receiveShadow=!0,v.add(E);const T=new en({color:1579035,roughness:.7,metalness:.05}),S=new Tt(new Tn(5.32,.036,3.36),T);S.position.set(0,.018,0),S.receiveShadow=!0,v.add(S);const _=new en({color:16513265,roughness:.88,metalness:.02}),L=new Tt(new Tn(5.2,.045,3.24),_);L.position.set(0,.024,0),L.receiveShadow=!0,v.add(L);const N=new li;N.position.set(-1.68,.046,-.45),N.rotation.y=.22,v.add(N);const A=new en({color:16645110,roughness:.9}),B=new Tt(new Tn(1.08,.13,1.42),A);B.position.set(.02,.085,0),B.castShadow=!0,B.receiveShadow=!0,N.add(B);const I=new en({color:16767053,roughness:.55,metalness:.05}),U=new Tt(new Tn(1.14,.036,1.48),I);U.position.set(0,.165,0),U.castShadow=!0,U.receiveShadow=!0,N.add(U);const V=new Tt(new Tn(1.14,.036,1.48),I);V.position.set(0,.018,0),V.receiveShadow=!0,N.add(V);const P=new en({color:1579035,roughness:.65}),R=new Tt(new Tn(.11,.185,1.49),P);R.position.set(-.54,.092,0),R.castShadow=!0,N.add(R);const z=new en({color:16739146,roughness:.6}),ie=new Tt(new Tn(.11,.018,.34),z);ie.position.set(.18,.186,.68),N.add(ie);const q=new li;q.position.set(-1.38,.102,.88),q.rotation.y=-.36,v.add(q);const ae=new en({color:3890175,roughness:.45,metalness:.1}),ue=new Tt(new Ti(.055,.055,1.24,6),ae);ue.rotation.z=Math.PI/2,ue.castShadow=!0,q.add(ue);const K=new en({color:15067115,roughness:.3,metalness:.75}),de=new Tt(new Ti(.058,.058,.12,16),K);de.rotation.z=Math.PI/2,de.position.x=-.68,q.add(de);const H=new en({color:16739146,roughness:.7}),ce=new Tt(new Ti(.054,.054,.11,16),H);ce.rotation.z=Math.PI/2,ce.position.x=-.79,q.add(ce);const oe=new en({color:15979957,roughness:.75}),k=new Tt(new lo(.055,.18,6),oe);k.rotation.z=-Math.PI/2,k.position.x=.71,k.castShadow=!0,q.add(k);const re=new en({color:1579035,roughness:.5}),De=new Tt(new lo(.02,.065,6),re);De.rotation.z=-Math.PI/2,De.position.x=.8,q.add(De);const Q=new li;Q.position.set(1.74,.046,-.52),Q.rotation.y=-.18,v.add(Q);const he=new en({color:12120683,roughness:.75}),Se=new Tt(new Tn(.76,.085,.76),he);Se.position.y=.042,Se.castShadow=!0,Se.receiveShadow=!0,Q.add(Se);const xe=new Tt(new Tn(.46,.014,.06),P);xe.position.set(-.04,.088,-.12),Q.add(xe);const we=new li;we.position.set(.18,.046,.06),s.add(we);const Ie=[],Je=new en({color:1579035,roughness:.45,metalness:.25}),Et=new Tt(new Ti(.92,.98,.14,40),Je);Et.position.y=.07,Et.castShadow=!0,Et.receiveShadow=!0,we.add(Et),Ie.push(Et);const ge=new en({color:16096779,roughness:.3,metalness:.7,emissive:7877903,emissiveIntensity:.08}),ze=new Tt(new Ti(.84,.87,.05,40),ge);ze.position.y=.155,ze.receiveShadow=!0,we.add(ze);const j=new iT({color:15267071,roughness:.12,metalness:.08,clearcoat:1,clearcoatRoughness:.1,transparent:!0,opacity:.26,depthWrite:!1,side:sr}),wt=new Tt(new Ti(.84,.84,1.56,40,1,!0),j);wt.position.y=.96,we.add(wt),Ie.push(wt);const tt=new Tt(new ls(.835,.048,16,44),Je);tt.rotation.x=Math.PI/2,tt.position.y=1.74,tt.castShadow=!0,we.add(tt);const at=new li;at.position.y=1.81,we.add(at);const Ke=new en({color:16767053,roughness:.34,metalness:.55,emissive:14251782,emissiveIntensity:.1}),yt=new Tt(new Ti(.75,.78,.14,36),Ke);yt.castShadow=!0,at.add(yt),Ie.push(yt);const je=new Tt(new Tn(.44,.032,.08),Je);je.position.y=.075,at.add(je);const D=new li;D.position.y=1.98,D.visible=!1,we.add(D);const C=new en({color:16767053,roughness:.22,metalness:.8,emissive:16498468,emissiveIntensity:.45}),te=new Tt(new ls(.36,.045,12,32),C);te.rotation.x=Math.PI/2,D.add(te);for(let b=0;b<5;b+=1){const O=b/5*Math.PI*2,$=new Tt(new lo(.08,.2,4),C);$.position.set(Math.cos(O)*.36,.1,Math.sin(O)*.36),D.add($)}const me=new nc({color:16767053,transparent:!0,opacity:.55}),_e=new Tt(new ls(.72,.032,12,40),me);_e.rotation.x=Math.PI/2,_e.position.y=-.05,D.add(_e);const pe=new li;we.add(pe);const We=new Ti(.23,.23,.064,24),Ne=new en({color:16767053,roughness:.24,metalness:.78,emissive:14251782,emissiveIntensity:.14}),Ue=[];for(let b=0;b<ic;b+=1){const O=Ug[b],$=new Tt(We,Ne);$.position.set(O.x,O.y,O.z),$.rotation.set(O.rotX,0,O.rotZ),$.castShadow=!0,$.receiveShadow=!0,$.visible=!1,pe.add($),Ue.push($),Ie.push($)}const ht=new en({color:ro["on-track"],roughness:.35,metalness:.25,emissive:ro["on-track"],emissiveIntensity:.35}),Me=new Tt(new ls(1.16,.052,16,48),ht);Me.rotation.x=Math.PI/2,Me.position.y=.24,we.add(Me);const ke=new nc({color:16767053,transparent:!0,opacity:0}),qe=new Tt(new ls(1.06,.036,12,48),ke);qe.rotation.x=Math.PI/2,qe.position.y=.14,qe.visible=!1,we.add(qe);let nt=0,Oe=0,pt=new At(ro["on-track"]),st=!1,_t=0,X=0,Re=0,le=0,fe=-1,Pe=0,Le=0,ot=performance.now(),It=!1;const $t=new lT,St=new ft(-99,-99);let Kt=null;function ln(b){var O;st!==b&&(st=b,r.style.cursor=b?"pointer":"grab",(O=e.onHoverChange)==null||O.call(e,b))}function Oi(b){const O=r.getBoundingClientRect();O.width<=0||O.height<=0||(St.x=(b.clientX-O.left)/O.width*2-1,St.y=-((b.clientY-O.top)/O.height)*2+1)}function di(){return $t.setFromCamera(St,u),$t.intersectObjects(Ie,!1).length>0}function Kn(b){Oi(b),ln(di())}function Zn(){St.set(-99,-99),Kt=null,ln(!1)}function Ri(b){Kt={x:b.clientX,y:b.clientY}}function fi(b,O){_t=Math.max(_t,O),Re=Math.max(Re,b)}function hi(b){var ne;if(!Kt)return;const O=b.clientX-Kt.x,$=b.clientY-Kt.y;Kt=null,!(Math.hypot(O,$)>6)&&(Oi(b),di()&&(fi(5.2,2.4),(ne=e.onVaultClick)==null||ne.call(e)))}r.style.cursor="grab",r.addEventListener("pointermove",Kn),r.addEventListener("pointerleave",Zn),r.addEventListener("pointerdown",Ri),r.addEventListener("pointerup",hi);function ms(b){const O=Math.max(0,Math.min(100,Number.isFinite(b.progressPercent)?b.progressPercent:0));nt=O,Oe=wT(O);for(let $=0;$<ic;$+=1)Ue[$].visible=$<Oe;D.visible=O>=100,pt.setHex(ro[b.budgetStatus]??ro.unset)}function lr(b){b==="in"?(le=1,fi(4.4,2.6),ke.color.setHex(16767053),fe=0,qe.visible=!0):(_t=Math.max(_t,1.4),ke.color.setHex(16739146),fe=0,qe.visible=!0)}function gs(){le=.85,fi(7.2,2.8)}function Qn(){u.position.copy(kg),d.target.copy(Bg),d.update(),we.rotation.y=0,Re=0}function xs(b,O){if(It)return;const $=Math.max(Math.floor(b),1),ne=Math.max(Math.floor(O),1);u.aspect=$/ne,u.updateProjectionMatrix(),t.setSize($,ne,!1)}function zr(b){if(It)return;Le=window.requestAnimationFrame(zr);const O=Math.min((b-ot)/1e3,.05);ot=b,Pe+=O,ht.color.lerp(pt,Math.min(1,O*6)),ht.emissive.lerp(pt,Math.min(1,O*6)),Me.position.y=.24+Math.sin(Pe*2.2)*.032;const $=st?.34:nt>=100?.26:.14;Ne.emissiveIntensity+=($-Ne.emissiveIntensity)*Math.min(1,O*8);const ne=st?.32:nt>=100?.28:.1;Ke.emissiveIntensity+=(ne-Ke.emissiveIntensity)*Math.min(1,O*8);const Y=st?.36:.28;j.opacity+=(Y-j.opacity)*Math.min(1,O*8),(_t!==0||X!==0)&&(X+=_t*O,_t-=18*O,X<=0&&(X=0,_t=0)),we.position.y=.046+X,Re>.01?(we.rotation.y+=Re*O,Re*=Math.exp(-3.4*O)):(Re=0,we.rotation.y+=Math.sin(Pe*.5)*8e-4),le>.005?le*=Math.exp(-4.2*O):le=0;for(let Te=0;Te<Oe;Te+=1){const Ee=Ug[Te],Xe=le*(.12+Te%4*.06)*Math.abs(Math.sin(Pe*10+Ee.phase)),Ve=Math.sin(Pe*2+Ee.phase)*.005;Ue[Te].position.y=Ee.y+Xe+Ve,Ue[Te].rotation.y=Pe*.4+Ee.phase}if(D.visible&&(D.rotation.y=Pe*.9,D.position.y=2+Math.sin(Pe*2.8)*.04,me.opacity=.4+Math.sin(Pe*3.6)*.2),fe>=0)if(fe+=O*1.35,fe>=1)fe=-1,qe.visible=!1,qe.scale.setScalar(1),ke.opacity=0;else{const Te=1+fe*.95;qe.scale.setScalar(Te),ke.opacity=(1-fe)*.85}d.update(),t.render(s,u)}Le=window.requestAnimationFrame(zr);function ga(){if(It)return;It=!0,window.cancelAnimationFrame(Le),r.removeEventListener("pointermove",Kn),r.removeEventListener("pointerleave",Zn),r.removeEventListener("pointerdown",Ri),r.removeEventListener("pointerup",hi),d.dispose();const b=new Set,O=new Set;s.traverse($=>{$ instanceof Tt&&(b.add($.geometry),Array.isArray($.material)?$.material.forEach(ne=>O.add(ne)):O.add($.material))}),b.forEach($=>$.dispose()),O.forEach($=>$.dispose()),t.dispose()}return{updateState:ms,triggerImpulse:lr,triggerSpin:gs,resetView:Qn,resize:xs,dispose:ga}}function O0(r){const e=Math.round((r+Number.EPSILON)*100)/100;return Object.is(e,-0)?0:e}function Og(r){const e=O0(Number.isFinite(r)?r:0),t=new Intl.NumberFormat("en-IN",{minimumFractionDigits:Number.isInteger(e)?0:2,maximumFractionDigits:2}).format(Math.abs(e));return e<0?`-₹${t}`:`₹${t}`}const zg={unset:{label:"Ready",dotClass:"bg-[#3B5BFF]"},"on-track":{label:"On Track",dotClass:"bg-[#B8F26B]"},caution:{label:"Caution",dotClass:"bg-[#FFD84D]"},over:{label:"Over Budget",dotClass:"bg-[#FF6B4A]"}};function bT({progressPercent:r,currentBalance:e,goalTarget:t,goalTitle:s,streakDays:o,budgetStatus:l,lastImpulse:u}){const d=Ce.useRef(null),h=Ce.useRef(null),m=Ce.useRef(null),x=Ce.useRef(null),g=Math.max(0,Math.min(100,Number.isFinite(r)?O0(r):0)),v=Math.max(0,Number.isFinite(o)?Math.floor(o):0),M=Ce.useRef({progressPercent:g,currentBalance:e,goalTarget:t,goalTitle:s,streakDays:v,budgetStatus:l,lastImpulse:u});M.current={progressPercent:g,currentBalance:e,goalTarget:t,goalTitle:s,streakDays:v,budgetStatus:l,lastImpulse:u};const[E,T]=Ce.useState("active"),[S,_]=Ce.useState(!1),[L,N]=Ce.useState(!1),[A,B]=Ce.useState(null),I=Ce.useRef(null),U=()=>{N(!0),I.current!==null&&window.clearTimeout(I.current),I.current=window.setTimeout(()=>{N(!1),I.current=null},420)};Ce.useEffect(()=>{const K=d.current,de=h.current;if(!K||!de)return;let H=null;try{const oe={antialias:!0,alpha:!0,powerPreference:"high-performance"};if(!(de.getContext("webgl2",oe)??de.getContext("webgl",oe))){T("fallback");return}H=TT(de,{onHoverChange:De=>_(De),onVaultClick:()=>{ut("jar"),U()}}),m.current=H,H.updateState(M.current);const re=K.getBoundingClientRect();re.width>0&&re.height>0&&H.resize(re.width,re.height),T("active")}catch{m.current=null,T("fallback");return}const ce=typeof ResizeObserver<"u"?new ResizeObserver(oe=>{const k=oe[0];if(!k||!m.current)return;const{width:re,height:De}=k.contentRect;re>0&&De>0&&m.current.resize(re,De)}):null;return ce==null||ce.observe(K),()=>{ce==null||ce.disconnect(),H==null||H.dispose(),m.current=null,I.current!==null&&(window.clearTimeout(I.current),I.current=null)}},[]),Ce.useEffect(()=>{var K;(K=m.current)==null||K.updateState({progressPercent:g,currentBalance:e,goalTarget:t,goalTitle:s,streakDays:v,budgetStatus:l,lastImpulse:u})},[g,e,t,s,v,l,u]),Ce.useEffect(()=>{var H;if(!u)return;const K=`${u.id}:${u.timestamp}`;if(x.current===K)return;x.current=K,(H=m.current)==null||H.triggerImpulse(u.type),B(u.type);const de=window.setTimeout(()=>{B(null)},1200);return()=>window.clearTimeout(de)},[u]);const V=()=>{var K;ut("click"),(K=m.current)==null||K.resetView()},P=()=>{var K;ut("jar"),(K=m.current)==null||K.triggerSpin(),U()},R=Og(e),z=s.trim()?s:"Your Vault",ie=t!==null?Og(t):"No goal set",q=zg[l]??zg.unset,ae=g<=0?0:Math.min(16,Math.max(1,Math.round(g/100*16))),ue=`Interactive 3D savings vault for ${z}: ${g}% complete, current balance ${R}, target ${ie}, ${v} day no-spend streak, budget status ${q.label}.`;return y.jsxs("section",{ref:d,"data-testid":"scene-3d-container","data-webgl-status":E,"data-progress":g,"aria-label":ue,className:"relative h-[280px] w-full overflow-hidden rounded-2xl border-2 border-[#18181B] bg-gradient-to-br from-[#FBF8F1] via-[#F7F1E3] to-[#EFE6D2] shadow-[4px_4px_0px_#18181B] sm:h-[360px]",children:[y.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 opacity-35",style:{backgroundImage:"radial-gradient(#18181B 0.75px, transparent 0.75px)",backgroundSize:"18px 18px"}}),E==="active"?y.jsx("canvas",{ref:h,"data-testid":"scene-3d-canvas",className:"relative z-10 block h-full w-full touch-none"}):y.jsx("div",{role:"img","aria-label":`Savings vault illustration: ${g}% filled toward ${z}`,className:"relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center",children:y.jsxs("div",{className:`flex flex-col items-center rounded-2xl border-2 border-[#18181B] bg-white px-5 py-4 shadow-[4px_4px_0px_#18181B] transition-transform duration-300 ${L?"-translate-y-2 scale-105":""}`,children:[y.jsxs("svg",{width:"72",height:"84",viewBox:"0 0 72 84",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[y.jsx("rect",{x:"16",y:"6",width:"40",height:"10",rx:"4",fill:"#FFD84D",stroke:"#18181B",strokeWidth:"2.5"}),y.jsx("rect",{x:"12",y:"16",width:"48",height:"58",rx:"12",fill:"#E8F4FF",stroke:"#18181B",strokeWidth:"2.5"}),y.jsx("rect",{x:"15",y:Math.max(20,70-Math.round(g/100*48)),width:"42",height:Math.max(4,Math.round(g/100*48)),rx:"6",fill:"#FFD84D"}),y.jsx("ellipse",{cx:"36",cy:"77",rx:"26",ry:"3",fill:"#18181B"})]}),y.jsxs("p",{className:"mt-2 text-xs font-bold uppercase tracking-wider text-[#52525B]",children:["Editorial Vault Preview (",ae,"/16 coins)"]}),y.jsxs("p",{className:"mt-0.5 text-sm font-extrabold text-[#18181B]",children:[z," · ",g,"%"]})]})}),y.jsxs("div",{className:"pointer-events-none absolute left-3 top-3 z-20 flex max-w-[calc(100%-24px)] flex-wrap items-center gap-1.5 sm:left-4 sm:top-4 sm:gap-2",children:[y.jsxs("div",{className:"flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-white/95 px-2.5 py-1.5 shadow-[2px_2px_0px_#18181B] backdrop-blur-sm sm:px-3",children:[y.jsx("span",{"aria-hidden":"true",className:`inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-[#18181B] ${q.dotClass}`}),y.jsx("span",{className:"max-w-[110px] truncate text-xs font-extrabold text-[#18181B] sm:max-w-[160px] sm:text-sm",children:z}),y.jsx("span",{className:"rounded-md border border-[#18181B] bg-[#FFD84D] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#18181B]",children:t!==null?`${g}%`:"Setup"})]}),y.jsxs("div",{className:"flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-white/95 px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#18181B] shadow-[2px_2px_0px_#18181B] backdrop-blur-sm sm:text-xs",children:[y.jsx("span",{children:R}),y.jsx("span",{className:"text-[#52525B]","aria-hidden":"true",children:"•"}),y.jsxs("span",{className:"font-sans font-bold text-[#18181B]",children:[v,"d streak"]})]}),g>=100&&y.jsx("div",{className:"rounded-xl border-2 border-[#18181B] bg-[#B8F26B] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#18181B] shadow-[2px_2px_0px_#18181B]",children:"Goal Unlocked!"}),A&&y.jsx("div",{className:`rounded-xl border-2 border-[#18181B] px-2.5 py-1 text-[11px] font-extrabold shadow-[2px_2px_0px_#18181B] ${A==="in"?"bg-[#B8F26B] text-[#18181B]":"bg-[#FF6B4A] text-white"}`,children:A==="in"?"+ Coin Added":"Spend Logged"})]}),y.jsx("div",{className:"pointer-events-none absolute bottom-3 left-3 z-20 hidden sm:block",children:y.jsx("span",{className:"inline-block rounded-lg border border-[#18181B]/30 bg-white/80 px-2 py-1 text-[11px] font-semibold text-[#52525B] backdrop-blur-sm",children:S?"Click jar to bounce & spin!":"Drag to orbit • Click jar"})}),y.jsxs("div",{className:"absolute bottom-3 right-3 z-20 flex items-center gap-2 sm:bottom-4 sm:right-4",children:[y.jsx("button",{type:"button","data-testid":"scene-reset-view-btn",onClick:V,className:"rounded-xl border-2 border-[#18181B] bg-white px-2.5 py-1.5 text-xs font-bold text-[#18181B] shadow-[2px_2px_0px_#18181B] transition-transform hover:-translate-y-0.5 active:translate-y-0",children:"Reset View"}),y.jsx("button",{type:"button","data-testid":"scene-spin-btn","aria-label":"Spin Jar",onClick:P,className:"rounded-xl border-2 border-[#18181B] bg-[#FFD84D] px-2.5 py-1.5 text-xs font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B] transition-transform hover:-translate-y-0.5 active:translate-y-0",children:"Spin Jar"})]})]})}const AT={"on-track":{label:"On Track",pill:"bg-[#B8F26B] text-[#18181B]",bar:"bg-[#B8F26B]"},caution:{label:"Caution",pill:"bg-[#FFD84D] text-[#18181B]",bar:"bg-[#FFD84D]"},over:{label:"Over Budget",pill:"bg-[#FF6B4A] text-white",bar:"bg-[#FF6B4A]"}};function CT({budget:r,thisMonthSpent:e,onUpdateBudget:t,onClearBudget:s}){const[o,l]=Ce.useState(r?String(r.limit):""),[u,d]=Ce.useState(null),[h,m]=Ce.useState(!1);Ce.useEffect(()=>{l(r?String(r.limit):""),d(null)},[r==null?void 0:r.limit]);const x=M=>{M.preventDefault();const E=Bv({limit:o});if(!E.ok){ut("error"),d(E.error),m(!1);return}d(null),ut("edit"),t(E.value),m(!0),window.setTimeout(()=>m(!1),1800)},g=r?AT[r.status]:null,v=r?Math.min(100,Math.max(0,r.usagePercent)):0;return y.jsxs("section",{"data-testid":"monthly-budget-card","aria-labelledby":"monthly-budget-heading",className:"zine-card flex h-full min-w-0 flex-col justify-between bg-white p-4 sm:p-5",children:[y.jsxs("div",{children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#FFD84D]",children:y.jsx(V_,{className:"h-4 w-4 text-[#18181B]"})}),y.jsxs("div",{children:[y.jsx("h2",{id:"monthly-budget-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Monthly Budget"}),y.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"This calendar month's spend cap"})]})]}),y.jsxs("div",{className:"flex items-center gap-1.5",children:[y.jsx("span",{className:`zine-pill px-2.5 py-0.5 text-[11px] font-extrabold ${g?g.pill:"bg-[#F3EFE4] text-[#52525B]"}`,children:g?g.label:"Not Set"}),r&&y.jsx("button",{type:"button","data-testid":"budget-clear-btn","aria-label":"Clear monthly budget",onClick:()=>{ut("delete"),s()},className:"inline-flex items-center rounded-lg border border-[#18181B]/30 bg-white p-1 text-[#52525B] hover:border-[#18181B] hover:bg-[#FFF1EE] hover:text-[#C82A0E]",children:y.jsx(co,{className:"h-3.5 w-3.5","aria-hidden":"true"})})]})]}),r&&g?y.jsxs("div",{className:"mt-4",children:[y.jsxs("div",{className:"mb-1.5 flex flex-wrap items-baseline justify-between gap-2 text-xs font-bold",children:[y.jsxs("span",{className:"font-mono-num tabular-nums text-[#18181B]",children:[Ye(r.thisMonthSpent)," of ",Ye(r.limit)," ","used (",r.usagePercent,"%)"]}),y.jsx("span",{className:`font-mono-num tabular-nums ${r.remaining<0?"text-[#C82A0E]":"text-[#52525B]"}`,children:r.remaining>=0?`${Ye(r.remaining)} left`:`Over by ${Ye(Math.abs(r.remaining))}`})]}),y.jsx("div",{className:"h-3.5 w-full overflow-hidden rounded-full border-2 border-[#18181B] bg-[#F3EFE4]",children:y.jsx("div",{role:"progressbar","aria-label":"Monthly budget usage","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.min(100,r.usagePercent),style:{width:`${v}%`},className:`h-full transition-[width,background-color] duration-300 ${g.bar}`})})]}):y.jsxs("div",{className:"mt-4 rounded-xl border-2 border-dashed border-[#18181B]/30 bg-[#FBF8F1] px-3 py-3 text-xs font-semibold text-[#52525B]",children:["Spent this month:"," ",y.jsx("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:Ye(e)}),". Set a monthly cap below to activate budget tracking and warnings."]})]}),y.jsxs("form",{noValidate:!0,"data-testid":"budget-form",onSubmit:x,className:"mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[y.jsxs("div",{className:"flex flex-wrap items-end gap-2",children:[y.jsxs("label",{className:"min-w-0 flex-1",children:[y.jsx("span",{className:"mb-1 block text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Monthly Limit (₹)"}),y.jsx("input",{type:"text",inputMode:"decimal","data-testid":"budget-limit-input",value:o,onChange:M=>l(M.target.value),placeholder:"e.g. 1500",className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"})]}),y.jsxs("button",{type:"submit","data-testid":"budget-submit-btn",className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#B8F26B] px-3.5 py-2 text-xs font-extrabold text-[#18181B]",children:[y.jsx(rc,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:h?"Saved!":r?"Update Budget":"Set Budget"})]})]}),u&&y.jsx("p",{role:"alert","data-testid":"budget-error",className:"mt-2 rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-2.5 py-1.5 text-xs font-bold text-[#C82A0E]",children:u})]})]})}function RT({streak:r}){const[e,t]=Ce.useState(Math.max(0,r.last7Days.length-1)),s=r.last7Days[e]??r.last7Days[0];return y.jsxs("section",{"data-testid":"streak-card","aria-labelledby":"streak-card-heading",className:"zine-card flex min-w-0 flex-col justify-between bg-white p-4 sm:p-5",children:[y.jsxs("div",{children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#B8F26B]",children:y.jsx(H_,{className:"h-4 w-4 text-[#18181B]"})}),y.jsxs("div",{children:[y.jsx("h2",{id:"streak-card-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"No-Spend Streak"}),y.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"Consecutive days without Money Out"})]})]}),y.jsxs("span",{className:"zine-pill inline-flex items-center gap-1 bg-[#F3EFE4] px-2.5 py-0.5 text-xs font-extrabold text-[#18181B]",children:[y.jsx(J_,{className:"h-3.5 w-3.5 text-[#3B5BFF]","aria-hidden":"true"}),"Best: ",y.jsxs("span",{className:"font-mono-num tabular-nums",children:[r.bestStreak,"d"]})]})]}),y.jsxs("div",{className:"mt-4 flex items-baseline gap-3",children:[y.jsx("p",{className:"font-mono-num tabular-nums text-4xl font-extrabold text-[#18181B]",children:r.currentStreak}),y.jsxs("span",{className:"text-sm font-bold text-[#52525B]",children:["day",r.currentStreak===1?"":"s"," active streak"]})]})]}),y.jsxs("div",{className:"mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[y.jsx("div",{className:"grid grid-cols-7 gap-1.5",children:r.last7Days.map((o,l)=>{const u=l===e,d=o.status==="spend"?"Spend logged":o.status==="no-spend"?"No-spend day":"Not tracked yet",h=o.status==="spend"?"bg-[#FF6B4A] text-white":o.status==="no-spend"?"bg-[#B8F26B] text-[#18181B]":"bg-[#F3EFE4] text-[#52525B]",m=o.status==="spend"?"₹":o.status==="no-spend"?"✓":"–";return y.jsxs("button",{type:"button",onClick:()=>{ut("click"),t(l)},"aria-pressed":u,"aria-label":`${o.date} (${o.label}): ${d}`,className:`flex flex-col items-center gap-1 rounded-lg border-2 py-1.5 text-center transition-transform ${u?"-translate-y-0.5 border-[#18181B] bg-white shadow-[2px_2px_0px_#18181B]":"border-transparent hover:border-[#18181B]/40"}`,children:[y.jsx("span",{className:"text-[10px] font-extrabold text-[#52525B]",children:o.label}),y.jsx("span",{"aria-hidden":"true",className:`flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#18181B] text-[10px] font-extrabold ${h}`,children:m})]},o.date)})}),s&&y.jsxs("p",{className:"mt-2.5 text-center text-xs font-bold text-[#18181B]",children:[y.jsx("span",{className:"font-mono-num tabular-nums",children:s.date})," ","(",s.label,") —"," ",s.status==="spend"?"Expense logged on this day":s.status==="no-spend"?"Clean no-spend day!":"No entries logged yet"]})]})]})}function PT({badges:r}){const e=r.filter(t=>t.unlocked).length;return y.jsxs("section",{"data-testid":"badges-grid","aria-labelledby":"badges-grid-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:y.jsx(P_,{className:"h-4 w-4"})}),y.jsxs("div",{children:[y.jsx("h2",{id:"badges-grid-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Savings Milestones"}),y.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"Unlock badges as your habits grow"})]})]}),y.jsxs("span",{className:"font-mono-num tabular-nums zine-pill bg-[#FFD84D] px-2.5 py-0.5 text-xs font-extrabold text-[#18181B]",children:[e,"/",r.length," Unlocked"]})]}),y.jsx("div",{className:"mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3",children:r.map(t=>y.jsxs("article",{"data-badge-id":t.id,"data-unlocked":t.unlocked?"true":"false",className:`flex min-w-0 items-start gap-2.5 rounded-xl border-2 p-3 transition-colors ${t.unlocked?"border-[#18181B] bg-[#F4FCE8] shadow-[2px_2px_0px_#18181B]":"border-dashed border-[#18181B]/45 bg-[#FBF8F1] opacity-75"}`,children:[y.jsx("span",{"aria-hidden":"true",className:`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] ${t.unlocked?"bg-[#B8F26B] text-[#18181B]":"bg-[#F3EFE4] text-[#52525B]"}`,children:t.unlocked?y.jsx(Sf,{className:"h-4 w-4"}):y.jsx(Gg,{className:"h-3.5 w-3.5"})}),y.jsxs("div",{className:"min-w-0",children:[y.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[y.jsx("h3",{className:"text-xs font-extrabold text-[#18181B]",children:t.title}),y.jsx("span",{className:`rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${t.unlocked?"bg-[#B8F26B] text-[#18181B]":"bg-[#E4E0D3] text-[#52525B]"}`,children:t.unlocked?"Unlocked":"Locked"})]}),y.jsx("p",{className:"mt-0.5 text-[11px] font-medium leading-snug text-[#52525B]",children:t.description})]})]},t.id))})]})}const NT={positive:"bg-[#B8F26B] text-[#18181B]",caution:"bg-[#FF6B4A] text-white",neutral:"bg-[#F3EFE4] text-[#18181B]"};function DT({report:r}){var o;const[e,t]=Ce.useState(((o=r.qaItems[0])==null?void 0:o.id)??""),s=r.qaItems.find(l=>l.id===e)??r.qaItems[0];return y.jsxs("section",{"data-testid":"local-coach-card","aria-labelledby":"local-coach-heading",className:"zine-card-muted min-w-0 p-4 sm:p-5",children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:y.jsx(D_,{className:"h-4 w-4"})}),y.jsxs("div",{children:[y.jsx("h2",{id:"local-coach-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Local Money Coach"}),y.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"100% client-side analysis • Zero external APIs"})]})]}),y.jsxs("span",{className:"zine-pill inline-flex items-center gap-1 bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#18181B]",children:[y.jsx(Wg,{className:"h-3 w-3 text-[#3B5BFF]","aria-hidden":"true"}),"On-Device Insights"]})]}),y.jsxs("div",{className:"mt-3 rounded-xl border-2 border-[#18181B] bg-white p-3.5",children:[y.jsx("p",{className:"text-sm font-extrabold text-[#18181B]",children:r.coachHeadline}),y.jsx("p",{className:"mt-1 text-xs font-semibold text-[#52525B]",children:r.weeklyComparison.summary})]}),y.jsx("div",{className:"mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-3",children:r.insights.map(l=>y.jsxs("article",{className:"flex min-w-0 flex-col gap-1.5 rounded-xl border-2 border-[#18181B] bg-white p-3",children:[y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[y.jsx("h3",{className:"text-xs font-extrabold text-[#18181B]",children:l.title}),y.jsx("span",{className:`rounded-md border border-[#18181B] px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${NT[l.tone]}`,children:l.tone})]}),y.jsx("p",{className:"text-xs font-medium leading-snug text-[#52525B]",children:l.detail})]},l.id))}),y.jsxs("div",{className:"mt-4 rounded-xl border-2 border-[#18181B] bg-white p-3.5",children:[y.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:[y.jsx(W_,{className:"h-3.5 w-3.5","aria-hidden":"true"}),y.jsx("span",{children:"Ask your local coach"})]}),y.jsx("div",{className:"mt-2 flex flex-wrap gap-2",children:r.qaItems.map(l=>{const u=(s==null?void 0:s.id)===l.id;return y.jsx("button",{type:"button","aria-pressed":u,onClick:()=>{ut("click"),t(l.id)},className:`zine-btn rounded-xl px-3 py-1.5 text-xs font-extrabold ${u?"bg-[#FFD84D] text-[#18181B]":"bg-[#FBF8F1] text-[#18181B] hover:bg-[#F3EFE4]"}`,children:l.question},l.id)})}),s&&y.jsxs("div",{className:"mt-3 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[y.jsx("p",{className:"text-xs font-extrabold text-[#3B5BFF]",children:s.question}),y.jsx("p",{className:"mt-1 text-sm font-semibold leading-snug text-[#18181B]",children:s.answer})]})]})]})}const cc=["Pocket Money","Allowance","Gift / Cashback","Side Gig","Other Income"],ho=["Food & Snacks","Travel","Books & Study","Entertainment","Gadgets & Gear","Other Spend"];function LT(r){return r==="in"?cc[0]:ho[0]}function IT(r,e){return(e==="in"?cc:ho).includes(r)}function FT({editingEntry:r,onSaveEntry:e,onCancelEdit:t}){const[s,o]=Ce.useState(()=>(r==null?void 0:r.date)??Yn()),[l,u]=Ce.useState((r==null?void 0:r.type)??"out"),[d,h]=Ce.useState((r==null?void 0:r.category)??ho[0]),[m,x]=Ce.useState(r?String(r.amount):""),[g,v]=Ce.useState((r==null?void 0:r.note)??""),[M,E]=Ce.useState(""),[T,S]=Ce.useState(null),_=Ce.useMemo(()=>{const B=l==="in"?[...cc]:[...ho];return d&&!B.includes(d)&&B.push(d),B},[l,d]),L=B=>{ut("toggle"),u(B),IT(d,B)||h(LT(B)),S(null)},N=B=>{if(B.preventDefault(),M.trim().length>0){ut("error"),S("Automated submission blocked.");return}if(!Ev("entry-submit",200))return;const I=Uv({date:s,type:l,category:d,amount:m,note:g});if(!I.ok){ut("error"),S(I.error);return}S(null);const U=r?r.id:null;e(I.value,U),U||(x(""),v(""))},A=r!==null;return y.jsxs("section",{"aria-labelledby":"entry-form-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("span",{"aria-hidden":"true",className:`flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] ${A?"bg-[#FFD84D]":"bg-[#B8F26B]"}`,children:y.jsx(F_,{className:"h-4 w-4 text-[#18181B]"})}),y.jsxs("div",{children:[y.jsx("h2",{id:"entry-form-heading",className:"font-display text-xl font-extrabold text-[#18181B]",children:A?"Edit Entry":"Log Pocket Entry"}),y.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:A?"Update transaction details below":"Add Money In or Money Out — saved newest-first"})]})]}),A&&y.jsx("span",{className:"zine-pill bg-[#FFD84D] px-2.5 py-0.5 text-[11px] font-extrabold text-[#18181B]",children:"Editing Mode"})]}),y.jsxs("form",{noValidate:!0,"data-testid":"entry-form",onSubmit:N,className:"mt-4 space-y-3.5",children:[y.jsxs("div",{children:[y.jsx("span",{className:"mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Type"}),y.jsxs("div",{className:"grid grid-cols-2 gap-2.5",children:[y.jsxs("button",{type:"button","data-testid":"entry-type-in","aria-pressed":l==="in",onClick:()=>L("in"),className:`zine-btn flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${l==="in"?"bg-[#B8F26B] text-[#18181B]":"bg-[#FBF8F1] text-[#52525B]"}`,children:[y.jsx(vf,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:"Money In"})]}),y.jsxs("button",{type:"button","data-testid":"entry-type-out","aria-pressed":l==="out",onClick:()=>L("out"),className:`zine-btn flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${l==="out"?"bg-[#FF6B4A] text-white":"bg-[#FBF8F1] text-[#52525B]"}`,children:[y.jsx(yf,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:"Money Out"})]})]})]}),y.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-end",children:[y.jsxs("div",{className:"min-w-0",children:[y.jsxs("div",{className:"mb-1 flex items-center justify-between gap-2",children:[y.jsx("label",{htmlFor:"entry-date-field",className:"text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Date"}),y.jsx("button",{type:"button",onClick:()=>{ut("click"),o(Yn()),S(null)},className:"rounded-md border border-[#18181B] bg-[#F3EFE4] px-2 py-0.5 text-[11px] font-bold text-[#18181B] hover:bg-[#FFD84D]",children:"Today"})]}),y.jsx("input",{id:"entry-date-field",type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"entry-date-input",value:s,onChange:B=>o(B.target.value),className:"zine-input font-mono-num w-full px-3 py-2 text-sm font-semibold"})]}),y.jsxs("div",{className:"min-w-0",children:[y.jsx("label",{htmlFor:"entry-amount-field",className:"mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Amount (₹)"}),y.jsx("input",{id:"entry-amount-field",type:"text",inputMode:"decimal",placeholder:"e.g. 250","data-testid":"entry-amount-input",value:m,onChange:B=>x(B.target.value),className:"zine-input font-mono-num w-full px-3 py-2 text-sm font-semibold"})]})]}),y.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2",children:[y.jsxs("div",{className:"min-w-0",children:[y.jsx("label",{htmlFor:"entry-category-field",className:"mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Category"}),y.jsx("select",{id:"entry-category-field","data-testid":"entry-category-select",value:d,onChange:B=>h(B.target.value),className:"zine-input w-full px-3 py-2 text-sm font-semibold",children:_.map(B=>y.jsx("option",{value:B,children:B},B))})]}),y.jsxs("div",{className:"min-w-0",children:[y.jsx("label",{htmlFor:"entry-note-field",className:"mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Note (Optional)"}),y.jsx("input",{id:"entry-note-field",type:"text",placeholder:"e.g. Canteen samosa","data-testid":"entry-note-input",value:g,onChange:B=>v(B.target.value),className:"zine-input w-full px-3 py-2 text-sm font-semibold"})]})]}),T&&y.jsx("p",{role:"alert","data-testid":"entry-error",className:"rounded-xl border-2 border-[#18181B] bg-[#FFF1EE] px-3 py-2 text-xs font-bold text-[#C82A0E]",children:T}),y.jsxs("div",{"aria-hidden":"true",className:"hidden",children:[y.jsx("label",{htmlFor:"entry-website-trap",children:"Leave blank"}),y.jsx("input",{id:"entry-website-trap",type:"text",name:"website",tabIndex:-1,autoComplete:"off",value:M,onChange:B=>E(B.target.value)})]}),y.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-1",children:[y.jsxs("button",{type:"submit","data-testid":"entry-submit-btn",className:"zine-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#3B5BFF] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#2E4AE6]",children:[y.jsx(rc,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:A?"Update Entry":"Add Entry"})]}),A&&y.jsxs("button",{type:"button","data-testid":"entry-cancel-edit-btn",onClick:()=>{ut("click"),t()},className:"zine-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3.5 py-2.5 text-sm font-extrabold text-[#18181B] hover:bg-[#FFD84D]",children:[y.jsx(bd,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),y.jsx("span",{children:"Cancel"})]})]})]})]})}function UT({entries:r,allEntriesCount:e,allEntryCategories:t,filter:s,editingEntryId:o,onChangeFilter:l,onClearFilter:u,onEditEntry:d,onDeleteEntry:h}){const m=Ce.useMemo(()=>{const g=new Set([...cc,...ho,...t]);return Array.from(g)},[t]),x=s.type!=="all"||s.category!=="all"||s.dateFrom.trim()!==""||s.dateTo.trim()!==""||s.search.trim()!=="";return y.jsxs("section",{"data-testid":"entry-history-list","aria-labelledby":"history-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#F3EFE4]",children:y.jsx(z_,{className:"h-4 w-4 text-[#18181B]"})}),y.jsxs("div",{children:[y.jsx("h2",{id:"history-heading",className:"font-display text-xl font-extrabold text-[#18181B]",children:"Ledger History"}),y.jsxs("p",{className:"text-xs font-semibold text-[#52525B]",children:["Showing"," ",y.jsx("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:r.length})," ","of"," ",y.jsx("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:e})," ","entries (newest first)"]})]})]}),y.jsxs("button",{type:"button","data-testid":"filter-clear-btn",onClick:()=>{ut("click"),u()},disabled:!x,className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-1.5 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D] disabled:cursor-not-allowed disabled:opacity-50",children:[y.jsx(Y_,{className:"h-3.5 w-3.5","aria-hidden":"true"}),y.jsx("span",{children:"Clear Filters"})]})]}),y.jsxs("div",{className:"mt-4 grid grid-cols-1 gap-2.5 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3 sm:grid-cols-2 lg:grid-cols-5",children:[y.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[y.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Type"}),y.jsxs("select",{"data-testid":"filter-type","aria-label":"Filter by type",value:s.type,onChange:g=>l({...s,type:g.target.value}),className:"zine-input w-full px-2.5 py-1.5 text-xs font-bold",children:[y.jsx("option",{value:"all",children:"All Types"}),y.jsx("option",{value:"in",children:"Money In"}),y.jsx("option",{value:"out",children:"Money Out"})]})]}),y.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[y.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Category"}),y.jsxs("select",{"data-testid":"filter-category","aria-label":"Filter by category",value:s.category,onChange:g=>l({...s,category:g.target.value}),className:"zine-input w-full px-2.5 py-1.5 text-xs font-bold",children:[y.jsx("option",{value:"all",children:"All Categories"}),m.map(g=>y.jsx("option",{value:g,children:g},g))]})]}),y.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[y.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"From Date"}),y.jsx("input",{type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"filter-date-from","aria-label":"Filter from date",value:s.dateFrom,onChange:g=>l({...s,dateFrom:g.target.value}),className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-xs font-semibold"})]}),y.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[y.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"To Date"}),y.jsx("input",{type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"filter-date-to","aria-label":"Filter to date",value:s.dateTo,onChange:g=>l({...s,dateTo:g.target.value}),className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-xs font-semibold"})]}),y.jsxs("label",{className:"flex min-w-0 flex-col gap-1 sm:col-span-2 lg:col-span-1",children:[y.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Search"}),y.jsxs("div",{className:"relative",children:[y.jsx(q_,{className:"pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52525B]","aria-hidden":"true"}),y.jsx("input",{type:"text",placeholder:"Note, category...","data-testid":"filter-search","aria-label":"Search entries",value:s.search,onChange:g=>l({...s,search:g.target.value}),className:"zine-input w-full py-1.5 pl-8 pr-2.5 text-xs font-semibold"})]})]})]}),r.length===0?y.jsxs("div",{className:"mt-4 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#18181B]/35 bg-[#FBF8F1] px-4 py-10 text-center",children:[y.jsx("p",{className:"text-sm font-extrabold text-[#18181B]",children:e===0?"Your ledger is empty":"No entries match your active filters"}),y.jsx("p",{className:"mt-1 max-w-sm text-xs font-medium text-[#52525B]",children:e===0?"Log a pocket money or expense entry using the form to start tracking.":"Try clearing or widening your date range, category, or search term."})]}):y.jsx("ul",{className:"mt-4 space-y-2.5",children:r.map(g=>{const v=g.type==="in",M=o===g.id;return y.jsxs("li",{"data-testid":"entry-row","data-entry-id":g.id,className:`flex min-w-0 flex-col justify-between gap-3 rounded-xl border-2 border-[#18181B] p-3 transition-colors sm:flex-row sm:items-center ${M?"bg-[#FFFBEA] shadow-[3px_3px_0px_#18181B]":"bg-white hover:bg-[#FBF8F1]"}`,children:[y.jsxs("div",{className:"flex min-w-0 items-start gap-3",children:[y.jsx("span",{"aria-hidden":"true",className:`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] ${v?"bg-[#B8F26B] text-[#18181B]":"bg-[#FF6B4A] text-white"}`,children:v?y.jsx(vf,{className:"h-4 w-4"}):y.jsx(yf,{className:"h-4 w-4"})}),y.jsxs("div",{className:"min-w-0 flex-1",children:[y.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[y.jsx("span",{className:"text-sm font-extrabold text-[#18181B]",children:g.category}),y.jsx("span",{className:`zine-pill px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${v?"bg-[#B8F26B]/60 text-[#18181B]":"bg-[#FF6B4A]/20 text-[#18181B]"}`,children:v?"Money In":"Money Out"}),y.jsx("span",{className:"font-mono-num tabular-nums text-xs font-bold text-[#52525B]",children:g.date})]}),y.jsx("p",{className:"mt-0.5 break-words text-xs font-medium text-[#52525B]",children:g.note?g.note:"No note added"})]})]}),y.jsxs("div",{className:"flex shrink-0 items-center justify-between gap-3 sm:justify-end",children:[y.jsxs("span",{className:`font-mono-num tabular-nums text-base font-extrabold ${v?"text-[#15803D]":"text-[#C82A0E]"}`,children:[v?"+":"-",Ye(g.amount)]}),y.jsxs("div",{className:"flex items-center gap-1.5",children:[y.jsxs("button",{type:"button","data-testid":"entry-edit-btn","aria-label":`Edit ${g.category} entry from ${g.date}`,onClick:()=>{ut("click"),d(g)},className:"zine-btn inline-flex items-center gap-1 rounded-lg bg-[#F3EFE4] px-2.5 py-1.5 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D]",children:[y.jsx(X_,{className:"h-3.5 w-3.5","aria-hidden":"true"}),y.jsx("span",{children:"Edit"})]}),y.jsxs("button",{type:"button","data-testid":"entry-delete-btn","aria-label":`Delete ${g.category} entry from ${g.date}`,onClick:()=>{ut("delete"),h(g.id)},className:"zine-btn inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-extrabold text-[#C82A0E] hover:bg-[#FFF1EE]",children:[y.jsx(co,{className:"h-3.5 w-3.5","aria-hidden":"true"}),y.jsx("span",{children:"Delete"})]})]})]})]},g.id)})})]})}function Hg(r,e,t){const s=new Blob([r],{type:t}),o=URL.createObjectURL(s),l=document.createElement("a");l.href=o,l.download=e,document.body.appendChild(l),l.click(),document.body.removeChild(l),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}function kT(){var we,Ie,Je,Et;const[r,e]=Ce.useState(()=>Hv()),[t,s]=Ce.useState(Sl),[o,l]=Ce.useState(null),[u,d]=Ce.useState(()=>Cd()),[h,m]=Ce.useState(null),[x,g]=Ce.useState(()=>wv()),[v,M]=Ce.useState(null),E=Ce.useRef(null),T=Ce.useRef(null),S=Ce.useRef(null),_=Ce.useRef(null);Ce.useEffect(()=>{Ml(r)},[r]),Ce.useEffect(()=>{let ge=()=>{},ze=!0;return gv(j=>{ze&&m(j)}).then(j=>{ze?ge=j:j()}),()=>{ze=!1,ge()}},[]),Ce.useEffect(()=>{if(!x)return;let ge=!0;return Cv(x).then(ze=>{ge&&!ze&&g(null)}),()=>{ge=!1}},[]),Ce.useEffect(()=>{const ge=()=>{Cd()&&wf(),window.removeEventListener("pointerdown",ge),window.removeEventListener("keydown",ge)};return window.addEventListener("pointerdown",ge,{passive:!0}),window.addEventListener("keydown",ge),()=>{window.removeEventListener("pointerdown",ge),window.removeEventListener("keydown",ge),_.current!==null&&(window.clearTimeout(_.current),_.current=null)}},[]);const L=(ge,ze)=>{var je,D;const j=Yn(),wt=$u(ge,j),tt=$u(ze,j),at=wt.badges.filter(C=>C.unlocked).length,Ke=tt.badges.filter(C=>C.unlocked).length;(!((je=wt.goalProgress)!=null&&je.isAchieved)&&!!((D=tt.goalProgress)!=null&&D.isAchieved)||Ke>at)&&(_.current!==null&&window.clearTimeout(_.current),_.current=window.setTimeout(()=>{ut("celebrate"),_.current=null},220))},N=(ge,ze=!1)=>{e(j=>{const wt=ge(j);return Ml(wt),ze&&L(j,wt),wt})},A=Yn(),B=Ce.useMemo(()=>$u(r,A),[r,A]),I=Ce.useMemo(()=>uv(r,B,A),[r,B,A]),U=Ce.useMemo(()=>fv(r,B,A),[r,B,A]),V=Ce.useMemo(()=>Ov(r.entries,t),[r.entries,t]),P=Ce.useMemo(()=>Array.from(new Set(r.entries.map(ge=>ge.category))),[r.entries]),R=Ce.useMemo(()=>o?r.entries.find(ge=>ge.id===o)??null:null,[r.entries,o]),z=r.entries.length===0&&!r.goal&&!r.monthlyBudget,ie=Ce.useMemo(()=>{const ge=A.slice(0,7),ze=r.entries.reduce((j,wt)=>wt.type==="out"&&wt.date.slice(0,7)===ge?j+wt.amount:j,0);return Ut(ze)},[r.entries,A]),q=B.monthlyBudget?B.monthlyBudget.thisMonthSpent:ie,ae=(ge,ze)=>{const j=Date.now(),wt=ze??Xv();ut(ze?"edit":ge.type==="in"?"coin":"spend"),N(tt=>{if(ze){const Ke=tt.entries.map(yt=>yt.id===ze?{...yt,date:ge.date,type:ge.type,category:ge.category,amount:ge.amount,note:ge.note,updatedAt:j}:yt);return{...tt,entries:Br(Ke)}}const at={id:wt,date:ge.date,type:ge.type,category:ge.category,amount:ge.amount,note:ge.note,createdAt:j,updatedAt:j};return{...tt,entries:Br([at,...tt.entries])}},!0),M({id:wt,type:ge.type,timestamp:j}),l(null)},ue=ge=>{var ze;l(ge.id),(ze=E.current)==null||ze.scrollIntoView({behavior:"smooth",block:"nearest"})},K=ge=>{N(ze=>({...ze,entries:ze.entries.filter(j=>j.id!==ge)})),o===ge&&l(null)},de=ge=>{ut("edit"),N(ze=>({...ze,goal:ge}),!0)},H=()=>{N(ge=>({...ge,goal:null}))},ce=ge=>{N(ze=>({...ze,monthlyBudget:ge}),!0)},oe=()=>{N(ge=>({...ge,monthlyBudget:null}))},k=ge=>{N(ze=>({...ze,studentName:ge}))},re=()=>{const ge=!u;Lv(ge),d(ge),ge&&ut("toggle",{force:!0})},De=()=>{const ge=Gv(r);Hg(ge,`moneywise-backup-${Yn()}.json`,"application/json")},Q=()=>{const ge=Wv(r.entries);Hg(ge,`moneywise-ledger-${Yn()}.csv`,"text/csv;charset=utf-8")},he=ge=>{const ze=jv(ge);return ze.ok?(Ml(ze.value),e(ze.value),s(Sl),l(null),M(null),{ok:!0,count:ze.value.entries.length}):ze},Se=()=>{Vv();const ge=so();Ml(ge),e(ge),s(Sl),l(null),M(null)},xe=(ge,ze)=>{var j;ut("click"),(j=ge.current)==null||j.scrollIntoView({behavior:"smooth",block:"center"}),window.setTimeout(()=>{var tt;const wt=(tt=ge.current)==null?void 0:tt.querySelector(ze);wt==null||wt.focus({preventScroll:!0})},320)};return y.jsxs("div",{className:"min-h-screen w-full overflow-x-hidden bg-[#FBF8F1] text-[#18181B]",children:[y.jsx(Zv,{studentName:r.studentName,entriesCount:r.entries.length,soundEnabled:u,user:h,humanPass:x,onToggleSound:re,onUpdateStudentName:k,onExportJson:De,onExportCsv:Q,onImportJson:he,onClearAllData:Se,onHumanVerified:g,onClearHumanPass:()=>g(null),onUserSignedIn:ge=>{m(ge),!r.studentName.trim()&&ge.displayName&&k(ge.displayName.slice(0,40))},onUserSignedOut:()=>m(null)}),y.jsxs("main",{className:"mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6",children:[z&&y.jsxs("section",{"data-testid":"welcome-onboarding","aria-label":"Getting started with MoneyWise",className:"zine-card flex flex-col gap-3 bg-[#FFFBEA] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5",children:[y.jsxs("div",{className:"min-w-0",children:[y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FFD84D]",children:y.jsx(Wg,{className:"h-4 w-4 text-[#18181B]"})}),y.jsx("h2",{className:"font-display text-lg font-extrabold text-[#18181B] sm:text-xl",children:"Ready for your real numbers"})]}),y.jsx("p",{className:"mt-1 text-xs font-semibold text-[#52525B] sm:text-sm",children:"No demo data is loaded. Everything you add stays privately in this browser — export a backup anytime from Data & Backup."})]}),y.jsxs("div",{className:"flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap",children:[y.jsxs("button",{type:"button",onClick:()=>xe(T,'[data-testid="goal-title-input"]'),className:"zine-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FFD84D] px-3 py-2 text-xs font-extrabold text-[#18181B]",children:[y.jsx("span",{children:"1. Set Goal"}),y.jsx(Xu,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"})]}),y.jsxs("button",{type:"button",onClick:()=>xe(E,'[data-testid="entry-amount-input"]'),className:"zine-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#3B5BFF] px-3 py-2 text-xs font-extrabold text-white",children:[y.jsx("span",{children:"2. Log Entry"}),y.jsx(Xu,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"})]}),y.jsxs("button",{type:"button",onClick:()=>xe(S,'[data-testid="budget-limit-input"]'),className:"zine-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#B8F26B] px-3 py-2 text-xs font-extrabold text-[#18181B]",children:[y.jsx("span",{children:"3. Set Budget"}),y.jsx(Xu,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"})]})]})]}),y.jsxs("section",{"aria-label":"Dashboard overview and 3D savings vault",className:"grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start",children:[y.jsxs("div",{className:"min-w-0 space-y-4 lg:col-span-7",children:[y.jsx(Qv,{totalReceived:B.totalReceived,totalSpent:B.totalSpent,currentBalance:B.currentBalance}),y.jsx("div",{ref:T,children:y.jsx(Jv,{goal:r.goal,progress:B.goalProgress,onUpdateGoal:de,onClearGoal:H})})]}),y.jsx("div",{className:"min-w-0 lg:col-span-5",children:y.jsx(bT,{progressPercent:((we=B.goalProgress)==null?void 0:we.progressPercent)??0,currentBalance:B.currentBalance,goalTarget:((Ie=r.goal)==null?void 0:Ie.targetAmount)??null,goalTitle:((Je=r.goal)==null?void 0:Je.title)??"",streakDays:B.noSpendStreak.currentStreak,budgetStatus:((Et=B.monthlyBudget)==null?void 0:Et.status)??"unset",lastImpulse:v})})]}),y.jsx(ey,{alerts:I}),y.jsxs("section",{"aria-label":"Spending breakdown, monthly budget, and no-spend streak",className:"grid grid-cols-1 gap-6 lg:grid-cols-12",children:[y.jsx("div",{className:"min-w-0 lg:col-span-5",children:y.jsx(ty,{breakdown:B.categoryBreakdown,totalSpent:B.totalSpent})}),y.jsxs("div",{className:"grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-7",children:[y.jsx("div",{ref:S,className:"flex min-w-0 flex-col",children:y.jsx(CT,{budget:B.monthlyBudget,thisMonthSpent:q,onUpdateBudget:ce,onClearBudget:oe})}),y.jsx(RT,{streak:B.noSpendStreak})]})]}),y.jsxs("section",{"aria-label":"Savings milestones and local money coach",className:"grid grid-cols-1 gap-6 lg:grid-cols-12",children:[y.jsx("div",{className:"min-w-0 lg:col-span-5",children:y.jsx(PT,{badges:B.badges})}),y.jsx("div",{className:"min-w-0 lg:col-span-7",children:y.jsx(DT,{report:U})})]}),y.jsxs("section",{"aria-label":"Pocket money entry form and ledger history",className:"grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start",children:[y.jsx("div",{ref:E,className:"min-w-0 lg:col-span-5",children:y.jsx(FT,{editingEntry:R,onSaveEntry:ae,onCancelEdit:()=>l(null)},R?`edit-${R.id}-${R.updatedAt}`:"new-entry")}),y.jsx("div",{className:"min-w-0 lg:col-span-7",children:y.jsx(UT,{entries:V,allEntriesCount:r.entries.length,allEntryCategories:P,filter:t,editingEntryId:o,onChangeFilter:s,onClearFilter:()=>s(Sl),onEditEntry:ue,onDeleteEntry:K})})]})]}),y.jsx("footer",{className:"mt-8 border-t-2 border-[#18181B] bg-[#F3EFE4] py-4",children:y.jsxs("div",{className:"mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 text-xs font-semibold text-[#52525B] sm:px-6",children:[y.jsxs("span",{children:["MoneyWise • Personal pocket ledger",r.studentName?` (${r.studentName})`:""," • Saved privately in browser storage"]}),y.jsx("span",{children:"Zero login • Zero servers • Zero external APIs"})]})})]})}b_.createRoot(document.getElementById("root")).render(y.jsx(Ce.StrictMode,{children:y.jsx(kT,{})}));
