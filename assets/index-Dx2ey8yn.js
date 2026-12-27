const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index.esm-B0jjzmzK.js","./index.esm-B87Ag1-7.js","./index.esm-DNmlrX0J.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var Gu={exports:{}},$a={},ju={exports:{}},St={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mm;function T_(){if(mm)return St;mm=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),g=Symbol.iterator;function y(k){return k===null||typeof k!="object"?null:(k=g&&k[g]||k["@@iterator"],typeof k=="function"?k:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,T={};function S(k,ie,Pe){this.props=k,this.context=ie,this.refs=T,this.updater=Pe||M}S.prototype.isReactComponent={},S.prototype.setState=function(k,ie){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,ie,"setState")},S.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function v(){}v.prototype=S.prototype;function L(k,ie,Pe){this.props=k,this.context=ie,this.refs=T,this.updater=Pe||M}var D=L.prototype=new v;D.constructor=L,w(D,S.prototype),D.isPureReactComponent=!0;var R=Array.isArray,z=Object.prototype.hasOwnProperty,F={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function B(k,ie,Pe){var J,he={},Se=null,xe=null;if(ie!=null)for(J in ie.ref!==void 0&&(xe=ie.ref),ie.key!==void 0&&(Se=""+ie.key),ie)z.call(ie,J)&&!I.hasOwnProperty(J)&&(he[J]=ie[J]);var be=arguments.length-2;if(be===1)he.children=Pe;else if(1<be){for(var Le=Array(be),Qe=0;Qe<be;Qe++)Le[Qe]=arguments[Qe+2];he.children=Le}if(k&&k.defaultProps)for(J in be=k.defaultProps,be)he[J]===void 0&&(he[J]=be[J]);return{$$typeof:r,type:k,key:Se,ref:xe,props:he,_owner:F.current}}function P(k,ie){return{$$typeof:r,type:k.type,key:ie,ref:k.ref,props:k.props,_owner:k._owner}}function N(k){return typeof k=="object"&&k!==null&&k.$$typeof===r}function H(k){var ie={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(Pe){return ie[Pe]})}var re=/\/+/g;function K(k,ie){return typeof k=="object"&&k!==null&&k.key!=null?H(""+k.key):ie.toString(36)}function se(k,ie,Pe,J,he){var Se=typeof k;(Se==="undefined"||Se==="boolean")&&(k=null);var xe=!1;if(k===null)xe=!0;else switch(Se){case"string":case"number":xe=!0;break;case"object":switch(k.$$typeof){case r:case e:xe=!0}}if(xe)return xe=k,he=he(xe),k=J===""?"."+K(xe,0):J,R(he)?(Pe="",k!=null&&(Pe=k.replace(re,"$&/")+"/"),se(he,ie,Pe,"",function(Qe){return Qe})):he!=null&&(N(he)&&(he=P(he,Pe+(!he.key||xe&&xe.key===he.key?"":(""+he.key).replace(re,"$&/")+"/")+k)),ie.push(he)),1;if(xe=0,J=J===""?".":J+":",R(k))for(var be=0;be<k.length;be++){Se=k[be];var Le=J+K(Se,be);xe+=se(Se,ie,Pe,Le,he)}else if(Le=y(k),typeof Le=="function")for(k=Le.call(k),be=0;!(Se=k.next()).done;)Se=Se.value,Le=J+K(Se,be++),xe+=se(Se,ie,Pe,Le,he);else if(Se==="object")throw ie=String(k),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return xe}function le(k,ie,Pe){if(k==null)return k;var J=[],he=0;return se(k,J,"","",function(Se){return ie.call(Pe,Se,he++)}),J}function Z(k){if(k._status===-1){var ie=k._result;ie=ie(),ie.then(function(Pe){(k._status===0||k._status===-1)&&(k._status=1,k._result=Pe)},function(Pe){(k._status===0||k._status===-1)&&(k._status=2,k._result=Pe)}),k._status===-1&&(k._status=0,k._result=ie)}if(k._status===1)return k._result.default;throw k._result}var fe={current:null},V={transition:null},ue={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:V,ReactCurrentOwner:F};function oe(){throw Error("act(...) is not supported in production builds of React.")}return St.Children={map:le,forEach:function(k,ie,Pe){le(k,function(){ie.apply(this,arguments)},Pe)},count:function(k){var ie=0;return le(k,function(){ie++}),ie},toArray:function(k){return le(k,function(ie){return ie})||[]},only:function(k){if(!N(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},St.Component=S,St.Fragment=t,St.Profiler=o,St.PureComponent=L,St.StrictMode=s,St.Suspense=h,St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,St.act=oe,St.cloneElement=function(k,ie,Pe){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var J=w({},k.props),he=k.key,Se=k.ref,xe=k._owner;if(ie!=null){if(ie.ref!==void 0&&(Se=ie.ref,xe=F.current),ie.key!==void 0&&(he=""+ie.key),k.type&&k.type.defaultProps)var be=k.type.defaultProps;for(Le in ie)z.call(ie,Le)&&!I.hasOwnProperty(Le)&&(J[Le]=ie[Le]===void 0&&be!==void 0?be[Le]:ie[Le])}var Le=arguments.length-2;if(Le===1)J.children=Pe;else if(1<Le){be=Array(Le);for(var Qe=0;Qe<Le;Qe++)be[Qe]=arguments[Qe+2];J.children=be}return{$$typeof:r,type:k.type,key:he,ref:Se,props:J,_owner:xe}},St.createContext=function(k){return k={$$typeof:u,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:l,_context:k},k.Consumer=k},St.createElement=B,St.createFactory=function(k){var ie=B.bind(null,k);return ie.type=k,ie},St.createRef=function(){return{current:null}},St.forwardRef=function(k){return{$$typeof:d,render:k}},St.isValidElement=N,St.lazy=function(k){return{$$typeof:x,_payload:{_status:-1,_result:k},_init:Z}},St.memo=function(k,ie){return{$$typeof:m,type:k,compare:ie===void 0?null:ie}},St.startTransition=function(k){var ie=V.transition;V.transition={};try{k()}finally{V.transition=ie}},St.unstable_act=oe,St.useCallback=function(k,ie){return fe.current.useCallback(k,ie)},St.useContext=function(k){return fe.current.useContext(k)},St.useDebugValue=function(){},St.useDeferredValue=function(k){return fe.current.useDeferredValue(k)},St.useEffect=function(k,ie){return fe.current.useEffect(k,ie)},St.useId=function(){return fe.current.useId()},St.useImperativeHandle=function(k,ie,Pe){return fe.current.useImperativeHandle(k,ie,Pe)},St.useInsertionEffect=function(k,ie){return fe.current.useInsertionEffect(k,ie)},St.useLayoutEffect=function(k,ie){return fe.current.useLayoutEffect(k,ie)},St.useMemo=function(k,ie){return fe.current.useMemo(k,ie)},St.useReducer=function(k,ie,Pe){return fe.current.useReducer(k,ie,Pe)},St.useRef=function(k){return fe.current.useRef(k)},St.useState=function(k){return fe.current.useState(k)},St.useSyncExternalStore=function(k,ie,Pe){return fe.current.useSyncExternalStore(k,ie,Pe)},St.useTransition=function(){return fe.current.useTransition()},St.version="18.3.1",St}var gm;function Mf(){return gm||(gm=1,ju.exports=T_()),ju.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xm;function A_(){if(xm)return $a;xm=1;var r=Mf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,m){var x,g={},y=null,M=null;m!==void 0&&(y=""+m),h.key!==void 0&&(y=""+h.key),h.ref!==void 0&&(M=h.ref);for(x in h)s.call(h,x)&&!l.hasOwnProperty(x)&&(g[x]=h[x]);if(d&&d.defaultProps)for(x in h=d.defaultProps,h)g[x]===void 0&&(g[x]=h[x]);return{$$typeof:e,type:d,key:y,ref:M,props:g,_owner:o.current}}return $a.Fragment=t,$a.jsx=u,$a.jsxs=u,$a}var _m;function C_(){return _m||(_m=1,Gu.exports=A_()),Gu.exports}var _=C_(),Te=Mf(),vl={},Wu={exports:{}},kn={},Xu={exports:{}},Yu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vm;function R_(){return vm||(vm=1,(function(r){function e(V,ue){var oe=V.length;V.push(ue);e:for(;0<oe;){var k=oe-1>>>1,ie=V[k];if(0<o(ie,ue))V[k]=ue,V[oe]=ie,oe=k;else break e}}function t(V){return V.length===0?null:V[0]}function s(V){if(V.length===0)return null;var ue=V[0],oe=V.pop();if(oe!==ue){V[0]=oe;e:for(var k=0,ie=V.length,Pe=ie>>>1;k<Pe;){var J=2*(k+1)-1,he=V[J],Se=J+1,xe=V[Se];if(0>o(he,oe))Se<ie&&0>o(xe,he)?(V[k]=xe,V[Se]=oe,k=Se):(V[k]=he,V[J]=oe,k=J);else if(Se<ie&&0>o(xe,oe))V[k]=xe,V[Se]=oe,k=Se;else break e}}return ue}function o(V,ue){var oe=V.sortIndex-ue.sortIndex;return oe!==0?oe:V.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();r.unstable_now=function(){return u.now()-d}}var h=[],m=[],x=1,g=null,y=3,M=!1,w=!1,T=!1,S=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(V){for(var ue=t(m);ue!==null;){if(ue.callback===null)s(m);else if(ue.startTime<=V)s(m),ue.sortIndex=ue.expirationTime,e(h,ue);else break;ue=t(m)}}function R(V){if(T=!1,D(V),!w)if(t(h)!==null)w=!0,Z(z);else{var ue=t(m);ue!==null&&fe(R,ue.startTime-V)}}function z(V,ue){w=!1,T&&(T=!1,v(B),B=-1),M=!0;var oe=y;try{for(D(ue),g=t(h);g!==null&&(!(g.expirationTime>ue)||V&&!H());){var k=g.callback;if(typeof k=="function"){g.callback=null,y=g.priorityLevel;var ie=k(g.expirationTime<=ue);ue=r.unstable_now(),typeof ie=="function"?g.callback=ie:g===t(h)&&s(h),D(ue)}else s(h);g=t(h)}if(g!==null)var Pe=!0;else{var J=t(m);J!==null&&fe(R,J.startTime-ue),Pe=!1}return Pe}finally{g=null,y=oe,M=!1}}var F=!1,I=null,B=-1,P=5,N=-1;function H(){return!(r.unstable_now()-N<P)}function re(){if(I!==null){var V=r.unstable_now();N=V;var ue=!0;try{ue=I(!0,V)}finally{ue?K():(F=!1,I=null)}}else F=!1}var K;if(typeof L=="function")K=function(){L(re)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,le=se.port2;se.port1.onmessage=re,K=function(){le.postMessage(null)}}else K=function(){S(re,0)};function Z(V){I=V,F||(F=!0,K())}function fe(V,ue){B=S(function(){V(r.unstable_now())},ue)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(V){V.callback=null},r.unstable_continueExecution=function(){w||M||(w=!0,Z(z))},r.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<V?Math.floor(1e3/V):5},r.unstable_getCurrentPriorityLevel=function(){return y},r.unstable_getFirstCallbackNode=function(){return t(h)},r.unstable_next=function(V){switch(y){case 1:case 2:case 3:var ue=3;break;default:ue=y}var oe=y;y=ue;try{return V()}finally{y=oe}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(V,ue){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var oe=y;y=V;try{return ue()}finally{y=oe}},r.unstable_scheduleCallback=function(V,ue,oe){var k=r.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?k+oe:k):oe=k,V){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=oe+ie,V={id:x++,callback:ue,priorityLevel:V,startTime:oe,expirationTime:ie,sortIndex:-1},oe>k?(V.sortIndex=oe,e(m,V),t(h)===null&&V===t(m)&&(T?(v(B),B=-1):T=!0,fe(R,oe-k))):(V.sortIndex=ie,e(h,V),w||M||(w=!0,Z(z))),V},r.unstable_shouldYield=H,r.unstable_wrapCallback=function(V){var ue=y;return function(){var oe=y;y=ue;try{return V.apply(this,arguments)}finally{y=oe}}}})(Yu)),Yu}var ym;function N_(){return ym||(ym=1,Xu.exports=R_()),Xu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sm;function P_(){if(Sm)return kn;Sm=1;var r=Mf(),e=N_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)s.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},g={};function y(n){return h.call(g,n)?!0:h.call(x,n)?!1:m.test(n)?g[n]=!0:(x[n]=!0,!1)}function M(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,a,c){if(i===null||typeof i>"u"||M(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,a,c,f,p,b){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=p,this.removeEmptyString=b}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];S[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,L);S[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,L);S[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,L);S[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function D(n,i,a,c){var f=S.hasOwnProperty(i)?S[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,f,c)&&(a=null),c||f===null?y(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,c=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var R=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,z=Symbol.for("react.element"),F=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),B=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),N=Symbol.for("react.provider"),H=Symbol.for("react.context"),re=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),le=Symbol.for("react.memo"),Z=Symbol.for("react.lazy"),fe=Symbol.for("react.offscreen"),V=Symbol.iterator;function ue(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var oe=Object.assign,k;function ie(n){if(k===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+n}var Pe=!1;function J(n,i){if(!n||Pe)return"";Pe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ae){var c=ae}Reflect.construct(n,[],i)}else{try{i.call()}catch(ae){c=ae}n.call(i.prototype)}else{try{throw Error()}catch(ae){c=ae}n()}}catch(ae){if(ae&&c&&typeof ae.stack=="string"){for(var f=ae.stack.split(`
`),p=c.stack.split(`
`),b=f.length-1,U=p.length-1;1<=b&&0<=U&&f[b]!==p[U];)U--;for(;1<=b&&0<=U;b--,U--)if(f[b]!==p[U]){if(b!==1||U!==1)do if(b--,U--,0>U||f[b]!==p[U]){var G=`
`+f[b].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=b&&0<=U);break}}}finally{Pe=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ie(n):""}function he(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function Se(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case I:return"Fragment";case F:return"Portal";case P:return"Profiler";case B:return"StrictMode";case K:return"Suspense";case se:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case H:return(n.displayName||"Context")+".Consumer";case N:return(n._context.displayName||"Context")+".Provider";case re:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case le:return i=n.displayName||null,i!==null?i:Se(n.type)||"Memo";case Z:i=n._payload,n=n._init;try{return Se(n(i))}catch{}}return null}function xe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(i);case 8:return i===B?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function be(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Le(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Qe(n){var i=Le(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,p=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(b){c=""+b,p.call(this,b)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(b){c=""+b},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function vt(n){n._valueTracker||(n._valueTracker=Qe(n))}function gt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Le(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Rt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function X(n,i){var a=i.checked;return oe({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Gt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=be(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function dt(n,i){i=i.checked,i!=null&&D(n,"checked",i,!1)}function ot(n,i){dt(n,i);var a=be(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Et(n,i.type,a):i.hasOwnProperty("defaultValue")&&Et(n,i.type,be(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ke(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Et(n,i,a){(i!=="number"||Rt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ge=Array.isArray;function C(n,i,a,c){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&c&&(n[a].defaultSelected=!0)}else{for(a=""+be(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function E(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return oe({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Y(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ge(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:be(a)}}function de(n,i){var a=be(i.value),c=be(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function ge(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Oe(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ce,Fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ce=Ce||document.createElement("div"),Ce.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ce.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function lt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var ve={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ue=["Webkit","ms","Moz","O"];Object.keys(ve).forEach(function(n){Ue.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),ve[i]=ve[n]})});function Ye(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||ve.hasOwnProperty(n)&&ve[n]?(""+i).trim():i+"px"}function Je(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,f=Ye(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,f):n[a]=f}}var Be=oe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ft(n,i){if(i){if(Be[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function nt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _t=null;function W(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Re=null,ce=null,me=null;function Ne(n){if(n=La(n)){if(typeof Re!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Fo(i),Re(n.stateNode,n.type,i))}}function De(n){ce?me?me.push(n):me=[n]:ce=n}function rt(){if(ce){var n=ce,i=me;if(me=ce=null,Ne(n),i)for(n=0;n<i.length;n++)Ne(i[n])}}function Lt(n,i){return n(i)}function Yt(){}var yt=!1;function Kt(n,i,a){if(yt)return n(i,a);yt=!0;try{return Lt(n,i,a)}finally{yt=!1,(ce!==null||me!==null)&&(Yt(),rt())}}function ln(n,i){var a=n.stateNode;if(a===null)return null;var c=Fo(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Oi=!1;if(d)try{var di={};Object.defineProperty(di,"passive",{get:function(){Oi=!0}}),window.addEventListener("test",di,di),window.removeEventListener("test",di,di)}catch{Oi=!1}function Kn(n,i,a,c,f,p,b,U,G){var ae=Array.prototype.slice.call(arguments,3);try{i.apply(a,ae)}catch(ye){this.onError(ye)}}var Zn=!1,Ri=null,fi=!1,hi=null,ms={onError:function(n){Zn=!0,Ri=n}};function lr(n,i,a,c,f,p,b,U,G){Zn=!1,Ri=null,Kn.apply(ms,arguments)}function gs(n,i,a,c,f,p,b,U,G){if(lr.apply(this,arguments),Zn){if(Zn){var ae=Ri;Zn=!1,Ri=null}else throw Error(t(198));fi||(fi=!0,hi=ae)}}function Qn(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function xs(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function zr(n){if(Qn(n)!==n)throw Error(t(188))}function ga(n){var i=n.alternate;if(!i){if(i=Qn(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var f=a.return;if(f===null)break;var p=f.alternate;if(p===null){if(c=f.return,c!==null){a=c;continue}break}if(f.child===p.child){for(p=f.child;p;){if(p===a)return zr(f),n;if(p===c)return zr(f),i;p=p.sibling}throw Error(t(188))}if(a.return!==c.return)a=f,c=p;else{for(var b=!1,U=f.child;U;){if(U===a){b=!0,a=f,c=p;break}if(U===c){b=!0,c=f,a=p;break}U=U.sibling}if(!b){for(U=p.child;U;){if(U===a){b=!0,a=p,c=f;break}if(U===c){b=!0,c=p,a=f;break}U=U.sibling}if(!b)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function A(n){return n=ga(n),n!==null?O(n):null}function O(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=O(n);if(i!==null)return i;n=n.sibling}return null}var $=e.unstable_scheduleCallback,ne=e.unstable_cancelCallback,q=e.unstable_shouldYield,Ee=e.unstable_requestPaint,Me=e.unstable_now,je=e.unstable_getCurrentPriorityLevel,He=e.unstable_ImmediatePriority,st=e.unstable_UserBlockingPriority,ct=e.unstable_NormalPriority,$e=e.unstable_LowPriority,Tt=e.unstable_IdlePriority,Dt=null,wt=null;function xn(n){if(wt&&typeof wt.onCommitFiberRoot=="function")try{wt.onCommitFiberRoot(Dt,n,void 0,(n.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:Nt,Ze=Math.log,pi=Math.LN2;function Nt(n){return n>>>=0,n===0?32:31-(Ze(n)/pi|0)|0}var _n=64,mi=4194304;function tn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ni(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,f=n.suspendedLanes,p=n.pingedLanes,b=a&268435455;if(b!==0){var U=b&~f;U!==0?c=tn(U):(p&=b,p!==0&&(c=tn(p)))}else b=a&~f,b!==0?c=tn(b):p!==0&&(c=tn(p));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,p=i&-i,f>=p||f===16&&(p&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-ht(i),f=1<<a,c|=n[a],i&=~f;return c}function Bt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,p=n.pendingLanes;0<p;){var b=31-ht(p),U=1<<b,G=f[b];G===-1?((U&a)===0||(U&c)!==0)&&(f[b]=Bt(U,i)):G<=i&&(n.expiredLanes|=U),p&=~U}}function zi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function An(){var n=_n;return _n<<=1,(_n&4194240)===0&&(_n=64),n}function ei(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Pn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ht(i),n[i]=a}function _o(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-ht(a),p=1<<f;i[f]=0,c[f]=-1,n[f]=-1,a&=~p}}function fc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-ht(a),f=1<<c;f&i|n[c]&i&&(n[c]|=i),a&=~f}}var Ft=0;function Yf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var $f,hc,qf,Kf,Zf,pc=!1,vo=[],cr=null,ur=null,dr=null,xa=new Map,_a=new Map,fr=[],$0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Qf(n,i){switch(n){case"focusin":case"focusout":cr=null;break;case"dragenter":case"dragleave":ur=null;break;case"mouseover":case"mouseout":dr=null;break;case"pointerover":case"pointerout":xa.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":_a.delete(i.pointerId)}}function va(n,i,a,c,f,p){return n===null||n.nativeEvent!==p?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:p,targetContainers:[f]},i!==null&&(i=La(i),i!==null&&hc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function q0(n,i,a,c,f){switch(i){case"focusin":return cr=va(cr,n,i,a,c,f),!0;case"dragenter":return ur=va(ur,n,i,a,c,f),!0;case"mouseover":return dr=va(dr,n,i,a,c,f),!0;case"pointerover":var p=f.pointerId;return xa.set(p,va(xa.get(p)||null,n,i,a,c,f)),!0;case"gotpointercapture":return p=f.pointerId,_a.set(p,va(_a.get(p)||null,n,i,a,c,f)),!0}return!1}function Jf(n){var i=Hr(n.target);if(i!==null){var a=Qn(i);if(a!==null){if(i=a.tag,i===13){if(i=xs(a),i!==null){n.blockedOn=i,Zf(n.priority,function(){qf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function yo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=gc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);_t=c,a.target.dispatchEvent(c),_t=null}else return i=La(a),i!==null&&hc(i),n.blockedOn=a,!1;i.shift()}return!0}function eh(n,i,a){yo(n)&&a.delete(i)}function K0(){pc=!1,cr!==null&&yo(cr)&&(cr=null),ur!==null&&yo(ur)&&(ur=null),dr!==null&&yo(dr)&&(dr=null),xa.forEach(eh),_a.forEach(eh)}function ya(n,i){n.blockedOn===i&&(n.blockedOn=null,pc||(pc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,K0)))}function Sa(n){function i(f){return ya(f,n)}if(0<vo.length){ya(vo[0],n);for(var a=1;a<vo.length;a++){var c=vo[a];c.blockedOn===n&&(c.blockedOn=null)}}for(cr!==null&&ya(cr,n),ur!==null&&ya(ur,n),dr!==null&&ya(dr,n),xa.forEach(i),_a.forEach(i),a=0;a<fr.length;a++)c=fr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<fr.length&&(a=fr[0],a.blockedOn===null);)Jf(a),a.blockedOn===null&&fr.shift()}var _s=R.ReactCurrentBatchConfig,So=!0;function Z0(n,i,a,c){var f=Ft,p=_s.transition;_s.transition=null;try{Ft=1,mc(n,i,a,c)}finally{Ft=f,_s.transition=p}}function Q0(n,i,a,c){var f=Ft,p=_s.transition;_s.transition=null;try{Ft=4,mc(n,i,a,c)}finally{Ft=f,_s.transition=p}}function mc(n,i,a,c){if(So){var f=gc(n,i,a,c);if(f===null)Lc(n,i,c,Mo,a),Qf(n,c);else if(q0(f,n,i,a,c))c.stopPropagation();else if(Qf(n,c),i&4&&-1<$0.indexOf(n)){for(;f!==null;){var p=La(f);if(p!==null&&$f(p),p=gc(n,i,a,c),p===null&&Lc(n,i,c,Mo,a),p===f)break;f=p}f!==null&&c.stopPropagation()}else Lc(n,i,c,null,a)}}var Mo=null;function gc(n,i,a,c){if(Mo=null,n=W(c),n=Hr(n),n!==null)if(i=Qn(n),i===null)n=null;else if(a=i.tag,a===13){if(n=xs(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Mo=n,null}function th(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(je()){case He:return 1;case st:return 4;case ct:case $e:return 16;case Tt:return 536870912;default:return 16}default:return 16}}var hr=null,xc=null,Eo=null;function nh(){if(Eo)return Eo;var n,i=xc,a=i.length,c,f="value"in hr?hr.value:hr.textContent,p=f.length;for(n=0;n<a&&i[n]===f[n];n++);var b=a-n;for(c=1;c<=b&&i[a-c]===f[p-c];c++);return Eo=f.slice(n,1<c?1-c:void 0)}function wo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function bo(){return!0}function ih(){return!1}function Vn(n){function i(a,c,f,p,b){this._reactName=a,this._targetInst=f,this.type=c,this.nativeEvent=p,this.target=b,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(a=n[U],this[U]=a?a(p):p[U]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?bo:ih,this.isPropagationStopped=ih,this}return oe(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=bo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=bo)},persist:function(){},isPersistent:bo}),i}var vs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_c=Vn(vs),Ma=oe({},vs,{view:0,detail:0}),J0=Vn(Ma),vc,yc,Ea,To=oe({},Ma,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Mc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ea&&(Ea&&n.type==="mousemove"?(vc=n.screenX-Ea.screenX,yc=n.screenY-Ea.screenY):yc=vc=0,Ea=n),vc)},movementY:function(n){return"movementY"in n?n.movementY:yc}}),rh=Vn(To),ex=oe({},To,{dataTransfer:0}),tx=Vn(ex),nx=oe({},Ma,{relatedTarget:0}),Sc=Vn(nx),ix=oe({},vs,{animationName:0,elapsedTime:0,pseudoElement:0}),rx=Vn(ix),sx=oe({},vs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),ax=Vn(sx),ox=oe({},vs,{data:0}),sh=Vn(ox),lx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ux={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function dx(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=ux[n])?!!i[n]:!1}function Mc(){return dx}var fx=oe({},Ma,{key:function(n){if(n.key){var i=lx[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=wo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?cx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Mc,charCode:function(n){return n.type==="keypress"?wo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?wo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),hx=Vn(fx),px=oe({},To,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ah=Vn(px),mx=oe({},Ma,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Mc}),gx=Vn(mx),xx=oe({},vs,{propertyName:0,elapsedTime:0,pseudoElement:0}),_x=Vn(xx),vx=oe({},To,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),yx=Vn(vx),Sx=[9,13,27,32],Ec=d&&"CompositionEvent"in window,wa=null;d&&"documentMode"in document&&(wa=document.documentMode);var Mx=d&&"TextEvent"in window&&!wa,oh=d&&(!Ec||wa&&8<wa&&11>=wa),lh=" ",ch=!1;function uh(n,i){switch(n){case"keyup":return Sx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ys=!1;function Ex(n,i){switch(n){case"compositionend":return dh(i);case"keypress":return i.which!==32?null:(ch=!0,lh);case"textInput":return n=i.data,n===lh&&ch?null:n;default:return null}}function wx(n,i){if(ys)return n==="compositionend"||!Ec&&uh(n,i)?(n=nh(),Eo=xc=hr=null,ys=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return oh&&i.locale!=="ko"?null:i.data;default:return null}}var bx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!bx[n.type]:i==="textarea"}function hh(n,i,a,c){De(c),i=Po(i,"onChange"),0<i.length&&(a=new _c("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var ba=null,Ta=null;function Tx(n){Ph(n,0)}function Ao(n){var i=bs(n);if(gt(i))return n}function Ax(n,i){if(n==="change")return i}var ph=!1;if(d){var wc;if(d){var bc="oninput"in document;if(!bc){var mh=document.createElement("div");mh.setAttribute("oninput","return;"),bc=typeof mh.oninput=="function"}wc=bc}else wc=!1;ph=wc&&(!document.documentMode||9<document.documentMode)}function gh(){ba&&(ba.detachEvent("onpropertychange",xh),Ta=ba=null)}function xh(n){if(n.propertyName==="value"&&Ao(Ta)){var i=[];hh(i,Ta,n,W(n)),Kt(Tx,i)}}function Cx(n,i,a){n==="focusin"?(gh(),ba=i,Ta=a,ba.attachEvent("onpropertychange",xh)):n==="focusout"&&gh()}function Rx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ao(Ta)}function Nx(n,i){if(n==="click")return Ao(i)}function Px(n,i){if(n==="input"||n==="change")return Ao(i)}function Dx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var gi=typeof Object.is=="function"?Object.is:Dx;function Aa(n,i){if(gi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var f=a[c];if(!h.call(i,f)||!gi(n[f],i[f]))return!1}return!0}function _h(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function vh(n,i){var a=_h(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=_h(a)}}function yh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?yh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Sh(){for(var n=window,i=Rt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Rt(n.document)}return i}function Tc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Lx(n){var i=Sh(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&yh(a.ownerDocument.documentElement,a)){if(c!==null&&Tc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,p=Math.min(c.start,f);c=c.end===void 0?p:Math.min(c.end,f),!n.extend&&p>c&&(f=c,c=p,p=f),f=vh(a,p);var b=vh(a,c);f&&b&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==b.node||n.focusOffset!==b.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),p>c?(n.addRange(i),n.extend(b.node,b.offset)):(i.setEnd(b.node,b.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Fx=d&&"documentMode"in document&&11>=document.documentMode,Ss=null,Ac=null,Ca=null,Cc=!1;function Mh(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Cc||Ss==null||Ss!==Rt(c)||(c=Ss,"selectionStart"in c&&Tc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ca&&Aa(Ca,c)||(Ca=c,c=Po(Ac,"onSelect"),0<c.length&&(i=new _c("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Ss)))}function Co(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Ms={animationend:Co("Animation","AnimationEnd"),animationiteration:Co("Animation","AnimationIteration"),animationstart:Co("Animation","AnimationStart"),transitionend:Co("Transition","TransitionEnd")},Rc={},Eh={};d&&(Eh=document.createElement("div").style,"AnimationEvent"in window||(delete Ms.animationend.animation,delete Ms.animationiteration.animation,delete Ms.animationstart.animation),"TransitionEvent"in window||delete Ms.transitionend.transition);function Ro(n){if(Rc[n])return Rc[n];if(!Ms[n])return n;var i=Ms[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Eh)return Rc[n]=i[a];return n}var wh=Ro("animationend"),bh=Ro("animationiteration"),Th=Ro("animationstart"),Ah=Ro("transitionend"),Ch=new Map,Rh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function pr(n,i){Ch.set(n,i),l(i,[n])}for(var Nc=0;Nc<Rh.length;Nc++){var Pc=Rh[Nc],Ix=Pc.toLowerCase(),Ux=Pc[0].toUpperCase()+Pc.slice(1);pr(Ix,"on"+Ux)}pr(wh,"onAnimationEnd"),pr(bh,"onAnimationIteration"),pr(Th,"onAnimationStart"),pr("dblclick","onDoubleClick"),pr("focusin","onFocus"),pr("focusout","onBlur"),pr(Ah,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ra="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kx=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ra));function Nh(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,gs(c,i,void 0,n),n.currentTarget=null}function Ph(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],f=c.event;c=c.listeners;e:{var p=void 0;if(i)for(var b=c.length-1;0<=b;b--){var U=c[b],G=U.instance,ae=U.currentTarget;if(U=U.listener,G!==p&&f.isPropagationStopped())break e;Nh(f,U,ae),p=G}else for(b=0;b<c.length;b++){if(U=c[b],G=U.instance,ae=U.currentTarget,U=U.listener,G!==p&&f.isPropagationStopped())break e;Nh(f,U,ae),p=G}}}if(fi)throw n=hi,fi=!1,hi=null,n}function zt(n,i){var a=i[Oc];a===void 0&&(a=i[Oc]=new Set);var c=n+"__bubble";a.has(c)||(Dh(i,n,2,!1),a.add(c))}function Dc(n,i,a){var c=0;i&&(c|=4),Dh(a,n,c,i)}var No="_reactListening"+Math.random().toString(36).slice(2);function Na(n){if(!n[No]){n[No]=!0,s.forEach(function(a){a!=="selectionchange"&&(kx.has(a)||Dc(a,!1,n),Dc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[No]||(i[No]=!0,Dc("selectionchange",!1,i))}}function Dh(n,i,a,c){switch(th(i)){case 1:var f=Z0;break;case 4:f=Q0;break;default:f=mc}a=f.bind(null,i,a,n),f=void 0,!Oi||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function Lc(n,i,a,c,f){var p=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var b=c.tag;if(b===3||b===4){var U=c.stateNode.containerInfo;if(U===f||U.nodeType===8&&U.parentNode===f)break;if(b===4)for(b=c.return;b!==null;){var G=b.tag;if((G===3||G===4)&&(G=b.stateNode.containerInfo,G===f||G.nodeType===8&&G.parentNode===f))return;b=b.return}for(;U!==null;){if(b=Hr(U),b===null)return;if(G=b.tag,G===5||G===6){c=p=b;continue e}U=U.parentNode}}c=c.return}Kt(function(){var ae=p,ye=W(a),we=[];e:{var _e=Ch.get(n);if(_e!==void 0){var ke=_c,Ve=n;switch(n){case"keypress":if(wo(a)===0)break e;case"keydown":case"keyup":ke=hx;break;case"focusin":Ve="focus",ke=Sc;break;case"focusout":Ve="blur",ke=Sc;break;case"beforeblur":case"afterblur":ke=Sc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ke=rh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ke=tx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ke=gx;break;case wh:case bh:case Th:ke=rx;break;case Ah:ke=_x;break;case"scroll":ke=J0;break;case"wheel":ke=yx;break;case"copy":case"cut":case"paste":ke=ax;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ke=ah}var We=(i&4)!==0,Zt=!We&&n==="scroll",Q=We?_e!==null?_e+"Capture":null:_e;We=[];for(var j=ae,te;j!==null;){te=j;var Ae=te.stateNode;if(te.tag===5&&Ae!==null&&(te=Ae,Q!==null&&(Ae=ln(j,Q),Ae!=null&&We.push(Pa(j,Ae,te)))),Zt)break;j=j.return}0<We.length&&(_e=new ke(_e,Ve,null,a,ye),we.push({event:_e,listeners:We}))}}if((i&7)===0){e:{if(_e=n==="mouseover"||n==="pointerover",ke=n==="mouseout"||n==="pointerout",_e&&a!==_t&&(Ve=a.relatedTarget||a.fromElement)&&(Hr(Ve)||Ve[Hi]))break e;if((ke||_e)&&(_e=ye.window===ye?ye:(_e=ye.ownerDocument)?_e.defaultView||_e.parentWindow:window,ke?(Ve=a.relatedTarget||a.toElement,ke=ae,Ve=Ve?Hr(Ve):null,Ve!==null&&(Zt=Qn(Ve),Ve!==Zt||Ve.tag!==5&&Ve.tag!==6)&&(Ve=null)):(ke=null,Ve=ae),ke!==Ve)){if(We=rh,Ae="onMouseLeave",Q="onMouseEnter",j="mouse",(n==="pointerout"||n==="pointerover")&&(We=ah,Ae="onPointerLeave",Q="onPointerEnter",j="pointer"),Zt=ke==null?_e:bs(ke),te=Ve==null?_e:bs(Ve),_e=new We(Ae,j+"leave",ke,a,ye),_e.target=Zt,_e.relatedTarget=te,Ae=null,Hr(ye)===ae&&(We=new We(Q,j+"enter",Ve,a,ye),We.target=te,We.relatedTarget=Zt,Ae=We),Zt=Ae,ke&&Ve)t:{for(We=ke,Q=Ve,j=0,te=We;te;te=Es(te))j++;for(te=0,Ae=Q;Ae;Ae=Es(Ae))te++;for(;0<j-te;)We=Es(We),j--;for(;0<te-j;)Q=Es(Q),te--;for(;j--;){if(We===Q||Q!==null&&We===Q.alternate)break t;We=Es(We),Q=Es(Q)}We=null}else We=null;ke!==null&&Lh(we,_e,ke,We,!1),Ve!==null&&Zt!==null&&Lh(we,Zt,Ve,We,!0)}}e:{if(_e=ae?bs(ae):window,ke=_e.nodeName&&_e.nodeName.toLowerCase(),ke==="select"||ke==="input"&&_e.type==="file")var qe=Ax;else if(fh(_e))if(ph)qe=Px;else{qe=Rx;var et=Cx}else(ke=_e.nodeName)&&ke.toLowerCase()==="input"&&(_e.type==="checkbox"||_e.type==="radio")&&(qe=Nx);if(qe&&(qe=qe(n,ae))){hh(we,qe,a,ye);break e}et&&et(n,_e,ae),n==="focusout"&&(et=_e._wrapperState)&&et.controlled&&_e.type==="number"&&Et(_e,"number",_e.value)}switch(et=ae?bs(ae):window,n){case"focusin":(fh(et)||et.contentEditable==="true")&&(Ss=et,Ac=ae,Ca=null);break;case"focusout":Ca=Ac=Ss=null;break;case"mousedown":Cc=!0;break;case"contextmenu":case"mouseup":case"dragend":Cc=!1,Mh(we,a,ye);break;case"selectionchange":if(Fx)break;case"keydown":case"keyup":Mh(we,a,ye)}var tt;if(Ec)e:{switch(n){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else ys?uh(n,a)&&(at="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&(oh&&a.locale!=="ko"&&(ys||at!=="onCompositionStart"?at==="onCompositionEnd"&&ys&&(tt=nh()):(hr=ye,xc="value"in hr?hr.value:hr.textContent,ys=!0)),et=Po(ae,at),0<et.length&&(at=new sh(at,n,null,a,ye),we.push({event:at,listeners:et}),tt?at.data=tt:(tt=dh(a),tt!==null&&(at.data=tt)))),(tt=Mx?Ex(n,a):wx(n,a))&&(ae=Po(ae,"onBeforeInput"),0<ae.length&&(ye=new sh("onBeforeInput","beforeinput",null,a,ye),we.push({event:ye,listeners:ae}),ye.data=tt))}Ph(we,i)})}function Pa(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Po(n,i){for(var a=i+"Capture",c=[];n!==null;){var f=n,p=f.stateNode;f.tag===5&&p!==null&&(f=p,p=ln(n,a),p!=null&&c.unshift(Pa(n,p,f)),p=ln(n,i),p!=null&&c.push(Pa(n,p,f))),n=n.return}return c}function Es(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Lh(n,i,a,c,f){for(var p=i._reactName,b=[];a!==null&&a!==c;){var U=a,G=U.alternate,ae=U.stateNode;if(G!==null&&G===c)break;U.tag===5&&ae!==null&&(U=ae,f?(G=ln(a,p),G!=null&&b.unshift(Pa(a,G,U))):f||(G=ln(a,p),G!=null&&b.push(Pa(a,G,U)))),a=a.return}b.length!==0&&n.push({event:i,listeners:b})}var Bx=/\r\n?/g,Ox=/\u0000|\uFFFD/g;function Fh(n){return(typeof n=="string"?n:""+n).replace(Bx,`
`).replace(Ox,"")}function Do(n,i,a){if(i=Fh(i),Fh(n)!==i&&a)throw Error(t(425))}function Lo(){}var Fc=null,Ic=null;function Uc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var kc=typeof setTimeout=="function"?setTimeout:void 0,zx=typeof clearTimeout=="function"?clearTimeout:void 0,Ih=typeof Promise=="function"?Promise:void 0,Hx=typeof queueMicrotask=="function"?queueMicrotask:typeof Ih<"u"?function(n){return Ih.resolve(null).then(n).catch(Vx)}:kc;function Vx(n){setTimeout(function(){throw n})}function Bc(n,i){var a=i,c=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(c===0){n.removeChild(f),Sa(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=f}while(a);Sa(i)}function mr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Uh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var ws=Math.random().toString(36).slice(2),Pi="__reactFiber$"+ws,Da="__reactProps$"+ws,Hi="__reactContainer$"+ws,Oc="__reactEvents$"+ws,Gx="__reactListeners$"+ws,jx="__reactHandles$"+ws;function Hr(n){var i=n[Pi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Hi]||a[Pi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Uh(n);n!==null;){if(a=n[Pi])return a;n=Uh(n)}return i}n=a,a=n.parentNode}return null}function La(n){return n=n[Pi]||n[Hi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function bs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Fo(n){return n[Da]||null}var zc=[],Ts=-1;function gr(n){return{current:n}}function Ht(n){0>Ts||(n.current=zc[Ts],zc[Ts]=null,Ts--)}function Ot(n,i){Ts++,zc[Ts]=n.current,n.current=i}var xr={},vn=gr(xr),Dn=gr(!1),Vr=xr;function As(n,i){var a=n.type.contextTypes;if(!a)return xr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},p;for(p in a)f[p]=i[p];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Ln(n){return n=n.childContextTypes,n!=null}function Io(){Ht(Dn),Ht(vn)}function kh(n,i,a){if(vn.current!==xr)throw Error(t(168));Ot(vn,i),Ot(Dn,a)}function Bh(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,xe(n)||"Unknown",f));return oe({},a,c)}function Uo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||xr,Vr=vn.current,Ot(vn,n),Ot(Dn,Dn.current),!0}function Oh(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Bh(n,i,Vr),c.__reactInternalMemoizedMergedChildContext=n,Ht(Dn),Ht(vn),Ot(vn,n)):Ht(Dn),Ot(Dn,a)}var Vi=null,ko=!1,Hc=!1;function zh(n){Vi===null?Vi=[n]:Vi.push(n)}function Wx(n){ko=!0,zh(n)}function _r(){if(!Hc&&Vi!==null){Hc=!0;var n=0,i=Ft;try{var a=Vi;for(Ft=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Vi=null,ko=!1}catch(f){throw Vi!==null&&(Vi=Vi.slice(n+1)),$(He,_r),f}finally{Ft=i,Hc=!1}}return null}var Cs=[],Rs=0,Bo=null,Oo=0,ti=[],ni=0,Gr=null,Gi=1,ji="";function jr(n,i){Cs[Rs++]=Oo,Cs[Rs++]=Bo,Bo=n,Oo=i}function Hh(n,i,a){ti[ni++]=Gi,ti[ni++]=ji,ti[ni++]=Gr,Gr=n;var c=Gi;n=ji;var f=32-ht(c)-1;c&=~(1<<f),a+=1;var p=32-ht(i)+f;if(30<p){var b=f-f%5;p=(c&(1<<b)-1).toString(32),c>>=b,f-=b,Gi=1<<32-ht(i)+f|a<<f|c,ji=p+n}else Gi=1<<p|a<<f|c,ji=n}function Vc(n){n.return!==null&&(jr(n,1),Hh(n,1,0))}function Gc(n){for(;n===Bo;)Bo=Cs[--Rs],Cs[Rs]=null,Oo=Cs[--Rs],Cs[Rs]=null;for(;n===Gr;)Gr=ti[--ni],ti[ni]=null,ji=ti[--ni],ti[ni]=null,Gi=ti[--ni],ti[ni]=null}var Gn=null,jn=null,Vt=!1,xi=null;function Vh(n,i){var a=ai(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Gh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Gn=n,jn=mr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Gn=n,jn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Gr!==null?{id:Gi,overflow:ji}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ai(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Gn=n,jn=null,!0):!1;default:return!1}}function jc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Wc(n){if(Vt){var i=jn;if(i){var a=i;if(!Gh(n,i)){if(jc(n))throw Error(t(418));i=mr(a.nextSibling);var c=Gn;i&&Gh(n,i)?Vh(c,a):(n.flags=n.flags&-4097|2,Vt=!1,Gn=n)}}else{if(jc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Vt=!1,Gn=n}}}function jh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Gn=n}function zo(n){if(n!==Gn)return!1;if(!Vt)return jh(n),Vt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Uc(n.type,n.memoizedProps)),i&&(i=jn)){if(jc(n))throw Wh(),Error(t(418));for(;i;)Vh(n,i),i=mr(i.nextSibling)}if(jh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){jn=mr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}jn=null}}else jn=Gn?mr(n.stateNode.nextSibling):null;return!0}function Wh(){for(var n=jn;n;)n=mr(n.nextSibling)}function Ns(){jn=Gn=null,Vt=!1}function Xc(n){xi===null?xi=[n]:xi.push(n)}var Xx=R.ReactCurrentBatchConfig;function Fa(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var f=c,p=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(b){var U=f.refs;b===null?delete U[p]:U[p]=b},i._stringRef=p,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Ho(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Xh(n){var i=n._init;return i(n._payload)}function Yh(n){function i(Q,j){if(n){var te=Q.deletions;te===null?(Q.deletions=[j],Q.flags|=16):te.push(j)}}function a(Q,j){if(!n)return null;for(;j!==null;)i(Q,j),j=j.sibling;return null}function c(Q,j){for(Q=new Map;j!==null;)j.key!==null?Q.set(j.key,j):Q.set(j.index,j),j=j.sibling;return Q}function f(Q,j){return Q=Tr(Q,j),Q.index=0,Q.sibling=null,Q}function p(Q,j,te){return Q.index=te,n?(te=Q.alternate,te!==null?(te=te.index,te<j?(Q.flags|=2,j):te):(Q.flags|=2,j)):(Q.flags|=1048576,j)}function b(Q){return n&&Q.alternate===null&&(Q.flags|=2),Q}function U(Q,j,te,Ae){return j===null||j.tag!==6?(j=ku(te,Q.mode,Ae),j.return=Q,j):(j=f(j,te),j.return=Q,j)}function G(Q,j,te,Ae){var qe=te.type;return qe===I?ye(Q,j,te.props.children,Ae,te.key):j!==null&&(j.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===Z&&Xh(qe)===j.type)?(Ae=f(j,te.props),Ae.ref=Fa(Q,j,te),Ae.return=Q,Ae):(Ae=dl(te.type,te.key,te.props,null,Q.mode,Ae),Ae.ref=Fa(Q,j,te),Ae.return=Q,Ae)}function ae(Q,j,te,Ae){return j===null||j.tag!==4||j.stateNode.containerInfo!==te.containerInfo||j.stateNode.implementation!==te.implementation?(j=Bu(te,Q.mode,Ae),j.return=Q,j):(j=f(j,te.children||[]),j.return=Q,j)}function ye(Q,j,te,Ae,qe){return j===null||j.tag!==7?(j=Qr(te,Q.mode,Ae,qe),j.return=Q,j):(j=f(j,te),j.return=Q,j)}function we(Q,j,te){if(typeof j=="string"&&j!==""||typeof j=="number")return j=ku(""+j,Q.mode,te),j.return=Q,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case z:return te=dl(j.type,j.key,j.props,null,Q.mode,te),te.ref=Fa(Q,null,j),te.return=Q,te;case F:return j=Bu(j,Q.mode,te),j.return=Q,j;case Z:var Ae=j._init;return we(Q,Ae(j._payload),te)}if(Ge(j)||ue(j))return j=Qr(j,Q.mode,te,null),j.return=Q,j;Ho(Q,j)}return null}function _e(Q,j,te,Ae){var qe=j!==null?j.key:null;if(typeof te=="string"&&te!==""||typeof te=="number")return qe!==null?null:U(Q,j,""+te,Ae);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case z:return te.key===qe?G(Q,j,te,Ae):null;case F:return te.key===qe?ae(Q,j,te,Ae):null;case Z:return qe=te._init,_e(Q,j,qe(te._payload),Ae)}if(Ge(te)||ue(te))return qe!==null?null:ye(Q,j,te,Ae,null);Ho(Q,te)}return null}function ke(Q,j,te,Ae,qe){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return Q=Q.get(te)||null,U(j,Q,""+Ae,qe);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case z:return Q=Q.get(Ae.key===null?te:Ae.key)||null,G(j,Q,Ae,qe);case F:return Q=Q.get(Ae.key===null?te:Ae.key)||null,ae(j,Q,Ae,qe);case Z:var et=Ae._init;return ke(Q,j,te,et(Ae._payload),qe)}if(Ge(Ae)||ue(Ae))return Q=Q.get(te)||null,ye(j,Q,Ae,qe,null);Ho(j,Ae)}return null}function Ve(Q,j,te,Ae){for(var qe=null,et=null,tt=j,at=j=0,dn=null;tt!==null&&at<te.length;at++){tt.index>at?(dn=tt,tt=null):dn=tt.sibling;var Pt=_e(Q,tt,te[at],Ae);if(Pt===null){tt===null&&(tt=dn);break}n&&tt&&Pt.alternate===null&&i(Q,tt),j=p(Pt,j,at),et===null?qe=Pt:et.sibling=Pt,et=Pt,tt=dn}if(at===te.length)return a(Q,tt),Vt&&jr(Q,at),qe;if(tt===null){for(;at<te.length;at++)tt=we(Q,te[at],Ae),tt!==null&&(j=p(tt,j,at),et===null?qe=tt:et.sibling=tt,et=tt);return Vt&&jr(Q,at),qe}for(tt=c(Q,tt);at<te.length;at++)dn=ke(tt,Q,at,te[at],Ae),dn!==null&&(n&&dn.alternate!==null&&tt.delete(dn.key===null?at:dn.key),j=p(dn,j,at),et===null?qe=dn:et.sibling=dn,et=dn);return n&&tt.forEach(function(Ar){return i(Q,Ar)}),Vt&&jr(Q,at),qe}function We(Q,j,te,Ae){var qe=ue(te);if(typeof qe!="function")throw Error(t(150));if(te=qe.call(te),te==null)throw Error(t(151));for(var et=qe=null,tt=j,at=j=0,dn=null,Pt=te.next();tt!==null&&!Pt.done;at++,Pt=te.next()){tt.index>at?(dn=tt,tt=null):dn=tt.sibling;var Ar=_e(Q,tt,Pt.value,Ae);if(Ar===null){tt===null&&(tt=dn);break}n&&tt&&Ar.alternate===null&&i(Q,tt),j=p(Ar,j,at),et===null?qe=Ar:et.sibling=Ar,et=Ar,tt=dn}if(Pt.done)return a(Q,tt),Vt&&jr(Q,at),qe;if(tt===null){for(;!Pt.done;at++,Pt=te.next())Pt=we(Q,Pt.value,Ae),Pt!==null&&(j=p(Pt,j,at),et===null?qe=Pt:et.sibling=Pt,et=Pt);return Vt&&jr(Q,at),qe}for(tt=c(Q,tt);!Pt.done;at++,Pt=te.next())Pt=ke(tt,Q,at,Pt.value,Ae),Pt!==null&&(n&&Pt.alternate!==null&&tt.delete(Pt.key===null?at:Pt.key),j=p(Pt,j,at),et===null?qe=Pt:et.sibling=Pt,et=Pt);return n&&tt.forEach(function(b_){return i(Q,b_)}),Vt&&jr(Q,at),qe}function Zt(Q,j,te,Ae){if(typeof te=="object"&&te!==null&&te.type===I&&te.key===null&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case z:e:{for(var qe=te.key,et=j;et!==null;){if(et.key===qe){if(qe=te.type,qe===I){if(et.tag===7){a(Q,et.sibling),j=f(et,te.props.children),j.return=Q,Q=j;break e}}else if(et.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===Z&&Xh(qe)===et.type){a(Q,et.sibling),j=f(et,te.props),j.ref=Fa(Q,et,te),j.return=Q,Q=j;break e}a(Q,et);break}else i(Q,et);et=et.sibling}te.type===I?(j=Qr(te.props.children,Q.mode,Ae,te.key),j.return=Q,Q=j):(Ae=dl(te.type,te.key,te.props,null,Q.mode,Ae),Ae.ref=Fa(Q,j,te),Ae.return=Q,Q=Ae)}return b(Q);case F:e:{for(et=te.key;j!==null;){if(j.key===et)if(j.tag===4&&j.stateNode.containerInfo===te.containerInfo&&j.stateNode.implementation===te.implementation){a(Q,j.sibling),j=f(j,te.children||[]),j.return=Q,Q=j;break e}else{a(Q,j);break}else i(Q,j);j=j.sibling}j=Bu(te,Q.mode,Ae),j.return=Q,Q=j}return b(Q);case Z:return et=te._init,Zt(Q,j,et(te._payload),Ae)}if(Ge(te))return Ve(Q,j,te,Ae);if(ue(te))return We(Q,j,te,Ae);Ho(Q,te)}return typeof te=="string"&&te!==""||typeof te=="number"?(te=""+te,j!==null&&j.tag===6?(a(Q,j.sibling),j=f(j,te),j.return=Q,Q=j):(a(Q,j),j=ku(te,Q.mode,Ae),j.return=Q,Q=j),b(Q)):a(Q,j)}return Zt}var Ps=Yh(!0),$h=Yh(!1),Vo=gr(null),Go=null,Ds=null,Yc=null;function $c(){Yc=Ds=Go=null}function qc(n){var i=Vo.current;Ht(Vo),n._currentValue=i}function Kc(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Ls(n,i){Go=n,Yc=Ds=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Fn=!0),n.firstContext=null)}function ii(n){var i=n._currentValue;if(Yc!==n)if(n={context:n,memoizedValue:i,next:null},Ds===null){if(Go===null)throw Error(t(308));Ds=n,Go.dependencies={lanes:0,firstContext:n}}else Ds=Ds.next=n;return i}var Wr=null;function Zc(n){Wr===null?Wr=[n]:Wr.push(n)}function qh(n,i,a,c){var f=i.interleaved;return f===null?(a.next=a,Zc(i)):(a.next=f.next,f.next=a),i.interleaved=a,Wi(n,c)}function Wi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var vr=!1;function Qc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Kh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Xi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function yr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(At&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Wi(n,a)}return f=c.interleaved,f===null?(i.next=i,Zc(c)):(i.next=f.next,f.next=i),c.interleaved=i,Wi(n,a)}function jo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,fc(n,a)}}function Zh(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var f=null,p=null;if(a=a.firstBaseUpdate,a!==null){do{var b={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};p===null?f=p=b:p=p.next=b,a=a.next}while(a!==null);p===null?f=p=i:p=p.next=i}else f=p=i;a={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:p,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Wo(n,i,a,c){var f=n.updateQueue;vr=!1;var p=f.firstBaseUpdate,b=f.lastBaseUpdate,U=f.shared.pending;if(U!==null){f.shared.pending=null;var G=U,ae=G.next;G.next=null,b===null?p=ae:b.next=ae,b=G;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,U=ye.lastBaseUpdate,U!==b&&(U===null?ye.firstBaseUpdate=ae:U.next=ae,ye.lastBaseUpdate=G))}if(p!==null){var we=f.baseState;b=0,ye=ae=G=null,U=p;do{var _e=U.lane,ke=U.eventTime;if((c&_e)===_e){ye!==null&&(ye=ye.next={eventTime:ke,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var Ve=n,We=U;switch(_e=i,ke=a,We.tag){case 1:if(Ve=We.payload,typeof Ve=="function"){we=Ve.call(ke,we,_e);break e}we=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=We.payload,_e=typeof Ve=="function"?Ve.call(ke,we,_e):Ve,_e==null)break e;we=oe({},we,_e);break e;case 2:vr=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,_e=f.effects,_e===null?f.effects=[U]:_e.push(U))}else ke={eventTime:ke,lane:_e,tag:U.tag,payload:U.payload,callback:U.callback,next:null},ye===null?(ae=ye=ke,G=we):ye=ye.next=ke,b|=_e;if(U=U.next,U===null){if(U=f.shared.pending,U===null)break;_e=U,U=_e.next,_e.next=null,f.lastBaseUpdate=_e,f.shared.pending=null}}while(!0);if(ye===null&&(G=we),f.baseState=G,f.firstBaseUpdate=ae,f.lastBaseUpdate=ye,i=f.shared.interleaved,i!==null){f=i;do b|=f.lane,f=f.next;while(f!==i)}else p===null&&(f.shared.lanes=0);$r|=b,n.lanes=b,n.memoizedState=we}}function Qh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=a,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var Ia={},Di=gr(Ia),Ua=gr(Ia),ka=gr(Ia);function Xr(n){if(n===Ia)throw Error(t(174));return n}function Jc(n,i){switch(Ot(ka,i),Ot(Ua,n),Ot(Di,Ia),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Oe(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Oe(i,n)}Ht(Di),Ot(Di,i)}function Fs(){Ht(Di),Ht(Ua),Ht(ka)}function Jh(n){Xr(ka.current);var i=Xr(Di.current),a=Oe(i,n.type);i!==a&&(Ot(Ua,n),Ot(Di,a))}function eu(n){Ua.current===n&&(Ht(Di),Ht(Ua))}var jt=gr(0);function Xo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var tu=[];function nu(){for(var n=0;n<tu.length;n++)tu[n]._workInProgressVersionPrimary=null;tu.length=0}var Yo=R.ReactCurrentDispatcher,iu=R.ReactCurrentBatchConfig,Yr=0,Wt=null,nn=null,cn=null,$o=!1,Ba=!1,Oa=0,Yx=0;function yn(){throw Error(t(321))}function ru(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!gi(n[a],i[a]))return!1;return!0}function su(n,i,a,c,f,p){if(Yr=p,Wt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Yo.current=n===null||n.memoizedState===null?Zx:Qx,n=a(c,f),Ba){p=0;do{if(Ba=!1,Oa=0,25<=p)throw Error(t(301));p+=1,cn=nn=null,i.updateQueue=null,Yo.current=Jx,n=a(c,f)}while(Ba)}if(Yo.current=Zo,i=nn!==null&&nn.next!==null,Yr=0,cn=nn=Wt=null,$o=!1,i)throw Error(t(300));return n}function au(){var n=Oa!==0;return Oa=0,n}function Li(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?Wt.memoizedState=cn=n:cn=cn.next=n,cn}function ri(){if(nn===null){var n=Wt.alternate;n=n!==null?n.memoizedState:null}else n=nn.next;var i=cn===null?Wt.memoizedState:cn.next;if(i!==null)cn=i,nn=n;else{if(n===null)throw Error(t(310));nn=n,n={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},cn===null?Wt.memoizedState=cn=n:cn=cn.next=n}return cn}function za(n,i){return typeof i=="function"?i(n):i}function ou(n){var i=ri(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=nn,f=c.baseQueue,p=a.pending;if(p!==null){if(f!==null){var b=f.next;f.next=p.next,p.next=b}c.baseQueue=f=p,a.pending=null}if(f!==null){p=f.next,c=c.baseState;var U=b=null,G=null,ae=p;do{var ye=ae.lane;if((Yr&ye)===ye)G!==null&&(G=G.next={lane:0,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null}),c=ae.hasEagerState?ae.eagerState:n(c,ae.action);else{var we={lane:ye,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null};G===null?(U=G=we,b=c):G=G.next=we,Wt.lanes|=ye,$r|=ye}ae=ae.next}while(ae!==null&&ae!==p);G===null?b=c:G.next=U,gi(c,i.memoizedState)||(Fn=!0),i.memoizedState=c,i.baseState=b,i.baseQueue=G,a.lastRenderedState=c}if(n=a.interleaved,n!==null){f=n;do p=f.lane,Wt.lanes|=p,$r|=p,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function lu(n){var i=ri(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,f=a.pending,p=i.memoizedState;if(f!==null){a.pending=null;var b=f=f.next;do p=n(p,b.action),b=b.next;while(b!==f);gi(p,i.memoizedState)||(Fn=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),a.lastRenderedState=p}return[p,c]}function ep(){}function tp(n,i){var a=Wt,c=ri(),f=i(),p=!gi(c.memoizedState,f);if(p&&(c.memoizedState=f,Fn=!0),c=c.queue,cu(rp.bind(null,a,c,n),[n]),c.getSnapshot!==i||p||cn!==null&&cn.memoizedState.tag&1){if(a.flags|=2048,Ha(9,ip.bind(null,a,c,f,i),void 0,null),un===null)throw Error(t(349));(Yr&30)!==0||np(a,i,f)}return f}function np(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function ip(n,i,a,c){i.value=a,i.getSnapshot=c,sp(i)&&ap(n)}function rp(n,i,a){return a(function(){sp(i)&&ap(n)})}function sp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!gi(n,a)}catch{return!0}}function ap(n){var i=Wi(n,1);i!==null&&Si(i,n,1,-1)}function op(n){var i=Li();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:za,lastRenderedState:n},i.queue=n,n=n.dispatch=Kx.bind(null,Wt,n),[i.memoizedState,n]}function Ha(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function lp(){return ri().memoizedState}function qo(n,i,a,c){var f=Li();Wt.flags|=n,f.memoizedState=Ha(1|i,a,void 0,c===void 0?null:c)}function Ko(n,i,a,c){var f=ri();c=c===void 0?null:c;var p=void 0;if(nn!==null){var b=nn.memoizedState;if(p=b.destroy,c!==null&&ru(c,b.deps)){f.memoizedState=Ha(i,a,p,c);return}}Wt.flags|=n,f.memoizedState=Ha(1|i,a,p,c)}function cp(n,i){return qo(8390656,8,n,i)}function cu(n,i){return Ko(2048,8,n,i)}function up(n,i){return Ko(4,2,n,i)}function dp(n,i){return Ko(4,4,n,i)}function fp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function hp(n,i,a){return a=a!=null?a.concat([n]):null,Ko(4,4,fp.bind(null,i,n),a)}function uu(){}function pp(n,i){var a=ri();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&ru(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function mp(n,i){var a=ri();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&ru(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function gp(n,i,a){return(Yr&21)===0?(n.baseState&&(n.baseState=!1,Fn=!0),n.memoizedState=a):(gi(a,i)||(a=An(),Wt.lanes|=a,$r|=a,n.baseState=!0),i)}function $x(n,i){var a=Ft;Ft=a!==0&&4>a?a:4,n(!0);var c=iu.transition;iu.transition={};try{n(!1),i()}finally{Ft=a,iu.transition=c}}function xp(){return ri().memoizedState}function qx(n,i,a){var c=wr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},_p(n))vp(i,a);else if(a=qh(n,i,a,c),a!==null){var f=Rn();Si(a,n,c,f),yp(a,i,c)}}function Kx(n,i,a){var c=wr(n),f={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(_p(n))vp(i,f);else{var p=n.alternate;if(n.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var b=i.lastRenderedState,U=p(b,a);if(f.hasEagerState=!0,f.eagerState=U,gi(U,b)){var G=i.interleaved;G===null?(f.next=f,Zc(i)):(f.next=G.next,G.next=f),i.interleaved=f;return}}catch{}finally{}a=qh(n,i,f,c),a!==null&&(f=Rn(),Si(a,n,c,f),yp(a,i,c))}}function _p(n){var i=n.alternate;return n===Wt||i!==null&&i===Wt}function vp(n,i){Ba=$o=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function yp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,fc(n,a)}}var Zo={readContext:ii,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},Zx={readContext:ii,useCallback:function(n,i){return Li().memoizedState=[n,i===void 0?null:i],n},useContext:ii,useEffect:cp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,qo(4194308,4,fp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return qo(4194308,4,n,i)},useInsertionEffect:function(n,i){return qo(4,2,n,i)},useMemo:function(n,i){var a=Li();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Li();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=qx.bind(null,Wt,n),[c.memoizedState,n]},useRef:function(n){var i=Li();return n={current:n},i.memoizedState=n},useState:op,useDebugValue:uu,useDeferredValue:function(n){return Li().memoizedState=n},useTransition:function(){var n=op(!1),i=n[0];return n=$x.bind(null,n[1]),Li().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Wt,f=Li();if(Vt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),un===null)throw Error(t(349));(Yr&30)!==0||np(c,i,a)}f.memoizedState=a;var p={value:a,getSnapshot:i};return f.queue=p,cp(rp.bind(null,c,p,n),[n]),c.flags|=2048,Ha(9,ip.bind(null,c,p,a,i),void 0,null),a},useId:function(){var n=Li(),i=un.identifierPrefix;if(Vt){var a=ji,c=Gi;a=(c&~(1<<32-ht(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Oa++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Yx++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Qx={readContext:ii,useCallback:pp,useContext:ii,useEffect:cu,useImperativeHandle:hp,useInsertionEffect:up,useLayoutEffect:dp,useMemo:mp,useReducer:ou,useRef:lp,useState:function(){return ou(za)},useDebugValue:uu,useDeferredValue:function(n){var i=ri();return gp(i,nn.memoizedState,n)},useTransition:function(){var n=ou(za)[0],i=ri().memoizedState;return[n,i]},useMutableSource:ep,useSyncExternalStore:tp,useId:xp,unstable_isNewReconciler:!1},Jx={readContext:ii,useCallback:pp,useContext:ii,useEffect:cu,useImperativeHandle:hp,useInsertionEffect:up,useLayoutEffect:dp,useMemo:mp,useReducer:lu,useRef:lp,useState:function(){return lu(za)},useDebugValue:uu,useDeferredValue:function(n){var i=ri();return nn===null?i.memoizedState=n:gp(i,nn.memoizedState,n)},useTransition:function(){var n=lu(za)[0],i=ri().memoizedState;return[n,i]},useMutableSource:ep,useSyncExternalStore:tp,useId:xp,unstable_isNewReconciler:!1};function _i(n,i){if(n&&n.defaultProps){i=oe({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function du(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:oe({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Qo={isMounted:function(n){return(n=n._reactInternals)?Qn(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Rn(),f=wr(n),p=Xi(c,f);p.payload=i,a!=null&&(p.callback=a),i=yr(n,p,f),i!==null&&(Si(i,n,f,c),jo(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Rn(),f=wr(n),p=Xi(c,f);p.tag=1,p.payload=i,a!=null&&(p.callback=a),i=yr(n,p,f),i!==null&&(Si(i,n,f,c),jo(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Rn(),c=wr(n),f=Xi(a,c);f.tag=2,i!=null&&(f.callback=i),i=yr(n,f,c),i!==null&&(Si(i,n,c,a),jo(i,n,c))}};function Sp(n,i,a,c,f,p,b){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,p,b):i.prototype&&i.prototype.isPureReactComponent?!Aa(a,c)||!Aa(f,p):!0}function Mp(n,i,a){var c=!1,f=xr,p=i.contextType;return typeof p=="object"&&p!==null?p=ii(p):(f=Ln(i)?Vr:vn.current,c=i.contextTypes,p=(c=c!=null)?As(n,f):xr),i=new i(a,p),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Qo,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=p),i}function Ep(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Qo.enqueueReplaceState(i,i.state,null)}function fu(n,i,a,c){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},Qc(n);var p=i.contextType;typeof p=="object"&&p!==null?f.context=ii(p):(p=Ln(i)?Vr:vn.current,f.context=As(n,p)),f.state=n.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(du(n,i,p,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Qo.enqueueReplaceState(f,f.state,null),Wo(n,a,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function Is(n,i){try{var a="",c=i;do a+=he(c),c=c.return;while(c);var f=a}catch(p){f=`
Error generating stack: `+p.message+`
`+p.stack}return{value:n,source:i,stack:f,digest:null}}function hu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function pu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var e_=typeof WeakMap=="function"?WeakMap:Map;function wp(n,i,a){a=Xi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){sl||(sl=!0,Ru=c),pu(n,i)},a}function bp(n,i,a){a=Xi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;a.payload=function(){return c(f)},a.callback=function(){pu(n,i)}}var p=n.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(a.callback=function(){pu(n,i),typeof c!="function"&&(Mr===null?Mr=new Set([this]):Mr.add(this));var b=i.stack;this.componentDidCatch(i.value,{componentStack:b!==null?b:""})}),a}function Tp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new e_;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(a)||(f.add(a),n=p_.bind(null,n,i,a),i.then(n,n))}function Ap(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Cp(n,i,a,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Xi(-1,1),i.tag=2,yr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var t_=R.ReactCurrentOwner,Fn=!1;function Cn(n,i,a,c){i.child=n===null?$h(i,null,a,c):Ps(i,n.child,a,c)}function Rp(n,i,a,c,f){a=a.render;var p=i.ref;return Ls(i,f),c=su(n,i,a,c,p,f),a=au(),n!==null&&!Fn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Yi(n,i,f)):(Vt&&a&&Vc(i),i.flags|=1,Cn(n,i,c,f),i.child)}function Np(n,i,a,c,f){if(n===null){var p=a.type;return typeof p=="function"&&!Uu(p)&&p.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=p,Pp(n,i,p,c,f)):(n=dl(a.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(p=n.child,(n.lanes&f)===0){var b=p.memoizedProps;if(a=a.compare,a=a!==null?a:Aa,a(b,c)&&n.ref===i.ref)return Yi(n,i,f)}return i.flags|=1,n=Tr(p,c),n.ref=i.ref,n.return=i,i.child=n}function Pp(n,i,a,c,f){if(n!==null){var p=n.memoizedProps;if(Aa(p,c)&&n.ref===i.ref)if(Fn=!1,i.pendingProps=c=p,(n.lanes&f)!==0)(n.flags&131072)!==0&&(Fn=!0);else return i.lanes=n.lanes,Yi(n,i,f)}return mu(n,i,a,c,f)}function Dp(n,i,a){var c=i.pendingProps,f=c.children,p=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(ks,Wn),Wn|=a;else{if((a&1073741824)===0)return n=p!==null?p.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ot(ks,Wn),Wn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=p!==null?p.baseLanes:a,Ot(ks,Wn),Wn|=c}else p!==null?(c=p.baseLanes|a,i.memoizedState=null):c=a,Ot(ks,Wn),Wn|=c;return Cn(n,i,f,a),i.child}function Lp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function mu(n,i,a,c,f){var p=Ln(a)?Vr:vn.current;return p=As(i,p),Ls(i,f),a=su(n,i,a,c,p,f),c=au(),n!==null&&!Fn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Yi(n,i,f)):(Vt&&c&&Vc(i),i.flags|=1,Cn(n,i,a,f),i.child)}function Fp(n,i,a,c,f){if(Ln(a)){var p=!0;Uo(i)}else p=!1;if(Ls(i,f),i.stateNode===null)el(n,i),Mp(i,a,c),fu(i,a,c,f),c=!0;else if(n===null){var b=i.stateNode,U=i.memoizedProps;b.props=U;var G=b.context,ae=a.contextType;typeof ae=="object"&&ae!==null?ae=ii(ae):(ae=Ln(a)?Vr:vn.current,ae=As(i,ae));var ye=a.getDerivedStateFromProps,we=typeof ye=="function"||typeof b.getSnapshotBeforeUpdate=="function";we||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(U!==c||G!==ae)&&Ep(i,b,c,ae),vr=!1;var _e=i.memoizedState;b.state=_e,Wo(i,c,b,f),G=i.memoizedState,U!==c||_e!==G||Dn.current||vr?(typeof ye=="function"&&(du(i,a,ye,c),G=i.memoizedState),(U=vr||Sp(i,a,U,c,_e,G,ae))?(we||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(i.flags|=4194308)):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=G),b.props=c,b.state=G,b.context=ae,c=U):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{b=i.stateNode,Kh(n,i),U=i.memoizedProps,ae=i.type===i.elementType?U:_i(i.type,U),b.props=ae,we=i.pendingProps,_e=b.context,G=a.contextType,typeof G=="object"&&G!==null?G=ii(G):(G=Ln(a)?Vr:vn.current,G=As(i,G));var ke=a.getDerivedStateFromProps;(ye=typeof ke=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(U!==we||_e!==G)&&Ep(i,b,c,G),vr=!1,_e=i.memoizedState,b.state=_e,Wo(i,c,b,f);var Ve=i.memoizedState;U!==we||_e!==Ve||Dn.current||vr?(typeof ke=="function"&&(du(i,a,ke,c),Ve=i.memoizedState),(ae=vr||Sp(i,a,ae,c,_e,Ve,G)||!1)?(ye||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(c,Ve,G),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(c,Ve,G)),typeof b.componentDidUpdate=="function"&&(i.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof b.componentDidUpdate!="function"||U===n.memoizedProps&&_e===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&_e===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ve),b.props=c,b.state=Ve,b.context=G,c=ae):(typeof b.componentDidUpdate!="function"||U===n.memoizedProps&&_e===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&_e===n.memoizedState||(i.flags|=1024),c=!1)}return gu(n,i,a,c,p,f)}function gu(n,i,a,c,f,p){Lp(n,i);var b=(i.flags&128)!==0;if(!c&&!b)return f&&Oh(i,a,!1),Yi(n,i,p);c=i.stateNode,t_.current=i;var U=b&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&b?(i.child=Ps(i,n.child,null,p),i.child=Ps(i,null,U,p)):Cn(n,i,U,p),i.memoizedState=c.state,f&&Oh(i,a,!0),i.child}function Ip(n){var i=n.stateNode;i.pendingContext?kh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&kh(n,i.context,!1),Jc(n,i.containerInfo)}function Up(n,i,a,c,f){return Ns(),Xc(f),i.flags|=256,Cn(n,i,a,c),i.child}var xu={dehydrated:null,treeContext:null,retryLane:0};function _u(n){return{baseLanes:n,cachePool:null,transitions:null}}function kp(n,i,a){var c=i.pendingProps,f=jt.current,p=!1,b=(i.flags&128)!==0,U;if((U=b)||(U=n!==null&&n.memoizedState===null?!1:(f&2)!==0),U?(p=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),Ot(jt,f&1),n===null)return Wc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(b=c.children,n=c.fallback,p?(c=i.mode,p=i.child,b={mode:"hidden",children:b},(c&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=b):p=fl(b,c,0,null),n=Qr(n,c,a,null),p.return=i,n.return=i,p.sibling=n,i.child=p,i.child.memoizedState=_u(a),i.memoizedState=xu,n):vu(i,b));if(f=n.memoizedState,f!==null&&(U=f.dehydrated,U!==null))return n_(n,i,b,c,U,f,a);if(p){p=c.fallback,b=i.mode,f=n.child,U=f.sibling;var G={mode:"hidden",children:c.children};return(b&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=G,i.deletions=null):(c=Tr(f,G),c.subtreeFlags=f.subtreeFlags&14680064),U!==null?p=Tr(U,p):(p=Qr(p,b,a,null),p.flags|=2),p.return=i,c.return=i,c.sibling=p,i.child=c,c=p,p=i.child,b=n.child.memoizedState,b=b===null?_u(a):{baseLanes:b.baseLanes|a,cachePool:null,transitions:b.transitions},p.memoizedState=b,p.childLanes=n.childLanes&~a,i.memoizedState=xu,c}return p=n.child,n=p.sibling,c=Tr(p,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function vu(n,i){return i=fl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Jo(n,i,a,c){return c!==null&&Xc(c),Ps(i,n.child,null,a),n=vu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function n_(n,i,a,c,f,p,b){if(a)return i.flags&256?(i.flags&=-257,c=hu(Error(t(422))),Jo(n,i,b,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(p=c.fallback,f=i.mode,c=fl({mode:"visible",children:c.children},f,0,null),p=Qr(p,f,b,null),p.flags|=2,c.return=i,p.return=i,c.sibling=p,i.child=c,(i.mode&1)!==0&&Ps(i,n.child,null,b),i.child.memoizedState=_u(b),i.memoizedState=xu,p);if((i.mode&1)===0)return Jo(n,i,b,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var U=c.dgst;return c=U,p=Error(t(419)),c=hu(p,c,void 0),Jo(n,i,b,c)}if(U=(b&n.childLanes)!==0,Fn||U){if(c=un,c!==null){switch(b&-b){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|b))!==0?0:f,f!==0&&f!==p.retryLane&&(p.retryLane=f,Wi(n,f),Si(c,n,f,-1))}return Iu(),c=hu(Error(t(421))),Jo(n,i,b,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=m_.bind(null,n),f._reactRetry=i,null):(n=p.treeContext,jn=mr(f.nextSibling),Gn=i,Vt=!0,xi=null,n!==null&&(ti[ni++]=Gi,ti[ni++]=ji,ti[ni++]=Gr,Gi=n.id,ji=n.overflow,Gr=i),i=vu(i,c.children),i.flags|=4096,i)}function Bp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Kc(n.return,i,a)}function yu(n,i,a,c,f){var p=n.memoizedState;p===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:f}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=c,p.tail=a,p.tailMode=f)}function Op(n,i,a){var c=i.pendingProps,f=c.revealOrder,p=c.tail;if(Cn(n,i,c.children,a),c=jt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Bp(n,a,i);else if(n.tag===19)Bp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ot(jt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&Xo(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),yu(i,!1,f,a,p);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Xo(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}yu(i,!0,a,null,p);break;case"together":yu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function el(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Yi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),$r|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Tr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Tr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function i_(n,i,a){switch(i.tag){case 3:Ip(i),Ns();break;case 5:Jh(i);break;case 1:Ln(i.type)&&Uo(i);break;case 4:Jc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;Ot(Vo,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ot(jt,jt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?kp(n,i,a):(Ot(jt,jt.current&1),n=Yi(n,i,a),n!==null?n.sibling:null);Ot(jt,jt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Op(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Ot(jt,jt.current),c)break;return null;case 22:case 23:return i.lanes=0,Dp(n,i,a)}return Yi(n,i,a)}var zp,Su,Hp,Vp;zp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Su=function(){},Hp=function(n,i,a,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,Xr(Di.current);var p=null;switch(a){case"input":f=X(n,f),c=X(n,c),p=[];break;case"select":f=oe({},f,{value:void 0}),c=oe({},c,{value:void 0}),p=[];break;case"textarea":f=E(n,f),c=E(n,c),p=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Lo)}ft(a,c);var b;a=null;for(ae in f)if(!c.hasOwnProperty(ae)&&f.hasOwnProperty(ae)&&f[ae]!=null)if(ae==="style"){var U=f[ae];for(b in U)U.hasOwnProperty(b)&&(a||(a={}),a[b]="")}else ae!=="dangerouslySetInnerHTML"&&ae!=="children"&&ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&ae!=="autoFocus"&&(o.hasOwnProperty(ae)?p||(p=[]):(p=p||[]).push(ae,null));for(ae in c){var G=c[ae];if(U=f!=null?f[ae]:void 0,c.hasOwnProperty(ae)&&G!==U&&(G!=null||U!=null))if(ae==="style")if(U){for(b in U)!U.hasOwnProperty(b)||G&&G.hasOwnProperty(b)||(a||(a={}),a[b]="");for(b in G)G.hasOwnProperty(b)&&U[b]!==G[b]&&(a||(a={}),a[b]=G[b])}else a||(p||(p=[]),p.push(ae,a)),a=G;else ae==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,U=U?U.__html:void 0,G!=null&&U!==G&&(p=p||[]).push(ae,G)):ae==="children"?typeof G!="string"&&typeof G!="number"||(p=p||[]).push(ae,""+G):ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&(o.hasOwnProperty(ae)?(G!=null&&ae==="onScroll"&&zt("scroll",n),p||U===G||(p=[])):(p=p||[]).push(ae,G))}a&&(p=p||[]).push("style",a);var ae=p;(i.updateQueue=ae)&&(i.flags|=4)}},Vp=function(n,i,a,c){a!==c&&(i.flags|=4)};function Va(n,i){if(!Vt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Sn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function r_(n,i,a){var c=i.pendingProps;switch(Gc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Sn(i),null;case 1:return Ln(i.type)&&Io(),Sn(i),null;case 3:return c=i.stateNode,Fs(),Ht(Dn),Ht(vn),nu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(zo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,xi!==null&&(Du(xi),xi=null))),Su(n,i),Sn(i),null;case 5:eu(i);var f=Xr(ka.current);if(a=i.type,n!==null&&i.stateNode!=null)Hp(n,i,a,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Sn(i),null}if(n=Xr(Di.current),zo(i)){c=i.stateNode,a=i.type;var p=i.memoizedProps;switch(c[Pi]=i,c[Da]=p,n=(i.mode&1)!==0,a){case"dialog":zt("cancel",c),zt("close",c);break;case"iframe":case"object":case"embed":zt("load",c);break;case"video":case"audio":for(f=0;f<Ra.length;f++)zt(Ra[f],c);break;case"source":zt("error",c);break;case"img":case"image":case"link":zt("error",c),zt("load",c);break;case"details":zt("toggle",c);break;case"input":Gt(c,p),zt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!p.multiple},zt("invalid",c);break;case"textarea":Y(c,p),zt("invalid",c)}ft(a,p),f=null;for(var b in p)if(p.hasOwnProperty(b)){var U=p[b];b==="children"?typeof U=="string"?c.textContent!==U&&(p.suppressHydrationWarning!==!0&&Do(c.textContent,U,n),f=["children",U]):typeof U=="number"&&c.textContent!==""+U&&(p.suppressHydrationWarning!==!0&&Do(c.textContent,U,n),f=["children",""+U]):o.hasOwnProperty(b)&&U!=null&&b==="onScroll"&&zt("scroll",c)}switch(a){case"input":vt(c),Ke(c,p,!0);break;case"textarea":vt(c),ge(c);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(c.onclick=Lo)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{b=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=b.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=b.createElement(a,{is:c.is}):(n=b.createElement(a),a==="select"&&(b=n,c.multiple?b.multiple=!0:c.size&&(b.size=c.size))):n=b.createElementNS(n,a),n[Pi]=i,n[Da]=c,zp(n,i,!1,!1),i.stateNode=n;e:{switch(b=nt(a,c),a){case"dialog":zt("cancel",n),zt("close",n),f=c;break;case"iframe":case"object":case"embed":zt("load",n),f=c;break;case"video":case"audio":for(f=0;f<Ra.length;f++)zt(Ra[f],n);f=c;break;case"source":zt("error",n),f=c;break;case"img":case"image":case"link":zt("error",n),zt("load",n),f=c;break;case"details":zt("toggle",n),f=c;break;case"input":Gt(n,c),f=X(n,c),zt("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=oe({},c,{value:void 0}),zt("invalid",n);break;case"textarea":Y(n,c),f=E(n,c),zt("invalid",n);break;default:f=c}ft(a,f),U=f;for(p in U)if(U.hasOwnProperty(p)){var G=U[p];p==="style"?Je(n,G):p==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&Fe(n,G)):p==="children"?typeof G=="string"?(a!=="textarea"||G!=="")&&lt(n,G):typeof G=="number"&&lt(n,""+G):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(o.hasOwnProperty(p)?G!=null&&p==="onScroll"&&zt("scroll",n):G!=null&&D(n,p,G,b))}switch(a){case"input":vt(n),Ke(n,c,!1);break;case"textarea":vt(n),ge(n);break;case"option":c.value!=null&&n.setAttribute("value",""+be(c.value));break;case"select":n.multiple=!!c.multiple,p=c.value,p!=null?C(n,!!c.multiple,p,!1):c.defaultValue!=null&&C(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=Lo)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Sn(i),null;case 6:if(n&&i.stateNode!=null)Vp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Xr(ka.current),Xr(Di.current),zo(i)){if(c=i.stateNode,a=i.memoizedProps,c[Pi]=i,(p=c.nodeValue!==a)&&(n=Gn,n!==null))switch(n.tag){case 3:Do(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Do(c.nodeValue,a,(n.mode&1)!==0)}p&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Pi]=i,i.stateNode=c}return Sn(i),null;case 13:if(Ht(jt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vt&&jn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Wh(),Ns(),i.flags|=98560,p=!1;else if(p=zo(i),c!==null&&c.dehydrated!==null){if(n===null){if(!p)throw Error(t(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(t(317));p[Pi]=i}else Ns(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Sn(i),p=!1}else xi!==null&&(Du(xi),xi=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(jt.current&1)!==0?rn===0&&(rn=3):Iu())),i.updateQueue!==null&&(i.flags|=4),Sn(i),null);case 4:return Fs(),Su(n,i),n===null&&Na(i.stateNode.containerInfo),Sn(i),null;case 10:return qc(i.type._context),Sn(i),null;case 17:return Ln(i.type)&&Io(),Sn(i),null;case 19:if(Ht(jt),p=i.memoizedState,p===null)return Sn(i),null;if(c=(i.flags&128)!==0,b=p.rendering,b===null)if(c)Va(p,!1);else{if(rn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(b=Xo(n),b!==null){for(i.flags|=128,Va(p,!1),c=b.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)p=a,n=c,p.flags&=14680066,b=p.alternate,b===null?(p.childLanes=0,p.lanes=n,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=b.childLanes,p.lanes=b.lanes,p.child=b.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=b.memoizedProps,p.memoizedState=b.memoizedState,p.updateQueue=b.updateQueue,p.type=b.type,n=b.dependencies,p.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ot(jt,jt.current&1|2),i.child}n=n.sibling}p.tail!==null&&Me()>Bs&&(i.flags|=128,c=!0,Va(p,!1),i.lanes=4194304)}else{if(!c)if(n=Xo(b),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Va(p,!0),p.tail===null&&p.tailMode==="hidden"&&!b.alternate&&!Vt)return Sn(i),null}else 2*Me()-p.renderingStartTime>Bs&&a!==1073741824&&(i.flags|=128,c=!0,Va(p,!1),i.lanes=4194304);p.isBackwards?(b.sibling=i.child,i.child=b):(a=p.last,a!==null?a.sibling=b:i.child=b,p.last=b)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=Me(),i.sibling=null,a=jt.current,Ot(jt,c?a&1|2:a&1),i):(Sn(i),null);case 22:case 23:return Fu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Wn&1073741824)!==0&&(Sn(i),i.subtreeFlags&6&&(i.flags|=8192)):Sn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function s_(n,i){switch(Gc(i),i.tag){case 1:return Ln(i.type)&&Io(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Fs(),Ht(Dn),Ht(vn),nu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return eu(i),null;case 13:if(Ht(jt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ns()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ht(jt),null;case 4:return Fs(),null;case 10:return qc(i.type._context),null;case 22:case 23:return Fu(),null;case 24:return null;default:return null}}var tl=!1,Mn=!1,a_=typeof WeakSet=="function"?WeakSet:Set,ze=null;function Us(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){$t(n,i,c)}else a.current=null}function Mu(n,i,a){try{a()}catch(c){$t(n,i,c)}}var Gp=!1;function o_(n,i){if(Fc=So,n=Sh(),Tc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var f=c.anchorOffset,p=c.focusNode;c=c.focusOffset;try{a.nodeType,p.nodeType}catch{a=null;break e}var b=0,U=-1,G=-1,ae=0,ye=0,we=n,_e=null;t:for(;;){for(var ke;we!==a||f!==0&&we.nodeType!==3||(U=b+f),we!==p||c!==0&&we.nodeType!==3||(G=b+c),we.nodeType===3&&(b+=we.nodeValue.length),(ke=we.firstChild)!==null;)_e=we,we=ke;for(;;){if(we===n)break t;if(_e===a&&++ae===f&&(U=b),_e===p&&++ye===c&&(G=b),(ke=we.nextSibling)!==null)break;we=_e,_e=we.parentNode}we=ke}a=U===-1||G===-1?null:{start:U,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(Ic={focusedElem:n,selectionRange:a},So=!1,ze=i;ze!==null;)if(i=ze,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,ze=n;else for(;ze!==null;){i=ze;try{var Ve=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ve!==null){var We=Ve.memoizedProps,Zt=Ve.memoizedState,Q=i.stateNode,j=Q.getSnapshotBeforeUpdate(i.elementType===i.type?We:_i(i.type,We),Zt);Q.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var te=i.stateNode.containerInfo;te.nodeType===1?te.textContent="":te.nodeType===9&&te.documentElement&&te.removeChild(te.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){$t(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,ze=n;break}ze=i.return}return Ve=Gp,Gp=!1,Ve}function Ga(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var p=f.destroy;f.destroy=void 0,p!==void 0&&Mu(i,a,p)}f=f.next}while(f!==c)}}function nl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Eu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function jp(n){var i=n.alternate;i!==null&&(n.alternate=null,jp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Pi],delete i[Da],delete i[Oc],delete i[Gx],delete i[jx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Wp(n){return n.tag===5||n.tag===3||n.tag===4}function Xp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Wp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function wu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Lo));else if(c!==4&&(n=n.child,n!==null))for(wu(n,i,a),n=n.sibling;n!==null;)wu(n,i,a),n=n.sibling}function bu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(bu(n,i,a),n=n.sibling;n!==null;)bu(n,i,a),n=n.sibling}var hn=null,vi=!1;function Sr(n,i,a){for(a=a.child;a!==null;)Yp(n,i,a),a=a.sibling}function Yp(n,i,a){if(wt&&typeof wt.onCommitFiberUnmount=="function")try{wt.onCommitFiberUnmount(Dt,a)}catch{}switch(a.tag){case 5:Mn||Us(a,i);case 6:var c=hn,f=vi;hn=null,Sr(n,i,a),hn=c,vi=f,hn!==null&&(vi?(n=hn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):hn.removeChild(a.stateNode));break;case 18:hn!==null&&(vi?(n=hn,a=a.stateNode,n.nodeType===8?Bc(n.parentNode,a):n.nodeType===1&&Bc(n,a),Sa(n)):Bc(hn,a.stateNode));break;case 4:c=hn,f=vi,hn=a.stateNode.containerInfo,vi=!0,Sr(n,i,a),hn=c,vi=f;break;case 0:case 11:case 14:case 15:if(!Mn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var p=f,b=p.destroy;p=p.tag,b!==void 0&&((p&2)!==0||(p&4)!==0)&&Mu(a,i,b),f=f.next}while(f!==c)}Sr(n,i,a);break;case 1:if(!Mn&&(Us(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(U){$t(a,i,U)}Sr(n,i,a);break;case 21:Sr(n,i,a);break;case 22:a.mode&1?(Mn=(c=Mn)||a.memoizedState!==null,Sr(n,i,a),Mn=c):Sr(n,i,a);break;default:Sr(n,i,a)}}function $p(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new a_),i.forEach(function(c){var f=g_.bind(null,n,c);a.has(c)||(a.add(c),c.then(f,f))})}}function yi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var f=a[c];try{var p=n,b=i,U=b;e:for(;U!==null;){switch(U.tag){case 5:hn=U.stateNode,vi=!1;break e;case 3:hn=U.stateNode.containerInfo,vi=!0;break e;case 4:hn=U.stateNode.containerInfo,vi=!0;break e}U=U.return}if(hn===null)throw Error(t(160));Yp(p,b,f),hn=null,vi=!1;var G=f.alternate;G!==null&&(G.return=null),f.return=null}catch(ae){$t(f,i,ae)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)qp(i,n),i=i.sibling}function qp(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(yi(i,n),Fi(n),c&4){try{Ga(3,n,n.return),nl(3,n)}catch(We){$t(n,n.return,We)}try{Ga(5,n,n.return)}catch(We){$t(n,n.return,We)}}break;case 1:yi(i,n),Fi(n),c&512&&a!==null&&Us(a,a.return);break;case 5:if(yi(i,n),Fi(n),c&512&&a!==null&&Us(a,a.return),n.flags&32){var f=n.stateNode;try{lt(f,"")}catch(We){$t(n,n.return,We)}}if(c&4&&(f=n.stateNode,f!=null)){var p=n.memoizedProps,b=a!==null?a.memoizedProps:p,U=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{U==="input"&&p.type==="radio"&&p.name!=null&&dt(f,p),nt(U,b);var ae=nt(U,p);for(b=0;b<G.length;b+=2){var ye=G[b],we=G[b+1];ye==="style"?Je(f,we):ye==="dangerouslySetInnerHTML"?Fe(f,we):ye==="children"?lt(f,we):D(f,ye,we,ae)}switch(U){case"input":ot(f,p);break;case"textarea":de(f,p);break;case"select":var _e=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!p.multiple;var ke=p.value;ke!=null?C(f,!!p.multiple,ke,!1):_e!==!!p.multiple&&(p.defaultValue!=null?C(f,!!p.multiple,p.defaultValue,!0):C(f,!!p.multiple,p.multiple?[]:"",!1))}f[Da]=p}catch(We){$t(n,n.return,We)}}break;case 6:if(yi(i,n),Fi(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,p=n.memoizedProps;try{f.nodeValue=p}catch(We){$t(n,n.return,We)}}break;case 3:if(yi(i,n),Fi(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Sa(i.containerInfo)}catch(We){$t(n,n.return,We)}break;case 4:yi(i,n),Fi(n);break;case 13:yi(i,n),Fi(n),f=n.child,f.flags&8192&&(p=f.memoizedState!==null,f.stateNode.isHidden=p,!p||f.alternate!==null&&f.alternate.memoizedState!==null||(Cu=Me())),c&4&&$p(n);break;case 22:if(ye=a!==null&&a.memoizedState!==null,n.mode&1?(Mn=(ae=Mn)||ye,yi(i,n),Mn=ae):yi(i,n),Fi(n),c&8192){if(ae=n.memoizedState!==null,(n.stateNode.isHidden=ae)&&!ye&&(n.mode&1)!==0)for(ze=n,ye=n.child;ye!==null;){for(we=ze=ye;ze!==null;){switch(_e=ze,ke=_e.child,_e.tag){case 0:case 11:case 14:case 15:Ga(4,_e,_e.return);break;case 1:Us(_e,_e.return);var Ve=_e.stateNode;if(typeof Ve.componentWillUnmount=="function"){c=_e,a=_e.return;try{i=c,Ve.props=i.memoizedProps,Ve.state=i.memoizedState,Ve.componentWillUnmount()}catch(We){$t(c,a,We)}}break;case 5:Us(_e,_e.return);break;case 22:if(_e.memoizedState!==null){Qp(we);continue}}ke!==null?(ke.return=_e,ze=ke):Qp(we)}ye=ye.sibling}e:for(ye=null,we=n;;){if(we.tag===5){if(ye===null){ye=we;try{f=we.stateNode,ae?(p=f.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(U=we.stateNode,G=we.memoizedProps.style,b=G!=null&&G.hasOwnProperty("display")?G.display:null,U.style.display=Ye("display",b))}catch(We){$t(n,n.return,We)}}}else if(we.tag===6){if(ye===null)try{we.stateNode.nodeValue=ae?"":we.memoizedProps}catch(We){$t(n,n.return,We)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===n)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===n)break e;for(;we.sibling===null;){if(we.return===null||we.return===n)break e;ye===we&&(ye=null),we=we.return}ye===we&&(ye=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:yi(i,n),Fi(n),c&4&&$p(n);break;case 21:break;default:yi(i,n),Fi(n)}}function Fi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Wp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(lt(f,""),c.flags&=-33);var p=Xp(n);bu(n,p,f);break;case 3:case 4:var b=c.stateNode.containerInfo,U=Xp(n);wu(n,U,b);break;default:throw Error(t(161))}}catch(G){$t(n,n.return,G)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function l_(n,i,a){ze=n,Kp(n)}function Kp(n,i,a){for(var c=(n.mode&1)!==0;ze!==null;){var f=ze,p=f.child;if(f.tag===22&&c){var b=f.memoizedState!==null||tl;if(!b){var U=f.alternate,G=U!==null&&U.memoizedState!==null||Mn;U=tl;var ae=Mn;if(tl=b,(Mn=G)&&!ae)for(ze=f;ze!==null;)b=ze,G=b.child,b.tag===22&&b.memoizedState!==null?Jp(f):G!==null?(G.return=b,ze=G):Jp(f);for(;p!==null;)ze=p,Kp(p),p=p.sibling;ze=f,tl=U,Mn=ae}Zp(n)}else(f.subtreeFlags&8772)!==0&&p!==null?(p.return=f,ze=p):Zp(n)}}function Zp(n){for(;ze!==null;){var i=ze;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Mn||nl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Mn)if(a===null)c.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:_i(i.type,a.memoizedProps);c.componentDidUpdate(f,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&Qh(i,p,c);break;case 3:var b=i.updateQueue;if(b!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Qh(i,b,a)}break;case 5:var U=i.stateNode;if(a===null&&i.flags&4){a=U;var G=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&a.focus();break;case"img":G.src&&(a.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ae=i.alternate;if(ae!==null){var ye=ae.memoizedState;if(ye!==null){var we=ye.dehydrated;we!==null&&Sa(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Mn||i.flags&512&&Eu(i)}catch(_e){$t(i,i.return,_e)}}if(i===n){ze=null;break}if(a=i.sibling,a!==null){a.return=i.return,ze=a;break}ze=i.return}}function Qp(n){for(;ze!==null;){var i=ze;if(i===n){ze=null;break}var a=i.sibling;if(a!==null){a.return=i.return,ze=a;break}ze=i.return}}function Jp(n){for(;ze!==null;){var i=ze;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{nl(4,i)}catch(G){$t(i,a,G)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(G){$t(i,f,G)}}var p=i.return;try{Eu(i)}catch(G){$t(i,p,G)}break;case 5:var b=i.return;try{Eu(i)}catch(G){$t(i,b,G)}}}catch(G){$t(i,i.return,G)}if(i===n){ze=null;break}var U=i.sibling;if(U!==null){U.return=i.return,ze=U;break}ze=i.return}}var c_=Math.ceil,il=R.ReactCurrentDispatcher,Tu=R.ReactCurrentOwner,si=R.ReactCurrentBatchConfig,At=0,un=null,Qt=null,pn=0,Wn=0,ks=gr(0),rn=0,ja=null,$r=0,rl=0,Au=0,Wa=null,In=null,Cu=0,Bs=1/0,$i=null,sl=!1,Ru=null,Mr=null,al=!1,Er=null,ol=0,Xa=0,Nu=null,ll=-1,cl=0;function Rn(){return(At&6)!==0?Me():ll!==-1?ll:ll=Me()}function wr(n){return(n.mode&1)===0?1:(At&2)!==0&&pn!==0?pn&-pn:Xx.transition!==null?(cl===0&&(cl=An()),cl):(n=Ft,n!==0||(n=window.event,n=n===void 0?16:th(n.type)),n)}function Si(n,i,a,c){if(50<Xa)throw Xa=0,Nu=null,Error(t(185));Pn(n,a,c),((At&2)===0||n!==un)&&(n===un&&((At&2)===0&&(rl|=a),rn===4&&br(n,pn)),Un(n,c),a===1&&At===0&&(i.mode&1)===0&&(Bs=Me()+500,ko&&_r()))}function Un(n,i){var a=n.callbackNode;Jn(n,i);var c=Ni(n,n===un?pn:0);if(c===0)a!==null&&ne(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&ne(a),i===1)n.tag===0?Wx(tm.bind(null,n)):zh(tm.bind(null,n)),Hx(function(){(At&6)===0&&_r()}),a=null;else{switch(Yf(c)){case 1:a=He;break;case 4:a=st;break;case 16:a=ct;break;case 536870912:a=Tt;break;default:a=ct}a=cm(a,em.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function em(n,i){if(ll=-1,cl=0,(At&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Os()&&n.callbackNode!==a)return null;var c=Ni(n,n===un?pn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=ul(n,c);else{i=c;var f=At;At|=2;var p=im();(un!==n||pn!==i)&&($i=null,Bs=Me()+500,Kr(n,i));do try{f_();break}catch(U){nm(n,U)}while(!0);$c(),il.current=p,At=f,Qt!==null?i=0:(un=null,pn=0,i=rn)}if(i!==0){if(i===2&&(f=zi(n),f!==0&&(c=f,i=Pu(n,f))),i===1)throw a=ja,Kr(n,0),br(n,c),Un(n,Me()),a;if(i===6)br(n,c);else{if(f=n.current.alternate,(c&30)===0&&!u_(f)&&(i=ul(n,c),i===2&&(p=zi(n),p!==0&&(c=p,i=Pu(n,p))),i===1))throw a=ja,Kr(n,0),br(n,c),Un(n,Me()),a;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Zr(n,In,$i);break;case 3:if(br(n,c),(c&130023424)===c&&(i=Cu+500-Me(),10<i)){if(Ni(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){Rn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=kc(Zr.bind(null,n,In,$i),i);break}Zr(n,In,$i);break;case 4:if(br(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var b=31-ht(c);p=1<<b,b=i[b],b>f&&(f=b),c&=~p}if(c=f,c=Me()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*c_(c/1960))-c,10<c){n.timeoutHandle=kc(Zr.bind(null,n,In,$i),c);break}Zr(n,In,$i);break;case 5:Zr(n,In,$i);break;default:throw Error(t(329))}}}return Un(n,Me()),n.callbackNode===a?em.bind(null,n):null}function Pu(n,i){var a=Wa;return n.current.memoizedState.isDehydrated&&(Kr(n,i).flags|=256),n=ul(n,i),n!==2&&(i=In,In=a,i!==null&&Du(i)),n}function Du(n){In===null?In=n:In.push.apply(In,n)}function u_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var f=a[c],p=f.getSnapshot;f=f.value;try{if(!gi(p(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function br(n,i){for(i&=~Au,i&=~rl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ht(i),c=1<<a;n[a]=-1,i&=~c}}function tm(n){if((At&6)!==0)throw Error(t(327));Os();var i=Ni(n,0);if((i&1)===0)return Un(n,Me()),null;var a=ul(n,i);if(n.tag!==0&&a===2){var c=zi(n);c!==0&&(i=c,a=Pu(n,c))}if(a===1)throw a=ja,Kr(n,0),br(n,i),Un(n,Me()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Zr(n,In,$i),Un(n,Me()),null}function Lu(n,i){var a=At;At|=1;try{return n(i)}finally{At=a,At===0&&(Bs=Me()+500,ko&&_r())}}function qr(n){Er!==null&&Er.tag===0&&(At&6)===0&&Os();var i=At;At|=1;var a=si.transition,c=Ft;try{if(si.transition=null,Ft=1,n)return n()}finally{Ft=c,si.transition=a,At=i,(At&6)===0&&_r()}}function Fu(){Wn=ks.current,Ht(ks)}function Kr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,zx(a)),Qt!==null)for(a=Qt.return;a!==null;){var c=a;switch(Gc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Io();break;case 3:Fs(),Ht(Dn),Ht(vn),nu();break;case 5:eu(c);break;case 4:Fs();break;case 13:Ht(jt);break;case 19:Ht(jt);break;case 10:qc(c.type._context);break;case 22:case 23:Fu()}a=a.return}if(un=n,Qt=n=Tr(n.current,null),pn=Wn=i,rn=0,ja=null,Au=rl=$r=0,In=Wa=null,Wr!==null){for(i=0;i<Wr.length;i++)if(a=Wr[i],c=a.interleaved,c!==null){a.interleaved=null;var f=c.next,p=a.pending;if(p!==null){var b=p.next;p.next=f,c.next=b}a.pending=c}Wr=null}return n}function nm(n,i){do{var a=Qt;try{if($c(),Yo.current=Zo,$o){for(var c=Wt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}$o=!1}if(Yr=0,cn=nn=Wt=null,Ba=!1,Oa=0,Tu.current=null,a===null||a.return===null){rn=1,ja=i,Qt=null;break}e:{var p=n,b=a.return,U=a,G=i;if(i=pn,U.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var ae=G,ye=U,we=ye.tag;if((ye.mode&1)===0&&(we===0||we===11||we===15)){var _e=ye.alternate;_e?(ye.updateQueue=_e.updateQueue,ye.memoizedState=_e.memoizedState,ye.lanes=_e.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var ke=Ap(b);if(ke!==null){ke.flags&=-257,Cp(ke,b,U,p,i),ke.mode&1&&Tp(p,ae,i),i=ke,G=ae;var Ve=i.updateQueue;if(Ve===null){var We=new Set;We.add(G),i.updateQueue=We}else Ve.add(G);break e}else{if((i&1)===0){Tp(p,ae,i),Iu();break e}G=Error(t(426))}}else if(Vt&&U.mode&1){var Zt=Ap(b);if(Zt!==null){(Zt.flags&65536)===0&&(Zt.flags|=256),Cp(Zt,b,U,p,i),Xc(Is(G,U));break e}}p=G=Is(G,U),rn!==4&&(rn=2),Wa===null?Wa=[p]:Wa.push(p),p=b;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var Q=wp(p,G,i);Zh(p,Q);break e;case 1:U=G;var j=p.type,te=p.stateNode;if((p.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||te!==null&&typeof te.componentDidCatch=="function"&&(Mr===null||!Mr.has(te)))){p.flags|=65536,i&=-i,p.lanes|=i;var Ae=bp(p,U,i);Zh(p,Ae);break e}}p=p.return}while(p!==null)}sm(a)}catch(qe){i=qe,Qt===a&&a!==null&&(Qt=a=a.return);continue}break}while(!0)}function im(){var n=il.current;return il.current=Zo,n===null?Zo:n}function Iu(){(rn===0||rn===3||rn===2)&&(rn=4),un===null||($r&268435455)===0&&(rl&268435455)===0||br(un,pn)}function ul(n,i){var a=At;At|=2;var c=im();(un!==n||pn!==i)&&($i=null,Kr(n,i));do try{d_();break}catch(f){nm(n,f)}while(!0);if($c(),At=a,il.current=c,Qt!==null)throw Error(t(261));return un=null,pn=0,rn}function d_(){for(;Qt!==null;)rm(Qt)}function f_(){for(;Qt!==null&&!q();)rm(Qt)}function rm(n){var i=lm(n.alternate,n,Wn);n.memoizedProps=n.pendingProps,i===null?sm(n):Qt=i,Tu.current=null}function sm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=r_(a,i,Wn),a!==null){Qt=a;return}}else{if(a=s_(a,i),a!==null){a.flags&=32767,Qt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{rn=6,Qt=null;return}}if(i=i.sibling,i!==null){Qt=i;return}Qt=i=n}while(i!==null);rn===0&&(rn=5)}function Zr(n,i,a){var c=Ft,f=si.transition;try{si.transition=null,Ft=1,h_(n,i,a,c)}finally{si.transition=f,Ft=c}return null}function h_(n,i,a,c){do Os();while(Er!==null);if((At&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var p=a.lanes|a.childLanes;if(_o(n,p),n===un&&(Qt=un=null,pn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||al||(al=!0,cm(ct,function(){return Os(),null})),p=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||p){p=si.transition,si.transition=null;var b=Ft;Ft=1;var U=At;At|=4,Tu.current=null,o_(n,a),qp(a,n),Lx(Ic),So=!!Fc,Ic=Fc=null,n.current=a,l_(a),Ee(),At=U,Ft=b,si.transition=p}else n.current=a;if(al&&(al=!1,Er=n,ol=f),p=n.pendingLanes,p===0&&(Mr=null),xn(a.stateNode),Un(n,Me()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],c(f.value,{componentStack:f.stack,digest:f.digest});if(sl)throw sl=!1,n=Ru,Ru=null,n;return(ol&1)!==0&&n.tag!==0&&Os(),p=n.pendingLanes,(p&1)!==0?n===Nu?Xa++:(Xa=0,Nu=n):Xa=0,_r(),null}function Os(){if(Er!==null){var n=Yf(ol),i=si.transition,a=Ft;try{if(si.transition=null,Ft=16>n?16:n,Er===null)var c=!1;else{if(n=Er,Er=null,ol=0,(At&6)!==0)throw Error(t(331));var f=At;for(At|=4,ze=n.current;ze!==null;){var p=ze,b=p.child;if((ze.flags&16)!==0){var U=p.deletions;if(U!==null){for(var G=0;G<U.length;G++){var ae=U[G];for(ze=ae;ze!==null;){var ye=ze;switch(ye.tag){case 0:case 11:case 15:Ga(8,ye,p)}var we=ye.child;if(we!==null)we.return=ye,ze=we;else for(;ze!==null;){ye=ze;var _e=ye.sibling,ke=ye.return;if(jp(ye),ye===ae){ze=null;break}if(_e!==null){_e.return=ke,ze=_e;break}ze=ke}}}var Ve=p.alternate;if(Ve!==null){var We=Ve.child;if(We!==null){Ve.child=null;do{var Zt=We.sibling;We.sibling=null,We=Zt}while(We!==null)}}ze=p}}if((p.subtreeFlags&2064)!==0&&b!==null)b.return=p,ze=b;else e:for(;ze!==null;){if(p=ze,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:Ga(9,p,p.return)}var Q=p.sibling;if(Q!==null){Q.return=p.return,ze=Q;break e}ze=p.return}}var j=n.current;for(ze=j;ze!==null;){b=ze;var te=b.child;if((b.subtreeFlags&2064)!==0&&te!==null)te.return=b,ze=te;else e:for(b=j;ze!==null;){if(U=ze,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:nl(9,U)}}catch(qe){$t(U,U.return,qe)}if(U===b){ze=null;break e}var Ae=U.sibling;if(Ae!==null){Ae.return=U.return,ze=Ae;break e}ze=U.return}}if(At=f,_r(),wt&&typeof wt.onPostCommitFiberRoot=="function")try{wt.onPostCommitFiberRoot(Dt,n)}catch{}c=!0}return c}finally{Ft=a,si.transition=i}}return!1}function am(n,i,a){i=Is(a,i),i=wp(n,i,1),n=yr(n,i,1),i=Rn(),n!==null&&(Pn(n,1,i),Un(n,i))}function $t(n,i,a){if(n.tag===3)am(n,n,a);else for(;i!==null;){if(i.tag===3){am(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Mr===null||!Mr.has(c))){n=Is(a,n),n=bp(i,n,1),i=yr(i,n,1),n=Rn(),i!==null&&(Pn(i,1,n),Un(i,n));break}}i=i.return}}function p_(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Rn(),n.pingedLanes|=n.suspendedLanes&a,un===n&&(pn&a)===a&&(rn===4||rn===3&&(pn&130023424)===pn&&500>Me()-Cu?Kr(n,0):Au|=a),Un(n,i)}function om(n,i){i===0&&((n.mode&1)===0?i=1:(i=mi,mi<<=1,(mi&130023424)===0&&(mi=4194304)));var a=Rn();n=Wi(n,i),n!==null&&(Pn(n,i,a),Un(n,a))}function m_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),om(n,a)}function g_(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),om(n,a)}var lm;lm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Dn.current)Fn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Fn=!1,i_(n,i,a);Fn=(n.flags&131072)!==0}else Fn=!1,Vt&&(i.flags&1048576)!==0&&Hh(i,Oo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;el(n,i),n=i.pendingProps;var f=As(i,vn.current);Ls(i,a),f=su(null,i,c,n,f,a);var p=au();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Ln(c)?(p=!0,Uo(i)):p=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Qc(i),f.updater=Qo,i.stateNode=f,f._reactInternals=i,fu(i,c,n,a),i=gu(null,i,c,!0,p,a)):(i.tag=0,Vt&&p&&Vc(i),Cn(null,i,f,a),i=i.child),i;case 16:c=i.elementType;e:{switch(el(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=__(c),n=_i(c,n),f){case 0:i=mu(null,i,c,n,a);break e;case 1:i=Fp(null,i,c,n,a);break e;case 11:i=Rp(null,i,c,n,a);break e;case 14:i=Np(null,i,c,_i(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),mu(n,i,c,f,a);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),Fp(n,i,c,f,a);case 3:e:{if(Ip(i),n===null)throw Error(t(387));c=i.pendingProps,p=i.memoizedState,f=p.element,Kh(n,i),Wo(i,c,null,a);var b=i.memoizedState;if(c=b.element,p.isDehydrated)if(p={element:c,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){f=Is(Error(t(423)),i),i=Up(n,i,c,a,f);break e}else if(c!==f){f=Is(Error(t(424)),i),i=Up(n,i,c,a,f);break e}else for(jn=mr(i.stateNode.containerInfo.firstChild),Gn=i,Vt=!0,xi=null,a=$h(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ns(),c===f){i=Yi(n,i,a);break e}Cn(n,i,c,a)}i=i.child}return i;case 5:return Jh(i),n===null&&Wc(i),c=i.type,f=i.pendingProps,p=n!==null?n.memoizedProps:null,b=f.children,Uc(c,f)?b=null:p!==null&&Uc(c,p)&&(i.flags|=32),Lp(n,i),Cn(n,i,b,a),i.child;case 6:return n===null&&Wc(i),null;case 13:return kp(n,i,a);case 4:return Jc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ps(i,null,c,a):Cn(n,i,c,a),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),Rp(n,i,c,f,a);case 7:return Cn(n,i,i.pendingProps,a),i.child;case 8:return Cn(n,i,i.pendingProps.children,a),i.child;case 12:return Cn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,p=i.memoizedProps,b=f.value,Ot(Vo,c._currentValue),c._currentValue=b,p!==null)if(gi(p.value,b)){if(p.children===f.children&&!Dn.current){i=Yi(n,i,a);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var U=p.dependencies;if(U!==null){b=p.child;for(var G=U.firstContext;G!==null;){if(G.context===c){if(p.tag===1){G=Xi(-1,a&-a),G.tag=2;var ae=p.updateQueue;if(ae!==null){ae=ae.shared;var ye=ae.pending;ye===null?G.next=G:(G.next=ye.next,ye.next=G),ae.pending=G}}p.lanes|=a,G=p.alternate,G!==null&&(G.lanes|=a),Kc(p.return,a,i),U.lanes|=a;break}G=G.next}}else if(p.tag===10)b=p.type===i.type?null:p.child;else if(p.tag===18){if(b=p.return,b===null)throw Error(t(341));b.lanes|=a,U=b.alternate,U!==null&&(U.lanes|=a),Kc(b,a,i),b=p.sibling}else b=p.child;if(b!==null)b.return=p;else for(b=p;b!==null;){if(b===i){b=null;break}if(p=b.sibling,p!==null){p.return=b.return,b=p;break}b=b.return}p=b}Cn(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,Ls(i,a),f=ii(f),c=c(f),i.flags|=1,Cn(n,i,c,a),i.child;case 14:return c=i.type,f=_i(c,i.pendingProps),f=_i(c.type,f),Np(n,i,c,f,a);case 15:return Pp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),el(n,i),i.tag=1,Ln(c)?(n=!0,Uo(i)):n=!1,Ls(i,a),Mp(i,c,f),fu(i,c,f,a),gu(null,i,c,!0,n,a);case 19:return Op(n,i,a);case 22:return Dp(n,i,a)}throw Error(t(156,i.tag))};function cm(n,i){return $(n,i)}function x_(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(n,i,a,c){return new x_(n,i,a,c)}function Uu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function __(n){if(typeof n=="function")return Uu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===re)return 11;if(n===le)return 14}return 2}function Tr(n,i){var a=n.alternate;return a===null?(a=ai(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function dl(n,i,a,c,f,p){var b=2;if(c=n,typeof n=="function")Uu(n)&&(b=1);else if(typeof n=="string")b=5;else e:switch(n){case I:return Qr(a.children,f,p,i);case B:b=8,f|=8;break;case P:return n=ai(12,a,i,f|2),n.elementType=P,n.lanes=p,n;case K:return n=ai(13,a,i,f),n.elementType=K,n.lanes=p,n;case se:return n=ai(19,a,i,f),n.elementType=se,n.lanes=p,n;case fe:return fl(a,f,p,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case N:b=10;break e;case H:b=9;break e;case re:b=11;break e;case le:b=14;break e;case Z:b=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ai(b,a,i,f),i.elementType=n,i.type=c,i.lanes=p,i}function Qr(n,i,a,c){return n=ai(7,n,c,i),n.lanes=a,n}function fl(n,i,a,c){return n=ai(22,n,c,i),n.elementType=fe,n.lanes=a,n.stateNode={isHidden:!1},n}function ku(n,i,a){return n=ai(6,n,null,i),n.lanes=a,n}function Bu(n,i,a){return i=ai(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function v_(n,i,a,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ei(0),this.expirationTimes=ei(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ei(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Ou(n,i,a,c,f,p,b,U,G){return n=new v_(n,i,a,U,G),i===1?(i=1,p===!0&&(i|=8)):i=0,p=ai(3,null,null,i),n.current=p,p.stateNode=n,p.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Qc(p),n}function y_(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:F,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function um(n){if(!n)return xr;n=n._reactInternals;e:{if(Qn(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Ln(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Ln(a))return Bh(n,a,i)}return i}function dm(n,i,a,c,f,p,b,U,G){return n=Ou(a,c,!0,n,f,p,b,U,G),n.context=um(null),a=n.current,c=Rn(),f=wr(a),p=Xi(c,f),p.callback=i??null,yr(a,p,f),n.current.lanes=f,Pn(n,f,c),Un(n,c),n}function hl(n,i,a,c){var f=i.current,p=Rn(),b=wr(f);return a=um(a),i.context===null?i.context=a:i.pendingContext=a,i=Xi(p,b),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=yr(f,i,b),n!==null&&(Si(n,f,b,p),jo(n,f,b)),b}function pl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function fm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function zu(n,i){fm(n,i),(n=n.alternate)&&fm(n,i)}function S_(){return null}var hm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Hu(n){this._internalRoot=n}ml.prototype.render=Hu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));hl(n,i,null,null)},ml.prototype.unmount=Hu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;qr(function(){hl(null,n,null,null)}),i[Hi]=null}};function ml(n){this._internalRoot=n}ml.prototype.unstable_scheduleHydration=function(n){if(n){var i=Kf();n={blockedOn:null,target:n,priority:i};for(var a=0;a<fr.length&&i!==0&&i<fr[a].priority;a++);fr.splice(a,0,n),a===0&&Jf(n)}};function Vu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function gl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function pm(){}function M_(n,i,a,c,f){if(f){if(typeof c=="function"){var p=c;c=function(){var ae=pl(b);p.call(ae)}}var b=dm(i,c,n,0,null,!1,!1,"",pm);return n._reactRootContainer=b,n[Hi]=b.current,Na(n.nodeType===8?n.parentNode:n),qr(),b}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var U=c;c=function(){var ae=pl(G);U.call(ae)}}var G=Ou(n,0,!1,null,null,!1,!1,"",pm);return n._reactRootContainer=G,n[Hi]=G.current,Na(n.nodeType===8?n.parentNode:n),qr(function(){hl(i,G,a,c)}),G}function xl(n,i,a,c,f){var p=a._reactRootContainer;if(p){var b=p;if(typeof f=="function"){var U=f;f=function(){var G=pl(b);U.call(G)}}hl(i,b,n,f)}else b=M_(a,i,n,f,c);return pl(b)}$f=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=tn(i.pendingLanes);a!==0&&(fc(i,a|1),Un(i,Me()),(At&6)===0&&(Bs=Me()+500,_r()))}break;case 13:qr(function(){var c=Wi(n,1);if(c!==null){var f=Rn();Si(c,n,1,f)}}),zu(n,1)}},hc=function(n){if(n.tag===13){var i=Wi(n,134217728);if(i!==null){var a=Rn();Si(i,n,134217728,a)}zu(n,134217728)}},qf=function(n){if(n.tag===13){var i=wr(n),a=Wi(n,i);if(a!==null){var c=Rn();Si(a,n,i,c)}zu(n,i)}},Kf=function(){return Ft},Zf=function(n,i){var a=Ft;try{return Ft=n,i()}finally{Ft=a}},Re=function(n,i,a){switch(i){case"input":if(ot(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var f=Fo(c);if(!f)throw Error(t(90));gt(c),ot(c,f)}}}break;case"textarea":de(n,a);break;case"select":i=a.value,i!=null&&C(n,!!a.multiple,i,!1)}},Lt=Lu,Yt=qr;var E_={usingClientEntryPoint:!1,Events:[La,bs,Fo,De,rt,Lu]},Ya={findFiberByHostInstance:Hr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},w_={bundleType:Ya.bundleType,version:Ya.version,rendererPackageName:Ya.rendererPackageName,rendererConfig:Ya.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=A(n),n===null?null:n.stateNode},findFiberByHostInstance:Ya.findFiberByHostInstance||S_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _l=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_l.isDisabled&&_l.supportsFiber)try{Dt=_l.inject(w_),wt=_l}catch{}}return kn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=E_,kn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Vu(i))throw Error(t(200));return y_(n,i,null,a)},kn.createRoot=function(n,i){if(!Vu(n))throw Error(t(299));var a=!1,c="",f=hm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Ou(n,1,!1,null,null,a,!1,c,f),n[Hi]=i.current,Na(n.nodeType===8?n.parentNode:n),new Hu(i)},kn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=A(i),n=n===null?null:n.stateNode,n},kn.flushSync=function(n){return qr(n)},kn.hydrate=function(n,i,a){if(!gl(i))throw Error(t(200));return xl(null,n,i,!0,a)},kn.hydrateRoot=function(n,i,a){if(!Vu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,f=!1,p="",b=hm;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(p=a.identifierPrefix),a.onRecoverableError!==void 0&&(b=a.onRecoverableError)),i=dm(i,null,n,1,a??null,f,!1,p,b),n[Hi]=i.current,Na(n),c)for(n=0;n<c.length;n++)a=c[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new ml(i)},kn.render=function(n,i,a){if(!gl(i))throw Error(t(200));return xl(null,n,i,!1,a)},kn.unmountComponentAtNode=function(n){if(!gl(n))throw Error(t(40));return n._reactRootContainer?(qr(function(){xl(null,null,n,!1,function(){n._reactRootContainer=null,n[Hi]=null})}),!0):!1},kn.unstable_batchedUpdates=Lu,kn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!gl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return xl(n,i,a,!1,c)},kn.version="18.3.1-next-f1338f8080-20240426",kn}var Mm;function D_(){if(Mm)return Wu.exports;Mm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Wu.exports=P_(),Wu.exports}var Em;function L_(){if(Em)return vl;Em=1;var r=D_();return vl.createRoot=r.createRoot,vl.hydrateRoot=r.hydrateRoot,vl}var F_=L_();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I_=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Yg=(...r)=>r.filter((e,t,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var U_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=Te.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:s,className:o="",children:l,iconNode:u,...d},h)=>Te.createElement("svg",{ref:h,...U_,width:e,height:e,stroke:r,strokeWidth:s?Number(t)*24/Number(e):t,className:Yg("lucide",o),...d},[...u.map(([m,x])=>Te.createElement(m,x)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mt=(r,e)=>{const t=Te.forwardRef(({className:s,...o},l)=>Te.createElement(k_,{ref:l,iconNode:e,className:Yg(`lucide-${I_(r)}`,s),...o}));return t.displayName=`${r}`,t};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ef=mt("ArrowDownLeft",[["path",{d:"M17 7 7 17",key:"15tmo1"}],["path",{d:"M17 17H7V7",key:"1org7z"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $u=mt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wf=mt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B_=mt("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O_=mt("BellRing",[["path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",key:"1qo2s2"}],["path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0",key:"qgo35s"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8",key:"tap9e0"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6",key:"5bb3ad"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z_=mt("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=mt("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=mt("ChartPie",[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",key:"pzmjnu"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83",key:"k2fpak"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rc=mt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sc=mt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=mt("CirclePlus",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=mt("CircleUserRound",[["path",{d:"M18 20a6 6 0 0 0-12 0",key:"1qehca"}],["circle",{cx:"12",cy:"10",r:"4",key:"1h16sb"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=mt("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=mt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=mt("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=mt("Filter",[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=mt("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=mt("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=mt("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=mt("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ac=mt("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=mt("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=mt("MessageCircleQuestion",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=mt("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=mt("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=mt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=mt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=mt("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bf=mt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $g=mt("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qg=mt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=mt("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const co=mt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=mt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=mt("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=mt("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=mt("UserRound",[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kg=mt("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zg=mt("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=mt("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rd=mt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function It(r){const e=Math.round((r+Number.EPSILON)*100)/100;return Object.is(e,-0)?0:e}function Xe(r){const e=It(r),t=Math.abs(e),s=new Intl.NumberFormat("en-IN",{minimumFractionDigits:Number.isInteger(t)?0:2,maximumFractionDigits:2}).format(t);return e<0?`-₹${s}`:`₹${s}`}const fv=864e5,hv=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function Tf(r){const[e,t,s]=r.split("-").map(Number);return[e,t,s]}function wm(r){const[e,t,s]=Tf(r);return Date.UTC(e,t-1,s)}function $n(r=new Date){const e=r.getFullYear(),t=String(r.getMonth()+1).padStart(2,"0"),s=String(r.getDate()).padStart(2,"0");return`${e}-${t}-${s}`}function ea(r,e){return Math.round((wm(e)-wm(r))/fv)}function uo(r,e){const[t,s,o]=Tf(r),l=new Date(Date.UTC(t,s-1,o+e)),u=l.getUTCFullYear(),d=String(l.getUTCMonth()+1).padStart(2,"0"),h=String(l.getUTCDate()).padStart(2,"0");return`${u}-${d}-${h}`}function pv(r,e=$n()){const t=uo(e,-6);return r>=t&&r<=e}function mv(r,e=$n()){const t=uo(e,-13),s=uo(e,-7);return r>=t&&r<=s}function gv(r,e=$n()){return r.slice(0,7)===e.slice(0,7)}function xv(r){const[e,t,s]=Tf(r),o=new Date(Date.UTC(e,t-1,s)).getUTCDay();return hv[o]}function _v(r,e,t=$n()){const s=[],{goal:o}=r,{goalProgress:l,categoryBreakdown:u,totalSpent:d,thisWeekSpent:h,currentBalance:m,monthlyBudget:x}=e;if(!o||!l)s.push({id:"goal-pace",title:"Set a Savings Goal",severity:"info",message:"Add a target amount and date in Savings Goal to unlock live daily savings pace alerts."});else if(l.isAchieved)s.push({id:"goal-pace",title:"Goal Reached",severity:"success",message:`Goal reached! You've saved ${Xe(l.savedTowardGoal)} toward ${o.title}.`});else if(l.remainingDays<0)s.push({id:"goal-pace",title:"Target Date Passed",severity:"warning",message:`Target date (${o.targetDate}) passed ${Math.abs(l.remainingDays)} day(s) ago — ${Xe(l.amountRemaining)} still needed for ${o.title}.`});else if(l.remainingDays===0)s.push({id:"goal-pace",title:"Target Date Is Today",severity:"warning",message:`Target date is today! You need ${Xe(l.amountRemaining)} today to reach ${o.title}.`});else{const g=It(l.amountRemaining/l.remainingDays);s.push({id:"goal-pace",title:"Daily Savings Pace",severity:"info",message:`Save ${Xe(g)}/day over the next ${l.remainingDays} day(s) to reach your ${Xe(o.targetAmount)} ${o.title} goal.`})}if(d>0&&u.length>0){const g=u[0];s.push({id:"category-week",title:"Category & Weekly Pulse",severity:g.percentage>=45?"warning":"info",message:`${g.category} is ${g.percentage}% of your spending (${Xe(g.amount)}). This week (last 7 days): ${Xe(h)} spent.`})}else s.push({id:"category-week",title:"Weekly Spending Pulse",severity:"info",message:`No expenses logged yet (${Xe(0)} spent this week). Log your first real entry to track category share.`});return m<0?s.push({id:"budget-balance",title:"Balance Deficit",severity:"danger",message:`Balance is in deficit by ${Xe(Math.abs(m))}. Pause non-essential spends or log income received.`}):x?x.usagePercent>100?s.push({id:"budget-balance",title:"Monthly Budget Exceeded",severity:"danger",message:`Monthly budget exceeded (${x.usagePercent}% of ${Xe(x.limit)} used this month).`}):x.usagePercent>=80?s.push({id:"budget-balance",title:"Budget Watch",severity:"warning",message:`Heads up: ${x.usagePercent}% of your ${Xe(x.limit)} monthly budget is used.`}):s.push({id:"budget-balance",title:"Budget Healthy",severity:"success",message:`Budget healthy: ${Xe(x.remaining)} left of your ${Xe(x.limit)} monthly budget.`}):s.push({id:"budget-balance",title:"Set a Monthly Budget",severity:"info",message:"Add a monthly spending limit to track remaining headroom and get budget warnings."}),s}function vv(r,e){const t=r.filter(g=>g.date<=e),s=new Set;let o=null;for(const g of t)(o===null||g.date<o)&&(o=g.date),g.type==="out"&&s.add(g.date);const l=[];for(let g=-6;g<=0;g+=1){const y=uo(e,g),M=s.has(y),w=o===null||y<o?"untracked":M?"spend":"no-spend";l.push({date:y,label:xv(y),hasSpend:M,status:w})}if(o===null)return{currentStreak:0,bestStreak:0,last7Days:l};const u=Array.from(s).sort();if(u.length===0){const g=ea(o,e)+1;return{currentStreak:g,bestStreak:g,last7Days:l}}const d=u[0],h=u[u.length-1],m=Math.max(0,ea(h,e));let x=Math.max(m,Math.max(0,ea(o,d)));for(let g=0;g<u.length-1;g+=1){const y=ea(u[g],u[g+1])-1;y>x&&(x=y)}return{currentStreak:m,bestStreak:x,last7Days:l}}function qu(r,e=$n()){let t=0,s=0,o=0,l=0,u=0;const d=new Map;for(const R of r.entries){if(R.type==="in"){t+=R.amount;continue}s+=R.amount,pv(R.date,e)&&(o+=R.amount),mv(R.date,e)&&(l+=R.amount),gv(R.date,e)&&(u+=R.amount);const z=d.get(R.category);z?(z.amount+=R.amount,z.count+=1):d.set(R.category,{amount:R.amount,count:1})}const h=It(t),m=It(s),x=It(h-m),g=It(o),y=It(l),M=Array.from(d.entries()).map(([R,z])=>{const F=It(z.amount),I=m>0?It(F/m*100):0;return{category:R,amount:F,percentage:I,count:z.count}}).sort((R,z)=>{const F=z.amount-R.amount;return F!==0?F:R.category.localeCompare(z.category)}),w=It(Math.max(0,x)),T=r.goal?(()=>{const R=It(Math.max(0,r.goal.targetAmount-w)),z=r.goal.targetAmount>0?Math.min(100,It(w/r.goal.targetAmount*100)):0,F=w>=r.goal.targetAmount,I=ea(e,r.goal.targetDate),B=!F&&I>0?It(R/I):null;return{savedTowardGoal:w,amountRemaining:R,progressPercent:z,isAchieved:F,remainingDays:I,dailyNeeded:B}})():null,S=It(u),v=r.monthlyBudget?(()=>{const R=r.monthlyBudget.limit,z=It(R-S),F=R>0?It(S/R*100):0,I=F>=100?"over":F>=75?"caution":"on-track";return{limit:R,thisMonthSpent:S,remaining:z,usagePercent:F,status:I}})():null,L=vv(r.entries,e),D=[{id:"first-entry",title:"First Entry",description:"Logged at least 1 money transaction.",unlocked:r.entries.length>=1},{id:"quarter-goal",title:"Quarter Way",description:"Reached 25% of your savings goal.",unlocked:T!==null&&T.progressPercent>=25},{id:"half-goal",title:"Halfway Hero",description:"Reached 50% of your savings goal.",unlocked:T!==null&&T.progressPercent>=50},{id:"goal-crusher",title:"Goal Crusher",description:"Hit 100% of your target savings goal.",unlocked:T!==null&&T.isAchieved},{id:"streak-3",title:"Streak Keeper",description:"Maintained a 3+ day no-spend streak.",unlocked:L.bestStreak>=3},{id:"budget-boss",title:"Budget Boss",description:"Tracked spending this month within your budget limit.",unlocked:v!==null&&S>0&&S<=v.limit}];return{totalReceived:h,totalSpent:m,currentBalance:x,thisWeekSpent:g,previousWeekSpent:y,categoryBreakdown:M,goalProgress:T,monthlyBudget:v,noSpendStreak:L,badges:D}}function yv(r,e,t=$n()){const{thisWeekSpent:s,previousWeekSpent:o,categoryBreakdown:l,goalProgress:u,currentBalance:d,monthlyBudget:h,noSpendStreak:m}=e,x=r.goal,g=x?x.title:"your savings goal",y=It(s-o);let M=null,w;r.entries.length===0?w="No entries logged yet — add your first income or expense to compare weeks.":o===0?(M=null,w=`${Xe(s)} spent this week (${Xe(0)} last week).`):(M=It(y/o*100),y>0?w=`${Xe(s)} spent this week — up ${M}% vs last week (${Xe(o)}).`:y<0?w=`${Xe(s)} spent this week — down ${Math.abs(M)}% vs last week (${Xe(o)}).`:w=`${Xe(s)} spent this week — matching last week (${Xe(o)}).`);const T=r.entries.filter(le=>le.date<=t);let S=null;for(const le of T)(S===null||le.date<S)&&(S=le.date);const v=S===null?1:Math.max(1,ea(S,t)+1),L=T.length===0?0:It(d/v),D=l[0]??null;let R=null,z=0,F=0,I=null,B;if(!D)B="Log your first expense to spot top spending leaks and 20% trim opportunities.";else if(R=D.category,z=D.amount,F=It(D.amount*.2),u!=null&&u.isAchieved)I=null,B=`Goal achieved! Trimming ${D.category} by 20% would keep an extra ${Xe(F)} in reserve.`;else if(u&&L>0&&F>0){const le=Math.min(u.amountRemaining,F);I=Math.max(1,Math.round(le/L)),B=`Trimming ${D.category} by 20% frees ${Xe(F)}, shaving roughly ${I} day(s) off your ${g} timeline.`}else I=null,B=`Trimming ${D.category} by 20% frees ${Xe(F)} toward ${g} once net savings turn positive.`;const P=(u==null?void 0:u.dailyNeeded)??null;let N;if(!x||!u)N=T.length===0?"Set a savings goal and log your first entry to see live daily pace coaching.":`You're averaging ${Xe(L)}/day net — set a savings goal to measure against a target date.`;else if(u.isAchieved)N=`You've already hit your ${Xe(x.targetAmount)} target for ${x.title}!`;else if(L<=0)N=P!==null?`Net savings pace is currently ${Xe(L)}/day; aim for ${Xe(P)}/day to stay on schedule.`:`Net savings pace is currently ${Xe(L)}/day; add income or pause spends to rebuild momentum.`;else if(P!==null)if(L>=P)N=`On track! Your ${Xe(L)}/day net pace beats the ${Xe(P)}/day needed.`;else{const le=It(P-L);N=`Close the gap: your ${Xe(L)}/day pace trails the ${Xe(P)}/day target by ${Xe(le)}/day.`}else N=`You're saving ${Xe(L)}/day overall — update your target date to lock in a fresh daily milestone.`;let H;r.entries.length===0&&!x?H="Welcome to MoneyWise! Set your first goal and log an entry to activate personal coaching.":u!=null&&u.isAchieved&&x?H=`Goal unlocked! Keep guarding your ${Xe(d)} balance.`:d<0?H=`Deficit alert: recover ${Xe(Math.abs(d))} before resuming extra spends.`:(h==null?void 0:h.status)==="over"?H=`Budget cap crossed this month — lean on no-spend days to protect ${g}.`:x&&u&&P!==null&&L>=P?H=`Steady pace! At ${Xe(L)}/day, ${x.title} is well within reach.`:x&&u?H=`${Xe(u.amountRemaining)} left for ${x.title} — small daily trims add up fast.`:H=`Current balance is ${Xe(d)} — add a target goal to turn tracking into a plan.`;const re=h?m.currentStreak>=3?`${m.currentStreak}-day no-spend streak active with ${Xe(h.remaining)} remaining in your monthly budget.`:`Current no-spend streak: ${m.currentStreak} day(s) (best: ${m.bestStreak}). Monthly budget usage is ${h.usagePercent}%.`:r.entries.length===0?"Start logging transactions to track your no-spend streak. Set a monthly budget cap for spend warnings.":`Current no-spend streak: ${m.currentStreak} day(s) (best: ${m.bestStreak}). Add a monthly budget cap for spend alerts.`,K=[{id:"pace",title:"Goal Pace Check",detail:N,tone:u!=null&&u.isAchieved||P!==null&&L>=P?"positive":L<0?"caution":"neutral"},{id:"leak",title:"20% Category Trim",detail:B,tone:D?"neutral":"positive"},{id:"streak-budget",title:"Streak & Budget Guard",detail:re,tone:(h==null?void 0:h.status)==="over"?"caution":m.currentStreak>=3?"positive":"neutral"}],se=[{id:"hit-goal-faster",question:"How do I hit my goal faster?",answer:!x||!u?"Set a target amount and date in the Savings Goal card first so I can calculate your daily saving target.":u.isAchieved?`You've already reached ${x.title}! Set a higher stretch target or keep building your ${m.currentStreak}-day streak.`:D?h?`${B} Stacking 2 more no-spend days this week also protects your ${Xe(h.limit)} budget.`:`${B} Stacking 2 more no-spend days this week will push you closer to ${x.title}.`:`Log pocket money or side-gig income and protect no-spend days to close the ${Xe(u.amountRemaining)} gap.`},{id:"where-money-going",question:"Where is my money going?",answer:D?`Your #1 expense is ${D.category} at ${Xe(D.amount)} (${D.percentage}% of ${Xe(e.totalSpent)} total spent across ${l.length} categor${l.length===1?"y":"ies"}).`:"You have ₹0 in expenses logged so far — every rupee received is still in your balance."},{id:"week-vs-last-week",question:"How is this week vs last week?",answer:w}];return{coachHeadline:H,weeklyComparison:{thisWeekSpent:s,prevWeekSpent:o,deltaAmount:y,deltaPercent:M,summary:w},topLeakSimulation:{category:R,currentSpent:z,trim20Savings:F,daysSaved:I,summary:B},paceVerdict:{dailyNetPace:L,dailyNeeded:P,summary:N},insights:K,qaItems:se}}const Sv="modulepreload",Mv=function(r,e){return new URL(r,e).href},bm={},Tm=function(e,t,s){let o=Promise.resolve();if(t&&t.length>0){let u=function(x){return Promise.all(x.map(g=>Promise.resolve(g).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};const d=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),m=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));o=u(t.map(x=>{if(x=Mv(x,s),x in bm)return;bm[x]=!0;const g=x.endsWith(".css"),y=g?'[rel="stylesheet"]':"";if(!!s)for(let T=d.length-1;T>=0;T--){const S=d[T];if(S.href===x&&(!g||S.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${x}"]${y}`))return;const w=document.createElement("link");if(w.rel=g?"stylesheet":Sv,g||(w.as="script"),w.crossOrigin="",w.href=x,m&&w.setAttribute("nonce",m),document.head.appendChild(w),g)return new Promise((T,S)=>{w.addEventListener("load",T),w.addEventListener("error",()=>S(new Error(`Unable to preload CSS for ${x}`)))})}))}function l(u){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=u,window.dispatchEvent(d),!d.defaultPrevented)throw u}return o.then(u=>{for(const d of u||[])d.status==="rejected"&&l(d.reason);return e().catch(l)})};function Qg(){const r="AIzaSyAMCWXK2LwWRcaDZvgMr2dWIf0bBixwnwI".trim()||"",e="moneywise-prabhas-2026.firebaseapp.com".trim()||"",t="moneywise-prabhas-2026".trim()||"",s="1:611254455605:web:f52c5ca6675ea0e060907c".trim()||"";return!r||!e||!t||!s?null:{apiKey:r,authDomain:e,projectId:t,appId:s}}function Jg(){return Qg()!==null}let yl=null;async function Af(){const r=Qg();return r?(yl||(yl=(async()=>{try{const[{initializeApp:e,getApps:t},s]=await Promise.all([Tm(()=>import("./index.esm-B0jjzmzK.js"),__vite__mapDeps([0,1]),import.meta.url),Tm(()=>import("./index.esm-DNmlrX0J.js"),__vite__mapDeps([2,1]),import.meta.url)]),o=t().length>0?t()[0]:e(r);return{auth:s.getAuth(o),GoogleAuthProvider:s.GoogleAuthProvider,signInWithPopup:s.signInWithPopup,signOut:s.signOut,onAuthStateChanged:s.onAuthStateChanged}}catch{return yl=null,null}})()),yl):null}function e0(r){var e;return r?{uid:r.uid,displayName:r.displayName||((e=r.email)==null?void 0:e.split("@")[0])||"Google User",email:r.email||"",photoURL:r.photoURL||null}:null}async function Ev(r){const e=await Af();return e?e.onAuthStateChanged(e.auth,t=>{r(e0(t))}):(r(null),()=>{})}async function t0(){const r=await Af();if(!r)return{ok:!1,error:"Google Sign-In is not connected to a Firebase project yet. Configure VITE_FIREBASE_* environment variables to enable it."};try{const e=new r.GoogleAuthProvider;e.setCustomParameters({prompt:"select_account"});const t=await r.signInWithPopup(r.auth,e),s=e0(t.user);return s?{ok:!0,user:s}:{ok:!1,error:"Google sign-in returned no user profile."}}catch(e){const t=typeof e=="object"&&e!==null&&"code"in e?String(e.code):"";return t==="auth/popup-closed-by-user"?{ok:!1,error:"Sign-in popup was closed before completing."}:t==="auth/unauthorized-domain"?{ok:!1,error:"This domain is not yet authorized in Firebase Authentication settings."}:{ok:!1,error:"Google Sign-In failed. Please try again."}}}async function wv(){const r=await Af();if(r)try{await r.signOut(r.auth)}catch{}}const bv="0x4AAAAAAHEDtslpxUUp3s1p".trim()||"0x4AAAAAAHEDtslpxUUp3s1p",n0=("https://moneywise-security-api.vmasprabhas09.workers.dev".trim()||"https://moneywise-security-api.vmasprabhas09.workers.dev").replace(/\/+$/,""),Ql="moneywise:v1:human_pass",Cf="moneywise:v1:entry_mode",Tv=2*1024*1024,i0=5e3,Av=new Set(["__proto__","constructor","prototype"]);function r0(r){return JSON.parse(r,(e,t)=>{if(Av.has(e))throw new Error("Unsafe key detected in JSON payload.");return t})}function Cv(r){return/^[=+\-@\t\r]/.test(r)?`'${r}`:r}const Am=new Map;function Rv(r,e=350){const t=Date.now(),s=Am.get(r)??0;return t-s<e?!1:(Am.set(r,t),!0)}function Nv(){try{const r=window.sessionStorage.getItem(Ql);if(!r)return null;const e=r0(r);return!e||typeof e.token!="string"||typeof e.expiresAt!="number"||e.expiresAt<=Date.now()||e.action!=="verify_human"&&e.action!=="auth_gate"||typeof e.hostname!="string"?(window.sessionStorage.removeItem(Ql),null):e}catch{return null}}function Pv(r){try{window.sessionStorage.setItem(Ql,JSON.stringify(r))}catch{}}function Nd(){try{window.sessionStorage.removeItem(Ql)}catch{}}function Dv(){try{const r=window.sessionStorage.getItem(Cf);return r==="guest"||r==="google"?r:null}catch{return null}}function Ku(r){try{window.sessionStorage.setItem(Cf,r)}catch{}}function Zu(){try{window.sessionStorage.removeItem(Cf)}catch{}}async function Lv(r){if(r.websiteHoneypot&&r.websiteHoneypot.trim().length>0)return{ok:!1,error:"Verification rejected."};if(!r.token||r.token.length>2048)return{ok:!1,error:"Please complete the human verification challenge."};try{const e=await fetch(`${n0}/api/verify-turnstile`,{method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(12e3),body:JSON.stringify({token:r.token,action:r.action,website:r.websiteHoneypot??""})}),t=await e.json().catch(()=>null);if(!e.ok||!(t!=null&&t.verified)||!t.verificationToken||!t.expiresAt)return{ok:!1,error:(t==null?void 0:t.error)||(e.status===429?"Too many verification attempts. Please wait a minute.":"Bot verification failed. Please retry the challenge.")};const s={token:t.verificationToken,action:t.action??r.action,hostname:t.hostname??window.location.hostname,expiresAt:t.expiresAt};return Pv(s),{ok:!0,pass:s}}catch{return{ok:!1,error:"Could not reach the verification server. Please retry."}}}async function Fv(r){try{const e=await fetch(`${n0}/api/verify-session`,{method:"GET",headers:{Authorization:`Bearer ${r.token}`},signal:AbortSignal.timeout(8e3)});if(!e.ok)return!1;const t=await e.json().catch(()=>null);return!!(t!=null&&t.valid)}catch{return!1}}const s0="moneywise:v1:sound";let qa=null,Pd=null;const Cm=new Map,Iv={click:35,toggle:40,coin:80,spend:80,edit:80,delete:60,error:140,jar:110,celebrate:300};function Jl(){try{if(typeof globalThis<"u"&&"localStorage"in globalThis)return globalThis.localStorage}catch{return}}function Uv(){if(typeof window>"u")return;const r=window;return r.AudioContext??r.webkitAudioContext}function kv(){if(typeof window>"u"||typeof window.matchMedia!="function")return!1;try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Bv(r=Jl()){if(!r)return null;try{const e=r.getItem(s0);return e==="on"||e==="off"?e:null}catch{return null}}function Dd(r=Jl(),e=kv()){const t=r===Jl()&&Pd!==null?Pd:Bv(r);return t==="on"?!0:t==="off"?!1:!e}function Ov(r,e=Jl()){const t=r?"on":"off";if(Pd=t,e)try{e.setItem(s0,t)}catch{}return r&&Rf(),r}function Rf(){try{if(!qa){const r=Uv();if(!r)return null;qa=new r}return qa.state==="suspended"&&qa.resume().catch(()=>{}),qa}catch{return null}}function mn(r,e){const t=r.currentTime+e.startOffset,s=Math.min(e.attack??.005,e.duration*.4),o=t+e.duration,l=r.createOscillator(),u=r.createGain();l.type=e.type??"triangle",l.frequency.setValueAtTime(e.freq,t),e.endFreq!==void 0&&e.endFreq>0&&l.frequency.exponentialRampToValueAtTime(e.endFreq,o),u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(e.peakGain,t+s),u.gain.exponentialRampToValueAtTime(1e-4,o),l.connect(u),u.connect(r.destination),l.start(t),l.stop(o+.015)}function Ka(r,e,t,s,o){const l=Math.max(1,Math.floor(r.sampleRate*t)),u=r.createBuffer(1,l,r.sampleRate),d=u.getChannelData(0);for(let g=0;g<l;g+=1){const y=1-g/l;d[g]=(Math.random()*2-1)*y*y}const h=r.createBufferSource();h.buffer=u;const m=r.createBiquadFilter();m.type="bandpass",m.frequency.setValueAtTime(s,r.currentTime+e),m.Q.setValueAtTime(1.8,r.currentTime+e);const x=r.createGain();x.gain.setValueAtTime(o,r.currentTime+e),h.connect(m),m.connect(x),x.connect(r.destination),h.start(r.currentTime+e)}function it(r,e){if(!(e!=null&&e.force)&&!Dd())return!1;const t=Date.now(),s=Cm.get(r)??0;if(t-s<Iv[r])return!1;Cm.set(r,t);const o=Rf();if(!o||o.state==="closed")return!1;try{switch(r){case"click":Ka(o,0,.018,2600,.055),mn(o,{freq:760,endFreq:420,type:"triangle",startOffset:0,duration:.032,peakGain:.07,attack:.002});break;case"toggle":mn(o,{freq:620,endFreq:940,type:"sine",startOffset:0,duration:.04,peakGain:.065,attack:.003}),Ka(o,.008,.014,3200,.035);break;case"coin":mn(o,{freq:1046.5,type:"sine",startOffset:0,duration:.14,peakGain:.11,attack:.004}),mn(o,{freq:1568,type:"sine",startOffset:.055,duration:.21,peakGain:.12,attack:.004}),mn(o,{freq:2093,type:"triangle",startOffset:.055,duration:.12,peakGain:.035,attack:.004});break;case"spend":mn(o,{freq:330,endFreq:247,type:"triangle",startOffset:0,duration:.11,peakGain:.11,attack:.005}),Ka(o,0,.02,950,.045);break;case"edit":mn(o,{freq:659.25,type:"triangle",startOffset:0,duration:.075,peakGain:.085,attack:.004}),mn(o,{freq:880,type:"sine",startOffset:.055,duration:.12,peakGain:.095,attack:.004});break;case"delete":Ka(o,0,.045,1400,.06),mn(o,{freq:390,endFreq:175,type:"sine",startOffset:0,duration:.095,peakGain:.085,attack:.004});break;case"error":mn(o,{freq:196,endFreq:165,type:"sawtooth",startOffset:0,duration:.07,peakGain:.045,attack:.005}),mn(o,{freq:165,endFreq:138,type:"triangle",startOffset:.08,duration:.095,peakGain:.075,attack:.005});break;case"jar":mn(o,{freq:880,endFreq:865,type:"sine",startOffset:0,duration:.18,peakGain:.075,attack:.002}),mn(o,{freq:1318.5,type:"sine",startOffset:.025,duration:.22,peakGain:.065,attack:.002}),Ka(o,0,.015,4200,.04);break;case"celebrate":mn(o,{freq:523.25,type:"triangle",startOffset:0,duration:.14,peakGain:.09}),mn(o,{freq:659.25,type:"triangle",startOffset:.07,duration:.14,peakGain:.095}),mn(o,{freq:783.99,type:"sine",startOffset:.14,duration:.18,peakGain:.1}),mn(o,{freq:1046.5,type:"sine",startOffset:.22,duration:.28,peakGain:.11});break}return!0}catch{return!1}}const zv=1e7,Rm=160,Nm=60,Pm=40;function Hv(r){const e=typeof r=="string"?r.trim():"";return e.length>Pm?{ok:!1,error:`Name must be ${Pm} characters or fewer.`}:{ok:!0,value:e}}function oa(r){if(typeof r!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(r))return!1;const[e,t,s]=r.split("-"),o=Number(e),l=Number(t),u=Number(s),d=new Date(o,l-1,u);return d.getFullYear()===o&&d.getMonth()===l-1&&d.getDate()===u}function Nf(r){const e=typeof r=="number"?Number.isFinite(r)?String(r):"":typeof r=="string"?r.trim():"";if(!e)return{ok:!1,error:"Please enter a positive amount greater than ₹0."};if(!/^\d+(\.\d+)?$/.test(e))return{ok:!1,error:"Enter a valid positive number using digits and at most one decimal point."};const t=Number(e);if(!Number.isFinite(t))return{ok:!1,error:"Amount must be a finite number."};if(t>zv)return{ok:!1,error:"Amount cannot exceed ₹1,00,00,000."};const s=It(t);return s<=0?{ok:!1,error:"Amount must be greater than ₹0.00."}:{ok:!0,value:s}}function Vv(r){const e=typeof r.date=="string"?r.date.trim():"";if(!e)return{ok:!1,error:"Date is required (YYYY-MM-DD)."};if(!oa(e))return{ok:!1,error:"Please enter a valid calendar date in YYYY-MM-DD format."};if(r.type!=="in"&&r.type!=="out")return{ok:!1,error:"Entry type must be Money In or Money Out."};const t=typeof r.category=="string"?r.category.trim():"";if(!t)return{ok:!1,error:"Please select a category."};const s=Nf(r.amount);if(!s.ok)return s;const o=typeof r.note=="string"?r.note.trim():"";return o.length>Rm?{ok:!1,error:`Note must be ${Rm} characters or fewer.`}:{ok:!0,value:{date:e,type:r.type,category:t,amount:s.value,note:o}}}function Gv(r){const e=typeof r.title=="string"?r.title.trim():"";if(!e)return{ok:!1,error:"Goal title is required."};if(e.length>Nm)return{ok:!1,error:`Goal title must be ${Nm} characters or fewer.`};const t=Nf(r.targetAmount);if(!t.ok)return t;const s=typeof r.targetDate=="string"?r.targetDate.trim():"";return s?oa(s)?{ok:!0,value:{title:e,targetAmount:t.value,targetDate:s}}:{ok:!1,error:"Please enter a valid target calendar date in YYYY-MM-DD format."}:{ok:!1,error:"Target date is required (YYYY-MM-DD)."}}function jv(r){const e=Nf(r.limit);return e.ok?{ok:!0,value:{limit:e.value}}:e}const Pf="moneywise:v2:state",a0="moneywise:v1:state",Sl={type:"all",category:"all",dateFrom:"",dateTo:"",search:""};function so(){return{version:2,studentName:"",entries:[],goal:null,monthlyBudget:null}}function Br(r){return[...r].sort((e,t)=>{const s=t.date.localeCompare(e.date);if(s!==0)return s;const o=t.createdAt-e.createdAt;return o!==0?o:t.id.localeCompare(e.id)})}function Wv(r,e){const t=e.dateFrom.trim(),s=e.dateTo.trim(),o=t.length>0&&oa(t),l=s.length>0&&oa(s),u=e.search.trim().toLowerCase();return r.filter(d=>!(e.type!=="all"&&d.type!==e.type||e.category!=="all"&&d.category!==e.category||o&&d.date<t||l&&d.date>s||u.length>0&&![d.note.toLowerCase(),d.category.toLowerCase(),d.date.toLowerCase(),String(d.amount).toLowerCase()].some(m=>m.includes(u))))}function o0(r){if(!r||typeof r!="object")return!1;const e=r;return!(typeof e.title!="string"||e.title.trim().length===0||typeof e.targetAmount!="number"||!Number.isFinite(e.targetAmount)||It(e.targetAmount)<=0||e.targetAmount>1e7||typeof e.targetDate!="string"||!oa(e.targetDate))}function l0(r){if(!r||typeof r!="object")return!1;const e=r;return!(typeof e.limit!="number"||!Number.isFinite(e.limit)||It(e.limit)<=0||e.limit>1e7)}function c0(r){if(!r||typeof r!="object")return!1;const e=r;return!(typeof e.id!="string"||e.id.trim().length===0||typeof e.date!="string"||!oa(e.date)||e.type!=="in"&&e.type!=="out"||typeof e.category!="string"||e.category.trim().length===0||typeof e.amount!="number"||!Number.isFinite(e.amount)||It(e.amount)<=0||e.amount>1e7||typeof e.note!="string"||typeof e.createdAt!="number"||!Number.isFinite(e.createdAt)||typeof e.updatedAt!="number"||!Number.isFinite(e.updatedAt))}function u0(r){if(!r||typeof r!="object")return!1;const e=r;return!(e.version!==2||typeof e.studentName!="string"||e.studentName.length>40||!Array.isArray(e.entries)||e.entries.length>i0||!e.entries.every(c0)||e.goal!==null&&!o0(e.goal)||e.monthlyBudget!==null&&!l0(e.monthlyBudget))}function d0(r){if(!r||typeof r!="object")return!1;const e=r;return!(e.version!==1||typeof e.studentName!="string"||e.studentName.trim().length===0||!Array.isArray(e.entries)||e.entries.length>i0||!e.entries.every(c0)||!o0(e.goal)||!l0(e.monthlyBudget))}function Xv(r){return r.studentName.trim()==="Kabir"&&r.goal.title.trim()==="Headphones"&&r.goal.targetAmount===2e3&&r.monthlyBudget.limit===1500?r.entries.every(t=>t.id.startsWith("sample-entry-")):!1}function f0(r){return{version:2,studentName:r.studentName.trim()==="Kabir"?"":r.studentName.trim(),entries:Br(r.entries),goal:{title:r.goal.title.trim(),targetAmount:It(r.goal.targetAmount),targetDate:r.goal.targetDate},monthlyBudget:{limit:It(r.monthlyBudget.limit)}}}function Df(){try{if(typeof globalThis<"u"&&"localStorage"in globalThis)return globalThis.localStorage}catch{return}}function Yv(r=Df()){if(!r)return so();try{const e=r.getItem(Pf);if(e){const s=JSON.parse(e);return u0(s)?{...s,studentName:s.studentName.trim(),entries:Br(s.entries)}:so()}const t=r.getItem(a0);if(t){const s=JSON.parse(t);if(d0(s)&&!Xv(s))return f0(s)}return so()}catch{return so()}}function Ml(r,e=Df()){if(!e)return!1;try{const t={...r,version:2,studentName:r.studentName.trim(),entries:Br(r.entries)};return e.setItem(Pf,JSON.stringify(t)),!0}catch{return!1}}function $v(r=Df()){if(!r)return!1;try{return r.removeItem(Pf),r.removeItem(a0),!0}catch{return!1}}function qv(r){const e={...r,version:2,studentName:r.studentName.trim(),entries:Br(r.entries)};return JSON.stringify(e,null,2)}function Kv(r){if(typeof r!="string"||r.trim().length===0)return{ok:!1,error:"Backup file is empty."};if(r.length>Tv)return{ok:!1,error:"Backup file exceeds the 2 MB safety limit."};let e;try{e=r0(r)}catch{return{ok:!1,error:"Invalid or unsafe JSON file. Choose a valid MoneyWise backup."}}return u0(e)?{ok:!0,value:{...e,studentName:e.studentName.trim(),entries:Br(e.entries)}}:d0(e)?{ok:!0,value:f0(e)}:{ok:!1,error:"Backup schema does not match MoneyWise. Export a fresh backup and try again."}}function Za(r,e=!0){const t=String(r),s=e?Cv(t):t;return/[",\r\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s}function Zv(r){const e=["Date","Type","Category","Amount (INR)","Note"],s=Br(r).map(o=>[Za(o.date,!1),Za(o.type==="in"?"Money In":"Money Out"),Za(o.category),Za(It(o.amount).toFixed(2),!1),Za(o.note)]);return[e.join(","),...s.map(o=>o.join(","))].join(`\r
`)}function Qv(){return typeof globalThis<"u"&&globalThis.crypto&&typeof globalThis.crypto.randomUUID=="function"?globalThis.crypto.randomUUID():`mw_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}function Jv({entryMode:r,user:e,humanPass:t,onUserSignedIn:s,onLockAndLogout:o}){const[l,u]=Te.useState(!1),[d,h]=Te.useState(null),m=Jg(),x=!!(t&&t.expiresAt>Date.now()),g=async()=>{u(!0),h(null);const M=await t0();if(u(!1),!M.ok){it("error"),h({tone:"error",text:M.error});return}it("celebrate"),s(M.user),h({tone:"ok",text:`Signed in with Google as ${M.user.email}.`})},y=async()=>{it("click"),await wv(),o()};return _.jsxs("div",{id:"security-account-panel","data-testid":"security-account-panel",className:"mt-4 rounded-2xl border-2 border-[#18181B] bg-white p-4 shadow-[4px_4px_0px_#18181B]",children:[_.jsxs("div",{className:"grid grid-cols-1 gap-4 lg:grid-cols-2",children:[_.jsxs("div",{className:"rounded-xl border-2 border-[#18181B] bg-[#F4FCE8] p-3.5",children:[_.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[_.jsxs("div",{className:"flex items-center gap-2",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#B8F26B]",children:_.jsx(bf,{className:"h-4 w-4 text-[#18181B]"})}),_.jsxs("div",{children:[_.jsx("h3",{className:"text-sm font-extrabold text-[#18181B]",children:"Bot Protection Verified"}),_.jsx("p",{className:"text-[11px] font-semibold text-[#52525B]",children:"Cloudflare Turnstile + Worker HMAC session pass"})]})]}),_.jsx("span",{className:"zine-pill bg-[#B8F26B] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#18181B]",children:x?"Active":"Expired"})]}),t&&_.jsxs("p",{className:"mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D]",children:[_.jsx(sc,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),"Verified on ",t.hostname," until"," ",new Date(t.expiresAt).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})]}),_.jsx("p",{className:"mt-2 text-[11px] font-semibold text-[#52525B]",children:"Active protections: Mandatory Turnstile Gate • Origin-locked CORS • Honeypot • Rate limiting • Strict CSP • CSV formula guard • Safe JSON parser"})]}),_.jsxs("div",{className:"flex flex-col justify-between gap-3 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3.5",children:[_.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[_.jsxs("div",{className:"flex min-w-0 items-center gap-2.5",children:[e!=null&&e.photoURL?_.jsx("img",{src:e.photoURL,alt:e.displayName,className:"h-9 w-9 shrink-0 rounded-full border-2 border-[#18181B] object-cover"}):_.jsx("span",{"aria-hidden":"true",className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:_.jsx(j_,{className:"h-5 w-5"})}),_.jsxs("div",{className:"min-w-0",children:[_.jsx("p",{className:"truncate text-sm font-extrabold text-[#18181B]",children:e?e.displayName:"Guest Session"}),_.jsx("p",{className:"truncate text-xs font-semibold text-[#52525B]",children:e?e.email:r==="guest"?"Local browser storage only":"Signed in"})]})]}),_.jsx("span",{className:"zine-pill bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#18181B]",children:e?"Google":"Guest"})]}),_.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[!e&&m&&_.jsxs("button",{type:"button","data-testid":"google-signin-btn",disabled:l,onClick:g,className:"zine-btn inline-flex items-center gap-2 rounded-xl bg-[#3B5BFF] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#2E4AE6] disabled:cursor-not-allowed disabled:opacity-55",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-4 w-4 items-center justify-center rounded-full border border-[#18181B] bg-white text-[10px] font-extrabold text-[#3B5BFF]",children:"G"}),_.jsx("span",{children:l?"Opening Google...":"Switch to Google Login"})]}),_.jsx("button",{type:"button","data-testid":"lock-logout-btn",onClick:y,className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#FFF1EE] hover:text-[#C82A0E]",children:e?_.jsxs(_.Fragment,{children:[_.jsx(J_,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:"Sign Out & Lock"})]}):_.jsxs(_.Fragment,{children:[_.jsx(ac,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:"Exit / Return to Login"})]})})]})]})]}),d&&_.jsx("p",{role:d.tone==="error"?"alert":"status","data-testid":"security-panel-status",className:`mt-3 rounded-xl border-2 border-[#18181B] px-3 py-2 text-xs font-bold ${d.tone==="error"?"bg-[#FFF1EE] text-[#C82A0E]":d.tone==="ok"?"bg-[#F4FCE8] text-[#15803D]":"bg-[#F3EFE4] text-[#18181B]"}`,children:d.text})]})}function ey({studentName:r,entriesCount:e,soundEnabled:t,entryMode:s,user:o,humanPass:l,onToggleSound:u,onUpdateStudentName:d,onExportJson:h,onExportCsv:m,onImportJson:x,onClearAllData:g,onUserSignedIn:y,onLockAndLogout:M}){const[w,T]=Te.useState("none"),S=w==="data",v=w==="security",L=!!(l&&l.expiresAt>Date.now()),[D,R]=Te.useState(r),[z,F]=Te.useState(!1),[I,B]=Te.useState(null),[P,N]=Te.useState(!1),H=Te.useRef(null);Te.useEffect(()=>{R(r)},[r]);const re=le=>{le.preventDefault();const Z=Hv(D);if(!Z.ok){it("error"),B({tone:"error",text:Z.error});return}d(Z.value),it("edit"),F(!0),B({tone:"ok",text:Z.value?`Profile name updated to ${Z.value}.`:"Profile name cleared."}),window.setTimeout(()=>F(!1),1800)},K=le=>{var V;const Z=(V=le.target.files)==null?void 0:V[0];if(le.target.value="",!Z)return;const fe=new FileReader;fe.onload=()=>{const ue=typeof fe.result=="string"?fe.result:"",oe=x(ue);if(!oe.ok){it("error"),B({tone:"error",text:oe.error});return}it("edit"),N(!1),B({tone:"ok",text:`Imported backup with ${oe.count} entr${oe.count===1?"y":"ies"}.`})},fe.onerror=()=>{it("error"),B({tone:"error",text:"Could not read the selected file. Please try again."})},fe.readAsText(Z)},se=()=>{g(),it("delete"),N(!1),B({tone:"ok",text:"All local data cleared. You are starting fresh."})};return _.jsx("header",{className:"w-full border-b-2 border-[#18181B] bg-[#FBF8F1]/95 backdrop-blur-sm",children:_.jsxs("div",{className:"mx-auto max-w-7xl px-4 py-4 sm:px-6",children:[_.jsxs("div",{className:"flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",children:[_.jsx("div",{className:"flex min-w-0 flex-wrap items-center gap-3",children:_.jsxs("div",{className:"flex items-center gap-2.5",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#B8F26B] font-display text-xl font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B]",children:"₹"}),_.jsxs("div",{className:"min-w-0",children:[_.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[_.jsx("h1",{className:"font-display text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl",children:"MoneyWise"}),_.jsxs("span",{className:"zine-pill hidden items-center gap-1 bg-[#B8F26B] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#18181B] sm:inline-flex",children:[_.jsx(ac,{className:"h-3 w-3","aria-hidden":"true"}),"On-Device"]})]}),_.jsx("p",{className:"mt-0.5 truncate text-xs font-semibold text-[#52525B] sm:text-sm",children:r?`${r}'s Pocket Ledger • Saved locally in your browser`:"Personal Pocket Ledger • Saved locally in your browser"})]})]})}),_.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[_.jsxs("button",{type:"button","data-testid":"sound-toggle-btn","aria-pressed":t,"aria-label":t?"Mute sound effects":"Enable sound effects",onClick:u,className:`zine-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${t?"bg-[#FFD84D] text-[#18181B]":"bg-[#F3EFE4] text-[#52525B]"}`,children:[t?_.jsx(Kg,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}):_.jsx(Zg,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:t?"Sound On":"Muted"})]}),_.jsxs("button",{type:"button","data-testid":"security-menu-btn","aria-expanded":v,"aria-controls":"security-account-panel",onClick:()=>{it("click"),T(le=>le==="security"?"none":"security"),N(!1),B(null)},className:`zine-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold text-[#18181B] sm:text-sm ${v?"bg-[#B8F26B]":L||o?"bg-[#F4FCE8] hover:bg-[#B8F26B]":"bg-white hover:bg-[#F3EFE4]"}`,children:[v?_.jsx(Rd,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}):L||o?_.jsx(bf,{className:"h-4 w-4 shrink-0 text-[#15803D]","aria-hidden":"true"}):_.jsx($g,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:o?o.displayName.split(" ")[0]:L?"Guest • Verified":"Security & Login"})]}),_.jsxs("button",{type:"button","data-testid":"data-menu-btn","aria-expanded":S,"aria-controls":"data-backup-panel",onClick:()=>{it("click"),T(le=>le==="data"?"none":"data"),N(!1),B(null)},className:`zine-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold text-[#18181B] sm:text-sm ${S?"bg-[#B8F26B]":"bg-white hover:bg-[#F3EFE4]"}`,children:[S?_.jsx(Rd,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}):_.jsx(W_,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:"Data & Backup"})]})]})]}),v&&_.jsx(Jv,{entryMode:s,user:o,humanPass:l,onUserSignedIn:y,onLockAndLogout:M}),S&&_.jsxs("div",{id:"data-backup-panel","data-testid":"data-backup-panel",className:"mt-4 rounded-2xl border-2 border-[#18181B] bg-white p-4 shadow-[4px_4px_0px_#18181B]",children:[_.jsxs("div",{className:"grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end",children:[_.jsxs("form",{onSubmit:re,className:"flex min-w-0 flex-wrap items-end gap-2 lg:col-span-5",children:[_.jsxs("label",{className:"min-w-[160px] flex-1",children:[_.jsx("span",{className:"mb-1 block text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Your Display Name (Optional)"}),_.jsx("input",{type:"text",maxLength:40,"data-testid":"student-name-input",value:D,onChange:le=>R(le.target.value),placeholder:"e.g. Aanya, Rohan, Me",className:"zine-input w-full px-3 py-1.5 text-sm font-semibold"})]}),_.jsxs("button",{type:"submit","data-testid":"student-name-save-btn",className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#3B5BFF] px-3 py-2 text-xs font-extrabold text-white",children:[_.jsx(rc,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:z?"Saved!":"Save Name"})]})]}),_.jsxs("div",{className:"flex flex-wrap items-center gap-2 lg:col-span-7 lg:justify-end",children:[_.jsxs("button",{type:"button","data-testid":"export-json-btn",onClick:()=>{h(),it("edit"),B({tone:"ok",text:"JSON backup downloaded."})},className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D]",children:[_.jsx(X_,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:"Export JSON"})]}),_.jsxs("button",{type:"button","data-testid":"export-csv-btn",disabled:e===0,onClick:()=>{m(),it("edit"),B({tone:"ok",text:"CSV ledger downloaded."})},className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D] disabled:cursor-not-allowed disabled:opacity-50",children:[_.jsx(Y_,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:"Export CSV"})]}),_.jsx("input",{ref:H,type:"file",accept:".json,application/json","data-testid":"import-json-input",onChange:K,className:"hidden"}),_.jsxs("button",{type:"button","data-testid":"import-json-trigger-btn",onClick:()=>{var le;it("click"),(le=H.current)==null||le.click()},className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#B8F26B]",children:[_.jsx(cv,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:"Import JSON"})]}),P?_.jsxs("div",{className:"flex items-center gap-1.5",children:[_.jsxs("button",{type:"button","data-testid":"confirm-clear-data-btn",onClick:se,className:"zine-btn inline-flex items-center gap-1 rounded-xl bg-[#FF6B4A] px-3 py-2 text-xs font-extrabold text-white",children:[_.jsx(co,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:"Confirm Clear"})]}),_.jsx("button",{type:"button","data-testid":"cancel-clear-data-btn",onClick:()=>{it("click"),N(!1)},className:"zine-btn inline-flex items-center rounded-xl bg-[#F3EFE4] px-2.5 py-2 text-xs font-extrabold text-[#18181B]",children:"Cancel"})]}):_.jsxs("button",{type:"button","data-testid":"clear-data-btn",onClick:()=>{it("click"),N(!0)},className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-[#C82A0E] hover:bg-[#FFF1EE]",children:[_.jsx(co,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:"Clear All Data"})]})]})]}),I&&_.jsx("p",{role:I.tone==="error"?"alert":"status","data-testid":"data-menu-status",className:`mt-3 rounded-xl border-2 border-[#18181B] px-3 py-2 text-xs font-bold ${I.tone==="error"?"bg-[#FFF1EE] text-[#C82A0E]":"bg-[#F4FCE8] text-[#15803D]"}`,children:I.text})]})]})})}function ty({totalReceived:r,totalSpent:e,currentBalance:t}){const s=t<0;return _.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4",children:[_.jsxs("article",{className:"zine-card min-w-0 bg-white p-4",children:[_.jsxs("div",{className:"flex items-center justify-between gap-2",children:[_.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Money Received"}),_.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#B8F26B] text-[#18181B]",children:_.jsx(Ef,{className:"h-4 w-4"})})]}),_.jsx("p",{"data-testid":"kpi-received",className:"font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold text-[#18181B]",children:Xe(r)}),_.jsx("p",{className:"mt-1 text-xs font-medium text-[#52525B]",children:"Pocket money, gigs & cashback"})]}),_.jsxs("article",{className:"zine-card min-w-0 bg-white p-4",children:[_.jsxs("div",{className:"flex items-center justify-between gap-2",children:[_.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Money Spent"}),_.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FF6B4A] text-white",children:_.jsx(wf,{className:"h-4 w-4"})})]}),_.jsx("p",{"data-testid":"kpi-spent",className:"font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold text-[#18181B]",children:Xe(e)}),_.jsx("p",{className:"mt-1 text-xs font-medium text-[#52525B]",children:"Total tracked expenses"})]}),_.jsxs("article",{className:`zine-card min-w-0 p-4 ${s?"bg-[#FFF0EC]":"bg-[#F3EFE4]"}`,children:[_.jsxs("div",{className:"flex items-center justify-between gap-2",children:[_.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Current Balance"}),_.jsx("span",{"aria-hidden":"true",className:`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] ${s?"bg-[#FF6B4A] text-white":"bg-[#FFD84D] text-[#18181B]"}`,children:_.jsx(dv,{className:"h-4 w-4"})})]}),_.jsx("p",{"data-testid":"kpi-balance",className:`font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold ${s?"text-[#C82A0E]":"text-[#18181B]"}`,children:Xe(t)}),_.jsx("p",{className:"mt-1 text-xs font-medium text-[#52525B]",children:s?"Deficit — pause extra spends":"Available toward goal"})]})]})}function ny({goal:r,progress:e,onUpdateGoal:t,onClearGoal:s}){const[o,l]=Te.useState((r==null?void 0:r.title)??""),[u,d]=Te.useState(r?String(r.targetAmount):""),[h,m]=Te.useState((r==null?void 0:r.targetDate)??""),[x,g]=Te.useState(null),[y,M]=Te.useState(!1);Te.useEffect(()=>{l((r==null?void 0:r.title)??""),d(r?String(r.targetAmount):""),m((r==null?void 0:r.targetDate)??""),g(null)},[r==null?void 0:r.title,r==null?void 0:r.targetAmount,r==null?void 0:r.targetDate]);const w=S=>{S.preventDefault();const v=Gv({title:o,targetAmount:u,targetDate:h});if(!v.ok){it("error"),g(v.error),M(!1);return}g(null),t(v.value),M(!0),window.setTimeout(()=>M(!1),1800)},T=e?e.remainingDays>0?`${e.remainingDays} day(s) left`:e.remainingDays===0?"Target date is today":`${Math.abs(e.remainingDays)} day(s) past target`:"Not set yet";return _.jsxs("section",{"data-testid":"goal-card","aria-labelledby":"savings-goal-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[_.jsx("div",{className:"flex flex-wrap items-start justify-between gap-2",children:_.jsxs("div",{className:"min-w-0 flex-1",children:[_.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:_.jsx(av,{className:"h-4 w-4"})}),_.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Savings Goal"}),_.jsx("span",{className:`zine-pill px-2.5 py-0.5 text-[11px] font-extrabold ${e!=null&&e.isAchieved?"bg-[#B8F26B] text-[#18181B]":"bg-[#F3EFE4] text-[#18181B]"}`,children:e!=null&&e.isAchieved?"Goal Achieved!":T}),r&&_.jsxs("button",{type:"button","data-testid":"goal-clear-btn","aria-label":"Clear savings goal",onClick:()=>{it("delete"),s()},className:"ml-auto inline-flex items-center gap-1 rounded-lg border border-[#18181B]/30 bg-white px-2 py-0.5 text-[11px] font-bold text-[#52525B] hover:border-[#18181B] hover:bg-[#FFF1EE] hover:text-[#C82A0E]",children:[_.jsx(co,{className:"h-3 w-3","aria-hidden":"true"}),_.jsx("span",{children:"Clear"})]})]}),r&&e?_.jsxs("div",{className:"mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",children:[_.jsx("h2",{id:"savings-goal-heading",className:"font-display truncate text-xl font-extrabold text-[#18181B] sm:text-2xl",children:r.title}),_.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#52525B]",children:[_.jsxs("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:["Target: ",Xe(r.targetAmount)]}),_.jsxs("span",{className:"inline-flex items-center gap-1",children:[_.jsx(H_,{className:"h-3.5 w-3.5","aria-hidden":"true"}),"By ",r.targetDate]})]})]}):_.jsxs("div",{className:"mt-2",children:[_.jsx("h2",{id:"savings-goal-heading",className:"font-display text-xl font-extrabold text-[#18181B] sm:text-2xl",children:"Set your savings goal"}),_.jsx("p",{className:"mt-0.5 text-xs font-medium text-[#52525B]",children:"Choose something you're saving for, a rupee target, and a deadline to fill the 3D vault."})]})]})}),r&&e?_.jsxs("div",{className:"mt-3",children:[_.jsxs("div",{className:"mb-1.5 flex flex-wrap items-baseline justify-between gap-2",children:[_.jsxs("p",{"data-testid":"goal-progress-text",className:"text-sm font-extrabold text-[#18181B]",children:[_.jsxs("span",{className:"font-mono-num tabular-nums",children:[e.progressPercent,"%"]})," ","funded (",Xe(e.savedTowardGoal)," of"," ",Xe(r.targetAmount),")"]}),_.jsx("span",{className:"font-mono-num tabular-nums text-xs font-bold text-[#52525B]",children:e.isAchieved?"Ready to buy!":`${Xe(e.amountRemaining)} to go`})]}),_.jsx("div",{className:"h-4 w-full overflow-hidden rounded-full border-2 border-[#18181B] bg-[#F3EFE4]",children:_.jsx("div",{"data-testid":"goal-progress-bar",role:"progressbar","aria-label":"Savings goal progress","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":e.progressPercent,style:{width:`${e.progressPercent}%`},className:`h-full transition-[width,background-color] duration-300 ${e.isAchieved?"bg-[#B8F26B]":"bg-[#3B5BFF]"}`})})]}):_.jsx("div",{"data-testid":"goal-progress-text",className:"mt-3 rounded-xl border-2 border-dashed border-[#18181B]/30 bg-[#FBF8F1] px-3 py-2 text-xs font-semibold text-[#52525B]",children:"No goal active yet — once saved, your progress bar and daily target appear here."}),_.jsxs("form",{noValidate:!0,"data-testid":"goal-form",onSubmit:w,className:"mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[_.jsxs("div",{className:"grid grid-cols-1 gap-2.5 sm:grid-cols-[1.2fr_0.9fr_1fr_auto] sm:items-end",children:[_.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[_.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Goal Title"}),_.jsx("input",{type:"text","data-testid":"goal-title-input",value:o,onChange:S=>l(S.target.value),placeholder:"e.g. Headphones",className:"zine-input w-full px-2.5 py-1.5 text-sm font-semibold"})]}),_.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[_.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Target (₹)"}),_.jsx("input",{type:"text",inputMode:"decimal","data-testid":"goal-amount-input",value:u,onChange:S=>d(S.target.value),placeholder:"e.g. 2000",className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"})]}),_.jsxs("div",{className:"flex min-w-0 flex-col gap-1",children:[_.jsxs("div",{className:"flex items-center justify-between gap-2",children:[_.jsx("label",{htmlFor:"goal-date-field",className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Target Date"}),_.jsx("button",{type:"button",onClick:()=>{it("click"),m(uo($n(),30)),g(null)},className:"rounded-md border border-[#18181B] bg-[#F3EFE4] px-1.5 py-0.5 text-[10px] font-bold text-[#18181B] hover:bg-[#FFD84D]",children:"+30d"})]}),_.jsx("input",{id:"goal-date-field",type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"goal-date-input",value:h,onChange:S=>m(S.target.value),className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"})]}),_.jsxs("button",{type:"submit","data-testid":"goal-submit-btn",className:"zine-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FFD84D] px-3.5 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#B8F26B]",children:[_.jsx(rc,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:y?"Saved!":r?"Update Goal":"Save Goal"})]})]}),x&&_.jsx("p",{role:"alert","data-testid":"goal-error",className:"mt-2.5 rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-3 py-1.5 text-xs font-bold text-[#C82A0E]",children:x})]})]})}const Dm={info:{card:"bg-white",badge:"bg-[#3B5BFF] text-white",label:"Insight",Icon:Z_},success:{card:"bg-[#F4FCE8]",badge:"bg-[#B8F26B] text-[#18181B]",label:"On Track",Icon:sc},warning:{card:"bg-[#FFFBEA]",badge:"bg-[#FFD84D] text-[#18181B]",label:"Watch",Icon:ov},danger:{card:"bg-[#FFF1EE]",badge:"bg-[#FF6B4A] text-white",label:"Alert",Icon:sv}};function iy({alerts:r}){return _.jsxs("section",{"aria-labelledby":"smart-alerts-heading",className:"min-w-0",children:[_.jsxs("div",{className:"mb-3 flex flex-wrap items-center justify-between gap-2",children:[_.jsxs("div",{className:"flex items-center gap-2",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FFD84D]",children:_.jsx(O_,{className:"h-4 w-4 text-[#18181B]"})}),_.jsx("h2",{id:"smart-alerts-heading",className:"font-display text-xl font-extrabold text-[#18181B]",children:"Smart Alerts"})]}),_.jsx("span",{className:"zine-pill bg-[#F3EFE4] px-2.5 py-0.5 text-xs font-bold text-[#52525B]",children:"Live recalculation • Last 7 days = This week"})]}),_.jsx("div",{"data-testid":"smart-alerts-list",className:"grid grid-cols-1 gap-3 md:grid-cols-3",children:r.map(e=>{const t=Dm[e.severity]??Dm.info,{Icon:s}=t;return _.jsxs("article",{"data-testid":"smart-alert-item",className:`zine-card flex min-w-0 flex-col justify-between gap-2 p-4 ${t.card}`,children:[_.jsxs("div",{className:"flex items-center justify-between gap-2",children:[_.jsx("h3",{className:"text-sm font-extrabold text-[#18181B]",children:e.title}),_.jsxs("span",{className:`zine-pill inline-flex shrink-0 items-center gap-1 px-2 py-0.5 text-[11px] font-extrabold ${t.badge}`,children:[_.jsx(s,{className:"h-3 w-3","aria-hidden":"true"}),t.label]})]}),_.jsx("p",{className:"text-sm font-medium leading-snug text-[#18181B]",children:e.message})]},e.id)})})]})}const Lm=["#FF6B4A","#3B5BFF","#FFD84D","#B8F26B","#A855F7","#14B8A6"];function ry({breakdown:r,totalSpent:e}){const s=2*Math.PI*56;let o=0;const l=r.map((u,d)=>{const h=e>0?u.amount/e:0,m=h*s,x=-o*s;return o+=h,{...u,color:Lm[d%Lm.length],dashLength:m,dashOffset:x}});return _.jsxs("section",{"data-testid":"category-chart","aria-labelledby":"category-chart-heading",className:"zine-card flex min-w-0 flex-col justify-between bg-white p-4 sm:p-5",children:[_.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[_.jsxs("div",{className:"flex items-center gap-2",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#FF6B4A] text-white",children:_.jsx(V_,{className:"h-4 w-4"})}),_.jsxs("div",{children:[_.jsx("h2",{id:"category-chart-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Spending by Category"}),_.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"Full ledger expense breakdown"})]})]}),_.jsx("span",{className:"font-mono-num tabular-nums zine-pill bg-[#F3EFE4] px-3 py-1 text-xs font-extrabold text-[#18181B]",children:Xe(e)})]}),e<=0||r.length===0?_.jsxs("div",{className:"mt-5 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#18181B]/35 bg-[#FBF8F1] px-4 py-10 text-center",children:[_.jsx("p",{className:"text-sm font-extrabold text-[#18181B]",children:"No expenses logged yet"}),_.jsx("p",{className:"mt-1 max-w-xs text-xs font-medium text-[#52525B]",children:"Add a Money Out entry below to see your donut breakdown and top spending categories."})]}):_.jsxs("div",{className:"mt-5 grid grid-cols-1 items-center gap-5 sm:grid-cols-[160px_1fr]",children:[_.jsxs("div",{className:"relative mx-auto flex h-40 w-40 shrink-0 items-center justify-center",children:[_.jsxs("svg",{viewBox:"0 0 148 148",className:"h-full w-full -rotate-90",role:"img","aria-label":`Category spending chart totaling ${Xe(e)}`,children:[_.jsx("circle",{cx:"74",cy:"74",r:56,fill:"none",stroke:"#F3EFE4",strokeWidth:"22"}),l.map(u=>_.jsx("circle",{cx:"74",cy:"74",r:56,fill:"none",stroke:u.color,strokeWidth:"22",strokeDasharray:`${u.dashLength} ${s}`,strokeDashoffset:u.dashOffset,strokeLinecap:"butt"},u.category)),_.jsx("circle",{cx:"74",cy:"74",r:45,fill:"none",stroke:"#18181B",strokeWidth:"2"}),_.jsx("circle",{cx:"74",cy:"74",r:67,fill:"none",stroke:"#18181B",strokeWidth:"2"})]}),_.jsxs("div",{className:"pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center",children:[_.jsx("span",{className:"text-[10px] font-extrabold uppercase tracking-wider text-[#52525B]",children:"Spent"}),_.jsx("span",{className:"font-mono-num tabular-nums text-sm font-extrabold text-[#18181B]",children:Xe(e)})]})]}),_.jsx("ul",{className:"min-w-0 space-y-2.5",children:l.map(u=>_.jsxs("li",{className:"min-w-0",children:[_.jsxs("div",{className:"mb-1 flex items-center justify-between gap-2 text-xs font-bold",children:[_.jsxs("span",{className:"flex min-w-0 items-center gap-2 text-[#18181B]",children:[_.jsx("span",{"aria-hidden":"true",className:"inline-block h-3 w-3 shrink-0 rounded-sm border border-[#18181B]",style:{backgroundColor:u.color}}),_.jsx("span",{className:"truncate",children:u.category})]}),_.jsxs("span",{className:"font-mono-num tabular-nums shrink-0 text-[#18181B]",children:[Xe(u.amount)," ",_.jsxs("span",{className:"text-[#52525B]",children:["(",u.percentage,"%)"]})]})]}),_.jsx("div",{className:"h-2.5 w-full overflow-hidden rounded-full border border-[#18181B] bg-[#F3EFE4]",children:_.jsx("div",{style:{width:`${Math.max(4,u.percentage)}%`,backgroundColor:u.color},className:"h-full"})})]},u.category))})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lf="170",ia={ROTATE:0,DOLLY:1,PAN:2},ta={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sy=0,Fm=1,ay=2,h0=1,p0=2,er=3,sr=0,zn=1,tr=2,Ur=0,ra=1,Im=2,Um=3,km=4,oy=5,as=100,ly=101,cy=102,uy=103,dy=104,fy=200,hy=201,py=202,my=203,Ld=204,Fd=205,gy=206,xy=207,_y=208,vy=209,yy=210,Sy=211,My=212,Ey=213,wy=214,Id=0,Ud=1,kd=2,la=3,Bd=4,Od=5,zd=6,Hd=7,m0=0,by=1,Ty=2,kr=0,Ay=1,Cy=2,Ry=3,g0=4,Ny=5,Py=6,Dy=7,x0=300,ca=301,ua=302,Vd=303,Gd=304,oc=306,jd=1e3,cs=1001,Wd=1002,Ci=1003,Ly=1004,El=1005,Ui=1006,Qu=1007,us=1008,ar=1009,_0=1010,v0=1011,fo=1012,Ff=1013,ds=1014,nr=1015,po=1016,If=1017,Uf=1018,da=1020,y0=35902,S0=1021,M0=1022,Ai=1023,E0=1024,w0=1025,sa=1026,fa=1027,b0=1028,kf=1029,T0=1030,Bf=1031,Of=1033,Wl=33776,Xl=33777,Yl=33778,$l=33779,Xd=35840,Yd=35841,$d=35842,qd=35843,Kd=36196,Zd=37492,Qd=37496,Jd=37808,ef=37809,tf=37810,nf=37811,rf=37812,sf=37813,af=37814,of=37815,lf=37816,cf=37817,uf=37818,df=37819,ff=37820,hf=37821,ql=36492,pf=36494,mf=36495,A0=36283,gf=36284,xf=36285,_f=36286,Fy=3200,Iy=3201,C0=0,Uy=1,Ir="",ci="srgb",pa="srgb-linear",lc="linear",Ut="srgb",zs=7680,Bm=519,ky=512,By=513,Oy=514,R0=515,zy=516,Hy=517,Vy=518,Gy=519,Om=35044,zm="300 es",ir=2e3,ec=2001;class ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kl=Math.PI/180,vf=180/Math.PI;function mo(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(En[r&255]+En[r>>8&255]+En[r>>16&255]+En[r>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]).toLowerCase()}function Tn(r,e,t){return Math.max(e,Math.min(t,r))}function jy(r,e){return(r%e+e)%e}function Ju(r,e,t){return(1-t)*r+t*e}function Qa(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Bn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Wy={DEG2RAD:Kl};class ut{constructor(e=0,t=0){ut.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Tn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*s-u*o+e.x,this.y=l*o+u*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pt{constructor(e,t,s,o,l,u,d,h,m){pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,d,h,m)}set(e,t,s,o,l,u,d,h,m){const x=this.elements;return x[0]=e,x[1]=o,x[2]=d,x[3]=t,x[4]=l,x[5]=h,x[6]=s,x[7]=u,x[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],d=s[3],h=s[6],m=s[1],x=s[4],g=s[7],y=s[2],M=s[5],w=s[8],T=o[0],S=o[3],v=o[6],L=o[1],D=o[4],R=o[7],z=o[2],F=o[5],I=o[8];return l[0]=u*T+d*L+h*z,l[3]=u*S+d*D+h*F,l[6]=u*v+d*R+h*I,l[1]=m*T+x*L+g*z,l[4]=m*S+x*D+g*F,l[7]=m*v+x*R+g*I,l[2]=y*T+M*L+w*z,l[5]=y*S+M*D+w*F,l[8]=y*v+M*R+w*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],x=e[8];return t*u*x-t*d*m-s*l*x+s*d*h+o*l*m-o*u*h}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],x=e[8],g=x*u-d*m,y=d*h-x*l,M=m*l-u*h,w=t*g+s*y+o*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=g*T,e[1]=(o*m-x*s)*T,e[2]=(d*s-o*u)*T,e[3]=y*T,e[4]=(x*t-o*h)*T,e[5]=(o*l-d*t)*T,e[6]=M*T,e[7]=(s*h-m*t)*T,e[8]=(u*t-s*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,u,d){const h=Math.cos(l),m=Math.sin(l);return this.set(s*h,s*m,-s*(h*u+m*d)+u+e,-o*m,o*h,-o*(-m*u+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(ed.makeScale(e,t)),this}rotate(e){return this.premultiply(ed.makeRotation(-e)),this}translate(e,t){return this.premultiply(ed.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ed=new pt;function N0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function tc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xy(){const r=tc("canvas");return r.style.display="block",r}const Hm={};function ao(r){r in Hm||(Hm[r]=!0,console.warn(r))}function Yy(r,e,t){return new Promise(function(s,o){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}function $y(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qy(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ct={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(r.r=rr(r.r),r.g=rr(r.g),r.b=rr(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(r.r=aa(r.r),r.g=aa(r.g),r.b=aa(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ir?lc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function rr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function aa(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Vm=[.64,.33,.3,.6,.15,.06],Gm=[.2126,.7152,.0722],jm=[.3127,.329],Wm=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xm=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[pa]:{primaries:Vm,whitePoint:jm,transfer:lc,toXYZ:Wm,fromXYZ:Xm,luminanceCoefficients:Gm,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:Vm,whitePoint:jm,transfer:Ut,toXYZ:Wm,fromXYZ:Xm,luminanceCoefficients:Gm,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}});let Hs;class Ky{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hs===void 0&&(Hs=tc("canvas")),Hs.width=e.width,Hs.height=e.height;const s=Hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),t=Hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=tc("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=rr(l[u]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(rr(t[s]/255)*255):t[s]=rr(t[s]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zy=0;class P0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=mo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(td(o[u].image)):l.push(td(o[u]))}else l=td(o);s.url=l}return t||(e.images[this.uuid]=s),s}}function td(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ky.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qy=0;class Hn extends ps{constructor(e=Hn.DEFAULT_IMAGE,t=Hn.DEFAULT_MAPPING,s=cs,o=cs,l=Ui,u=us,d=Ai,h=ar,m=Hn.DEFAULT_ANISOTROPY,x=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=mo(),this.name="",this.source=new P0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=h,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==x0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jd:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case Wd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jd:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case Wd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=x0;Hn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,t=0,s=0,o=1){qt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*s+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*s+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*s+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*s+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l;const h=e.elements,m=h[0],x=h[4],g=h[8],y=h[1],M=h[5],w=h[9],T=h[2],S=h[6],v=h[10];if(Math.abs(x-y)<.01&&Math.abs(g-T)<.01&&Math.abs(w-S)<.01){if(Math.abs(x+y)<.1&&Math.abs(g+T)<.1&&Math.abs(w+S)<.1&&Math.abs(m+M+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(m+1)/2,R=(M+1)/2,z=(v+1)/2,F=(x+y)/4,I=(g+T)/4,B=(w+S)/4;return D>R&&D>z?D<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(D),o=F/s,l=I/s):R>z?R<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(R),s=F/o,l=B/o):z<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(z),s=I/l,o=B/l),this.set(s,o,l,t),this}let L=Math.sqrt((S-w)*(S-w)+(g-T)*(g-T)+(y-x)*(y-x));return Math.abs(L)<.001&&(L=1),this.x=(S-w)/L,this.y=(g-T)/L,this.z=(y-x)/L,this.w=Math.acos((m+M+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jy extends ps{constructor(e=1,t=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);const o={width:e,height:t,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const l=new Hn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);l.flipY=!1,l.generateMipmaps=s.generateMipmaps,l.internalFormat=s.internalFormat,this.textures=[];const u=s.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,o=e.textures.length;s<o;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new P0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fs extends Jy{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class D0 extends Hn{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class e1 extends Hn{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hs{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,u,d){let h=s[o+0],m=s[o+1],x=s[o+2],g=s[o+3];const y=l[u+0],M=l[u+1],w=l[u+2],T=l[u+3];if(d===0){e[t+0]=h,e[t+1]=m,e[t+2]=x,e[t+3]=g;return}if(d===1){e[t+0]=y,e[t+1]=M,e[t+2]=w,e[t+3]=T;return}if(g!==T||h!==y||m!==M||x!==w){let S=1-d;const v=h*y+m*M+x*w+g*T,L=v>=0?1:-1,D=1-v*v;if(D>Number.EPSILON){const z=Math.sqrt(D),F=Math.atan2(z,v*L);S=Math.sin(S*F)/z,d=Math.sin(d*F)/z}const R=d*L;if(h=h*S+y*R,m=m*S+M*R,x=x*S+w*R,g=g*S+T*R,S===1-d){const z=1/Math.sqrt(h*h+m*m+x*x+g*g);h*=z,m*=z,x*=z,g*=z}}e[t]=h,e[t+1]=m,e[t+2]=x,e[t+3]=g}static multiplyQuaternionsFlat(e,t,s,o,l,u){const d=s[o],h=s[o+1],m=s[o+2],x=s[o+3],g=l[u],y=l[u+1],M=l[u+2],w=l[u+3];return e[t]=d*w+x*g+h*M-m*y,e[t+1]=h*w+x*y+m*g-d*M,e[t+2]=m*w+x*M+d*y-h*g,e[t+3]=x*w-d*g-h*y-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,m=d(s/2),x=d(o/2),g=d(l/2),y=h(s/2),M=h(o/2),w=h(l/2);switch(u){case"XYZ":this._x=y*x*g+m*M*w,this._y=m*M*g-y*x*w,this._z=m*x*w+y*M*g,this._w=m*x*g-y*M*w;break;case"YXZ":this._x=y*x*g+m*M*w,this._y=m*M*g-y*x*w,this._z=m*x*w-y*M*g,this._w=m*x*g+y*M*w;break;case"ZXY":this._x=y*x*g-m*M*w,this._y=m*M*g+y*x*w,this._z=m*x*w+y*M*g,this._w=m*x*g-y*M*w;break;case"ZYX":this._x=y*x*g-m*M*w,this._y=m*M*g+y*x*w,this._z=m*x*w-y*M*g,this._w=m*x*g+y*M*w;break;case"YZX":this._x=y*x*g+m*M*w,this._y=m*M*g+y*x*w,this._z=m*x*w-y*M*g,this._w=m*x*g-y*M*w;break;case"XZY":this._x=y*x*g-m*M*w,this._y=m*M*g-y*x*w,this._z=m*x*w+y*M*g,this._w=m*x*g+y*M*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],o=t[4],l=t[8],u=t[1],d=t[5],h=t[9],m=t[2],x=t[6],g=t[10],y=s+d+g;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(x-h)*M,this._y=(l-m)*M,this._z=(u-o)*M}else if(s>d&&s>g){const M=2*Math.sqrt(1+s-d-g);this._w=(x-h)/M,this._x=.25*M,this._y=(o+u)/M,this._z=(l+m)/M}else if(d>g){const M=2*Math.sqrt(1+d-s-g);this._w=(l-m)/M,this._x=(o+u)/M,this._y=.25*M,this._z=(h+x)/M}else{const M=2*Math.sqrt(1+g-s-d);this._w=(u-o)/M,this._x=(l+m)/M,this._y=(h+x)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tn(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,o=e._y,l=e._z,u=e._w,d=t._x,h=t._y,m=t._z,x=t._w;return this._x=s*x+u*d+o*m-l*h,this._y=o*x+u*h+l*d-s*m,this._z=l*x+u*m+s*h-o*d,this._w=u*x-s*d-o*h-l*m,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const s=this._x,o=this._y,l=this._z,u=this._w;let d=u*e._w+s*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=s,this._y=o,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const M=1-t;return this._w=M*u+t*this._w,this._x=M*s+t*this._x,this._y=M*o+t*this._y,this._z=M*l+t*this._z,this.normalize(),this}const m=Math.sqrt(h),x=Math.atan2(m,d),g=Math.sin((1-t)*x)/m,y=Math.sin(t*x)/m;return this._w=u*g+this._w*y,this._x=s*g+this._x*y,this._y=o*g+this._y*y,this._z=l*g+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ee{constructor(e=0,t=0,s=0){ee.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ym.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ym.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,s=this.y,o=this.z,l=e.x,u=e.y,d=e.z,h=e.w,m=2*(u*o-d*s),x=2*(d*t-l*o),g=2*(l*s-u*t);return this.x=t+h*m+u*g-d*x,this.y=s+h*x+d*m-l*g,this.z=o+h*g+l*x-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,o=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*u-s*h,this.z=s*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return nd.copy(this).projectOnVector(e),this.sub(nd)}reflect(e){return this.sub(nd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Tn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nd=new ee,Ym=new hs;class go{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,Mi):Mi.fromBufferAttribute(l,u),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wl.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),wl.copy(s.boundingBox)),wl.applyMatrix4(e.matrixWorld),this.union(wl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ja),bl.subVectors(this.max,Ja),Vs.subVectors(e.a,Ja),Gs.subVectors(e.b,Ja),js.subVectors(e.c,Ja),Cr.subVectors(Gs,Vs),Rr.subVectors(js,Gs),Jr.subVectors(Vs,js);let t=[0,-Cr.z,Cr.y,0,-Rr.z,Rr.y,0,-Jr.z,Jr.y,Cr.z,0,-Cr.x,Rr.z,0,-Rr.x,Jr.z,0,-Jr.x,-Cr.y,Cr.x,0,-Rr.y,Rr.x,0,-Jr.y,Jr.x,0];return!id(t,Vs,Gs,js,bl)||(t=[1,0,0,0,1,0,0,0,1],!id(t,Vs,Gs,js,bl))?!1:(Tl.crossVectors(Cr,Rr),t=[Tl.x,Tl.y,Tl.z],id(t,Vs,Gs,js,bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const qi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],Mi=new ee,wl=new go,Vs=new ee,Gs=new ee,js=new ee,Cr=new ee,Rr=new ee,Jr=new ee,Ja=new ee,bl=new ee,Tl=new ee,es=new ee;function id(r,e,t,s,o){for(let l=0,u=r.length-3;l<=u;l+=3){es.fromArray(r,l);const d=o.x*Math.abs(es.x)+o.y*Math.abs(es.y)+o.z*Math.abs(es.z),h=e.dot(es),m=t.dot(es),x=s.dot(es);if(Math.max(-Math.max(h,m,x),Math.min(h,m,x))>d)return!1}return!0}const t1=new go,eo=new ee,rd=new ee;class zf{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):t1.setFromPoints(e).getCenter(s);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);const t=eo.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(eo,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(rd)),this.expandByPoint(eo.copy(e.center).sub(rd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ki=new ee,sd=new ee,Al=new ee,Nr=new ee,ad=new ee,Cl=new ee,od=new ee;class Hf{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){sd.copy(e).add(t).multiplyScalar(.5),Al.copy(t).sub(e).normalize(),Nr.copy(this.origin).sub(sd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Al),d=Nr.dot(this.direction),h=-Nr.dot(Al),m=Nr.lengthSq(),x=Math.abs(1-u*u);let g,y,M,w;if(x>0)if(g=u*h-d,y=u*d-h,w=l*x,g>=0)if(y>=-w)if(y<=w){const T=1/x;g*=T,y*=T,M=g*(g+u*y+2*d)+y*(u*g+y+2*h)+m}else y=l,g=Math.max(0,-(u*y+d)),M=-g*g+y*(y+2*h)+m;else y=-l,g=Math.max(0,-(u*y+d)),M=-g*g+y*(y+2*h)+m;else y<=-w?(g=Math.max(0,-(-u*l+d)),y=g>0?-l:Math.min(Math.max(-l,-h),l),M=-g*g+y*(y+2*h)+m):y<=w?(g=0,y=Math.min(Math.max(-l,-h),l),M=y*(y+2*h)+m):(g=Math.max(0,-(u*l+d)),y=g>0?l:Math.min(Math.max(-l,-h),l),M=-g*g+y*(y+2*h)+m);else y=u>0?-l:l,g=Math.max(0,-(u*y+d)),M=-g*g+y*(y+2*h)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(sd).addScaledVector(Al,y),M}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);const s=Ki.dot(this.direction),o=Ki.dot(Ki)-s*s,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=s-u,h=s+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,u,d,h;const m=1/this.direction.x,x=1/this.direction.y,g=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,o=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,o=(e.min.x-y.x)*m),x>=0?(l=(e.min.y-y.y)*x,u=(e.max.y-y.y)*x):(l=(e.max.y-y.y)*x,u=(e.min.y-y.y)*x),s>u||l>o||((l>s||isNaN(s))&&(s=l),(u<o||isNaN(o))&&(o=u),g>=0?(d=(e.min.z-y.z)*g,h=(e.max.z-y.z)*g):(d=(e.max.z-y.z)*g,h=(e.min.z-y.z)*g),s>h||d>o)||((d>s||s!==s)&&(s=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,s,o,l){ad.subVectors(t,e),Cl.subVectors(s,e),od.crossVectors(ad,Cl);let u=this.direction.dot(od),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Nr.subVectors(this.origin,e);const h=d*this.direction.dot(Cl.crossVectors(Nr,Cl));if(h<0)return null;const m=d*this.direction.dot(ad.cross(Nr));if(m<0||h+m>u)return null;const x=-d*Nr.dot(od);return x<0?null:this.at(x/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt{constructor(e,t,s,o,l,u,d,h,m,x,g,y,M,w,T,S){Xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,d,h,m,x,g,y,M,w,T,S)}set(e,t,s,o,l,u,d,h,m,x,g,y,M,w,T,S){const v=this.elements;return v[0]=e,v[4]=t,v[8]=s,v[12]=o,v[1]=l,v[5]=u,v[9]=d,v[13]=h,v[2]=m,v[6]=x,v[10]=g,v[14]=y,v[3]=M,v[7]=w,v[11]=T,v[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,s=e.elements,o=1/Ws.setFromMatrixColumn(e,0).length(),l=1/Ws.setFromMatrixColumn(e,1).length(),u=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*u,t[9]=s[9]*u,t[10]=s[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,o=e.y,l=e.z,u=Math.cos(s),d=Math.sin(s),h=Math.cos(o),m=Math.sin(o),x=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const y=u*x,M=u*g,w=d*x,T=d*g;t[0]=h*x,t[4]=-h*g,t[8]=m,t[1]=M+w*m,t[5]=y-T*m,t[9]=-d*h,t[2]=T-y*m,t[6]=w+M*m,t[10]=u*h}else if(e.order==="YXZ"){const y=h*x,M=h*g,w=m*x,T=m*g;t[0]=y+T*d,t[4]=w*d-M,t[8]=u*m,t[1]=u*g,t[5]=u*x,t[9]=-d,t[2]=M*d-w,t[6]=T+y*d,t[10]=u*h}else if(e.order==="ZXY"){const y=h*x,M=h*g,w=m*x,T=m*g;t[0]=y-T*d,t[4]=-u*g,t[8]=w+M*d,t[1]=M+w*d,t[5]=u*x,t[9]=T-y*d,t[2]=-u*m,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const y=u*x,M=u*g,w=d*x,T=d*g;t[0]=h*x,t[4]=w*m-M,t[8]=y*m+T,t[1]=h*g,t[5]=T*m+y,t[9]=M*m-w,t[2]=-m,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const y=u*h,M=u*m,w=d*h,T=d*m;t[0]=h*x,t[4]=T-y*g,t[8]=w*g+M,t[1]=g,t[5]=u*x,t[9]=-d*x,t[2]=-m*x,t[6]=M*g+w,t[10]=y-T*g}else if(e.order==="XZY"){const y=u*h,M=u*m,w=d*h,T=d*m;t[0]=h*x,t[4]=-g,t[8]=m*x,t[1]=y*g+T,t[5]=u*x,t[9]=M*g-w,t[2]=w*g-M,t[6]=d*x,t[10]=T*g+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n1,e,i1)}lookAt(e,t,s){const o=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Pr.crossVectors(s,Xn),Pr.lengthSq()===0&&(Math.abs(s.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Pr.crossVectors(s,Xn)),Pr.normalize(),Rl.crossVectors(Xn,Pr),o[0]=Pr.x,o[4]=Rl.x,o[8]=Xn.x,o[1]=Pr.y,o[5]=Rl.y,o[9]=Xn.y,o[2]=Pr.z,o[6]=Rl.z,o[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],d=s[4],h=s[8],m=s[12],x=s[1],g=s[5],y=s[9],M=s[13],w=s[2],T=s[6],S=s[10],v=s[14],L=s[3],D=s[7],R=s[11],z=s[15],F=o[0],I=o[4],B=o[8],P=o[12],N=o[1],H=o[5],re=o[9],K=o[13],se=o[2],le=o[6],Z=o[10],fe=o[14],V=o[3],ue=o[7],oe=o[11],k=o[15];return l[0]=u*F+d*N+h*se+m*V,l[4]=u*I+d*H+h*le+m*ue,l[8]=u*B+d*re+h*Z+m*oe,l[12]=u*P+d*K+h*fe+m*k,l[1]=x*F+g*N+y*se+M*V,l[5]=x*I+g*H+y*le+M*ue,l[9]=x*B+g*re+y*Z+M*oe,l[13]=x*P+g*K+y*fe+M*k,l[2]=w*F+T*N+S*se+v*V,l[6]=w*I+T*H+S*le+v*ue,l[10]=w*B+T*re+S*Z+v*oe,l[14]=w*P+T*K+S*fe+v*k,l[3]=L*F+D*N+R*se+z*V,l[7]=L*I+D*H+R*le+z*ue,l[11]=L*B+D*re+R*Z+z*oe,l[15]=L*P+D*K+R*fe+z*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],u=e[1],d=e[5],h=e[9],m=e[13],x=e[2],g=e[6],y=e[10],M=e[14],w=e[3],T=e[7],S=e[11],v=e[15];return w*(+l*h*g-o*m*g-l*d*y+s*m*y+o*d*M-s*h*M)+T*(+t*h*M-t*m*y+l*u*y-o*u*M+o*m*x-l*h*x)+S*(+t*m*g-t*d*M-l*u*g+s*u*M+l*d*x-s*m*x)+v*(-o*d*x-t*h*g+t*d*y+o*u*g-s*u*y+s*h*x)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],x=e[8],g=e[9],y=e[10],M=e[11],w=e[12],T=e[13],S=e[14],v=e[15],L=g*S*m-T*y*m+T*h*M-d*S*M-g*h*v+d*y*v,D=w*y*m-x*S*m-w*h*M+u*S*M+x*h*v-u*y*v,R=x*T*m-w*g*m+w*d*M-u*T*M-x*d*v+u*g*v,z=w*g*h-x*T*h-w*d*y+u*T*y+x*d*S-u*g*S,F=t*L+s*D+o*R+l*z;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/F;return e[0]=L*I,e[1]=(T*y*l-g*S*l-T*o*M+s*S*M+g*o*v-s*y*v)*I,e[2]=(d*S*l-T*h*l+T*o*m-s*S*m-d*o*v+s*h*v)*I,e[3]=(g*h*l-d*y*l-g*o*m+s*y*m+d*o*M-s*h*M)*I,e[4]=D*I,e[5]=(x*S*l-w*y*l+w*o*M-t*S*M-x*o*v+t*y*v)*I,e[6]=(w*h*l-u*S*l-w*o*m+t*S*m+u*o*v-t*h*v)*I,e[7]=(u*y*l-x*h*l+x*o*m-t*y*m-u*o*M+t*h*M)*I,e[8]=R*I,e[9]=(w*g*l-x*T*l-w*s*M+t*T*M+x*s*v-t*g*v)*I,e[10]=(u*T*l-w*d*l+w*s*m-t*T*m-u*s*v+t*d*v)*I,e[11]=(x*d*l-u*g*l-x*s*m+t*g*m+u*s*M-t*d*M)*I,e[12]=z*I,e[13]=(x*T*o-w*g*o+w*s*y-t*T*y-x*s*S+t*g*S)*I,e[14]=(w*d*o-u*T*o-w*s*h+t*T*h+u*s*S-t*d*S)*I,e[15]=(u*g*o-x*d*o+x*s*h-t*g*h-u*s*y+t*d*y)*I,this}scale(e){const t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),o=Math.sin(t),l=1-s,u=e.x,d=e.y,h=e.z,m=l*u,x=l*d;return this.set(m*u+s,m*d-o*h,m*h+o*d,0,m*d+o*h,x*d+s,x*h-o*u,0,m*h-o*d,x*h+o*u,l*h*h+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,u){return this.set(1,s,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){const o=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,m=l+l,x=u+u,g=d+d,y=l*m,M=l*x,w=l*g,T=u*x,S=u*g,v=d*g,L=h*m,D=h*x,R=h*g,z=s.x,F=s.y,I=s.z;return o[0]=(1-(T+v))*z,o[1]=(M+R)*z,o[2]=(w-D)*z,o[3]=0,o[4]=(M-R)*F,o[5]=(1-(y+v))*F,o[6]=(S+L)*F,o[7]=0,o[8]=(w+D)*I,o[9]=(S-L)*I,o[10]=(1-(y+T))*I,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){const o=this.elements;let l=Ws.set(o[0],o[1],o[2]).length();const u=Ws.set(o[4],o[5],o[6]).length(),d=Ws.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Ei.copy(this);const m=1/l,x=1/u,g=1/d;return Ei.elements[0]*=m,Ei.elements[1]*=m,Ei.elements[2]*=m,Ei.elements[4]*=x,Ei.elements[5]*=x,Ei.elements[6]*=x,Ei.elements[8]*=g,Ei.elements[9]*=g,Ei.elements[10]*=g,t.setFromRotationMatrix(Ei),s.x=l,s.y=u,s.z=d,this}makePerspective(e,t,s,o,l,u,d=ir){const h=this.elements,m=2*l/(t-e),x=2*l/(s-o),g=(t+e)/(t-e),y=(s+o)/(s-o);let M,w;if(d===ir)M=-(u+l)/(u-l),w=-2*u*l/(u-l);else if(d===ec)M=-u/(u-l),w=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=m,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=x,h[9]=y,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,s,o,l,u,d=ir){const h=this.elements,m=1/(t-e),x=1/(s-o),g=1/(u-l),y=(t+e)*m,M=(s+o)*x;let w,T;if(d===ir)w=(u+l)*g,T=-2*g;else if(d===ec)w=l*g,T=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*m,h[4]=0,h[8]=0,h[12]=-y,h[1]=0,h[5]=2*x,h[9]=0,h[13]=-M,h[2]=0,h[6]=0,h[10]=T,h[14]=-w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const Ws=new ee,Ei=new Xt,n1=new ee(0,0,0),i1=new ee(1,1,1),Pr=new ee,Rl=new ee,Xn=new ee,$m=new Xt,qm=new hs;class Bi{constructor(e=0,t=0,s=0,o=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],m=o[5],x=o[9],g=o[2],y=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(Tn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,M),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Tn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(Tn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Tn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(Tn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,m),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Tn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-x,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return $m.makeRotationFromQuaternion(e),this.setFromRotationMatrix($m,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qm.setFromEuler(this),this.setFromQuaternion(qm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class Vf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let r1=0;const Km=new ee,Xs=new hs,Zi=new Xt,Nl=new ee,to=new ee,s1=new ee,a1=new hs,Zm=new ee(1,0,0),Qm=new ee(0,1,0),Jm=new ee(0,0,1),eg={type:"added"},o1={type:"removed"},Ys={type:"childadded",child:null},ld={type:"childremoved",child:null};class gn extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new ee,t=new Bi,s=new hs,o=new ee(1,1,1);function l(){s.setFromEuler(t,!1)}function u(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Xt},normalMatrix:{value:new pt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Zm,e)}rotateY(e){return this.rotateOnAxis(Qm,e)}rotateZ(e){return this.rotateOnAxis(Jm,e)}translateOnAxis(e,t){return Km.copy(e).applyQuaternion(this.quaternion),this.position.add(Km.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zm,e)}translateY(e){return this.translateOnAxis(Qm,e)}translateZ(e){return this.translateOnAxis(Jm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Nl.copy(e):Nl.set(e,t,s);const o=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(to,Nl,this.up):Zi.lookAt(Nl,to,this.up),this.quaternion.setFromRotationMatrix(Zi),o&&(Zi.extractRotation(o.matrixWorld),Xs.setFromRotationMatrix(Zi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eg),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o1),ld.child=e,this.dispatchEvent(ld),ld.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eg),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){const u=this.children[s].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,s1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,a1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let m=0,x=h.length;m<x;m++){const g=h[m];l(e.shapes,g)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,m=this.material.length;h<m;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),m=u(e.textures),x=u(e.images),g=u(e.shapes),y=u(e.skeletons),M=u(e.animations),w=u(e.nodes);d.length>0&&(s.geometries=d),h.length>0&&(s.materials=h),m.length>0&&(s.textures=m),x.length>0&&(s.images=x),g.length>0&&(s.shapes=g),y.length>0&&(s.skeletons=y),M.length>0&&(s.animations=M),w.length>0&&(s.nodes=w)}return s.object=o,s;function u(d){const h=[];for(const m in d){const x=d[m];delete x.metadata,h.push(x)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}}gn.DEFAULT_UP=new ee(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new ee,Qi=new ee,cd=new ee,Ji=new ee,$s=new ee,qs=new ee,tg=new ee,ud=new ee,dd=new ee,fd=new ee,hd=new qt,pd=new qt,md=new qt;class Ti{constructor(e=new ee,t=new ee,s=new ee){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),wi.subVectors(e,t),o.cross(wi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){wi.subVectors(o,t),Qi.subVectors(s,t),cd.subVectors(e,t);const u=wi.dot(wi),d=wi.dot(Qi),h=wi.dot(cd),m=Qi.dot(Qi),x=Qi.dot(cd),g=u*m-d*d;if(g===0)return l.set(0,0,0),null;const y=1/g,M=(m*h-d*x)*y,w=(u*x-d*h)*y;return l.set(1-M-w,w,M)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,s,o,l,u,d,h){return this.getBarycoord(e,t,s,o,Ji)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Ji.x),h.addScaledVector(u,Ji.y),h.addScaledVector(d,Ji.z),h)}static getInterpolatedAttribute(e,t,s,o,l,u){return hd.setScalar(0),pd.setScalar(0),md.setScalar(0),hd.fromBufferAttribute(e,t),pd.fromBufferAttribute(e,s),md.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(hd,l.x),u.addScaledVector(pd,l.y),u.addScaledVector(md,l.z),u}static isFrontFacing(e,t,s,o){return wi.subVectors(s,t),Qi.subVectors(e,t),wi.cross(Qi).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),wi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return Ti.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return Ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,o=this.b,l=this.c;let u,d;$s.subVectors(o,s),qs.subVectors(l,s),ud.subVectors(e,s);const h=$s.dot(ud),m=qs.dot(ud);if(h<=0&&m<=0)return t.copy(s);dd.subVectors(e,o);const x=$s.dot(dd),g=qs.dot(dd);if(x>=0&&g<=x)return t.copy(o);const y=h*g-x*m;if(y<=0&&h>=0&&x<=0)return u=h/(h-x),t.copy(s).addScaledVector($s,u);fd.subVectors(e,l);const M=$s.dot(fd),w=qs.dot(fd);if(w>=0&&M<=w)return t.copy(l);const T=M*m-h*w;if(T<=0&&m>=0&&w<=0)return d=m/(m-w),t.copy(s).addScaledVector(qs,d);const S=x*w-M*g;if(S<=0&&g-x>=0&&M-w>=0)return tg.subVectors(l,o),d=(g-x)/(g-x+(M-w)),t.copy(o).addScaledVector(tg,d);const v=1/(S+T+y);return u=T*v,d=y*v,t.copy(s).addScaledVector($s,u).addScaledVector(qs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const L0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},Pl={h:0,s:0,l:0};function gd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class bt{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,s,o=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=s,Ct.toWorkingColorSpace(this,o),this}setHSL(e,t,s,o=Ct.workingColorSpace){if(e=jy(e,1),t=Tn(t,0,1),s=Tn(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,u=2*s-l;this.r=gd(u,l,e+1/3),this.g=gd(u,l,e),this.b=gd(u,l,e-1/3)}return Ct.toWorkingColorSpace(this,o),this}setStyle(e,t=ci){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ci){const s=L0[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return Ct.fromWorkingColorSpace(wn.copy(this),e),Math.round(Tn(wn.r*255,0,255))*65536+Math.round(Tn(wn.g*255,0,255))*256+Math.round(Tn(wn.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(wn.copy(this),t);const s=wn.r,o=wn.g,l=wn.b,u=Math.max(s,o,l),d=Math.min(s,o,l);let h,m;const x=(d+u)/2;if(d===u)h=0,m=0;else{const g=u-d;switch(m=x<=.5?g/(u+d):g/(2-u-d),u){case s:h=(o-l)/g+(o<l?6:0);break;case o:h=(l-s)/g+2;break;case l:h=(s-o)/g+4;break}h/=6}return e.h=h,e.s=m,e.l=x,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=ci){Ct.fromWorkingColorSpace(wn.copy(this),e);const t=wn.r,s=wn.g,o=wn.b;return e!==ci?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,t,s){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(Pl);const s=Ju(Dr.h,Pl.h,t),o=Ju(Dr.s,Pl.s,t),l=Ju(Dr.l,Pl.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new bt;bt.NAMES=L0;let l1=0;class xo extends ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=mo(),this.name="",this.blending=ra,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ld,this.blendDst=Fd,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==ra&&(s.blending=this.blending),this.side!==sr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Ld&&(s.blendSrc=this.blendSrc),this.blendDst!==Fd&&(s.blendDst=this.blendDst),this.blendEquation!==as&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==la&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bm&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(s.textures=l),u.length>0&&(s.images=u)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class nc extends xo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=m0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new ee,Dl=new ut;class ki{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=Om,this.updateRanges=[],this.gpuType=nr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Dl.fromBufferAttribute(this,t),Dl.applyMatrix3(e),this.setXY(t,Dl.x,Dl.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=Qa(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Bn(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qa(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qa(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qa(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),s=Bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),s=Bn(s,this.array),o=Bn(o,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),s=Bn(s,this.array),o=Bn(o,this.array),l=Bn(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Om&&(e.usage=this.usage),e}}class F0 extends ki{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class I0 extends ki{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class qn extends ki{constructor(e,t,s){super(new Float32Array(e),t,s)}}let c1=0;const oi=new Xt,xd=new gn,Ks=new ee,Yn=new go,no=new go,fn=new ee;class or extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(N0(e)?I0:F0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new pt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,s){return oi.makeTranslation(e,t,s),this.applyMatrix4(oi),this}scale(e,t,s){return oi.makeScale(e,t,s),this.applyMatrix4(oi),this}lookAt(e){return xd.lookAt(e),xd.updateMatrix(),this.applyMatrix4(xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];s.push(u.x,u.y,u.z||0)}this.setAttribute("position",new qn(s,3))}else{for(let s=0,o=t.count;s<o;s++){const l=e[s];t.setXYZ(s,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new go);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];Yn.setFromBufferAttribute(l),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zf);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){const s=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];no.setFromBufferAttribute(d),this.morphTargetsRelative?(fn.addVectors(Yn.min,no.min),Yn.expandByPoint(fn),fn.addVectors(Yn.max,no.max),Yn.expandByPoint(fn)):(Yn.expandByPoint(no.min),Yn.expandByPoint(no.max))}Yn.getCenter(s);let o=0;for(let l=0,u=e.count;l<u;l++)fn.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(fn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let m=0,x=d.count;m<x;m++)fn.fromBufferAttribute(d,m),h&&(Ks.fromBufferAttribute(e,m),fn.add(Ks)),o=Math.max(o,s.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ki(new Float32Array(4*s.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let B=0;B<s.count;B++)d[B]=new ee,h[B]=new ee;const m=new ee,x=new ee,g=new ee,y=new ut,M=new ut,w=new ut,T=new ee,S=new ee;function v(B,P,N){m.fromBufferAttribute(s,B),x.fromBufferAttribute(s,P),g.fromBufferAttribute(s,N),y.fromBufferAttribute(l,B),M.fromBufferAttribute(l,P),w.fromBufferAttribute(l,N),x.sub(m),g.sub(m),M.sub(y),w.sub(y);const H=1/(M.x*w.y-w.x*M.y);isFinite(H)&&(T.copy(x).multiplyScalar(w.y).addScaledVector(g,-M.y).multiplyScalar(H),S.copy(g).multiplyScalar(M.x).addScaledVector(x,-w.x).multiplyScalar(H),d[B].add(T),d[P].add(T),d[N].add(T),h[B].add(S),h[P].add(S),h[N].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let B=0,P=L.length;B<P;++B){const N=L[B],H=N.start,re=N.count;for(let K=H,se=H+re;K<se;K+=3)v(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const D=new ee,R=new ee,z=new ee,F=new ee;function I(B){z.fromBufferAttribute(o,B),F.copy(z);const P=d[B];D.copy(P),D.sub(z.multiplyScalar(z.dot(P))).normalize(),R.crossVectors(F,P);const H=R.dot(h[B])<0?-1:1;u.setXYZW(B,D.x,D.y,D.z,H)}for(let B=0,P=L.length;B<P;++B){const N=L[B],H=N.start,re=N.count;for(let K=H,se=H+re;K<se;K+=3)I(e.getX(K+0)),I(e.getX(K+1)),I(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ki(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let y=0,M=s.count;y<M;y++)s.setXYZ(y,0,0,0);const o=new ee,l=new ee,u=new ee,d=new ee,h=new ee,m=new ee,x=new ee,g=new ee;if(e)for(let y=0,M=e.count;y<M;y+=3){const w=e.getX(y+0),T=e.getX(y+1),S=e.getX(y+2);o.fromBufferAttribute(t,w),l.fromBufferAttribute(t,T),u.fromBufferAttribute(t,S),x.subVectors(u,l),g.subVectors(o,l),x.cross(g),d.fromBufferAttribute(s,w),h.fromBufferAttribute(s,T),m.fromBufferAttribute(s,S),d.add(x),h.add(x),m.add(x),s.setXYZ(w,d.x,d.y,d.z),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let y=0,M=t.count;y<M;y+=3)o.fromBufferAttribute(t,y+0),l.fromBufferAttribute(t,y+1),u.fromBufferAttribute(t,y+2),x.subVectors(u,l),g.subVectors(o,l),x.cross(g),s.setXYZ(y+0,x.x,x.y,x.z),s.setXYZ(y+1,x.x,x.y,x.z),s.setXYZ(y+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(d,h){const m=d.array,x=d.itemSize,g=d.normalized,y=new m.constructor(h.length*x);let M=0,w=0;for(let T=0,S=h.length;T<S;T++){d.isInterleavedBufferAttribute?M=h[T]*d.data.stride+d.offset:M=h[T]*x;for(let v=0;v<x;v++)y[w++]=m[M++]}return new ki(y,x,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new or,s=this.index.array,o=this.attributes;for(const d in o){const h=o[d],m=e(h,s);t.setAttribute(d,m)}const l=this.morphAttributes;for(const d in l){const h=[],m=l[d];for(let x=0,g=m.length;x<g;x++){const y=m[x],M=e(y,s);h.push(M)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const m=u[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(e[m]=h[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const h in s){const m=s[h];e.data.attributes[h]=m.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],x=[];for(let g=0,y=m.length;g<y;g++){const M=m[g];x.push(M.toJSON(e.data))}x.length>0&&(o[h]=x,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(t));const o=e.attributes;for(const m in o){const x=o[m];this.setAttribute(m,x.clone(t))}const l=e.morphAttributes;for(const m in l){const x=[],g=l[m];for(let y=0,M=g.length;y<M;y++)x.push(g[y].clone(t));this.morphAttributes[m]=x}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,x=u.length;m<x;m++){const g=u[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ng=new Xt,ts=new Hf,Ll=new zf,ig=new ee,Fl=new ee,Il=new ee,Ul=new ee,_d=new ee,kl=new ee,rg=new ee,Bl=new ee;class Mt extends gn{constructor(e=new or,t=new nc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const s=this.geometry,o=s.attributes.position,l=s.morphAttributes.position,u=s.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){kl.set(0,0,0);for(let h=0,m=l.length;h<m;h++){const x=d[h],g=l[h];x!==0&&(_d.fromBufferAttribute(g,e),u?kl.addScaledVector(_d,x):kl.addScaledVector(_d.sub(t),x))}t.add(kl)}return t}raycast(e,t){const s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Ll.copy(s.boundingSphere),Ll.applyMatrix4(l),ts.copy(e.ray).recast(e.near),!(Ll.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ll,ig)===null||ts.origin.distanceToSquared(ig)>(e.far-e.near)**2))&&(ng.copy(l).invert(),ts.copy(e.ray).applyMatrix4(ng),!(s.boundingBox!==null&&ts.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,s){let o;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,m=l.attributes.uv,x=l.attributes.uv1,g=l.attributes.normal,y=l.groups,M=l.drawRange;if(d!==null)if(Array.isArray(u))for(let w=0,T=y.length;w<T;w++){const S=y[w],v=u[S.materialIndex],L=Math.max(S.start,M.start),D=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let R=L,z=D;R<z;R+=3){const F=d.getX(R),I=d.getX(R+1),B=d.getX(R+2);o=Ol(this,v,e,s,m,x,g,F,I,B),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const w=Math.max(0,M.start),T=Math.min(d.count,M.start+M.count);for(let S=w,v=T;S<v;S+=3){const L=d.getX(S),D=d.getX(S+1),R=d.getX(S+2);o=Ol(this,u,e,s,m,x,g,L,D,R),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let w=0,T=y.length;w<T;w++){const S=y[w],v=u[S.materialIndex],L=Math.max(S.start,M.start),D=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let R=L,z=D;R<z;R+=3){const F=R,I=R+1,B=R+2;o=Ol(this,v,e,s,m,x,g,F,I,B),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const w=Math.max(0,M.start),T=Math.min(h.count,M.start+M.count);for(let S=w,v=T;S<v;S+=3){const L=S,D=S+1,R=S+2;o=Ol(this,u,e,s,m,x,g,L,D,R),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function u1(r,e,t,s,o,l,u,d){let h;if(e.side===zn?h=s.intersectTriangle(u,l,o,!0,d):h=s.intersectTriangle(o,l,u,e.side===sr,d),h===null)return null;Bl.copy(d),Bl.applyMatrix4(r.matrixWorld);const m=t.ray.origin.distanceTo(Bl);return m<t.near||m>t.far?null:{distance:m,point:Bl.clone(),object:r}}function Ol(r,e,t,s,o,l,u,d,h,m){r.getVertexPosition(d,Fl),r.getVertexPosition(h,Il),r.getVertexPosition(m,Ul);const x=u1(r,e,t,s,Fl,Il,Ul,rg);if(x){const g=new ee;Ti.getBarycoord(rg,Fl,Il,Ul,g),o&&(x.uv=Ti.getInterpolatedAttribute(o,d,h,m,g,new ut)),l&&(x.uv1=Ti.getInterpolatedAttribute(l,d,h,m,g,new ut)),u&&(x.normal=Ti.getInterpolatedAttribute(u,d,h,m,g,new ee),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const y={a:d,b:h,c:m,normal:new ee,materialIndex:0};Ti.getNormal(Fl,Il,Ul,y.normal),x.face=y,x.barycoord=g}return x}class bn extends or{constructor(e=1,t=1,s=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],m=[],x=[],g=[];let y=0,M=0;w("z","y","x",-1,-1,s,t,e,u,l,0),w("z","y","x",1,-1,s,t,-e,u,l,1),w("x","z","y",1,1,e,s,t,o,u,2),w("x","z","y",1,-1,e,s,-t,o,u,3),w("x","y","z",1,-1,e,t,s,o,l,4),w("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(h),this.setAttribute("position",new qn(m,3)),this.setAttribute("normal",new qn(x,3)),this.setAttribute("uv",new qn(g,2));function w(T,S,v,L,D,R,z,F,I,B,P){const N=R/I,H=z/B,re=R/2,K=z/2,se=F/2,le=I+1,Z=B+1;let fe=0,V=0;const ue=new ee;for(let oe=0;oe<Z;oe++){const k=oe*H-K;for(let ie=0;ie<le;ie++){const Pe=ie*N-re;ue[T]=Pe*L,ue[S]=k*D,ue[v]=se,m.push(ue.x,ue.y,ue.z),ue[T]=0,ue[S]=0,ue[v]=F>0?1:-1,x.push(ue.x,ue.y,ue.z),g.push(ie/I),g.push(1-oe/B),fe+=1}}for(let oe=0;oe<B;oe++)for(let k=0;k<I;k++){const ie=y+k+le*oe,Pe=y+k+le*(oe+1),J=y+(k+1)+le*(oe+1),he=y+(k+1)+le*oe;h.push(ie,Pe,he),h.push(Pe,J,he),V+=6}d.addGroup(M,V,P),M+=V,y+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ha(r){const e={};for(const t in r){e[t]={};for(const s in r[t]){const o=r[t][s];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone():Array.isArray(o)?e[t][s]=o.slice():e[t][s]=o}}return e}function Nn(r){const e={};for(let t=0;t<r.length;t++){const s=ha(r[t]);for(const o in s)e[o]=s[o]}return e}function d1(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function U0(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const f1={clone:ha,merge:Nn};var h1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Or extends xo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h1,this.fragmentShader=p1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=d1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}}class k0 extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=ir}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Lr=new ee,sg=new ut,ag=new ut;class ui extends k0{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Kl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vf*2*Math.atan(Math.tan(Kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,sg,ag),t.subVectors(ag,sg)}setViewOffset(e,t,s,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Kl*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,m=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*s/m,o*=u.width/h,s*=u.height/m}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Zs=-90,Qs=1;class m1 extends gn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ui(Zs,Qs,e,t);o.layers=this.layers,this.add(o);const l=new ui(Zs,Qs,e,t);l.layers=this.layers,this.add(l);const u=new ui(Zs,Qs,e,t);u.layers=this.layers,this.add(u);const d=new ui(Zs,Qs,e,t);d.layers=this.layers,this.add(d);const h=new ui(Zs,Qs,e,t);h.layers=this.layers,this.add(h);const m=new ui(Zs,Qs,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,o,l,u,d,h]=t;for(const m of t)this.remove(m);if(e===ir)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ec)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,m,x]=this.children,g=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,o),e.render(t,l),e.setRenderTarget(s,1,o),e.render(t,u),e.setRenderTarget(s,2,o),e.render(t,d),e.setRenderTarget(s,3,o),e.render(t,h),e.setRenderTarget(s,4,o),e.render(t,m),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,o),e.render(t,x),e.setRenderTarget(g,y,M),e.xr.enabled=w,s.texture.needsPMREMUpdate=!0}}class B0 extends Hn{constructor(e,t,s,o,l,u,d,h,m,x){e=e!==void 0?e:[],t=t!==void 0?t:ca,super(e,t,s,o,l,u,d,h,m,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class g1 extends fs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new B0(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ui}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new bn(5,5,5),l=new Or({name:"CubemapFromEquirect",uniforms:ha(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:zn,blending:Ur});l.uniforms.tEquirect.value=t;const u=new Mt(o,l),d=t.minFilter;return t.minFilter===us&&(t.minFilter=Ui),new m1(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,s,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,s,o);e.setRenderTarget(l)}}const vd=new ee,x1=new ee,_1=new pt;class Fr{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const o=vd.subVectors(s,t).cross(x1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const s=e.delta(vd),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||_1.getNormalMatrix(e),o=this.coplanarPoint(vd).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new zf,zl=new ee;class Gf{constructor(e=new Fr,t=new Fr,s=new Fr,o=new Fr,l=new Fr,u=new Fr){this.planes=[e,t,s,o,l,u]}set(e,t,s,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(s),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=ir){const s=this.planes,o=e.elements,l=o[0],u=o[1],d=o[2],h=o[3],m=o[4],x=o[5],g=o[6],y=o[7],M=o[8],w=o[9],T=o[10],S=o[11],v=o[12],L=o[13],D=o[14],R=o[15];if(s[0].setComponents(h-l,y-m,S-M,R-v).normalize(),s[1].setComponents(h+l,y+m,S+M,R+v).normalize(),s[2].setComponents(h+u,y+x,S+w,R+L).normalize(),s[3].setComponents(h-u,y-x,S-w,R-L).normalize(),s[4].setComponents(h-d,y-g,S-T,R-D).normalize(),t===ir)s[5].setComponents(h+d,y+g,S+T,R+D).normalize();else if(t===ec)s[5].setComponents(d,g,T,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const o=t[s];if(zl.x=o.normal.x>0?e.max.x:e.min.x,zl.y=o.normal.y>0?e.max.y:e.min.y,zl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function O0(){let r=null,e=!1,t=null,s=null;function o(l,u){t(l,u),s=r.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(s=r.requestAnimationFrame(o),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function v1(r){const e=new WeakMap;function t(d,h){const m=d.array,x=d.usage,g=m.byteLength,y=r.createBuffer();r.bindBuffer(h,y),r.bufferData(h,m,x),d.onUploadCallback();let M;if(m instanceof Float32Array)M=r.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=r.HALF_FLOAT:M=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=r.SHORT;else if(m instanceof Uint32Array)M=r.UNSIGNED_INT;else if(m instanceof Int32Array)M=r.INT;else if(m instanceof Int8Array)M=r.BYTE;else if(m instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,h,m){const x=h.array,g=h.updateRanges;if(r.bindBuffer(m,d),g.length===0)r.bufferSubData(m,0,x);else{g.sort((M,w)=>M.start-w.start);let y=0;for(let M=1;M<g.length;M++){const w=g[y],T=g[M];T.start<=w.start+w.count+1?w.count=Math.max(w.count,T.start+T.count-w.start):(++y,g[y]=T)}g.length=y+1;for(let M=0,w=g.length;M<w;M++){const T=g[M];r.bufferSubData(m,T.start*x.BYTES_PER_ELEMENT,x,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(r.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const x=e.get(d);(!x||x.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,h));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,h),m.version=d.version}}return{get:o,remove:l,update:u}}class cc extends or{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(s),h=Math.floor(o),m=d+1,x=h+1,g=e/d,y=t/h,M=[],w=[],T=[],S=[];for(let v=0;v<x;v++){const L=v*y-u;for(let D=0;D<m;D++){const R=D*g-l;w.push(R,-L,0),T.push(0,0,1),S.push(D/d),S.push(1-v/h)}}for(let v=0;v<h;v++)for(let L=0;L<d;L++){const D=L+m*v,R=L+m*(v+1),z=L+1+m*(v+1),F=L+1+m*v;M.push(D,R,F),M.push(R,z,F)}this.setIndex(M),this.setAttribute("position",new qn(w,3)),this.setAttribute("normal",new qn(T,3)),this.setAttribute("uv",new qn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cc(e.width,e.height,e.widthSegments,e.heightSegments)}}var y1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S1=`#ifdef USE_ALPHAHASH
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
#endif`,M1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T1=`#ifdef USE_AOMAP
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
#endif`,A1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C1=`#ifdef USE_BATCHING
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
#endif`,R1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L1=`#ifdef USE_IRIDESCENCE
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
#endif`,F1=`#ifdef USE_BUMPMAP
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
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G1=`#define PI 3.141592653589793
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
} // validated`,j1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W1=`vec3 transformedNormal = objectNormal;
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
#endif`,X1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eS=`#ifdef USE_ENVMAP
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
#endif`,tS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nS=`#ifdef USE_ENVMAP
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
#endif`,iS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oS=`#ifdef USE_GRADIENTMAP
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
}`,lS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dS=`uniform bool receiveShadow;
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
#endif`,fS=`#ifdef USE_ENVMAP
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
#endif`,hS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xS=`PhysicalMaterial material;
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
#endif`,_S=`struct PhysicalMaterial {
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
}`,vS=`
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
#endif`,yS=`#if defined( RE_IndirectDiffuse )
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
#endif`,SS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,MS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ES=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,TS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,AS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,CS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,RS=`#if defined( USE_POINTS_UV )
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
#endif`,NS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,LS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,FS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,IS=`#ifdef USE_MORPHTARGETS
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
#endif`,US=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,BS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,OS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,VS=`#ifdef USE_NORMALMAP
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
#endif`,GS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,WS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,XS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$S=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,KS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ZS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,JS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rM=`float getShadowMask() {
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
}`,sM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aM=`#ifdef USE_SKINNING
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
#endif`,oM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lM=`#ifdef USE_SKINNING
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
#endif`,cM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hM=`#ifdef USE_TRANSMISSION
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
#endif`,pM=`#ifdef USE_TRANSMISSION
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
#endif`,mM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yM=`uniform sampler2D t2D;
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,EM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`#include <common>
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
}`,TM=`#if DEPTH_PACKING == 3200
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
}`,AM=`#define DISTANCE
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
}`,CM=`#define DISTANCE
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
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PM=`uniform float scale;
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
}`,DM=`uniform vec3 diffuse;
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
}`,LM=`#include <common>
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
}`,FM=`uniform vec3 diffuse;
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
}`,IM=`#define LAMBERT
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
}`,UM=`#define LAMBERT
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
}`,kM=`#define MATCAP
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
}`,BM=`#define MATCAP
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
}`,OM=`#define NORMAL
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
}`,zM=`#define NORMAL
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
}`,HM=`#define PHONG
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
}`,VM=`#define PHONG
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
}`,GM=`#define STANDARD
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
}`,jM=`#define STANDARD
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
}`,WM=`#define TOON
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
}`,XM=`#define TOON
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
}`,YM=`uniform float size;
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
}`,$M=`uniform vec3 diffuse;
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
}`,qM=`#include <common>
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
}`,KM=`uniform vec3 color;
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
}`,ZM=`uniform float rotation;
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
}`,QM=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:y1,alphahash_pars_fragment:S1,alphamap_fragment:M1,alphamap_pars_fragment:E1,alphatest_fragment:w1,alphatest_pars_fragment:b1,aomap_fragment:T1,aomap_pars_fragment:A1,batching_pars_vertex:C1,batching_vertex:R1,begin_vertex:N1,beginnormal_vertex:P1,bsdfs:D1,iridescence_fragment:L1,bumpmap_pars_fragment:F1,clipping_planes_fragment:I1,clipping_planes_pars_fragment:U1,clipping_planes_pars_vertex:k1,clipping_planes_vertex:B1,color_fragment:O1,color_pars_fragment:z1,color_pars_vertex:H1,color_vertex:V1,common:G1,cube_uv_reflection_fragment:j1,defaultnormal_vertex:W1,displacementmap_pars_vertex:X1,displacementmap_vertex:Y1,emissivemap_fragment:$1,emissivemap_pars_fragment:q1,colorspace_fragment:K1,colorspace_pars_fragment:Z1,envmap_fragment:Q1,envmap_common_pars_fragment:J1,envmap_pars_fragment:eS,envmap_pars_vertex:tS,envmap_physical_pars_fragment:fS,envmap_vertex:nS,fog_vertex:iS,fog_pars_vertex:rS,fog_fragment:sS,fog_pars_fragment:aS,gradientmap_pars_fragment:oS,lightmap_pars_fragment:lS,lights_lambert_fragment:cS,lights_lambert_pars_fragment:uS,lights_pars_begin:dS,lights_toon_fragment:hS,lights_toon_pars_fragment:pS,lights_phong_fragment:mS,lights_phong_pars_fragment:gS,lights_physical_fragment:xS,lights_physical_pars_fragment:_S,lights_fragment_begin:vS,lights_fragment_maps:yS,lights_fragment_end:SS,logdepthbuf_fragment:MS,logdepthbuf_pars_fragment:ES,logdepthbuf_pars_vertex:wS,logdepthbuf_vertex:bS,map_fragment:TS,map_pars_fragment:AS,map_particle_fragment:CS,map_particle_pars_fragment:RS,metalnessmap_fragment:NS,metalnessmap_pars_fragment:PS,morphinstance_vertex:DS,morphcolor_vertex:LS,morphnormal_vertex:FS,morphtarget_pars_vertex:IS,morphtarget_vertex:US,normal_fragment_begin:kS,normal_fragment_maps:BS,normal_pars_fragment:OS,normal_pars_vertex:zS,normal_vertex:HS,normalmap_pars_fragment:VS,clearcoat_normal_fragment_begin:GS,clearcoat_normal_fragment_maps:jS,clearcoat_pars_fragment:WS,iridescence_pars_fragment:XS,opaque_fragment:YS,packing:$S,premultiplied_alpha_fragment:qS,project_vertex:KS,dithering_fragment:ZS,dithering_pars_fragment:QS,roughnessmap_fragment:JS,roughnessmap_pars_fragment:eM,shadowmap_pars_fragment:tM,shadowmap_pars_vertex:nM,shadowmap_vertex:iM,shadowmask_pars_fragment:rM,skinbase_vertex:sM,skinning_pars_vertex:aM,skinning_vertex:oM,skinnormal_vertex:lM,specularmap_fragment:cM,specularmap_pars_fragment:uM,tonemapping_fragment:dM,tonemapping_pars_fragment:fM,transmission_fragment:hM,transmission_pars_fragment:pM,uv_pars_fragment:mM,uv_pars_vertex:gM,uv_vertex:xM,worldpos_vertex:_M,background_vert:vM,background_frag:yM,backgroundCube_vert:SM,backgroundCube_frag:MM,cube_vert:EM,cube_frag:wM,depth_vert:bM,depth_frag:TM,distanceRGBA_vert:AM,distanceRGBA_frag:CM,equirect_vert:RM,equirect_frag:NM,linedashed_vert:PM,linedashed_frag:DM,meshbasic_vert:LM,meshbasic_frag:FM,meshlambert_vert:IM,meshlambert_frag:UM,meshmatcap_vert:kM,meshmatcap_frag:BM,meshnormal_vert:OM,meshnormal_frag:zM,meshphong_vert:HM,meshphong_frag:VM,meshphysical_vert:GM,meshphysical_frag:jM,meshtoon_vert:WM,meshtoon_frag:XM,points_vert:YM,points_frag:$M,shadow_vert:qM,shadow_frag:KM,sprite_vert:ZM,sprite_frag:QM},Ie={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Ii={basic:{uniforms:Nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new bt(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Nn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Nn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new bt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Nn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Nn([Ie.points,Ie.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Nn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Nn([Ie.common,Ie.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Nn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Nn([Ie.sprite,Ie.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Nn([Ie.common,Ie.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Nn([Ie.lights,Ie.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Ii.physical={uniforms:Nn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Hl={r:0,b:0,g:0},is=new Bi,JM=new Xt;function eE(r,e,t,s,o,l,u){const d=new bt(0);let h=l===!0?0:1,m,x,g=null,y=0,M=null;function w(L){let D=L.isScene===!0?L.background:null;return D&&D.isTexture&&(D=(L.backgroundBlurriness>0?t:e).get(D)),D}function T(L){let D=!1;const R=w(L);R===null?v(d,h):R&&R.isColor&&(v(R,1),D=!0);const z=r.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,u):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,u),(r.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function S(L,D){const R=w(D);R&&(R.isCubeTexture||R.mapping===oc)?(x===void 0&&(x=new Mt(new bn(1,1,1),new Or({name:"BackgroundCubeMaterial",uniforms:ha(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(z,F,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(x)),is.copy(D.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),x.material.uniforms.envMap.value=R,x.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(JM.makeRotationFromEuler(is)),x.material.toneMapped=Ct.getTransfer(R.colorSpace)!==Ut,(g!==R||y!==R.version||M!==r.toneMapping)&&(x.material.needsUpdate=!0,g=R,y=R.version,M=r.toneMapping),x.layers.enableAll(),L.unshift(x,x.geometry,x.material,0,0,null)):R&&R.isTexture&&(m===void 0&&(m=new Mt(new cc(2,2),new Or({name:"BackgroundMaterial",uniforms:ha(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=R,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Ct.getTransfer(R.colorSpace)!==Ut,R.matrixAutoUpdate===!0&&R.updateMatrix(),m.material.uniforms.uvTransform.value.copy(R.matrix),(g!==R||y!==R.version||M!==r.toneMapping)&&(m.material.needsUpdate=!0,g=R,y=R.version,M=r.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function v(L,D){L.getRGB(Hl,U0(r)),s.buffers.color.setClear(Hl.r,Hl.g,Hl.b,D,u)}return{getClearColor:function(){return d},setClearColor:function(L,D=1){d.set(L),h=D,v(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(L){h=L,v(d,h)},render:T,addToRenderList:S}}function tE(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},o=y(null);let l=o,u=!1;function d(N,H,re,K,se){let le=!1;const Z=g(K,re,H);l!==Z&&(l=Z,m(l.object)),le=M(N,K,re,se),le&&w(N,K,re,se),se!==null&&e.update(se,r.ELEMENT_ARRAY_BUFFER),(le||u)&&(u=!1,R(N,H,re,K),se!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function h(){return r.createVertexArray()}function m(N){return r.bindVertexArray(N)}function x(N){return r.deleteVertexArray(N)}function g(N,H,re){const K=re.wireframe===!0;let se=s[N.id];se===void 0&&(se={},s[N.id]=se);let le=se[H.id];le===void 0&&(le={},se[H.id]=le);let Z=le[K];return Z===void 0&&(Z=y(h()),le[K]=Z),Z}function y(N){const H=[],re=[],K=[];for(let se=0;se<t;se++)H[se]=0,re[se]=0,K[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:re,attributeDivisors:K,object:N,attributes:{},index:null}}function M(N,H,re,K){const se=l.attributes,le=H.attributes;let Z=0;const fe=re.getAttributes();for(const V in fe)if(fe[V].location>=0){const oe=se[V];let k=le[V];if(k===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(k=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(k=N.instanceColor)),oe===void 0||oe.attribute!==k||k&&oe.data!==k.data)return!0;Z++}return l.attributesNum!==Z||l.index!==K}function w(N,H,re,K){const se={},le=H.attributes;let Z=0;const fe=re.getAttributes();for(const V in fe)if(fe[V].location>=0){let oe=le[V];oe===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(oe=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(oe=N.instanceColor));const k={};k.attribute=oe,oe&&oe.data&&(k.data=oe.data),se[V]=k,Z++}l.attributes=se,l.attributesNum=Z,l.index=K}function T(){const N=l.newAttributes;for(let H=0,re=N.length;H<re;H++)N[H]=0}function S(N){v(N,0)}function v(N,H){const re=l.newAttributes,K=l.enabledAttributes,se=l.attributeDivisors;re[N]=1,K[N]===0&&(r.enableVertexAttribArray(N),K[N]=1),se[N]!==H&&(r.vertexAttribDivisor(N,H),se[N]=H)}function L(){const N=l.newAttributes,H=l.enabledAttributes;for(let re=0,K=H.length;re<K;re++)H[re]!==N[re]&&(r.disableVertexAttribArray(re),H[re]=0)}function D(N,H,re,K,se,le,Z){Z===!0?r.vertexAttribIPointer(N,H,re,se,le):r.vertexAttribPointer(N,H,re,K,se,le)}function R(N,H,re,K){T();const se=K.attributes,le=re.getAttributes(),Z=H.defaultAttributeValues;for(const fe in le){const V=le[fe];if(V.location>=0){let ue=se[fe];if(ue===void 0&&(fe==="instanceMatrix"&&N.instanceMatrix&&(ue=N.instanceMatrix),fe==="instanceColor"&&N.instanceColor&&(ue=N.instanceColor)),ue!==void 0){const oe=ue.normalized,k=ue.itemSize,ie=e.get(ue);if(ie===void 0)continue;const Pe=ie.buffer,J=ie.type,he=ie.bytesPerElement,Se=J===r.INT||J===r.UNSIGNED_INT||ue.gpuType===Ff;if(ue.isInterleavedBufferAttribute){const xe=ue.data,be=xe.stride,Le=ue.offset;if(xe.isInstancedInterleavedBuffer){for(let Qe=0;Qe<V.locationSize;Qe++)v(V.location+Qe,xe.meshPerAttribute);N.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Qe=0;Qe<V.locationSize;Qe++)S(V.location+Qe);r.bindBuffer(r.ARRAY_BUFFER,Pe);for(let Qe=0;Qe<V.locationSize;Qe++)D(V.location+Qe,k/V.locationSize,J,oe,be*he,(Le+k/V.locationSize*Qe)*he,Se)}else{if(ue.isInstancedBufferAttribute){for(let xe=0;xe<V.locationSize;xe++)v(V.location+xe,ue.meshPerAttribute);N.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let xe=0;xe<V.locationSize;xe++)S(V.location+xe);r.bindBuffer(r.ARRAY_BUFFER,Pe);for(let xe=0;xe<V.locationSize;xe++)D(V.location+xe,k/V.locationSize,J,oe,k*he,k/V.locationSize*xe*he,Se)}}else if(Z!==void 0){const oe=Z[fe];if(oe!==void 0)switch(oe.length){case 2:r.vertexAttrib2fv(V.location,oe);break;case 3:r.vertexAttrib3fv(V.location,oe);break;case 4:r.vertexAttrib4fv(V.location,oe);break;default:r.vertexAttrib1fv(V.location,oe)}}}}L()}function z(){B();for(const N in s){const H=s[N];for(const re in H){const K=H[re];for(const se in K)x(K[se].object),delete K[se];delete H[re]}delete s[N]}}function F(N){if(s[N.id]===void 0)return;const H=s[N.id];for(const re in H){const K=H[re];for(const se in K)x(K[se].object),delete K[se];delete H[re]}delete s[N.id]}function I(N){for(const H in s){const re=s[H];if(re[N.id]===void 0)continue;const K=re[N.id];for(const se in K)x(K[se].object),delete K[se];delete re[N.id]}}function B(){P(),u=!0,l!==o&&(l=o,m(l.object))}function P(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:B,resetDefaultState:P,dispose:z,releaseStatesOfGeometry:F,releaseStatesOfProgram:I,initAttributes:T,enableAttribute:S,disableUnusedAttributes:L}}function nE(r,e,t){let s;function o(m){s=m}function l(m,x){r.drawArrays(s,m,x),t.update(x,s,1)}function u(m,x,g){g!==0&&(r.drawArraysInstanced(s,m,x,g),t.update(x,s,g))}function d(m,x,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,x,0,g);let M=0;for(let w=0;w<g;w++)M+=x[w];t.update(M,s,1)}function h(m,x,g,y){if(g===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let w=0;w<m.length;w++)u(m[w],x[w],y[w]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,x,0,y,0,g);let w=0;for(let T=0;T<g;T++)w+=x[T]*y[T];t.update(w,s,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function iE(r,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");o=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(I){return!(I!==Ai&&s.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(I){const B=I===po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ar&&s.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==nr&&!B)}function h(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const x=h(m);x!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",x,"instead."),m=x);const g=t.logarithmicDepthBuffer===!0,y=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),w=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),S=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),L=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),D=r.getParameter(r.MAX_VARYING_VECTORS),R=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),z=w>0,F=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:w,maxTextureSize:T,maxCubemapSize:S,maxAttributes:v,maxVertexUniforms:L,maxVaryings:D,maxFragmentUniforms:R,vertexTextures:z,maxSamples:F}}function rE(r){const e=this;let t=null,s=0,o=!1,l=!1;const u=new Fr,d=new pt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,y){const M=g.length!==0||y||s!==0||o;return o=y,s=g.length,M},this.beginShadows=function(){l=!0,x(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,y){t=x(g,y,0)},this.setState=function(g,y,M){const w=g.clippingPlanes,T=g.clipIntersection,S=g.clipShadows,v=r.get(g);if(!o||w===null||w.length===0||l&&!S)l?x(null):m();else{const L=l?0:s,D=L*4;let R=v.clippingState||null;h.value=R,R=x(w,y,D,M);for(let z=0;z!==D;++z)R[z]=t[z];v.clippingState=R,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function m(){h.value!==t&&(h.value=t,h.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(g,y,M,w){const T=g!==null?g.length:0;let S=null;if(T!==0){if(S=h.value,w!==!0||S===null){const v=M+T*4,L=y.matrixWorldInverse;d.getNormalMatrix(L),(S===null||S.length<v)&&(S=new Float32Array(v));for(let D=0,R=M;D!==T;++D,R+=4)u.copy(g[D]).applyMatrix4(L,d),u.normal.toArray(S,R),S[R+3]=u.constant}h.value=S,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,S}}function sE(r){let e=new WeakMap;function t(u,d){return d===Vd?u.mapping=ca:d===Gd&&(u.mapping=ua),u}function s(u){if(u&&u.isTexture){const d=u.mapping;if(d===Vd||d===Gd)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const m=new g1(h.height);return m.fromEquirectangularTexture(r,u),e.set(u,m),u.addEventListener("dispose",o),t(m.texture,u.mapping)}else return null}}return u}function o(u){const d=u.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}class z0 extends k0{constructor(e=-1,t=1,s=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,u=s+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,u=l+m*this.view.width,d-=x*this.view.offsetY,h=d-x*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const na=4,og=[.125,.215,.35,.446,.526,.582],os=20,yd=new z0,lg=new bt;let Sd=null,Md=0,Ed=0,wd=!1;const ss=(1+Math.sqrt(5))/2,Js=1/ss,cg=[new ee(-ss,Js,0),new ee(ss,Js,0),new ee(-Js,0,ss),new ee(Js,0,ss),new ee(0,ss,-Js),new ee(0,ss,Js),new ee(-1,1,-1),new ee(1,1,-1),new ee(-1,1,1),new ee(1,1,1)];class ug{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,o=100){Sd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Ed=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sd,Md,Ed),this._renderer.xr.enabled=wd,e.scissorTest=!1,Vl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ca||e.mapping===ua?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Ed=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Ui,minFilter:Ui,generateMipmaps:!1,type:po,format:Ai,colorSpace:pa,depthBuffer:!1},o=dg(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dg(e,t,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=aE(l)),this._blurMaterial=oE(l,e,t)}return o}_compileMaterial(e){const t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,yd)}_sceneToCubeUV(e,t,s,o){const d=new ui(90,1,t,s),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],x=this._renderer,g=x.autoClear,y=x.toneMapping;x.getClearColor(lg),x.toneMapping=kr,x.autoClear=!1;const M=new nc({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),w=new Mt(new bn,M);let T=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,T=!0):(M.color.copy(lg),T=!0);for(let v=0;v<6;v++){const L=v%3;L===0?(d.up.set(0,h[v],0),d.lookAt(m[v],0,0)):L===1?(d.up.set(0,0,h[v]),d.lookAt(0,m[v],0)):(d.up.set(0,h[v],0),d.lookAt(0,0,m[v]));const D=this._cubeSize;Vl(o,L*D,v>2?D:0,D,D),x.setRenderTarget(o),T&&x.render(w,d),x.render(e,d)}w.geometry.dispose(),w.material.dispose(),x.toneMapping=y,x.autoClear=g,e.background=S}_textureToCubeUV(e,t){const s=this._renderer,o=e.mapping===ca||e.mapping===ua;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=hg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fg());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new Mt(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;Vl(t,0,0,3*h,2*h),s.setRenderTarget(t),s.render(u,yd)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=cg[(o-l-1)%cg.length];this._blur(e,l-1,l,u,d)}t.autoClear=s}_blur(e,t,s,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,s,o,"latitudinal",l),this._halfBlur(u,e,s,s,o,"longitudinal",l)}_halfBlur(e,t,s,o,l,u,d){const h=this._renderer,m=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,g=new Mt(this._lodPlanes[o],m),y=m.uniforms,M=this._sizeLods[s]-1,w=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*os-1),T=l/w,S=isFinite(l)?1+Math.floor(x*T):os;S>os&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${os}`);const v=[];let L=0;for(let I=0;I<os;++I){const B=I/T,P=Math.exp(-B*B/2);v.push(P),I===0?L+=P:I<S&&(L+=2*P)}for(let I=0;I<v.length;I++)v[I]=v[I]/L;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=v,y.latitudinal.value=u==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:D}=this;y.dTheta.value=w,y.mipInt.value=D-s;const R=this._sizeLods[o],z=3*R*(o>D-na?o-D+na:0),F=4*(this._cubeSize-R);Vl(t,z,F,3*R,2*R),h.setRenderTarget(t),h.render(g,yd)}}function aE(r){const e=[],t=[],s=[];let o=r;const l=r-na+1+og.length;for(let u=0;u<l;u++){const d=Math.pow(2,o);t.push(d);let h=1/d;u>r-na?h=og[u-r+na-1]:u===0&&(h=0),s.push(h);const m=1/(d-2),x=-m,g=1+m,y=[x,x,g,x,g,g,x,x,g,g,x,g],M=6,w=6,T=3,S=2,v=1,L=new Float32Array(T*w*M),D=new Float32Array(S*w*M),R=new Float32Array(v*w*M);for(let F=0;F<M;F++){const I=F%3*2/3-1,B=F>2?0:-1,P=[I,B,0,I+2/3,B,0,I+2/3,B+1,0,I,B,0,I+2/3,B+1,0,I,B+1,0];L.set(P,T*w*F),D.set(y,S*w*F);const N=[F,F,F,F,F,F];R.set(N,v*w*F)}const z=new or;z.setAttribute("position",new ki(L,T)),z.setAttribute("uv",new ki(D,S)),z.setAttribute("faceIndex",new ki(R,v)),e.push(z),o>na&&o--}return{lodPlanes:e,sizeLods:t,sigmas:s}}function dg(r,e,t){const s=new fs(r,e,t);return s.texture.mapping=oc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Vl(r,e,t,s,o){r.viewport.set(e,t,s,o),r.scissor.set(e,t,s,o)}function oE(r,e,t){const s=new Float32Array(os),o=new ee(0,1,0);return new Or({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:jf(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function fg(){return new Or({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jf(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function hg(){return new Or({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function jf(){return`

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
	`}function lE(r){let e=new WeakMap,t=null;function s(d){if(d&&d.isTexture){const h=d.mapping,m=h===Vd||h===Gd,x=h===ca||h===ua;if(m||x){let g=e.get(d);const y=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return t===null&&(t=new ug(r)),g=m?t.fromEquirectangular(d,g):t.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return m&&M&&M.height>0||x&&M&&o(M)?(t===null&&(t=new ug(r)),g=m?t.fromEquirectangular(d):t.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",l),g.texture):null}}}return d}function o(d){let h=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&h++;return h===m}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:s,dispose:u}}function cE(r){const e={};function t(s){if(e[s]!==void 0)return e[s];let o;switch(s){case"WEBGL_depth_texture":o=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=r.getExtension(s)}return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const o=t(s);return o===null&&ao("THREE.WebGLRenderer: "+s+" extension not supported."),o}}}function uE(r,e,t,s){const o={},l=new WeakMap;function u(g){const y=g.target;y.index!==null&&e.remove(y.index);for(const w in y.attributes)e.remove(y.attributes[w]);for(const w in y.morphAttributes){const T=y.morphAttributes[w];for(let S=0,v=T.length;S<v;S++)e.remove(T[S])}y.removeEventListener("dispose",u),delete o[y.id];const M=l.get(y);M&&(e.remove(M),l.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function d(g,y){return o[y.id]===!0||(y.addEventListener("dispose",u),o[y.id]=!0,t.memory.geometries++),y}function h(g){const y=g.attributes;for(const w in y)e.update(y[w],r.ARRAY_BUFFER);const M=g.morphAttributes;for(const w in M){const T=M[w];for(let S=0,v=T.length;S<v;S++)e.update(T[S],r.ARRAY_BUFFER)}}function m(g){const y=[],M=g.index,w=g.attributes.position;let T=0;if(M!==null){const L=M.array;T=M.version;for(let D=0,R=L.length;D<R;D+=3){const z=L[D+0],F=L[D+1],I=L[D+2];y.push(z,F,F,I,I,z)}}else if(w!==void 0){const L=w.array;T=w.version;for(let D=0,R=L.length/3-1;D<R;D+=3){const z=D+0,F=D+1,I=D+2;y.push(z,F,F,I,I,z)}}else return;const S=new(N0(y)?I0:F0)(y,1);S.version=T;const v=l.get(g);v&&e.remove(v),l.set(g,S)}function x(g){const y=l.get(g);if(y){const M=g.index;M!==null&&y.version<M.version&&m(g)}else m(g);return l.get(g)}return{get:d,update:h,getWireframeAttribute:x}}function dE(r,e,t){let s;function o(y){s=y}let l,u;function d(y){l=y.type,u=y.bytesPerElement}function h(y,M){r.drawElements(s,M,l,y*u),t.update(M,s,1)}function m(y,M,w){w!==0&&(r.drawElementsInstanced(s,M,l,y*u,w),t.update(M,s,w))}function x(y,M,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,l,y,0,w);let S=0;for(let v=0;v<w;v++)S+=M[v];t.update(S,s,1)}function g(y,M,w,T){if(w===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let v=0;v<y.length;v++)m(y[v]/u,M[v],T[v]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,l,y,0,T,0,w);let v=0;for(let L=0;L<w;L++)v+=M[L]*T[L];t.update(v,s,1)}}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=m,this.renderMultiDraw=x,this.renderMultiDrawInstances=g}function fE(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,u,d){switch(t.calls++,u){case r.TRIANGLES:t.triangles+=d*(l/3);break;case r.LINES:t.lines+=d*(l/2);break;case r.LINE_STRIP:t.lines+=d*(l-1);break;case r.LINE_LOOP:t.lines+=d*l;break;case r.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function hE(r,e,t){const s=new WeakMap,o=new qt;function l(u,d,h){const m=u.morphTargetInfluences,x=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=x!==void 0?x.length:0;let y=s.get(d);if(y===void 0||y.count!==g){let P=function(){I.dispose(),s.delete(d),d.removeEventListener("dispose",P)};y!==void 0&&y.texture.dispose();const M=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,T=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],v=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let D=0;M===!0&&(D=1),w===!0&&(D=2),T===!0&&(D=3);let R=d.attributes.position.count*D,z=1;R>e.maxTextureSize&&(z=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const F=new Float32Array(R*z*4*g),I=new D0(F,R,z,g);I.type=nr,I.needsUpdate=!0;const B=D*4;for(let N=0;N<g;N++){const H=S[N],re=v[N],K=L[N],se=R*z*4*N;for(let le=0;le<H.count;le++){const Z=le*B;M===!0&&(o.fromBufferAttribute(H,le),F[se+Z+0]=o.x,F[se+Z+1]=o.y,F[se+Z+2]=o.z,F[se+Z+3]=0),w===!0&&(o.fromBufferAttribute(re,le),F[se+Z+4]=o.x,F[se+Z+5]=o.y,F[se+Z+6]=o.z,F[se+Z+7]=0),T===!0&&(o.fromBufferAttribute(K,le),F[se+Z+8]=o.x,F[se+Z+9]=o.y,F[se+Z+10]=o.z,F[se+Z+11]=K.itemSize===4?o.w:1)}}y={count:g,texture:I,size:new ut(R,z)},s.set(d,y),d.addEventListener("dispose",P)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(r,"morphTexture",u.morphTexture,t);else{let M=0;for(let T=0;T<m.length;T++)M+=m[T];const w=d.morphTargetsRelative?1:1-M;h.getUniforms().setValue(r,"morphTargetBaseInfluence",w),h.getUniforms().setValue(r,"morphTargetInfluences",m)}h.getUniforms().setValue(r,"morphTargetsTexture",y.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",y.size)}return{update:l}}function pE(r,e,t,s){let o=new WeakMap;function l(h){const m=s.render.frame,x=h.geometry,g=e.get(h,x);if(o.get(g)!==m&&(e.update(g),o.set(g,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==m&&(t.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,r.ARRAY_BUFFER),o.set(h,m))),h.isSkinnedMesh){const y=h.skeleton;o.get(y)!==m&&(y.update(),o.set(y,m))}return g}function u(){o=new WeakMap}function d(h){const m=h.target;m.removeEventListener("dispose",d),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:u}}class H0 extends Hn{constructor(e,t,s,o,l,u,d,h,m,x=sa){if(x!==sa&&x!==fa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&x===sa&&(s=ds),s===void 0&&x===fa&&(s=da),super(null,o,l,u,d,h,x,s,m),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:Ci,this.minFilter=h!==void 0?h:Ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const V0=new Hn,pg=new H0(1,1),G0=new D0,j0=new e1,W0=new B0,mg=[],gg=[],xg=new Float32Array(16),_g=new Float32Array(9),vg=new Float32Array(4);function ma(r,e,t){const s=r[0];if(s<=0||s>0)return r;const o=e*t;let l=mg[o];if(l===void 0&&(l=new Float32Array(o),mg[o]=l),e!==0){s.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,r[u].toArray(l,d)}return l}function an(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function on(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function uc(r,e){let t=gg[e];t===void 0&&(t=new Int32Array(e),gg[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function mE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function gE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2fv(this.addr,e),on(t,e)}}function xE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;r.uniform3fv(this.addr,e),on(t,e)}}function _E(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4fv(this.addr,e),on(t,e)}}function vE(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(an(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,s))return;vg.set(s),r.uniformMatrix2fv(this.addr,!1,vg),on(t,s)}}function yE(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(an(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,s))return;_g.set(s),r.uniformMatrix3fv(this.addr,!1,_g),on(t,s)}}function SE(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(an(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,s))return;xg.set(s),r.uniformMatrix4fv(this.addr,!1,xg),on(t,s)}}function ME(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function EE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2iv(this.addr,e),on(t,e)}}function wE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;r.uniform3iv(this.addr,e),on(t,e)}}function bE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4iv(this.addr,e),on(t,e)}}function TE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function AE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2uiv(this.addr,e),on(t,e)}}function CE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;r.uniform3uiv(this.addr,e),on(t,e)}}function RE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4uiv(this.addr,e),on(t,e)}}function NE(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_2D_SHADOW?(pg.compareFunction=R0,l=pg):l=V0,t.setTexture2D(e||l,o)}function PE(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||j0,o)}function DE(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTextureCube(e||W0,o)}function LE(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||G0,o)}function FE(r){switch(r){case 5126:return mE;case 35664:return gE;case 35665:return xE;case 35666:return _E;case 35674:return vE;case 35675:return yE;case 35676:return SE;case 5124:case 35670:return ME;case 35667:case 35671:return EE;case 35668:case 35672:return wE;case 35669:case 35673:return bE;case 5125:return TE;case 36294:return AE;case 36295:return CE;case 36296:return RE;case 35678:case 36198:case 36298:case 36306:case 35682:return NE;case 35679:case 36299:case 36307:return PE;case 35680:case 36300:case 36308:case 36293:return DE;case 36289:case 36303:case 36311:case 36292:return LE}}function IE(r,e){r.uniform1fv(this.addr,e)}function UE(r,e){const t=ma(e,this.size,2);r.uniform2fv(this.addr,t)}function kE(r,e){const t=ma(e,this.size,3);r.uniform3fv(this.addr,t)}function BE(r,e){const t=ma(e,this.size,4);r.uniform4fv(this.addr,t)}function OE(r,e){const t=ma(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function zE(r,e){const t=ma(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function HE(r,e){const t=ma(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function VE(r,e){r.uniform1iv(this.addr,e)}function GE(r,e){r.uniform2iv(this.addr,e)}function jE(r,e){r.uniform3iv(this.addr,e)}function WE(r,e){r.uniform4iv(this.addr,e)}function XE(r,e){r.uniform1uiv(this.addr,e)}function YE(r,e){r.uniform2uiv(this.addr,e)}function $E(r,e){r.uniform3uiv(this.addr,e)}function qE(r,e){r.uniform4uiv(this.addr,e)}function KE(r,e,t){const s=this.cache,o=e.length,l=uc(t,o);an(s,l)||(r.uniform1iv(this.addr,l),on(s,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||V0,l[u])}function ZE(r,e,t){const s=this.cache,o=e.length,l=uc(t,o);an(s,l)||(r.uniform1iv(this.addr,l),on(s,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||j0,l[u])}function QE(r,e,t){const s=this.cache,o=e.length,l=uc(t,o);an(s,l)||(r.uniform1iv(this.addr,l),on(s,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||W0,l[u])}function JE(r,e,t){const s=this.cache,o=e.length,l=uc(t,o);an(s,l)||(r.uniform1iv(this.addr,l),on(s,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||G0,l[u])}function ew(r){switch(r){case 5126:return IE;case 35664:return UE;case 35665:return kE;case 35666:return BE;case 35674:return OE;case 35675:return zE;case 35676:return HE;case 5124:case 35670:return VE;case 35667:case 35671:return GE;case 35668:case 35672:return jE;case 35669:case 35673:return WE;case 5125:return XE;case 36294:return YE;case 36295:return $E;case 36296:return qE;case 35678:case 36198:case 36298:case 36306:case 35682:return KE;case 35679:case 36299:case 36307:return ZE;case 35680:case 36300:case 36308:case 36293:return QE;case 36289:case 36303:case 36311:case 36292:return JE}}class tw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=FE(t.type)}}class nw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ew(t.type)}}class iw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],s)}}}const bd=/(\w+)(\])?(\[|\.)?/g;function yg(r,e){r.seq.push(e),r.map[e.id]=e}function rw(r,e,t){const s=r.name,o=s.length;for(bd.lastIndex=0;;){const l=bd.exec(s),u=bd.lastIndex;let d=l[1];const h=l[2]==="]",m=l[3];if(h&&(d=d|0),m===void 0||m==="["&&u+2===o){yg(t,m===void 0?new tw(d,r,e):new nw(d,r,e));break}else{let g=t.map[d];g===void 0&&(g=new iw(d),yg(t,g)),t=g}}}class Zl{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);rw(l,u,this)}}setValue(e,t,s,o){const l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){const o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=s[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const s=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&s.push(u)}return s}}function Sg(r,e,t){const s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}const sw=37297;let aw=0;function ow(r,e){const t=r.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;s.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return s.join(`
`)}const Mg=new pt;function lw(r){Ct._getMatrix(Mg,Ct.workingColorSpace,r);const e=`mat3( ${Mg.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(r)){case lc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Eg(r,e,t){const s=r.getShaderParameter(e,r.COMPILE_STATUS),o=r.getShaderInfoLog(e).trim();if(s&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+ow(r.getShaderSource(e),u)}else return o}function cw(r,e){const t=lw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function uw(r,e){let t;switch(e){case Ay:t="Linear";break;case Cy:t="Reinhard";break;case Ry:t="Cineon";break;case g0:t="ACESFilmic";break;case Py:t="AgX";break;case Dy:t="Neutral";break;case Ny:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gl=new ee;function dw(){Ct.getLuminanceCoefficients(Gl);const r=Gl.x.toFixed(4),e=Gl.y.toFixed(4),t=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function hw(r){const e=[];for(const t in r){const s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function pw(r,e){const t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const l=r.getActiveAttrib(e,o),u=l.name;let d=1;l.type===r.FLOAT_MAT2&&(d=2),l.type===r.FLOAT_MAT3&&(d=3),l.type===r.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:r.getAttribLocation(e,u),locationSize:d}}return t}function oo(r){return r!==""}function wg(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bg(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mw=/^[ \t]*#include +<([\w\d./]+)>/gm;function yf(r){return r.replace(mw,xw)}const gw=new Map;function xw(r,e){let t=xt[e];if(t===void 0){const s=gw.get(e);if(s!==void 0)t=xt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return yf(t)}const _w=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tg(r){return r.replace(_w,vw)}function vw(r,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Ag(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function yw(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===h0?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===p0?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function Sw(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ca:case ua:e="ENVMAP_TYPE_CUBE";break;case oc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mw(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ua:e="ENVMAP_MODE_REFRACTION";break}return e}function Ew(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case m0:e="ENVMAP_BLENDING_MULTIPLY";break;case by:e="ENVMAP_BLENDING_MIX";break;case Ty:e="ENVMAP_BLENDING_ADD";break}return e}function ww(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function bw(r,e,t,s){const o=r.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=yw(t),m=Sw(t),x=Mw(t),g=Ew(t),y=ww(t),M=fw(t),w=hw(l),T=o.createProgram();let S,v,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(oo).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(oo).join(`
`),v.length>0&&(v+=`
`)):(S=[Ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),v=[Ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+x:"",t.envMap?"#define "+g:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kr?"#define TONE_MAPPING":"",t.toneMapping!==kr?xt.tonemapping_pars_fragment:"",t.toneMapping!==kr?uw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,cw("linearToOutputTexel",t.outputColorSpace),dw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),u=yf(u),u=wg(u,t),u=bg(u,t),d=yf(d),d=wg(d,t),d=bg(d,t),u=Tg(u),d=Tg(d),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",t.glslVersion===zm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const D=L+S+u,R=L+v+d,z=Sg(o,o.VERTEX_SHADER,D),F=Sg(o,o.FRAGMENT_SHADER,R);o.attachShader(T,z),o.attachShader(T,F),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function I(H){if(r.debug.checkShaderErrors){const re=o.getProgramInfoLog(T).trim(),K=o.getShaderInfoLog(z).trim(),se=o.getShaderInfoLog(F).trim();let le=!0,Z=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(le=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,T,z,F);else{const fe=Eg(o,z,"vertex"),V=Eg(o,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+re+`
`+fe+`
`+V)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(K===""||se==="")&&(Z=!1);Z&&(H.diagnostics={runnable:le,programLog:re,vertexShader:{log:K,prefix:S},fragmentShader:{log:se,prefix:v}})}o.deleteShader(z),o.deleteShader(F),B=new Zl(o,T),P=pw(o,T)}let B;this.getUniforms=function(){return B===void 0&&I(this),B};let P;this.getAttributes=function(){return P===void 0&&I(this),P};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=o.getProgramParameter(T,sw)),N},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aw++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=z,this.fragmentShader=F,this}let Tw=0;class Aw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,s=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(s),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new Cw(e),t.set(e,s)),s}}class Cw{constructor(e){this.id=Tw++,this.code=e,this.usedTimes=0}}function Rw(r,e,t,s,o,l,u){const d=new Vf,h=new Aw,m=new Set,x=[],g=o.logarithmicDepthBuffer,y=o.vertexTextures;let M=o.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(P){return m.add(P),P===0?"uv":`uv${P}`}function S(P,N,H,re,K){const se=re.fog,le=K.geometry,Z=P.isMeshStandardMaterial?re.environment:null,fe=(P.isMeshStandardMaterial?t:e).get(P.envMap||Z),V=fe&&fe.mapping===oc?fe.image.height:null,ue=w[P.type];P.precision!==null&&(M=o.getMaxPrecision(P.precision),M!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",M,"instead."));const oe=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,k=oe!==void 0?oe.length:0;let ie=0;le.morphAttributes.position!==void 0&&(ie=1),le.morphAttributes.normal!==void 0&&(ie=2),le.morphAttributes.color!==void 0&&(ie=3);let Pe,J,he,Se;if(ue){const yt=Ii[ue];Pe=yt.vertexShader,J=yt.fragmentShader}else Pe=P.vertexShader,J=P.fragmentShader,h.update(P),he=h.getVertexShaderID(P),Se=h.getFragmentShaderID(P);const xe=r.getRenderTarget(),be=r.state.buffers.depth.getReversed(),Le=K.isInstancedMesh===!0,Qe=K.isBatchedMesh===!0,vt=!!P.map,gt=!!P.matcap,Rt=!!fe,X=!!P.aoMap,Gt=!!P.lightMap,dt=!!P.bumpMap,ot=!!P.normalMap,Ke=!!P.displacementMap,Et=!!P.emissiveMap,Ge=!!P.metalnessMap,C=!!P.roughnessMap,E=P.anisotropy>0,Y=P.clearcoat>0,de=P.dispersion>0,ge=P.iridescence>0,pe=P.sheen>0,Oe=P.transmission>0,Ce=E&&!!P.anisotropyMap,Fe=Y&&!!P.clearcoatMap,lt=Y&&!!P.clearcoatNormalMap,ve=Y&&!!P.clearcoatRoughnessMap,Ue=ge&&!!P.iridescenceMap,Ye=ge&&!!P.iridescenceThicknessMap,Je=pe&&!!P.sheenColorMap,Be=pe&&!!P.sheenRoughnessMap,ft=!!P.specularMap,nt=!!P.specularColorMap,_t=!!P.specularIntensityMap,W=Oe&&!!P.transmissionMap,Re=Oe&&!!P.thicknessMap,ce=!!P.gradientMap,me=!!P.alphaMap,Ne=P.alphaTest>0,De=!!P.alphaHash,rt=!!P.extensions;let Lt=kr;P.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Lt=r.toneMapping);const Yt={shaderID:ue,shaderType:P.type,shaderName:P.name,vertexShader:Pe,fragmentShader:J,defines:P.defines,customVertexShaderID:he,customFragmentShaderID:Se,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:M,batching:Qe,batchingColor:Qe&&K._colorsTexture!==null,instancing:Le,instancingColor:Le&&K.instanceColor!==null,instancingMorph:Le&&K.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:xe===null?r.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:pa,alphaToCoverage:!!P.alphaToCoverage,map:vt,matcap:gt,envMap:Rt,envMapMode:Rt&&fe.mapping,envMapCubeUVHeight:V,aoMap:X,lightMap:Gt,bumpMap:dt,normalMap:ot,displacementMap:y&&Ke,emissiveMap:Et,normalMapObjectSpace:ot&&P.normalMapType===Uy,normalMapTangentSpace:ot&&P.normalMapType===C0,metalnessMap:Ge,roughnessMap:C,anisotropy:E,anisotropyMap:Ce,clearcoat:Y,clearcoatMap:Fe,clearcoatNormalMap:lt,clearcoatRoughnessMap:ve,dispersion:de,iridescence:ge,iridescenceMap:Ue,iridescenceThicknessMap:Ye,sheen:pe,sheenColorMap:Je,sheenRoughnessMap:Be,specularMap:ft,specularColorMap:nt,specularIntensityMap:_t,transmission:Oe,transmissionMap:W,thicknessMap:Re,gradientMap:ce,opaque:P.transparent===!1&&P.blending===ra&&P.alphaToCoverage===!1,alphaMap:me,alphaTest:Ne,alphaHash:De,combine:P.combine,mapUv:vt&&T(P.map.channel),aoMapUv:X&&T(P.aoMap.channel),lightMapUv:Gt&&T(P.lightMap.channel),bumpMapUv:dt&&T(P.bumpMap.channel),normalMapUv:ot&&T(P.normalMap.channel),displacementMapUv:Ke&&T(P.displacementMap.channel),emissiveMapUv:Et&&T(P.emissiveMap.channel),metalnessMapUv:Ge&&T(P.metalnessMap.channel),roughnessMapUv:C&&T(P.roughnessMap.channel),anisotropyMapUv:Ce&&T(P.anisotropyMap.channel),clearcoatMapUv:Fe&&T(P.clearcoatMap.channel),clearcoatNormalMapUv:lt&&T(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&T(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&T(P.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&T(P.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&T(P.sheenColorMap.channel),sheenRoughnessMapUv:Be&&T(P.sheenRoughnessMap.channel),specularMapUv:ft&&T(P.specularMap.channel),specularColorMapUv:nt&&T(P.specularColorMap.channel),specularIntensityMapUv:_t&&T(P.specularIntensityMap.channel),transmissionMapUv:W&&T(P.transmissionMap.channel),thicknessMapUv:Re&&T(P.thicknessMap.channel),alphaMapUv:me&&T(P.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(ot||E),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!le.attributes.uv&&(vt||me),fog:!!se,useFog:P.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:be,skinning:K.isSkinnedMesh===!0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ie,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:Lt,decodeVideoTexture:vt&&P.map.isVideoTexture===!0&&Ct.getTransfer(P.map.colorSpace)===Ut,decodeVideoTextureEmissive:Et&&P.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(P.emissiveMap.colorSpace)===Ut,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===tr,flipSided:P.side===zn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:rt&&P.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&P.extensions.multiDraw===!0||Qe)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Yt.vertexUv1s=m.has(1),Yt.vertexUv2s=m.has(2),Yt.vertexUv3s=m.has(3),m.clear(),Yt}function v(P){const N=[];if(P.shaderID?N.push(P.shaderID):(N.push(P.customVertexShaderID),N.push(P.customFragmentShaderID)),P.defines!==void 0)for(const H in P.defines)N.push(H),N.push(P.defines[H]);return P.isRawShaderMaterial===!1&&(L(N,P),D(N,P),N.push(r.outputColorSpace)),N.push(P.customProgramCacheKey),N.join()}function L(P,N){P.push(N.precision),P.push(N.outputColorSpace),P.push(N.envMapMode),P.push(N.envMapCubeUVHeight),P.push(N.mapUv),P.push(N.alphaMapUv),P.push(N.lightMapUv),P.push(N.aoMapUv),P.push(N.bumpMapUv),P.push(N.normalMapUv),P.push(N.displacementMapUv),P.push(N.emissiveMapUv),P.push(N.metalnessMapUv),P.push(N.roughnessMapUv),P.push(N.anisotropyMapUv),P.push(N.clearcoatMapUv),P.push(N.clearcoatNormalMapUv),P.push(N.clearcoatRoughnessMapUv),P.push(N.iridescenceMapUv),P.push(N.iridescenceThicknessMapUv),P.push(N.sheenColorMapUv),P.push(N.sheenRoughnessMapUv),P.push(N.specularMapUv),P.push(N.specularColorMapUv),P.push(N.specularIntensityMapUv),P.push(N.transmissionMapUv),P.push(N.thicknessMapUv),P.push(N.combine),P.push(N.fogExp2),P.push(N.sizeAttenuation),P.push(N.morphTargetsCount),P.push(N.morphAttributeCount),P.push(N.numDirLights),P.push(N.numPointLights),P.push(N.numSpotLights),P.push(N.numSpotLightMaps),P.push(N.numHemiLights),P.push(N.numRectAreaLights),P.push(N.numDirLightShadows),P.push(N.numPointLightShadows),P.push(N.numSpotLightShadows),P.push(N.numSpotLightShadowsWithMaps),P.push(N.numLightProbes),P.push(N.shadowMapType),P.push(N.toneMapping),P.push(N.numClippingPlanes),P.push(N.numClipIntersection),P.push(N.depthPacking)}function D(P,N){d.disableAll(),N.supportsVertexTextures&&d.enable(0),N.instancing&&d.enable(1),N.instancingColor&&d.enable(2),N.instancingMorph&&d.enable(3),N.matcap&&d.enable(4),N.envMap&&d.enable(5),N.normalMapObjectSpace&&d.enable(6),N.normalMapTangentSpace&&d.enable(7),N.clearcoat&&d.enable(8),N.iridescence&&d.enable(9),N.alphaTest&&d.enable(10),N.vertexColors&&d.enable(11),N.vertexAlphas&&d.enable(12),N.vertexUv1s&&d.enable(13),N.vertexUv2s&&d.enable(14),N.vertexUv3s&&d.enable(15),N.vertexTangents&&d.enable(16),N.anisotropy&&d.enable(17),N.alphaHash&&d.enable(18),N.batching&&d.enable(19),N.dispersion&&d.enable(20),N.batchingColor&&d.enable(21),P.push(d.mask),d.disableAll(),N.fog&&d.enable(0),N.useFog&&d.enable(1),N.flatShading&&d.enable(2),N.logarithmicDepthBuffer&&d.enable(3),N.reverseDepthBuffer&&d.enable(4),N.skinning&&d.enable(5),N.morphTargets&&d.enable(6),N.morphNormals&&d.enable(7),N.morphColors&&d.enable(8),N.premultipliedAlpha&&d.enable(9),N.shadowMapEnabled&&d.enable(10),N.doubleSided&&d.enable(11),N.flipSided&&d.enable(12),N.useDepthPacking&&d.enable(13),N.dithering&&d.enable(14),N.transmission&&d.enable(15),N.sheen&&d.enable(16),N.opaque&&d.enable(17),N.pointsUvs&&d.enable(18),N.decodeVideoTexture&&d.enable(19),N.decodeVideoTextureEmissive&&d.enable(20),N.alphaToCoverage&&d.enable(21),P.push(d.mask)}function R(P){const N=w[P.type];let H;if(N){const re=Ii[N];H=f1.clone(re.uniforms)}else H=P.uniforms;return H}function z(P,N){let H;for(let re=0,K=x.length;re<K;re++){const se=x[re];if(se.cacheKey===N){H=se,++H.usedTimes;break}}return H===void 0&&(H=new bw(r,N,P,l),x.push(H)),H}function F(P){if(--P.usedTimes===0){const N=x.indexOf(P);x[N]=x[x.length-1],x.pop(),P.destroy()}}function I(P){h.remove(P)}function B(){h.dispose()}return{getParameters:S,getProgramCacheKey:v,getUniforms:R,acquireProgram:z,releaseProgram:F,releaseShaderCache:I,programs:x,dispose:B}}function Nw(){let r=new WeakMap;function e(u){return r.has(u)}function t(u){let d=r.get(u);return d===void 0&&(d={},r.set(u,d)),d}function s(u){r.delete(u)}function o(u,d,h){r.get(u)[d]=h}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function Pw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Cg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Rg(){const r=[];let e=0;const t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function u(g,y,M,w,T,S){let v=r[e];return v===void 0?(v={id:g.id,object:g,geometry:y,material:M,groupOrder:w,renderOrder:g.renderOrder,z:T,group:S},r[e]=v):(v.id=g.id,v.object=g,v.geometry=y,v.material=M,v.groupOrder=w,v.renderOrder=g.renderOrder,v.z=T,v.group=S),e++,v}function d(g,y,M,w,T,S){const v=u(g,y,M,w,T,S);M.transmission>0?s.push(v):M.transparent===!0?o.push(v):t.push(v)}function h(g,y,M,w,T,S){const v=u(g,y,M,w,T,S);M.transmission>0?s.unshift(v):M.transparent===!0?o.unshift(v):t.unshift(v)}function m(g,y){t.length>1&&t.sort(g||Pw),s.length>1&&s.sort(y||Cg),o.length>1&&o.sort(y||Cg)}function x(){for(let g=e,y=r.length;g<y;g++){const M=r[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:d,unshift:h,finish:x,sort:m}}function Dw(){let r=new WeakMap;function e(s,o){const l=r.get(s);let u;return l===void 0?(u=new Rg,r.set(s,[u])):o>=l.length?(u=new Rg,l.push(u)):u=l[o],u}function t(){r=new WeakMap}return{get:e,dispose:t}}function Lw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ee,color:new bt};break;case"SpotLight":t={position:new ee,direction:new ee,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return r[e.id]=t,t}}}function Fw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Iw=0;function Uw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function kw(r){const e=new Lw,t=Fw(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ee);const o=new ee,l=new Xt,u=new Xt;function d(m){let x=0,g=0,y=0;for(let P=0;P<9;P++)s.probe[P].set(0,0,0);let M=0,w=0,T=0,S=0,v=0,L=0,D=0,R=0,z=0,F=0,I=0;m.sort(Uw);for(let P=0,N=m.length;P<N;P++){const H=m[P],re=H.color,K=H.intensity,se=H.distance,le=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)x+=re.r*K,g+=re.g*K,y+=re.b*K;else if(H.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(H.sh.coefficients[Z],K);I++}else if(H.isDirectionalLight){const Z=e.get(H);if(Z.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const fe=H.shadow,V=t.get(H);V.shadowIntensity=fe.intensity,V.shadowBias=fe.bias,V.shadowNormalBias=fe.normalBias,V.shadowRadius=fe.radius,V.shadowMapSize=fe.mapSize,s.directionalShadow[M]=V,s.directionalShadowMap[M]=le,s.directionalShadowMatrix[M]=H.shadow.matrix,L++}s.directional[M]=Z,M++}else if(H.isSpotLight){const Z=e.get(H);Z.position.setFromMatrixPosition(H.matrixWorld),Z.color.copy(re).multiplyScalar(K),Z.distance=se,Z.coneCos=Math.cos(H.angle),Z.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),Z.decay=H.decay,s.spot[T]=Z;const fe=H.shadow;if(H.map&&(s.spotLightMap[z]=H.map,z++,fe.updateMatrices(H),H.castShadow&&F++),s.spotLightMatrix[T]=fe.matrix,H.castShadow){const V=t.get(H);V.shadowIntensity=fe.intensity,V.shadowBias=fe.bias,V.shadowNormalBias=fe.normalBias,V.shadowRadius=fe.radius,V.shadowMapSize=fe.mapSize,s.spotShadow[T]=V,s.spotShadowMap[T]=le,R++}T++}else if(H.isRectAreaLight){const Z=e.get(H);Z.color.copy(re).multiplyScalar(K),Z.halfWidth.set(H.width*.5,0,0),Z.halfHeight.set(0,H.height*.5,0),s.rectArea[S]=Z,S++}else if(H.isPointLight){const Z=e.get(H);if(Z.color.copy(H.color).multiplyScalar(H.intensity),Z.distance=H.distance,Z.decay=H.decay,H.castShadow){const fe=H.shadow,V=t.get(H);V.shadowIntensity=fe.intensity,V.shadowBias=fe.bias,V.shadowNormalBias=fe.normalBias,V.shadowRadius=fe.radius,V.shadowMapSize=fe.mapSize,V.shadowCameraNear=fe.camera.near,V.shadowCameraFar=fe.camera.far,s.pointShadow[w]=V,s.pointShadowMap[w]=le,s.pointShadowMatrix[w]=H.shadow.matrix,D++}s.point[w]=Z,w++}else if(H.isHemisphereLight){const Z=e.get(H);Z.skyColor.copy(H.color).multiplyScalar(K),Z.groundColor.copy(H.groundColor).multiplyScalar(K),s.hemi[v]=Z,v++}}S>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_FLOAT_1,s.rectAreaLTC2=Ie.LTC_FLOAT_2):(s.rectAreaLTC1=Ie.LTC_HALF_1,s.rectAreaLTC2=Ie.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=g,s.ambient[2]=y;const B=s.hash;(B.directionalLength!==M||B.pointLength!==w||B.spotLength!==T||B.rectAreaLength!==S||B.hemiLength!==v||B.numDirectionalShadows!==L||B.numPointShadows!==D||B.numSpotShadows!==R||B.numSpotMaps!==z||B.numLightProbes!==I)&&(s.directional.length=M,s.spot.length=T,s.rectArea.length=S,s.point.length=w,s.hemi.length=v,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=D,s.pointShadowMap.length=D,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=D,s.spotLightMatrix.length=R+z-F,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=I,B.directionalLength=M,B.pointLength=w,B.spotLength=T,B.rectAreaLength=S,B.hemiLength=v,B.numDirectionalShadows=L,B.numPointShadows=D,B.numSpotShadows=R,B.numSpotMaps=z,B.numLightProbes=I,s.version=Iw++)}function h(m,x){let g=0,y=0,M=0,w=0,T=0;const S=x.matrixWorldInverse;for(let v=0,L=m.length;v<L;v++){const D=m[v];if(D.isDirectionalLight){const R=s.directional[g];R.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),R.direction.sub(o),R.direction.transformDirection(S),g++}else if(D.isSpotLight){const R=s.spot[M];R.position.setFromMatrixPosition(D.matrixWorld),R.position.applyMatrix4(S),R.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),R.direction.sub(o),R.direction.transformDirection(S),M++}else if(D.isRectAreaLight){const R=s.rectArea[w];R.position.setFromMatrixPosition(D.matrixWorld),R.position.applyMatrix4(S),u.identity(),l.copy(D.matrixWorld),l.premultiply(S),u.extractRotation(l),R.halfWidth.set(D.width*.5,0,0),R.halfHeight.set(0,D.height*.5,0),R.halfWidth.applyMatrix4(u),R.halfHeight.applyMatrix4(u),w++}else if(D.isPointLight){const R=s.point[y];R.position.setFromMatrixPosition(D.matrixWorld),R.position.applyMatrix4(S),y++}else if(D.isHemisphereLight){const R=s.hemi[T];R.direction.setFromMatrixPosition(D.matrixWorld),R.direction.transformDirection(S),T++}}}return{setup:d,setupView:h,state:s}}function Ng(r){const e=new kw(r),t=[],s=[];function o(x){m.camera=x,t.length=0,s.length=0}function l(x){t.push(x)}function u(x){s.push(x)}function d(){e.setup(t)}function h(x){e.setupView(t,x)}const m={lightsArray:t,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:m,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function Bw(r){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new Ng(r),e.set(o,[d])):l>=u.length?(d=new Ng(r),u.push(d)):d=u[l],d}function s(){e=new WeakMap}return{get:t,dispose:s}}class Ow extends xo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zw extends xo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Hw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vw=`uniform sampler2D shadow_pass;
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
}`;function Gw(r,e,t){let s=new Gf;const o=new ut,l=new ut,u=new qt,d=new Ow({depthPacking:Iy}),h=new zw,m={},x=t.maxTextureSize,g={[sr]:zn,[zn]:sr,[tr]:tr},y=new Or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Hw,fragmentShader:Vw}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const w=new or;w.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Mt(w,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=h0;let v=this.type;this.render=function(F,I,B){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const P=r.getRenderTarget(),N=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),re=r.state;re.setBlending(Ur),re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);const K=v!==er&&this.type===er,se=v===er&&this.type!==er;for(let le=0,Z=F.length;le<Z;le++){const fe=F[le],V=fe.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const ue=V.getFrameExtents();if(o.multiply(ue),l.copy(V.mapSize),(o.x>x||o.y>x)&&(o.x>x&&(l.x=Math.floor(x/ue.x),o.x=l.x*ue.x,V.mapSize.x=l.x),o.y>x&&(l.y=Math.floor(x/ue.y),o.y=l.y*ue.y,V.mapSize.y=l.y)),V.map===null||K===!0||se===!0){const k=this.type!==er?{minFilter:Ci,magFilter:Ci}:{};V.map!==null&&V.map.dispose(),V.map=new fs(o.x,o.y,k),V.map.texture.name=fe.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const oe=V.getViewportCount();for(let k=0;k<oe;k++){const ie=V.getViewport(k);u.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),re.viewport(u),V.updateMatrices(fe,k),s=V.getFrustum(),R(I,B,V.camera,fe,this.type)}V.isPointLightShadow!==!0&&this.type===er&&L(V,B),V.needsUpdate=!1}v=this.type,S.needsUpdate=!1,r.setRenderTarget(P,N,H)};function L(F,I){const B=e.update(T);y.defines.VSM_SAMPLES!==F.blurSamples&&(y.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new fs(o.x,o.y)),y.uniforms.shadow_pass.value=F.map.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,r.setRenderTarget(F.mapPass),r.clear(),r.renderBufferDirect(I,null,B,y,T,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,r.setRenderTarget(F.map),r.clear(),r.renderBufferDirect(I,null,B,M,T,null)}function D(F,I,B,P){let N=null;const H=B.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(H!==void 0)N=H;else if(N=B.isPointLight===!0?h:d,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const re=N.uuid,K=I.uuid;let se=m[re];se===void 0&&(se={},m[re]=se);let le=se[K];le===void 0&&(le=N.clone(),se[K]=le,I.addEventListener("dispose",z)),N=le}if(N.visible=I.visible,N.wireframe=I.wireframe,P===er?N.side=I.shadowSide!==null?I.shadowSide:I.side:N.side=I.shadowSide!==null?I.shadowSide:g[I.side],N.alphaMap=I.alphaMap,N.alphaTest=I.alphaTest,N.map=I.map,N.clipShadows=I.clipShadows,N.clippingPlanes=I.clippingPlanes,N.clipIntersection=I.clipIntersection,N.displacementMap=I.displacementMap,N.displacementScale=I.displacementScale,N.displacementBias=I.displacementBias,N.wireframeLinewidth=I.wireframeLinewidth,N.linewidth=I.linewidth,B.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const re=r.properties.get(N);re.light=B}return N}function R(F,I,B,P,N){if(F.visible===!1)return;if(F.layers.test(I.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&N===er)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,F.matrixWorld);const K=e.update(F),se=F.material;if(Array.isArray(se)){const le=K.groups;for(let Z=0,fe=le.length;Z<fe;Z++){const V=le[Z],ue=se[V.materialIndex];if(ue&&ue.visible){const oe=D(F,ue,P,N);F.onBeforeShadow(r,F,I,B,K,oe,V),r.renderBufferDirect(B,null,K,oe,F,V),F.onAfterShadow(r,F,I,B,K,oe,V)}}}else if(se.visible){const le=D(F,se,P,N);F.onBeforeShadow(r,F,I,B,K,le,null),r.renderBufferDirect(B,null,K,le,F,null),F.onAfterShadow(r,F,I,B,K,le,null)}}const re=F.children;for(let K=0,se=re.length;K<se;K++)R(re[K],I,B,P,N)}function z(F){F.target.removeEventListener("dispose",z);for(const B in m){const P=m[B],N=F.target.uuid;N in P&&(P[N].dispose(),delete P[N])}}}const jw={[Id]:Ud,[kd]:zd,[Bd]:Hd,[la]:Od,[Ud]:Id,[zd]:kd,[Hd]:Bd,[Od]:la};function Ww(r,e){function t(){let W=!1;const Re=new qt;let ce=null;const me=new qt(0,0,0,0);return{setMask:function(Ne){ce!==Ne&&!W&&(r.colorMask(Ne,Ne,Ne,Ne),ce=Ne)},setLocked:function(Ne){W=Ne},setClear:function(Ne,De,rt,Lt,Yt){Yt===!0&&(Ne*=Lt,De*=Lt,rt*=Lt),Re.set(Ne,De,rt,Lt),me.equals(Re)===!1&&(r.clearColor(Ne,De,rt,Lt),me.copy(Re))},reset:function(){W=!1,ce=null,me.set(-1,0,0,0)}}}function s(){let W=!1,Re=!1,ce=null,me=null,Ne=null;return{setReversed:function(De){if(Re!==De){const rt=e.get("EXT_clip_control");Re?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT);const Lt=Ne;Ne=null,this.setClear(Lt)}Re=De},getReversed:function(){return Re},setTest:function(De){De?xe(r.DEPTH_TEST):be(r.DEPTH_TEST)},setMask:function(De){ce!==De&&!W&&(r.depthMask(De),ce=De)},setFunc:function(De){if(Re&&(De=jw[De]),me!==De){switch(De){case Id:r.depthFunc(r.NEVER);break;case Ud:r.depthFunc(r.ALWAYS);break;case kd:r.depthFunc(r.LESS);break;case la:r.depthFunc(r.LEQUAL);break;case Bd:r.depthFunc(r.EQUAL);break;case Od:r.depthFunc(r.GEQUAL);break;case zd:r.depthFunc(r.GREATER);break;case Hd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}me=De}},setLocked:function(De){W=De},setClear:function(De){Ne!==De&&(Re&&(De=1-De),r.clearDepth(De),Ne=De)},reset:function(){W=!1,ce=null,me=null,Ne=null,Re=!1}}}function o(){let W=!1,Re=null,ce=null,me=null,Ne=null,De=null,rt=null,Lt=null,Yt=null;return{setTest:function(yt){W||(yt?xe(r.STENCIL_TEST):be(r.STENCIL_TEST))},setMask:function(yt){Re!==yt&&!W&&(r.stencilMask(yt),Re=yt)},setFunc:function(yt,Kt,ln){(ce!==yt||me!==Kt||Ne!==ln)&&(r.stencilFunc(yt,Kt,ln),ce=yt,me=Kt,Ne=ln)},setOp:function(yt,Kt,ln){(De!==yt||rt!==Kt||Lt!==ln)&&(r.stencilOp(yt,Kt,ln),De=yt,rt=Kt,Lt=ln)},setLocked:function(yt){W=yt},setClear:function(yt){Yt!==yt&&(r.clearStencil(yt),Yt=yt)},reset:function(){W=!1,Re=null,ce=null,me=null,Ne=null,De=null,rt=null,Lt=null,Yt=null}}}const l=new t,u=new s,d=new o,h=new WeakMap,m=new WeakMap;let x={},g={},y=new WeakMap,M=[],w=null,T=!1,S=null,v=null,L=null,D=null,R=null,z=null,F=null,I=new bt(0,0,0),B=0,P=!1,N=null,H=null,re=null,K=null,se=null;const le=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,fe=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(V)[1]),Z=fe>=1):V.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Z=fe>=2);let ue=null,oe={};const k=r.getParameter(r.SCISSOR_BOX),ie=r.getParameter(r.VIEWPORT),Pe=new qt().fromArray(k),J=new qt().fromArray(ie);function he(W,Re,ce,me){const Ne=new Uint8Array(4),De=r.createTexture();r.bindTexture(W,De),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let rt=0;rt<ce;rt++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(Re,0,r.RGBA,1,1,me,0,r.RGBA,r.UNSIGNED_BYTE,Ne):r.texImage2D(Re+rt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ne);return De}const Se={};Se[r.TEXTURE_2D]=he(r.TEXTURE_2D,r.TEXTURE_2D,1),Se[r.TEXTURE_CUBE_MAP]=he(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[r.TEXTURE_2D_ARRAY]=he(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Se[r.TEXTURE_3D]=he(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),xe(r.DEPTH_TEST),u.setFunc(la),dt(!1),ot(Fm),xe(r.CULL_FACE),X(Ur);function xe(W){x[W]!==!0&&(r.enable(W),x[W]=!0)}function be(W){x[W]!==!1&&(r.disable(W),x[W]=!1)}function Le(W,Re){return g[W]!==Re?(r.bindFramebuffer(W,Re),g[W]=Re,W===r.DRAW_FRAMEBUFFER&&(g[r.FRAMEBUFFER]=Re),W===r.FRAMEBUFFER&&(g[r.DRAW_FRAMEBUFFER]=Re),!0):!1}function Qe(W,Re){let ce=M,me=!1;if(W){ce=y.get(Re),ce===void 0&&(ce=[],y.set(Re,ce));const Ne=W.textures;if(ce.length!==Ne.length||ce[0]!==r.COLOR_ATTACHMENT0){for(let De=0,rt=Ne.length;De<rt;De++)ce[De]=r.COLOR_ATTACHMENT0+De;ce.length=Ne.length,me=!0}}else ce[0]!==r.BACK&&(ce[0]=r.BACK,me=!0);me&&r.drawBuffers(ce)}function vt(W){return w!==W?(r.useProgram(W),w=W,!0):!1}const gt={[as]:r.FUNC_ADD,[ly]:r.FUNC_SUBTRACT,[cy]:r.FUNC_REVERSE_SUBTRACT};gt[uy]=r.MIN,gt[dy]=r.MAX;const Rt={[fy]:r.ZERO,[hy]:r.ONE,[py]:r.SRC_COLOR,[Ld]:r.SRC_ALPHA,[yy]:r.SRC_ALPHA_SATURATE,[_y]:r.DST_COLOR,[gy]:r.DST_ALPHA,[my]:r.ONE_MINUS_SRC_COLOR,[Fd]:r.ONE_MINUS_SRC_ALPHA,[vy]:r.ONE_MINUS_DST_COLOR,[xy]:r.ONE_MINUS_DST_ALPHA,[Sy]:r.CONSTANT_COLOR,[My]:r.ONE_MINUS_CONSTANT_COLOR,[Ey]:r.CONSTANT_ALPHA,[wy]:r.ONE_MINUS_CONSTANT_ALPHA};function X(W,Re,ce,me,Ne,De,rt,Lt,Yt,yt){if(W===Ur){T===!0&&(be(r.BLEND),T=!1);return}if(T===!1&&(xe(r.BLEND),T=!0),W!==oy){if(W!==S||yt!==P){if((v!==as||R!==as)&&(r.blendEquation(r.FUNC_ADD),v=as,R=as),yt)switch(W){case ra:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Im:r.blendFunc(r.ONE,r.ONE);break;case Um:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case km:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ra:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Im:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Um:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case km:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}L=null,D=null,z=null,F=null,I.set(0,0,0),B=0,S=W,P=yt}return}Ne=Ne||Re,De=De||ce,rt=rt||me,(Re!==v||Ne!==R)&&(r.blendEquationSeparate(gt[Re],gt[Ne]),v=Re,R=Ne),(ce!==L||me!==D||De!==z||rt!==F)&&(r.blendFuncSeparate(Rt[ce],Rt[me],Rt[De],Rt[rt]),L=ce,D=me,z=De,F=rt),(Lt.equals(I)===!1||Yt!==B)&&(r.blendColor(Lt.r,Lt.g,Lt.b,Yt),I.copy(Lt),B=Yt),S=W,P=!1}function Gt(W,Re){W.side===tr?be(r.CULL_FACE):xe(r.CULL_FACE);let ce=W.side===zn;Re&&(ce=!ce),dt(ce),W.blending===ra&&W.transparent===!1?X(Ur):X(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),u.setFunc(W.depthFunc),u.setTest(W.depthTest),u.setMask(W.depthWrite),l.setMask(W.colorWrite);const me=W.stencilWrite;d.setTest(me),me&&(d.setMask(W.stencilWriteMask),d.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),d.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Et(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?xe(r.SAMPLE_ALPHA_TO_COVERAGE):be(r.SAMPLE_ALPHA_TO_COVERAGE)}function dt(W){N!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),N=W)}function ot(W){W!==sy?(xe(r.CULL_FACE),W!==H&&(W===Fm?r.cullFace(r.BACK):W===ay?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):be(r.CULL_FACE),H=W}function Ke(W){W!==re&&(Z&&r.lineWidth(W),re=W)}function Et(W,Re,ce){W?(xe(r.POLYGON_OFFSET_FILL),(K!==Re||se!==ce)&&(r.polygonOffset(Re,ce),K=Re,se=ce)):be(r.POLYGON_OFFSET_FILL)}function Ge(W){W?xe(r.SCISSOR_TEST):be(r.SCISSOR_TEST)}function C(W){W===void 0&&(W=r.TEXTURE0+le-1),ue!==W&&(r.activeTexture(W),ue=W)}function E(W,Re,ce){ce===void 0&&(ue===null?ce=r.TEXTURE0+le-1:ce=ue);let me=oe[ce];me===void 0&&(me={type:void 0,texture:void 0},oe[ce]=me),(me.type!==W||me.texture!==Re)&&(ue!==ce&&(r.activeTexture(ce),ue=ce),r.bindTexture(W,Re||Se[W]),me.type=W,me.texture=Re)}function Y(){const W=oe[ue];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function de(){try{r.compressedTexImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{r.compressedTexImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{r.texSubImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Oe(){try{r.texSubImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ce(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Fe(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{r.texStorage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ve(){try{r.texStorage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ue(){try{r.texImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ye(){try{r.texImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Je(W){Pe.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),Pe.copy(W))}function Be(W){J.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),J.copy(W))}function ft(W,Re){let ce=m.get(Re);ce===void 0&&(ce=new WeakMap,m.set(Re,ce));let me=ce.get(W);me===void 0&&(me=r.getUniformBlockIndex(Re,W.name),ce.set(W,me))}function nt(W,Re){const me=m.get(Re).get(W);h.get(Re)!==me&&(r.uniformBlockBinding(Re,me,W.__bindingPointIndex),h.set(Re,me))}function _t(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),x={},ue=null,oe={},g={},y=new WeakMap,M=[],w=null,T=!1,S=null,v=null,L=null,D=null,R=null,z=null,F=null,I=new bt(0,0,0),B=0,P=!1,N=null,H=null,re=null,K=null,se=null,Pe.set(0,0,r.canvas.width,r.canvas.height),J.set(0,0,r.canvas.width,r.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:xe,disable:be,bindFramebuffer:Le,drawBuffers:Qe,useProgram:vt,setBlending:X,setMaterial:Gt,setFlipSided:dt,setCullFace:ot,setLineWidth:Ke,setPolygonOffset:Et,setScissorTest:Ge,activeTexture:C,bindTexture:E,unbindTexture:Y,compressedTexImage2D:de,compressedTexImage3D:ge,texImage2D:Ue,texImage3D:Ye,updateUBOMapping:ft,uniformBlockBinding:nt,texStorage2D:lt,texStorage3D:ve,texSubImage2D:pe,texSubImage3D:Oe,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Fe,scissor:Je,viewport:Be,reset:_t}}function Pg(r,e,t,s){const o=Xw(s);switch(t){case S0:return r*e;case E0:return r*e;case w0:return r*e*2;case b0:return r*e/o.components*o.byteLength;case kf:return r*e/o.components*o.byteLength;case T0:return r*e*2/o.components*o.byteLength;case Bf:return r*e*2/o.components*o.byteLength;case M0:return r*e*3/o.components*o.byteLength;case Ai:return r*e*4/o.components*o.byteLength;case Of:return r*e*4/o.components*o.byteLength;case Wl:case Xl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Yl:case $l:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yd:case qd:return Math.max(r,16)*Math.max(e,8)/4;case Xd:case $d:return Math.max(r,8)*Math.max(e,8)/2;case Kd:case Zd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Qd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Jd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ef:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case tf:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case nf:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case rf:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case sf:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case af:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case of:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case lf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case cf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case uf:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case df:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ff:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case hf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ql:case pf:case mf:return Math.ceil(r/4)*Math.ceil(e/4)*16;case A0:case gf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case xf:case _f:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xw(r){switch(r){case ar:case _0:return{byteLength:1,components:1};case fo:case v0:case po:return{byteLength:2,components:1};case If:case Uf:return{byteLength:2,components:4};case ds:case Ff:case nr:return{byteLength:4,components:1};case y0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Yw(r,e,t,s,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ut,x=new WeakMap;let g;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(C,E){return M?new OffscreenCanvas(C,E):tc("canvas")}function T(C,E,Y){let de=1;const ge=Ge(C);if((ge.width>Y||ge.height>Y)&&(de=Y/Math.max(ge.width,ge.height)),de<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const pe=Math.floor(de*ge.width),Oe=Math.floor(de*ge.height);g===void 0&&(g=w(pe,Oe));const Ce=E?w(pe,Oe):g;return Ce.width=pe,Ce.height=Oe,Ce.getContext("2d").drawImage(C,0,0,pe,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+pe+"x"+Oe+")."),Ce}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),C;return C}function S(C){return C.generateMipmaps}function v(C){r.generateMipmap(C)}function L(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function D(C,E,Y,de,ge=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pe=E;if(E===r.RED&&(Y===r.FLOAT&&(pe=r.R32F),Y===r.HALF_FLOAT&&(pe=r.R16F),Y===r.UNSIGNED_BYTE&&(pe=r.R8)),E===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(pe=r.R8UI),Y===r.UNSIGNED_SHORT&&(pe=r.R16UI),Y===r.UNSIGNED_INT&&(pe=r.R32UI),Y===r.BYTE&&(pe=r.R8I),Y===r.SHORT&&(pe=r.R16I),Y===r.INT&&(pe=r.R32I)),E===r.RG&&(Y===r.FLOAT&&(pe=r.RG32F),Y===r.HALF_FLOAT&&(pe=r.RG16F),Y===r.UNSIGNED_BYTE&&(pe=r.RG8)),E===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(pe=r.RG8UI),Y===r.UNSIGNED_SHORT&&(pe=r.RG16UI),Y===r.UNSIGNED_INT&&(pe=r.RG32UI),Y===r.BYTE&&(pe=r.RG8I),Y===r.SHORT&&(pe=r.RG16I),Y===r.INT&&(pe=r.RG32I)),E===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(pe=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(pe=r.RGB16UI),Y===r.UNSIGNED_INT&&(pe=r.RGB32UI),Y===r.BYTE&&(pe=r.RGB8I),Y===r.SHORT&&(pe=r.RGB16I),Y===r.INT&&(pe=r.RGB32I)),E===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(pe=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(pe=r.RGBA16UI),Y===r.UNSIGNED_INT&&(pe=r.RGBA32UI),Y===r.BYTE&&(pe=r.RGBA8I),Y===r.SHORT&&(pe=r.RGBA16I),Y===r.INT&&(pe=r.RGBA32I)),E===r.RGB&&Y===r.UNSIGNED_INT_5_9_9_9_REV&&(pe=r.RGB9_E5),E===r.RGBA){const Oe=ge?lc:Ct.getTransfer(de);Y===r.FLOAT&&(pe=r.RGBA32F),Y===r.HALF_FLOAT&&(pe=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(pe=Oe===Ut?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT_4_4_4_4&&(pe=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(pe=r.RGB5_A1)}return(pe===r.R16F||pe===r.R32F||pe===r.RG16F||pe===r.RG32F||pe===r.RGBA16F||pe===r.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function R(C,E){let Y;return C?E===null||E===ds||E===da?Y=r.DEPTH24_STENCIL8:E===nr?Y=r.DEPTH32F_STENCIL8:E===fo&&(Y=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ds||E===da?Y=r.DEPTH_COMPONENT24:E===nr?Y=r.DEPTH_COMPONENT32F:E===fo&&(Y=r.DEPTH_COMPONENT16),Y}function z(C,E){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ci&&C.minFilter!==Ui?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function F(C){const E=C.target;E.removeEventListener("dispose",F),B(E),E.isVideoTexture&&x.delete(E)}function I(C){const E=C.target;E.removeEventListener("dispose",I),N(E)}function B(C){const E=s.get(C);if(E.__webglInit===void 0)return;const Y=C.source,de=y.get(Y);if(de){const ge=de[E.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&P(C),Object.keys(de).length===0&&y.delete(Y)}s.remove(C)}function P(C){const E=s.get(C);r.deleteTexture(E.__webglTexture);const Y=C.source,de=y.get(Y);delete de[E.__cacheKey],u.memory.textures--}function N(C){const E=s.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),s.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(E.__webglFramebuffer[de]))for(let ge=0;ge<E.__webglFramebuffer[de].length;ge++)r.deleteFramebuffer(E.__webglFramebuffer[de][ge]);else r.deleteFramebuffer(E.__webglFramebuffer[de]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[de])}else{if(Array.isArray(E.__webglFramebuffer))for(let de=0;de<E.__webglFramebuffer.length;de++)r.deleteFramebuffer(E.__webglFramebuffer[de]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let de=0;de<E.__webglColorRenderbuffer.length;de++)E.__webglColorRenderbuffer[de]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[de]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Y=C.textures;for(let de=0,ge=Y.length;de<ge;de++){const pe=s.get(Y[de]);pe.__webglTexture&&(r.deleteTexture(pe.__webglTexture),u.memory.textures--),s.remove(Y[de])}s.remove(C)}let H=0;function re(){H=0}function K(){const C=H;return C>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+o.maxTextures),H+=1,C}function se(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function le(C,E){const Y=s.get(C);if(C.isVideoTexture&&Ke(C),C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){const de=C.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Y,C,E);return}}t.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+E)}function Z(C,E){const Y=s.get(C);if(C.version>0&&Y.__version!==C.version){J(Y,C,E);return}t.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+E)}function fe(C,E){const Y=s.get(C);if(C.version>0&&Y.__version!==C.version){J(Y,C,E);return}t.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+E)}function V(C,E){const Y=s.get(C);if(C.version>0&&Y.__version!==C.version){he(Y,C,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+E)}const ue={[jd]:r.REPEAT,[cs]:r.CLAMP_TO_EDGE,[Wd]:r.MIRRORED_REPEAT},oe={[Ci]:r.NEAREST,[Ly]:r.NEAREST_MIPMAP_NEAREST,[El]:r.NEAREST_MIPMAP_LINEAR,[Ui]:r.LINEAR,[Qu]:r.LINEAR_MIPMAP_NEAREST,[us]:r.LINEAR_MIPMAP_LINEAR},k={[ky]:r.NEVER,[Gy]:r.ALWAYS,[By]:r.LESS,[R0]:r.LEQUAL,[Oy]:r.EQUAL,[Vy]:r.GEQUAL,[zy]:r.GREATER,[Hy]:r.NOTEQUAL};function ie(C,E){if(E.type===nr&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ui||E.magFilter===Qu||E.magFilter===El||E.magFilter===us||E.minFilter===Ui||E.minFilter===Qu||E.minFilter===El||E.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,ue[E.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,ue[E.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,ue[E.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,oe[E.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,oe[E.minFilter]),E.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,k[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ci||E.minFilter!==El&&E.minFilter!==us||E.type===nr&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,o.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function Pe(C,E){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",F));const de=E.source;let ge=y.get(de);ge===void 0&&(ge={},y.set(de,ge));const pe=se(E);if(pe!==C.__cacheKey){ge[pe]===void 0&&(ge[pe]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,Y=!0),ge[pe].usedTimes++;const Oe=ge[C.__cacheKey];Oe!==void 0&&(ge[C.__cacheKey].usedTimes--,Oe.usedTimes===0&&P(E)),C.__cacheKey=pe,C.__webglTexture=ge[pe].texture}return Y}function J(C,E,Y){let de=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=r.TEXTURE_3D);const ge=Pe(C,E),pe=E.source;t.bindTexture(de,C.__webglTexture,r.TEXTURE0+Y);const Oe=s.get(pe);if(pe.version!==Oe.__version||ge===!0){t.activeTexture(r.TEXTURE0+Y);const Ce=Ct.getPrimaries(Ct.workingColorSpace),Fe=E.colorSpace===Ir?null:Ct.getPrimaries(E.colorSpace),lt=E.colorSpace===Ir||Ce===Fe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let ve=T(E.image,!1,o.maxTextureSize);ve=Et(E,ve);const Ue=l.convert(E.format,E.colorSpace),Ye=l.convert(E.type);let Je=D(E.internalFormat,Ue,Ye,E.colorSpace,E.isVideoTexture);ie(de,E);let Be;const ft=E.mipmaps,nt=E.isVideoTexture!==!0,_t=Oe.__version===void 0||ge===!0,W=pe.dataReady,Re=z(E,ve);if(E.isDepthTexture)Je=R(E.format===fa,E.type),_t&&(nt?t.texStorage2D(r.TEXTURE_2D,1,Je,ve.width,ve.height):t.texImage2D(r.TEXTURE_2D,0,Je,ve.width,ve.height,0,Ue,Ye,null));else if(E.isDataTexture)if(ft.length>0){nt&&_t&&t.texStorage2D(r.TEXTURE_2D,Re,Je,ft[0].width,ft[0].height);for(let ce=0,me=ft.length;ce<me;ce++)Be=ft[ce],nt?W&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,Be.width,Be.height,Ue,Ye,Be.data):t.texImage2D(r.TEXTURE_2D,ce,Je,Be.width,Be.height,0,Ue,Ye,Be.data);E.generateMipmaps=!1}else nt?(_t&&t.texStorage2D(r.TEXTURE_2D,Re,Je,ve.width,ve.height),W&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ve.width,ve.height,Ue,Ye,ve.data)):t.texImage2D(r.TEXTURE_2D,0,Je,ve.width,ve.height,0,Ue,Ye,ve.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){nt&&_t&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Re,Je,ft[0].width,ft[0].height,ve.depth);for(let ce=0,me=ft.length;ce<me;ce++)if(Be=ft[ce],E.format!==Ai)if(Ue!==null)if(nt){if(W)if(E.layerUpdates.size>0){const Ne=Pg(Be.width,Be.height,E.format,E.type);for(const De of E.layerUpdates){const rt=Be.data.subarray(De*Ne/Be.data.BYTES_PER_ELEMENT,(De+1)*Ne/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,De,Be.width,Be.height,1,Ue,rt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,Be.width,Be.height,ve.depth,Ue,Be.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ce,Je,Be.width,Be.height,ve.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?W&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,Be.width,Be.height,ve.depth,Ue,Ye,Be.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ce,Je,Be.width,Be.height,ve.depth,0,Ue,Ye,Be.data)}else{nt&&_t&&t.texStorage2D(r.TEXTURE_2D,Re,Je,ft[0].width,ft[0].height);for(let ce=0,me=ft.length;ce<me;ce++)Be=ft[ce],E.format!==Ai?Ue!==null?nt?W&&t.compressedTexSubImage2D(r.TEXTURE_2D,ce,0,0,Be.width,Be.height,Ue,Be.data):t.compressedTexImage2D(r.TEXTURE_2D,ce,Je,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?W&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,Be.width,Be.height,Ue,Ye,Be.data):t.texImage2D(r.TEXTURE_2D,ce,Je,Be.width,Be.height,0,Ue,Ye,Be.data)}else if(E.isDataArrayTexture)if(nt){if(_t&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Re,Je,ve.width,ve.height,ve.depth),W)if(E.layerUpdates.size>0){const ce=Pg(ve.width,ve.height,E.format,E.type);for(const me of E.layerUpdates){const Ne=ve.data.subarray(me*ce/ve.data.BYTES_PER_ELEMENT,(me+1)*ce/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,me,ve.width,ve.height,1,Ue,Ye,Ne)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ue,Ye,ve.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Je,ve.width,ve.height,ve.depth,0,Ue,Ye,ve.data);else if(E.isData3DTexture)nt?(_t&&t.texStorage3D(r.TEXTURE_3D,Re,Je,ve.width,ve.height,ve.depth),W&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ue,Ye,ve.data)):t.texImage3D(r.TEXTURE_3D,0,Je,ve.width,ve.height,ve.depth,0,Ue,Ye,ve.data);else if(E.isFramebufferTexture){if(_t)if(nt)t.texStorage2D(r.TEXTURE_2D,Re,Je,ve.width,ve.height);else{let ce=ve.width,me=ve.height;for(let Ne=0;Ne<Re;Ne++)t.texImage2D(r.TEXTURE_2D,Ne,Je,ce,me,0,Ue,Ye,null),ce>>=1,me>>=1}}else if(ft.length>0){if(nt&&_t){const ce=Ge(ft[0]);t.texStorage2D(r.TEXTURE_2D,Re,Je,ce.width,ce.height)}for(let ce=0,me=ft.length;ce<me;ce++)Be=ft[ce],nt?W&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,Ue,Ye,Be):t.texImage2D(r.TEXTURE_2D,ce,Je,Ue,Ye,Be);E.generateMipmaps=!1}else if(nt){if(_t){const ce=Ge(ve);t.texStorage2D(r.TEXTURE_2D,Re,Je,ce.width,ce.height)}W&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ue,Ye,ve)}else t.texImage2D(r.TEXTURE_2D,0,Je,Ue,Ye,ve);S(E)&&v(de),Oe.__version=pe.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function he(C,E,Y){if(E.image.length!==6)return;const de=Pe(C,E),ge=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+Y);const pe=s.get(ge);if(ge.version!==pe.__version||de===!0){t.activeTexture(r.TEXTURE0+Y);const Oe=Ct.getPrimaries(Ct.workingColorSpace),Ce=E.colorSpace===Ir?null:Ct.getPrimaries(E.colorSpace),Fe=E.colorSpace===Ir||Oe===Ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const lt=E.isCompressedTexture||E.image[0].isCompressedTexture,ve=E.image[0]&&E.image[0].isDataTexture,Ue=[];for(let me=0;me<6;me++)!lt&&!ve?Ue[me]=T(E.image[me],!0,o.maxCubemapSize):Ue[me]=ve?E.image[me].image:E.image[me],Ue[me]=Et(E,Ue[me]);const Ye=Ue[0],Je=l.convert(E.format,E.colorSpace),Be=l.convert(E.type),ft=D(E.internalFormat,Je,Be,E.colorSpace),nt=E.isVideoTexture!==!0,_t=pe.__version===void 0||de===!0,W=ge.dataReady;let Re=z(E,Ye);ie(r.TEXTURE_CUBE_MAP,E);let ce;if(lt){nt&&_t&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,ft,Ye.width,Ye.height);for(let me=0;me<6;me++){ce=Ue[me].mipmaps;for(let Ne=0;Ne<ce.length;Ne++){const De=ce[Ne];E.format!==Ai?Je!==null?nt?W&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,0,0,De.width,De.height,Je,De.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,ft,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,0,0,De.width,De.height,Je,Be,De.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,ft,De.width,De.height,0,Je,Be,De.data)}}}else{if(ce=E.mipmaps,nt&&_t){ce.length>0&&Re++;const me=Ge(Ue[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,ft,me.width,me.height)}for(let me=0;me<6;me++)if(ve){nt?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ue[me].width,Ue[me].height,Je,Be,Ue[me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ft,Ue[me].width,Ue[me].height,0,Je,Be,Ue[me].data);for(let Ne=0;Ne<ce.length;Ne++){const rt=ce[Ne].image[me].image;nt?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,0,0,rt.width,rt.height,Je,Be,rt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,ft,rt.width,rt.height,0,Je,Be,rt.data)}}else{nt?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Je,Be,Ue[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ft,Je,Be,Ue[me]);for(let Ne=0;Ne<ce.length;Ne++){const De=ce[Ne];nt?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,0,0,Je,Be,De.image[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,ft,Je,Be,De.image[me])}}}S(E)&&v(r.TEXTURE_CUBE_MAP),pe.__version=ge.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Se(C,E,Y,de,ge,pe){const Oe=l.convert(Y.format,Y.colorSpace),Ce=l.convert(Y.type),Fe=D(Y.internalFormat,Oe,Ce,Y.colorSpace),lt=s.get(E),ve=s.get(Y);if(ve.__renderTarget=E,!lt.__hasExternalTextures){const Ue=Math.max(1,E.width>>pe),Ye=Math.max(1,E.height>>pe);ge===r.TEXTURE_3D||ge===r.TEXTURE_2D_ARRAY?t.texImage3D(ge,pe,Fe,Ue,Ye,E.depth,0,Oe,Ce,null):t.texImage2D(ge,pe,Fe,Ue,Ye,0,Oe,Ce,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),ot(E)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,de,ge,ve.__webglTexture,0,dt(E)):(ge===r.TEXTURE_2D||ge>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,de,ge,ve.__webglTexture,pe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function xe(C,E,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,C),E.depthBuffer){const de=E.depthTexture,ge=de&&de.isDepthTexture?de.type:null,pe=R(E.stencilBuffer,ge),Oe=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ce=dt(E);ot(E)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ce,pe,E.width,E.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ce,pe,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,pe,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Oe,r.RENDERBUFFER,C)}else{const de=E.textures;for(let ge=0;ge<de.length;ge++){const pe=de[ge],Oe=l.convert(pe.format,pe.colorSpace),Ce=l.convert(pe.type),Fe=D(pe.internalFormat,Oe,Ce,pe.colorSpace),lt=dt(E);Y&&ot(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,lt,Fe,E.width,E.height):ot(E)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,lt,Fe,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Fe,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function be(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=s.get(E.depthTexture);de.__renderTarget=E,(!de.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),le(E.depthTexture,0);const ge=de.__webglTexture,pe=dt(E);if(E.depthTexture.format===sa)ot(E)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ge,0,pe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ge,0);else if(E.depthTexture.format===fa)ot(E)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ge,0,pe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Le(C){const E=s.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const de=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){const ge=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",ge)};de.addEventListener("dispose",ge),E.__depthDisposeCallback=ge}E.__boundDepthTexture=de}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");be(E.__webglFramebuffer,C)}else if(Y){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=r.createRenderbuffer(),xe(E.__webglDepthbuffer[de],C,!1);else{const ge=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer[de];r.bindRenderbuffer(r.RENDERBUFFER,pe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),xe(E.__webglDepthbuffer,C,!1);else{const de=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ge),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,ge)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Qe(C,E,Y){const de=s.get(C);E!==void 0&&Se(de.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&Le(C)}function vt(C){const E=C.texture,Y=s.get(C),de=s.get(E);C.addEventListener("dispose",I);const ge=C.textures,pe=C.isWebGLCubeRenderTarget===!0,Oe=ge.length>1;if(Oe||(de.__webglTexture===void 0&&(de.__webglTexture=r.createTexture()),de.__version=E.version,u.memory.textures++),pe){Y.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[Ce]=[];for(let Fe=0;Fe<E.mipmaps.length;Fe++)Y.__webglFramebuffer[Ce][Fe]=r.createFramebuffer()}else Y.__webglFramebuffer[Ce]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Ce=0;Ce<E.mipmaps.length;Ce++)Y.__webglFramebuffer[Ce]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(Oe)for(let Ce=0,Fe=ge.length;Ce<Fe;Ce++){const lt=s.get(ge[Ce]);lt.__webglTexture===void 0&&(lt.__webglTexture=r.createTexture(),u.memory.textures++)}if(C.samples>0&&ot(C)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ce=0;Ce<ge.length;Ce++){const Fe=ge[Ce];Y.__webglColorRenderbuffer[Ce]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[Ce]);const lt=l.convert(Fe.format,Fe.colorSpace),ve=l.convert(Fe.type),Ue=D(Fe.internalFormat,lt,ve,Fe.colorSpace,C.isXRRenderTarget===!0),Ye=dt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ye,Ue,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,Y.__webglColorRenderbuffer[Ce])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),xe(Y.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(pe){t.bindTexture(r.TEXTURE_CUBE_MAP,de.__webglTexture),ie(r.TEXTURE_CUBE_MAP,E);for(let Ce=0;Ce<6;Ce++)if(E.mipmaps&&E.mipmaps.length>0)for(let Fe=0;Fe<E.mipmaps.length;Fe++)Se(Y.__webglFramebuffer[Ce][Fe],C,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Fe);else Se(Y.__webglFramebuffer[Ce],C,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);S(E)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let Ce=0,Fe=ge.length;Ce<Fe;Ce++){const lt=ge[Ce],ve=s.get(lt);t.bindTexture(r.TEXTURE_2D,ve.__webglTexture),ie(r.TEXTURE_2D,lt),Se(Y.__webglFramebuffer,C,lt,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,0),S(lt)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let Ce=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ce=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ce,de.__webglTexture),ie(Ce,E),E.mipmaps&&E.mipmaps.length>0)for(let Fe=0;Fe<E.mipmaps.length;Fe++)Se(Y.__webglFramebuffer[Fe],C,E,r.COLOR_ATTACHMENT0,Ce,Fe);else Se(Y.__webglFramebuffer,C,E,r.COLOR_ATTACHMENT0,Ce,0);S(E)&&v(Ce),t.unbindTexture()}C.depthBuffer&&Le(C)}function gt(C){const E=C.textures;for(let Y=0,de=E.length;Y<de;Y++){const ge=E[Y];if(S(ge)){const pe=L(C),Oe=s.get(ge).__webglTexture;t.bindTexture(pe,Oe),v(pe),t.unbindTexture()}}}const Rt=[],X=[];function Gt(C){if(C.samples>0){if(ot(C)===!1){const E=C.textures,Y=C.width,de=C.height;let ge=r.COLOR_BUFFER_BIT;const pe=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Oe=s.get(C),Ce=E.length>1;if(Ce)for(let Fe=0;Fe<E.length;Fe++)t.bindFramebuffer(r.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Fe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Oe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Fe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Fe=0;Fe<E.length;Fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ge|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ge|=r.STENCIL_BUFFER_BIT)),Ce){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Oe.__webglColorRenderbuffer[Fe]);const lt=s.get(E[Fe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,lt,0)}r.blitFramebuffer(0,0,Y,de,0,0,Y,de,ge,r.NEAREST),h===!0&&(Rt.length=0,X.length=0,Rt.push(r.COLOR_ATTACHMENT0+Fe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Rt.push(pe),X.push(pe),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,X)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ce)for(let Fe=0;Fe<E.length;Fe++){t.bindFramebuffer(r.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Fe,r.RENDERBUFFER,Oe.__webglColorRenderbuffer[Fe]);const lt=s.get(E[Fe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Oe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Fe,r.TEXTURE_2D,lt,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&h){const E=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function dt(C){return Math.min(o.maxSamples,C.samples)}function ot(C){const E=s.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ke(C){const E=u.render.frame;x.get(C)!==E&&(x.set(C,E),C.update())}function Et(C,E){const Y=C.colorSpace,de=C.format,ge=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==pa&&Y!==Ir&&(Ct.getTransfer(Y)===Ut?(de!==Ai||ge!==ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(m.width=C.naturalWidth||C.width,m.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(m.width=C.displayWidth,m.height=C.displayHeight):(m.width=C.width,m.height=C.height),m}this.allocateTextureUnit=K,this.resetTextureUnits=re,this.setTexture2D=le,this.setTexture2DArray=Z,this.setTexture3D=fe,this.setTextureCube=V,this.rebindTextures=Qe,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ot}function $w(r,e){function t(s,o=Ir){let l;const u=Ct.getTransfer(o);if(s===ar)return r.UNSIGNED_BYTE;if(s===If)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Uf)return r.UNSIGNED_SHORT_5_5_5_1;if(s===y0)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===_0)return r.BYTE;if(s===v0)return r.SHORT;if(s===fo)return r.UNSIGNED_SHORT;if(s===Ff)return r.INT;if(s===ds)return r.UNSIGNED_INT;if(s===nr)return r.FLOAT;if(s===po)return r.HALF_FLOAT;if(s===S0)return r.ALPHA;if(s===M0)return r.RGB;if(s===Ai)return r.RGBA;if(s===E0)return r.LUMINANCE;if(s===w0)return r.LUMINANCE_ALPHA;if(s===sa)return r.DEPTH_COMPONENT;if(s===fa)return r.DEPTH_STENCIL;if(s===b0)return r.RED;if(s===kf)return r.RED_INTEGER;if(s===T0)return r.RG;if(s===Bf)return r.RG_INTEGER;if(s===Of)return r.RGBA_INTEGER;if(s===Wl||s===Xl||s===Yl||s===$l)if(u===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===Wl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Xl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Yl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===$l)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===Wl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Xl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Yl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===$l)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Xd||s===Yd||s===$d||s===qd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===Xd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Yd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===$d)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===qd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Kd||s===Zd||s===Qd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===Kd||s===Zd)return u===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===Qd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Jd||s===ef||s===tf||s===nf||s===rf||s===sf||s===af||s===of||s===lf||s===cf||s===uf||s===df||s===ff||s===hf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===Jd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===ef)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===tf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===nf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===rf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===sf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===af)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===of)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===lf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===cf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===uf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===df)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ff)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===hf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ql||s===pf||s===mf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===ql)return u===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===pf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===mf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===A0||s===gf||s===xf||s===_f)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===ql)return l.COMPRESSED_RED_RGTC1_EXT;if(s===gf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===xf)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===_f)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===da?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}class qw extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class li extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kw={type:"move"};class Td{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,u=null;const d=this._targetRay,h=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const T of e.hand.values()){const S=t.getJointPose(T,s),v=this._getHandJoint(m,T);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}const x=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],y=x.position.distanceTo(g.position),M=.02,w=.005;m.inputState.pinching&&y>M+w?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=M-w&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Kw)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new li;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const Zw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qw=`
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

}`;class Jw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,s){if(this.texture===null){const o=new Hn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=s.depthNear||t.depthFar!=s.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new Or({vertexShader:Zw,fragmentShader:Qw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new cc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eb extends ps{constructor(e,t){super();const s=this;let o=null,l=1,u=null,d="local-floor",h=1,m=null,x=null,g=null,y=null,M=null,w=null;const T=new Jw,S=t.getContextAttributes();let v=null,L=null;const D=[],R=[],z=new ut;let F=null;const I=new ui;I.viewport=new qt;const B=new ui;B.viewport=new qt;const P=[I,B],N=new qw;let H=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=D[J];return he===void 0&&(he=new Td,D[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=D[J];return he===void 0&&(he=new Td,D[J]=he),he.getGripSpace()},this.getHand=function(J){let he=D[J];return he===void 0&&(he=new Td,D[J]=he),he.getHandSpace()};function K(J){const he=R.indexOf(J.inputSource);if(he===-1)return;const Se=D[he];Se!==void 0&&(Se.update(J.inputSource,J.frame,m||u),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function se(){o.removeEventListener("select",K),o.removeEventListener("selectstart",K),o.removeEventListener("selectend",K),o.removeEventListener("squeeze",K),o.removeEventListener("squeezestart",K),o.removeEventListener("squeezeend",K),o.removeEventListener("end",se),o.removeEventListener("inputsourceschange",le);for(let J=0;J<D.length;J++){const he=R[J];he!==null&&(R[J]=null,D[J].disconnect(he))}H=null,re=null,T.reset(),e.setRenderTarget(v),M=null,y=null,g=null,o=null,L=null,Pe.stop(),s.isPresenting=!1,e.setPixelRatio(F),e.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(J){m=J},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return g},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(v=e.getRenderTarget(),o.addEventListener("select",K),o.addEventListener("selectstart",K),o.addEventListener("selectend",K),o.addEventListener("squeeze",K),o.addEventListener("squeezestart",K),o.addEventListener("squeezeend",K),o.addEventListener("end",se),o.addEventListener("inputsourceschange",le),S.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(z),o.renderState.layers===void 0){const he={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,he),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new fs(M.framebufferWidth,M.framebufferHeight,{format:Ai,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let he=null,Se=null,xe=null;S.depth&&(xe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=S.stencil?fa:sa,Se=S.stencil?da:ds);const be={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:l};g=new XRWebGLBinding(o,t),y=g.createProjectionLayer(be),o.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),L=new fs(y.textureWidth,y.textureHeight,{format:Ai,type:ar,depthTexture:new H0(y.textureWidth,y.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(h),m=null,u=await o.requestReferenceSpace(d),Pe.setContext(o),Pe.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function le(J){for(let he=0;he<J.removed.length;he++){const Se=J.removed[he],xe=R.indexOf(Se);xe>=0&&(R[xe]=null,D[xe].disconnect(Se))}for(let he=0;he<J.added.length;he++){const Se=J.added[he];let xe=R.indexOf(Se);if(xe===-1){for(let Le=0;Le<D.length;Le++)if(Le>=R.length){R.push(Se),xe=Le;break}else if(R[Le]===null){R[Le]=Se,xe=Le;break}if(xe===-1)break}const be=D[xe];be&&be.connect(Se)}}const Z=new ee,fe=new ee;function V(J,he,Se){Z.setFromMatrixPosition(he.matrixWorld),fe.setFromMatrixPosition(Se.matrixWorld);const xe=Z.distanceTo(fe),be=he.projectionMatrix.elements,Le=Se.projectionMatrix.elements,Qe=be[14]/(be[10]-1),vt=be[14]/(be[10]+1),gt=(be[9]+1)/be[5],Rt=(be[9]-1)/be[5],X=(be[8]-1)/be[0],Gt=(Le[8]+1)/Le[0],dt=Qe*X,ot=Qe*Gt,Ke=xe/(-X+Gt),Et=Ke*-X;if(he.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Et),J.translateZ(Ke),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),be[10]===-1)J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Ge=Qe+Ke,C=vt+Ke,E=dt-Et,Y=ot+(xe-Et),de=gt*vt/C*Ge,ge=Rt*vt/C*Ge;J.projectionMatrix.makePerspective(E,Y,de,ge,Ge,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ue(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let he=J.near,Se=J.far;T.texture!==null&&(T.depthNear>0&&(he=T.depthNear),T.depthFar>0&&(Se=T.depthFar)),N.near=B.near=I.near=he,N.far=B.far=I.far=Se,(H!==N.near||re!==N.far)&&(o.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,re=N.far),I.layers.mask=J.layers.mask|2,B.layers.mask=J.layers.mask|4,N.layers.mask=I.layers.mask|B.layers.mask;const xe=J.parent,be=N.cameras;ue(N,xe);for(let Le=0;Le<be.length;Le++)ue(be[Le],xe);be.length===2?V(N,I,B):N.projectionMatrix.copy(I.projectionMatrix),oe(J,N,xe)};function oe(J,he,Se){Se===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(Se.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=vf*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(y===null&&M===null))return h},this.setFoveation=function(J){h=J,y!==null&&(y.fixedFoveation=J),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=J)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(N)};let k=null;function ie(J,he){if(x=he.getViewerPose(m||u),w=he,x!==null){const Se=x.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let xe=!1;Se.length!==N.cameras.length&&(N.cameras.length=0,xe=!0);for(let Le=0;Le<Se.length;Le++){const Qe=Se[Le];let vt=null;if(M!==null)vt=M.getViewport(Qe);else{const Rt=g.getViewSubImage(y,Qe);vt=Rt.viewport,Le===0&&(e.setRenderTargetTextures(L,Rt.colorTexture,y.ignoreDepthValues?void 0:Rt.depthStencilTexture),e.setRenderTarget(L))}let gt=P[Le];gt===void 0&&(gt=new ui,gt.layers.enable(Le),gt.viewport=new qt,P[Le]=gt),gt.matrix.fromArray(Qe.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Qe.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(vt.x,vt.y,vt.width,vt.height),Le===0&&(N.matrix.copy(gt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),xe===!0&&N.cameras.push(gt)}const be=o.enabledFeatures;if(be&&be.includes("depth-sensing")){const Le=g.getDepthInformation(Se[0]);Le&&Le.isValid&&Le.texture&&T.init(e,Le,o.renderState)}}for(let Se=0;Se<D.length;Se++){const xe=R[Se],be=D[Se];xe!==null&&be!==void 0&&be.update(xe,he,m||u)}k&&k(J,he),he.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:he}),w=null}const Pe=new O0;Pe.setAnimationLoop(ie),this.setAnimationLoop=function(J){k=J},this.dispose=function(){}}}const rs=new Bi,tb=new Xt;function nb(r,e){function t(S,v){S.matrixAutoUpdate===!0&&S.updateMatrix(),v.value.copy(S.matrix)}function s(S,v){v.color.getRGB(S.fogColor.value,U0(r)),v.isFog?(S.fogNear.value=v.near,S.fogFar.value=v.far):v.isFogExp2&&(S.fogDensity.value=v.density)}function o(S,v,L,D,R){v.isMeshBasicMaterial||v.isMeshLambertMaterial?l(S,v):v.isMeshToonMaterial?(l(S,v),g(S,v)):v.isMeshPhongMaterial?(l(S,v),x(S,v)):v.isMeshStandardMaterial?(l(S,v),y(S,v),v.isMeshPhysicalMaterial&&M(S,v,R)):v.isMeshMatcapMaterial?(l(S,v),w(S,v)):v.isMeshDepthMaterial?l(S,v):v.isMeshDistanceMaterial?(l(S,v),T(S,v)):v.isMeshNormalMaterial?l(S,v):v.isLineBasicMaterial?(u(S,v),v.isLineDashedMaterial&&d(S,v)):v.isPointsMaterial?h(S,v,L,D):v.isSpriteMaterial?m(S,v):v.isShadowMaterial?(S.color.value.copy(v.color),S.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function l(S,v){S.opacity.value=v.opacity,v.color&&S.diffuse.value.copy(v.color),v.emissive&&S.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(S.map.value=v.map,t(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.bumpMap&&(S.bumpMap.value=v.bumpMap,t(v.bumpMap,S.bumpMapTransform),S.bumpScale.value=v.bumpScale,v.side===zn&&(S.bumpScale.value*=-1)),v.normalMap&&(S.normalMap.value=v.normalMap,t(v.normalMap,S.normalMapTransform),S.normalScale.value.copy(v.normalScale),v.side===zn&&S.normalScale.value.negate()),v.displacementMap&&(S.displacementMap.value=v.displacementMap,t(v.displacementMap,S.displacementMapTransform),S.displacementScale.value=v.displacementScale,S.displacementBias.value=v.displacementBias),v.emissiveMap&&(S.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,S.emissiveMapTransform)),v.specularMap&&(S.specularMap.value=v.specularMap,t(v.specularMap,S.specularMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest);const L=e.get(v),D=L.envMap,R=L.envMapRotation;D&&(S.envMap.value=D,rs.copy(R),rs.x*=-1,rs.y*=-1,rs.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),S.envMapRotation.value.setFromMatrix4(tb.makeRotationFromEuler(rs)),S.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=v.reflectivity,S.ior.value=v.ior,S.refractionRatio.value=v.refractionRatio),v.lightMap&&(S.lightMap.value=v.lightMap,S.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,S.lightMapTransform)),v.aoMap&&(S.aoMap.value=v.aoMap,S.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,S.aoMapTransform))}function u(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,v.map&&(S.map.value=v.map,t(v.map,S.mapTransform))}function d(S,v){S.dashSize.value=v.dashSize,S.totalSize.value=v.dashSize+v.gapSize,S.scale.value=v.scale}function h(S,v,L,D){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.size.value=v.size*L,S.scale.value=D*.5,v.map&&(S.map.value=v.map,t(v.map,S.uvTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function m(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.rotation.value=v.rotation,v.map&&(S.map.value=v.map,t(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function x(S,v){S.specular.value.copy(v.specular),S.shininess.value=Math.max(v.shininess,1e-4)}function g(S,v){v.gradientMap&&(S.gradientMap.value=v.gradientMap)}function y(S,v){S.metalness.value=v.metalness,v.metalnessMap&&(S.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,S.metalnessMapTransform)),S.roughness.value=v.roughness,v.roughnessMap&&(S.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,S.roughnessMapTransform)),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)}function M(S,v,L){S.ior.value=v.ior,v.sheen>0&&(S.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),S.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(S.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,S.sheenColorMapTransform)),v.sheenRoughnessMap&&(S.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,S.sheenRoughnessMapTransform))),v.clearcoat>0&&(S.clearcoat.value=v.clearcoat,S.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(S.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,S.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(S.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===zn&&S.clearcoatNormalScale.value.negate())),v.dispersion>0&&(S.dispersion.value=v.dispersion),v.iridescence>0&&(S.iridescence.value=v.iridescence,S.iridescenceIOR.value=v.iridescenceIOR,S.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(S.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,S.iridescenceMapTransform)),v.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),v.transmission>0&&(S.transmission.value=v.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),v.transmissionMap&&(S.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,S.transmissionMapTransform)),S.thickness.value=v.thickness,v.thicknessMap&&(S.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=v.attenuationDistance,S.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(S.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(S.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=v.specularIntensity,S.specularColor.value.copy(v.specularColor),v.specularColorMap&&(S.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,S.specularColorMapTransform)),v.specularIntensityMap&&(S.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,S.specularIntensityMapTransform))}function w(S,v){v.matcap&&(S.matcap.value=v.matcap)}function T(S,v){const L=e.get(v).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function ib(r,e,t,s){let o={},l={},u=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,D){const R=D.program;s.uniformBlockBinding(L,R)}function m(L,D){let R=o[L.id];R===void 0&&(w(L),R=x(L),o[L.id]=R,L.addEventListener("dispose",S));const z=D.program;s.updateUBOMapping(L,z);const F=e.render.frame;l[L.id]!==F&&(y(L),l[L.id]=F)}function x(L){const D=g();L.__bindingPointIndex=D;const R=r.createBuffer(),z=L.__size,F=L.usage;return r.bindBuffer(r.UNIFORM_BUFFER,R),r.bufferData(r.UNIFORM_BUFFER,z,F),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,D,R),R}function g(){for(let L=0;L<d;L++)if(u.indexOf(L)===-1)return u.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const D=o[L.id],R=L.uniforms,z=L.__cache;r.bindBuffer(r.UNIFORM_BUFFER,D);for(let F=0,I=R.length;F<I;F++){const B=Array.isArray(R[F])?R[F]:[R[F]];for(let P=0,N=B.length;P<N;P++){const H=B[P];if(M(H,F,P,z)===!0){const re=H.__offset,K=Array.isArray(H.value)?H.value:[H.value];let se=0;for(let le=0;le<K.length;le++){const Z=K[le],fe=T(Z);typeof Z=="number"||typeof Z=="boolean"?(H.__data[0]=Z,r.bufferSubData(r.UNIFORM_BUFFER,re+se,H.__data)):Z.isMatrix3?(H.__data[0]=Z.elements[0],H.__data[1]=Z.elements[1],H.__data[2]=Z.elements[2],H.__data[3]=0,H.__data[4]=Z.elements[3],H.__data[5]=Z.elements[4],H.__data[6]=Z.elements[5],H.__data[7]=0,H.__data[8]=Z.elements[6],H.__data[9]=Z.elements[7],H.__data[10]=Z.elements[8],H.__data[11]=0):(Z.toArray(H.__data,se),se+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,re,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function M(L,D,R,z){const F=L.value,I=D+"_"+R;if(z[I]===void 0)return typeof F=="number"||typeof F=="boolean"?z[I]=F:z[I]=F.clone(),!0;{const B=z[I];if(typeof F=="number"||typeof F=="boolean"){if(B!==F)return z[I]=F,!0}else if(B.equals(F)===!1)return B.copy(F),!0}return!1}function w(L){const D=L.uniforms;let R=0;const z=16;for(let I=0,B=D.length;I<B;I++){const P=Array.isArray(D[I])?D[I]:[D[I]];for(let N=0,H=P.length;N<H;N++){const re=P[N],K=Array.isArray(re.value)?re.value:[re.value];for(let se=0,le=K.length;se<le;se++){const Z=K[se],fe=T(Z),V=R%z,ue=V%fe.boundary,oe=V+ue;R+=ue,oe!==0&&z-oe<fe.storage&&(R+=z-oe),re.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),re.__offset=R,R+=fe.storage}}}const F=R%z;return F>0&&(R+=z-F),L.__size=R,L.__cache={},this}function T(L){const D={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(D.boundary=4,D.storage=4):L.isVector2?(D.boundary=8,D.storage=8):L.isVector3||L.isColor?(D.boundary=16,D.storage=12):L.isVector4?(D.boundary=16,D.storage=16):L.isMatrix3?(D.boundary=48,D.storage=48):L.isMatrix4?(D.boundary=64,D.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),D}function S(L){const D=L.target;D.removeEventListener("dispose",S);const R=u.indexOf(D.__bindingPointIndex);u.splice(R,1),r.deleteBuffer(o[D.id]),delete o[D.id],delete l[D.id]}function v(){for(const L in o)r.deleteBuffer(o[L]);u=[],o={},l={}}return{bind:h,update:m,dispose:v}}class rb{constructor(e={}){const{canvas:t=Xy(),context:s=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=u;const w=new Uint32Array(4),T=new Int32Array(4);let S=null,v=null;const L=[],D=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ci,this.toneMapping=kr,this.toneMappingExposure=1;const R=this;let z=!1,F=0,I=0,B=null,P=-1,N=null;const H=new qt,re=new qt;let K=null;const se=new bt(0);let le=0,Z=t.width,fe=t.height,V=1,ue=null,oe=null;const k=new qt(0,0,Z,fe),ie=new qt(0,0,Z,fe);let Pe=!1;const J=new Gf;let he=!1,Se=!1;const xe=new Xt,be=new Xt,Le=new ee,Qe=new qt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Rt(){return B===null?V:1}let X=s;function Gt(A,O){return t.getContext(A,O)}try{const A={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:x,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lf}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",De,!1),X===null){const O="webgl2";if(X=Gt(O,A),X===null)throw Gt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let dt,ot,Ke,Et,Ge,C,E,Y,de,ge,pe,Oe,Ce,Fe,lt,ve,Ue,Ye,Je,Be,ft,nt,_t,W;function Re(){dt=new cE(X),dt.init(),nt=new $w(X,dt),ot=new iE(X,dt,e,nt),Ke=new Ww(X,dt),ot.reverseDepthBuffer&&y&&Ke.buffers.depth.setReversed(!0),Et=new fE(X),Ge=new Nw,C=new Yw(X,dt,Ke,Ge,ot,nt,Et),E=new sE(R),Y=new lE(R),de=new v1(X),_t=new tE(X,de),ge=new uE(X,de,Et,_t),pe=new pE(X,ge,de,Et),Je=new hE(X,ot,C),ve=new rE(Ge),Oe=new Rw(R,E,Y,dt,ot,_t,ve),Ce=new nb(R,Ge),Fe=new Dw,lt=new Bw(dt),Ye=new eE(R,E,Y,Ke,pe,M,h),Ue=new Gw(R,pe,ot),W=new ib(X,Et,ot,Ke),Be=new nE(X,dt,Et),ft=new dE(X,dt,Et),Et.programs=Oe.programs,R.capabilities=ot,R.extensions=dt,R.properties=Ge,R.renderLists=Fe,R.shadowMap=Ue,R.state=Ke,R.info=Et}Re();const ce=new eb(R,X);this.xr=ce,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const A=dt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=dt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(Z,fe,!1))},this.getSize=function(A){return A.set(Z,fe)},this.setSize=function(A,O,$=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=A,fe=O,t.width=Math.floor(A*V),t.height=Math.floor(O*V),$===!0&&(t.style.width=A+"px",t.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Z*V,fe*V).floor()},this.setDrawingBufferSize=function(A,O,$){Z=A,fe=O,V=$,t.width=Math.floor(A*$),t.height=Math.floor(O*$),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(k)},this.setViewport=function(A,O,$,ne){A.isVector4?k.set(A.x,A.y,A.z,A.w):k.set(A,O,$,ne),Ke.viewport(H.copy(k).multiplyScalar(V).round())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,O,$,ne){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,O,$,ne),Ke.scissor(re.copy(ie).multiplyScalar(V).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(A){Ke.setScissorTest(Pe=A)},this.setOpaqueSort=function(A){ue=A},this.setTransparentSort=function(A){oe=A},this.getClearColor=function(A){return A.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(A=!0,O=!0,$=!0){let ne=0;if(A){let q=!1;if(B!==null){const Ee=B.texture.format;q=Ee===Of||Ee===Bf||Ee===kf}if(q){const Ee=B.texture.type,Me=Ee===ar||Ee===ds||Ee===fo||Ee===da||Ee===If||Ee===Uf,je=Ye.getClearColor(),He=Ye.getClearAlpha(),st=je.r,ct=je.g,$e=je.b;Me?(w[0]=st,w[1]=ct,w[2]=$e,w[3]=He,X.clearBufferuiv(X.COLOR,0,w)):(T[0]=st,T[1]=ct,T[2]=$e,T[3]=He,X.clearBufferiv(X.COLOR,0,T))}else ne|=X.COLOR_BUFFER_BIT}O&&(ne|=X.DEPTH_BUFFER_BIT),$&&(ne|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Fe.dispose(),lt.dispose(),Ge.dispose(),E.dispose(),Y.dispose(),pe.dispose(),_t.dispose(),W.dispose(),Oe.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Oi),ce.removeEventListener("sessionend",di),Kn.stop()};function me(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const A=Et.autoReset,O=Ue.enabled,$=Ue.autoUpdate,ne=Ue.needsUpdate,q=Ue.type;Re(),Et.autoReset=A,Ue.enabled=O,Ue.autoUpdate=$,Ue.needsUpdate=ne,Ue.type=q}function De(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rt(A){const O=A.target;O.removeEventListener("dispose",rt),Lt(O)}function Lt(A){Yt(A),Ge.remove(A)}function Yt(A){const O=Ge.get(A).programs;O!==void 0&&(O.forEach(function($){Oe.releaseProgram($)}),A.isShaderMaterial&&Oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,$,ne,q,Ee){O===null&&(O=vt);const Me=q.isMesh&&q.matrixWorld.determinant()<0,je=xs(A,O,$,ne,q);Ke.setMaterial(ne,Me);let He=$.index,st=1;if(ne.wireframe===!0){if(He=ge.getWireframeAttribute($),He===void 0)return;st=2}const ct=$.drawRange,$e=$.attributes.position;let Tt=ct.start*st,Dt=(ct.start+ct.count)*st;Ee!==null&&(Tt=Math.max(Tt,Ee.start*st),Dt=Math.min(Dt,(Ee.start+Ee.count)*st)),He!==null?(Tt=Math.max(Tt,0),Dt=Math.min(Dt,He.count)):$e!=null&&(Tt=Math.max(Tt,0),Dt=Math.min(Dt,$e.count));const wt=Dt-Tt;if(wt<0||wt===1/0)return;_t.setup(q,ne,je,$,He);let xn,ht=Be;if(He!==null&&(xn=de.get(He),ht=ft,ht.setIndex(xn)),q.isMesh)ne.wireframe===!0?(Ke.setLineWidth(ne.wireframeLinewidth*Rt()),ht.setMode(X.LINES)):ht.setMode(X.TRIANGLES);else if(q.isLine){let Ze=ne.linewidth;Ze===void 0&&(Ze=1),Ke.setLineWidth(Ze*Rt()),q.isLineSegments?ht.setMode(X.LINES):q.isLineLoop?ht.setMode(X.LINE_LOOP):ht.setMode(X.LINE_STRIP)}else q.isPoints?ht.setMode(X.POINTS):q.isSprite&&ht.setMode(X.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ht.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))ht.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ze=q._multiDrawStarts,pi=q._multiDrawCounts,Nt=q._multiDrawCount,_n=He?de.get(He).bytesPerElement:1,mi=Ge.get(ne).currentProgram.getUniforms();for(let tn=0;tn<Nt;tn++)mi.setValue(X,"_gl_DrawID",tn),ht.render(Ze[tn]/_n,pi[tn])}else if(q.isInstancedMesh)ht.renderInstances(Tt,wt,q.count);else if($.isInstancedBufferGeometry){const Ze=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,pi=Math.min($.instanceCount,Ze);ht.renderInstances(Tt,wt,pi)}else ht.render(Tt,wt)};function yt(A,O,$){A.transparent===!0&&A.side===tr&&A.forceSinglePass===!1?(A.side=zn,A.needsUpdate=!0,lr(A,O,$),A.side=sr,A.needsUpdate=!0,lr(A,O,$),A.side=tr):lr(A,O,$)}this.compile=function(A,O,$=null){$===null&&($=A),v=lt.get($),v.init(O),D.push(v),$.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),A!==$&&A.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();const ne=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ee=q.material;if(Ee)if(Array.isArray(Ee))for(let Me=0;Me<Ee.length;Me++){const je=Ee[Me];yt(je,$,q),ne.add(je)}else yt(Ee,$,q),ne.add(Ee)}),D.pop(),v=null,ne},this.compileAsync=function(A,O,$=null){const ne=this.compile(A,O,$);return new Promise(q=>{function Ee(){if(ne.forEach(function(Me){Ge.get(Me).currentProgram.isReady()&&ne.delete(Me)}),ne.size===0){q(A);return}setTimeout(Ee,10)}dt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Kt=null;function ln(A){Kt&&Kt(A)}function Oi(){Kn.stop()}function di(){Kn.start()}const Kn=new O0;Kn.setAnimationLoop(ln),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(A){Kt=A,ce.setAnimationLoop(A),A===null?Kn.stop():Kn.start()},ce.addEventListener("sessionstart",Oi),ce.addEventListener("sessionend",di),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(O),O=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,O,B),v=lt.get(A,D.length),v.init(O),D.push(v),be.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),J.setFromProjectionMatrix(be),Se=this.localClippingEnabled,he=ve.init(this.clippingPlanes,Se),S=Fe.get(A,L.length),S.init(),L.push(S),ce.enabled===!0&&ce.isPresenting===!0){const Ee=R.xr.getDepthSensingMesh();Ee!==null&&Zn(Ee,O,-1/0,R.sortObjects)}Zn(A,O,0,R.sortObjects),S.finish(),R.sortObjects===!0&&S.sort(ue,oe),gt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,gt&&Ye.addToRenderList(S,A),this.info.render.frame++,he===!0&&ve.beginShadows();const $=v.state.shadowsArray;Ue.render($,A,O),he===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=S.opaque,q=S.transmissive;if(v.setupLights(),O.isArrayCamera){const Ee=O.cameras;if(q.length>0)for(let Me=0,je=Ee.length;Me<je;Me++){const He=Ee[Me];fi(ne,q,A,He)}gt&&Ye.render(A);for(let Me=0,je=Ee.length;Me<je;Me++){const He=Ee[Me];Ri(S,A,He,He.viewport)}}else q.length>0&&fi(ne,q,A,O),gt&&Ye.render(A),Ri(S,A,O);B!==null&&(C.updateMultisampleRenderTarget(B),C.updateRenderTargetMipmap(B)),A.isScene===!0&&A.onAfterRender(R,A,O),_t.resetDefaultState(),P=-1,N=null,D.pop(),D.length>0?(v=D[D.length-1],he===!0&&ve.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function Zn(A,O,$,ne){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||J.intersectsSprite(A)){ne&&Qe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);const Me=pe.update(A),je=A.material;je.visible&&S.push(A,Me,je,$,Qe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||J.intersectsObject(A))){const Me=pe.update(A),je=A.material;if(ne&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Qe.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Qe.copy(Me.boundingSphere.center)),Qe.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(je)){const He=Me.groups;for(let st=0,ct=He.length;st<ct;st++){const $e=He[st],Tt=je[$e.materialIndex];Tt&&Tt.visible&&S.push(A,Me,Tt,$,Qe.z,$e)}}else je.visible&&S.push(A,Me,je,$,Qe.z,null)}}const Ee=A.children;for(let Me=0,je=Ee.length;Me<je;Me++)Zn(Ee[Me],O,$,ne)}function Ri(A,O,$,ne){const q=A.opaque,Ee=A.transmissive,Me=A.transparent;v.setupLightsView($),he===!0&&ve.setGlobalState(R.clippingPlanes,$),ne&&Ke.viewport(H.copy(ne)),q.length>0&&hi(q,O,$),Ee.length>0&&hi(Ee,O,$),Me.length>0&&hi(Me,O,$),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function fi(A,O,$,ne){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ne.id]===void 0&&(v.state.transmissionRenderTarget[ne.id]=new fs(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?po:ar,minFilter:us,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));const Ee=v.state.transmissionRenderTarget[ne.id],Me=ne.viewport||H;Ee.setSize(Me.z,Me.w);const je=R.getRenderTarget();R.setRenderTarget(Ee),R.getClearColor(se),le=R.getClearAlpha(),le<1&&R.setClearColor(16777215,.5),R.clear(),gt&&Ye.render($);const He=R.toneMapping;R.toneMapping=kr;const st=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),v.setupLightsView(ne),he===!0&&ve.setGlobalState(R.clippingPlanes,ne),hi(A,$,ne),C.updateMultisampleRenderTarget(Ee),C.updateRenderTargetMipmap(Ee),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let $e=0,Tt=O.length;$e<Tt;$e++){const Dt=O[$e],wt=Dt.object,xn=Dt.geometry,ht=Dt.material,Ze=Dt.group;if(ht.side===tr&&wt.layers.test(ne.layers)){const pi=ht.side;ht.side=zn,ht.needsUpdate=!0,ms(wt,$,ne,xn,ht,Ze),ht.side=pi,ht.needsUpdate=!0,ct=!0}}ct===!0&&(C.updateMultisampleRenderTarget(Ee),C.updateRenderTargetMipmap(Ee))}R.setRenderTarget(je),R.setClearColor(se,le),st!==void 0&&(ne.viewport=st),R.toneMapping=He}function hi(A,O,$){const ne=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Ee=A.length;q<Ee;q++){const Me=A[q],je=Me.object,He=Me.geometry,st=ne===null?Me.material:ne,ct=Me.group;je.layers.test($.layers)&&ms(je,O,$,He,st,ct)}}function ms(A,O,$,ne,q,Ee){A.onBeforeRender(R,O,$,ne,q,Ee),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(R,O,$,ne,A,Ee),q.transparent===!0&&q.side===tr&&q.forceSinglePass===!1?(q.side=zn,q.needsUpdate=!0,R.renderBufferDirect($,O,ne,q,A,Ee),q.side=sr,q.needsUpdate=!0,R.renderBufferDirect($,O,ne,q,A,Ee),q.side=tr):R.renderBufferDirect($,O,ne,q,A,Ee),A.onAfterRender(R,O,$,ne,q,Ee)}function lr(A,O,$){O.isScene!==!0&&(O=vt);const ne=Ge.get(A),q=v.state.lights,Ee=v.state.shadowsArray,Me=q.state.version,je=Oe.getParameters(A,q.state,Ee,O,$),He=Oe.getProgramCacheKey(je);let st=ne.programs;ne.environment=A.isMeshStandardMaterial?O.environment:null,ne.fog=O.fog,ne.envMap=(A.isMeshStandardMaterial?Y:E).get(A.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,st===void 0&&(A.addEventListener("dispose",rt),st=new Map,ne.programs=st);let ct=st.get(He);if(ct!==void 0){if(ne.currentProgram===ct&&ne.lightsStateVersion===Me)return Qn(A,je),ct}else je.uniforms=Oe.getUniforms(A),A.onBeforeCompile(je,R),ct=Oe.acquireProgram(je,He),st.set(He,ct),ne.uniforms=je.uniforms;const $e=ne.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&($e.clippingPlanes=ve.uniform),Qn(A,je),ne.needsLights=ga(A),ne.lightsStateVersion=Me,ne.needsLights&&($e.ambientLightColor.value=q.state.ambient,$e.lightProbe.value=q.state.probe,$e.directionalLights.value=q.state.directional,$e.directionalLightShadows.value=q.state.directionalShadow,$e.spotLights.value=q.state.spot,$e.spotLightShadows.value=q.state.spotShadow,$e.rectAreaLights.value=q.state.rectArea,$e.ltc_1.value=q.state.rectAreaLTC1,$e.ltc_2.value=q.state.rectAreaLTC2,$e.pointLights.value=q.state.point,$e.pointLightShadows.value=q.state.pointShadow,$e.hemisphereLights.value=q.state.hemi,$e.directionalShadowMap.value=q.state.directionalShadowMap,$e.directionalShadowMatrix.value=q.state.directionalShadowMatrix,$e.spotShadowMap.value=q.state.spotShadowMap,$e.spotLightMatrix.value=q.state.spotLightMatrix,$e.spotLightMap.value=q.state.spotLightMap,$e.pointShadowMap.value=q.state.pointShadowMap,$e.pointShadowMatrix.value=q.state.pointShadowMatrix),ne.currentProgram=ct,ne.uniformsList=null,ct}function gs(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=Zl.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Qn(A,O){const $=Ge.get(A);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function xs(A,O,$,ne,q){O.isScene!==!0&&(O=vt),C.resetTextureUnits();const Ee=O.fog,Me=ne.isMeshStandardMaterial?O.environment:null,je=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:pa,He=(ne.isMeshStandardMaterial?Y:E).get(ne.envMap||Me),st=ne.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ct=!!$.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),$e=!!$.morphAttributes.position,Tt=!!$.morphAttributes.normal,Dt=!!$.morphAttributes.color;let wt=kr;ne.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(wt=R.toneMapping);const xn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ht=xn!==void 0?xn.length:0,Ze=Ge.get(ne),pi=v.state.lights;if(he===!0&&(Se===!0||A!==N)){const An=A===N&&ne.id===P;ve.setState(ne,A,An)}let Nt=!1;ne.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==pi.state.version||Ze.outputColorSpace!==je||q.isBatchedMesh&&Ze.batching===!1||!q.isBatchedMesh&&Ze.batching===!0||q.isBatchedMesh&&Ze.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ze.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ze.instancing===!1||!q.isInstancedMesh&&Ze.instancing===!0||q.isSkinnedMesh&&Ze.skinning===!1||!q.isSkinnedMesh&&Ze.skinning===!0||q.isInstancedMesh&&Ze.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ze.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ze.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ze.instancingMorph===!1&&q.morphTexture!==null||Ze.envMap!==He||ne.fog===!0&&Ze.fog!==Ee||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ve.numPlanes||Ze.numIntersection!==ve.numIntersection)||Ze.vertexAlphas!==st||Ze.vertexTangents!==ct||Ze.morphTargets!==$e||Ze.morphNormals!==Tt||Ze.morphColors!==Dt||Ze.toneMapping!==wt||Ze.morphTargetsCount!==ht)&&(Nt=!0):(Nt=!0,Ze.__version=ne.version);let _n=Ze.currentProgram;Nt===!0&&(_n=lr(ne,O,q));let mi=!1,tn=!1,Ni=!1;const Bt=_n.getUniforms(),Jn=Ze.uniforms;if(Ke.useProgram(_n.program)&&(mi=!0,tn=!0,Ni=!0),ne.id!==P&&(P=ne.id,tn=!0),mi||N!==A){Ke.buffers.depth.getReversed()?(xe.copy(A.projectionMatrix),$y(xe),qy(xe),Bt.setValue(X,"projectionMatrix",xe)):Bt.setValue(X,"projectionMatrix",A.projectionMatrix),Bt.setValue(X,"viewMatrix",A.matrixWorldInverse);const ei=Bt.map.cameraPosition;ei!==void 0&&ei.setValue(X,Le.setFromMatrixPosition(A.matrixWorld)),ot.logarithmicDepthBuffer&&Bt.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Bt.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),N!==A&&(N=A,tn=!0,Ni=!0)}if(q.isSkinnedMesh){Bt.setOptional(X,q,"bindMatrix"),Bt.setOptional(X,q,"bindMatrixInverse");const An=q.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Bt.setValue(X,"boneTexture",An.boneTexture,C))}q.isBatchedMesh&&(Bt.setOptional(X,q,"batchingTexture"),Bt.setValue(X,"batchingTexture",q._matricesTexture,C),Bt.setOptional(X,q,"batchingIdTexture"),Bt.setValue(X,"batchingIdTexture",q._indirectTexture,C),Bt.setOptional(X,q,"batchingColorTexture"),q._colorsTexture!==null&&Bt.setValue(X,"batchingColorTexture",q._colorsTexture,C));const zi=$.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&Je.update(q,$,_n),(tn||Ze.receiveShadow!==q.receiveShadow)&&(Ze.receiveShadow=q.receiveShadow,Bt.setValue(X,"receiveShadow",q.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Jn.envMap.value=He,Jn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&O.environment!==null&&(Jn.envMapIntensity.value=O.environmentIntensity),tn&&(Bt.setValue(X,"toneMappingExposure",R.toneMappingExposure),Ze.needsLights&&zr(Jn,Ni),Ee&&ne.fog===!0&&Ce.refreshFogUniforms(Jn,Ee),Ce.refreshMaterialUniforms(Jn,ne,V,fe,v.state.transmissionRenderTarget[A.id]),Zl.upload(X,gs(Ze),Jn,C)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Zl.upload(X,gs(Ze),Jn,C),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Bt.setValue(X,"center",q.center),Bt.setValue(X,"modelViewMatrix",q.modelViewMatrix),Bt.setValue(X,"normalMatrix",q.normalMatrix),Bt.setValue(X,"modelMatrix",q.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const An=ne.uniformsGroups;for(let ei=0,Pn=An.length;ei<Pn;ei++){const _o=An[ei];W.update(_o,_n),W.bind(_o,_n)}}return _n}function zr(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function ga(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,O,$){Ge.get(A.texture).__webglTexture=O,Ge.get(A.depthTexture).__webglTexture=$;const ne=Ge.get(A);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=$===void 0,ne.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){const $=Ge.get(A);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,$=0){B=A,F=O,I=$;let ne=!0,q=null,Ee=!1,Me=!1;if(A){const He=Ge.get(A);if(He.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(X.FRAMEBUFFER,null),ne=!1;else if(He.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(He.__hasExternalTextures)C.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const $e=A.depthTexture;if(He.__boundDepthTexture!==$e){if($e!==null&&Ge.has($e)&&(A.width!==$e.image.width||A.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const st=A.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Me=!0);const ct=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ct[O])?q=ct[O][$]:q=ct[O],Ee=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?q=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(ct)?q=ct[$]:q=ct,H.copy(A.viewport),re.copy(A.scissor),K=A.scissorTest}else H.copy(k).multiplyScalar(V).floor(),re.copy(ie).multiplyScalar(V).floor(),K=Pe;if(Ke.bindFramebuffer(X.FRAMEBUFFER,q)&&ne&&Ke.drawBuffers(A,q),Ke.viewport(H),Ke.scissor(re),Ke.setScissorTest(K),Ee){const He=Ge.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+O,He.__webglTexture,$)}else if(Me){const He=Ge.get(A.texture),st=O||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,He.__webglTexture,$||0,st)}P=-1},this.readRenderTargetPixels=function(A,O,$,ne,q,Ee,Me){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(je=je[Me]),je){Ke.bindFramebuffer(X.FRAMEBUFFER,je);try{const He=A.texture,st=He.format,ct=He.type;if(!ot.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-ne&&$>=0&&$<=A.height-q&&X.readPixels(O,$,ne,q,nt.convert(st),nt.convert(ct),Ee)}finally{const He=B!==null?Ge.get(B).__webglFramebuffer:null;Ke.bindFramebuffer(X.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,O,$,ne,q,Ee,Me){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(je=je[Me]),je){const He=A.texture,st=He.format,ct=He.type;if(!ot.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=A.width-ne&&$>=0&&$<=A.height-q){Ke.bindFramebuffer(X.FRAMEBUFFER,je);const $e=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,$e),X.bufferData(X.PIXEL_PACK_BUFFER,Ee.byteLength,X.STREAM_READ),X.readPixels(O,$,ne,q,nt.convert(st),nt.convert(ct),0);const Tt=B!==null?Ge.get(B).__webglFramebuffer:null;Ke.bindFramebuffer(X.FRAMEBUFFER,Tt);const Dt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Yy(X,Dt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,$e),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ee),X.deleteBuffer($e),X.deleteSync(Dt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,O=null,$=0){A.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,A=arguments[1]);const ne=Math.pow(2,-$),q=Math.floor(A.image.width*ne),Ee=Math.floor(A.image.height*ne),Me=O!==null?O.x:0,je=O!==null?O.y:0;C.setTexture2D(A,0),X.copyTexSubImage2D(X.TEXTURE_2D,$,0,0,Me,je,q,Ee),Ke.unbindTexture()},this.copyTextureToTexture=function(A,O,$=null,ne=null,q=0){A.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,A=arguments[1],O=arguments[2],q=arguments[3]||0,$=null);let Ee,Me,je,He,st,ct,$e,Tt,Dt;const wt=A.isCompressedTexture?A.mipmaps[q]:A.image;$!==null?(Ee=$.max.x-$.min.x,Me=$.max.y-$.min.y,je=$.isBox3?$.max.z-$.min.z:1,He=$.min.x,st=$.min.y,ct=$.isBox3?$.min.z:0):(Ee=wt.width,Me=wt.height,je=wt.depth||1,He=0,st=0,ct=0),ne!==null?($e=ne.x,Tt=ne.y,Dt=ne.z):($e=0,Tt=0,Dt=0);const xn=nt.convert(O.format),ht=nt.convert(O.type);let Ze;O.isData3DTexture?(C.setTexture3D(O,0),Ze=X.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),Ze=X.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),Ze=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,O.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,O.unpackAlignment);const pi=X.getParameter(X.UNPACK_ROW_LENGTH),Nt=X.getParameter(X.UNPACK_IMAGE_HEIGHT),_n=X.getParameter(X.UNPACK_SKIP_PIXELS),mi=X.getParameter(X.UNPACK_SKIP_ROWS),tn=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,wt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,wt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,He),X.pixelStorei(X.UNPACK_SKIP_ROWS,st),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ct);const Ni=A.isDataArrayTexture||A.isData3DTexture,Bt=O.isDataArrayTexture||O.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Jn=Ge.get(A),zi=Ge.get(O),An=Ge.get(Jn.__renderTarget),ei=Ge.get(zi.__renderTarget);Ke.bindFramebuffer(X.READ_FRAMEBUFFER,An.__webglFramebuffer),Ke.bindFramebuffer(X.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let Pn=0;Pn<je;Pn++)Ni&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,q,ct+Pn),A.isDepthTexture?(Bt&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(O).__webglTexture,q,Dt+Pn),X.blitFramebuffer(He,st,Ee,Me,$e,Tt,Ee,Me,X.DEPTH_BUFFER_BIT,X.NEAREST)):Bt?X.copyTexSubImage3D(Ze,q,$e,Tt,Dt+Pn,He,st,Ee,Me):X.copyTexSubImage2D(Ze,q,$e,Tt,Dt+Pn,He,st,Ee,Me);Ke.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Bt?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(Ze,q,$e,Tt,Dt,Ee,Me,je,xn,ht,wt.data):O.isCompressedArrayTexture?X.compressedTexSubImage3D(Ze,q,$e,Tt,Dt,Ee,Me,je,xn,wt.data):X.texSubImage3D(Ze,q,$e,Tt,Dt,Ee,Me,je,xn,ht,wt):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,q,$e,Tt,Ee,Me,xn,ht,wt.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,q,$e,Tt,wt.width,wt.height,xn,wt.data):X.texSubImage2D(X.TEXTURE_2D,q,$e,Tt,Ee,Me,xn,ht,wt);X.pixelStorei(X.UNPACK_ROW_LENGTH,pi),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Nt),X.pixelStorei(X.UNPACK_SKIP_PIXELS,_n),X.pixelStorei(X.UNPACK_SKIP_ROWS,mi),X.pixelStorei(X.UNPACK_SKIP_IMAGES,tn),q===0&&O.generateMipmaps&&X.generateMipmap(Ze),Ke.unbindTexture()},this.copyTextureToTexture3D=function(A,O,$=null,ne=null,q=0){return A.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,ne=arguments[1]||null,A=arguments[2],O=arguments[3],q=arguments[4]||0),ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,O,$,ne,q)},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),Ke.unbindTexture()},this.resetState=function(){F=0,I=0,B=null,Ke.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}class sb extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class bi extends or{constructor(e=1,t=1,s=1,o=32,l=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:s,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h};const m=this;o=Math.floor(o),l=Math.floor(l);const x=[],g=[],y=[],M=[];let w=0;const T=[],S=s/2;let v=0;L(),u===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(x),this.setAttribute("position",new qn(g,3)),this.setAttribute("normal",new qn(y,3)),this.setAttribute("uv",new qn(M,2));function L(){const R=new ee,z=new ee;let F=0;const I=(t-e)/s;for(let B=0;B<=l;B++){const P=[],N=B/l,H=N*(t-e)+e;for(let re=0;re<=o;re++){const K=re/o,se=K*h+d,le=Math.sin(se),Z=Math.cos(se);z.x=H*le,z.y=-N*s+S,z.z=H*Z,g.push(z.x,z.y,z.z),R.set(le,I,Z).normalize(),y.push(R.x,R.y,R.z),M.push(K,1-N),P.push(w++)}T.push(P)}for(let B=0;B<o;B++)for(let P=0;P<l;P++){const N=T[P][B],H=T[P+1][B],re=T[P+1][B+1],K=T[P][B+1];(e>0||P!==0)&&(x.push(N,H,K),F+=3),(t>0||P!==l-1)&&(x.push(H,re,K),F+=3)}m.addGroup(v,F,0),v+=F}function D(R){const z=w,F=new ut,I=new ee;let B=0;const P=R===!0?e:t,N=R===!0?1:-1;for(let re=1;re<=o;re++)g.push(0,S*N,0),y.push(0,N,0),M.push(.5,.5),w++;const H=w;for(let re=0;re<=o;re++){const se=re/o*h+d,le=Math.cos(se),Z=Math.sin(se);I.x=P*Z,I.y=S*N,I.z=P*le,g.push(I.x,I.y,I.z),y.push(0,N,0),F.x=le*.5+.5,F.y=Z*.5*N+.5,M.push(F.x,F.y),w++}for(let re=0;re<o;re++){const K=z+re,se=H+re;R===!0?x.push(se,se+1,K):x.push(se+1,se,K),B+=3}m.addGroup(v,B,R===!0?1:2),v+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lo extends bi{constructor(e=1,t=1,s=32,o=1,l=!1,u=0,d=Math.PI*2){super(0,e,t,s,o,l,u,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:s,heightSegments:o,openEnded:l,thetaStart:u,thetaLength:d}}static fromJSON(e){return new lo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls extends or{constructor(e=1,t=.4,s=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:s,tubularSegments:o,arc:l},s=Math.floor(s),o=Math.floor(o);const u=[],d=[],h=[],m=[],x=new ee,g=new ee,y=new ee;for(let M=0;M<=s;M++)for(let w=0;w<=o;w++){const T=w/o*l,S=M/s*Math.PI*2;g.x=(e+t*Math.cos(S))*Math.cos(T),g.y=(e+t*Math.cos(S))*Math.sin(T),g.z=t*Math.sin(S),d.push(g.x,g.y,g.z),x.x=e*Math.cos(T),x.y=e*Math.sin(T),y.subVectors(g,x).normalize(),h.push(y.x,y.y,y.z),m.push(w/o),m.push(M/s)}for(let M=1;M<=s;M++)for(let w=1;w<=o;w++){const T=(o+1)*M+w-1,S=(o+1)*(M-1)+w-1,v=(o+1)*(M-1)+w,L=(o+1)*M+w;u.push(T,S,L),u.push(S,v,L)}this.setIndex(u),this.setAttribute("position",new qn(d,3)),this.setAttribute("normal",new qn(h,3)),this.setAttribute("uv",new qn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class en extends xo{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=C0,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ab extends en{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Wf extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ob extends Wf{constructor(e,t,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ad=new Xt,Dg=new ee,Lg=new ee;class lb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gf,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,s=this.matrix;Dg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dg),Lg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lg),t.updateMatrixWorld(),Ad.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ad),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Ad)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class cb extends lb{constructor(){super(new z0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fg extends Wf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new cb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ub extends Wf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ig=new Xt;class db{constructor(e,t,s=0,o=1/0){this.ray=new Hf(e,t),this.near=s,this.far=o,this.camera=null,this.layers=new Vf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ig.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ig),this}intersectObject(e,t=!0,s=[]){return Sf(e,this,s,t),s.sort(Ug),s}intersectObjects(e,t=!0,s=[]){for(let o=0,l=e.length;o<l;o++)Sf(e[o],this,s,t);return s.sort(Ug),s}}function Ug(r,e){return r.distance-e.distance}function Sf(r,e,t,s){let o=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(o=!1),o===!0&&s===!0){const l=r.children;for(let u=0,d=l.length;u<d;u++)Sf(l[u],e,t,!0)}}class kg{constructor(e=1,t=0,s=0){return this.radius=e,this.phi=t,this.theta=s,this}set(e,t,s){return this.radius=e,this.phi=t,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,s){return this.radius=Math.sqrt(e*e+t*t+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Tn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class fb extends ps{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lf);const Bg={type:"change"},Xf={type:"start"},X0={type:"end"},jl=new Hf,Og=new Fr,hb=Math.cos(70*Wy.DEG2RAD),sn=new ee,On=2*Math.PI,kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cd=1e-6;class pb extends fb{constructor(e,t=null){super(e,t),this.state=kt.NONE,this.enabled=!0,this.target=new ee,this.cursor=new ee,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ia.ROTATE,MIDDLE:ia.DOLLY,RIGHT:ia.PAN},this.touches={ONE:ta.ROTATE,TWO:ta.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ee,this._lastQuaternion=new hs,this._lastTargetPosition=new ee,this._quat=new hs().setFromUnitVectors(e.up,new ee(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kg,this._sphericalDelta=new kg,this._scale=1,this._panOffset=new ee,this._rotateStart=new ut,this._rotateEnd=new ut,this._rotateDelta=new ut,this._panStart=new ut,this._panEnd=new ut,this._panDelta=new ut,this._dollyStart=new ut,this._dollyEnd=new ut,this._dollyDelta=new ut,this._dollyDirection=new ee,this._mouse=new ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gb.bind(this),this._onPointerDown=mb.bind(this),this._onPointerUp=xb.bind(this),this._onContextMenu=wb.bind(this),this._onMouseWheel=yb.bind(this),this._onKeyDown=Sb.bind(this),this._onTouchStart=Mb.bind(this),this._onTouchMove=Eb.bind(this),this._onMouseDown=_b.bind(this),this._onMouseMove=vb.bind(this),this._interceptControlDown=bb.bind(this),this._interceptControlUp=Tb.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bg),this.update(),this.state=kt.NONE}update(e=null){const t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(s)&&isFinite(o)&&(s<-Math.PI?s+=On:s>Math.PI&&(s-=On),o<-Math.PI?o+=On:o>Math.PI&&(o-=On),s<=o?this._spherical.theta=Math.max(s,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+o)/2?Math.max(s,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=sn.length();u=this._clampDistance(d*this._scale);const h=d-u;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new ee(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const m=new ee(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),u=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(jl.origin.copy(this.object.position),jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jl.direction))<hb?this.object.lookAt(this.target):(Og.setFromNormalAndCoplanarPoint(this.object.up,this.target),jl.intersectPlane(Og,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Cd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cd||this._lastTargetPosition.distanceToSquared(this.target)>Cd?(this.dispatchEvent(Bg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){const s=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;sn.copy(o).sub(this.target);let l=sn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/s.clientHeight,this.object.matrix),this._panUp(2*t*l/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),o=e-s.left,l=t-s.top,u=s.width,d=s.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(s,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(s,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(s*s+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),o=.5*(e.pageX+s.x),l=.5*(e.pageY+s.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(s,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(s*s+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ut,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function mb(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function gb(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function xb(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(X0),this.state=kt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function _b(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ia.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=kt.DOLLY;break;case ia.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=kt.ROTATE}break;case ia.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=kt.PAN}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(Xf)}function vb(r){switch(this.state){case kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function yb(r){this.enabled===!1||this.enableZoom===!1||this.state!==kt.NONE||(r.preventDefault(),this.dispatchEvent(Xf),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(X0))}function Sb(r){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(r)}function Mb(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case ta.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=kt.TOUCH_ROTATE;break;case ta.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=kt.TOUCH_PAN;break;default:this.state=kt.NONE}break;case 2:switch(this.touches.TWO){case ta.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=kt.TOUCH_DOLLY_PAN;break;case ta.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=kt.TOUCH_DOLLY_ROTATE;break;default:this.state=kt.NONE}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(Xf)}function Eb(r){switch(this._trackPointer(r),this.state){case kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=kt.NONE}}function wb(r){this.enabled!==!1&&r.preventDefault()}function bb(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tb(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ic=16,zg=[{x:0,y:.23,z:0,rotX:.02,rotZ:-.02,phase:0},{x:-.34,y:.23,z:.22,rotX:-.03,rotZ:.04,phase:.4},{x:.35,y:.23,z:.2,rotX:.04,rotZ:.02,phase:.8},{x:-.28,y:.23,z:-.3,rotX:-.02,rotZ:-.03,phase:1.2},{x:.3,y:.23,z:-.28,rotX:.03,rotZ:-.04,phase:1.6},{x:-.18,y:.31,z:.14,rotX:.06,rotZ:-.05,phase:2},{x:.2,y:.31,z:.1,rotX:-.05,rotZ:.06,phase:2.4},{x:-.14,y:.31,z:-.2,rotX:.04,rotZ:.05,phase:2.8},{x:.18,y:.31,z:-.18,rotX:-.06,rotZ:-.04,phase:3.2},{x:.02,y:.4,z:.02,rotX:-.04,rotZ:.05,phase:3.6},{x:-.26,y:.42,z:-.04,rotX:.09,rotZ:-.08,phase:4},{x:.26,y:.42,z:-.02,rotX:-.08,rotZ:.07,phase:4.4},{x:0,y:.43,z:.26,rotX:.1,rotZ:.03,phase:4.8},{x:-.14,y:.52,z:-.1,rotX:-.07,rotZ:-.08,phase:5.2},{x:.16,y:.53,z:.08,rotX:.08,rotZ:.09,phase:5.6},{x:0,y:.62,z:0,rotX:.02,rotZ:-.02,phase:6}],io={unset:3890175,"on-track":12120683,caution:16767053,over:16739146},Hg=new ee(3.6,3.05,5.1),Vg=new ee(0,.78,0);function Ab(r){const e=Math.max(0,Math.min(100,Number.isFinite(r)?r:0));return e<=0?0:Math.min(ic,Math.max(1,Math.round(e/100*ic)))}function Cb(r,e={}){const t=new rb({canvas:r,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=p0,t.toneMapping=g0,t.toneMappingExposure=1.06;const s=new sb,o=Math.max(r.clientWidth||320,1),l=Math.max(r.clientHeight||280,1);t.setSize(o,l,!1);const u=new ui(38,o/l,.1,40);u.position.copy(Hg);const d=new pb(u,r);d.target.copy(Vg),d.enableDamping=!0,d.dampingFactor=.08,d.enablePan=!1,d.minDistance=4,d.maxDistance=9.2,d.minPolarAngle=Math.PI*.18,d.maxPolarAngle=Math.PI*.46,d.update();const h=new ub(16775662,.85);s.add(h);const m=new ob(16776695,15063748,.7);s.add(m);const x=new Fg(16774885,1.45);x.position.set(4.5,7.2,5),x.castShadow=!0,x.shadow.mapSize.set(1024,1024),x.shadow.camera.near=1.5,x.shadow.camera.far=18,x.shadow.camera.left=-4,x.shadow.camera.right=4,x.shadow.camera.top=4,x.shadow.camera.bottom=-4,x.shadow.bias=-5e-4,s.add(x);const g=new Fg(13096959,.65);g.position.set(-4.5,4,-3.5),s.add(g);const y=new li;s.add(y);const M=new en({color:15853783,roughness:.82,metalness:.04}),w=new Mt(new bn(6.2,.24,4.2),M);w.position.set(0,-.12,0),w.receiveShadow=!0,y.add(w);const T=new en({color:1579035,roughness:.7,metalness:.05}),S=new Mt(new bn(5.32,.036,3.36),T);S.position.set(0,.018,0),S.receiveShadow=!0,y.add(S);const v=new en({color:16513265,roughness:.88,metalness:.02}),L=new Mt(new bn(5.2,.045,3.24),v);L.position.set(0,.024,0),L.receiveShadow=!0,y.add(L);const D=new li;D.position.set(-1.68,.046,-.45),D.rotation.y=.22,y.add(D);const R=new en({color:16645110,roughness:.9}),z=new Mt(new bn(1.08,.13,1.42),R);z.position.set(.02,.085,0),z.castShadow=!0,z.receiveShadow=!0,D.add(z);const F=new en({color:16767053,roughness:.55,metalness:.05}),I=new Mt(new bn(1.14,.036,1.48),F);I.position.set(0,.165,0),I.castShadow=!0,I.receiveShadow=!0,D.add(I);const B=new Mt(new bn(1.14,.036,1.48),F);B.position.set(0,.018,0),B.receiveShadow=!0,D.add(B);const P=new en({color:1579035,roughness:.65}),N=new Mt(new bn(.11,.185,1.49),P);N.position.set(-.54,.092,0),N.castShadow=!0,D.add(N);const H=new en({color:16739146,roughness:.6}),re=new Mt(new bn(.11,.018,.34),H);re.position.set(.18,.186,.68),D.add(re);const K=new li;K.position.set(-1.38,.102,.88),K.rotation.y=-.36,y.add(K);const se=new en({color:3890175,roughness:.45,metalness:.1}),le=new Mt(new bi(.055,.055,1.24,6),se);le.rotation.z=Math.PI/2,le.castShadow=!0,K.add(le);const Z=new en({color:15067115,roughness:.3,metalness:.75}),fe=new Mt(new bi(.058,.058,.12,16),Z);fe.rotation.z=Math.PI/2,fe.position.x=-.68,K.add(fe);const V=new en({color:16739146,roughness:.7}),ue=new Mt(new bi(.054,.054,.11,16),V);ue.rotation.z=Math.PI/2,ue.position.x=-.79,K.add(ue);const oe=new en({color:15979957,roughness:.75}),k=new Mt(new lo(.055,.18,6),oe);k.rotation.z=-Math.PI/2,k.position.x=.71,k.castShadow=!0,K.add(k);const ie=new en({color:1579035,roughness:.5}),Pe=new Mt(new lo(.02,.065,6),ie);Pe.rotation.z=-Math.PI/2,Pe.position.x=.8,K.add(Pe);const J=new li;J.position.set(1.74,.046,-.52),J.rotation.y=-.18,y.add(J);const he=new en({color:12120683,roughness:.75}),Se=new Mt(new bn(.76,.085,.76),he);Se.position.y=.042,Se.castShadow=!0,Se.receiveShadow=!0,J.add(Se);const xe=new Mt(new bn(.46,.014,.06),P);xe.position.set(-.04,.088,-.12),J.add(xe);const be=new li;be.position.set(.18,.046,.06),s.add(be);const Le=[],Qe=new en({color:1579035,roughness:.45,metalness:.25}),vt=new Mt(new bi(.92,.98,.14,40),Qe);vt.position.y=.07,vt.castShadow=!0,vt.receiveShadow=!0,be.add(vt),Le.push(vt);const gt=new en({color:16096779,roughness:.3,metalness:.7,emissive:7877903,emissiveIntensity:.08}),Rt=new Mt(new bi(.84,.87,.05,40),gt);Rt.position.y=.155,Rt.receiveShadow=!0,be.add(Rt);const X=new ab({color:15267071,roughness:.12,metalness:.08,clearcoat:1,clearcoatRoughness:.1,transparent:!0,opacity:.26,depthWrite:!1,side:sr}),Gt=new Mt(new bi(.84,.84,1.56,40,1,!0),X);Gt.position.y=.96,be.add(Gt),Le.push(Gt);const dt=new Mt(new ls(.835,.048,16,44),Qe);dt.rotation.x=Math.PI/2,dt.position.y=1.74,dt.castShadow=!0,be.add(dt);const ot=new li;ot.position.y=1.81,be.add(ot);const Ke=new en({color:16767053,roughness:.34,metalness:.55,emissive:14251782,emissiveIntensity:.1}),Et=new Mt(new bi(.75,.78,.14,36),Ke);Et.castShadow=!0,ot.add(Et),Le.push(Et);const Ge=new Mt(new bn(.44,.032,.08),Qe);Ge.position.y=.075,ot.add(Ge);const C=new li;C.position.y=1.98,C.visible=!1,be.add(C);const E=new en({color:16767053,roughness:.22,metalness:.8,emissive:16498468,emissiveIntensity:.45}),Y=new Mt(new ls(.36,.045,12,32),E);Y.rotation.x=Math.PI/2,C.add(Y);for(let A=0;A<5;A+=1){const O=A/5*Math.PI*2,$=new Mt(new lo(.08,.2,4),E);$.position.set(Math.cos(O)*.36,.1,Math.sin(O)*.36),C.add($)}const de=new nc({color:16767053,transparent:!0,opacity:.55}),ge=new Mt(new ls(.72,.032,12,40),de);ge.rotation.x=Math.PI/2,ge.position.y=-.05,C.add(ge);const pe=new li;be.add(pe);const Oe=new bi(.23,.23,.064,24),Ce=new en({color:16767053,roughness:.24,metalness:.78,emissive:14251782,emissiveIntensity:.14}),Fe=[];for(let A=0;A<ic;A+=1){const O=zg[A],$=new Mt(Oe,Ce);$.position.set(O.x,O.y,O.z),$.rotation.set(O.rotX,0,O.rotZ),$.castShadow=!0,$.receiveShadow=!0,$.visible=!1,pe.add($),Fe.push($),Le.push($)}const lt=new en({color:io["on-track"],roughness:.35,metalness:.25,emissive:io["on-track"],emissiveIntensity:.35}),ve=new Mt(new ls(1.16,.052,16,48),lt);ve.rotation.x=Math.PI/2,ve.position.y=.24,be.add(ve);const Ue=new nc({color:16767053,transparent:!0,opacity:0}),Ye=new Mt(new ls(1.06,.036,12,48),Ue);Ye.rotation.x=Math.PI/2,Ye.position.y=.14,Ye.visible=!1,be.add(Ye);let Je=0,Be=0,ft=new bt(io["on-track"]),nt=!1,_t=0,W=0,Re=0,ce=0,me=-1,Ne=0,De=0,rt=performance.now(),Lt=!1;const Yt=new db,yt=new ut(-99,-99);let Kt=null;function ln(A){var O;nt!==A&&(nt=A,r.style.cursor=A?"pointer":"grab",(O=e.onHoverChange)==null||O.call(e,A))}function Oi(A){const O=r.getBoundingClientRect();O.width<=0||O.height<=0||(yt.x=(A.clientX-O.left)/O.width*2-1,yt.y=-((A.clientY-O.top)/O.height)*2+1)}function di(){return Yt.setFromCamera(yt,u),Yt.intersectObjects(Le,!1).length>0}function Kn(A){Oi(A),ln(di())}function Zn(){yt.set(-99,-99),Kt=null,ln(!1)}function Ri(A){Kt={x:A.clientX,y:A.clientY}}function fi(A,O){_t=Math.max(_t,O),Re=Math.max(Re,A)}function hi(A){var ne;if(!Kt)return;const O=A.clientX-Kt.x,$=A.clientY-Kt.y;Kt=null,!(Math.hypot(O,$)>6)&&(Oi(A),di()&&(fi(5.2,2.4),(ne=e.onVaultClick)==null||ne.call(e)))}r.style.cursor="grab",r.addEventListener("pointermove",Kn),r.addEventListener("pointerleave",Zn),r.addEventListener("pointerdown",Ri),r.addEventListener("pointerup",hi);function ms(A){const O=Math.max(0,Math.min(100,Number.isFinite(A.progressPercent)?A.progressPercent:0));Je=O,Be=Ab(O);for(let $=0;$<ic;$+=1)Fe[$].visible=$<Be;C.visible=O>=100,ft.setHex(io[A.budgetStatus]??io.unset)}function lr(A){A==="in"?(ce=1,fi(4.4,2.6),Ue.color.setHex(16767053),me=0,Ye.visible=!0):(_t=Math.max(_t,1.4),Ue.color.setHex(16739146),me=0,Ye.visible=!0)}function gs(){ce=.85,fi(7.2,2.8)}function Qn(){u.position.copy(Hg),d.target.copy(Vg),d.update(),be.rotation.y=0,Re=0}function xs(A,O){if(Lt)return;const $=Math.max(Math.floor(A),1),ne=Math.max(Math.floor(O),1);u.aspect=$/ne,u.updateProjectionMatrix(),t.setSize($,ne,!1)}function zr(A){if(Lt)return;De=window.requestAnimationFrame(zr);const O=Math.min((A-rt)/1e3,.05);rt=A,Ne+=O,lt.color.lerp(ft,Math.min(1,O*6)),lt.emissive.lerp(ft,Math.min(1,O*6)),ve.position.y=.24+Math.sin(Ne*2.2)*.032;const $=nt?.34:Je>=100?.26:.14;Ce.emissiveIntensity+=($-Ce.emissiveIntensity)*Math.min(1,O*8);const ne=nt?.32:Je>=100?.28:.1;Ke.emissiveIntensity+=(ne-Ke.emissiveIntensity)*Math.min(1,O*8);const q=nt?.36:.28;X.opacity+=(q-X.opacity)*Math.min(1,O*8),(_t!==0||W!==0)&&(W+=_t*O,_t-=18*O,W<=0&&(W=0,_t=0)),be.position.y=.046+W,Re>.01?(be.rotation.y+=Re*O,Re*=Math.exp(-3.4*O)):(Re=0,be.rotation.y+=Math.sin(Ne*.5)*8e-4),ce>.005?ce*=Math.exp(-4.2*O):ce=0;for(let Ee=0;Ee<Be;Ee+=1){const Me=zg[Ee],je=ce*(.12+Ee%4*.06)*Math.abs(Math.sin(Ne*10+Me.phase)),He=Math.sin(Ne*2+Me.phase)*.005;Fe[Ee].position.y=Me.y+je+He,Fe[Ee].rotation.y=Ne*.4+Me.phase}if(C.visible&&(C.rotation.y=Ne*.9,C.position.y=2+Math.sin(Ne*2.8)*.04,de.opacity=.4+Math.sin(Ne*3.6)*.2),me>=0)if(me+=O*1.35,me>=1)me=-1,Ye.visible=!1,Ye.scale.setScalar(1),Ue.opacity=0;else{const Ee=1+me*.95;Ye.scale.setScalar(Ee),Ue.opacity=(1-me)*.85}d.update(),t.render(s,u)}De=window.requestAnimationFrame(zr);function ga(){if(Lt)return;Lt=!0,window.cancelAnimationFrame(De),r.removeEventListener("pointermove",Kn),r.removeEventListener("pointerleave",Zn),r.removeEventListener("pointerdown",Ri),r.removeEventListener("pointerup",hi),d.dispose();const A=new Set,O=new Set;s.traverse($=>{$ instanceof Mt&&(A.add($.geometry),Array.isArray($.material)?$.material.forEach(ne=>O.add(ne)):O.add($.material))}),A.forEach($=>$.dispose()),O.forEach($=>$.dispose()),t.dispose()}return{updateState:ms,triggerImpulse:lr,triggerSpin:gs,resetView:Qn,resize:xs,dispose:ga}}function Y0(r){const e=Math.round((r+Number.EPSILON)*100)/100;return Object.is(e,-0)?0:e}function Gg(r){const e=Y0(Number.isFinite(r)?r:0),t=new Intl.NumberFormat("en-IN",{minimumFractionDigits:Number.isInteger(e)?0:2,maximumFractionDigits:2}).format(Math.abs(e));return e<0?`-₹${t}`:`₹${t}`}const jg={unset:{label:"Ready",dotClass:"bg-[#3B5BFF]"},"on-track":{label:"On Track",dotClass:"bg-[#B8F26B]"},caution:{label:"Caution",dotClass:"bg-[#FFD84D]"},over:{label:"Over Budget",dotClass:"bg-[#FF6B4A]"}};function Rb({progressPercent:r,currentBalance:e,goalTarget:t,goalTitle:s,streakDays:o,budgetStatus:l,lastImpulse:u}){const d=Te.useRef(null),h=Te.useRef(null),m=Te.useRef(null),x=Te.useRef(null),g=Math.max(0,Math.min(100,Number.isFinite(r)?Y0(r):0)),y=Math.max(0,Number.isFinite(o)?Math.floor(o):0),M=Te.useRef({progressPercent:g,currentBalance:e,goalTarget:t,goalTitle:s,streakDays:y,budgetStatus:l,lastImpulse:u});M.current={progressPercent:g,currentBalance:e,goalTarget:t,goalTitle:s,streakDays:y,budgetStatus:l,lastImpulse:u};const[w,T]=Te.useState("active"),[S,v]=Te.useState(!1),[L,D]=Te.useState(!1),[R,z]=Te.useState(null),F=Te.useRef(null),I=()=>{D(!0),F.current!==null&&window.clearTimeout(F.current),F.current=window.setTimeout(()=>{D(!1),F.current=null},420)};Te.useEffect(()=>{const Z=d.current,fe=h.current;if(!Z||!fe)return;let V=null;try{const oe={antialias:!0,alpha:!0,powerPreference:"high-performance"};if(!(fe.getContext("webgl2",oe)??fe.getContext("webgl",oe))){T("fallback");return}V=Cb(fe,{onHoverChange:Pe=>v(Pe),onVaultClick:()=>{it("jar"),I()}}),m.current=V,V.updateState(M.current);const ie=Z.getBoundingClientRect();ie.width>0&&ie.height>0&&V.resize(ie.width,ie.height),T("active")}catch{m.current=null,T("fallback");return}const ue=typeof ResizeObserver<"u"?new ResizeObserver(oe=>{const k=oe[0];if(!k||!m.current)return;const{width:ie,height:Pe}=k.contentRect;ie>0&&Pe>0&&m.current.resize(ie,Pe)}):null;return ue==null||ue.observe(Z),()=>{ue==null||ue.disconnect(),V==null||V.dispose(),m.current=null,F.current!==null&&(window.clearTimeout(F.current),F.current=null)}},[]),Te.useEffect(()=>{var Z;(Z=m.current)==null||Z.updateState({progressPercent:g,currentBalance:e,goalTarget:t,goalTitle:s,streakDays:y,budgetStatus:l,lastImpulse:u})},[g,e,t,s,y,l,u]),Te.useEffect(()=>{var V;if(!u)return;const Z=`${u.id}:${u.timestamp}`;if(x.current===Z)return;x.current=Z,(V=m.current)==null||V.triggerImpulse(u.type),z(u.type);const fe=window.setTimeout(()=>{z(null)},1200);return()=>window.clearTimeout(fe)},[u]);const B=()=>{var Z;it("click"),(Z=m.current)==null||Z.resetView()},P=()=>{var Z;it("jar"),(Z=m.current)==null||Z.triggerSpin(),I()},N=Gg(e),H=s.trim()?s:"Your Vault",re=t!==null?Gg(t):"No goal set",K=jg[l]??jg.unset,se=g<=0?0:Math.min(16,Math.max(1,Math.round(g/100*16))),le=`Interactive 3D savings vault for ${H}: ${g}% complete, current balance ${N}, target ${re}, ${y} day no-spend streak, budget status ${K.label}.`;return _.jsxs("section",{ref:d,"data-testid":"scene-3d-container","data-webgl-status":w,"data-progress":g,"aria-label":le,className:"relative h-[280px] w-full overflow-hidden rounded-2xl border-2 border-[#18181B] bg-gradient-to-br from-[#FBF8F1] via-[#F7F1E3] to-[#EFE6D2] shadow-[4px_4px_0px_#18181B] sm:h-[360px]",children:[_.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 opacity-35",style:{backgroundImage:"radial-gradient(#18181B 0.75px, transparent 0.75px)",backgroundSize:"18px 18px"}}),w==="active"?_.jsx("canvas",{ref:h,"data-testid":"scene-3d-canvas",className:"relative z-10 block h-full w-full touch-none"}):_.jsx("div",{role:"img","aria-label":`Savings vault illustration: ${g}% filled toward ${H}`,className:"relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center",children:_.jsxs("div",{className:`flex flex-col items-center rounded-2xl border-2 border-[#18181B] bg-white px-5 py-4 shadow-[4px_4px_0px_#18181B] transition-transform duration-300 ${L?"-translate-y-2 scale-105":""}`,children:[_.jsxs("svg",{width:"72",height:"84",viewBox:"0 0 72 84",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[_.jsx("rect",{x:"16",y:"6",width:"40",height:"10",rx:"4",fill:"#FFD84D",stroke:"#18181B",strokeWidth:"2.5"}),_.jsx("rect",{x:"12",y:"16",width:"48",height:"58",rx:"12",fill:"#E8F4FF",stroke:"#18181B",strokeWidth:"2.5"}),_.jsx("rect",{x:"15",y:Math.max(20,70-Math.round(g/100*48)),width:"42",height:Math.max(4,Math.round(g/100*48)),rx:"6",fill:"#FFD84D"}),_.jsx("ellipse",{cx:"36",cy:"77",rx:"26",ry:"3",fill:"#18181B"})]}),_.jsxs("p",{className:"mt-2 text-xs font-bold uppercase tracking-wider text-[#52525B]",children:["Editorial Vault Preview (",se,"/16 coins)"]}),_.jsxs("p",{className:"mt-0.5 text-sm font-extrabold text-[#18181B]",children:[H," · ",g,"%"]})]})}),_.jsxs("div",{className:"pointer-events-none absolute left-3 top-3 z-20 flex max-w-[calc(100%-24px)] flex-wrap items-center gap-1.5 sm:left-4 sm:top-4 sm:gap-2",children:[_.jsxs("div",{className:"flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-white/95 px-2.5 py-1.5 shadow-[2px_2px_0px_#18181B] backdrop-blur-sm sm:px-3",children:[_.jsx("span",{"aria-hidden":"true",className:`inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-[#18181B] ${K.dotClass}`}),_.jsx("span",{className:"max-w-[110px] truncate text-xs font-extrabold text-[#18181B] sm:max-w-[160px] sm:text-sm",children:H}),_.jsx("span",{className:"rounded-md border border-[#18181B] bg-[#FFD84D] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#18181B]",children:t!==null?`${g}%`:"Setup"})]}),_.jsxs("div",{className:"flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-white/95 px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#18181B] shadow-[2px_2px_0px_#18181B] backdrop-blur-sm sm:text-xs",children:[_.jsx("span",{children:N}),_.jsx("span",{className:"text-[#52525B]","aria-hidden":"true",children:"•"}),_.jsxs("span",{className:"font-sans font-bold text-[#18181B]",children:[y,"d streak"]})]}),g>=100&&_.jsx("div",{className:"rounded-xl border-2 border-[#18181B] bg-[#B8F26B] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#18181B] shadow-[2px_2px_0px_#18181B]",children:"Goal Unlocked!"}),R&&_.jsx("div",{className:`rounded-xl border-2 border-[#18181B] px-2.5 py-1 text-[11px] font-extrabold shadow-[2px_2px_0px_#18181B] ${R==="in"?"bg-[#B8F26B] text-[#18181B]":"bg-[#FF6B4A] text-white"}`,children:R==="in"?"+ Coin Added":"Spend Logged"})]}),_.jsx("div",{className:"pointer-events-none absolute bottom-3 left-3 z-20 hidden sm:block",children:_.jsx("span",{className:"inline-block rounded-lg border border-[#18181B]/30 bg-white/80 px-2 py-1 text-[11px] font-semibold text-[#52525B] backdrop-blur-sm",children:S?"Click jar to bounce & spin!":"Drag to orbit • Click jar"})}),_.jsxs("div",{className:"absolute bottom-3 right-3 z-20 flex items-center gap-2 sm:bottom-4 sm:right-4",children:[_.jsx("button",{type:"button","data-testid":"scene-reset-view-btn",onClick:B,className:"rounded-xl border-2 border-[#18181B] bg-white px-2.5 py-1.5 text-xs font-bold text-[#18181B] shadow-[2px_2px_0px_#18181B] transition-transform hover:-translate-y-0.5 active:translate-y-0",children:"Reset View"}),_.jsx("button",{type:"button","data-testid":"scene-spin-btn","aria-label":"Spin Jar",onClick:P,className:"rounded-xl border-2 border-[#18181B] bg-[#FFD84D] px-2.5 py-1.5 text-xs font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B] transition-transform hover:-translate-y-0.5 active:translate-y-0",children:"Spin Jar"})]})]})}const Nb={"on-track":{label:"On Track",pill:"bg-[#B8F26B] text-[#18181B]",bar:"bg-[#B8F26B]"},caution:{label:"Caution",pill:"bg-[#FFD84D] text-[#18181B]",bar:"bg-[#FFD84D]"},over:{label:"Over Budget",pill:"bg-[#FF6B4A] text-white",bar:"bg-[#FF6B4A]"}};function Pb({budget:r,thisMonthSpent:e,onUpdateBudget:t,onClearBudget:s}){const[o,l]=Te.useState(r?String(r.limit):""),[u,d]=Te.useState(null),[h,m]=Te.useState(!1);Te.useEffect(()=>{l(r?String(r.limit):""),d(null)},[r==null?void 0:r.limit]);const x=M=>{M.preventDefault();const w=jv({limit:o});if(!w.ok){it("error"),d(w.error),m(!1);return}d(null),it("edit"),t(w.value),m(!0),window.setTimeout(()=>m(!1),1800)},g=r?Nb[r.status]:null,y=r?Math.min(100,Math.max(0,r.usagePercent)):0;return _.jsxs("section",{"data-testid":"monthly-budget-card","aria-labelledby":"monthly-budget-heading",className:"zine-card flex h-full min-w-0 flex-col justify-between bg-white p-4 sm:p-5",children:[_.jsxs("div",{children:[_.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[_.jsxs("div",{className:"flex items-center gap-2",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#FFD84D]",children:_.jsx(K_,{className:"h-4 w-4 text-[#18181B]"})}),_.jsxs("div",{children:[_.jsx("h2",{id:"monthly-budget-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Monthly Budget"}),_.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"This calendar month's spend cap"})]})]}),_.jsxs("div",{className:"flex items-center gap-1.5",children:[_.jsx("span",{className:`zine-pill px-2.5 py-0.5 text-[11px] font-extrabold ${g?g.pill:"bg-[#F3EFE4] text-[#52525B]"}`,children:g?g.label:"Not Set"}),r&&_.jsx("button",{type:"button","data-testid":"budget-clear-btn","aria-label":"Clear monthly budget",onClick:()=>{it("delete"),s()},className:"inline-flex items-center rounded-lg border border-[#18181B]/30 bg-white p-1 text-[#52525B] hover:border-[#18181B] hover:bg-[#FFF1EE] hover:text-[#C82A0E]",children:_.jsx(co,{className:"h-3.5 w-3.5","aria-hidden":"true"})})]})]}),r&&g?_.jsxs("div",{className:"mt-4",children:[_.jsxs("div",{className:"mb-1.5 flex flex-wrap items-baseline justify-between gap-2 text-xs font-bold",children:[_.jsxs("span",{className:"font-mono-num tabular-nums text-[#18181B]",children:[Xe(r.thisMonthSpent)," of ",Xe(r.limit)," ","used (",r.usagePercent,"%)"]}),_.jsx("span",{className:`font-mono-num tabular-nums ${r.remaining<0?"text-[#C82A0E]":"text-[#52525B]"}`,children:r.remaining>=0?`${Xe(r.remaining)} left`:`Over by ${Xe(Math.abs(r.remaining))}`})]}),_.jsx("div",{className:"h-3.5 w-full overflow-hidden rounded-full border-2 border-[#18181B] bg-[#F3EFE4]",children:_.jsx("div",{role:"progressbar","aria-label":"Monthly budget usage","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.min(100,r.usagePercent),style:{width:`${y}%`},className:`h-full transition-[width,background-color] duration-300 ${g.bar}`})})]}):_.jsxs("div",{className:"mt-4 rounded-xl border-2 border-dashed border-[#18181B]/30 bg-[#FBF8F1] px-3 py-3 text-xs font-semibold text-[#52525B]",children:["Spent this month:"," ",_.jsx("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:Xe(e)}),". Set a monthly cap below to activate budget tracking and warnings."]})]}),_.jsxs("form",{noValidate:!0,"data-testid":"budget-form",onSubmit:x,className:"mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[_.jsxs("div",{className:"flex flex-wrap items-end gap-2",children:[_.jsxs("label",{className:"min-w-0 flex-1",children:[_.jsx("span",{className:"mb-1 block text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Monthly Limit (₹)"}),_.jsx("input",{type:"text",inputMode:"decimal","data-testid":"budget-limit-input",value:o,onChange:M=>l(M.target.value),placeholder:"e.g. 1500",className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"})]}),_.jsxs("button",{type:"submit","data-testid":"budget-submit-btn",className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#B8F26B] px-3.5 py-2 text-xs font-extrabold text-[#18181B]",children:[_.jsx(rc,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:h?"Saved!":r?"Update Budget":"Set Budget"})]})]}),u&&_.jsx("p",{role:"alert","data-testid":"budget-error",className:"mt-2 rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-2.5 py-1.5 text-xs font-bold text-[#C82A0E]",children:u})]})]})}function Db({streak:r}){const[e,t]=Te.useState(Math.max(0,r.last7Days.length-1)),s=r.last7Days[e]??r.last7Days[0];return _.jsxs("section",{"data-testid":"streak-card","aria-labelledby":"streak-card-heading",className:"zine-card flex min-w-0 flex-col justify-between bg-white p-4 sm:p-5",children:[_.jsxs("div",{children:[_.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[_.jsxs("div",{className:"flex items-center gap-2",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#B8F26B]",children:_.jsx(q_,{className:"h-4 w-4 text-[#18181B]"})}),_.jsxs("div",{children:[_.jsx("h2",{id:"streak-card-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"No-Spend Streak"}),_.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"Consecutive days without Money Out"})]})]}),_.jsxs("span",{className:"zine-pill inline-flex items-center gap-1 bg-[#F3EFE4] px-2.5 py-0.5 text-xs font-extrabold text-[#18181B]",children:[_.jsx(lv,{className:"h-3.5 w-3.5 text-[#3B5BFF]","aria-hidden":"true"}),"Best: ",_.jsxs("span",{className:"font-mono-num tabular-nums",children:[r.bestStreak,"d"]})]})]}),_.jsxs("div",{className:"mt-4 flex items-baseline gap-3",children:[_.jsx("p",{className:"font-mono-num tabular-nums text-4xl font-extrabold text-[#18181B]",children:r.currentStreak}),_.jsxs("span",{className:"text-sm font-bold text-[#52525B]",children:["day",r.currentStreak===1?"":"s"," active streak"]})]})]}),_.jsxs("div",{className:"mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[_.jsx("div",{className:"grid grid-cols-7 gap-1.5",children:r.last7Days.map((o,l)=>{const u=l===e,d=o.status==="spend"?"Spend logged":o.status==="no-spend"?"No-spend day":"Not tracked yet",h=o.status==="spend"?"bg-[#FF6B4A] text-white":o.status==="no-spend"?"bg-[#B8F26B] text-[#18181B]":"bg-[#F3EFE4] text-[#52525B]",m=o.status==="spend"?"₹":o.status==="no-spend"?"✓":"–";return _.jsxs("button",{type:"button",onClick:()=>{it("click"),t(l)},"aria-pressed":u,"aria-label":`${o.date} (${o.label}): ${d}`,className:`flex flex-col items-center gap-1 rounded-lg border-2 py-1.5 text-center transition-transform ${u?"-translate-y-0.5 border-[#18181B] bg-white shadow-[2px_2px_0px_#18181B]":"border-transparent hover:border-[#18181B]/40"}`,children:[_.jsx("span",{className:"text-[10px] font-extrabold text-[#52525B]",children:o.label}),_.jsx("span",{"aria-hidden":"true",className:`flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#18181B] text-[10px] font-extrabold ${h}`,children:m})]},o.date)})}),s&&_.jsxs("p",{className:"mt-2.5 text-center text-xs font-bold text-[#18181B]",children:[_.jsx("span",{className:"font-mono-num tabular-nums",children:s.date})," ","(",s.label,") —"," ",s.status==="spend"?"Expense logged on this day":s.status==="no-spend"?"Clean no-spend day!":"No entries logged yet"]})]})]})}function Lb({badges:r}){const e=r.filter(t=>t.unlocked).length;return _.jsxs("section",{"data-testid":"badges-grid","aria-labelledby":"badges-grid-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[_.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[_.jsxs("div",{className:"flex items-center gap-2",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:_.jsx(B_,{className:"h-4 w-4"})}),_.jsxs("div",{children:[_.jsx("h2",{id:"badges-grid-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Savings Milestones"}),_.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"Unlock badges as your habits grow"})]})]}),_.jsxs("span",{className:"font-mono-num tabular-nums zine-pill bg-[#FFD84D] px-2.5 py-0.5 text-xs font-extrabold text-[#18181B]",children:[e,"/",r.length," Unlocked"]})]}),_.jsx("div",{className:"mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3",children:r.map(t=>_.jsxs("article",{"data-badge-id":t.id,"data-unlocked":t.unlocked?"true":"false",className:`flex min-w-0 items-start gap-2.5 rounded-xl border-2 p-3 transition-colors ${t.unlocked?"border-[#18181B] bg-[#F4FCE8] shadow-[2px_2px_0px_#18181B]":"border-dashed border-[#18181B]/45 bg-[#FBF8F1] opacity-75"}`,children:[_.jsx("span",{"aria-hidden":"true",className:`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] ${t.unlocked?"bg-[#B8F26B] text-[#18181B]":"bg-[#F3EFE4] text-[#52525B]"}`,children:t.unlocked?_.jsx(sc,{className:"h-4 w-4"}):_.jsx(ac,{className:"h-3.5 w-3.5"})}),_.jsxs("div",{className:"min-w-0",children:[_.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[_.jsx("h3",{className:"text-xs font-extrabold text-[#18181B]",children:t.title}),_.jsx("span",{className:`rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${t.unlocked?"bg-[#B8F26B] text-[#18181B]":"bg-[#E4E0D3] text-[#52525B]"}`,children:t.unlocked?"Unlocked":"Locked"})]}),_.jsx("p",{className:"mt-0.5 text-[11px] font-medium leading-snug text-[#52525B]",children:t.description})]})]},t.id))})]})}const Fb={positive:"bg-[#B8F26B] text-[#18181B]",caution:"bg-[#FF6B4A] text-white",neutral:"bg-[#F3EFE4] text-[#18181B]"};function Ib({report:r}){var o;const[e,t]=Te.useState(((o=r.qaItems[0])==null?void 0:o.id)??""),s=r.qaItems.find(l=>l.id===e)??r.qaItems[0];return _.jsxs("section",{"data-testid":"local-coach-card","aria-labelledby":"local-coach-heading",className:"zine-card-muted min-w-0 p-4 sm:p-5",children:[_.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[_.jsxs("div",{className:"flex items-center gap-2",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:_.jsx(z_,{className:"h-4 w-4"})}),_.jsxs("div",{children:[_.jsx("h2",{id:"local-coach-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Local Money Coach"}),_.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"100% client-side analysis • Zero external APIs"})]})]}),_.jsxs("span",{className:"zine-pill inline-flex items-center gap-1 bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#18181B]",children:[_.jsx(qg,{className:"h-3 w-3 text-[#3B5BFF]","aria-hidden":"true"}),"On-Device Insights"]})]}),_.jsxs("div",{className:"mt-3 rounded-xl border-2 border-[#18181B] bg-white p-3.5",children:[_.jsx("p",{className:"text-sm font-extrabold text-[#18181B]",children:r.coachHeadline}),_.jsx("p",{className:"mt-1 text-xs font-semibold text-[#52525B]",children:r.weeklyComparison.summary})]}),_.jsx("div",{className:"mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-3",children:r.insights.map(l=>_.jsxs("article",{className:"flex min-w-0 flex-col gap-1.5 rounded-xl border-2 border-[#18181B] bg-white p-3",children:[_.jsxs("div",{className:"flex items-center justify-between gap-2",children:[_.jsx("h3",{className:"text-xs font-extrabold text-[#18181B]",children:l.title}),_.jsx("span",{className:`rounded-md border border-[#18181B] px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${Fb[l.tone]}`,children:l.tone})]}),_.jsx("p",{className:"text-xs font-medium leading-snug text-[#52525B]",children:l.detail})]},l.id))}),_.jsxs("div",{className:"mt-4 rounded-xl border-2 border-[#18181B] bg-white p-3.5",children:[_.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:[_.jsx(ev,{className:"h-3.5 w-3.5","aria-hidden":"true"}),_.jsx("span",{children:"Ask your local coach"})]}),_.jsx("div",{className:"mt-2 flex flex-wrap gap-2",children:r.qaItems.map(l=>{const u=(s==null?void 0:s.id)===l.id;return _.jsx("button",{type:"button","aria-pressed":u,onClick:()=>{it("click"),t(l.id)},className:`zine-btn rounded-xl px-3 py-1.5 text-xs font-extrabold ${u?"bg-[#FFD84D] text-[#18181B]":"bg-[#FBF8F1] text-[#18181B] hover:bg-[#F3EFE4]"}`,children:l.question},l.id)})}),s&&_.jsxs("div",{className:"mt-3 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[_.jsx("p",{className:"text-xs font-extrabold text-[#3B5BFF]",children:s.question}),_.jsx("p",{className:"mt-1 text-sm font-semibold leading-snug text-[#18181B]",children:s.answer})]})]})]})}const dc=["Pocket Money","Allowance","Gift / Cashback","Side Gig","Other Income"],ho=["Food & Snacks","Travel","Books & Study","Entertainment","Gadgets & Gear","Other Spend"];function Ub(r){return r==="in"?dc[0]:ho[0]}function kb(r,e){return(e==="in"?dc:ho).includes(r)}function Bb({editingEntry:r,onSaveEntry:e,onCancelEdit:t}){const[s,o]=Te.useState(()=>(r==null?void 0:r.date)??$n()),[l,u]=Te.useState((r==null?void 0:r.type)??"out"),[d,h]=Te.useState((r==null?void 0:r.category)??ho[0]),[m,x]=Te.useState(r?String(r.amount):""),[g,y]=Te.useState((r==null?void 0:r.note)??""),[M,w]=Te.useState(""),[T,S]=Te.useState(null),v=Te.useMemo(()=>{const z=l==="in"?[...dc]:[...ho];return d&&!z.includes(d)&&z.push(d),z},[l,d]),L=z=>{it("toggle"),u(z),kb(d,z)||h(Ub(z)),S(null)},D=z=>{if(z.preventDefault(),M.trim().length>0){it("error"),S("Automated submission blocked.");return}if(!Rv("entry-submit",200))return;const F=Vv({date:s,type:l,category:d,amount:m,note:g});if(!F.ok){it("error"),S(F.error);return}S(null);const I=r?r.id:null;e(F.value,I),I||(x(""),y(""))},R=r!==null;return _.jsxs("section",{"aria-labelledby":"entry-form-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[_.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[_.jsxs("div",{className:"flex items-center gap-2",children:[_.jsx("span",{"aria-hidden":"true",className:`flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] ${R?"bg-[#FFD84D]":"bg-[#B8F26B]"}`,children:_.jsx(G_,{className:"h-4 w-4 text-[#18181B]"})}),_.jsxs("div",{children:[_.jsx("h2",{id:"entry-form-heading",className:"font-display text-xl font-extrabold text-[#18181B]",children:R?"Edit Entry":"Log Pocket Entry"}),_.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:R?"Update transaction details below":"Add Money In or Money Out — saved newest-first"})]})]}),R&&_.jsx("span",{className:"zine-pill bg-[#FFD84D] px-2.5 py-0.5 text-[11px] font-extrabold text-[#18181B]",children:"Editing Mode"})]}),_.jsxs("form",{noValidate:!0,"data-testid":"entry-form",onSubmit:D,className:"mt-4 space-y-3.5",children:[_.jsxs("div",{children:[_.jsx("span",{className:"mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Type"}),_.jsxs("div",{className:"grid grid-cols-2 gap-2.5",children:[_.jsxs("button",{type:"button","data-testid":"entry-type-in","aria-pressed":l==="in",onClick:()=>L("in"),className:`zine-btn flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${l==="in"?"bg-[#B8F26B] text-[#18181B]":"bg-[#FBF8F1] text-[#52525B]"}`,children:[_.jsx(Ef,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:"Money In"})]}),_.jsxs("button",{type:"button","data-testid":"entry-type-out","aria-pressed":l==="out",onClick:()=>L("out"),className:`zine-btn flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${l==="out"?"bg-[#FF6B4A] text-white":"bg-[#FBF8F1] text-[#52525B]"}`,children:[_.jsx(wf,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:"Money Out"})]})]})]}),_.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-end",children:[_.jsxs("div",{className:"min-w-0",children:[_.jsxs("div",{className:"mb-1 flex items-center justify-between gap-2",children:[_.jsx("label",{htmlFor:"entry-date-field",className:"text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Date"}),_.jsx("button",{type:"button",onClick:()=>{it("click"),o($n()),S(null)},className:"rounded-md border border-[#18181B] bg-[#F3EFE4] px-2 py-0.5 text-[11px] font-bold text-[#18181B] hover:bg-[#FFD84D]",children:"Today"})]}),_.jsx("input",{id:"entry-date-field",type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"entry-date-input",value:s,onChange:z=>o(z.target.value),className:"zine-input font-mono-num w-full px-3 py-2 text-sm font-semibold"})]}),_.jsxs("div",{className:"min-w-0",children:[_.jsx("label",{htmlFor:"entry-amount-field",className:"mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Amount (₹)"}),_.jsx("input",{id:"entry-amount-field",type:"text",inputMode:"decimal",placeholder:"e.g. 250","data-testid":"entry-amount-input",value:m,onChange:z=>x(z.target.value),className:"zine-input font-mono-num w-full px-3 py-2 text-sm font-semibold"})]})]}),_.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2",children:[_.jsxs("div",{className:"min-w-0",children:[_.jsx("label",{htmlFor:"entry-category-field",className:"mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Category"}),_.jsx("select",{id:"entry-category-field","data-testid":"entry-category-select",value:d,onChange:z=>h(z.target.value),className:"zine-input w-full px-3 py-2 text-sm font-semibold",children:v.map(z=>_.jsx("option",{value:z,children:z},z))})]}),_.jsxs("div",{className:"min-w-0",children:[_.jsx("label",{htmlFor:"entry-note-field",className:"mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Note (Optional)"}),_.jsx("input",{id:"entry-note-field",type:"text",placeholder:"e.g. Canteen samosa","data-testid":"entry-note-input",value:g,onChange:z=>y(z.target.value),className:"zine-input w-full px-3 py-2 text-sm font-semibold"})]})]}),T&&_.jsx("p",{role:"alert","data-testid":"entry-error",className:"rounded-xl border-2 border-[#18181B] bg-[#FFF1EE] px-3 py-2 text-xs font-bold text-[#C82A0E]",children:T}),_.jsxs("div",{"aria-hidden":"true",className:"hidden",children:[_.jsx("label",{htmlFor:"entry-website-trap",children:"Leave blank"}),_.jsx("input",{id:"entry-website-trap",type:"text",name:"website",tabIndex:-1,autoComplete:"off",value:M,onChange:z=>w(z.target.value)})]}),_.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-1",children:[_.jsxs("button",{type:"submit","data-testid":"entry-submit-btn",className:"zine-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#3B5BFF] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#2E4AE6]",children:[_.jsx(rc,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:R?"Update Entry":"Add Entry"})]}),R&&_.jsxs("button",{type:"button","data-testid":"entry-cancel-edit-btn",onClick:()=>{it("click"),t()},className:"zine-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3.5 py-2.5 text-sm font-extrabold text-[#18181B] hover:bg-[#FFD84D]",children:[_.jsx(Rd,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:"Cancel"})]})]})]})]})}function Ob({entries:r,allEntriesCount:e,allEntryCategories:t,filter:s,editingEntryId:o,onChangeFilter:l,onClearFilter:u,onEditEntry:d,onDeleteEntry:h}){const m=Te.useMemo(()=>{const g=new Set([...dc,...ho,...t]);return Array.from(g)},[t]),x=s.type!=="all"||s.category!=="all"||s.dateFrom.trim()!==""||s.dateTo.trim()!==""||s.search.trim()!=="";return _.jsxs("section",{"data-testid":"entry-history-list","aria-labelledby":"history-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[_.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[_.jsxs("div",{className:"flex items-center gap-2",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#F3EFE4]",children:_.jsx($_,{className:"h-4 w-4 text-[#18181B]"})}),_.jsxs("div",{children:[_.jsx("h2",{id:"history-heading",className:"font-display text-xl font-extrabold text-[#18181B]",children:"Ledger History"}),_.jsxs("p",{className:"text-xs font-semibold text-[#52525B]",children:["Showing"," ",_.jsx("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:r.length})," ","of"," ",_.jsx("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:e})," ","entries (newest first)"]})]})]}),_.jsxs("button",{type:"button","data-testid":"filter-clear-btn",onClick:()=>{it("click"),u()},disabled:!x,className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-1.5 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D] disabled:cursor-not-allowed disabled:opacity-50",children:[_.jsx(iv,{className:"h-3.5 w-3.5","aria-hidden":"true"}),_.jsx("span",{children:"Clear Filters"})]})]}),_.jsxs("div",{className:"mt-4 grid grid-cols-1 gap-2.5 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3 sm:grid-cols-2 lg:grid-cols-5",children:[_.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[_.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Type"}),_.jsxs("select",{"data-testid":"filter-type","aria-label":"Filter by type",value:s.type,onChange:g=>l({...s,type:g.target.value}),className:"zine-input w-full px-2.5 py-1.5 text-xs font-bold",children:[_.jsx("option",{value:"all",children:"All Types"}),_.jsx("option",{value:"in",children:"Money In"}),_.jsx("option",{value:"out",children:"Money Out"})]})]}),_.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[_.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Category"}),_.jsxs("select",{"data-testid":"filter-category","aria-label":"Filter by category",value:s.category,onChange:g=>l({...s,category:g.target.value}),className:"zine-input w-full px-2.5 py-1.5 text-xs font-bold",children:[_.jsx("option",{value:"all",children:"All Categories"}),m.map(g=>_.jsx("option",{value:g,children:g},g))]})]}),_.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[_.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"From Date"}),_.jsx("input",{type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"filter-date-from","aria-label":"Filter from date",value:s.dateFrom,onChange:g=>l({...s,dateFrom:g.target.value}),className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-xs font-semibold"})]}),_.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[_.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"To Date"}),_.jsx("input",{type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"filter-date-to","aria-label":"Filter to date",value:s.dateTo,onChange:g=>l({...s,dateTo:g.target.value}),className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-xs font-semibold"})]}),_.jsxs("label",{className:"flex min-w-0 flex-col gap-1 sm:col-span-2 lg:col-span-1",children:[_.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Search"}),_.jsxs("div",{className:"relative",children:[_.jsx(rv,{className:"pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52525B]","aria-hidden":"true"}),_.jsx("input",{type:"text",placeholder:"Note, category...","data-testid":"filter-search","aria-label":"Search entries",value:s.search,onChange:g=>l({...s,search:g.target.value}),className:"zine-input w-full py-1.5 pl-8 pr-2.5 text-xs font-semibold"})]})]})]}),r.length===0?_.jsxs("div",{className:"mt-4 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#18181B]/35 bg-[#FBF8F1] px-4 py-10 text-center",children:[_.jsx("p",{className:"text-sm font-extrabold text-[#18181B]",children:e===0?"Your ledger is empty":"No entries match your active filters"}),_.jsx("p",{className:"mt-1 max-w-sm text-xs font-medium text-[#52525B]",children:e===0?"Log a pocket money or expense entry using the form to start tracking.":"Try clearing or widening your date range, category, or search term."})]}):_.jsx("ul",{className:"mt-4 space-y-2.5",children:r.map(g=>{const y=g.type==="in",M=o===g.id;return _.jsxs("li",{"data-testid":"entry-row","data-entry-id":g.id,className:`flex min-w-0 flex-col justify-between gap-3 rounded-xl border-2 border-[#18181B] p-3 transition-colors sm:flex-row sm:items-center ${M?"bg-[#FFFBEA] shadow-[3px_3px_0px_#18181B]":"bg-white hover:bg-[#FBF8F1]"}`,children:[_.jsxs("div",{className:"flex min-w-0 items-start gap-3",children:[_.jsx("span",{"aria-hidden":"true",className:`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] ${y?"bg-[#B8F26B] text-[#18181B]":"bg-[#FF6B4A] text-white"}`,children:y?_.jsx(Ef,{className:"h-4 w-4"}):_.jsx(wf,{className:"h-4 w-4"})}),_.jsxs("div",{className:"min-w-0 flex-1",children:[_.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[_.jsx("span",{className:"text-sm font-extrabold text-[#18181B]",children:g.category}),_.jsx("span",{className:`zine-pill px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${y?"bg-[#B8F26B]/60 text-[#18181B]":"bg-[#FF6B4A]/20 text-[#18181B]"}`,children:y?"Money In":"Money Out"}),_.jsx("span",{className:"font-mono-num tabular-nums text-xs font-bold text-[#52525B]",children:g.date})]}),_.jsx("p",{className:"mt-0.5 break-words text-xs font-medium text-[#52525B]",children:g.note?g.note:"No note added"})]})]}),_.jsxs("div",{className:"flex shrink-0 items-center justify-between gap-3 sm:justify-end",children:[_.jsxs("span",{className:`font-mono-num tabular-nums text-base font-extrabold ${y?"text-[#15803D]":"text-[#C82A0E]"}`,children:[y?"+":"-",Xe(g.amount)]}),_.jsxs("div",{className:"flex items-center gap-1.5",children:[_.jsxs("button",{type:"button","data-testid":"entry-edit-btn","aria-label":`Edit ${g.category} entry from ${g.date}`,onClick:()=>{it("click"),d(g)},className:"zine-btn inline-flex items-center gap-1 rounded-lg bg-[#F3EFE4] px-2.5 py-1.5 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D]",children:[_.jsx(tv,{className:"h-3.5 w-3.5","aria-hidden":"true"}),_.jsx("span",{children:"Edit"})]}),_.jsxs("button",{type:"button","data-testid":"entry-delete-btn","aria-label":`Delete ${g.category} entry from ${g.date}`,onClick:()=>{it("delete"),h(g.id)},className:"zine-btn inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-extrabold text-[#C82A0E] hover:bg-[#FFF1EE]",children:[_.jsx(co,{className:"h-3.5 w-3.5","aria-hidden":"true"}),_.jsx("span",{children:"Delete"})]})]})]})]},g.id)})})]})}const Wg="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",zb=12e3;let ro=null;function Hb(){return typeof window>"u"||window.turnstile?Promise.resolve():(ro||(ro=new Promise((r,e)=>{const t=document.querySelector(`script[src="${Wg}"]`);if(t){t.addEventListener("load",()=>r(),{once:!0}),t.addEventListener("error",()=>{ro=null,e(new Error("turnstile_load_failed"))},{once:!0});return}const s=document.createElement("script");s.src=Wg,s.async=!0,s.defer=!0,s.onload=()=>r(),s.onerror=()=>{ro=null,e(new Error("turnstile_load_failed"))},document.head.appendChild(s)})),ro)}function Vb({action:r,resetNonce:e,onToken:t,onError:s}){const o=Te.useRef(null),l=Te.useRef(null),u=Te.useRef(null),[d,h]=Te.useState(!1),[m,x]=Te.useState(null),[g,y]=Te.useState(!1),[M,w]=Te.useState(0),T=Te.useRef(t);T.current=t;const S=Te.useRef(s);S.current=s;const v=()=>{u.current!==null&&(window.clearTimeout(u.current),u.current=null)},L=()=>{v(),y(!1),u.current=window.setTimeout(()=>{y(!0)},zb)};Te.useEffect(()=>{let R=!0;return h(!1),x(null),L(),Hb().then(()=>{if(!(!R||!o.current||!window.turnstile)){if(l.current){try{window.turnstile.remove(l.current)}catch{}l.current=null}o.current.innerHTML="",l.current=window.turnstile.render(o.current,{sitekey:bv,action:r,theme:"light",callback:z=>{v(),y(!1),x(null),T.current(z)},"expired-callback":()=>{T.current(null),x("Challenge expired. Click Retry Check to get a fresh one."),L()},"timeout-callback":()=>{var F;v(),T.current(null);const z="Verification timed out. Click Retry Check to try again.";x(z),(F=S.current)==null||F.call(S,z)},"unsupported-callback":()=>{var F;v(),T.current(null);const z="This browser or embedded WebView is unsupported by Turnstile. Open the app in Chrome, Edge, Firefox, or Safari.";x(z),(F=S.current)==null||F.call(S,z)},"error-callback":z=>{var I;v(),T.current(null);const F=z?`Cloudflare Turnstile error (${z}). Click Retry Check or open in a standard browser tab.`:"Verification challenge encountered an error. Click Retry Check.";return x(F),(I=S.current)==null||I.call(S,F),!0}})}}).catch(()=>{var z;R&&(v(),h(!0),T.current(null),(z=S.current)==null||z.call(S,"Unable to load Cloudflare Turnstile script (check connection or blocker)."))}),()=>{if(R=!1,v(),l.current&&window.turnstile){try{window.turnstile.remove(l.current)}catch{}l.current=null}}},[r,M]),Te.useEffect(()=>{if(e!==0){if(x(null),L(),l.current&&window.turnstile)try{window.turnstile.reset(l.current)}catch{w(R=>R+1)}else w(R=>R+1);T.current(null)}},[e]);const D=()=>{if(it("click"),x(null),h(!1),T.current(null),L(),l.current&&window.turnstile)try{window.turnstile.reset(l.current);return}catch{}w(R=>R+1)};return _.jsxs("div",{className:"min-h-[68px] min-w-0 space-y-2",children:[_.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[_.jsx("div",{ref:o,"data-testid":"turnstile-widget-container"}),_.jsxs("button",{type:"button","data-testid":"turnstile-retry-btn",onClick:D,className:"inline-flex items-center gap-1 rounded-lg border-2 border-[#18181B] bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B] hover:bg-[#FFD84D]",children:[_.jsx(nv,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:"Retry Check"})]})]}),(d||m)&&_.jsx("p",{className:"rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-2.5 py-1.5 text-xs font-bold text-[#C82A0E]",children:m||"Could not load Cloudflare Turnstile challenge. Check your internet connection or ad blocker."}),g&&!d&&!m&&_.jsxs("p",{role:"status","data-testid":"turnstile-slow-hint",className:"rounded-lg border-2 border-[#18181B] bg-[#FFFBEA] px-2.5 py-2 text-xs font-semibold leading-snug text-[#18181B]",children:["Still verifying? Embedded / in-app browsers, ad blockers, VPNs, or an off-sync system clock can stall Cloudflare Turnstile. Try"," ",_.jsx("strong",{children:"Retry Check"}),", pause content blockers, or open this page in a regular Chrome, Edge, or Safari tab."]})]})}function Gb({soundEnabled:r,onToggleSound:e,existingPass:t,onEnterAsGuest:s,onEnterWithGoogle:o}){const[l,u]=Te.useState(t&&t.expiresAt>Date.now()?t:null),[d,h]=Te.useState(!1),[m,x]=Te.useState(!1),[g,y]=Te.useState(0),[M,w]=Te.useState(""),[T,S]=Te.useState(null),v=Jg(),L=!!(l&&l.expiresAt>Date.now()),D=Te.useRef(null),R=Te.useCallback(async B=>{if(!B||D.current===B)return;D.current=B,h(!0),S({tone:"info",text:"Verifying human check with server..."});const P=await Lv({token:B,action:"auth_gate",websiteHoneypot:M});if(h(!1),!P.ok){D.current=null,y(N=>N+1),u(null),it("error"),S({tone:"error",text:P.error});return}it("edit"),u(P.pass),S({tone:"ok",text:"Human check verified! Choose how you want to enter MoneyWise."})},[M]),z=()=>{if(!l||l.expiresAt<=Date.now()){u(null),it("error"),S({tone:"error",text:"Please complete the CAPTCHA verification first."});return}it("toggle"),s(l)},F=async()=>{if(!l||l.expiresAt<=Date.now()){u(null),it("error"),S({tone:"error",text:"Please complete the CAPTCHA verification first."});return}x(!0),S(null);const B=await t0();if(x(!1),!B.ok){it("error"),S({tone:"error",text:B.error});return}it("celebrate"),o(l,B.user)},I=()=>{it("click"),Nd(),D.current=null,u(null),y(B=>B+1),S(null)};return _.jsxs("div",{"data-testid":"auth-entry-gate",className:"flex min-h-screen w-full flex-col justify-between overflow-x-hidden bg-[#FBF8F1] text-[#18181B]",children:[_.jsx("header",{className:"w-full border-b-2 border-[#18181B] bg-[#FBF8F1]/95 px-4 py-4 sm:px-6",children:_.jsxs("div",{className:"mx-auto flex max-w-4xl items-center justify-between gap-3",children:[_.jsxs("div",{className:"flex items-center gap-2.5",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#B8F26B] font-display text-xl font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B]",children:"₹"}),_.jsxs("div",{children:[_.jsx("h1",{className:"font-display text-2xl font-extrabold tracking-tight text-[#18181B]",children:"MoneyWise"}),_.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"Protected Student Pocket Ledger"})]})]}),_.jsxs("button",{type:"button","data-testid":"sound-toggle-btn","aria-pressed":r,"aria-label":r?"Mute sound effects":"Enable sound effects",onClick:e,className:`zine-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold ${r?"bg-[#FFD84D] text-[#18181B]":"bg-[#F3EFE4] text-[#52525B]"}`,children:[r?_.jsx(Kg,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}):_.jsx(Zg,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:r?"Sound On":"Muted"})]})]})}),_.jsx("main",{className:"mx-auto flex w-full max-w-xl flex-1 items-center px-4 py-8 sm:px-6",children:_.jsxs("section",{"aria-labelledby":"entry-gate-heading",className:"zine-card w-full bg-white p-5 sm:p-7",children:[_.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[_.jsxs("span",{className:"zine-pill inline-flex items-center gap-1.5 bg-[#FFD84D] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#18181B]",children:[_.jsx(ac,{className:"h-3 w-3 shrink-0","aria-hidden":"true"}),"Security Gate"]}),_.jsx("span",{className:`zine-pill inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${L?"bg-[#B8F26B] text-[#18181B]":"bg-[#F3EFE4] text-[#52525B]"}`,children:L?_.jsxs(_.Fragment,{children:[_.jsx(bf,{className:"h-3 w-3 shrink-0","aria-hidden":"true"}),"Verified"]}):_.jsxs(_.Fragment,{children:[_.jsx($g,{className:"h-3 w-3 shrink-0","aria-hidden":"true"}),"Required"]})})]}),_.jsx("h2",{id:"entry-gate-heading",className:"font-display mt-3 text-2xl font-extrabold leading-tight text-[#18181B] sm:text-3xl",children:"Verify & sign in to enter"}),_.jsx("p",{className:"mt-1.5 text-sm font-medium text-[#52525B]",children:"Complete the quick bot check below first, then choose to continue as a Guest or sign in with your Google account."}),_.jsxs("div",{"aria-hidden":"true",className:"hidden",children:[_.jsx("label",{htmlFor:"gate-website-trap",children:"Leave blank"}),_.jsx("input",{id:"gate-website-trap",type:"text",name:"website",tabIndex:-1,autoComplete:"off",value:M,onChange:B=>w(B.target.value)})]}),_.jsxs("div",{className:"mt-5 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-4",children:[_.jsxs("div",{className:"mb-2.5 flex flex-wrap items-center justify-between gap-2",children:[_.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wide text-[#18181B]",children:"Step 1 — Mandatory Human Check"}),L&&_.jsx("button",{type:"button",onClick:I,className:"rounded-md border border-[#18181B] bg-white px-2 py-0.5 text-[11px] font-bold text-[#18181B] hover:bg-[#FFD84D]",children:"Re-verify"})]}),L&&l?_.jsxs("div",{"data-testid":"gate-human-verified",className:"flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-[#F4FCE8] px-3 py-2.5 text-xs font-extrabold text-[#15803D]",children:[_.jsx(sc,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),_.jsxs("span",{children:["Verified via Cloudflare Turnstile (",l.hostname,")"]})]}):_.jsxs("div",{className:"space-y-2",children:[_.jsx(Vb,{action:"auth_gate",resetNonce:g,onToken:R,onError:B=>S({tone:"error",text:B})}),d&&_.jsxs("p",{className:"inline-flex items-center gap-1.5 text-xs font-bold text-[#3B5BFF]",children:[_.jsx(Q_,{className:"h-3.5 w-3.5 animate-spin","aria-hidden":"true"}),"Confirming verification with Cloudflare Worker..."]})]})]}),_.jsxs("div",{className:"mt-4",children:[_.jsx("span",{className:"mb-2 block text-xs font-extrabold uppercase tracking-wide text-[#18181B]",children:"Step 2 — Choose How to Enter"}),_.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2",children:[_.jsxs("button",{type:"button","data-testid":"enter-guest-btn",disabled:!L||d||m,onClick:z,className:"zine-btn flex items-center justify-center gap-2 rounded-xl bg-[#B8F26B] px-4 py-3 text-sm font-extrabold text-[#18181B] hover:bg-[#A6EB4F] disabled:cursor-not-allowed disabled:bg-[#E4E0D3] disabled:text-[#52525B]",children:[_.jsx(uv,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),_.jsx("span",{children:"Login as Guest"})]}),_.jsxs("button",{type:"button","data-testid":"enter-google-btn",disabled:!L||d||m||!v,onClick:F,className:"zine-btn flex items-center justify-center gap-2 rounded-xl bg-[#3B5BFF] px-4 py-3 text-sm font-extrabold text-white hover:bg-[#2E4AE6] disabled:cursor-not-allowed disabled:bg-[#E4E0D3] disabled:text-[#52525B]",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#18181B] bg-white text-[11px] font-extrabold text-[#3B5BFF]",children:"G"}),_.jsx("span",{children:m?"Opening Google...":v?"Login with Google":"Google Unavailable"})]})]})]}),T&&_.jsx("p",{role:T.tone==="error"?"alert":"status","data-testid":"gate-status-message",className:`mt-4 rounded-xl border-2 border-[#18181B] px-3 py-2 text-xs font-bold ${T.tone==="error"?"bg-[#FFF1EE] text-[#C82A0E]":T.tone==="ok"?"bg-[#F4FCE8] text-[#15803D]":"bg-[#F3EFE4] text-[#18181B]"}`,children:T.text})]})}),_.jsx("footer",{className:"border-t-2 border-[#18181B] bg-[#F3EFE4] px-4 py-3 text-center text-[11px] font-semibold text-[#52525B]",children:"Protected by Cloudflare Turnstile • Origin-Locked Worker • Strict CSP • Honeypot & Rate Limiting"})]})}function Xg(r,e,t){const s=new Blob([r],{type:t}),o=URL.createObjectURL(s),l=document.createElement("a");l.href=o,l.download=e,document.body.appendChild(l),l.click(),document.body.removeChild(l),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}function jb(){var ot,Ke,Et,Ge;const[r,e]=Te.useState(()=>Yv()),[t,s]=Te.useState(Sl),[o,l]=Te.useState(null),[u,d]=Te.useState(()=>Dd()),[h,m]=Te.useState(null),[x,g]=Te.useState(!1),[y,M]=Te.useState(()=>Nv()),[w,T]=Te.useState(()=>Dv()),[S,v]=Te.useState(null),L=Te.useRef(null),D=Te.useRef(null),R=Te.useRef(null),z=Te.useRef(null);Te.useEffect(()=>{Ml(r)},[r]),Te.useEffect(()=>{let C=()=>{},E=!0;return Ev(Y=>{E&&(m(Y),g(!0))}).then(Y=>{E?C=Y:Y()}),()=>{E=!1,C()}},[]),Te.useEffect(()=>{if(!y){w!==null&&(Zu(),T(null));return}let C=!0;return Fv(y).then(E=>{C&&!E&&(Nd(),Zu(),M(null),T(null))}),()=>{C=!1}},[]),Te.useEffect(()=>{const C=()=>{Dd()&&Rf(),window.removeEventListener("pointerdown",C),window.removeEventListener("keydown",C)};return window.addEventListener("pointerdown",C,{passive:!0}),window.addEventListener("keydown",C),()=>{window.removeEventListener("pointerdown",C),window.removeEventListener("keydown",C),z.current!==null&&(window.clearTimeout(z.current),z.current=null)}},[]);const F=(C,E)=>{var Fe,lt;const Y=$n(),de=qu(C,Y),ge=qu(E,Y),pe=de.badges.filter(ve=>ve.unlocked).length,Oe=ge.badges.filter(ve=>ve.unlocked).length;(!((Fe=de.goalProgress)!=null&&Fe.isAchieved)&&!!((lt=ge.goalProgress)!=null&&lt.isAchieved)||Oe>pe)&&(z.current!==null&&window.clearTimeout(z.current),z.current=window.setTimeout(()=>{it("celebrate"),z.current=null},220))},I=(C,E=!1)=>{e(Y=>{const de=C(Y);return Ml(de),E&&F(Y,de),de})},B=$n(),P=Te.useMemo(()=>qu(r,B),[r,B]),N=Te.useMemo(()=>_v(r,P,B),[r,P,B]),H=Te.useMemo(()=>yv(r,P,B),[r,P,B]),re=Te.useMemo(()=>Wv(r.entries,t),[r.entries,t]),K=Te.useMemo(()=>Array.from(new Set(r.entries.map(C=>C.category))),[r.entries]),se=Te.useMemo(()=>o?r.entries.find(C=>C.id===o)??null:null,[r.entries,o]),le=r.entries.length===0&&!r.goal&&!r.monthlyBudget,Z=Te.useMemo(()=>{const C=B.slice(0,7),E=r.entries.reduce((Y,de)=>de.type==="out"&&de.date.slice(0,7)===C?Y+de.amount:Y,0);return It(E)},[r.entries,B]),fe=P.monthlyBudget?P.monthlyBudget.thisMonthSpent:Z,V=(C,E)=>{const Y=Date.now(),de=E??Qv();it(E?"edit":C.type==="in"?"coin":"spend"),I(ge=>{if(E){const Oe=ge.entries.map(Ce=>Ce.id===E?{...Ce,date:C.date,type:C.type,category:C.category,amount:C.amount,note:C.note,updatedAt:Y}:Ce);return{...ge,entries:Br(Oe)}}const pe={id:de,date:C.date,type:C.type,category:C.category,amount:C.amount,note:C.note,createdAt:Y,updatedAt:Y};return{...ge,entries:Br([pe,...ge.entries])}},!0),v({id:de,type:C.type,timestamp:Y}),l(null)},ue=C=>{var E;l(C.id),(E=L.current)==null||E.scrollIntoView({behavior:"smooth",block:"nearest"})},oe=C=>{I(E=>({...E,entries:E.entries.filter(Y=>Y.id!==C)})),o===C&&l(null)},k=C=>{it("edit"),I(E=>({...E,goal:C}),!0)},ie=()=>{I(C=>({...C,goal:null}))},Pe=C=>{I(E=>({...E,monthlyBudget:C}),!0)},J=()=>{I(C=>({...C,monthlyBudget:null}))},he=C=>{I(E=>({...E,studentName:C}))},Se=()=>{const C=!u;Ov(C),d(C),C&&it("toggle",{force:!0})},xe=()=>{const C=qv(r);Xg(C,`moneywise-backup-${$n()}.json`,"application/json")},be=()=>{const C=Zv(r.entries);Xg(C,`moneywise-ledger-${$n()}.csv`,"text/csv;charset=utf-8")},Le=C=>{const E=Kv(C);return E.ok?(Ml(E.value),e(E.value),s(Sl),l(null),v(null),{ok:!0,count:E.value.entries.length}):E},Qe=()=>{$v();const C=so();Ml(C),e(C),s(Sl),l(null),v(null)},vt=(C,E)=>{var Y;it("click"),(Y=C.current)==null||Y.scrollIntoView({behavior:"smooth",block:"center"}),window.setTimeout(()=>{var ge;const de=(ge=C.current)==null?void 0:ge.querySelector(E);de==null||de.focus({preventScroll:!0})},320)},gt=C=>{Ku("guest"),M(C),T("guest")},Rt=(C,E)=>{Ku("google"),M(C),T("google"),m(E),!r.studentName.trim()&&E.displayName&&he(E.displayName.slice(0,40))},X=()=>{Nd(),Zu(),M(null),T(null),m(null)},Gt=!!(y&&y.expiresAt>Date.now());return Gt&&w==="google"&&!x?_.jsx("div",{className:"flex min-h-screen w-full items-center justify-center bg-[#FBF8F1] p-6 text-[#18181B]",children:_.jsx("div",{className:"zine-card bg-white px-6 py-4 text-sm font-extrabold",children:"Checking secure session..."})}):Gt&&(w==="guest"||w==="google"&&!!h)?_.jsxs("div",{className:"min-h-screen w-full overflow-x-hidden bg-[#FBF8F1] text-[#18181B]",children:[_.jsx(ey,{studentName:r.studentName,entriesCount:r.entries.length,soundEnabled:u,entryMode:w,user:h,humanPass:y,onToggleSound:Se,onUpdateStudentName:he,onExportJson:xe,onExportCsv:be,onImportJson:Le,onClearAllData:Qe,onUserSignedIn:C=>{Ku("google"),T("google"),m(C),!r.studentName.trim()&&C.displayName&&he(C.displayName.slice(0,40))},onLockAndLogout:X}),_.jsxs("main",{className:"mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6",children:[le&&_.jsxs("section",{"data-testid":"welcome-onboarding","aria-label":"Getting started with MoneyWise",className:"zine-card flex flex-col gap-3 bg-[#FFFBEA] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5",children:[_.jsxs("div",{className:"min-w-0",children:[_.jsxs("div",{className:"flex items-center gap-2",children:[_.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FFD84D]",children:_.jsx(qg,{className:"h-4 w-4 text-[#18181B]"})}),_.jsx("h2",{className:"font-display text-lg font-extrabold text-[#18181B] sm:text-xl",children:"Ready for your real numbers"})]}),_.jsx("p",{className:"mt-1 text-xs font-semibold text-[#52525B] sm:text-sm",children:"No demo data is loaded. Everything you add stays privately in this browser — export a backup anytime from Data & Backup."})]}),_.jsxs("div",{className:"flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap",children:[_.jsxs("button",{type:"button",onClick:()=>vt(D,'[data-testid="goal-title-input"]'),className:"zine-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FFD84D] px-3 py-2 text-xs font-extrabold text-[#18181B]",children:[_.jsx("span",{children:"1. Set Goal"}),_.jsx($u,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"})]}),_.jsxs("button",{type:"button",onClick:()=>vt(L,'[data-testid="entry-amount-input"]'),className:"zine-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#3B5BFF] px-3 py-2 text-xs font-extrabold text-white",children:[_.jsx("span",{children:"2. Log Entry"}),_.jsx($u,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"})]}),_.jsxs("button",{type:"button",onClick:()=>vt(R,'[data-testid="budget-limit-input"]'),className:"zine-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#B8F26B] px-3 py-2 text-xs font-extrabold text-[#18181B]",children:[_.jsx("span",{children:"3. Set Budget"}),_.jsx($u,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"})]})]})]}),_.jsxs("section",{"aria-label":"Dashboard overview and 3D savings vault",className:"grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start",children:[_.jsxs("div",{className:"min-w-0 space-y-4 lg:col-span-7",children:[_.jsx(ty,{totalReceived:P.totalReceived,totalSpent:P.totalSpent,currentBalance:P.currentBalance}),_.jsx("div",{ref:D,children:_.jsx(ny,{goal:r.goal,progress:P.goalProgress,onUpdateGoal:k,onClearGoal:ie})})]}),_.jsx("div",{className:"min-w-0 lg:col-span-5",children:_.jsx(Rb,{progressPercent:((ot=P.goalProgress)==null?void 0:ot.progressPercent)??0,currentBalance:P.currentBalance,goalTarget:((Ke=r.goal)==null?void 0:Ke.targetAmount)??null,goalTitle:((Et=r.goal)==null?void 0:Et.title)??"",streakDays:P.noSpendStreak.currentStreak,budgetStatus:((Ge=P.monthlyBudget)==null?void 0:Ge.status)??"unset",lastImpulse:S})})]}),_.jsx(iy,{alerts:N}),_.jsxs("section",{"aria-label":"Spending breakdown, monthly budget, and no-spend streak",className:"grid grid-cols-1 gap-6 lg:grid-cols-12",children:[_.jsx("div",{className:"min-w-0 lg:col-span-5",children:_.jsx(ry,{breakdown:P.categoryBreakdown,totalSpent:P.totalSpent})}),_.jsxs("div",{className:"grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-7",children:[_.jsx("div",{ref:R,className:"flex min-w-0 flex-col",children:_.jsx(Pb,{budget:P.monthlyBudget,thisMonthSpent:fe,onUpdateBudget:Pe,onClearBudget:J})}),_.jsx(Db,{streak:P.noSpendStreak})]})]}),_.jsxs("section",{"aria-label":"Savings milestones and local money coach",className:"grid grid-cols-1 gap-6 lg:grid-cols-12",children:[_.jsx("div",{className:"min-w-0 lg:col-span-5",children:_.jsx(Lb,{badges:P.badges})}),_.jsx("div",{className:"min-w-0 lg:col-span-7",children:_.jsx(Ib,{report:H})})]}),_.jsxs("section",{"aria-label":"Pocket money entry form and ledger history",className:"grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start",children:[_.jsx("div",{ref:L,className:"min-w-0 lg:col-span-5",children:_.jsx(Bb,{editingEntry:se,onSaveEntry:V,onCancelEdit:()=>l(null)},se?`edit-${se.id}-${se.updatedAt}`:"new-entry")}),_.jsx("div",{className:"min-w-0 lg:col-span-7",children:_.jsx(Ob,{entries:re,allEntriesCount:r.entries.length,allEntryCategories:K,filter:t,editingEntryId:o,onChangeFilter:s,onClearFilter:()=>s(Sl),onEditEntry:ue,onDeleteEntry:oe})})]})]}),_.jsx("footer",{className:"mt-8 border-t-2 border-[#18181B] bg-[#F3EFE4] py-4",children:_.jsxs("div",{className:"mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 text-xs font-semibold text-[#52525B] sm:px-6",children:[_.jsxs("span",{children:["MoneyWise • Personal pocket ledger",r.studentName?` (${r.studentName})`:""," • Saved privately in browser storage"]}),_.jsx("span",{children:"Zero login • Zero servers • Zero external APIs"})]})})]}):_.jsx(Gb,{soundEnabled:u,onToggleSound:Se,existingPass:Gt?y:null,onEnterAsGuest:gt,onEnterWithGoogle:Rt})}F_.createRoot(document.getElementById("root")).render(_.jsx(Te.StrictMode,{children:_.jsx(jb,{})}));
