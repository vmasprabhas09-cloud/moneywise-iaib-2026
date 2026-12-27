(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var Cu={exports:{}},Ya={},Ru={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gp;function L_(){if(Gp)return xt;Gp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.iterator;function v(F){return F===null||typeof F!="object"?null:(F=g&&F[g]||F["@@iterator"],typeof F=="function"?F:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,b={};function y(F,ie,Ie){this.props=F,this.context=ie,this.refs=b,this.updater=Ie||S}y.prototype.isReactComponent={},y.prototype.setState=function(F,ie){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,ie,"setState")},y.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function x(){}x.prototype=y.prototype;function U(F,ie,Ie){this.props=F,this.context=ie,this.refs=b,this.updater=Ie||S}var N=U.prototype=new x;N.constructor=U,T(N,y.prototype),N.isPureReactComponent=!0;var R=Array.isArray,$=Object.prototype.hasOwnProperty,B={current:null},L={key:!0,ref:!0,__self:!0,__source:!0};function z(F,ie,Ie){var ee,he={},we=null,xe=null;if(ie!=null)for(ee in ie.ref!==void 0&&(xe=ie.ref),ie.key!==void 0&&(we=""+ie.key),ie)$.call(ie,ee)&&!L.hasOwnProperty(ee)&&(he[ee]=ie[ee]);var Te=arguments.length-2;if(Te===1)he.children=Ie;else if(1<Te){for(var Ne=Array(Te),Ze=0;Ze<Te;Ze++)Ne[Ze]=arguments[Ze+2];he.children=Ne}if(F&&F.defaultProps)for(ee in Te=F.defaultProps,Te)he[ee]===void 0&&(he[ee]=Te[ee]);return{$$typeof:s,type:F,key:we,ref:xe,props:he,_owner:B.current}}function P(F,ie){return{$$typeof:s,type:F.type,key:ie,ref:F.ref,props:F.props,_owner:F._owner}}function C(F){return typeof F=="object"&&F!==null&&F.$$typeof===s}function k(F){var ie={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Ie){return ie[Ie]})}var K=/\/+/g;function q(F,ie){return typeof F=="object"&&F!==null&&F.key!=null?k(""+F.key):ie.toString(36)}function ce(F,ie,Ie,ee,he){var we=typeof F;(we==="undefined"||we==="boolean")&&(F=null);var xe=!1;if(F===null)xe=!0;else switch(we){case"string":case"number":xe=!0;break;case"object":switch(F.$$typeof){case s:case e:xe=!0}}if(xe)return xe=F,he=he(xe),F=ee===""?"."+q(xe,0):ee,R(he)?(Ie="",F!=null&&(Ie=F.replace(K,"$&/")+"/"),ce(he,ie,Ie,"",function(Ze){return Ze})):he!=null&&(C(he)&&(he=P(he,Ie+(!he.key||xe&&xe.key===he.key?"":(""+he.key).replace(K,"$&/")+"/")+F)),ie.push(he)),1;if(xe=0,ee=ee===""?".":ee+":",R(F))for(var Te=0;Te<F.length;Te++){we=F[Te];var Ne=ee+q(we,Te);xe+=ce(we,ie,Ie,Ne,he)}else if(Ne=v(F),typeof Ne=="function")for(F=Ne.call(F),Te=0;!(we=F.next()).done;)we=we.value,Ne=ee+q(we,Te++),xe+=ce(we,ie,Ie,Ne,he);else if(we==="object")throw ie=String(F),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return xe}function oe(F,ie,Ie){if(F==null)return F;var ee=[],he=0;return ce(F,ee,"","",function(we){return ie.call(Ie,we,he++)}),ee}function ae(F){if(F._status===-1){var ie=F._result;ie=ie(),ie.then(function(Ie){(F._status===0||F._status===-1)&&(F._status=1,F._result=Ie)},function(Ie){(F._status===0||F._status===-1)&&(F._status=2,F._result=Ie)}),F._status===-1&&(F._status=0,F._result=ie)}if(F._status===1)return F._result.default;throw F._result}var ue={current:null},V={transition:null},de={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:V,ReactCurrentOwner:B};function le(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:oe,forEach:function(F,ie,Ie){oe(F,function(){ie.apply(this,arguments)},Ie)},count:function(F){var ie=0;return oe(F,function(){ie++}),ie},toArray:function(F){return oe(F,function(ie){return ie})||[]},only:function(F){if(!C(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},xt.Component=y,xt.Fragment=t,xt.Profiler=o,xt.PureComponent=U,xt.StrictMode=r,xt.Suspense=h,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=de,xt.act=le,xt.cloneElement=function(F,ie,Ie){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var ee=T({},F.props),he=F.key,we=F.ref,xe=F._owner;if(ie!=null){if(ie.ref!==void 0&&(we=ie.ref,xe=B.current),ie.key!==void 0&&(he=""+ie.key),F.type&&F.type.defaultProps)var Te=F.type.defaultProps;for(Ne in ie)$.call(ie,Ne)&&!L.hasOwnProperty(Ne)&&(ee[Ne]=ie[Ne]===void 0&&Te!==void 0?Te[Ne]:ie[Ne])}var Ne=arguments.length-2;if(Ne===1)ee.children=Ie;else if(1<Ne){Te=Array(Ne);for(var Ze=0;Ze<Ne;Ze++)Te[Ze]=arguments[Ze+2];ee.children=Te}return{$$typeof:s,type:F.type,key:he,ref:we,props:ee,_owner:xe}},xt.createContext=function(F){return F={$$typeof:u,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},xt.createElement=z,xt.createFactory=function(F){var ie=z.bind(null,F);return ie.type=F,ie},xt.createRef=function(){return{current:null}},xt.forwardRef=function(F){return{$$typeof:d,render:F}},xt.isValidElement=C,xt.lazy=function(F){return{$$typeof:_,_payload:{_status:-1,_result:F},_init:ae}},xt.memo=function(F,ie){return{$$typeof:m,type:F,compare:ie===void 0?null:ie}},xt.startTransition=function(F){var ie=V.transition;V.transition={};try{F()}finally{V.transition=ie}},xt.unstable_act=le,xt.useCallback=function(F,ie){return ue.current.useCallback(F,ie)},xt.useContext=function(F){return ue.current.useContext(F)},xt.useDebugValue=function(){},xt.useDeferredValue=function(F){return ue.current.useDeferredValue(F)},xt.useEffect=function(F,ie){return ue.current.useEffect(F,ie)},xt.useId=function(){return ue.current.useId()},xt.useImperativeHandle=function(F,ie,Ie){return ue.current.useImperativeHandle(F,ie,Ie)},xt.useInsertionEffect=function(F,ie){return ue.current.useInsertionEffect(F,ie)},xt.useLayoutEffect=function(F,ie){return ue.current.useLayoutEffect(F,ie)},xt.useMemo=function(F,ie){return ue.current.useMemo(F,ie)},xt.useReducer=function(F,ie,Ie){return ue.current.useReducer(F,ie,Ie)},xt.useRef=function(F){return ue.current.useRef(F)},xt.useState=function(F){return ue.current.useState(F)},xt.useSyncExternalStore=function(F,ie,Ie){return ue.current.useSyncExternalStore(F,ie,Ie)},xt.useTransition=function(){return ue.current.useTransition()},xt.version="18.3.1",xt}var Wp;function ef(){return Wp||(Wp=1,Ru.exports=L_()),Ru.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp;function I_(){if(jp)return Ya;jp=1;var s=ef(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,m){var _,g={},v=null,S=null;m!==void 0&&(v=""+m),h.key!==void 0&&(v=""+h.key),h.ref!==void 0&&(S=h.ref);for(_ in h)r.call(h,_)&&!l.hasOwnProperty(_)&&(g[_]=h[_]);if(d&&d.defaultProps)for(_ in h=d.defaultProps,h)g[_]===void 0&&(g[_]=h[_]);return{$$typeof:e,type:d,key:v,ref:S,props:g,_owner:o.current}}return Ya.Fragment=t,Ya.jsx=u,Ya.jsxs=u,Ya}var Xp;function U_(){return Xp||(Xp=1,Cu.exports=I_()),Cu.exports}var E=U_(),tt=ef(),dl={},Pu={exports:{}},Un={},Du={exports:{}},Nu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yp;function F_(){return Yp||(Yp=1,(function(s){function e(V,de){var le=V.length;V.push(de);e:for(;0<le;){var F=le-1>>>1,ie=V[F];if(0<o(ie,de))V[F]=de,V[le]=ie,le=F;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var de=V[0],le=V.pop();if(le!==de){V[0]=le;e:for(var F=0,ie=V.length,Ie=ie>>>1;F<Ie;){var ee=2*(F+1)-1,he=V[ee],we=ee+1,xe=V[we];if(0>o(he,le))we<ie&&0>o(xe,he)?(V[F]=xe,V[we]=le,F=we):(V[F]=he,V[ee]=le,F=ee);else if(we<ie&&0>o(xe,le))V[F]=xe,V[we]=le,F=we;else break e}}return de}function o(V,de){var le=V.sortIndex-de.sortIndex;return le!==0?le:V.id-de.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var h=[],m=[],_=1,g=null,v=3,S=!1,T=!1,b=!1,y=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(V){for(var de=t(m);de!==null;){if(de.callback===null)r(m);else if(de.startTime<=V)r(m),de.sortIndex=de.expirationTime,e(h,de);else break;de=t(m)}}function R(V){if(b=!1,N(V),!T)if(t(h)!==null)T=!0,ae($);else{var de=t(m);de!==null&&ue(R,de.startTime-V)}}function $(V,de){T=!1,b&&(b=!1,x(z),z=-1),S=!0;var le=v;try{for(N(de),g=t(h);g!==null&&(!(g.expirationTime>de)||V&&!k());){var F=g.callback;if(typeof F=="function"){g.callback=null,v=g.priorityLevel;var ie=F(g.expirationTime<=de);de=s.unstable_now(),typeof ie=="function"?g.callback=ie:g===t(h)&&r(h),N(de)}else r(h);g=t(h)}if(g!==null)var Ie=!0;else{var ee=t(m);ee!==null&&ue(R,ee.startTime-de),Ie=!1}return Ie}finally{g=null,v=le,S=!1}}var B=!1,L=null,z=-1,P=5,C=-1;function k(){return!(s.unstable_now()-C<P)}function K(){if(L!==null){var V=s.unstable_now();C=V;var de=!0;try{de=L(!0,V)}finally{de?q():(B=!1,L=null)}}else B=!1}var q;if(typeof U=="function")q=function(){U(K)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,oe=ce.port2;ce.port1.onmessage=K,q=function(){oe.postMessage(null)}}else q=function(){y(K,0)};function ae(V){L=V,B||(B=!0,q())}function ue(V,de){z=y(function(){V(s.unstable_now())},de)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){T||S||(T=!0,ae($))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(V){switch(v){case 1:case 2:case 3:var de=3;break;default:de=v}var le=v;v=de;try{return V()}finally{v=le}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,de){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var le=v;v=V;try{return de()}finally{v=le}},s.unstable_scheduleCallback=function(V,de,le){var F=s.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?F+le:F):le=F,V){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=le+ie,V={id:_++,callback:de,priorityLevel:V,startTime:le,expirationTime:ie,sortIndex:-1},le>F?(V.sortIndex=le,e(m,V),t(h)===null&&V===t(m)&&(b?(x(z),z=-1):b=!0,ue(R,le-F))):(V.sortIndex=ie,e(h,V),T||S||(T=!0,ae($))),V},s.unstable_shouldYield=k,s.unstable_wrapCallback=function(V){var de=v;return function(){var le=v;v=de;try{return V.apply(this,arguments)}finally{v=le}}}})(Nu)),Nu}var $p;function k_(){return $p||($p=1,Du.exports=F_()),Du.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qp;function O_(){if(qp)return Un;qp=1;var s=ef(),e=k_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},g={};function v(n){return h.call(g,n)?!0:h.call(_,n)?!1:m.test(n)?g[n]=!0:(_[n]=!0,!1)}function S(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function T(n,i,a,c){if(i===null||typeof i>"u"||S(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function b(n,i,a,c,f,p,M){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=p,this.removeEmptyString=M}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new b(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new b(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new b(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new b(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new b(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new b(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new b(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new b(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new b(n,5,!1,n.toLowerCase(),null,!1,!1)});var x=/[\-:]([a-z])/g;function U(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(x,U);y[i]=new b(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(x,U);y[i]=new b(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(x,U);y[i]=new b(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new b(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new b("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new b(n,1,!1,n.toLowerCase(),null,!0,!0)});function N(n,i,a,c){var f=y.hasOwnProperty(i)?y[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(T(i,a,f,c)&&(a=null),c||f===null?v(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,c=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var R=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,$=Symbol.for("react.element"),B=Symbol.for("react.portal"),L=Symbol.for("react.fragment"),z=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),k=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),ce=Symbol.for("react.suspense_list"),oe=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),ue=Symbol.for("react.offscreen"),V=Symbol.iterator;function de(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var le=Object.assign,F;function ie(n){if(F===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+n}var Ie=!1;function ee(n,i){if(!n||Ie)return"";Ie=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var c=re}Reflect.construct(n,[],i)}else{try{i.call()}catch(re){c=re}n.call(i.prototype)}else{try{throw Error()}catch(re){c=re}n()}}catch(re){if(re&&c&&typeof re.stack=="string"){for(var f=re.stack.split(`
`),p=c.stack.split(`
`),M=f.length-1,I=p.length-1;1<=M&&0<=I&&f[M]!==p[I];)I--;for(;1<=M&&0<=I;M--,I--)if(f[M]!==p[I]){if(M!==1||I!==1)do if(M--,I--,0>I||f[M]!==p[I]){var H=`
`+f[M].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=M&&0<=I);break}}}finally{Ie=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ie(n):""}function he(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=ee(n.type,!1),n;case 11:return n=ee(n.type.render,!1),n;case 1:return n=ee(n.type,!0),n;default:return""}}function we(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case L:return"Fragment";case B:return"Portal";case P:return"Profiler";case z:return"StrictMode";case q:return"Suspense";case ce:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case k:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case K:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case oe:return i=n.displayName||null,i!==null?i:we(n.type)||"Memo";case ae:i=n._payload,n=n._init;try{return we(n(i))}catch{}}return null}function xe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return we(i);case 8:return i===z?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Te(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ne(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ze(n){var i=Ne(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,p=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){c=""+M,p.call(this,M)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(M){c=""+M},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Et(n){n._valueTracker||(n._valueTracker=Ze(n))}function gt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Ne(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Pt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function j(n,i){var a=i.checked;return le({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Jt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Te(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ut(n,i){i=i.checked,i!=null&&N(n,"checked",i,!1)}function lt(n,i){ut(n,i);var a=Te(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?wt(n,i.type,a):i.hasOwnProperty("defaultValue")&&wt(n,i.type,Te(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ke(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function wt(n,i,a){(i!=="number"||Pt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ye=Array.isArray;function D(n,i,a,c){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Te(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function A(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return le({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function te(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ye(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Te(a)}}function me(n,i){var a=Te(i.value),c=Te(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function ge(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function He(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Re,Le=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Re=Re||document.createElement("div"),Re.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Re.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ct(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var ye={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ue=["Webkit","ms","Moz","O"];Object.keys(ye).forEach(function(n){Ue.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),ye[i]=ye[n]})});function We(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||ye.hasOwnProperty(n)&&ye[n]?(""+i).trim():i+"px"}function Qe(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,f=We(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,f):n[a]=f}}var ke=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function dt(n,i){if(i){if(ke[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function nt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mt=null;function W(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var be=null,se=null,fe=null;function Ce(n){if(n=Na(n)){if(typeof be!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ao(i),be(n.stateNode,n.type,i))}}function Pe(n){se?fe?fe.push(n):fe=[n]:se=n}function it(){if(se){var n=se,i=fe;if(fe=se=null,Ce(n),i)for(n=0;n<i.length;n++)Ce(i[n])}}function Dt(n,i){return n(i)}function jt(){}var _t=!1;function $t(n,i,a){if(_t)return n(i,a);_t=!0;try{return Dt(n,i,a)}finally{_t=!1,(se!==null||fe!==null)&&(jt(),it())}}function on(n,i){var a=n.stateNode;if(a===null)return null;var c=Ao(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Oi=!1;if(d)try{var ci={};Object.defineProperty(ci,"passive",{get:function(){Oi=!0}}),window.addEventListener("test",ci,ci),window.removeEventListener("test",ci,ci)}catch{Oi=!1}function $n(n,i,a,c,f,p,M,I,H){var re=Array.prototype.slice.call(arguments,3);try{i.apply(a,re)}catch(ve){this.onError(ve)}}var qn=!1,Ci=null,ui=!1,di=null,hs={onError:function(n){qn=!0,Ci=n}};function or(n,i,a,c,f,p,M,I,H){qn=!1,Ci=null,$n.apply(hs,arguments)}function ps(n,i,a,c,f,p,M,I,H){if(or.apply(this,arguments),qn){if(qn){var re=Ci;qn=!1,Ci=null}else throw Error(t(198));ui||(ui=!0,di=re)}}function Kn(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function ms(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Or(n){if(Kn(n)!==n)throw Error(t(188))}function ma(n){var i=n.alternate;if(!i){if(i=Kn(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var f=a.return;if(f===null)break;var p=f.alternate;if(p===null){if(c=f.return,c!==null){a=c;continue}break}if(f.child===p.child){for(p=f.child;p;){if(p===a)return Or(f),n;if(p===c)return Or(f),i;p=p.sibling}throw Error(t(188))}if(a.return!==c.return)a=f,c=p;else{for(var M=!1,I=f.child;I;){if(I===a){M=!0,a=f,c=p;break}if(I===c){M=!0,c=f,a=p;break}I=I.sibling}if(!M){for(I=p.child;I;){if(I===a){M=!0,a=p,c=f;break}if(I===c){M=!0,c=p,a=f;break}I=I.sibling}if(!M)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function w(n){return n=ma(n),n!==null?O(n):null}function O(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=O(n);if(i!==null)return i;n=n.sibling}return null}var X=e.unstable_scheduleCallback,ne=e.unstable_cancelCallback,Y=e.unstable_shouldYield,Me=e.unstable_requestPaint,Se=e.unstable_now,Ve=e.unstable_getCurrentPriorityLevel,Be=e.unstable_ImmediatePriority,rt=e.unstable_UserBlockingPriority,at=e.unstable_NormalPriority,je=e.unstable_LowPriority,Mt=e.unstable_IdlePriority,Rt=null,yt=null;function mn(n){if(yt&&typeof yt.onCommitFiberRoot=="function")try{yt.onCommitFiberRoot(Rt,n,void 0,(n.current.flags&128)===128)}catch{}}var ft=Math.clz32?Math.clz32:bt,qe=Math.log,fi=Math.LN2;function bt(n){return n>>>=0,n===0?32:31-(qe(n)/fi|0)|0}var gn=64,hi=4194304;function en(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ri(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,f=n.suspendedLanes,p=n.pingedLanes,M=a&268435455;if(M!==0){var I=M&~f;I!==0?c=en(I):(p&=M,p!==0&&(c=en(p)))}else M=a&~f,M!==0?c=en(M):p!==0&&(c=en(p));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,p=i&-i,f>=p||f===16&&(p&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-ft(i),f=1<<a,c|=n[a],i&=~f;return c}function Ut(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,p=n.pendingLanes;0<p;){var M=31-ft(p),I=1<<M,H=f[M];H===-1?((I&a)===0||(I&c)!==0)&&(f[M]=Ut(I,i)):H<=i&&(n.expiredLanes|=I),p&=~I}}function Bi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Tn(){var n=gn;return gn<<=1,(gn&4194240)===0&&(gn=64),n}function Qn(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Rn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ft(i),n[i]=a}function co(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-ft(a),p=1<<f;i[f]=0,c[f]=-1,n[f]=-1,a&=~p}}function Zl(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-ft(a),f=1<<c;f&i|n[c]&i&&(n[c]|=i),a&=~f}}var Nt=0;function Sf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Mf,Ql,Ef,wf,Tf,Jl=!1,uo=[],lr=null,cr=null,ur=null,ga=new Map,_a=new Map,dr=[],t0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Af(n,i){switch(n){case"focusin":case"focusout":lr=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":ga.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":_a.delete(i.pointerId)}}function xa(n,i,a,c,f,p){return n===null||n.nativeEvent!==p?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:p,targetContainers:[f]},i!==null&&(i=Na(i),i!==null&&Ql(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function n0(n,i,a,c,f){switch(i){case"focusin":return lr=xa(lr,n,i,a,c,f),!0;case"dragenter":return cr=xa(cr,n,i,a,c,f),!0;case"mouseover":return ur=xa(ur,n,i,a,c,f),!0;case"pointerover":var p=f.pointerId;return ga.set(p,xa(ga.get(p)||null,n,i,a,c,f)),!0;case"gotpointercapture":return p=f.pointerId,_a.set(p,xa(_a.get(p)||null,n,i,a,c,f)),!0}return!1}function bf(n){var i=Br(n.target);if(i!==null){var a=Kn(i);if(a!==null){if(i=a.tag,i===13){if(i=ms(a),i!==null){n.blockedOn=i,Tf(n.priority,function(){Ef(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function fo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=tc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);mt=c,a.target.dispatchEvent(c),mt=null}else return i=Na(a),i!==null&&Ql(i),n.blockedOn=a,!1;i.shift()}return!0}function Cf(n,i,a){fo(n)&&a.delete(i)}function i0(){Jl=!1,lr!==null&&fo(lr)&&(lr=null),cr!==null&&fo(cr)&&(cr=null),ur!==null&&fo(ur)&&(ur=null),ga.forEach(Cf),_a.forEach(Cf)}function va(n,i){n.blockedOn===i&&(n.blockedOn=null,Jl||(Jl=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,i0)))}function ya(n){function i(f){return va(f,n)}if(0<uo.length){va(uo[0],n);for(var a=1;a<uo.length;a++){var c=uo[a];c.blockedOn===n&&(c.blockedOn=null)}}for(lr!==null&&va(lr,n),cr!==null&&va(cr,n),ur!==null&&va(ur,n),ga.forEach(i),_a.forEach(i),a=0;a<dr.length;a++)c=dr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<dr.length&&(a=dr[0],a.blockedOn===null);)bf(a),a.blockedOn===null&&dr.shift()}var gs=R.ReactCurrentBatchConfig,ho=!0;function r0(n,i,a,c){var f=Nt,p=gs.transition;gs.transition=null;try{Nt=1,ec(n,i,a,c)}finally{Nt=f,gs.transition=p}}function s0(n,i,a,c){var f=Nt,p=gs.transition;gs.transition=null;try{Nt=4,ec(n,i,a,c)}finally{Nt=f,gs.transition=p}}function ec(n,i,a,c){if(ho){var f=tc(n,i,a,c);if(f===null)xc(n,i,c,po,a),Af(n,c);else if(n0(f,n,i,a,c))c.stopPropagation();else if(Af(n,c),i&4&&-1<t0.indexOf(n)){for(;f!==null;){var p=Na(f);if(p!==null&&Mf(p),p=tc(n,i,a,c),p===null&&xc(n,i,c,po,a),p===f)break;f=p}f!==null&&c.stopPropagation()}else xc(n,i,c,null,a)}}var po=null;function tc(n,i,a,c){if(po=null,n=W(c),n=Br(n),n!==null)if(i=Kn(n),i===null)n=null;else if(a=i.tag,a===13){if(n=ms(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return po=n,null}function Rf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ve()){case Be:return 1;case rt:return 4;case at:case je:return 16;case Mt:return 536870912;default:return 16}default:return 16}}var fr=null,nc=null,mo=null;function Pf(){if(mo)return mo;var n,i=nc,a=i.length,c,f="value"in fr?fr.value:fr.textContent,p=f.length;for(n=0;n<a&&i[n]===f[n];n++);var M=a-n;for(c=1;c<=M&&i[a-c]===f[p-c];c++);return mo=f.slice(n,1<c?1-c:void 0)}function go(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function _o(){return!0}function Df(){return!1}function Hn(n){function i(a,c,f,p,M){this._reactName=a,this._targetInst=f,this.type=c,this.nativeEvent=p,this.target=M,this.currentTarget=null;for(var I in n)n.hasOwnProperty(I)&&(a=n[I],this[I]=a?a(p):p[I]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?_o:Df,this.isPropagationStopped=Df,this}return le(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=_o)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=_o)},persist:function(){},isPersistent:_o}),i}var _s={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ic=Hn(_s),Sa=le({},_s,{view:0,detail:0}),a0=Hn(Sa),rc,sc,Ma,xo=le({},Sa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:oc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ma&&(Ma&&n.type==="mousemove"?(rc=n.screenX-Ma.screenX,sc=n.screenY-Ma.screenY):sc=rc=0,Ma=n),rc)},movementY:function(n){return"movementY"in n?n.movementY:sc}}),Nf=Hn(xo),o0=le({},xo,{dataTransfer:0}),l0=Hn(o0),c0=le({},Sa,{relatedTarget:0}),ac=Hn(c0),u0=le({},_s,{animationName:0,elapsedTime:0,pseudoElement:0}),d0=Hn(u0),f0=le({},_s,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),h0=Hn(f0),p0=le({},_s,{data:0}),Lf=Hn(p0),m0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},g0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function x0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=_0[n])?!!i[n]:!1}function oc(){return x0}var v0=le({},Sa,{key:function(n){if(n.key){var i=m0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=go(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?g0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:oc,charCode:function(n){return n.type==="keypress"?go(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?go(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),y0=Hn(v0),S0=le({},xo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),If=Hn(S0),M0=le({},Sa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:oc}),E0=Hn(M0),w0=le({},_s,{propertyName:0,elapsedTime:0,pseudoElement:0}),T0=Hn(w0),A0=le({},xo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),b0=Hn(A0),C0=[9,13,27,32],lc=d&&"CompositionEvent"in window,Ea=null;d&&"documentMode"in document&&(Ea=document.documentMode);var R0=d&&"TextEvent"in window&&!Ea,Uf=d&&(!lc||Ea&&8<Ea&&11>=Ea),Ff=" ",kf=!1;function Of(n,i){switch(n){case"keyup":return C0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var xs=!1;function P0(n,i){switch(n){case"compositionend":return Bf(i);case"keypress":return i.which!==32?null:(kf=!0,Ff);case"textInput":return n=i.data,n===Ff&&kf?null:n;default:return null}}function D0(n,i){if(xs)return n==="compositionend"||!lc&&Of(n,i)?(n=Pf(),mo=nc=fr=null,xs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Uf&&i.locale!=="ko"?null:i.data;default:return null}}var N0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!N0[n.type]:i==="textarea"}function Hf(n,i,a,c){Pe(c),i=Eo(i,"onChange"),0<i.length&&(a=new ic("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var wa=null,Ta=null;function L0(n){sh(n,0)}function vo(n){var i=Es(n);if(gt(i))return n}function I0(n,i){if(n==="change")return i}var Vf=!1;if(d){var cc;if(d){var uc="oninput"in document;if(!uc){var Gf=document.createElement("div");Gf.setAttribute("oninput","return;"),uc=typeof Gf.oninput=="function"}cc=uc}else cc=!1;Vf=cc&&(!document.documentMode||9<document.documentMode)}function Wf(){wa&&(wa.detachEvent("onpropertychange",jf),Ta=wa=null)}function jf(n){if(n.propertyName==="value"&&vo(Ta)){var i=[];Hf(i,Ta,n,W(n)),$t(L0,i)}}function U0(n,i,a){n==="focusin"?(Wf(),wa=i,Ta=a,wa.attachEvent("onpropertychange",jf)):n==="focusout"&&Wf()}function F0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return vo(Ta)}function k0(n,i){if(n==="click")return vo(i)}function O0(n,i){if(n==="input"||n==="change")return vo(i)}function B0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var pi=typeof Object.is=="function"?Object.is:B0;function Aa(n,i){if(pi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var f=a[c];if(!h.call(i,f)||!pi(n[f],i[f]))return!1}return!0}function Xf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Yf(n,i){var a=Xf(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Xf(a)}}function $f(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?$f(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function qf(){for(var n=window,i=Pt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Pt(n.document)}return i}function dc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function z0(n){var i=qf(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&$f(a.ownerDocument.documentElement,a)){if(c!==null&&dc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,p=Math.min(c.start,f);c=c.end===void 0?p:Math.min(c.end,f),!n.extend&&p>c&&(f=c,c=p,p=f),f=Yf(a,p);var M=Yf(a,c);f&&M&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==M.node||n.focusOffset!==M.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),p>c?(n.addRange(i),n.extend(M.node,M.offset)):(i.setEnd(M.node,M.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var H0=d&&"documentMode"in document&&11>=document.documentMode,vs=null,fc=null,ba=null,hc=!1;function Kf(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hc||vs==null||vs!==Pt(c)||(c=vs,"selectionStart"in c&&dc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),ba&&Aa(ba,c)||(ba=c,c=Eo(fc,"onSelect"),0<c.length&&(i=new ic("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=vs)))}function yo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ys={animationend:yo("Animation","AnimationEnd"),animationiteration:yo("Animation","AnimationIteration"),animationstart:yo("Animation","AnimationStart"),transitionend:yo("Transition","TransitionEnd")},pc={},Zf={};d&&(Zf=document.createElement("div").style,"AnimationEvent"in window||(delete ys.animationend.animation,delete ys.animationiteration.animation,delete ys.animationstart.animation),"TransitionEvent"in window||delete ys.transitionend.transition);function So(n){if(pc[n])return pc[n];if(!ys[n])return n;var i=ys[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Zf)return pc[n]=i[a];return n}var Qf=So("animationend"),Jf=So("animationiteration"),eh=So("animationstart"),th=So("transitionend"),nh=new Map,ih="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function hr(n,i){nh.set(n,i),l(i,[n])}for(var mc=0;mc<ih.length;mc++){var gc=ih[mc],V0=gc.toLowerCase(),G0=gc[0].toUpperCase()+gc.slice(1);hr(V0,"on"+G0)}hr(Qf,"onAnimationEnd"),hr(Jf,"onAnimationIteration"),hr(eh,"onAnimationStart"),hr("dblclick","onDoubleClick"),hr("focusin","onFocus"),hr("focusout","onBlur"),hr(th,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ca="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),W0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ca));function rh(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,ps(c,i,void 0,n),n.currentTarget=null}function sh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],f=c.event;c=c.listeners;e:{var p=void 0;if(i)for(var M=c.length-1;0<=M;M--){var I=c[M],H=I.instance,re=I.currentTarget;if(I=I.listener,H!==p&&f.isPropagationStopped())break e;rh(f,I,re),p=H}else for(M=0;M<c.length;M++){if(I=c[M],H=I.instance,re=I.currentTarget,I=I.listener,H!==p&&f.isPropagationStopped())break e;rh(f,I,re),p=H}}}if(ui)throw n=di,ui=!1,di=null,n}function Ot(n,i){var a=i[wc];a===void 0&&(a=i[wc]=new Set);var c=n+"__bubble";a.has(c)||(ah(i,n,2,!1),a.add(c))}function _c(n,i,a){var c=0;i&&(c|=4),ah(a,n,c,i)}var Mo="_reactListening"+Math.random().toString(36).slice(2);function Ra(n){if(!n[Mo]){n[Mo]=!0,r.forEach(function(a){a!=="selectionchange"&&(W0.has(a)||_c(a,!1,n),_c(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Mo]||(i[Mo]=!0,_c("selectionchange",!1,i))}}function ah(n,i,a,c){switch(Rf(i)){case 1:var f=r0;break;case 4:f=s0;break;default:f=ec}a=f.bind(null,i,a,n),f=void 0,!Oi||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function xc(n,i,a,c,f){var p=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var M=c.tag;if(M===3||M===4){var I=c.stateNode.containerInfo;if(I===f||I.nodeType===8&&I.parentNode===f)break;if(M===4)for(M=c.return;M!==null;){var H=M.tag;if((H===3||H===4)&&(H=M.stateNode.containerInfo,H===f||H.nodeType===8&&H.parentNode===f))return;M=M.return}for(;I!==null;){if(M=Br(I),M===null)return;if(H=M.tag,H===5||H===6){c=p=M;continue e}I=I.parentNode}}c=c.return}$t(function(){var re=p,ve=W(a),Ee=[];e:{var _e=nh.get(n);if(_e!==void 0){var Fe=ic,ze=n;switch(n){case"keypress":if(go(a)===0)break e;case"keydown":case"keyup":Fe=y0;break;case"focusin":ze="focus",Fe=ac;break;case"focusout":ze="blur",Fe=ac;break;case"beforeblur":case"afterblur":Fe=ac;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Fe=Nf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Fe=l0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Fe=E0;break;case Qf:case Jf:case eh:Fe=d0;break;case th:Fe=T0;break;case"scroll":Fe=a0;break;case"wheel":Fe=b0;break;case"copy":case"cut":case"paste":Fe=h0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Fe=If}var Ge=(i&4)!==0,qt=!Ge&&n==="scroll",Z=Ge?_e!==null?_e+"Capture":null:_e;Ge=[];for(var G=re,J;G!==null;){J=G;var Ae=J.stateNode;if(J.tag===5&&Ae!==null&&(J=Ae,Z!==null&&(Ae=on(G,Z),Ae!=null&&Ge.push(Pa(G,Ae,J)))),qt)break;G=G.return}0<Ge.length&&(_e=new Fe(_e,ze,null,a,ve),Ee.push({event:_e,listeners:Ge}))}}if((i&7)===0){e:{if(_e=n==="mouseover"||n==="pointerover",Fe=n==="mouseout"||n==="pointerout",_e&&a!==mt&&(ze=a.relatedTarget||a.fromElement)&&(Br(ze)||ze[zi]))break e;if((Fe||_e)&&(_e=ve.window===ve?ve:(_e=ve.ownerDocument)?_e.defaultView||_e.parentWindow:window,Fe?(ze=a.relatedTarget||a.toElement,Fe=re,ze=ze?Br(ze):null,ze!==null&&(qt=Kn(ze),ze!==qt||ze.tag!==5&&ze.tag!==6)&&(ze=null)):(Fe=null,ze=re),Fe!==ze)){if(Ge=Nf,Ae="onMouseLeave",Z="onMouseEnter",G="mouse",(n==="pointerout"||n==="pointerover")&&(Ge=If,Ae="onPointerLeave",Z="onPointerEnter",G="pointer"),qt=Fe==null?_e:Es(Fe),J=ze==null?_e:Es(ze),_e=new Ge(Ae,G+"leave",Fe,a,ve),_e.target=qt,_e.relatedTarget=J,Ae=null,Br(ve)===re&&(Ge=new Ge(Z,G+"enter",ze,a,ve),Ge.target=J,Ge.relatedTarget=qt,Ae=Ge),qt=Ae,Fe&&ze)t:{for(Ge=Fe,Z=ze,G=0,J=Ge;J;J=Ss(J))G++;for(J=0,Ae=Z;Ae;Ae=Ss(Ae))J++;for(;0<G-J;)Ge=Ss(Ge),G--;for(;0<J-G;)Z=Ss(Z),J--;for(;G--;){if(Ge===Z||Z!==null&&Ge===Z.alternate)break t;Ge=Ss(Ge),Z=Ss(Z)}Ge=null}else Ge=null;Fe!==null&&oh(Ee,_e,Fe,Ge,!1),ze!==null&&qt!==null&&oh(Ee,qt,ze,Ge,!0)}}e:{if(_e=re?Es(re):window,Fe=_e.nodeName&&_e.nodeName.toLowerCase(),Fe==="select"||Fe==="input"&&_e.type==="file")var Xe=I0;else if(zf(_e))if(Vf)Xe=O0;else{Xe=F0;var Je=U0}else(Fe=_e.nodeName)&&Fe.toLowerCase()==="input"&&(_e.type==="checkbox"||_e.type==="radio")&&(Xe=k0);if(Xe&&(Xe=Xe(n,re))){Hf(Ee,Xe,a,ve);break e}Je&&Je(n,_e,re),n==="focusout"&&(Je=_e._wrapperState)&&Je.controlled&&_e.type==="number"&&wt(_e,"number",_e.value)}switch(Je=re?Es(re):window,n){case"focusin":(zf(Je)||Je.contentEditable==="true")&&(vs=Je,fc=re,ba=null);break;case"focusout":ba=fc=vs=null;break;case"mousedown":hc=!0;break;case"contextmenu":case"mouseup":case"dragend":hc=!1,Kf(Ee,a,ve);break;case"selectionchange":if(H0)break;case"keydown":case"keyup":Kf(Ee,a,ve)}var et;if(lc)e:{switch(n){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else xs?Of(n,a)&&(st="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(st="onCompositionStart");st&&(Uf&&a.locale!=="ko"&&(xs||st!=="onCompositionStart"?st==="onCompositionEnd"&&xs&&(et=Pf()):(fr=ve,nc="value"in fr?fr.value:fr.textContent,xs=!0)),Je=Eo(re,st),0<Je.length&&(st=new Lf(st,n,null,a,ve),Ee.push({event:st,listeners:Je}),et?st.data=et:(et=Bf(a),et!==null&&(st.data=et)))),(et=R0?P0(n,a):D0(n,a))&&(re=Eo(re,"onBeforeInput"),0<re.length&&(ve=new Lf("onBeforeInput","beforeinput",null,a,ve),Ee.push({event:ve,listeners:re}),ve.data=et))}sh(Ee,i)})}function Pa(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Eo(n,i){for(var a=i+"Capture",c=[];n!==null;){var f=n,p=f.stateNode;f.tag===5&&p!==null&&(f=p,p=on(n,a),p!=null&&c.unshift(Pa(n,p,f)),p=on(n,i),p!=null&&c.push(Pa(n,p,f))),n=n.return}return c}function Ss(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function oh(n,i,a,c,f){for(var p=i._reactName,M=[];a!==null&&a!==c;){var I=a,H=I.alternate,re=I.stateNode;if(H!==null&&H===c)break;I.tag===5&&re!==null&&(I=re,f?(H=on(a,p),H!=null&&M.unshift(Pa(a,H,I))):f||(H=on(a,p),H!=null&&M.push(Pa(a,H,I)))),a=a.return}M.length!==0&&n.push({event:i,listeners:M})}var j0=/\r\n?/g,X0=/\u0000|\uFFFD/g;function lh(n){return(typeof n=="string"?n:""+n).replace(j0,`
`).replace(X0,"")}function wo(n,i,a){if(i=lh(i),lh(n)!==i&&a)throw Error(t(425))}function To(){}var vc=null,yc=null;function Sc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Mc=typeof setTimeout=="function"?setTimeout:void 0,Y0=typeof clearTimeout=="function"?clearTimeout:void 0,ch=typeof Promise=="function"?Promise:void 0,$0=typeof queueMicrotask=="function"?queueMicrotask:typeof ch<"u"?function(n){return ch.resolve(null).then(n).catch(q0)}:Mc;function q0(n){setTimeout(function(){throw n})}function Ec(n,i){var a=i,c=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(c===0){n.removeChild(f),ya(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=f}while(a);ya(i)}function pr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function uh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Ms=Math.random().toString(36).slice(2),Pi="__reactFiber$"+Ms,Da="__reactProps$"+Ms,zi="__reactContainer$"+Ms,wc="__reactEvents$"+Ms,K0="__reactListeners$"+Ms,Z0="__reactHandles$"+Ms;function Br(n){var i=n[Pi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[zi]||a[Pi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=uh(n);n!==null;){if(a=n[Pi])return a;n=uh(n)}return i}n=a,a=n.parentNode}return null}function Na(n){return n=n[Pi]||n[zi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Es(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ao(n){return n[Da]||null}var Tc=[],ws=-1;function mr(n){return{current:n}}function Bt(n){0>ws||(n.current=Tc[ws],Tc[ws]=null,ws--)}function kt(n,i){ws++,Tc[ws]=n.current,n.current=i}var gr={},_n=mr(gr),Pn=mr(!1),zr=gr;function Ts(n,i){var a=n.type.contextTypes;if(!a)return gr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},p;for(p in a)f[p]=i[p];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Dn(n){return n=n.childContextTypes,n!=null}function bo(){Bt(Pn),Bt(_n)}function dh(n,i,a){if(_n.current!==gr)throw Error(t(168));kt(_n,i),kt(Pn,a)}function fh(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,xe(n)||"Unknown",f));return le({},a,c)}function Co(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||gr,zr=_n.current,kt(_n,n),kt(Pn,Pn.current),!0}function hh(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=fh(n,i,zr),c.__reactInternalMemoizedMergedChildContext=n,Bt(Pn),Bt(_n),kt(_n,n)):Bt(Pn),kt(Pn,a)}var Hi=null,Ro=!1,Ac=!1;function ph(n){Hi===null?Hi=[n]:Hi.push(n)}function Q0(n){Ro=!0,ph(n)}function _r(){if(!Ac&&Hi!==null){Ac=!0;var n=0,i=Nt;try{var a=Hi;for(Nt=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Hi=null,Ro=!1}catch(f){throw Hi!==null&&(Hi=Hi.slice(n+1)),X(Be,_r),f}finally{Nt=i,Ac=!1}}return null}var As=[],bs=0,Po=null,Do=0,Jn=[],ei=0,Hr=null,Vi=1,Gi="";function Vr(n,i){As[bs++]=Do,As[bs++]=Po,Po=n,Do=i}function mh(n,i,a){Jn[ei++]=Vi,Jn[ei++]=Gi,Jn[ei++]=Hr,Hr=n;var c=Vi;n=Gi;var f=32-ft(c)-1;c&=~(1<<f),a+=1;var p=32-ft(i)+f;if(30<p){var M=f-f%5;p=(c&(1<<M)-1).toString(32),c>>=M,f-=M,Vi=1<<32-ft(i)+f|a<<f|c,Gi=p+n}else Vi=1<<p|a<<f|c,Gi=n}function bc(n){n.return!==null&&(Vr(n,1),mh(n,1,0))}function Cc(n){for(;n===Po;)Po=As[--bs],As[bs]=null,Do=As[--bs],As[bs]=null;for(;n===Hr;)Hr=Jn[--ei],Jn[ei]=null,Gi=Jn[--ei],Jn[ei]=null,Vi=Jn[--ei],Jn[ei]=null}var Vn=null,Gn=null,Ht=!1,mi=null;function gh(n,i){var a=ri(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function _h(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Vn=n,Gn=pr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Vn=n,Gn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Hr!==null?{id:Vi,overflow:Gi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ri(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Vn=n,Gn=null,!0):!1;default:return!1}}function Rc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Pc(n){if(Ht){var i=Gn;if(i){var a=i;if(!_h(n,i)){if(Rc(n))throw Error(t(418));i=pr(a.nextSibling);var c=Vn;i&&_h(n,i)?gh(c,a):(n.flags=n.flags&-4097|2,Ht=!1,Vn=n)}}else{if(Rc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Ht=!1,Vn=n}}}function xh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Vn=n}function No(n){if(n!==Vn)return!1;if(!Ht)return xh(n),Ht=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Sc(n.type,n.memoizedProps)),i&&(i=Gn)){if(Rc(n))throw vh(),Error(t(418));for(;i;)gh(n,i),i=pr(i.nextSibling)}if(xh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Gn=pr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Gn=null}}else Gn=Vn?pr(n.stateNode.nextSibling):null;return!0}function vh(){for(var n=Gn;n;)n=pr(n.nextSibling)}function Cs(){Gn=Vn=null,Ht=!1}function Dc(n){mi===null?mi=[n]:mi.push(n)}var J0=R.ReactCurrentBatchConfig;function La(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var f=c,p=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(M){var I=f.refs;M===null?delete I[p]:I[p]=M},i._stringRef=p,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Lo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function yh(n){var i=n._init;return i(n._payload)}function Sh(n){function i(Z,G){if(n){var J=Z.deletions;J===null?(Z.deletions=[G],Z.flags|=16):J.push(G)}}function a(Z,G){if(!n)return null;for(;G!==null;)i(Z,G),G=G.sibling;return null}function c(Z,G){for(Z=new Map;G!==null;)G.key!==null?Z.set(G.key,G):Z.set(G.index,G),G=G.sibling;return Z}function f(Z,G){return Z=Tr(Z,G),Z.index=0,Z.sibling=null,Z}function p(Z,G,J){return Z.index=J,n?(J=Z.alternate,J!==null?(J=J.index,J<G?(Z.flags|=2,G):J):(Z.flags|=2,G)):(Z.flags|=1048576,G)}function M(Z){return n&&Z.alternate===null&&(Z.flags|=2),Z}function I(Z,G,J,Ae){return G===null||G.tag!==6?(G=Mu(J,Z.mode,Ae),G.return=Z,G):(G=f(G,J),G.return=Z,G)}function H(Z,G,J,Ae){var Xe=J.type;return Xe===L?ve(Z,G,J.props.children,Ae,J.key):G!==null&&(G.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===ae&&yh(Xe)===G.type)?(Ae=f(G,J.props),Ae.ref=La(Z,G,J),Ae.return=Z,Ae):(Ae=il(J.type,J.key,J.props,null,Z.mode,Ae),Ae.ref=La(Z,G,J),Ae.return=Z,Ae)}function re(Z,G,J,Ae){return G===null||G.tag!==4||G.stateNode.containerInfo!==J.containerInfo||G.stateNode.implementation!==J.implementation?(G=Eu(J,Z.mode,Ae),G.return=Z,G):(G=f(G,J.children||[]),G.return=Z,G)}function ve(Z,G,J,Ae,Xe){return G===null||G.tag!==7?(G=Kr(J,Z.mode,Ae,Xe),G.return=Z,G):(G=f(G,J),G.return=Z,G)}function Ee(Z,G,J){if(typeof G=="string"&&G!==""||typeof G=="number")return G=Mu(""+G,Z.mode,J),G.return=Z,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case $:return J=il(G.type,G.key,G.props,null,Z.mode,J),J.ref=La(Z,null,G),J.return=Z,J;case B:return G=Eu(G,Z.mode,J),G.return=Z,G;case ae:var Ae=G._init;return Ee(Z,Ae(G._payload),J)}if(Ye(G)||de(G))return G=Kr(G,Z.mode,J,null),G.return=Z,G;Lo(Z,G)}return null}function _e(Z,G,J,Ae){var Xe=G!==null?G.key:null;if(typeof J=="string"&&J!==""||typeof J=="number")return Xe!==null?null:I(Z,G,""+J,Ae);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case $:return J.key===Xe?H(Z,G,J,Ae):null;case B:return J.key===Xe?re(Z,G,J,Ae):null;case ae:return Xe=J._init,_e(Z,G,Xe(J._payload),Ae)}if(Ye(J)||de(J))return Xe!==null?null:ve(Z,G,J,Ae,null);Lo(Z,J)}return null}function Fe(Z,G,J,Ae,Xe){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return Z=Z.get(J)||null,I(G,Z,""+Ae,Xe);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case $:return Z=Z.get(Ae.key===null?J:Ae.key)||null,H(G,Z,Ae,Xe);case B:return Z=Z.get(Ae.key===null?J:Ae.key)||null,re(G,Z,Ae,Xe);case ae:var Je=Ae._init;return Fe(Z,G,J,Je(Ae._payload),Xe)}if(Ye(Ae)||de(Ae))return Z=Z.get(J)||null,ve(G,Z,Ae,Xe,null);Lo(G,Ae)}return null}function ze(Z,G,J,Ae){for(var Xe=null,Je=null,et=G,st=G=0,un=null;et!==null&&st<J.length;st++){et.index>st?(un=et,et=null):un=et.sibling;var Ct=_e(Z,et,J[st],Ae);if(Ct===null){et===null&&(et=un);break}n&&et&&Ct.alternate===null&&i(Z,et),G=p(Ct,G,st),Je===null?Xe=Ct:Je.sibling=Ct,Je=Ct,et=un}if(st===J.length)return a(Z,et),Ht&&Vr(Z,st),Xe;if(et===null){for(;st<J.length;st++)et=Ee(Z,J[st],Ae),et!==null&&(G=p(et,G,st),Je===null?Xe=et:Je.sibling=et,Je=et);return Ht&&Vr(Z,st),Xe}for(et=c(Z,et);st<J.length;st++)un=Fe(et,Z,st,J[st],Ae),un!==null&&(n&&un.alternate!==null&&et.delete(un.key===null?st:un.key),G=p(un,G,st),Je===null?Xe=un:Je.sibling=un,Je=un);return n&&et.forEach(function(Ar){return i(Z,Ar)}),Ht&&Vr(Z,st),Xe}function Ge(Z,G,J,Ae){var Xe=de(J);if(typeof Xe!="function")throw Error(t(150));if(J=Xe.call(J),J==null)throw Error(t(151));for(var Je=Xe=null,et=G,st=G=0,un=null,Ct=J.next();et!==null&&!Ct.done;st++,Ct=J.next()){et.index>st?(un=et,et=null):un=et.sibling;var Ar=_e(Z,et,Ct.value,Ae);if(Ar===null){et===null&&(et=un);break}n&&et&&Ar.alternate===null&&i(Z,et),G=p(Ar,G,st),Je===null?Xe=Ar:Je.sibling=Ar,Je=Ar,et=un}if(Ct.done)return a(Z,et),Ht&&Vr(Z,st),Xe;if(et===null){for(;!Ct.done;st++,Ct=J.next())Ct=Ee(Z,Ct.value,Ae),Ct!==null&&(G=p(Ct,G,st),Je===null?Xe=Ct:Je.sibling=Ct,Je=Ct);return Ht&&Vr(Z,st),Xe}for(et=c(Z,et);!Ct.done;st++,Ct=J.next())Ct=Fe(et,Z,st,Ct.value,Ae),Ct!==null&&(n&&Ct.alternate!==null&&et.delete(Ct.key===null?st:Ct.key),G=p(Ct,G,st),Je===null?Xe=Ct:Je.sibling=Ct,Je=Ct);return n&&et.forEach(function(N_){return i(Z,N_)}),Ht&&Vr(Z,st),Xe}function qt(Z,G,J,Ae){if(typeof J=="object"&&J!==null&&J.type===L&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case $:e:{for(var Xe=J.key,Je=G;Je!==null;){if(Je.key===Xe){if(Xe=J.type,Xe===L){if(Je.tag===7){a(Z,Je.sibling),G=f(Je,J.props.children),G.return=Z,Z=G;break e}}else if(Je.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===ae&&yh(Xe)===Je.type){a(Z,Je.sibling),G=f(Je,J.props),G.ref=La(Z,Je,J),G.return=Z,Z=G;break e}a(Z,Je);break}else i(Z,Je);Je=Je.sibling}J.type===L?(G=Kr(J.props.children,Z.mode,Ae,J.key),G.return=Z,Z=G):(Ae=il(J.type,J.key,J.props,null,Z.mode,Ae),Ae.ref=La(Z,G,J),Ae.return=Z,Z=Ae)}return M(Z);case B:e:{for(Je=J.key;G!==null;){if(G.key===Je)if(G.tag===4&&G.stateNode.containerInfo===J.containerInfo&&G.stateNode.implementation===J.implementation){a(Z,G.sibling),G=f(G,J.children||[]),G.return=Z,Z=G;break e}else{a(Z,G);break}else i(Z,G);G=G.sibling}G=Eu(J,Z.mode,Ae),G.return=Z,Z=G}return M(Z);case ae:return Je=J._init,qt(Z,G,Je(J._payload),Ae)}if(Ye(J))return ze(Z,G,J,Ae);if(de(J))return Ge(Z,G,J,Ae);Lo(Z,J)}return typeof J=="string"&&J!==""||typeof J=="number"?(J=""+J,G!==null&&G.tag===6?(a(Z,G.sibling),G=f(G,J),G.return=Z,Z=G):(a(Z,G),G=Mu(J,Z.mode,Ae),G.return=Z,Z=G),M(Z)):a(Z,G)}return qt}var Rs=Sh(!0),Mh=Sh(!1),Io=mr(null),Uo=null,Ps=null,Nc=null;function Lc(){Nc=Ps=Uo=null}function Ic(n){var i=Io.current;Bt(Io),n._currentValue=i}function Uc(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Ds(n,i){Uo=n,Nc=Ps=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Nn=!0),n.firstContext=null)}function ti(n){var i=n._currentValue;if(Nc!==n)if(n={context:n,memoizedValue:i,next:null},Ps===null){if(Uo===null)throw Error(t(308));Ps=n,Uo.dependencies={lanes:0,firstContext:n}}else Ps=Ps.next=n;return i}var Gr=null;function Fc(n){Gr===null?Gr=[n]:Gr.push(n)}function Eh(n,i,a,c){var f=i.interleaved;return f===null?(a.next=a,Fc(i)):(a.next=f.next,f.next=a),i.interleaved=a,Wi(n,c)}function Wi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var xr=!1;function kc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function wh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ji(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function vr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Tt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Wi(n,a)}return f=c.interleaved,f===null?(i.next=i,Fc(c)):(i.next=f.next,f.next=i),c.interleaved=i,Wi(n,a)}function Fo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Zl(n,a)}}function Th(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var f=null,p=null;if(a=a.firstBaseUpdate,a!==null){do{var M={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};p===null?f=p=M:p=p.next=M,a=a.next}while(a!==null);p===null?f=p=i:p=p.next=i}else f=p=i;a={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:p,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function ko(n,i,a,c){var f=n.updateQueue;xr=!1;var p=f.firstBaseUpdate,M=f.lastBaseUpdate,I=f.shared.pending;if(I!==null){f.shared.pending=null;var H=I,re=H.next;H.next=null,M===null?p=re:M.next=re,M=H;var ve=n.alternate;ve!==null&&(ve=ve.updateQueue,I=ve.lastBaseUpdate,I!==M&&(I===null?ve.firstBaseUpdate=re:I.next=re,ve.lastBaseUpdate=H))}if(p!==null){var Ee=f.baseState;M=0,ve=re=H=null,I=p;do{var _e=I.lane,Fe=I.eventTime;if((c&_e)===_e){ve!==null&&(ve=ve.next={eventTime:Fe,lane:0,tag:I.tag,payload:I.payload,callback:I.callback,next:null});e:{var ze=n,Ge=I;switch(_e=i,Fe=a,Ge.tag){case 1:if(ze=Ge.payload,typeof ze=="function"){Ee=ze.call(Fe,Ee,_e);break e}Ee=ze;break e;case 3:ze.flags=ze.flags&-65537|128;case 0:if(ze=Ge.payload,_e=typeof ze=="function"?ze.call(Fe,Ee,_e):ze,_e==null)break e;Ee=le({},Ee,_e);break e;case 2:xr=!0}}I.callback!==null&&I.lane!==0&&(n.flags|=64,_e=f.effects,_e===null?f.effects=[I]:_e.push(I))}else Fe={eventTime:Fe,lane:_e,tag:I.tag,payload:I.payload,callback:I.callback,next:null},ve===null?(re=ve=Fe,H=Ee):ve=ve.next=Fe,M|=_e;if(I=I.next,I===null){if(I=f.shared.pending,I===null)break;_e=I,I=_e.next,_e.next=null,f.lastBaseUpdate=_e,f.shared.pending=null}}while(!0);if(ve===null&&(H=Ee),f.baseState=H,f.firstBaseUpdate=re,f.lastBaseUpdate=ve,i=f.shared.interleaved,i!==null){f=i;do M|=f.lane,f=f.next;while(f!==i)}else p===null&&(f.shared.lanes=0);Xr|=M,n.lanes=M,n.memoizedState=Ee}}function Ah(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=a,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var Ia={},Di=mr(Ia),Ua=mr(Ia),Fa=mr(Ia);function Wr(n){if(n===Ia)throw Error(t(174));return n}function Oc(n,i){switch(kt(Fa,i),kt(Ua,n),kt(Di,Ia),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:He(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=He(i,n)}Bt(Di),kt(Di,i)}function Ns(){Bt(Di),Bt(Ua),Bt(Fa)}function bh(n){Wr(Fa.current);var i=Wr(Di.current),a=He(i,n.type);i!==a&&(kt(Ua,n),kt(Di,a))}function Bc(n){Ua.current===n&&(Bt(Di),Bt(Ua))}var Vt=mr(0);function Oo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var zc=[];function Hc(){for(var n=0;n<zc.length;n++)zc[n]._workInProgressVersionPrimary=null;zc.length=0}var Bo=R.ReactCurrentDispatcher,Vc=R.ReactCurrentBatchConfig,jr=0,Gt=null,tn=null,ln=null,zo=!1,ka=!1,Oa=0,e_=0;function xn(){throw Error(t(321))}function Gc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!pi(n[a],i[a]))return!1;return!0}function Wc(n,i,a,c,f,p){if(jr=p,Gt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Bo.current=n===null||n.memoizedState===null?r_:s_,n=a(c,f),ka){p=0;do{if(ka=!1,Oa=0,25<=p)throw Error(t(301));p+=1,ln=tn=null,i.updateQueue=null,Bo.current=a_,n=a(c,f)}while(ka)}if(Bo.current=Go,i=tn!==null&&tn.next!==null,jr=0,ln=tn=Gt=null,zo=!1,i)throw Error(t(300));return n}function jc(){var n=Oa!==0;return Oa=0,n}function Ni(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?Gt.memoizedState=ln=n:ln=ln.next=n,ln}function ni(){if(tn===null){var n=Gt.alternate;n=n!==null?n.memoizedState:null}else n=tn.next;var i=ln===null?Gt.memoizedState:ln.next;if(i!==null)ln=i,tn=n;else{if(n===null)throw Error(t(310));tn=n,n={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},ln===null?Gt.memoizedState=ln=n:ln=ln.next=n}return ln}function Ba(n,i){return typeof i=="function"?i(n):i}function Xc(n){var i=ni(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=tn,f=c.baseQueue,p=a.pending;if(p!==null){if(f!==null){var M=f.next;f.next=p.next,p.next=M}c.baseQueue=f=p,a.pending=null}if(f!==null){p=f.next,c=c.baseState;var I=M=null,H=null,re=p;do{var ve=re.lane;if((jr&ve)===ve)H!==null&&(H=H.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),c=re.hasEagerState?re.eagerState:n(c,re.action);else{var Ee={lane:ve,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};H===null?(I=H=Ee,M=c):H=H.next=Ee,Gt.lanes|=ve,Xr|=ve}re=re.next}while(re!==null&&re!==p);H===null?M=c:H.next=I,pi(c,i.memoizedState)||(Nn=!0),i.memoizedState=c,i.baseState=M,i.baseQueue=H,a.lastRenderedState=c}if(n=a.interleaved,n!==null){f=n;do p=f.lane,Gt.lanes|=p,Xr|=p,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Yc(n){var i=ni(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,f=a.pending,p=i.memoizedState;if(f!==null){a.pending=null;var M=f=f.next;do p=n(p,M.action),M=M.next;while(M!==f);pi(p,i.memoizedState)||(Nn=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),a.lastRenderedState=p}return[p,c]}function Ch(){}function Rh(n,i){var a=Gt,c=ni(),f=i(),p=!pi(c.memoizedState,f);if(p&&(c.memoizedState=f,Nn=!0),c=c.queue,$c(Nh.bind(null,a,c,n),[n]),c.getSnapshot!==i||p||ln!==null&&ln.memoizedState.tag&1){if(a.flags|=2048,za(9,Dh.bind(null,a,c,f,i),void 0,null),cn===null)throw Error(t(349));(jr&30)!==0||Ph(a,i,f)}return f}function Ph(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Dh(n,i,a,c){i.value=a,i.getSnapshot=c,Lh(i)&&Ih(n)}function Nh(n,i,a){return a(function(){Lh(i)&&Ih(n)})}function Lh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!pi(n,a)}catch{return!0}}function Ih(n){var i=Wi(n,1);i!==null&&vi(i,n,1,-1)}function Uh(n){var i=Ni();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ba,lastRenderedState:n},i.queue=n,n=n.dispatch=i_.bind(null,Gt,n),[i.memoizedState,n]}function za(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Fh(){return ni().memoizedState}function Ho(n,i,a,c){var f=Ni();Gt.flags|=n,f.memoizedState=za(1|i,a,void 0,c===void 0?null:c)}function Vo(n,i,a,c){var f=ni();c=c===void 0?null:c;var p=void 0;if(tn!==null){var M=tn.memoizedState;if(p=M.destroy,c!==null&&Gc(c,M.deps)){f.memoizedState=za(i,a,p,c);return}}Gt.flags|=n,f.memoizedState=za(1|i,a,p,c)}function kh(n,i){return Ho(8390656,8,n,i)}function $c(n,i){return Vo(2048,8,n,i)}function Oh(n,i){return Vo(4,2,n,i)}function Bh(n,i){return Vo(4,4,n,i)}function zh(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Hh(n,i,a){return a=a!=null?a.concat([n]):null,Vo(4,4,zh.bind(null,i,n),a)}function qc(){}function Vh(n,i){var a=ni();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Gc(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Gh(n,i){var a=ni();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Gc(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Wh(n,i,a){return(jr&21)===0?(n.baseState&&(n.baseState=!1,Nn=!0),n.memoizedState=a):(pi(a,i)||(a=Tn(),Gt.lanes|=a,Xr|=a,n.baseState=!0),i)}function t_(n,i){var a=Nt;Nt=a!==0&&4>a?a:4,n(!0);var c=Vc.transition;Vc.transition={};try{n(!1),i()}finally{Nt=a,Vc.transition=c}}function jh(){return ni().memoizedState}function n_(n,i,a){var c=Er(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Xh(n))Yh(i,a);else if(a=Eh(n,i,a,c),a!==null){var f=bn();vi(a,n,c,f),$h(a,i,c)}}function i_(n,i,a){var c=Er(n),f={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Xh(n))Yh(i,f);else{var p=n.alternate;if(n.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var M=i.lastRenderedState,I=p(M,a);if(f.hasEagerState=!0,f.eagerState=I,pi(I,M)){var H=i.interleaved;H===null?(f.next=f,Fc(i)):(f.next=H.next,H.next=f),i.interleaved=f;return}}catch{}finally{}a=Eh(n,i,f,c),a!==null&&(f=bn(),vi(a,n,c,f),$h(a,i,c))}}function Xh(n){var i=n.alternate;return n===Gt||i!==null&&i===Gt}function Yh(n,i){ka=zo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function $h(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Zl(n,a)}}var Go={readContext:ti,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},r_={readContext:ti,useCallback:function(n,i){return Ni().memoizedState=[n,i===void 0?null:i],n},useContext:ti,useEffect:kh,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Ho(4194308,4,zh.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Ho(4194308,4,n,i)},useInsertionEffect:function(n,i){return Ho(4,2,n,i)},useMemo:function(n,i){var a=Ni();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ni();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=n_.bind(null,Gt,n),[c.memoizedState,n]},useRef:function(n){var i=Ni();return n={current:n},i.memoizedState=n},useState:Uh,useDebugValue:qc,useDeferredValue:function(n){return Ni().memoizedState=n},useTransition:function(){var n=Uh(!1),i=n[0];return n=t_.bind(null,n[1]),Ni().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Gt,f=Ni();if(Ht){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),cn===null)throw Error(t(349));(jr&30)!==0||Ph(c,i,a)}f.memoizedState=a;var p={value:a,getSnapshot:i};return f.queue=p,kh(Nh.bind(null,c,p,n),[n]),c.flags|=2048,za(9,Dh.bind(null,c,p,a,i),void 0,null),a},useId:function(){var n=Ni(),i=cn.identifierPrefix;if(Ht){var a=Gi,c=Vi;a=(c&~(1<<32-ft(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Oa++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=e_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},s_={readContext:ti,useCallback:Vh,useContext:ti,useEffect:$c,useImperativeHandle:Hh,useInsertionEffect:Oh,useLayoutEffect:Bh,useMemo:Gh,useReducer:Xc,useRef:Fh,useState:function(){return Xc(Ba)},useDebugValue:qc,useDeferredValue:function(n){var i=ni();return Wh(i,tn.memoizedState,n)},useTransition:function(){var n=Xc(Ba)[0],i=ni().memoizedState;return[n,i]},useMutableSource:Ch,useSyncExternalStore:Rh,useId:jh,unstable_isNewReconciler:!1},a_={readContext:ti,useCallback:Vh,useContext:ti,useEffect:$c,useImperativeHandle:Hh,useInsertionEffect:Oh,useLayoutEffect:Bh,useMemo:Gh,useReducer:Yc,useRef:Fh,useState:function(){return Yc(Ba)},useDebugValue:qc,useDeferredValue:function(n){var i=ni();return tn===null?i.memoizedState=n:Wh(i,tn.memoizedState,n)},useTransition:function(){var n=Yc(Ba)[0],i=ni().memoizedState;return[n,i]},useMutableSource:Ch,useSyncExternalStore:Rh,useId:jh,unstable_isNewReconciler:!1};function gi(n,i){if(n&&n.defaultProps){i=le({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Kc(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:le({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Wo={isMounted:function(n){return(n=n._reactInternals)?Kn(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=bn(),f=Er(n),p=ji(c,f);p.payload=i,a!=null&&(p.callback=a),i=vr(n,p,f),i!==null&&(vi(i,n,f,c),Fo(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=bn(),f=Er(n),p=ji(c,f);p.tag=1,p.payload=i,a!=null&&(p.callback=a),i=vr(n,p,f),i!==null&&(vi(i,n,f,c),Fo(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=bn(),c=Er(n),f=ji(a,c);f.tag=2,i!=null&&(f.callback=i),i=vr(n,f,c),i!==null&&(vi(i,n,c,a),Fo(i,n,c))}};function qh(n,i,a,c,f,p,M){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,p,M):i.prototype&&i.prototype.isPureReactComponent?!Aa(a,c)||!Aa(f,p):!0}function Kh(n,i,a){var c=!1,f=gr,p=i.contextType;return typeof p=="object"&&p!==null?p=ti(p):(f=Dn(i)?zr:_n.current,c=i.contextTypes,p=(c=c!=null)?Ts(n,f):gr),i=new i(a,p),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Wo,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=p),i}function Zh(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Wo.enqueueReplaceState(i,i.state,null)}function Zc(n,i,a,c){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},kc(n);var p=i.contextType;typeof p=="object"&&p!==null?f.context=ti(p):(p=Dn(i)?zr:_n.current,f.context=Ts(n,p)),f.state=n.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(Kc(n,i,p,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Wo.enqueueReplaceState(f,f.state,null),ko(n,a,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function Ls(n,i){try{var a="",c=i;do a+=he(c),c=c.return;while(c);var f=a}catch(p){f=`
Error generating stack: `+p.message+`
`+p.stack}return{value:n,source:i,stack:f,digest:null}}function Qc(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Jc(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var o_=typeof WeakMap=="function"?WeakMap:Map;function Qh(n,i,a){a=ji(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){Zo||(Zo=!0,pu=c),Jc(n,i)},a}function Jh(n,i,a){a=ji(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;a.payload=function(){return c(f)},a.callback=function(){Jc(n,i)}}var p=n.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(a.callback=function(){Jc(n,i),typeof c!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var M=i.stack;this.componentDidCatch(i.value,{componentStack:M!==null?M:""})}),a}function ep(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new o_;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(a)||(f.add(a),n=S_.bind(null,n,i,a),i.then(n,n))}function tp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function np(n,i,a,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=ji(-1,1),i.tag=2,vr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var l_=R.ReactCurrentOwner,Nn=!1;function An(n,i,a,c){i.child=n===null?Mh(i,null,a,c):Rs(i,n.child,a,c)}function ip(n,i,a,c,f){a=a.render;var p=i.ref;return Ds(i,f),c=Wc(n,i,a,c,p,f),a=jc(),n!==null&&!Nn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Xi(n,i,f)):(Ht&&a&&bc(i),i.flags|=1,An(n,i,c,f),i.child)}function rp(n,i,a,c,f){if(n===null){var p=a.type;return typeof p=="function"&&!Su(p)&&p.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=p,sp(n,i,p,c,f)):(n=il(a.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(p=n.child,(n.lanes&f)===0){var M=p.memoizedProps;if(a=a.compare,a=a!==null?a:Aa,a(M,c)&&n.ref===i.ref)return Xi(n,i,f)}return i.flags|=1,n=Tr(p,c),n.ref=i.ref,n.return=i,i.child=n}function sp(n,i,a,c,f){if(n!==null){var p=n.memoizedProps;if(Aa(p,c)&&n.ref===i.ref)if(Nn=!1,i.pendingProps=c=p,(n.lanes&f)!==0)(n.flags&131072)!==0&&(Nn=!0);else return i.lanes=n.lanes,Xi(n,i,f)}return eu(n,i,a,c,f)}function ap(n,i,a){var c=i.pendingProps,f=c.children,p=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},kt(Us,Wn),Wn|=a;else{if((a&1073741824)===0)return n=p!==null?p.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,kt(Us,Wn),Wn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=p!==null?p.baseLanes:a,kt(Us,Wn),Wn|=c}else p!==null?(c=p.baseLanes|a,i.memoizedState=null):c=a,kt(Us,Wn),Wn|=c;return An(n,i,f,a),i.child}function op(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function eu(n,i,a,c,f){var p=Dn(a)?zr:_n.current;return p=Ts(i,p),Ds(i,f),a=Wc(n,i,a,c,p,f),c=jc(),n!==null&&!Nn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Xi(n,i,f)):(Ht&&c&&bc(i),i.flags|=1,An(n,i,a,f),i.child)}function lp(n,i,a,c,f){if(Dn(a)){var p=!0;Co(i)}else p=!1;if(Ds(i,f),i.stateNode===null)Xo(n,i),Kh(i,a,c),Zc(i,a,c,f),c=!0;else if(n===null){var M=i.stateNode,I=i.memoizedProps;M.props=I;var H=M.context,re=a.contextType;typeof re=="object"&&re!==null?re=ti(re):(re=Dn(a)?zr:_n.current,re=Ts(i,re));var ve=a.getDerivedStateFromProps,Ee=typeof ve=="function"||typeof M.getSnapshotBeforeUpdate=="function";Ee||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(I!==c||H!==re)&&Zh(i,M,c,re),xr=!1;var _e=i.memoizedState;M.state=_e,ko(i,c,M,f),H=i.memoizedState,I!==c||_e!==H||Pn.current||xr?(typeof ve=="function"&&(Kc(i,a,ve,c),H=i.memoizedState),(I=xr||qh(i,a,I,c,_e,H,re))?(Ee||typeof M.UNSAFE_componentWillMount!="function"&&typeof M.componentWillMount!="function"||(typeof M.componentWillMount=="function"&&M.componentWillMount(),typeof M.UNSAFE_componentWillMount=="function"&&M.UNSAFE_componentWillMount()),typeof M.componentDidMount=="function"&&(i.flags|=4194308)):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=H),M.props=c,M.state=H,M.context=re,c=I):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{M=i.stateNode,wh(n,i),I=i.memoizedProps,re=i.type===i.elementType?I:gi(i.type,I),M.props=re,Ee=i.pendingProps,_e=M.context,H=a.contextType,typeof H=="object"&&H!==null?H=ti(H):(H=Dn(a)?zr:_n.current,H=Ts(i,H));var Fe=a.getDerivedStateFromProps;(ve=typeof Fe=="function"||typeof M.getSnapshotBeforeUpdate=="function")||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(I!==Ee||_e!==H)&&Zh(i,M,c,H),xr=!1,_e=i.memoizedState,M.state=_e,ko(i,c,M,f);var ze=i.memoizedState;I!==Ee||_e!==ze||Pn.current||xr?(typeof Fe=="function"&&(Kc(i,a,Fe,c),ze=i.memoizedState),(re=xr||qh(i,a,re,c,_e,ze,H)||!1)?(ve||typeof M.UNSAFE_componentWillUpdate!="function"&&typeof M.componentWillUpdate!="function"||(typeof M.componentWillUpdate=="function"&&M.componentWillUpdate(c,ze,H),typeof M.UNSAFE_componentWillUpdate=="function"&&M.UNSAFE_componentWillUpdate(c,ze,H)),typeof M.componentDidUpdate=="function"&&(i.flags|=4),typeof M.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof M.componentDidUpdate!="function"||I===n.memoizedProps&&_e===n.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||I===n.memoizedProps&&_e===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=ze),M.props=c,M.state=ze,M.context=H,c=re):(typeof M.componentDidUpdate!="function"||I===n.memoizedProps&&_e===n.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||I===n.memoizedProps&&_e===n.memoizedState||(i.flags|=1024),c=!1)}return tu(n,i,a,c,p,f)}function tu(n,i,a,c,f,p){op(n,i);var M=(i.flags&128)!==0;if(!c&&!M)return f&&hh(i,a,!1),Xi(n,i,p);c=i.stateNode,l_.current=i;var I=M&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&M?(i.child=Rs(i,n.child,null,p),i.child=Rs(i,null,I,p)):An(n,i,I,p),i.memoizedState=c.state,f&&hh(i,a,!0),i.child}function cp(n){var i=n.stateNode;i.pendingContext?dh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&dh(n,i.context,!1),Oc(n,i.containerInfo)}function up(n,i,a,c,f){return Cs(),Dc(f),i.flags|=256,An(n,i,a,c),i.child}var nu={dehydrated:null,treeContext:null,retryLane:0};function iu(n){return{baseLanes:n,cachePool:null,transitions:null}}function dp(n,i,a){var c=i.pendingProps,f=Vt.current,p=!1,M=(i.flags&128)!==0,I;if((I=M)||(I=n!==null&&n.memoizedState===null?!1:(f&2)!==0),I?(p=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),kt(Vt,f&1),n===null)return Pc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(M=c.children,n=c.fallback,p?(c=i.mode,p=i.child,M={mode:"hidden",children:M},(c&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=M):p=rl(M,c,0,null),n=Kr(n,c,a,null),p.return=i,n.return=i,p.sibling=n,i.child=p,i.child.memoizedState=iu(a),i.memoizedState=nu,n):ru(i,M));if(f=n.memoizedState,f!==null&&(I=f.dehydrated,I!==null))return c_(n,i,M,c,I,f,a);if(p){p=c.fallback,M=i.mode,f=n.child,I=f.sibling;var H={mode:"hidden",children:c.children};return(M&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=H,i.deletions=null):(c=Tr(f,H),c.subtreeFlags=f.subtreeFlags&14680064),I!==null?p=Tr(I,p):(p=Kr(p,M,a,null),p.flags|=2),p.return=i,c.return=i,c.sibling=p,i.child=c,c=p,p=i.child,M=n.child.memoizedState,M=M===null?iu(a):{baseLanes:M.baseLanes|a,cachePool:null,transitions:M.transitions},p.memoizedState=M,p.childLanes=n.childLanes&~a,i.memoizedState=nu,c}return p=n.child,n=p.sibling,c=Tr(p,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function ru(n,i){return i=rl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function jo(n,i,a,c){return c!==null&&Dc(c),Rs(i,n.child,null,a),n=ru(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function c_(n,i,a,c,f,p,M){if(a)return i.flags&256?(i.flags&=-257,c=Qc(Error(t(422))),jo(n,i,M,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(p=c.fallback,f=i.mode,c=rl({mode:"visible",children:c.children},f,0,null),p=Kr(p,f,M,null),p.flags|=2,c.return=i,p.return=i,c.sibling=p,i.child=c,(i.mode&1)!==0&&Rs(i,n.child,null,M),i.child.memoizedState=iu(M),i.memoizedState=nu,p);if((i.mode&1)===0)return jo(n,i,M,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var I=c.dgst;return c=I,p=Error(t(419)),c=Qc(p,c,void 0),jo(n,i,M,c)}if(I=(M&n.childLanes)!==0,Nn||I){if(c=cn,c!==null){switch(M&-M){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|M))!==0?0:f,f!==0&&f!==p.retryLane&&(p.retryLane=f,Wi(n,f),vi(c,n,f,-1))}return yu(),c=Qc(Error(t(421))),jo(n,i,M,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=M_.bind(null,n),f._reactRetry=i,null):(n=p.treeContext,Gn=pr(f.nextSibling),Vn=i,Ht=!0,mi=null,n!==null&&(Jn[ei++]=Vi,Jn[ei++]=Gi,Jn[ei++]=Hr,Vi=n.id,Gi=n.overflow,Hr=i),i=ru(i,c.children),i.flags|=4096,i)}function fp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Uc(n.return,i,a)}function su(n,i,a,c,f){var p=n.memoizedState;p===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:f}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=c,p.tail=a,p.tailMode=f)}function hp(n,i,a){var c=i.pendingProps,f=c.revealOrder,p=c.tail;if(An(n,i,c.children,a),c=Vt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&fp(n,a,i);else if(n.tag===19)fp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(kt(Vt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&Oo(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),su(i,!1,f,a,p);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Oo(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}su(i,!0,a,null,p);break;case"together":su(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Xo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Xi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Xr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Tr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Tr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function u_(n,i,a){switch(i.tag){case 3:cp(i),Cs();break;case 5:bh(i);break;case 1:Dn(i.type)&&Co(i);break;case 4:Oc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;kt(Io,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(kt(Vt,Vt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?dp(n,i,a):(kt(Vt,Vt.current&1),n=Xi(n,i,a),n!==null?n.sibling:null);kt(Vt,Vt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return hp(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),kt(Vt,Vt.current),c)break;return null;case 22:case 23:return i.lanes=0,ap(n,i,a)}return Xi(n,i,a)}var pp,au,mp,gp;pp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},au=function(){},mp=function(n,i,a,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,Wr(Di.current);var p=null;switch(a){case"input":f=j(n,f),c=j(n,c),p=[];break;case"select":f=le({},f,{value:void 0}),c=le({},c,{value:void 0}),p=[];break;case"textarea":f=A(n,f),c=A(n,c),p=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=To)}dt(a,c);var M;a=null;for(re in f)if(!c.hasOwnProperty(re)&&f.hasOwnProperty(re)&&f[re]!=null)if(re==="style"){var I=f[re];for(M in I)I.hasOwnProperty(M)&&(a||(a={}),a[M]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(o.hasOwnProperty(re)?p||(p=[]):(p=p||[]).push(re,null));for(re in c){var H=c[re];if(I=f!=null?f[re]:void 0,c.hasOwnProperty(re)&&H!==I&&(H!=null||I!=null))if(re==="style")if(I){for(M in I)!I.hasOwnProperty(M)||H&&H.hasOwnProperty(M)||(a||(a={}),a[M]="");for(M in H)H.hasOwnProperty(M)&&I[M]!==H[M]&&(a||(a={}),a[M]=H[M])}else a||(p||(p=[]),p.push(re,a)),a=H;else re==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,I=I?I.__html:void 0,H!=null&&I!==H&&(p=p||[]).push(re,H)):re==="children"?typeof H!="string"&&typeof H!="number"||(p=p||[]).push(re,""+H):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(o.hasOwnProperty(re)?(H!=null&&re==="onScroll"&&Ot("scroll",n),p||I===H||(p=[])):(p=p||[]).push(re,H))}a&&(p=p||[]).push("style",a);var re=p;(i.updateQueue=re)&&(i.flags|=4)}},gp=function(n,i,a,c){a!==c&&(i.flags|=4)};function Ha(n,i){if(!Ht)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function vn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function d_(n,i,a){var c=i.pendingProps;switch(Cc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(i),null;case 1:return Dn(i.type)&&bo(),vn(i),null;case 3:return c=i.stateNode,Ns(),Bt(Pn),Bt(_n),Hc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(No(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,mi!==null&&(_u(mi),mi=null))),au(n,i),vn(i),null;case 5:Bc(i);var f=Wr(Fa.current);if(a=i.type,n!==null&&i.stateNode!=null)mp(n,i,a,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return vn(i),null}if(n=Wr(Di.current),No(i)){c=i.stateNode,a=i.type;var p=i.memoizedProps;switch(c[Pi]=i,c[Da]=p,n=(i.mode&1)!==0,a){case"dialog":Ot("cancel",c),Ot("close",c);break;case"iframe":case"object":case"embed":Ot("load",c);break;case"video":case"audio":for(f=0;f<Ca.length;f++)Ot(Ca[f],c);break;case"source":Ot("error",c);break;case"img":case"image":case"link":Ot("error",c),Ot("load",c);break;case"details":Ot("toggle",c);break;case"input":Jt(c,p),Ot("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!p.multiple},Ot("invalid",c);break;case"textarea":te(c,p),Ot("invalid",c)}dt(a,p),f=null;for(var M in p)if(p.hasOwnProperty(M)){var I=p[M];M==="children"?typeof I=="string"?c.textContent!==I&&(p.suppressHydrationWarning!==!0&&wo(c.textContent,I,n),f=["children",I]):typeof I=="number"&&c.textContent!==""+I&&(p.suppressHydrationWarning!==!0&&wo(c.textContent,I,n),f=["children",""+I]):o.hasOwnProperty(M)&&I!=null&&M==="onScroll"&&Ot("scroll",c)}switch(a){case"input":Et(c),Ke(c,p,!0);break;case"textarea":Et(c),ge(c);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(c.onclick=To)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{M=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=M.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=M.createElement(a,{is:c.is}):(n=M.createElement(a),a==="select"&&(M=n,c.multiple?M.multiple=!0:c.size&&(M.size=c.size))):n=M.createElementNS(n,a),n[Pi]=i,n[Da]=c,pp(n,i,!1,!1),i.stateNode=n;e:{switch(M=nt(a,c),a){case"dialog":Ot("cancel",n),Ot("close",n),f=c;break;case"iframe":case"object":case"embed":Ot("load",n),f=c;break;case"video":case"audio":for(f=0;f<Ca.length;f++)Ot(Ca[f],n);f=c;break;case"source":Ot("error",n),f=c;break;case"img":case"image":case"link":Ot("error",n),Ot("load",n),f=c;break;case"details":Ot("toggle",n),f=c;break;case"input":Jt(n,c),f=j(n,c),Ot("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=le({},c,{value:void 0}),Ot("invalid",n);break;case"textarea":te(n,c),f=A(n,c),Ot("invalid",n);break;default:f=c}dt(a,f),I=f;for(p in I)if(I.hasOwnProperty(p)){var H=I[p];p==="style"?Qe(n,H):p==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Le(n,H)):p==="children"?typeof H=="string"?(a!=="textarea"||H!=="")&&ct(n,H):typeof H=="number"&&ct(n,""+H):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(o.hasOwnProperty(p)?H!=null&&p==="onScroll"&&Ot("scroll",n):H!=null&&N(n,p,H,M))}switch(a){case"input":Et(n),Ke(n,c,!1);break;case"textarea":Et(n),ge(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Te(c.value));break;case"select":n.multiple=!!c.multiple,p=c.value,p!=null?D(n,!!c.multiple,p,!1):c.defaultValue!=null&&D(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=To)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return vn(i),null;case 6:if(n&&i.stateNode!=null)gp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Wr(Fa.current),Wr(Di.current),No(i)){if(c=i.stateNode,a=i.memoizedProps,c[Pi]=i,(p=c.nodeValue!==a)&&(n=Vn,n!==null))switch(n.tag){case 3:wo(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&wo(c.nodeValue,a,(n.mode&1)!==0)}p&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Pi]=i,i.stateNode=c}return vn(i),null;case 13:if(Bt(Vt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ht&&Gn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)vh(),Cs(),i.flags|=98560,p=!1;else if(p=No(i),c!==null&&c.dehydrated!==null){if(n===null){if(!p)throw Error(t(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(t(317));p[Pi]=i}else Cs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;vn(i),p=!1}else mi!==null&&(_u(mi),mi=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Vt.current&1)!==0?nn===0&&(nn=3):yu())),i.updateQueue!==null&&(i.flags|=4),vn(i),null);case 4:return Ns(),au(n,i),n===null&&Ra(i.stateNode.containerInfo),vn(i),null;case 10:return Ic(i.type._context),vn(i),null;case 17:return Dn(i.type)&&bo(),vn(i),null;case 19:if(Bt(Vt),p=i.memoizedState,p===null)return vn(i),null;if(c=(i.flags&128)!==0,M=p.rendering,M===null)if(c)Ha(p,!1);else{if(nn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(M=Oo(n),M!==null){for(i.flags|=128,Ha(p,!1),c=M.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)p=a,n=c,p.flags&=14680066,M=p.alternate,M===null?(p.childLanes=0,p.lanes=n,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=M.childLanes,p.lanes=M.lanes,p.child=M.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=M.memoizedProps,p.memoizedState=M.memoizedState,p.updateQueue=M.updateQueue,p.type=M.type,n=M.dependencies,p.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return kt(Vt,Vt.current&1|2),i.child}n=n.sibling}p.tail!==null&&Se()>Fs&&(i.flags|=128,c=!0,Ha(p,!1),i.lanes=4194304)}else{if(!c)if(n=Oo(M),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Ha(p,!0),p.tail===null&&p.tailMode==="hidden"&&!M.alternate&&!Ht)return vn(i),null}else 2*Se()-p.renderingStartTime>Fs&&a!==1073741824&&(i.flags|=128,c=!0,Ha(p,!1),i.lanes=4194304);p.isBackwards?(M.sibling=i.child,i.child=M):(a=p.last,a!==null?a.sibling=M:i.child=M,p.last=M)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=Se(),i.sibling=null,a=Vt.current,kt(Vt,c?a&1|2:a&1),i):(vn(i),null);case 22:case 23:return vu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Wn&1073741824)!==0&&(vn(i),i.subtreeFlags&6&&(i.flags|=8192)):vn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function f_(n,i){switch(Cc(i),i.tag){case 1:return Dn(i.type)&&bo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ns(),Bt(Pn),Bt(_n),Hc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Bc(i),null;case 13:if(Bt(Vt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Cs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Bt(Vt),null;case 4:return Ns(),null;case 10:return Ic(i.type._context),null;case 22:case 23:return vu(),null;case 24:return null;default:return null}}var Yo=!1,yn=!1,h_=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function Is(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Xt(n,i,c)}else a.current=null}function ou(n,i,a){try{a()}catch(c){Xt(n,i,c)}}var _p=!1;function p_(n,i){if(vc=ho,n=qf(),dc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var f=c.anchorOffset,p=c.focusNode;c=c.focusOffset;try{a.nodeType,p.nodeType}catch{a=null;break e}var M=0,I=-1,H=-1,re=0,ve=0,Ee=n,_e=null;t:for(;;){for(var Fe;Ee!==a||f!==0&&Ee.nodeType!==3||(I=M+f),Ee!==p||c!==0&&Ee.nodeType!==3||(H=M+c),Ee.nodeType===3&&(M+=Ee.nodeValue.length),(Fe=Ee.firstChild)!==null;)_e=Ee,Ee=Fe;for(;;){if(Ee===n)break t;if(_e===a&&++re===f&&(I=M),_e===p&&++ve===c&&(H=M),(Fe=Ee.nextSibling)!==null)break;Ee=_e,_e=Ee.parentNode}Ee=Fe}a=I===-1||H===-1?null:{start:I,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(yc={focusedElem:n,selectionRange:a},ho=!1,Oe=i;Oe!==null;)if(i=Oe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Oe=n;else for(;Oe!==null;){i=Oe;try{var ze=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ze!==null){var Ge=ze.memoizedProps,qt=ze.memoizedState,Z=i.stateNode,G=Z.getSnapshotBeforeUpdate(i.elementType===i.type?Ge:gi(i.type,Ge),qt);Z.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var J=i.stateNode.containerInfo;J.nodeType===1?J.textContent="":J.nodeType===9&&J.documentElement&&J.removeChild(J.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){Xt(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Oe=n;break}Oe=i.return}return ze=_p,_p=!1,ze}function Va(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var p=f.destroy;f.destroy=void 0,p!==void 0&&ou(i,a,p)}f=f.next}while(f!==c)}}function $o(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function lu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function xp(n){var i=n.alternate;i!==null&&(n.alternate=null,xp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Pi],delete i[Da],delete i[wc],delete i[K0],delete i[Z0])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function vp(n){return n.tag===5||n.tag===3||n.tag===4}function yp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||vp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function cu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=To));else if(c!==4&&(n=n.child,n!==null))for(cu(n,i,a),n=n.sibling;n!==null;)cu(n,i,a),n=n.sibling}function uu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(uu(n,i,a),n=n.sibling;n!==null;)uu(n,i,a),n=n.sibling}var fn=null,_i=!1;function yr(n,i,a){for(a=a.child;a!==null;)Sp(n,i,a),a=a.sibling}function Sp(n,i,a){if(yt&&typeof yt.onCommitFiberUnmount=="function")try{yt.onCommitFiberUnmount(Rt,a)}catch{}switch(a.tag){case 5:yn||Is(a,i);case 6:var c=fn,f=_i;fn=null,yr(n,i,a),fn=c,_i=f,fn!==null&&(_i?(n=fn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):fn.removeChild(a.stateNode));break;case 18:fn!==null&&(_i?(n=fn,a=a.stateNode,n.nodeType===8?Ec(n.parentNode,a):n.nodeType===1&&Ec(n,a),ya(n)):Ec(fn,a.stateNode));break;case 4:c=fn,f=_i,fn=a.stateNode.containerInfo,_i=!0,yr(n,i,a),fn=c,_i=f;break;case 0:case 11:case 14:case 15:if(!yn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var p=f,M=p.destroy;p=p.tag,M!==void 0&&((p&2)!==0||(p&4)!==0)&&ou(a,i,M),f=f.next}while(f!==c)}yr(n,i,a);break;case 1:if(!yn&&(Is(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(I){Xt(a,i,I)}yr(n,i,a);break;case 21:yr(n,i,a);break;case 22:a.mode&1?(yn=(c=yn)||a.memoizedState!==null,yr(n,i,a),yn=c):yr(n,i,a);break;default:yr(n,i,a)}}function Mp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new h_),i.forEach(function(c){var f=E_.bind(null,n,c);a.has(c)||(a.add(c),c.then(f,f))})}}function xi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var f=a[c];try{var p=n,M=i,I=M;e:for(;I!==null;){switch(I.tag){case 5:fn=I.stateNode,_i=!1;break e;case 3:fn=I.stateNode.containerInfo,_i=!0;break e;case 4:fn=I.stateNode.containerInfo,_i=!0;break e}I=I.return}if(fn===null)throw Error(t(160));Sp(p,M,f),fn=null,_i=!1;var H=f.alternate;H!==null&&(H.return=null),f.return=null}catch(re){Xt(f,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Ep(i,n),i=i.sibling}function Ep(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(xi(i,n),Li(n),c&4){try{Va(3,n,n.return),$o(3,n)}catch(Ge){Xt(n,n.return,Ge)}try{Va(5,n,n.return)}catch(Ge){Xt(n,n.return,Ge)}}break;case 1:xi(i,n),Li(n),c&512&&a!==null&&Is(a,a.return);break;case 5:if(xi(i,n),Li(n),c&512&&a!==null&&Is(a,a.return),n.flags&32){var f=n.stateNode;try{ct(f,"")}catch(Ge){Xt(n,n.return,Ge)}}if(c&4&&(f=n.stateNode,f!=null)){var p=n.memoizedProps,M=a!==null?a.memoizedProps:p,I=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{I==="input"&&p.type==="radio"&&p.name!=null&&ut(f,p),nt(I,M);var re=nt(I,p);for(M=0;M<H.length;M+=2){var ve=H[M],Ee=H[M+1];ve==="style"?Qe(f,Ee):ve==="dangerouslySetInnerHTML"?Le(f,Ee):ve==="children"?ct(f,Ee):N(f,ve,Ee,re)}switch(I){case"input":lt(f,p);break;case"textarea":me(f,p);break;case"select":var _e=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!p.multiple;var Fe=p.value;Fe!=null?D(f,!!p.multiple,Fe,!1):_e!==!!p.multiple&&(p.defaultValue!=null?D(f,!!p.multiple,p.defaultValue,!0):D(f,!!p.multiple,p.multiple?[]:"",!1))}f[Da]=p}catch(Ge){Xt(n,n.return,Ge)}}break;case 6:if(xi(i,n),Li(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,p=n.memoizedProps;try{f.nodeValue=p}catch(Ge){Xt(n,n.return,Ge)}}break;case 3:if(xi(i,n),Li(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{ya(i.containerInfo)}catch(Ge){Xt(n,n.return,Ge)}break;case 4:xi(i,n),Li(n);break;case 13:xi(i,n),Li(n),f=n.child,f.flags&8192&&(p=f.memoizedState!==null,f.stateNode.isHidden=p,!p||f.alternate!==null&&f.alternate.memoizedState!==null||(hu=Se())),c&4&&Mp(n);break;case 22:if(ve=a!==null&&a.memoizedState!==null,n.mode&1?(yn=(re=yn)||ve,xi(i,n),yn=re):xi(i,n),Li(n),c&8192){if(re=n.memoizedState!==null,(n.stateNode.isHidden=re)&&!ve&&(n.mode&1)!==0)for(Oe=n,ve=n.child;ve!==null;){for(Ee=Oe=ve;Oe!==null;){switch(_e=Oe,Fe=_e.child,_e.tag){case 0:case 11:case 14:case 15:Va(4,_e,_e.return);break;case 1:Is(_e,_e.return);var ze=_e.stateNode;if(typeof ze.componentWillUnmount=="function"){c=_e,a=_e.return;try{i=c,ze.props=i.memoizedProps,ze.state=i.memoizedState,ze.componentWillUnmount()}catch(Ge){Xt(c,a,Ge)}}break;case 5:Is(_e,_e.return);break;case 22:if(_e.memoizedState!==null){Ap(Ee);continue}}Fe!==null?(Fe.return=_e,Oe=Fe):Ap(Ee)}ve=ve.sibling}e:for(ve=null,Ee=n;;){if(Ee.tag===5){if(ve===null){ve=Ee;try{f=Ee.stateNode,re?(p=f.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(I=Ee.stateNode,H=Ee.memoizedProps.style,M=H!=null&&H.hasOwnProperty("display")?H.display:null,I.style.display=We("display",M))}catch(Ge){Xt(n,n.return,Ge)}}}else if(Ee.tag===6){if(ve===null)try{Ee.stateNode.nodeValue=re?"":Ee.memoizedProps}catch(Ge){Xt(n,n.return,Ge)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;ve===Ee&&(ve=null),Ee=Ee.return}ve===Ee&&(ve=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:xi(i,n),Li(n),c&4&&Mp(n);break;case 21:break;default:xi(i,n),Li(n)}}function Li(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(vp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(ct(f,""),c.flags&=-33);var p=yp(n);uu(n,p,f);break;case 3:case 4:var M=c.stateNode.containerInfo,I=yp(n);cu(n,I,M);break;default:throw Error(t(161))}}catch(H){Xt(n,n.return,H)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function m_(n,i,a){Oe=n,wp(n)}function wp(n,i,a){for(var c=(n.mode&1)!==0;Oe!==null;){var f=Oe,p=f.child;if(f.tag===22&&c){var M=f.memoizedState!==null||Yo;if(!M){var I=f.alternate,H=I!==null&&I.memoizedState!==null||yn;I=Yo;var re=yn;if(Yo=M,(yn=H)&&!re)for(Oe=f;Oe!==null;)M=Oe,H=M.child,M.tag===22&&M.memoizedState!==null?bp(f):H!==null?(H.return=M,Oe=H):bp(f);for(;p!==null;)Oe=p,wp(p),p=p.sibling;Oe=f,Yo=I,yn=re}Tp(n)}else(f.subtreeFlags&8772)!==0&&p!==null?(p.return=f,Oe=p):Tp(n)}}function Tp(n){for(;Oe!==null;){var i=Oe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:yn||$o(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!yn)if(a===null)c.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:gi(i.type,a.memoizedProps);c.componentDidUpdate(f,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&Ah(i,p,c);break;case 3:var M=i.updateQueue;if(M!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Ah(i,M,a)}break;case 5:var I=i.stateNode;if(a===null&&i.flags&4){a=I;var H=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&a.focus();break;case"img":H.src&&(a.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var ve=re.memoizedState;if(ve!==null){var Ee=ve.dehydrated;Ee!==null&&ya(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}yn||i.flags&512&&lu(i)}catch(_e){Xt(i,i.return,_e)}}if(i===n){Oe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function Ap(n){for(;Oe!==null;){var i=Oe;if(i===n){Oe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function bp(n){for(;Oe!==null;){var i=Oe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{$o(4,i)}catch(H){Xt(i,a,H)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(H){Xt(i,f,H)}}var p=i.return;try{lu(i)}catch(H){Xt(i,p,H)}break;case 5:var M=i.return;try{lu(i)}catch(H){Xt(i,M,H)}}}catch(H){Xt(i,i.return,H)}if(i===n){Oe=null;break}var I=i.sibling;if(I!==null){I.return=i.return,Oe=I;break}Oe=i.return}}var g_=Math.ceil,qo=R.ReactCurrentDispatcher,du=R.ReactCurrentOwner,ii=R.ReactCurrentBatchConfig,Tt=0,cn=null,Kt=null,hn=0,Wn=0,Us=mr(0),nn=0,Ga=null,Xr=0,Ko=0,fu=0,Wa=null,Ln=null,hu=0,Fs=1/0,Yi=null,Zo=!1,pu=null,Sr=null,Qo=!1,Mr=null,Jo=0,ja=0,mu=null,el=-1,tl=0;function bn(){return(Tt&6)!==0?Se():el!==-1?el:el=Se()}function Er(n){return(n.mode&1)===0?1:(Tt&2)!==0&&hn!==0?hn&-hn:J0.transition!==null?(tl===0&&(tl=Tn()),tl):(n=Nt,n!==0||(n=window.event,n=n===void 0?16:Rf(n.type)),n)}function vi(n,i,a,c){if(50<ja)throw ja=0,mu=null,Error(t(185));Rn(n,a,c),((Tt&2)===0||n!==cn)&&(n===cn&&((Tt&2)===0&&(Ko|=a),nn===4&&wr(n,hn)),In(n,c),a===1&&Tt===0&&(i.mode&1)===0&&(Fs=Se()+500,Ro&&_r()))}function In(n,i){var a=n.callbackNode;Zn(n,i);var c=Ri(n,n===cn?hn:0);if(c===0)a!==null&&ne(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&ne(a),i===1)n.tag===0?Q0(Rp.bind(null,n)):ph(Rp.bind(null,n)),$0(function(){(Tt&6)===0&&_r()}),a=null;else{switch(Sf(c)){case 1:a=Be;break;case 4:a=rt;break;case 16:a=at;break;case 536870912:a=Mt;break;default:a=at}a=kp(a,Cp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Cp(n,i){if(el=-1,tl=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(ks()&&n.callbackNode!==a)return null;var c=Ri(n,n===cn?hn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=nl(n,c);else{i=c;var f=Tt;Tt|=2;var p=Dp();(cn!==n||hn!==i)&&(Yi=null,Fs=Se()+500,$r(n,i));do try{v_();break}catch(I){Pp(n,I)}while(!0);Lc(),qo.current=p,Tt=f,Kt!==null?i=0:(cn=null,hn=0,i=nn)}if(i!==0){if(i===2&&(f=Bi(n),f!==0&&(c=f,i=gu(n,f))),i===1)throw a=Ga,$r(n,0),wr(n,c),In(n,Se()),a;if(i===6)wr(n,c);else{if(f=n.current.alternate,(c&30)===0&&!__(f)&&(i=nl(n,c),i===2&&(p=Bi(n),p!==0&&(c=p,i=gu(n,p))),i===1))throw a=Ga,$r(n,0),wr(n,c),In(n,Se()),a;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:qr(n,Ln,Yi);break;case 3:if(wr(n,c),(c&130023424)===c&&(i=hu+500-Se(),10<i)){if(Ri(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){bn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Mc(qr.bind(null,n,Ln,Yi),i);break}qr(n,Ln,Yi);break;case 4:if(wr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var M=31-ft(c);p=1<<M,M=i[M],M>f&&(f=M),c&=~p}if(c=f,c=Se()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*g_(c/1960))-c,10<c){n.timeoutHandle=Mc(qr.bind(null,n,Ln,Yi),c);break}qr(n,Ln,Yi);break;case 5:qr(n,Ln,Yi);break;default:throw Error(t(329))}}}return In(n,Se()),n.callbackNode===a?Cp.bind(null,n):null}function gu(n,i){var a=Wa;return n.current.memoizedState.isDehydrated&&($r(n,i).flags|=256),n=nl(n,i),n!==2&&(i=Ln,Ln=a,i!==null&&_u(i)),n}function _u(n){Ln===null?Ln=n:Ln.push.apply(Ln,n)}function __(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var f=a[c],p=f.getSnapshot;f=f.value;try{if(!pi(p(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function wr(n,i){for(i&=~fu,i&=~Ko,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ft(i),c=1<<a;n[a]=-1,i&=~c}}function Rp(n){if((Tt&6)!==0)throw Error(t(327));ks();var i=Ri(n,0);if((i&1)===0)return In(n,Se()),null;var a=nl(n,i);if(n.tag!==0&&a===2){var c=Bi(n);c!==0&&(i=c,a=gu(n,c))}if(a===1)throw a=Ga,$r(n,0),wr(n,i),In(n,Se()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,qr(n,Ln,Yi),In(n,Se()),null}function xu(n,i){var a=Tt;Tt|=1;try{return n(i)}finally{Tt=a,Tt===0&&(Fs=Se()+500,Ro&&_r())}}function Yr(n){Mr!==null&&Mr.tag===0&&(Tt&6)===0&&ks();var i=Tt;Tt|=1;var a=ii.transition,c=Nt;try{if(ii.transition=null,Nt=1,n)return n()}finally{Nt=c,ii.transition=a,Tt=i,(Tt&6)===0&&_r()}}function vu(){Wn=Us.current,Bt(Us)}function $r(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Y0(a)),Kt!==null)for(a=Kt.return;a!==null;){var c=a;switch(Cc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&bo();break;case 3:Ns(),Bt(Pn),Bt(_n),Hc();break;case 5:Bc(c);break;case 4:Ns();break;case 13:Bt(Vt);break;case 19:Bt(Vt);break;case 10:Ic(c.type._context);break;case 22:case 23:vu()}a=a.return}if(cn=n,Kt=n=Tr(n.current,null),hn=Wn=i,nn=0,Ga=null,fu=Ko=Xr=0,Ln=Wa=null,Gr!==null){for(i=0;i<Gr.length;i++)if(a=Gr[i],c=a.interleaved,c!==null){a.interleaved=null;var f=c.next,p=a.pending;if(p!==null){var M=p.next;p.next=f,c.next=M}a.pending=c}Gr=null}return n}function Pp(n,i){do{var a=Kt;try{if(Lc(),Bo.current=Go,zo){for(var c=Gt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}zo=!1}if(jr=0,ln=tn=Gt=null,ka=!1,Oa=0,du.current=null,a===null||a.return===null){nn=1,Ga=i,Kt=null;break}e:{var p=n,M=a.return,I=a,H=i;if(i=hn,I.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var re=H,ve=I,Ee=ve.tag;if((ve.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var _e=ve.alternate;_e?(ve.updateQueue=_e.updateQueue,ve.memoizedState=_e.memoizedState,ve.lanes=_e.lanes):(ve.updateQueue=null,ve.memoizedState=null)}var Fe=tp(M);if(Fe!==null){Fe.flags&=-257,np(Fe,M,I,p,i),Fe.mode&1&&ep(p,re,i),i=Fe,H=re;var ze=i.updateQueue;if(ze===null){var Ge=new Set;Ge.add(H),i.updateQueue=Ge}else ze.add(H);break e}else{if((i&1)===0){ep(p,re,i),yu();break e}H=Error(t(426))}}else if(Ht&&I.mode&1){var qt=tp(M);if(qt!==null){(qt.flags&65536)===0&&(qt.flags|=256),np(qt,M,I,p,i),Dc(Ls(H,I));break e}}p=H=Ls(H,I),nn!==4&&(nn=2),Wa===null?Wa=[p]:Wa.push(p),p=M;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var Z=Qh(p,H,i);Th(p,Z);break e;case 1:I=H;var G=p.type,J=p.stateNode;if((p.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||J!==null&&typeof J.componentDidCatch=="function"&&(Sr===null||!Sr.has(J)))){p.flags|=65536,i&=-i,p.lanes|=i;var Ae=Jh(p,I,i);Th(p,Ae);break e}}p=p.return}while(p!==null)}Lp(a)}catch(Xe){i=Xe,Kt===a&&a!==null&&(Kt=a=a.return);continue}break}while(!0)}function Dp(){var n=qo.current;return qo.current=Go,n===null?Go:n}function yu(){(nn===0||nn===3||nn===2)&&(nn=4),cn===null||(Xr&268435455)===0&&(Ko&268435455)===0||wr(cn,hn)}function nl(n,i){var a=Tt;Tt|=2;var c=Dp();(cn!==n||hn!==i)&&(Yi=null,$r(n,i));do try{x_();break}catch(f){Pp(n,f)}while(!0);if(Lc(),Tt=a,qo.current=c,Kt!==null)throw Error(t(261));return cn=null,hn=0,nn}function x_(){for(;Kt!==null;)Np(Kt)}function v_(){for(;Kt!==null&&!Y();)Np(Kt)}function Np(n){var i=Fp(n.alternate,n,Wn);n.memoizedProps=n.pendingProps,i===null?Lp(n):Kt=i,du.current=null}function Lp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=d_(a,i,Wn),a!==null){Kt=a;return}}else{if(a=f_(a,i),a!==null){a.flags&=32767,Kt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{nn=6,Kt=null;return}}if(i=i.sibling,i!==null){Kt=i;return}Kt=i=n}while(i!==null);nn===0&&(nn=5)}function qr(n,i,a){var c=Nt,f=ii.transition;try{ii.transition=null,Nt=1,y_(n,i,a,c)}finally{ii.transition=f,Nt=c}return null}function y_(n,i,a,c){do ks();while(Mr!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var p=a.lanes|a.childLanes;if(co(n,p),n===cn&&(Kt=cn=null,hn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Qo||(Qo=!0,kp(at,function(){return ks(),null})),p=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||p){p=ii.transition,ii.transition=null;var M=Nt;Nt=1;var I=Tt;Tt|=4,du.current=null,p_(n,a),Ep(a,n),z0(yc),ho=!!vc,yc=vc=null,n.current=a,m_(a),Me(),Tt=I,Nt=M,ii.transition=p}else n.current=a;if(Qo&&(Qo=!1,Mr=n,Jo=f),p=n.pendingLanes,p===0&&(Sr=null),mn(a.stateNode),In(n,Se()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],c(f.value,{componentStack:f.stack,digest:f.digest});if(Zo)throw Zo=!1,n=pu,pu=null,n;return(Jo&1)!==0&&n.tag!==0&&ks(),p=n.pendingLanes,(p&1)!==0?n===mu?ja++:(ja=0,mu=n):ja=0,_r(),null}function ks(){if(Mr!==null){var n=Sf(Jo),i=ii.transition,a=Nt;try{if(ii.transition=null,Nt=16>n?16:n,Mr===null)var c=!1;else{if(n=Mr,Mr=null,Jo=0,(Tt&6)!==0)throw Error(t(331));var f=Tt;for(Tt|=4,Oe=n.current;Oe!==null;){var p=Oe,M=p.child;if((Oe.flags&16)!==0){var I=p.deletions;if(I!==null){for(var H=0;H<I.length;H++){var re=I[H];for(Oe=re;Oe!==null;){var ve=Oe;switch(ve.tag){case 0:case 11:case 15:Va(8,ve,p)}var Ee=ve.child;if(Ee!==null)Ee.return=ve,Oe=Ee;else for(;Oe!==null;){ve=Oe;var _e=ve.sibling,Fe=ve.return;if(xp(ve),ve===re){Oe=null;break}if(_e!==null){_e.return=Fe,Oe=_e;break}Oe=Fe}}}var ze=p.alternate;if(ze!==null){var Ge=ze.child;if(Ge!==null){ze.child=null;do{var qt=Ge.sibling;Ge.sibling=null,Ge=qt}while(Ge!==null)}}Oe=p}}if((p.subtreeFlags&2064)!==0&&M!==null)M.return=p,Oe=M;else e:for(;Oe!==null;){if(p=Oe,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:Va(9,p,p.return)}var Z=p.sibling;if(Z!==null){Z.return=p.return,Oe=Z;break e}Oe=p.return}}var G=n.current;for(Oe=G;Oe!==null;){M=Oe;var J=M.child;if((M.subtreeFlags&2064)!==0&&J!==null)J.return=M,Oe=J;else e:for(M=G;Oe!==null;){if(I=Oe,(I.flags&2048)!==0)try{switch(I.tag){case 0:case 11:case 15:$o(9,I)}}catch(Xe){Xt(I,I.return,Xe)}if(I===M){Oe=null;break e}var Ae=I.sibling;if(Ae!==null){Ae.return=I.return,Oe=Ae;break e}Oe=I.return}}if(Tt=f,_r(),yt&&typeof yt.onPostCommitFiberRoot=="function")try{yt.onPostCommitFiberRoot(Rt,n)}catch{}c=!0}return c}finally{Nt=a,ii.transition=i}}return!1}function Ip(n,i,a){i=Ls(a,i),i=Qh(n,i,1),n=vr(n,i,1),i=bn(),n!==null&&(Rn(n,1,i),In(n,i))}function Xt(n,i,a){if(n.tag===3)Ip(n,n,a);else for(;i!==null;){if(i.tag===3){Ip(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Sr===null||!Sr.has(c))){n=Ls(a,n),n=Jh(i,n,1),i=vr(i,n,1),n=bn(),i!==null&&(Rn(i,1,n),In(i,n));break}}i=i.return}}function S_(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=bn(),n.pingedLanes|=n.suspendedLanes&a,cn===n&&(hn&a)===a&&(nn===4||nn===3&&(hn&130023424)===hn&&500>Se()-hu?$r(n,0):fu|=a),In(n,i)}function Up(n,i){i===0&&((n.mode&1)===0?i=1:(i=hi,hi<<=1,(hi&130023424)===0&&(hi=4194304)));var a=bn();n=Wi(n,i),n!==null&&(Rn(n,i,a),In(n,a))}function M_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Up(n,a)}function E_(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Up(n,a)}var Fp;Fp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Pn.current)Nn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Nn=!1,u_(n,i,a);Nn=(n.flags&131072)!==0}else Nn=!1,Ht&&(i.flags&1048576)!==0&&mh(i,Do,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Xo(n,i),n=i.pendingProps;var f=Ts(i,_n.current);Ds(i,a),f=Wc(null,i,c,n,f,a);var p=jc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Dn(c)?(p=!0,Co(i)):p=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,kc(i),f.updater=Wo,i.stateNode=f,f._reactInternals=i,Zc(i,c,n,a),i=tu(null,i,c,!0,p,a)):(i.tag=0,Ht&&p&&bc(i),An(null,i,f,a),i=i.child),i;case 16:c=i.elementType;e:{switch(Xo(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=T_(c),n=gi(c,n),f){case 0:i=eu(null,i,c,n,a);break e;case 1:i=lp(null,i,c,n,a);break e;case 11:i=ip(null,i,c,n,a);break e;case 14:i=rp(null,i,c,gi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:gi(c,f),eu(n,i,c,f,a);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:gi(c,f),lp(n,i,c,f,a);case 3:e:{if(cp(i),n===null)throw Error(t(387));c=i.pendingProps,p=i.memoizedState,f=p.element,wh(n,i),ko(i,c,null,a);var M=i.memoizedState;if(c=M.element,p.isDehydrated)if(p={element:c,isDehydrated:!1,cache:M.cache,pendingSuspenseBoundaries:M.pendingSuspenseBoundaries,transitions:M.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){f=Ls(Error(t(423)),i),i=up(n,i,c,a,f);break e}else if(c!==f){f=Ls(Error(t(424)),i),i=up(n,i,c,a,f);break e}else for(Gn=pr(i.stateNode.containerInfo.firstChild),Vn=i,Ht=!0,mi=null,a=Mh(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Cs(),c===f){i=Xi(n,i,a);break e}An(n,i,c,a)}i=i.child}return i;case 5:return bh(i),n===null&&Pc(i),c=i.type,f=i.pendingProps,p=n!==null?n.memoizedProps:null,M=f.children,Sc(c,f)?M=null:p!==null&&Sc(c,p)&&(i.flags|=32),op(n,i),An(n,i,M,a),i.child;case 6:return n===null&&Pc(i),null;case 13:return dp(n,i,a);case 4:return Oc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Rs(i,null,c,a):An(n,i,c,a),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:gi(c,f),ip(n,i,c,f,a);case 7:return An(n,i,i.pendingProps,a),i.child;case 8:return An(n,i,i.pendingProps.children,a),i.child;case 12:return An(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,p=i.memoizedProps,M=f.value,kt(Io,c._currentValue),c._currentValue=M,p!==null)if(pi(p.value,M)){if(p.children===f.children&&!Pn.current){i=Xi(n,i,a);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var I=p.dependencies;if(I!==null){M=p.child;for(var H=I.firstContext;H!==null;){if(H.context===c){if(p.tag===1){H=ji(-1,a&-a),H.tag=2;var re=p.updateQueue;if(re!==null){re=re.shared;var ve=re.pending;ve===null?H.next=H:(H.next=ve.next,ve.next=H),re.pending=H}}p.lanes|=a,H=p.alternate,H!==null&&(H.lanes|=a),Uc(p.return,a,i),I.lanes|=a;break}H=H.next}}else if(p.tag===10)M=p.type===i.type?null:p.child;else if(p.tag===18){if(M=p.return,M===null)throw Error(t(341));M.lanes|=a,I=M.alternate,I!==null&&(I.lanes|=a),Uc(M,a,i),M=p.sibling}else M=p.child;if(M!==null)M.return=p;else for(M=p;M!==null;){if(M===i){M=null;break}if(p=M.sibling,p!==null){p.return=M.return,M=p;break}M=M.return}p=M}An(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,Ds(i,a),f=ti(f),c=c(f),i.flags|=1,An(n,i,c,a),i.child;case 14:return c=i.type,f=gi(c,i.pendingProps),f=gi(c.type,f),rp(n,i,c,f,a);case 15:return sp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:gi(c,f),Xo(n,i),i.tag=1,Dn(c)?(n=!0,Co(i)):n=!1,Ds(i,a),Kh(i,c,f),Zc(i,c,f,a),tu(null,i,c,!0,n,a);case 19:return hp(n,i,a);case 22:return ap(n,i,a)}throw Error(t(156,i.tag))};function kp(n,i){return X(n,i)}function w_(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ri(n,i,a,c){return new w_(n,i,a,c)}function Su(n){return n=n.prototype,!(!n||!n.isReactComponent)}function T_(n){if(typeof n=="function")return Su(n)?1:0;if(n!=null){if(n=n.$$typeof,n===K)return 11;if(n===oe)return 14}return 2}function Tr(n,i){var a=n.alternate;return a===null?(a=ri(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function il(n,i,a,c,f,p){var M=2;if(c=n,typeof n=="function")Su(n)&&(M=1);else if(typeof n=="string")M=5;else e:switch(n){case L:return Kr(a.children,f,p,i);case z:M=8,f|=8;break;case P:return n=ri(12,a,i,f|2),n.elementType=P,n.lanes=p,n;case q:return n=ri(13,a,i,f),n.elementType=q,n.lanes=p,n;case ce:return n=ri(19,a,i,f),n.elementType=ce,n.lanes=p,n;case ue:return rl(a,f,p,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:M=10;break e;case k:M=9;break e;case K:M=11;break e;case oe:M=14;break e;case ae:M=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ri(M,a,i,f),i.elementType=n,i.type=c,i.lanes=p,i}function Kr(n,i,a,c){return n=ri(7,n,c,i),n.lanes=a,n}function rl(n,i,a,c){return n=ri(22,n,c,i),n.elementType=ue,n.lanes=a,n.stateNode={isHidden:!1},n}function Mu(n,i,a){return n=ri(6,n,null,i),n.lanes=a,n}function Eu(n,i,a){return i=ri(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function A_(n,i,a,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Qn(0),this.expirationTimes=Qn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qn(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function wu(n,i,a,c,f,p,M,I,H){return n=new A_(n,i,a,I,H),i===1?(i=1,p===!0&&(i|=8)):i=0,p=ri(3,null,null,i),n.current=p,p.stateNode=n,p.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},kc(p),n}function b_(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:B,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Op(n){if(!n)return gr;n=n._reactInternals;e:{if(Kn(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Dn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Dn(a))return fh(n,a,i)}return i}function Bp(n,i,a,c,f,p,M,I,H){return n=wu(a,c,!0,n,f,p,M,I,H),n.context=Op(null),a=n.current,c=bn(),f=Er(a),p=ji(c,f),p.callback=i??null,vr(a,p,f),n.current.lanes=f,Rn(n,f,c),In(n,c),n}function sl(n,i,a,c){var f=i.current,p=bn(),M=Er(f);return a=Op(a),i.context===null?i.context=a:i.pendingContext=a,i=ji(p,M),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=vr(f,i,M),n!==null&&(vi(n,f,M,p),Fo(n,f,M)),M}function al(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function zp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Tu(n,i){zp(n,i),(n=n.alternate)&&zp(n,i)}function C_(){return null}var Hp=typeof reportError=="function"?reportError:function(n){console.error(n)};function Au(n){this._internalRoot=n}ol.prototype.render=Au.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));sl(n,i,null,null)},ol.prototype.unmount=Au.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Yr(function(){sl(null,n,null,null)}),i[zi]=null}};function ol(n){this._internalRoot=n}ol.prototype.unstable_scheduleHydration=function(n){if(n){var i=wf();n={blockedOn:null,target:n,priority:i};for(var a=0;a<dr.length&&i!==0&&i<dr[a].priority;a++);dr.splice(a,0,n),a===0&&bf(n)}};function bu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ll(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Vp(){}function R_(n,i,a,c,f){if(f){if(typeof c=="function"){var p=c;c=function(){var re=al(M);p.call(re)}}var M=Bp(i,c,n,0,null,!1,!1,"",Vp);return n._reactRootContainer=M,n[zi]=M.current,Ra(n.nodeType===8?n.parentNode:n),Yr(),M}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var I=c;c=function(){var re=al(H);I.call(re)}}var H=wu(n,0,!1,null,null,!1,!1,"",Vp);return n._reactRootContainer=H,n[zi]=H.current,Ra(n.nodeType===8?n.parentNode:n),Yr(function(){sl(i,H,a,c)}),H}function cl(n,i,a,c,f){var p=a._reactRootContainer;if(p){var M=p;if(typeof f=="function"){var I=f;f=function(){var H=al(M);I.call(H)}}sl(i,M,n,f)}else M=R_(a,i,n,f,c);return al(M)}Mf=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=en(i.pendingLanes);a!==0&&(Zl(i,a|1),In(i,Se()),(Tt&6)===0&&(Fs=Se()+500,_r()))}break;case 13:Yr(function(){var c=Wi(n,1);if(c!==null){var f=bn();vi(c,n,1,f)}}),Tu(n,1)}},Ql=function(n){if(n.tag===13){var i=Wi(n,134217728);if(i!==null){var a=bn();vi(i,n,134217728,a)}Tu(n,134217728)}},Ef=function(n){if(n.tag===13){var i=Er(n),a=Wi(n,i);if(a!==null){var c=bn();vi(a,n,i,c)}Tu(n,i)}},wf=function(){return Nt},Tf=function(n,i){var a=Nt;try{return Nt=n,i()}finally{Nt=a}},be=function(n,i,a){switch(i){case"input":if(lt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var f=Ao(c);if(!f)throw Error(t(90));gt(c),lt(c,f)}}}break;case"textarea":me(n,a);break;case"select":i=a.value,i!=null&&D(n,!!a.multiple,i,!1)}},Dt=xu,jt=Yr;var P_={usingClientEntryPoint:!1,Events:[Na,Es,Ao,Pe,it,xu]},Xa={findFiberByHostInstance:Br,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},D_={bundleType:Xa.bundleType,version:Xa.version,rendererPackageName:Xa.rendererPackageName,rendererConfig:Xa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=w(n),n===null?null:n.stateNode},findFiberByHostInstance:Xa.findFiberByHostInstance||C_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ul=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ul.isDisabled&&ul.supportsFiber)try{Rt=ul.inject(D_),yt=ul}catch{}}return Un.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=P_,Un.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!bu(i))throw Error(t(200));return b_(n,i,null,a)},Un.createRoot=function(n,i){if(!bu(n))throw Error(t(299));var a=!1,c="",f=Hp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=wu(n,1,!1,null,null,a,!1,c,f),n[zi]=i.current,Ra(n.nodeType===8?n.parentNode:n),new Au(i)},Un.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=w(i),n=n===null?null:n.stateNode,n},Un.flushSync=function(n){return Yr(n)},Un.hydrate=function(n,i,a){if(!ll(i))throw Error(t(200));return cl(null,n,i,!0,a)},Un.hydrateRoot=function(n,i,a){if(!bu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,f=!1,p="",M=Hp;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(p=a.identifierPrefix),a.onRecoverableError!==void 0&&(M=a.onRecoverableError)),i=Bp(i,null,n,1,a??null,f,!1,p,M),n[zi]=i.current,Ra(n),c)for(n=0;n<c.length;n++)a=c[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new ol(i)},Un.render=function(n,i,a){if(!ll(i))throw Error(t(200));return cl(null,n,i,!1,a)},Un.unmountComponentAtNode=function(n){if(!ll(n))throw Error(t(40));return n._reactRootContainer?(Yr(function(){cl(null,null,n,!1,function(){n._reactRootContainer=null,n[zi]=null})}),!0):!1},Un.unstable_batchedUpdates=xu,Un.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!ll(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return cl(n,i,a,!1,c)},Un.version="18.3.1-next-f1338f8080-20240426",Un}var Kp;function B_(){if(Kp)return Pu.exports;Kp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Pu.exports=O_(),Pu.exports}var Zp;function z_(){if(Zp)return dl;Zp=1;var s=B_();return dl.createRoot=s.createRoot,dl.hydrateRoot=s.hydrateRoot,dl}var H_=z_();const V_=864e5,G_=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function tf(s){const[e,t,r]=s.split("-").map(Number);return[e,t,r]}function Qp(s){const[e,t,r]=tf(s);return Date.UTC(e,t-1,r)}function On(s=new Date){const e=s.getFullYear(),t=String(s.getMonth()+1).padStart(2,"0"),r=String(s.getDate()).padStart(2,"0");return`${e}-${t}-${r}`}function Qs(s,e){return Math.round((Qp(e)-Qp(s))/V_)}function wi(s,e){const[t,r,o]=tf(s),l=new Date(Date.UTC(t,r-1,o+e)),u=l.getUTCFullYear(),d=String(l.getUTCMonth()+1).padStart(2,"0"),h=String(l.getUTCDate()).padStart(2,"0");return`${u}-${d}-${h}`}function W_(s,e=On()){const t=wi(e,-6);return s>=t&&s<=e}function j_(s,e=On()){const t=wi(e,-13),r=wi(e,-7);return s>=t&&s<=r}function X_(s,e=On()){return s.slice(0,7)===e.slice(0,7)}function Y_(s){const[e,t,r]=tf(s),o=new Date(Date.UTC(e,t-1,r)).getUTCDay();return G_[o]}function $_(s=On()){const[e,t,r]=s.split("-"),o=Number(e),l=Number(t),u=Number(r);return l===1&&u<=30?`${o}-01-31`:`${o+1}-01-31`}function eo(s=On()){const e=Date.UTC(Number(s.slice(0,4)),Number(s.slice(5,7))-1,Number(s.slice(8,10)),10,0,0),t=864e5;return{version:1,studentName:"Kabir",entries:[{id:"sample-entry-7",date:wi(s,-1),type:"in",category:"Side Gig",amount:400,note:"Helped neighbour with math notes",createdAt:e-1*t,updatedAt:e-1*t},{id:"sample-entry-6",date:wi(s,-3),type:"out",category:"Entertainment",amount:180,note:"Weekend movie matinee",createdAt:e-3*t,updatedAt:e-3*t},{id:"sample-entry-5",date:wi(s,-5),type:"out",category:"Travel",amount:140,note:"Metro & bus pass top-up",createdAt:e-5*t,updatedAt:e-5*t},{id:"sample-entry-4",date:wi(s,-6),type:"out",category:"Food & Snacks",amount:180,note:"Canteen lunch with friends",createdAt:e-6*t,updatedAt:e-6*t},{id:"sample-entry-3",date:wi(s,-8),type:"in",category:"Gift / Cashback",amount:200,note:"Bookstore cashback",createdAt:e-8*t,updatedAt:e-8*t},{id:"sample-entry-2",date:wi(s,-9),type:"out",category:"Books & Study",amount:220,note:"Lab notebook & pens",createdAt:e-9*t,updatedAt:e-9*t},{id:"sample-entry-1",date:wi(s,-12),type:"in",category:"Pocket Money",amount:1200,note:"Monthly pocket money",createdAt:e-12*t,updatedAt:e-12*t}],goal:{title:"Headphones",targetAmount:2e3,targetDate:$_(s)},monthlyBudget:{limit:1500}}}function zt(s){const e=Math.round((s+Number.EPSILON)*100)/100;return Object.is(e,-0)?0:e}function $e(s){const e=zt(s),t=Math.abs(e),r=new Intl.NumberFormat("en-IN",{minimumFractionDigits:Number.isInteger(t)?0:2,maximumFractionDigits:2}).format(t);return e<0?`-₹${r}`:`₹${r}`}function q_(s,e,t=On()){const r=[],{goal:o}=s,{goalProgress:l,categoryBreakdown:u,totalSpent:d,thisWeekSpent:h,currentBalance:m,monthlyBudget:_}=e;if(l.isAchieved)r.push({id:"goal-pace",title:"Goal Reached",severity:"success",message:`Goal reached! You've saved ${$e(l.savedTowardGoal)} toward ${o.title}.`});else if(l.remainingDays<0)r.push({id:"goal-pace",title:"Target Date Passed",severity:"warning",message:`Target date (${o.targetDate}) passed ${Math.abs(l.remainingDays)} day(s) ago — ${$e(l.amountRemaining)} still needed for ${o.title}.`});else if(l.remainingDays===0)r.push({id:"goal-pace",title:"Target Date Is Today",severity:"warning",message:`Target date is today! You need ${$e(l.amountRemaining)} today to reach ${o.title}.`});else{const g=zt(l.amountRemaining/l.remainingDays);r.push({id:"goal-pace",title:"Daily Savings Pace",severity:"info",message:`Save ${$e(g)}/day over the next ${l.remainingDays} day(s) to reach your ${$e(o.targetAmount)} ${o.title} goal.`})}if(d>0&&u.length>0){const g=u[0];r.push({id:"category-week",title:"Category & Weekly Pulse",severity:g.percentage>=45?"warning":"info",message:`${g.category} is ${g.percentage}% of your spending (${$e(g.amount)}). This week (last 7 days): ${$e(h)} spent.`})}else r.push({id:"category-week",title:"Weekly Spending Pulse",severity:"info",message:`No expenses logged yet (${$e(0)} spent this week). Add your daily spends to unlock category insights.`});return m<0?r.push({id:"budget-balance",title:"Balance Deficit",severity:"danger",message:`Balance is in deficit by ${$e(Math.abs(m))}. Pause non-essential spends or log pocket money.`}):_.usagePercent>100?r.push({id:"budget-balance",title:"Monthly Budget Exceeded",severity:"danger",message:`Monthly budget exceeded (${_.usagePercent}% of ${$e(_.limit)} used this month).`}):_.usagePercent>=80?r.push({id:"budget-balance",title:"Budget Watch",severity:"warning",message:`Heads up: ${_.usagePercent}% of your ${$e(_.limit)} monthly budget is used.`}):r.push({id:"budget-balance",title:"Budget Healthy",severity:"success",message:`Budget healthy: ${$e(_.remaining)} left of your ${$e(_.limit)} monthly budget.`}),r}function K_(s,e){const t=s.filter(g=>g.date<=e),r=new Set;let o=null;for(const g of t)(o===null||g.date<o)&&(o=g.date),g.type==="out"&&r.add(g.date);const l=[];for(let g=-6;g<=0;g+=1){const v=wi(e,g);l.push({date:v,label:Y_(v),hasSpend:r.has(v)})}if(o===null)return{currentStreak:0,bestStreak:0,last7Days:l};const u=Array.from(r).sort();if(u.length===0){const g=Qs(o,e)+1;return{currentStreak:g,bestStreak:g,last7Days:l}}const d=u[0],h=u[u.length-1],m=Math.max(0,Qs(h,e));let _=Math.max(m,Math.max(0,Qs(o,d)));for(let g=0;g<u.length-1;g+=1){const v=Qs(u[g],u[g+1])-1;v>_&&(_=v)}return{currentStreak:m,bestStreak:_,last7Days:l}}function Z_(s,e=On()){let t=0,r=0,o=0,l=0,u=0;const d=new Map;for(const k of s.entries){if(k.type==="in"){t+=k.amount;continue}r+=k.amount,W_(k.date,e)&&(o+=k.amount),j_(k.date,e)&&(l+=k.amount),X_(k.date,e)&&(u+=k.amount);const K=d.get(k.category);K?(K.amount+=k.amount,K.count+=1):d.set(k.category,{amount:k.amount,count:1})}const h=zt(t),m=zt(r),_=zt(h-m),g=zt(o),v=zt(l),S=Array.from(d.entries()).map(([k,K])=>{const q=zt(K.amount),ce=m>0?zt(q/m*100):0;return{category:k,amount:q,percentage:ce,count:K.count}}).sort((k,K)=>{const q=K.amount-k.amount;return q!==0?q:k.category.localeCompare(K.category)}),T=zt(Math.max(0,_)),b=zt(Math.max(0,s.goal.targetAmount-T)),y=s.goal.targetAmount>0?Math.min(100,zt(T/s.goal.targetAmount*100)):0,x=T>=s.goal.targetAmount,U=Qs(e,s.goal.targetDate),N=!x&&U>0?zt(b/U):null,R=s.monthlyBudget.limit,$=zt(u),B=zt(R-$),L=R>0?zt($/R*100):0,z=L>=100?"over":L>=75?"caution":"on-track",P=K_(s.entries,e),C=[{id:"first-entry",title:"First Entry",description:"Logged at least 1 money transaction.",unlocked:s.entries.length>=1},{id:"quarter-goal",title:"Quarter Way",description:"Reached 25% of your savings goal.",unlocked:y>=25},{id:"half-goal",title:"Halfway Hero",description:"Reached 50% of your savings goal.",unlocked:y>=50},{id:"goal-crusher",title:"Goal Crusher",description:"Hit 100% of your target savings goal.",unlocked:x},{id:"streak-3",title:"Streak Keeper",description:"Maintained a 3+ day no-spend streak.",unlocked:P.bestStreak>=3},{id:"budget-boss",title:"Budget Boss",description:"Tracked spending this month within your budget limit.",unlocked:$>0&&$<=R}];return{totalReceived:h,totalSpent:m,currentBalance:_,thisWeekSpent:g,previousWeekSpent:v,categoryBreakdown:S,goalProgress:{savedTowardGoal:T,amountRemaining:b,progressPercent:y,isAchieved:x,remainingDays:U,dailyNeeded:N},monthlyBudget:{limit:R,thisMonthSpent:$,remaining:B,usagePercent:L,status:z},noSpendStreak:P,badges:C}}function Q_(s,e,t=On()){const{thisWeekSpent:r,previousWeekSpent:o,categoryBreakdown:l,goalProgress:u,currentBalance:d,monthlyBudget:h,noSpendStreak:m}=e,_=zt(r-o);let g=null,v;o===0?(g=null,v=`${$e(r)} spent this week (${$e(0)} last week).`):(g=zt(_/o*100),_>0?v=`${$e(r)} spent this week — up ${g}% vs last week (${$e(o)}).`:_<0?v=`${$e(r)} spent this week — down ${Math.abs(g)}% vs last week (${$e(o)}).`:v=`${$e(r)} spent this week — matching last week (${$e(o)}).`);const S=s.entries.filter(K=>K.date<=t);let T=null;for(const K of S)(T===null||K.date<T)&&(T=K.date);const b=T===null?1:Math.max(1,Qs(T,t)+1),y=S.length===0?0:zt(d/b),x=l[0]??null;let U=null,N=0,R=0,$=null,B;if(!x)B="Log your first expense to spot top spending leaks and 20% trim opportunities.";else if(U=x.category,N=x.amount,R=zt(x.amount*.2),u.isAchieved)$=null,B=`Goal achieved! Trimming ${x.category} by 20% would keep an extra ${$e(R)} in reserve.`;else if(y>0&&R>0){const K=Math.min(u.amountRemaining,R);$=Math.max(1,Math.round(K/y)),B=`Trimming ${x.category} by 20% frees ${$e(R)}, shaving roughly ${$} day(s) off your ${s.goal.title} timeline.`}else $=null,B=`Trimming ${x.category} by 20% frees ${$e(R)} toward your ${s.goal.title} goal once net savings turn positive.`;const L=u.dailyNeeded;let z;if(u.isAchieved)z=`You've already hit your ${$e(s.goal.targetAmount)} target for ${s.goal.title}!`;else if(y<=0)z=L!==null?`Net savings pace is currently ${$e(y)}/day; aim for ${$e(L)}/day to stay on schedule.`:`Net savings pace is currently ${$e(y)}/day; add income or pause spends to rebuild momentum.`;else if(L!==null)if(y>=L)z=`On track! Your ${$e(y)}/day net pace beats the ${$e(L)}/day needed.`;else{const K=zt(L-y);z=`Close the gap: your ${$e(y)}/day pace trails the ${$e(L)}/day target by ${$e(K)}/day.`}else z=`You're saving ${$e(y)}/day overall — update your target date to lock in a fresh daily milestone.`;let P;u.isAchieved?P=`Goal unlocked! Keep guarding your ${$e(d)} balance.`:d<0?P=`Deficit alert: recover ${$e(Math.abs(d))} before resuming extra spends.`:h.status==="over"?P=`Budget cap crossed this month — lean on no-spend days to protect ${s.goal.title}.`:L!==null&&y>=L?P=`Steady pace! At ${$e(y)}/day, ${s.goal.title} is well within reach.`:P=`${$e(u.amountRemaining)} left for ${s.goal.title} — small daily trims add up fast.`;const C=[{id:"pace",title:"Goal Pace Check",detail:z,tone:u.isAchieved||L!==null&&y>=L?"positive":y<=0?"caution":"neutral"},{id:"leak",title:"20% Category Trim",detail:B,tone:x?"neutral":"positive"},{id:"streak-budget",title:"Streak & Budget Guard",detail:m.currentStreak>=3?`${m.currentStreak}-day no-spend streak active with ${$e(h.remaining)} remaining in your monthly budget.`:`Current no-spend streak: ${m.currentStreak} day(s) (best: ${m.bestStreak}). Monthly budget usage is ${h.usagePercent}%.`,tone:h.status==="over"?"caution":m.currentStreak>=3?"positive":"neutral"}],k=[{id:"hit-goal-faster",question:"How do I hit my goal faster?",answer:u.isAchieved?`You've already reached ${s.goal.title}! Set a higher stretch target or keep building your ${m.currentStreak}-day streak.`:x?`${B} Stacking 2 more no-spend days this week also protects your ${$e(h.limit)} budget.`:`Log pocket money or side-gig income and protect no-spend days to close the ${$e(u.amountRemaining)} gap.`},{id:"where-money-going",question:"Where is my money going?",answer:x?`Your #1 expense is ${x.category} at ${$e(x.amount)} (${x.percentage}% of ${$e(e.totalSpent)} total spent across ${l.length} categor${l.length===1?"y":"ies"}).`:"You have ₹0 in expenses logged so far — every rupee received is still in your balance."},{id:"week-vs-last-week",question:"How is this week vs last week?",answer:v}];return{coachHeadline:P,weeklyComparison:{thisWeekSpent:r,prevWeekSpent:o,deltaAmount:_,deltaPercent:g,summary:v},topLeakSimulation:{category:U,currentSpent:N,trim20Savings:R,daysSaved:$,summary:B},paceVerdict:{dailyNetPace:y,dailyNeeded:L,summary:z},insights:C,qaItems:k}}const J_=1e7,Jp=160,em=60;function aa(s){if(typeof s!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))return!1;const[e,t,r]=s.split("-"),o=Number(e),l=Number(t),u=Number(r),d=new Date(o,l-1,u);return d.getFullYear()===o&&d.getMonth()===l-1&&d.getDate()===u}function nf(s){const e=typeof s=="number"?Number.isFinite(s)?String(s):"":typeof s=="string"?s.trim():"";if(!e)return{ok:!1,error:"Please enter a positive amount greater than ₹0."};if(!/^\d+(\.\d+)?$/.test(e))return{ok:!1,error:"Enter a valid positive number using digits and at most one decimal point."};const t=Number(e);if(!Number.isFinite(t))return{ok:!1,error:"Amount must be a finite number."};if(t>J_)return{ok:!1,error:"Amount cannot exceed ₹1,00,00,000."};const r=zt(t);return r<=0?{ok:!1,error:"Amount must be greater than ₹0.00."}:{ok:!0,value:r}}function ex(s){const e=typeof s.date=="string"?s.date.trim():"";if(!e)return{ok:!1,error:"Date is required (YYYY-MM-DD)."};if(!aa(e))return{ok:!1,error:"Please enter a valid calendar date in YYYY-MM-DD format."};if(s.type!=="in"&&s.type!=="out")return{ok:!1,error:"Entry type must be Money In or Money Out."};const t=typeof s.category=="string"?s.category.trim():"";if(!t)return{ok:!1,error:"Please select a category."};const r=nf(s.amount);if(!r.ok)return r;const o=typeof s.note=="string"?s.note.trim():"";return o.length>Jp?{ok:!1,error:`Note must be ${Jp} characters or fewer.`}:{ok:!0,value:{date:e,type:s.type,category:t,amount:r.value,note:o}}}function tx(s){const e=typeof s.title=="string"?s.title.trim():"";if(!e)return{ok:!1,error:"Goal title is required."};if(e.length>em)return{ok:!1,error:`Goal title must be ${em} characters or fewer.`};const t=nf(s.targetAmount);if(!t.ok)return t;const r=typeof s.targetDate=="string"?s.targetDate.trim():"";return r?aa(r)?{ok:!0,value:{title:e,targetAmount:t.value,targetDate:r}}:{ok:!1,error:"Please enter a valid target calendar date in YYYY-MM-DD format."}:{ok:!1,error:"Target date is required (YYYY-MM-DD)."}}function nx(s){const e=nf(s.limit);return e.ok?{ok:!0,value:{limit:e.value}}:e}const pg="moneywise:v1:state",Lu={type:"all",category:"all",dateFrom:"",dateTo:"",search:""};function Hl(s){return[...s].sort((e,t)=>{const r=t.date.localeCompare(e.date);if(r!==0)return r;const o=t.createdAt-e.createdAt;return o!==0?o:t.id.localeCompare(e.id)})}function ix(s,e){const t=e.dateFrom.trim(),r=e.dateTo.trim(),o=t.length>0&&aa(t),l=r.length>0&&aa(r),u=e.search.trim().toLowerCase();return s.filter(d=>!(e.type!=="all"&&d.type!==e.type||e.category!=="all"&&d.category!==e.category||o&&d.date<t||l&&d.date>r||u.length>0&&![d.note.toLowerCase(),d.category.toLowerCase(),d.date.toLowerCase(),String(d.amount).toLowerCase()].some(m=>m.includes(u))))}function rx(s){if(!s||typeof s!="object")return!1;const e=s;return!(typeof e.id!="string"||e.id.trim().length===0||typeof e.date!="string"||!aa(e.date)||e.type!=="in"&&e.type!=="out"||typeof e.category!="string"||e.category.trim().length===0||typeof e.amount!="number"||!Number.isFinite(e.amount)||zt(e.amount)<=0||e.amount>1e7||typeof e.note!="string"||typeof e.createdAt!="number"||!Number.isFinite(e.createdAt)||typeof e.updatedAt!="number"||!Number.isFinite(e.updatedAt))}function sx(s){if(!s||typeof s!="object")return!1;const e=s;if(e.version!==1||typeof e.studentName!="string"||e.studentName.trim().length===0||!Array.isArray(e.entries)||!e.entries.every(rx)||!e.goal||typeof e.goal!="object")return!1;const t=e.goal;if(typeof t.title!="string"||t.title.trim().length===0||typeof t.targetAmount!="number"||!Number.isFinite(t.targetAmount)||zt(t.targetAmount)<=0||t.targetAmount>1e7||typeof t.targetDate!="string"||!aa(t.targetDate)||!e.monthlyBudget||typeof e.monthlyBudget!="object")return!1;const r=e.monthlyBudget;return!(typeof r.limit!="number"||!Number.isFinite(r.limit)||zt(r.limit)<=0||r.limit>1e7)}function mg(){try{if(typeof globalThis<"u"&&"localStorage"in globalThis)return globalThis.localStorage}catch{return}}function ax(s=On(),e=mg()){if(!e)return eo(s);try{const t=e.getItem(pg);if(!t)return eo(s);const r=JSON.parse(t);return sx(r)?{...r,entries:Hl(r.entries)}:eo(s)}catch{return eo(s)}}function Iu(s,e=mg()){if(!e)return!1;try{const t={...s,entries:Hl(s.entries)};return e.setItem(pg,JSON.stringify(t)),!0}catch{return!1}}function ox(){return typeof globalThis<"u"&&globalThis.crypto&&typeof globalThis.crypto.randomUUID=="function"?globalThis.crypto.randomUUID():`mw_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lx=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),gg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var cx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ux=tt.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...d},h)=>tt.createElement("svg",{ref:h,...cx,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:gg("lucide",o),...d},[...u.map(([m,_])=>tt.createElement(m,_)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ft=(s,e)=>{const t=tt.forwardRef(({className:r,...o},l)=>tt.createElement(ux,{ref:l,iconNode:e,className:gg(`lucide-${lx(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rf=Ft("ArrowDownLeft",[["path",{d:"M17 7 7 17",key:"15tmo1"}],["path",{d:"M17 17H7V7",key:"1org7z"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sf=Ft("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dx=Ft("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fx=Ft("BellRing",[["path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",key:"1qo2s2"}],["path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0",key:"qgo35s"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8",key:"tap9e0"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6",key:"5bb3ad"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hx=Ft("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const px=Ft("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mx=Ft("ChartPie",[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",key:"pzmjnu"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83",key:"k2fpak"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const af=Ft("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _g=Ft("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gx=Ft("CirclePlus",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _x=Ft("Filter",[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xx=Ft("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vx=Ft("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yx=Ft("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sx=Ft("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mx=Ft("MessageCircleQuestion",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=Ft("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=Ft("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wx=Ft("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tx=Ft("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=Ft("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ax=Ft("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bx=Ft("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cx=Ft("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rx=Ft("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Px=Ft("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dx=Ft("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function Nx({studentName:s,onResetDemo:e}){return E.jsx("header",{className:"w-full border-b-2 border-[#18181B] bg-[#FBF8F1]/95 backdrop-blur-sm",children:E.jsxs("div",{className:"mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6",children:[E.jsx("div",{className:"flex min-w-0 flex-wrap items-center gap-3",children:E.jsxs("div",{className:"flex items-center gap-2.5",children:[E.jsx("span",{"aria-hidden":"true",className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#B8F26B] font-display text-xl font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B]",children:"₹"}),E.jsxs("div",{className:"min-w-0",children:[E.jsxs("div",{className:"flex items-center gap-2",children:[E.jsx("h1",{className:"font-display text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl",children:"MoneyWise"}),E.jsxs("span",{className:"zine-pill hidden items-center gap-1 bg-[#FFD84D] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#18181B] sm:inline-flex",children:[E.jsx(vg,{className:"h-3 w-3","aria-hidden":"true"}),"Student Edition"]})]}),E.jsxs("p",{className:"mt-0.5 truncate text-xs font-semibold text-[#52525B] sm:text-sm",children:[s,"'s Pocket Ledger • Local-only, zero login"]})]})]})}),E.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[E.jsxs("span",{className:"zine-pill inline-flex items-center gap-1.5 bg-[#F3EFE4] px-3 py-1 text-xs font-bold text-[#18181B]",children:[E.jsx("span",{"aria-hidden":"true",className:"inline-block h-2 w-2 rounded-full bg-[#3B5BFF]"}),"Sample Data Mode"]}),E.jsxs("button",{type:"button","data-testid":"reset-demo-btn",onClick:e,className:"zine-btn inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D] sm:text-sm",children:[E.jsx(xg,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),E.jsx("span",{children:"Reset Demo Data"})]})]})]})})}function Lx({totalReceived:s,totalSpent:e,currentBalance:t}){const r=t<0;return E.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4",children:[E.jsxs("article",{className:"zine-card min-w-0 bg-white p-4",children:[E.jsxs("div",{className:"flex items-center justify-between gap-2",children:[E.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Money Received"}),E.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#B8F26B] text-[#18181B]",children:E.jsx(rf,{className:"h-4 w-4"})})]}),E.jsx("p",{"data-testid":"kpi-received",className:"font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold text-[#18181B]",children:$e(s)}),E.jsx("p",{className:"mt-1 text-xs font-medium text-[#52525B]",children:"Pocket money, gigs & cashback"})]}),E.jsxs("article",{className:"zine-card min-w-0 bg-white p-4",children:[E.jsxs("div",{className:"flex items-center justify-between gap-2",children:[E.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Money Spent"}),E.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FF6B4A] text-white",children:E.jsx(sf,{className:"h-4 w-4"})})]}),E.jsx("p",{"data-testid":"kpi-spent",className:"font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold text-[#18181B]",children:$e(e)}),E.jsx("p",{className:"mt-1 text-xs font-medium text-[#52525B]",children:"Total tracked expenses"})]}),E.jsxs("article",{className:`zine-card min-w-0 p-4 ${r?"bg-[#FFF0EC]":"bg-[#F3EFE4]"}`,children:[E.jsxs("div",{className:"flex items-center justify-between gap-2",children:[E.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Current Balance"}),E.jsx("span",{"aria-hidden":"true",className:`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] ${r?"bg-[#FF6B4A] text-white":"bg-[#FFD84D] text-[#18181B]"}`,children:E.jsx(Px,{className:"h-4 w-4"})})]}),E.jsx("p",{"data-testid":"kpi-balance",className:`font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold ${r?"text-[#C82A0E]":"text-[#18181B]"}`,children:$e(t)}),E.jsx("p",{className:"mt-1 text-xs font-medium text-[#52525B]",children:r?"Deficit — pause extra spends":"Available toward goal"})]})]})}function Ix({goal:s,progress:e,onUpdateGoal:t}){const[r,o]=tt.useState(s.title),[l,u]=tt.useState(String(s.targetAmount)),[d,h]=tt.useState(s.targetDate),[m,_]=tt.useState(null),[g,v]=tt.useState(!1);tt.useEffect(()=>{o(s.title),u(String(s.targetAmount)),h(s.targetDate),_(null)},[s.title,s.targetAmount,s.targetDate]);const S=b=>{b.preventDefault();const y=tx({title:r,targetAmount:l,targetDate:d});if(!y.ok){_(y.error),v(!1);return}_(null),t(y.value),v(!0),window.setTimeout(()=>v(!1),1800)},T=e.remainingDays>0?`${e.remainingDays} day(s) left`:e.remainingDays===0?"Target date is today":`${Math.abs(e.remainingDays)} day(s) past target`;return E.jsxs("section",{"data-testid":"goal-card","aria-labelledby":"savings-goal-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[E.jsx("div",{className:"flex flex-wrap items-start justify-between gap-2",children:E.jsxs("div",{className:"min-w-0 flex-1",children:[E.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[E.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:E.jsx(Ax,{className:"h-4 w-4"})}),E.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Savings Goal"}),E.jsx("span",{className:`zine-pill px-2.5 py-0.5 text-[11px] font-extrabold ${e.isAchieved?"bg-[#B8F26B] text-[#18181B]":"bg-[#F3EFE4] text-[#18181B]"}`,children:e.isAchieved?"Goal Achieved!":T})]}),E.jsxs("div",{className:"mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",children:[E.jsx("h2",{id:"savings-goal-heading",className:"font-display truncate text-xl font-extrabold text-[#18181B] sm:text-2xl",children:s.title}),E.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#52525B]",children:[E.jsxs("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:["Target: ",$e(s.targetAmount)]}),E.jsxs("span",{className:"inline-flex items-center gap-1",children:[E.jsx(px,{className:"h-3.5 w-3.5","aria-hidden":"true"}),"By ",s.targetDate]})]})]})]})}),E.jsxs("div",{className:"mt-3",children:[E.jsxs("div",{className:"mb-1.5 flex flex-wrap items-baseline justify-between gap-2",children:[E.jsxs("p",{"data-testid":"goal-progress-text",className:"text-sm font-extrabold text-[#18181B]",children:[E.jsxs("span",{className:"font-mono-num tabular-nums",children:[e.progressPercent,"%"]})," ","funded (",$e(e.savedTowardGoal)," of"," ",$e(s.targetAmount),")"]}),E.jsx("span",{className:"font-mono-num tabular-nums text-xs font-bold text-[#52525B]",children:e.isAchieved?"Ready to buy!":`${$e(e.amountRemaining)} to go`})]}),E.jsx("div",{className:"h-4 w-full overflow-hidden rounded-full border-2 border-[#18181B] bg-[#F3EFE4]",children:E.jsx("div",{"data-testid":"goal-progress-bar",role:"progressbar","aria-label":"Savings goal progress","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":e.progressPercent,style:{width:`${e.progressPercent}%`},className:`h-full transition-all duration-300 ${e.isAchieved?"bg-[#B8F26B]":"bg-[#3B5BFF]"}`})})]}),E.jsxs("form",{noValidate:!0,"data-testid":"goal-form",onSubmit:S,className:"mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[E.jsxs("div",{className:"grid grid-cols-1 gap-2.5 sm:grid-cols-[1.2fr_0.9fr_1fr_auto] sm:items-end",children:[E.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[E.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Goal Title"}),E.jsx("input",{type:"text","data-testid":"goal-title-input",value:r,onChange:b=>o(b.target.value),placeholder:"e.g. Headphones",className:"zine-input w-full px-2.5 py-1.5 text-sm font-semibold"})]}),E.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[E.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Target (₹)"}),E.jsx("input",{type:"text",inputMode:"decimal","data-testid":"goal-amount-input",value:l,onChange:b=>u(b.target.value),placeholder:"2000",className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"})]}),E.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[E.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Target Date"}),E.jsx("input",{type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"goal-date-input",value:d,onChange:b=>h(b.target.value),className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"})]}),E.jsxs("button",{type:"submit","data-testid":"goal-submit-btn",className:"zine-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FFD84D] px-3.5 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#B8F26B]",children:[E.jsx(af,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),E.jsx("span",{children:g?"Saved!":"Update Goal"})]})]}),m&&E.jsx("p",{role:"alert","data-testid":"goal-error",className:"mt-2.5 rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-3 py-1.5 text-xs font-bold text-[#C82A0E]",children:m})]})]})}const tm={info:{card:"bg-white",badge:"bg-[#3B5BFF] text-white",label:"Insight",Icon:yx},success:{card:"bg-[#F4FCE8]",badge:"bg-[#B8F26B] text-[#18181B]",label:"On Track",Icon:_g},warning:{card:"bg-[#FFFBEA]",badge:"bg-[#FFD84D] text-[#18181B]",label:"Watch",Icon:Cx},danger:{card:"bg-[#FFF1EE]",badge:"bg-[#FF6B4A] text-white",label:"Alert",Icon:Tx}};function Ux({alerts:s}){return E.jsxs("section",{"aria-labelledby":"smart-alerts-heading",className:"min-w-0",children:[E.jsxs("div",{className:"mb-3 flex flex-wrap items-center justify-between gap-2",children:[E.jsxs("div",{className:"flex items-center gap-2",children:[E.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FFD84D]",children:E.jsx(fx,{className:"h-4 w-4 text-[#18181B]"})}),E.jsx("h2",{id:"smart-alerts-heading",className:"font-display text-xl font-extrabold text-[#18181B]",children:"Smart Alerts"})]}),E.jsx("span",{className:"zine-pill bg-[#F3EFE4] px-2.5 py-0.5 text-xs font-bold text-[#52525B]",children:"Live recalculation • Last 7 days = This week"})]}),E.jsx("div",{"data-testid":"smart-alerts-list",className:"grid grid-cols-1 gap-3 md:grid-cols-3",children:s.map(e=>{const t=tm[e.severity]??tm.info,{Icon:r}=t;return E.jsxs("article",{"data-testid":"smart-alert-item",className:`zine-card flex min-w-0 flex-col justify-between gap-2 p-4 ${t.card}`,children:[E.jsxs("div",{className:"flex items-center justify-between gap-2",children:[E.jsx("h3",{className:"text-sm font-extrabold text-[#18181B]",children:e.title}),E.jsxs("span",{className:`zine-pill inline-flex shrink-0 items-center gap-1 px-2 py-0.5 text-[11px] font-extrabold ${t.badge}`,children:[E.jsx(r,{className:"h-3 w-3","aria-hidden":"true"}),t.label]})]}),E.jsx("p",{className:"text-sm font-medium leading-snug text-[#18181B]",children:e.message})]},e.id)})})]})}const nm=["#FF6B4A","#3B5BFF","#FFD84D","#B8F26B","#A855F7","#14B8A6"];function Fx({breakdown:s,totalSpent:e}){const r=2*Math.PI*56;let o=0;const l=s.map((u,d)=>{const h=e>0?u.amount/e:0,m=h*r,_=-o*r;return o+=h,{...u,color:nm[d%nm.length],dashLength:m,dashOffset:_}});return E.jsxs("section",{"data-testid":"category-chart","aria-labelledby":"category-chart-heading",className:"zine-card flex min-w-0 flex-col justify-between bg-white p-4 sm:p-5",children:[E.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[E.jsxs("div",{className:"flex items-center gap-2",children:[E.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#FF6B4A] text-white",children:E.jsx(mx,{className:"h-4 w-4"})}),E.jsxs("div",{children:[E.jsx("h2",{id:"category-chart-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Spending by Category"}),E.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"Full ledger expense breakdown"})]})]}),E.jsx("span",{className:"font-mono-num tabular-nums zine-pill bg-[#F3EFE4] px-3 py-1 text-xs font-extrabold text-[#18181B]",children:$e(e)})]}),e<=0||s.length===0?E.jsxs("div",{className:"mt-5 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#18181B]/35 bg-[#FBF8F1] px-4 py-10 text-center",children:[E.jsx("p",{className:"text-sm font-extrabold text-[#18181B]",children:"No expenses logged yet"}),E.jsx("p",{className:"mt-1 max-w-xs text-xs font-medium text-[#52525B]",children:"Add a Money Out entry below to see your donut breakdown and top spending categories."})]}):E.jsxs("div",{className:"mt-5 grid grid-cols-1 items-center gap-5 sm:grid-cols-[160px_1fr]",children:[E.jsxs("div",{className:"relative mx-auto flex h-40 w-40 shrink-0 items-center justify-center",children:[E.jsxs("svg",{viewBox:"0 0 148 148",className:"h-full w-full -rotate-90",role:"img","aria-label":`Category spending chart totaling ${$e(e)}`,children:[E.jsx("circle",{cx:"74",cy:"74",r:56,fill:"none",stroke:"#F3EFE4",strokeWidth:"22"}),l.map(u=>E.jsx("circle",{cx:"74",cy:"74",r:56,fill:"none",stroke:u.color,strokeWidth:"22",strokeDasharray:`${u.dashLength} ${r}`,strokeDashoffset:u.dashOffset,strokeLinecap:"butt"},u.category)),E.jsx("circle",{cx:"74",cy:"74",r:45,fill:"none",stroke:"#18181B",strokeWidth:"2"}),E.jsx("circle",{cx:"74",cy:"74",r:67,fill:"none",stroke:"#18181B",strokeWidth:"2"})]}),E.jsxs("div",{className:"pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center",children:[E.jsx("span",{className:"text-[10px] font-extrabold uppercase tracking-wider text-[#52525B]",children:"Spent"}),E.jsx("span",{className:"font-mono-num tabular-nums text-sm font-extrabold text-[#18181B]",children:$e(e)})]})]}),E.jsx("ul",{className:"min-w-0 space-y-2.5",children:l.map(u=>E.jsxs("li",{className:"min-w-0",children:[E.jsxs("div",{className:"mb-1 flex items-center justify-between gap-2 text-xs font-bold",children:[E.jsxs("span",{className:"flex min-w-0 items-center gap-2 text-[#18181B]",children:[E.jsx("span",{"aria-hidden":"true",className:"inline-block h-3 w-3 shrink-0 rounded-sm border border-[#18181B]",style:{backgroundColor:u.color}}),E.jsx("span",{className:"truncate",children:u.category})]}),E.jsxs("span",{className:"font-mono-num tabular-nums shrink-0 text-[#18181B]",children:[$e(u.amount)," ",E.jsxs("span",{className:"text-[#52525B]",children:["(",u.percentage,"%)"]})]})]}),E.jsx("div",{className:"h-2.5 w-full overflow-hidden rounded-full border border-[#18181B] bg-[#F3EFE4]",children:E.jsx("div",{style:{width:`${Math.max(4,u.percentage)}%`,backgroundColor:u.color},className:"h-full"})})]},u.category))})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const of="170",ta={ROTATE:0,DOLLY:1,PAN:2},Js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kx=0,im=1,Ox=2,yg=1,Sg=2,Ji=3,rr=0,Bn=1,er=2,Ur=0,na=1,rm=2,sm=3,am=4,Bx=5,rs=100,zx=101,Hx=102,Vx=103,Gx=104,Wx=200,jx=201,Xx=202,Yx=203,fd=204,hd=205,$x=206,qx=207,Kx=208,Zx=209,Qx=210,Jx=211,ev=212,tv=213,nv=214,pd=0,md=1,gd=2,oa=3,_d=4,xd=5,vd=6,yd=7,Mg=0,iv=1,rv=2,Fr=0,sv=1,av=2,ov=3,Eg=4,lv=5,cv=6,uv=7,wg=300,la=301,ca=302,Sd=303,Md=304,Xl=306,Ed=1e3,os=1001,wd=1002,bi=1003,dv=1004,fl=1005,Ui=1006,Uu=1007,ls=1008,sr=1009,Tg=1010,Ag=1011,ro=1012,lf=1013,cs=1014,tr=1015,so=1016,cf=1017,uf=1018,ua=1020,bg=35902,Cg=1021,Rg=1022,Ai=1023,Pg=1024,Dg=1025,ia=1026,da=1027,Ng=1028,df=1029,Lg=1030,ff=1031,hf=1033,Il=33776,Ul=33777,Fl=33778,kl=33779,Td=35840,Ad=35841,bd=35842,Cd=35843,Rd=36196,Pd=37492,Dd=37496,Nd=37808,Ld=37809,Id=37810,Ud=37811,Fd=37812,kd=37813,Od=37814,Bd=37815,zd=37816,Hd=37817,Vd=37818,Gd=37819,Wd=37820,jd=37821,Ol=36492,Xd=36494,Yd=36495,Ig=36283,$d=36284,qd=36285,Kd=36286,fv=3200,hv=3201,Ug=0,pv=1,Ir="",oi="srgb",ha="srgb-linear",Yl="linear",Lt="srgb",Os=7680,om=519,mv=512,gv=513,_v=514,Fg=515,xv=516,vv=517,yv=518,Sv=519,lm=35044,cm="300 es",nr=2e3,Vl=2001;class fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bl=Math.PI/180,Zd=180/Math.PI;function ao(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Sn[s&255]+Sn[s>>8&255]+Sn[s>>16&255]+Sn[s>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[r&255]+Sn[r>>8&255]+Sn[r>>16&255]+Sn[r>>24&255]).toLowerCase()}function wn(s,e,t){return Math.max(e,Math.min(t,s))}function Mv(s,e){return(s%e+e)%e}function Fu(s,e,t){return(1-t)*s+t*e}function $a(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Fn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ev={DEG2RAD:Bl};class ot{constructor(e=0,t=0){ot.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(wn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ht{constructor(e,t,r,o,l,u,d,h,m){ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,h,m)}set(e,t,r,o,l,u,d,h,m){const _=this.elements;return _[0]=e,_[1]=o,_[2]=d,_[3]=t,_[4]=l,_[5]=h,_[6]=r,_[7]=u,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[3],h=r[6],m=r[1],_=r[4],g=r[7],v=r[2],S=r[5],T=r[8],b=o[0],y=o[3],x=o[6],U=o[1],N=o[4],R=o[7],$=o[2],B=o[5],L=o[8];return l[0]=u*b+d*U+h*$,l[3]=u*y+d*N+h*B,l[6]=u*x+d*R+h*L,l[1]=m*b+_*U+g*$,l[4]=m*y+_*N+g*B,l[7]=m*x+_*R+g*L,l[2]=v*b+S*U+T*$,l[5]=v*y+S*N+T*B,l[8]=v*x+S*R+T*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],_=e[8];return t*u*_-t*d*m-r*l*_+r*d*h+o*l*m-o*u*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],_=e[8],g=_*u-d*m,v=d*h-_*l,S=m*l-u*h,T=t*g+r*v+o*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/T;return e[0]=g*b,e[1]=(o*m-_*r)*b,e[2]=(d*r-o*u)*b,e[3]=v*b,e[4]=(_*t-o*h)*b,e[5]=(o*l-d*t)*b,e[6]=S*b,e[7]=(r*h-m*t)*b,e[8]=(u*t-r*l)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,d){const h=Math.cos(l),m=Math.sin(l);return this.set(r*h,r*m,-r*(h*u+m*d)+u+e,-o*m,o*h,-o*(-m*u+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(ku.makeScale(e,t)),this}rotate(e){return this.premultiply(ku.makeRotation(-e)),this}translate(e,t){return this.premultiply(ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ku=new ht;function kg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Gl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wv(){const s=Gl("canvas");return s.style.display="block",s}const um={};function to(s){s in um||(um[s]=!0,console.warn(s))}function Tv(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Av(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bv(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const At={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Lt&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Lt&&(s.r=ra(s.r),s.g=ra(s.g),s.b=ra(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ir?Yl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ir(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ra(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const dm=[.64,.33,.3,.6,.15,.06],fm=[.2126,.7152,.0722],hm=[.3127,.329],pm=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mm=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At.define({[ha]:{primaries:dm,whitePoint:hm,transfer:Yl,toXYZ:pm,fromXYZ:mm,luminanceCoefficients:fm,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:dm,whitePoint:hm,transfer:Lt,toXYZ:pm,fromXYZ:mm,luminanceCoefficients:fm,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}});let Bs;class Cv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bs===void 0&&(Bs=Gl("canvas")),Bs.width=e.width,Bs.height=e.height;const r=Bs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Gl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=ir(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ir(t[r]/255)*255):t[r]=ir(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rv=0;class Og{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=ao(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(Ou(o[u].image)):l.push(Ou(o[u]))}else l=Ou(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Ou(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Cv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pv=0;class zn extends fs{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,r=os,o=os,l=Ui,u=ls,d=Ai,h=sr,m=zn.DEFAULT_ANISOTROPY,_=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=ao(),this.name="",this.source=new Og(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=h,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ed:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case wd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ed:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case wd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=wg;zn.DEFAULT_ANISOTROPY=1;class Yt{constructor(e=0,t=0,r=0,o=1){Yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,m=h[0],_=h[4],g=h[8],v=h[1],S=h[5],T=h[9],b=h[2],y=h[6],x=h[10];if(Math.abs(_-v)<.01&&Math.abs(g-b)<.01&&Math.abs(T-y)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+b)<.1&&Math.abs(T+y)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(m+1)/2,R=(S+1)/2,$=(x+1)/2,B=(_+v)/4,L=(g+b)/4,z=(T+y)/4;return N>R&&N>$?N<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(N),o=B/r,l=L/r):R>$?R<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(R),r=B/o,l=z/o):$<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt($),r=L/l,o=z/l),this.set(r,o,l,t),this}let U=Math.sqrt((y-T)*(y-T)+(g-b)*(g-b)+(v-_)*(v-_));return Math.abs(U)<.001&&(U=1),this.x=(y-T)/U,this.y=(g-b)/U,this.z=(v-_)/U,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dv extends fs{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new zn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Og(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class us extends Dv{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Bg extends zn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=bi,this.minFilter=bi,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nv extends zn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=bi,this.minFilter=bi,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ds{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,d){let h=r[o+0],m=r[o+1],_=r[o+2],g=r[o+3];const v=l[u+0],S=l[u+1],T=l[u+2],b=l[u+3];if(d===0){e[t+0]=h,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(d===1){e[t+0]=v,e[t+1]=S,e[t+2]=T,e[t+3]=b;return}if(g!==b||h!==v||m!==S||_!==T){let y=1-d;const x=h*v+m*S+_*T+g*b,U=x>=0?1:-1,N=1-x*x;if(N>Number.EPSILON){const $=Math.sqrt(N),B=Math.atan2($,x*U);y=Math.sin(y*B)/$,d=Math.sin(d*B)/$}const R=d*U;if(h=h*y+v*R,m=m*y+S*R,_=_*y+T*R,g=g*y+b*R,y===1-d){const $=1/Math.sqrt(h*h+m*m+_*_+g*g);h*=$,m*=$,_*=$,g*=$}}e[t]=h,e[t+1]=m,e[t+2]=_,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,l,u){const d=r[o],h=r[o+1],m=r[o+2],_=r[o+3],g=l[u],v=l[u+1],S=l[u+2],T=l[u+3];return e[t]=d*T+_*g+h*S-m*v,e[t+1]=h*T+_*v+m*g-d*S,e[t+2]=m*T+_*S+d*v-h*g,e[t+3]=_*T-d*g-h*v-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,m=d(r/2),_=d(o/2),g=d(l/2),v=h(r/2),S=h(o/2),T=h(l/2);switch(u){case"XYZ":this._x=v*_*g+m*S*T,this._y=m*S*g-v*_*T,this._z=m*_*T+v*S*g,this._w=m*_*g-v*S*T;break;case"YXZ":this._x=v*_*g+m*S*T,this._y=m*S*g-v*_*T,this._z=m*_*T-v*S*g,this._w=m*_*g+v*S*T;break;case"ZXY":this._x=v*_*g-m*S*T,this._y=m*S*g+v*_*T,this._z=m*_*T+v*S*g,this._w=m*_*g-v*S*T;break;case"ZYX":this._x=v*_*g-m*S*T,this._y=m*S*g+v*_*T,this._z=m*_*T-v*S*g,this._w=m*_*g+v*S*T;break;case"YZX":this._x=v*_*g+m*S*T,this._y=m*S*g+v*_*T,this._z=m*_*T-v*S*g,this._w=m*_*g-v*S*T;break;case"XZY":this._x=v*_*g-m*S*T,this._y=m*S*g-v*_*T,this._z=m*_*T+v*S*g,this._w=m*_*g+v*S*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],d=t[5],h=t[9],m=t[2],_=t[6],g=t[10],v=r+d+g;if(v>0){const S=.5/Math.sqrt(v+1);this._w=.25/S,this._x=(_-h)*S,this._y=(l-m)*S,this._z=(u-o)*S}else if(r>d&&r>g){const S=2*Math.sqrt(1+r-d-g);this._w=(_-h)/S,this._x=.25*S,this._y=(o+u)/S,this._z=(l+m)/S}else if(d>g){const S=2*Math.sqrt(1+d-r-g);this._w=(l-m)/S,this._x=(o+u)/S,this._y=.25*S,this._z=(h+_)/S}else{const S=2*Math.sqrt(1+g-r-d);this._w=(u-o)/S,this._x=(l+m)/S,this._y=(h+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,d=t._x,h=t._y,m=t._z,_=t._w;return this._x=r*_+u*d+o*m-l*h,this._y=o*_+u*h+l*d-r*m,this._z=l*_+u*m+r*h-o*d,this._w=u*_-r*d-o*h-l*m,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*r+t*this._x,this._y=S*o+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const m=Math.sqrt(h),_=Math.atan2(m,d),g=Math.sin((1-t)*_)/m,v=Math.sin(t*_)/m;return this._w=u*g+this._w*v,this._x=r*g+this._x*v,this._y=o*g+this._y*v,this._z=l*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,t=0,r=0){Q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,d=e.z,h=e.w,m=2*(u*o-d*r),_=2*(d*t-l*o),g=2*(l*r-u*t);return this.x=t+h*m+u*g-d*_,this.y=r+h*_+d*m-l*g,this.z=o+h*g+l*_-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*u-r*h,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Bu.copy(this).projectOnVector(e),this.sub(Bu)}reflect(e){return this.sub(Bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(wn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bu=new Q,gm=new ds;class oo{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,yi):yi.fromBufferAttribute(l,u),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),hl.copy(r.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qa),pl.subVectors(this.max,qa),zs.subVectors(e.a,qa),Hs.subVectors(e.b,qa),Vs.subVectors(e.c,qa),br.subVectors(Hs,zs),Cr.subVectors(Vs,Hs),Zr.subVectors(zs,Vs);let t=[0,-br.z,br.y,0,-Cr.z,Cr.y,0,-Zr.z,Zr.y,br.z,0,-br.x,Cr.z,0,-Cr.x,Zr.z,0,-Zr.x,-br.y,br.x,0,-Cr.y,Cr.x,0,-Zr.y,Zr.x,0];return!zu(t,zs,Hs,Vs,pl)||(t=[1,0,0,0,1,0,0,0,1],!zu(t,zs,Hs,Vs,pl))?!1:(ml.crossVectors(br,Cr),t=[ml.x,ml.y,ml.z],zu(t,zs,Hs,Vs,pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const $i=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],yi=new Q,hl=new oo,zs=new Q,Hs=new Q,Vs=new Q,br=new Q,Cr=new Q,Zr=new Q,qa=new Q,pl=new Q,ml=new Q,Qr=new Q;function zu(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){Qr.fromArray(s,l);const d=o.x*Math.abs(Qr.x)+o.y*Math.abs(Qr.y)+o.z*Math.abs(Qr.z),h=e.dot(Qr),m=t.dot(Qr),_=r.dot(Qr);if(Math.max(-Math.max(h,m,_),Math.min(h,m,_))>d)return!1}return!0}const Lv=new oo,Ka=new Q,Hu=new Q;class pf{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Lv.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ka.subVectors(e,this.center);const t=Ka.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Ka,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ka.copy(e.center).add(Hu)),this.expandByPoint(Ka.copy(e.center).sub(Hu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qi=new Q,Vu=new Q,gl=new Q,Rr=new Q,Gu=new Q,_l=new Q,Wu=new Q;class mf{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Vu.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(Vu);const l=e.distanceTo(t)*.5,u=-this.direction.dot(gl),d=Rr.dot(this.direction),h=-Rr.dot(gl),m=Rr.lengthSq(),_=Math.abs(1-u*u);let g,v,S,T;if(_>0)if(g=u*h-d,v=u*d-h,T=l*_,g>=0)if(v>=-T)if(v<=T){const b=1/_;g*=b,v*=b,S=g*(g+u*v+2*d)+v*(u*g+v+2*h)+m}else v=l,g=Math.max(0,-(u*v+d)),S=-g*g+v*(v+2*h)+m;else v=-l,g=Math.max(0,-(u*v+d)),S=-g*g+v*(v+2*h)+m;else v<=-T?(g=Math.max(0,-(-u*l+d)),v=g>0?-l:Math.min(Math.max(-l,-h),l),S=-g*g+v*(v+2*h)+m):v<=T?(g=0,v=Math.min(Math.max(-l,-h),l),S=v*(v+2*h)+m):(g=Math.max(0,-(u*l+d)),v=g>0?l:Math.min(Math.max(-l,-h),l),S=-g*g+v*(v+2*h)+m);else v=u>0?-l:l,g=Math.max(0,-(u*v+d)),S=-g*g+v*(v+2*h)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(Vu).addScaledVector(gl,v),S}intersectSphere(e,t){qi.subVectors(e.center,this.origin);const r=qi.dot(this.direction),o=qi.dot(qi)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=r-u,h=r+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,d,h;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(r=(e.min.x-v.x)*m,o=(e.max.x-v.x)*m):(r=(e.max.x-v.x)*m,o=(e.min.x-v.x)*m),_>=0?(l=(e.min.y-v.y)*_,u=(e.max.y-v.y)*_):(l=(e.max.y-v.y)*_,u=(e.min.y-v.y)*_),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),g>=0?(d=(e.min.z-v.z)*g,h=(e.max.z-v.z)*g):(d=(e.max.z-v.z)*g,h=(e.min.z-v.z)*g),r>h||d>o)||((d>r||r!==r)&&(r=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,r,o,l){Gu.subVectors(t,e),_l.subVectors(r,e),Wu.crossVectors(Gu,_l);let u=this.direction.dot(Wu),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Rr.subVectors(this.origin,e);const h=d*this.direction.dot(_l.crossVectors(Rr,_l));if(h<0)return null;const m=d*this.direction.dot(Gu.cross(Rr));if(m<0||h+m>u)return null;const _=-d*Rr.dot(Wu);return _<0?null:this.at(_/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(e,t,r,o,l,u,d,h,m,_,g,v,S,T,b,y){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,h,m,_,g,v,S,T,b,y)}set(e,t,r,o,l,u,d,h,m,_,g,v,S,T,b,y){const x=this.elements;return x[0]=e,x[4]=t,x[8]=r,x[12]=o,x[1]=l,x[5]=u,x[9]=d,x[13]=h,x[2]=m,x[6]=_,x[10]=g,x[14]=v,x[3]=S,x[7]=T,x[11]=b,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Gs.setFromMatrixColumn(e,0).length(),l=1/Gs.setFromMatrixColumn(e,1).length(),u=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),h=Math.cos(o),m=Math.sin(o),_=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const v=u*_,S=u*g,T=d*_,b=d*g;t[0]=h*_,t[4]=-h*g,t[8]=m,t[1]=S+T*m,t[5]=v-b*m,t[9]=-d*h,t[2]=b-v*m,t[6]=T+S*m,t[10]=u*h}else if(e.order==="YXZ"){const v=h*_,S=h*g,T=m*_,b=m*g;t[0]=v+b*d,t[4]=T*d-S,t[8]=u*m,t[1]=u*g,t[5]=u*_,t[9]=-d,t[2]=S*d-T,t[6]=b+v*d,t[10]=u*h}else if(e.order==="ZXY"){const v=h*_,S=h*g,T=m*_,b=m*g;t[0]=v-b*d,t[4]=-u*g,t[8]=T+S*d,t[1]=S+T*d,t[5]=u*_,t[9]=b-v*d,t[2]=-u*m,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const v=u*_,S=u*g,T=d*_,b=d*g;t[0]=h*_,t[4]=T*m-S,t[8]=v*m+b,t[1]=h*g,t[5]=b*m+v,t[9]=S*m-T,t[2]=-m,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const v=u*h,S=u*m,T=d*h,b=d*m;t[0]=h*_,t[4]=b-v*g,t[8]=T*g+S,t[1]=g,t[5]=u*_,t[9]=-d*_,t[2]=-m*_,t[6]=S*g+T,t[10]=v-b*g}else if(e.order==="XZY"){const v=u*h,S=u*m,T=d*h,b=d*m;t[0]=h*_,t[4]=-g,t[8]=m*_,t[1]=v*g+b,t[5]=u*_,t[9]=S*g-T,t[2]=T*g-S,t[6]=d*_,t[10]=b*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Iv,e,Uv)}lookAt(e,t,r){const o=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Pr.crossVectors(r,jn),Pr.lengthSq()===0&&(Math.abs(r.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Pr.crossVectors(r,jn)),Pr.normalize(),xl.crossVectors(jn,Pr),o[0]=Pr.x,o[4]=xl.x,o[8]=jn.x,o[1]=Pr.y,o[5]=xl.y,o[9]=jn.y,o[2]=Pr.z,o[6]=xl.z,o[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[4],h=r[8],m=r[12],_=r[1],g=r[5],v=r[9],S=r[13],T=r[2],b=r[6],y=r[10],x=r[14],U=r[3],N=r[7],R=r[11],$=r[15],B=o[0],L=o[4],z=o[8],P=o[12],C=o[1],k=o[5],K=o[9],q=o[13],ce=o[2],oe=o[6],ae=o[10],ue=o[14],V=o[3],de=o[7],le=o[11],F=o[15];return l[0]=u*B+d*C+h*ce+m*V,l[4]=u*L+d*k+h*oe+m*de,l[8]=u*z+d*K+h*ae+m*le,l[12]=u*P+d*q+h*ue+m*F,l[1]=_*B+g*C+v*ce+S*V,l[5]=_*L+g*k+v*oe+S*de,l[9]=_*z+g*K+v*ae+S*le,l[13]=_*P+g*q+v*ue+S*F,l[2]=T*B+b*C+y*ce+x*V,l[6]=T*L+b*k+y*oe+x*de,l[10]=T*z+b*K+y*ae+x*le,l[14]=T*P+b*q+y*ue+x*F,l[3]=U*B+N*C+R*ce+$*V,l[7]=U*L+N*k+R*oe+$*de,l[11]=U*z+N*K+R*ae+$*le,l[15]=U*P+N*q+R*ue+$*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],d=e[5],h=e[9],m=e[13],_=e[2],g=e[6],v=e[10],S=e[14],T=e[3],b=e[7],y=e[11],x=e[15];return T*(+l*h*g-o*m*g-l*d*v+r*m*v+o*d*S-r*h*S)+b*(+t*h*S-t*m*v+l*u*v-o*u*S+o*m*_-l*h*_)+y*(+t*m*g-t*d*S-l*u*g+r*u*S+l*d*_-r*m*_)+x*(-o*d*_-t*h*g+t*d*v+o*u*g-r*u*v+r*h*_)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],_=e[8],g=e[9],v=e[10],S=e[11],T=e[12],b=e[13],y=e[14],x=e[15],U=g*y*m-b*v*m+b*h*S-d*y*S-g*h*x+d*v*x,N=T*v*m-_*y*m-T*h*S+u*y*S+_*h*x-u*v*x,R=_*b*m-T*g*m+T*d*S-u*b*S-_*d*x+u*g*x,$=T*g*h-_*b*h-T*d*v+u*b*v+_*d*y-u*g*y,B=t*U+r*N+o*R+l*$;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/B;return e[0]=U*L,e[1]=(b*v*l-g*y*l-b*o*S+r*y*S+g*o*x-r*v*x)*L,e[2]=(d*y*l-b*h*l+b*o*m-r*y*m-d*o*x+r*h*x)*L,e[3]=(g*h*l-d*v*l-g*o*m+r*v*m+d*o*S-r*h*S)*L,e[4]=N*L,e[5]=(_*y*l-T*v*l+T*o*S-t*y*S-_*o*x+t*v*x)*L,e[6]=(T*h*l-u*y*l-T*o*m+t*y*m+u*o*x-t*h*x)*L,e[7]=(u*v*l-_*h*l+_*o*m-t*v*m-u*o*S+t*h*S)*L,e[8]=R*L,e[9]=(T*g*l-_*b*l-T*r*S+t*b*S+_*r*x-t*g*x)*L,e[10]=(u*b*l-T*d*l+T*r*m-t*b*m-u*r*x+t*d*x)*L,e[11]=(_*d*l-u*g*l-_*r*m+t*g*m+u*r*S-t*d*S)*L,e[12]=$*L,e[13]=(_*b*o-T*g*o+T*r*v-t*b*v-_*r*y+t*g*y)*L,e[14]=(T*d*o-u*b*o-T*r*h+t*b*h+u*r*y-t*d*y)*L,e[15]=(u*g*o-_*d*o+_*r*h-t*g*h-u*r*v+t*d*v)*L,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,d=e.y,h=e.z,m=l*u,_=l*d;return this.set(m*u+r,m*d-o*h,m*h+o*d,0,m*d+o*h,_*d+r,_*h-o*u,0,m*h-o*d,_*h+o*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,m=l+l,_=u+u,g=d+d,v=l*m,S=l*_,T=l*g,b=u*_,y=u*g,x=d*g,U=h*m,N=h*_,R=h*g,$=r.x,B=r.y,L=r.z;return o[0]=(1-(b+x))*$,o[1]=(S+R)*$,o[2]=(T-N)*$,o[3]=0,o[4]=(S-R)*B,o[5]=(1-(v+x))*B,o[6]=(y+U)*B,o[7]=0,o[8]=(T+N)*L,o[9]=(y-U)*L,o[10]=(1-(v+b))*L,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=Gs.set(o[0],o[1],o[2]).length();const u=Gs.set(o[4],o[5],o[6]).length(),d=Gs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Si.copy(this);const m=1/l,_=1/u,g=1/d;return Si.elements[0]*=m,Si.elements[1]*=m,Si.elements[2]*=m,Si.elements[4]*=_,Si.elements[5]*=_,Si.elements[6]*=_,Si.elements[8]*=g,Si.elements[9]*=g,Si.elements[10]*=g,t.setFromRotationMatrix(Si),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,o,l,u,d=nr){const h=this.elements,m=2*l/(t-e),_=2*l/(r-o),g=(t+e)/(t-e),v=(r+o)/(r-o);let S,T;if(d===nr)S=-(u+l)/(u-l),T=-2*u*l/(u-l);else if(d===Vl)S=-u/(u-l),T=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=m,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=_,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,l,u,d=nr){const h=this.elements,m=1/(t-e),_=1/(r-o),g=1/(u-l),v=(t+e)*m,S=(r+o)*_;let T,b;if(d===nr)T=(u+l)*g,b=-2*g;else if(d===Vl)T=l*g,b=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*m,h[4]=0,h[8]=0,h[12]=-v,h[1]=0,h[5]=2*_,h[9]=0,h[13]=-S,h[2]=0,h[6]=0,h[10]=b,h[14]=-T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Gs=new Q,Si=new Wt,Iv=new Q(0,0,0),Uv=new Q(1,1,1),Pr=new Q,xl=new Q,jn=new Q,_m=new Wt,xm=new ds;class ki{constructor(e=0,t=0,r=0,o=ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],m=o[5],_=o[9],g=o[2],v=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(wn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(wn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-wn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,S),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(wn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-wn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return _m.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_m,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xm.setFromEuler(this),this.setFromQuaternion(xm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ki.DEFAULT_ORDER="XYZ";class gf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Fv=0;const vm=new Q,Ws=new ds,Ki=new Wt,vl=new Q,Za=new Q,kv=new Q,Ov=new ds,ym=new Q(1,0,0),Sm=new Q(0,1,0),Mm=new Q(0,0,1),Em={type:"added"},Bv={type:"removed"},js={type:"childadded",child:null},ju={type:"childremoved",child:null};class pn extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new Q,t=new ki,r=new ds,o=new Q(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Wt},normalMatrix:{value:new ht}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(ym,e)}rotateY(e){return this.rotateOnAxis(Sm,e)}rotateZ(e){return this.rotateOnAxis(Mm,e)}translateOnAxis(e,t){return vm.copy(e).applyQuaternion(this.quaternion),this.position.add(vm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ym,e)}translateY(e){return this.translateOnAxis(Sm,e)}translateZ(e){return this.translateOnAxis(Mm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?vl.copy(e):vl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Za,vl,this.up):Ki.lookAt(vl,Za,this.up),this.quaternion.setFromRotationMatrix(Ki),o&&(Ki.extractRotation(o.matrixWorld),Ws.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Em),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bv),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Em),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,e,kv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,Ov,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let m=0,_=h.length;m<_;m++){const g=h[m];l(e.shapes,g)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,m=this.material.length;h<m;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),m=u(e.textures),_=u(e.images),g=u(e.shapes),v=u(e.skeletons),S=u(e.animations),T=u(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),m.length>0&&(r.textures=m),_.length>0&&(r.images=_),g.length>0&&(r.shapes=g),v.length>0&&(r.skeletons=v),S.length>0&&(r.animations=S),T.length>0&&(r.nodes=T)}return r.object=o,r;function u(d){const h=[];for(const m in d){const _=d[m];delete _.metadata,h.push(_)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}pn.DEFAULT_UP=new Q(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new Q,Zi=new Q,Xu=new Q,Qi=new Q,Xs=new Q,Ys=new Q,wm=new Q,Yu=new Q,$u=new Q,qu=new Q,Ku=new Yt,Zu=new Yt,Qu=new Yt;class Ti{constructor(e=new Q,t=new Q,r=new Q){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Mi.subVectors(e,t),o.cross(Mi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Mi.subVectors(o,t),Zi.subVectors(r,t),Xu.subVectors(e,t);const u=Mi.dot(Mi),d=Mi.dot(Zi),h=Mi.dot(Xu),m=Zi.dot(Zi),_=Zi.dot(Xu),g=u*m-d*d;if(g===0)return l.set(0,0,0),null;const v=1/g,S=(m*h-d*_)*v,T=(u*_-d*h)*v;return l.set(1-S-T,T,S)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,r,o,l,u,d,h){return this.getBarycoord(e,t,r,o,Qi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Qi.x),h.addScaledVector(u,Qi.y),h.addScaledVector(d,Qi.z),h)}static getInterpolatedAttribute(e,t,r,o,l,u){return Ku.setScalar(0),Zu.setScalar(0),Qu.setScalar(0),Ku.fromBufferAttribute(e,t),Zu.fromBufferAttribute(e,r),Qu.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Ku,l.x),u.addScaledVector(Zu,l.y),u.addScaledVector(Qu,l.z),u}static isFrontFacing(e,t,r,o){return Mi.subVectors(r,t),Zi.subVectors(e,t),Mi.cross(Zi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Mi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Ti.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,d;Xs.subVectors(o,r),Ys.subVectors(l,r),Yu.subVectors(e,r);const h=Xs.dot(Yu),m=Ys.dot(Yu);if(h<=0&&m<=0)return t.copy(r);$u.subVectors(e,o);const _=Xs.dot($u),g=Ys.dot($u);if(_>=0&&g<=_)return t.copy(o);const v=h*g-_*m;if(v<=0&&h>=0&&_<=0)return u=h/(h-_),t.copy(r).addScaledVector(Xs,u);qu.subVectors(e,l);const S=Xs.dot(qu),T=Ys.dot(qu);if(T>=0&&S<=T)return t.copy(l);const b=S*m-h*T;if(b<=0&&m>=0&&T<=0)return d=m/(m-T),t.copy(r).addScaledVector(Ys,d);const y=_*T-S*g;if(y<=0&&g-_>=0&&S-T>=0)return wm.subVectors(l,o),d=(g-_)/(g-_+(S-T)),t.copy(o).addScaledVector(wm,d);const x=1/(y+b+v);return u=b*x,d=v*x,t.copy(r).addScaledVector(Xs,u).addScaledVector(Ys,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},yl={h:0,s:0,l:0};function Ju(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class St{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=At.workingColorSpace){return this.r=e,this.g=t,this.b=r,At.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=At.workingColorSpace){if(e=Mv(e,1),t=wn(t,0,1),r=wn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Ju(u,l,e+1/3),this.g=Ju(u,l,e),this.b=Ju(u,l,e-1/3)}return At.toWorkingColorSpace(this,o),this}setStyle(e,t=oi){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){const r=zg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return At.fromWorkingColorSpace(Mn.copy(this),e),Math.round(wn(Mn.r*255,0,255))*65536+Math.round(wn(Mn.g*255,0,255))*256+Math.round(wn(Mn.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(Mn.copy(this),t);const r=Mn.r,o=Mn.g,l=Mn.b,u=Math.max(r,o,l),d=Math.min(r,o,l);let h,m;const _=(d+u)/2;if(d===u)h=0,m=0;else{const g=u-d;switch(m=_<=.5?g/(u+d):g/(2-u-d),u){case r:h=(o-l)/g+(o<l?6:0);break;case o:h=(l-r)/g+2;break;case l:h=(r-o)/g+4;break}h/=6}return e.h=h,e.s=m,e.l=_,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=oi){At.fromWorkingColorSpace(Mn.copy(this),e);const t=Mn.r,r=Mn.g,o=Mn.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(yl);const r=Fu(Dr.h,yl.h,t),o=Fu(Dr.s,yl.s,t),l=Fu(Dr.l,yl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new St;St.NAMES=zg;let zv=0;class lo extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=ao(),this.name="",this.blending=na,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fd,this.blendDst=hd,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==na&&(r.blending=this.blending),this.side!==rr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==fd&&(r.blendSrc=this.blendSrc),this.blendDst!==hd&&(r.blendDst=this.blendDst),this.blendEquation!==rs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==oa&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==om&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Wl extends lo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Mg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new Q,Sl=new ot;class Fi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=lm,this.updateRanges=[],this.gpuType=tr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix3(e),this.setXY(t,Sl.x,Sl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=$a(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Fn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$a(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$a(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$a(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$a(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),r=Fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),r=Fn(r,this.array),o=Fn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),r=Fn(r,this.array),o=Fn(o,this.array),l=Fn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lm&&(e.usage=this.usage),e}}class Hg extends Fi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Vg extends Fi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Yn extends Fi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Hv=0;const si=new Wt,ed=new pn,$s=new Q,Xn=new oo,Qa=new oo,dn=new Q;class ar extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kg(e)?Vg:Hg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ht().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,r){return si.makeTranslation(e,t,r),this.applyMatrix4(si),this}scale(e,t,r){return si.makeScale(e,t,r),this.applyMatrix4(si),this}lookAt(e){return ed.lookAt(e),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Yn(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Xn.setFromBufferAttribute(l),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pf);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const r=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];Qa.setFromBufferAttribute(d),this.morphTargetsRelative?(dn.addVectors(Xn.min,Qa.min),Xn.expandByPoint(dn),dn.addVectors(Xn.max,Qa.max),Xn.expandByPoint(dn)):(Xn.expandByPoint(Qa.min),Xn.expandByPoint(Qa.max))}Xn.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)dn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(dn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)dn.fromBufferAttribute(d,m),h&&($s.fromBufferAttribute(e,m),dn.add($s)),o=Math.max(o,r.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fi(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let z=0;z<r.count;z++)d[z]=new Q,h[z]=new Q;const m=new Q,_=new Q,g=new Q,v=new ot,S=new ot,T=new ot,b=new Q,y=new Q;function x(z,P,C){m.fromBufferAttribute(r,z),_.fromBufferAttribute(r,P),g.fromBufferAttribute(r,C),v.fromBufferAttribute(l,z),S.fromBufferAttribute(l,P),T.fromBufferAttribute(l,C),_.sub(m),g.sub(m),S.sub(v),T.sub(v);const k=1/(S.x*T.y-T.x*S.y);isFinite(k)&&(b.copy(_).multiplyScalar(T.y).addScaledVector(g,-S.y).multiplyScalar(k),y.copy(g).multiplyScalar(S.x).addScaledVector(_,-T.x).multiplyScalar(k),d[z].add(b),d[P].add(b),d[C].add(b),h[z].add(y),h[P].add(y),h[C].add(y))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let z=0,P=U.length;z<P;++z){const C=U[z],k=C.start,K=C.count;for(let q=k,ce=k+K;q<ce;q+=3)x(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const N=new Q,R=new Q,$=new Q,B=new Q;function L(z){$.fromBufferAttribute(o,z),B.copy($);const P=d[z];N.copy(P),N.sub($.multiplyScalar($.dot(P))).normalize(),R.crossVectors(B,P);const k=R.dot(h[z])<0?-1:1;u.setXYZW(z,N.x,N.y,N.z,k)}for(let z=0,P=U.length;z<P;++z){const C=U[z],k=C.start,K=C.count;for(let q=k,ce=k+K;q<ce;q+=3)L(e.getX(q+0)),L(e.getX(q+1)),L(e.getX(q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Fi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,S=r.count;v<S;v++)r.setXYZ(v,0,0,0);const o=new Q,l=new Q,u=new Q,d=new Q,h=new Q,m=new Q,_=new Q,g=new Q;if(e)for(let v=0,S=e.count;v<S;v+=3){const T=e.getX(v+0),b=e.getX(v+1),y=e.getX(v+2);o.fromBufferAttribute(t,T),l.fromBufferAttribute(t,b),u.fromBufferAttribute(t,y),_.subVectors(u,l),g.subVectors(o,l),_.cross(g),d.fromBufferAttribute(r,T),h.fromBufferAttribute(r,b),m.fromBufferAttribute(r,y),d.add(_),h.add(_),m.add(_),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(b,h.x,h.y,h.z),r.setXYZ(y,m.x,m.y,m.z)}else for(let v=0,S=t.count;v<S;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),_.subVectors(u,l),g.subVectors(o,l),_.cross(g),r.setXYZ(v+0,_.x,_.y,_.z),r.setXYZ(v+1,_.x,_.y,_.z),r.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(d,h){const m=d.array,_=d.itemSize,g=d.normalized,v=new m.constructor(h.length*_);let S=0,T=0;for(let b=0,y=h.length;b<y;b++){d.isInterleavedBufferAttribute?S=h[b]*d.data.stride+d.offset:S=h[b]*_;for(let x=0;x<_;x++)v[T++]=m[S++]}return new Fi(v,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ar,r=this.index.array,o=this.attributes;for(const d in o){const h=o[d],m=e(h,r);t.setAttribute(d,m)}const l=this.morphAttributes;for(const d in l){const h=[],m=l[d];for(let _=0,g=m.length;_<g;_++){const v=m[_],S=e(v,r);h.push(S)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const m=u[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(e[m]=h[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const m=r[h];e.data.attributes[h]=m.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],_=[];for(let g=0,v=m.length;g<v;g++){const S=m[g];_.push(S.toJSON(e.data))}_.length>0&&(o[h]=_,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const m in o){const _=o[m];this.setAttribute(m,_.clone(t))}const l=e.morphAttributes;for(const m in l){const _=[],g=l[m];for(let v=0,S=g.length;v<S;v++)_.push(g[v].clone(t));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,_=u.length;m<_;m++){const g=u[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tm=new Wt,Jr=new mf,Ml=new pf,Am=new Q,El=new Q,wl=new Q,Tl=new Q,td=new Q,Al=new Q,bm=new Q,bl=new Q;class vt extends pn{constructor(e=new ar,t=new Wl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){Al.set(0,0,0);for(let h=0,m=l.length;h<m;h++){const _=d[h],g=l[h];_!==0&&(td.fromBufferAttribute(g,e),u?Al.addScaledVector(td,_):Al.addScaledVector(td.sub(t),_))}t.add(Al)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ml.copy(r.boundingSphere),Ml.applyMatrix4(l),Jr.copy(e.ray).recast(e.near),!(Ml.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(Ml,Am)===null||Jr.origin.distanceToSquared(Am)>(e.far-e.near)**2))&&(Tm.copy(l).invert(),Jr.copy(e.ray).applyMatrix4(Tm),!(r.boundingBox!==null&&Jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Jr)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,m=l.attributes.uv,_=l.attributes.uv1,g=l.attributes.normal,v=l.groups,S=l.drawRange;if(d!==null)if(Array.isArray(u))for(let T=0,b=v.length;T<b;T++){const y=v[T],x=u[y.materialIndex],U=Math.max(y.start,S.start),N=Math.min(d.count,Math.min(y.start+y.count,S.start+S.count));for(let R=U,$=N;R<$;R+=3){const B=d.getX(R),L=d.getX(R+1),z=d.getX(R+2);o=Cl(this,x,e,r,m,_,g,B,L,z),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const T=Math.max(0,S.start),b=Math.min(d.count,S.start+S.count);for(let y=T,x=b;y<x;y+=3){const U=d.getX(y),N=d.getX(y+1),R=d.getX(y+2);o=Cl(this,u,e,r,m,_,g,U,N,R),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let T=0,b=v.length;T<b;T++){const y=v[T],x=u[y.materialIndex],U=Math.max(y.start,S.start),N=Math.min(h.count,Math.min(y.start+y.count,S.start+S.count));for(let R=U,$=N;R<$;R+=3){const B=R,L=R+1,z=R+2;o=Cl(this,x,e,r,m,_,g,B,L,z),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const T=Math.max(0,S.start),b=Math.min(h.count,S.start+S.count);for(let y=T,x=b;y<x;y+=3){const U=y,N=y+1,R=y+2;o=Cl(this,u,e,r,m,_,g,U,N,R),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function Vv(s,e,t,r,o,l,u,d){let h;if(e.side===Bn?h=r.intersectTriangle(u,l,o,!0,d):h=r.intersectTriangle(o,l,u,e.side===rr,d),h===null)return null;bl.copy(d),bl.applyMatrix4(s.matrixWorld);const m=t.ray.origin.distanceTo(bl);return m<t.near||m>t.far?null:{distance:m,point:bl.clone(),object:s}}function Cl(s,e,t,r,o,l,u,d,h,m){s.getVertexPosition(d,El),s.getVertexPosition(h,wl),s.getVertexPosition(m,Tl);const _=Vv(s,e,t,r,El,wl,Tl,bm);if(_){const g=new Q;Ti.getBarycoord(bm,El,wl,Tl,g),o&&(_.uv=Ti.getInterpolatedAttribute(o,d,h,m,g,new ot)),l&&(_.uv1=Ti.getInterpolatedAttribute(l,d,h,m,g,new ot)),u&&(_.normal=Ti.getInterpolatedAttribute(u,d,h,m,g,new Q),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const v={a:d,b:h,c:m,normal:new Q,materialIndex:0};Ti.getNormal(El,wl,Tl,v.normal),_.face=v,_.barycoord=g}return _}class En extends ar{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],m=[],_=[],g=[];let v=0,S=0;T("z","y","x",-1,-1,r,t,e,u,l,0),T("z","y","x",1,-1,r,t,-e,u,l,1),T("x","z","y",1,1,e,r,t,o,u,2),T("x","z","y",1,-1,e,r,-t,o,u,3),T("x","y","z",1,-1,e,t,r,o,l,4),T("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new Yn(m,3)),this.setAttribute("normal",new Yn(_,3)),this.setAttribute("uv",new Yn(g,2));function T(b,y,x,U,N,R,$,B,L,z,P){const C=R/L,k=$/z,K=R/2,q=$/2,ce=B/2,oe=L+1,ae=z+1;let ue=0,V=0;const de=new Q;for(let le=0;le<ae;le++){const F=le*k-q;for(let ie=0;ie<oe;ie++){const Ie=ie*C-K;de[b]=Ie*U,de[y]=F*N,de[x]=ce,m.push(de.x,de.y,de.z),de[b]=0,de[y]=0,de[x]=B>0?1:-1,_.push(de.x,de.y,de.z),g.push(ie/L),g.push(1-le/z),ue+=1}}for(let le=0;le<z;le++)for(let F=0;F<L;F++){const ie=v+F+oe*le,Ie=v+F+oe*(le+1),ee=v+(F+1)+oe*(le+1),he=v+(F+1)+oe*le;h.push(ie,Ie,he),h.push(Ie,ee,he),V+=6}d.addGroup(S,V,P),S+=V,v+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fa(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Cn(s){const e={};for(let t=0;t<s.length;t++){const r=fa(s[t]);for(const o in r)e[o]=r[o]}return e}function Gv(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const Wv={clone:fa,merge:Cn};var jv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kr extends lo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jv,this.fragmentShader=Xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fa(e.uniforms),this.uniformsGroups=Gv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Wg extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=nr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Nr=new Q,Cm=new ot,Rm=new ot;class li extends Wg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zd*2*Math.atan(Math.tan(Bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,Rm),t.subVectors(Rm,Cm)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bl*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,m=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*r/m,o*=u.width/h,r*=u.height/m}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qs=-90,Ks=1;class Yv extends pn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new li(qs,Ks,e,t);o.layers=this.layers,this.add(o);const l=new li(qs,Ks,e,t);l.layers=this.layers,this.add(l);const u=new li(qs,Ks,e,t);u.layers=this.layers,this.add(u);const d=new li(qs,Ks,e,t);d.layers=this.layers,this.add(d);const h=new li(qs,Ks,e,t);h.layers=this.layers,this.add(h);const m=new li(qs,Ks,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,d,h]=t;for(const m of t)this.remove(m);if(e===nr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Vl)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,m,_]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,d),e.setRenderTarget(r,3,o),e.render(t,h),e.setRenderTarget(r,4,o),e.render(t,m),r.texture.generateMipmaps=b,e.setRenderTarget(r,5,o),e.render(t,_),e.setRenderTarget(g,v,S),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class jg extends zn{constructor(e,t,r,o,l,u,d,h,m,_){e=e!==void 0?e:[],t=t!==void 0?t:la,super(e,t,r,o,l,u,d,h,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $v extends us{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new jg(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ui}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new En(5,5,5),l=new kr({name:"CubemapFromEquirect",uniforms:fa(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Bn,blending:Ur});l.uniforms.tEquirect.value=t;const u=new vt(o,l),d=t.minFilter;return t.minFilter===ls&&(t.minFilter=Ui),new Yv(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const nd=new Q,qv=new Q,Kv=new ht;class Lr{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=nd.subVectors(r,t).cross(qv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(nd),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Kv.getNormalMatrix(e),o=this.coplanarPoint(nd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new pf,Rl=new Q;class _f{constructor(e=new Lr,t=new Lr,r=new Lr,o=new Lr,l=new Lr,u=new Lr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=nr){const r=this.planes,o=e.elements,l=o[0],u=o[1],d=o[2],h=o[3],m=o[4],_=o[5],g=o[6],v=o[7],S=o[8],T=o[9],b=o[10],y=o[11],x=o[12],U=o[13],N=o[14],R=o[15];if(r[0].setComponents(h-l,v-m,y-S,R-x).normalize(),r[1].setComponents(h+l,v+m,y+S,R+x).normalize(),r[2].setComponents(h+u,v+_,y+T,R+U).normalize(),r[3].setComponents(h-u,v-_,y-T,R-U).normalize(),r[4].setComponents(h-d,v-g,y-b,R-N).normalize(),t===nr)r[5].setComponents(h+d,v+g,y+b,R+N).normalize();else if(t===Vl)r[5].setComponents(d,g,b,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Rl.x=o.normal.x>0?e.max.x:e.min.x,Rl.y=o.normal.y>0?e.max.y:e.min.y,Rl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xg(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Zv(s){const e=new WeakMap;function t(d,h){const m=d.array,_=d.usage,g=m.byteLength,v=s.createBuffer();s.bindBuffer(h,v),s.bufferData(h,m,_),d.onUploadCallback();let S;if(m instanceof Float32Array)S=s.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=s.SHORT;else if(m instanceof Uint32Array)S=s.UNSIGNED_INT;else if(m instanceof Int32Array)S=s.INT;else if(m instanceof Int8Array)S=s.BYTE;else if(m instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,h,m){const _=h.array,g=h.updateRanges;if(s.bindBuffer(m,d),g.length===0)s.bufferSubData(m,0,_);else{g.sort((S,T)=>S.start-T.start);let v=0;for(let S=1;S<g.length;S++){const T=g[v],b=g[S];b.start<=T.start+T.count+1?T.count=Math.max(T.count,b.start+b.count-T.start):(++v,g[v]=b)}g.length=v+1;for(let S=0,T=g.length;S<T;S++){const b=g[S];s.bufferSubData(m,b.start*_.BYTES_PER_ELEMENT,_,b.start,b.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,h));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,h),m.version=d.version}}return{get:o,remove:l,update:u}}class $l extends ar{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(r),h=Math.floor(o),m=d+1,_=h+1,g=e/d,v=t/h,S=[],T=[],b=[],y=[];for(let x=0;x<_;x++){const U=x*v-u;for(let N=0;N<m;N++){const R=N*g-l;T.push(R,-U,0),b.push(0,0,1),y.push(N/d),y.push(1-x/h)}}for(let x=0;x<h;x++)for(let U=0;U<d;U++){const N=U+m*x,R=U+m*(x+1),$=U+1+m*(x+1),B=U+1+m*x;S.push(N,R,B),S.push(R,$,B)}this.setIndex(S),this.setAttribute("position",new Yn(T,3)),this.setAttribute("normal",new Yn(b,3)),this.setAttribute("uv",new Yn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $l(e.width,e.height,e.widthSegments,e.heightSegments)}}var Qv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jv=`#ifdef USE_ALPHAHASH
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
#endif`,ey=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ty=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ny=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ry=`#ifdef USE_AOMAP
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
#endif`,sy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ay=`#ifdef USE_BATCHING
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
#endif`,oy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ly=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dy=`#ifdef USE_IRIDESCENCE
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
#endif`,fy=`#ifdef USE_BUMPMAP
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
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_y=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sy=`#define PI 3.141592653589793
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
} // validated`,My=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ey=`vec3 transformedNormal = objectNormal;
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
#endif`,wy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ty=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ay=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,by=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ry=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Py=`#ifdef USE_ENVMAP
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
#endif`,Dy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ny=`#ifdef USE_ENVMAP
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
#endif`,Ly=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iy=`#ifdef USE_ENVMAP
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
#endif`,Uy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ky=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,By=`#ifdef USE_GRADIENTMAP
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
}`,zy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gy=`uniform bool receiveShadow;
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
#endif`,Wy=`#ifdef USE_ENVMAP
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
#endif`,jy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qy=`PhysicalMaterial material;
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
#endif`,Ky=`struct PhysicalMaterial {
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
}`,Zy=`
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
#endif`,Qy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oS=`#if defined( USE_POINTS_UV )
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
#endif`,lS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hS=`#ifdef USE_MORPHTARGETS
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
#endif`,pS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_S=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yS=`#ifdef USE_NORMALMAP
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
#endif`,SS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,MS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ES=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,RS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,LS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,US=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FS=`float getShadowMask() {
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
}`,kS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OS=`#ifdef USE_SKINNING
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
#endif`,BS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zS=`#ifdef USE_SKINNING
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
#endif`,HS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,GS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,WS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jS=`#ifdef USE_TRANSMISSION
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
#endif`,XS=`#ifdef USE_TRANSMISSION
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
#endif`,YS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ZS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QS=`uniform sampler2D t2D;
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
}`,JS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`#include <common>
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
}`,r1=`#if DEPTH_PACKING == 3200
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
}`,s1=`#define DISTANCE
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
}`,a1=`#define DISTANCE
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`uniform float scale;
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
}`,u1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,f1=`uniform vec3 diffuse;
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
}`,h1=`#define LAMBERT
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define MATCAP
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
}`,g1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,x1=`#define NORMAL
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
}`,v1=`#define PHONG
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
}`,y1=`#define PHONG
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
}`,S1=`#define STANDARD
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
}`,M1=`#define STANDARD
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
}`,E1=`#define TOON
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
}`,w1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,A1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,C1=`uniform vec3 color;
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
}`,R1=`uniform float rotation;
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
}`,P1=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Qv,alphahash_pars_fragment:Jv,alphamap_fragment:ey,alphamap_pars_fragment:ty,alphatest_fragment:ny,alphatest_pars_fragment:iy,aomap_fragment:ry,aomap_pars_fragment:sy,batching_pars_vertex:ay,batching_vertex:oy,begin_vertex:ly,beginnormal_vertex:cy,bsdfs:uy,iridescence_fragment:dy,bumpmap_pars_fragment:fy,clipping_planes_fragment:hy,clipping_planes_pars_fragment:py,clipping_planes_pars_vertex:my,clipping_planes_vertex:gy,color_fragment:_y,color_pars_fragment:xy,color_pars_vertex:vy,color_vertex:yy,common:Sy,cube_uv_reflection_fragment:My,defaultnormal_vertex:Ey,displacementmap_pars_vertex:wy,displacementmap_vertex:Ty,emissivemap_fragment:Ay,emissivemap_pars_fragment:by,colorspace_fragment:Cy,colorspace_pars_fragment:Ry,envmap_fragment:Py,envmap_common_pars_fragment:Dy,envmap_pars_fragment:Ny,envmap_pars_vertex:Ly,envmap_physical_pars_fragment:Wy,envmap_vertex:Iy,fog_vertex:Uy,fog_pars_vertex:Fy,fog_fragment:ky,fog_pars_fragment:Oy,gradientmap_pars_fragment:By,lightmap_pars_fragment:zy,lights_lambert_fragment:Hy,lights_lambert_pars_fragment:Vy,lights_pars_begin:Gy,lights_toon_fragment:jy,lights_toon_pars_fragment:Xy,lights_phong_fragment:Yy,lights_phong_pars_fragment:$y,lights_physical_fragment:qy,lights_physical_pars_fragment:Ky,lights_fragment_begin:Zy,lights_fragment_maps:Qy,lights_fragment_end:Jy,logdepthbuf_fragment:eS,logdepthbuf_pars_fragment:tS,logdepthbuf_pars_vertex:nS,logdepthbuf_vertex:iS,map_fragment:rS,map_pars_fragment:sS,map_particle_fragment:aS,map_particle_pars_fragment:oS,metalnessmap_fragment:lS,metalnessmap_pars_fragment:cS,morphinstance_vertex:uS,morphcolor_vertex:dS,morphnormal_vertex:fS,morphtarget_pars_vertex:hS,morphtarget_vertex:pS,normal_fragment_begin:mS,normal_fragment_maps:gS,normal_pars_fragment:_S,normal_pars_vertex:xS,normal_vertex:vS,normalmap_pars_fragment:yS,clearcoat_normal_fragment_begin:SS,clearcoat_normal_fragment_maps:MS,clearcoat_pars_fragment:ES,iridescence_pars_fragment:wS,opaque_fragment:TS,packing:AS,premultiplied_alpha_fragment:bS,project_vertex:CS,dithering_fragment:RS,dithering_pars_fragment:PS,roughnessmap_fragment:DS,roughnessmap_pars_fragment:NS,shadowmap_pars_fragment:LS,shadowmap_pars_vertex:IS,shadowmap_vertex:US,shadowmask_pars_fragment:FS,skinbase_vertex:kS,skinning_pars_vertex:OS,skinning_vertex:BS,skinnormal_vertex:zS,specularmap_fragment:HS,specularmap_pars_fragment:VS,tonemapping_fragment:GS,tonemapping_pars_fragment:WS,transmission_fragment:jS,transmission_pars_fragment:XS,uv_pars_fragment:YS,uv_pars_vertex:$S,uv_vertex:qS,worldpos_vertex:KS,background_vert:ZS,background_frag:QS,backgroundCube_vert:JS,backgroundCube_frag:e1,cube_vert:t1,cube_frag:n1,depth_vert:i1,depth_frag:r1,distanceRGBA_vert:s1,distanceRGBA_frag:a1,equirect_vert:o1,equirect_frag:l1,linedashed_vert:c1,linedashed_frag:u1,meshbasic_vert:d1,meshbasic_frag:f1,meshlambert_vert:h1,meshlambert_frag:p1,meshmatcap_vert:m1,meshmatcap_frag:g1,meshnormal_vert:_1,meshnormal_frag:x1,meshphong_vert:v1,meshphong_frag:y1,meshphysical_vert:S1,meshphysical_frag:M1,meshtoon_vert:E1,meshtoon_frag:w1,points_vert:T1,points_frag:A1,shadow_vert:b1,shadow_frag:C1,sprite_vert:R1,sprite_frag:P1},De={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Ii={basic:{uniforms:Cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new St(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Cn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Cn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new St(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Cn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Cn([De.points,De.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Cn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Cn([De.common,De.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Cn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Cn([De.sprite,De.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Cn([De.common,De.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Cn([De.lights,De.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ii.physical={uniforms:Cn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const Pl={r:0,b:0,g:0},ts=new ki,D1=new Wt;function N1(s,e,t,r,o,l,u){const d=new St(0);let h=l===!0?0:1,m,_,g=null,v=0,S=null;function T(U){let N=U.isScene===!0?U.background:null;return N&&N.isTexture&&(N=(U.backgroundBlurriness>0?t:e).get(N)),N}function b(U){let N=!1;const R=T(U);R===null?x(d,h):R&&R.isColor&&(x(R,1),N=!0);const $=s.xr.getEnvironmentBlendMode();$==="additive"?r.buffers.color.setClear(0,0,0,1,u):$==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(U,N){const R=T(N);R&&(R.isCubeTexture||R.mapping===Xl)?(_===void 0&&(_=new vt(new En(1,1,1),new kr({name:"BackgroundCubeMaterial",uniforms:fa(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function($,B,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(_)),ts.copy(N.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),_.material.uniforms.envMap.value=R,_.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(ts)),_.material.toneMapped=At.getTransfer(R.colorSpace)!==Lt,(g!==R||v!==R.version||S!==s.toneMapping)&&(_.material.needsUpdate=!0,g=R,v=R.version,S=s.toneMapping),_.layers.enableAll(),U.unshift(_,_.geometry,_.material,0,0,null)):R&&R.isTexture&&(m===void 0&&(m=new vt(new $l(2,2),new kr({name:"BackgroundMaterial",uniforms:fa(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=R,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.toneMapped=At.getTransfer(R.colorSpace)!==Lt,R.matrixAutoUpdate===!0&&R.updateMatrix(),m.material.uniforms.uvTransform.value.copy(R.matrix),(g!==R||v!==R.version||S!==s.toneMapping)&&(m.material.needsUpdate=!0,g=R,v=R.version,S=s.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null))}function x(U,N){U.getRGB(Pl,Gg(s)),r.buffers.color.setClear(Pl.r,Pl.g,Pl.b,N,u)}return{getClearColor:function(){return d},setClearColor:function(U,N=1){d.set(U),h=N,x(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(U){h=U,x(d,h)},render:b,addToRenderList:y}}function L1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=v(null);let l=o,u=!1;function d(C,k,K,q,ce){let oe=!1;const ae=g(q,K,k);l!==ae&&(l=ae,m(l.object)),oe=S(C,q,K,ce),oe&&T(C,q,K,ce),ce!==null&&e.update(ce,s.ELEMENT_ARRAY_BUFFER),(oe||u)&&(u=!1,R(C,k,K,q),ce!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function h(){return s.createVertexArray()}function m(C){return s.bindVertexArray(C)}function _(C){return s.deleteVertexArray(C)}function g(C,k,K){const q=K.wireframe===!0;let ce=r[C.id];ce===void 0&&(ce={},r[C.id]=ce);let oe=ce[k.id];oe===void 0&&(oe={},ce[k.id]=oe);let ae=oe[q];return ae===void 0&&(ae=v(h()),oe[q]=ae),ae}function v(C){const k=[],K=[],q=[];for(let ce=0;ce<t;ce++)k[ce]=0,K[ce]=0,q[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:K,attributeDivisors:q,object:C,attributes:{},index:null}}function S(C,k,K,q){const ce=l.attributes,oe=k.attributes;let ae=0;const ue=K.getAttributes();for(const V in ue)if(ue[V].location>=0){const le=ce[V];let F=oe[V];if(F===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(F=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(F=C.instanceColor)),le===void 0||le.attribute!==F||F&&le.data!==F.data)return!0;ae++}return l.attributesNum!==ae||l.index!==q}function T(C,k,K,q){const ce={},oe=k.attributes;let ae=0;const ue=K.getAttributes();for(const V in ue)if(ue[V].location>=0){let le=oe[V];le===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(le=C.instanceColor));const F={};F.attribute=le,le&&le.data&&(F.data=le.data),ce[V]=F,ae++}l.attributes=ce,l.attributesNum=ae,l.index=q}function b(){const C=l.newAttributes;for(let k=0,K=C.length;k<K;k++)C[k]=0}function y(C){x(C,0)}function x(C,k){const K=l.newAttributes,q=l.enabledAttributes,ce=l.attributeDivisors;K[C]=1,q[C]===0&&(s.enableVertexAttribArray(C),q[C]=1),ce[C]!==k&&(s.vertexAttribDivisor(C,k),ce[C]=k)}function U(){const C=l.newAttributes,k=l.enabledAttributes;for(let K=0,q=k.length;K<q;K++)k[K]!==C[K]&&(s.disableVertexAttribArray(K),k[K]=0)}function N(C,k,K,q,ce,oe,ae){ae===!0?s.vertexAttribIPointer(C,k,K,ce,oe):s.vertexAttribPointer(C,k,K,q,ce,oe)}function R(C,k,K,q){b();const ce=q.attributes,oe=K.getAttributes(),ae=k.defaultAttributeValues;for(const ue in oe){const V=oe[ue];if(V.location>=0){let de=ce[ue];if(de===void 0&&(ue==="instanceMatrix"&&C.instanceMatrix&&(de=C.instanceMatrix),ue==="instanceColor"&&C.instanceColor&&(de=C.instanceColor)),de!==void 0){const le=de.normalized,F=de.itemSize,ie=e.get(de);if(ie===void 0)continue;const Ie=ie.buffer,ee=ie.type,he=ie.bytesPerElement,we=ee===s.INT||ee===s.UNSIGNED_INT||de.gpuType===lf;if(de.isInterleavedBufferAttribute){const xe=de.data,Te=xe.stride,Ne=de.offset;if(xe.isInstancedInterleavedBuffer){for(let Ze=0;Ze<V.locationSize;Ze++)x(V.location+Ze,xe.meshPerAttribute);C.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ze=0;Ze<V.locationSize;Ze++)y(V.location+Ze);s.bindBuffer(s.ARRAY_BUFFER,Ie);for(let Ze=0;Ze<V.locationSize;Ze++)N(V.location+Ze,F/V.locationSize,ee,le,Te*he,(Ne+F/V.locationSize*Ze)*he,we)}else{if(de.isInstancedBufferAttribute){for(let xe=0;xe<V.locationSize;xe++)x(V.location+xe,de.meshPerAttribute);C.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let xe=0;xe<V.locationSize;xe++)y(V.location+xe);s.bindBuffer(s.ARRAY_BUFFER,Ie);for(let xe=0;xe<V.locationSize;xe++)N(V.location+xe,F/V.locationSize,ee,le,F*he,F/V.locationSize*xe*he,we)}}else if(ae!==void 0){const le=ae[ue];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv(V.location,le);break;case 3:s.vertexAttrib3fv(V.location,le);break;case 4:s.vertexAttrib4fv(V.location,le);break;default:s.vertexAttrib1fv(V.location,le)}}}}U()}function $(){z();for(const C in r){const k=r[C];for(const K in k){const q=k[K];for(const ce in q)_(q[ce].object),delete q[ce];delete k[K]}delete r[C]}}function B(C){if(r[C.id]===void 0)return;const k=r[C.id];for(const K in k){const q=k[K];for(const ce in q)_(q[ce].object),delete q[ce];delete k[K]}delete r[C.id]}function L(C){for(const k in r){const K=r[k];if(K[C.id]===void 0)continue;const q=K[C.id];for(const ce in q)_(q[ce].object),delete q[ce];delete K[C.id]}}function z(){P(),u=!0,l!==o&&(l=o,m(l.object))}function P(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:z,resetDefaultState:P,dispose:$,releaseStatesOfGeometry:B,releaseStatesOfProgram:L,initAttributes:b,enableAttribute:y,disableUnusedAttributes:U}}function I1(s,e,t){let r;function o(m){r=m}function l(m,_){s.drawArrays(r,m,_),t.update(_,r,1)}function u(m,_,g){g!==0&&(s.drawArraysInstanced(r,m,_,g),t.update(_,r,g))}function d(m,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,_,0,g);let S=0;for(let T=0;T<g;T++)S+=_[T];t.update(S,r,1)}function h(m,_,g,v){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let T=0;T<m.length;T++)u(m[T],_[T],v[T]);else{S.multiDrawArraysInstancedWEBGL(r,m,0,_,0,v,0,g);let T=0;for(let b=0;b<g;b++)T+=_[b]*v[b];t.update(T,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function U1(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(L){return!(L!==Ai&&r.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const z=L===so&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==sr&&r.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==tr&&!z)}function h(L){if(L==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const _=h(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),U=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),R=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),$=T>0,B=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:S,maxVertexTextures:T,maxTextureSize:b,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:U,maxVaryings:N,maxFragmentUniforms:R,vertexTextures:$,maxSamples:B}}function F1(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Lr,d=new ht,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const S=g.length!==0||v||r!==0||o;return o=v,r=g.length,S},this.beginShadows=function(){l=!0,_(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,v){t=_(g,v,0)},this.setState=function(g,v,S){const T=g.clippingPlanes,b=g.clipIntersection,y=g.clipShadows,x=s.get(g);if(!o||T===null||T.length===0||l&&!y)l?_(null):m();else{const U=l?0:r,N=U*4;let R=x.clippingState||null;h.value=R,R=_(T,v,N,S);for(let $=0;$!==N;++$)R[$]=t[$];x.clippingState=R,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=U}};function m(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(g,v,S,T){const b=g!==null?g.length:0;let y=null;if(b!==0){if(y=h.value,T!==!0||y===null){const x=S+b*4,U=v.matrixWorldInverse;d.getNormalMatrix(U),(y===null||y.length<x)&&(y=new Float32Array(x));for(let N=0,R=S;N!==b;++N,R+=4)u.copy(g[N]).applyMatrix4(U,d),u.normal.toArray(y,R),y[R+3]=u.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,y}}function k1(s){let e=new WeakMap;function t(u,d){return d===Sd?u.mapping=la:d===Md&&(u.mapping=ca),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Sd||d===Md)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const m=new $v(h.height);return m.fromEquirectangularTexture(s,u),e.set(u,m),u.addEventListener("dispose",o),t(m.texture,u.mapping)}else return null}}return u}function o(u){const d=u.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class Yg extends Wg{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,u=l+m*this.view.width,d-=_*this.view.offsetY,h=d-_*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ea=4,Pm=[.125,.215,.35,.446,.526,.582],ss=20,id=new Yg,Dm=new St;let rd=null,sd=0,ad=0,od=!1;const is=(1+Math.sqrt(5))/2,Zs=1/is,Nm=[new Q(-is,Zs,0),new Q(is,Zs,0),new Q(-Zs,0,is),new Q(Zs,0,is),new Q(0,is,-Zs),new Q(0,is,Zs),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)];class Lm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){rd=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),ad=this._renderer.getActiveMipmapLevel(),od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Um(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rd,sd,ad),this._renderer.xr.enabled=od,e.scissorTest=!1,Dl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===la||e.mapping===ca?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rd=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),ad=this._renderer.getActiveMipmapLevel(),od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ui,minFilter:Ui,generateMipmaps:!1,type:so,format:Ai,colorSpace:ha,depthBuffer:!1},o=Im(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Im(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O1(l)),this._blurMaterial=B1(l,e,t)}return o}_compileMaterial(e){const t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,id)}_sceneToCubeUV(e,t,r,o){const d=new li(90,1,t,r),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,v=_.toneMapping;_.getClearColor(Dm),_.toneMapping=Fr,_.autoClear=!1;const S=new Wl({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),T=new vt(new En,S);let b=!1;const y=e.background;y?y.isColor&&(S.color.copy(y),e.background=null,b=!0):(S.color.copy(Dm),b=!0);for(let x=0;x<6;x++){const U=x%3;U===0?(d.up.set(0,h[x],0),d.lookAt(m[x],0,0)):U===1?(d.up.set(0,0,h[x]),d.lookAt(0,m[x],0)):(d.up.set(0,h[x],0),d.lookAt(0,0,m[x]));const N=this._cubeSize;Dl(o,U*N,x>2?N:0,N,N),_.setRenderTarget(o),b&&_.render(T,d),_.render(e,d)}T.geometry.dispose(),T.material.dispose(),_.toneMapping=v,_.autoClear=g,e.background=y}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===la||e.mapping===ca;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Um());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new vt(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;Dl(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(u,id)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=Nm[(o-l-1)%Nm.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,d){const h=this._renderer,m=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new vt(this._lodPlanes[o],m),v=m.uniforms,S=this._sizeLods[r]-1,T=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*ss-1),b=l/T,y=isFinite(l)?1+Math.floor(_*b):ss;y>ss&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${ss}`);const x=[];let U=0;for(let L=0;L<ss;++L){const z=L/b,P=Math.exp(-z*z/2);x.push(P),L===0?U+=P:L<y&&(U+=2*P)}for(let L=0;L<x.length;L++)x[L]=x[L]/U;v.envMap.value=e.texture,v.samples.value=y,v.weights.value=x,v.latitudinal.value=u==="latitudinal",d&&(v.poleAxis.value=d);const{_lodMax:N}=this;v.dTheta.value=T,v.mipInt.value=N-r;const R=this._sizeLods[o],$=3*R*(o>N-ea?o-N+ea:0),B=4*(this._cubeSize-R);Dl(t,$,B,3*R,2*R),h.setRenderTarget(t),h.render(g,id)}}function O1(s){const e=[],t=[],r=[];let o=s;const l=s-ea+1+Pm.length;for(let u=0;u<l;u++){const d=Math.pow(2,o);t.push(d);let h=1/d;u>s-ea?h=Pm[u-s+ea-1]:u===0&&(h=0),r.push(h);const m=1/(d-2),_=-m,g=1+m,v=[_,_,g,_,g,g,_,_,g,g,_,g],S=6,T=6,b=3,y=2,x=1,U=new Float32Array(b*T*S),N=new Float32Array(y*T*S),R=new Float32Array(x*T*S);for(let B=0;B<S;B++){const L=B%3*2/3-1,z=B>2?0:-1,P=[L,z,0,L+2/3,z,0,L+2/3,z+1,0,L,z,0,L+2/3,z+1,0,L,z+1,0];U.set(P,b*T*B),N.set(v,y*T*B);const C=[B,B,B,B,B,B];R.set(C,x*T*B)}const $=new ar;$.setAttribute("position",new Fi(U,b)),$.setAttribute("uv",new Fi(N,y)),$.setAttribute("faceIndex",new Fi(R,x)),e.push($),o>ea&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Im(s,e,t){const r=new us(s,e,t);return r.texture.mapping=Xl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Dl(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function B1(s,e,t){const r=new Float32Array(ss),o=new Q(0,1,0);return new kr({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:xf(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function Um(){return new kr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xf(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function Fm(){return new kr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function xf(){return`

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
	`}function z1(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const h=d.mapping,m=h===Sd||h===Md,_=h===la||h===ca;if(m||_){let g=e.get(d);const v=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return t===null&&(t=new Lm(s)),g=m?t.fromEquirectangular(d,g):t.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const S=d.image;return m&&S&&S.height>0||_&&S&&o(S)?(t===null&&(t=new Lm(s)),g=m?t.fromEquirectangular(d):t.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",l),g.texture):null}}}return d}function o(d){let h=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&h++;return h===m}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function H1(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&to("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function V1(s,e,t,r){const o={},l=new WeakMap;function u(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const T in v.attributes)e.remove(v.attributes[T]);for(const T in v.morphAttributes){const b=v.morphAttributes[T];for(let y=0,x=b.length;y<x;y++)e.remove(b[y])}v.removeEventListener("dispose",u),delete o[v.id];const S=l.get(v);S&&(e.remove(S),l.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function d(g,v){return o[v.id]===!0||(v.addEventListener("dispose",u),o[v.id]=!0,t.memory.geometries++),v}function h(g){const v=g.attributes;for(const T in v)e.update(v[T],s.ARRAY_BUFFER);const S=g.morphAttributes;for(const T in S){const b=S[T];for(let y=0,x=b.length;y<x;y++)e.update(b[y],s.ARRAY_BUFFER)}}function m(g){const v=[],S=g.index,T=g.attributes.position;let b=0;if(S!==null){const U=S.array;b=S.version;for(let N=0,R=U.length;N<R;N+=3){const $=U[N+0],B=U[N+1],L=U[N+2];v.push($,B,B,L,L,$)}}else if(T!==void 0){const U=T.array;b=T.version;for(let N=0,R=U.length/3-1;N<R;N+=3){const $=N+0,B=N+1,L=N+2;v.push($,B,B,L,L,$)}}else return;const y=new(kg(v)?Vg:Hg)(v,1);y.version=b;const x=l.get(g);x&&e.remove(x),l.set(g,y)}function _(g){const v=l.get(g);if(v){const S=g.index;S!==null&&v.version<S.version&&m(g)}else m(g);return l.get(g)}return{get:d,update:h,getWireframeAttribute:_}}function G1(s,e,t){let r;function o(v){r=v}let l,u;function d(v){l=v.type,u=v.bytesPerElement}function h(v,S){s.drawElements(r,S,l,v*u),t.update(S,r,1)}function m(v,S,T){T!==0&&(s.drawElementsInstanced(r,S,l,v*u,T),t.update(S,r,T))}function _(v,S,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,v,0,T);let y=0;for(let x=0;x<T;x++)y+=S[x];t.update(y,r,1)}function g(v,S,T,b){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<v.length;x++)m(v[x]/u,S[x],b[x]);else{y.multiDrawElementsInstancedWEBGL(r,S,0,l,v,0,b,0,T);let x=0;for(let U=0;U<T;U++)x+=S[U]*b[U];t.update(x,r,1)}}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function W1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function j1(s,e,t){const r=new WeakMap,o=new Yt;function l(u,d,h){const m=u.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let v=r.get(d);if(v===void 0||v.count!==g){let C=function(){z.dispose(),r.delete(d),d.removeEventListener("dispose",C)};var S=C;v!==void 0&&v.texture.dispose();const T=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let R=0;T===!0&&(R=1),b===!0&&(R=2),y===!0&&(R=3);let $=d.attributes.position.count*R,B=1;$>e.maxTextureSize&&(B=Math.ceil($/e.maxTextureSize),$=e.maxTextureSize);const L=new Float32Array($*B*4*g),z=new Bg(L,$,B,g);z.type=tr,z.needsUpdate=!0;const P=R*4;for(let k=0;k<g;k++){const K=x[k],q=U[k],ce=N[k],oe=$*B*4*k;for(let ae=0;ae<K.count;ae++){const ue=ae*P;T===!0&&(o.fromBufferAttribute(K,ae),L[oe+ue+0]=o.x,L[oe+ue+1]=o.y,L[oe+ue+2]=o.z,L[oe+ue+3]=0),b===!0&&(o.fromBufferAttribute(q,ae),L[oe+ue+4]=o.x,L[oe+ue+5]=o.y,L[oe+ue+6]=o.z,L[oe+ue+7]=0),y===!0&&(o.fromBufferAttribute(ce,ae),L[oe+ue+8]=o.x,L[oe+ue+9]=o.y,L[oe+ue+10]=o.z,L[oe+ue+11]=ce.itemSize===4?o.w:1)}}v={count:g,texture:z,size:new ot($,B)},r.set(d,v),d.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let T=0;for(let y=0;y<m.length;y++)T+=m[y];const b=d.morphTargetsRelative?1:1-T;h.getUniforms().setValue(s,"morphTargetBaseInfluence",b),h.getUniforms().setValue(s,"morphTargetInfluences",m)}h.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:l}}function X1(s,e,t,r){let o=new WeakMap;function l(h){const m=r.render.frame,_=h.geometry,g=e.get(h,_);if(o.get(g)!==m&&(e.update(g),o.set(g,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==m&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,m))),h.isSkinnedMesh){const v=h.skeleton;o.get(v)!==m&&(v.update(),o.set(v,m))}return g}function u(){o=new WeakMap}function d(h){const m=h.target;m.removeEventListener("dispose",d),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:u}}class $g extends zn{constructor(e,t,r,o,l,u,d,h,m,_=ia){if(_!==ia&&_!==da)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&_===ia&&(r=cs),r===void 0&&_===da&&(r=ua),super(null,o,l,u,d,h,_,r,m),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:bi,this.minFilter=h!==void 0?h:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const qg=new zn,km=new $g(1,1),Kg=new Bg,Zg=new Nv,Qg=new jg,Om=[],Bm=[],zm=new Float32Array(16),Hm=new Float32Array(9),Vm=new Float32Array(4);function pa(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=Om[o];if(l===void 0&&(l=new Float32Array(o),Om[o]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function sn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function an(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function ql(s,e){let t=Bm[e];t===void 0&&(t=new Int32Array(e),Bm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function Y1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function $1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2fv(this.addr,e),an(t,e)}}function q1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;s.uniform3fv(this.addr,e),an(t,e)}}function K1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4fv(this.addr,e),an(t,e)}}function Z1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(sn(t,r))return;Vm.set(r),s.uniformMatrix2fv(this.addr,!1,Vm),an(t,r)}}function Q1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(sn(t,r))return;Hm.set(r),s.uniformMatrix3fv(this.addr,!1,Hm),an(t,r)}}function J1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(sn(t,r))return;zm.set(r),s.uniformMatrix4fv(this.addr,!1,zm),an(t,r)}}function eM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function tM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2iv(this.addr,e),an(t,e)}}function nM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3iv(this.addr,e),an(t,e)}}function iM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4iv(this.addr,e),an(t,e)}}function rM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function sM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2uiv(this.addr,e),an(t,e)}}function aM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3uiv(this.addr,e),an(t,e)}}function oM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4uiv(this.addr,e),an(t,e)}}function lM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(km.compareFunction=Fg,l=km):l=qg,t.setTexture2D(e||l,o)}function cM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Zg,o)}function uM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||Qg,o)}function dM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Kg,o)}function fM(s){switch(s){case 5126:return Y1;case 35664:return $1;case 35665:return q1;case 35666:return K1;case 35674:return Z1;case 35675:return Q1;case 35676:return J1;case 5124:case 35670:return eM;case 35667:case 35671:return tM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return rM;case 36294:return sM;case 36295:return aM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return uM;case 36289:case 36303:case 36311:case 36292:return dM}}function hM(s,e){s.uniform1fv(this.addr,e)}function pM(s,e){const t=pa(e,this.size,2);s.uniform2fv(this.addr,t)}function mM(s,e){const t=pa(e,this.size,3);s.uniform3fv(this.addr,t)}function gM(s,e){const t=pa(e,this.size,4);s.uniform4fv(this.addr,t)}function _M(s,e){const t=pa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function xM(s,e){const t=pa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function vM(s,e){const t=pa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function yM(s,e){s.uniform1iv(this.addr,e)}function SM(s,e){s.uniform2iv(this.addr,e)}function MM(s,e){s.uniform3iv(this.addr,e)}function EM(s,e){s.uniform4iv(this.addr,e)}function wM(s,e){s.uniform1uiv(this.addr,e)}function TM(s,e){s.uniform2uiv(this.addr,e)}function AM(s,e){s.uniform3uiv(this.addr,e)}function bM(s,e){s.uniform4uiv(this.addr,e)}function CM(s,e,t){const r=this.cache,o=e.length,l=ql(t,o);sn(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||qg,l[u])}function RM(s,e,t){const r=this.cache,o=e.length,l=ql(t,o);sn(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Zg,l[u])}function PM(s,e,t){const r=this.cache,o=e.length,l=ql(t,o);sn(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||Qg,l[u])}function DM(s,e,t){const r=this.cache,o=e.length,l=ql(t,o);sn(r,l)||(s.uniform1iv(this.addr,l),an(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Kg,l[u])}function NM(s){switch(s){case 5126:return hM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return _M;case 35675:return xM;case 35676:return vM;case 5124:case 35670:return yM;case 35667:case 35671:return SM;case 35668:case 35672:return MM;case 35669:case 35673:return EM;case 5125:return wM;case 36294:return TM;case 36295:return AM;case 36296:return bM;case 35678:case 36198:case 36298:case 36306:case 35682:return CM;case 35679:case 36299:case 36307:return RM;case 35680:case 36300:case 36308:case 36293:return PM;case 36289:case 36303:case 36311:case 36292:return DM}}class LM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=fM(t.type)}}class IM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=NM(t.type)}}class UM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const ld=/(\w+)(\])?(\[|\.)?/g;function Gm(s,e){s.seq.push(e),s.map[e.id]=e}function FM(s,e,t){const r=s.name,o=r.length;for(ld.lastIndex=0;;){const l=ld.exec(r),u=ld.lastIndex;let d=l[1];const h=l[2]==="]",m=l[3];if(h&&(d=d|0),m===void 0||m==="["&&u+2===o){Gm(t,m===void 0?new LM(d,s,e):new IM(d,s,e));break}else{let g=t.map[d];g===void 0&&(g=new UM(d),Gm(t,g)),t=g}}}class zl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);FM(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function Wm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const kM=37297;let OM=0;function BM(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const jm=new ht;function zM(s){At._getMatrix(jm,At.workingColorSpace,s);const e=`mat3( ${jm.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case Yl:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Xm(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+BM(s.getShaderSource(e),u)}else return o}function HM(s,e){const t=zM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function VM(s,e){let t;switch(e){case sv:t="Linear";break;case av:t="Reinhard";break;case ov:t="Cineon";break;case Eg:t="ACESFilmic";break;case cv:t="AgX";break;case uv:t="Neutral";break;case lv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Nl=new Q;function GM(){At.getLuminanceCoefficients(Nl);const s=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function jM(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function XM(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function no(s){return s!==""}function Ym(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $m(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const YM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qd(s){return s.replace(YM,qM)}const $M=new Map;function qM(s,e){let t=pt[e];if(t===void 0){const r=$M.get(e);if(r!==void 0)t=pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Qd(t)}const KM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qm(s){return s.replace(KM,ZM)}function ZM(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Km(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function QM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Sg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ji&&(e="SHADOWMAP_TYPE_VSM"),e}function JM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case la:case ca:e="ENVMAP_TYPE_CUBE";break;case Xl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function eE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ca:e="ENVMAP_MODE_REFRACTION";break}return e}function tE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Mg:e="ENVMAP_BLENDING_MULTIPLY";break;case iv:e="ENVMAP_BLENDING_MIX";break;case rv:e="ENVMAP_BLENDING_ADD";break}return e}function nE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function iE(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=QM(t),m=JM(t),_=eE(t),g=tE(t),v=nE(t),S=WM(t),T=jM(l),b=o.createProgram();let y,x,U=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(no).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(no).join(`
`),x.length>0&&(x+=`
`)):(y=[Km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),x=[Km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?pt.tonemapping_pars_fragment:"",t.toneMapping!==Fr?VM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,HM("linearToOutputTexel",t.outputColorSpace),GM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),u=Qd(u),u=Ym(u,t),u=$m(u,t),d=Qd(d),d=Ym(d,t),d=$m(d,t),u=qm(u),d=qm(d),t.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===cm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const N=U+y+u,R=U+x+d,$=Wm(o,o.VERTEX_SHADER,N),B=Wm(o,o.FRAGMENT_SHADER,R);o.attachShader(b,$),o.attachShader(b,B),t.index0AttributeName!==void 0?o.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(b,0,"position"),o.linkProgram(b);function L(k){if(s.debug.checkShaderErrors){const K=o.getProgramInfoLog(b).trim(),q=o.getShaderInfoLog($).trim(),ce=o.getShaderInfoLog(B).trim();let oe=!0,ae=!0;if(o.getProgramParameter(b,o.LINK_STATUS)===!1)if(oe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,b,$,B);else{const ue=Xm(o,$,"vertex"),V=Xm(o,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(b,o.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+K+`
`+ue+`
`+V)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(q===""||ce==="")&&(ae=!1);ae&&(k.diagnostics={runnable:oe,programLog:K,vertexShader:{log:q,prefix:y},fragmentShader:{log:ce,prefix:x}})}o.deleteShader($),o.deleteShader(B),z=new zl(o,b),P=XM(o,b)}let z;this.getUniforms=function(){return z===void 0&&L(this),z};let P;this.getAttributes=function(){return P===void 0&&L(this),P};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(b,kM)),C},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=OM++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=$,this.fragmentShader=B,this}let rE=0;class sE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new aE(e),t.set(e,r)),r}}class aE{constructor(e){this.id=rE++,this.code=e,this.usedTimes=0}}function oE(s,e,t,r,o,l,u){const d=new gf,h=new sE,m=new Set,_=[],g=o.logarithmicDepthBuffer,v=o.vertexTextures;let S=o.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(P){return m.add(P),P===0?"uv":`uv${P}`}function y(P,C,k,K,q){const ce=K.fog,oe=q.geometry,ae=P.isMeshStandardMaterial?K.environment:null,ue=(P.isMeshStandardMaterial?t:e).get(P.envMap||ae),V=ue&&ue.mapping===Xl?ue.image.height:null,de=T[P.type];P.precision!==null&&(S=o.getMaxPrecision(P.precision),S!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",S,"instead."));const le=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,F=le!==void 0?le.length:0;let ie=0;oe.morphAttributes.position!==void 0&&(ie=1),oe.morphAttributes.normal!==void 0&&(ie=2),oe.morphAttributes.color!==void 0&&(ie=3);let Ie,ee,he,we;if(de){const _t=Ii[de];Ie=_t.vertexShader,ee=_t.fragmentShader}else Ie=P.vertexShader,ee=P.fragmentShader,h.update(P),he=h.getVertexShaderID(P),we=h.getFragmentShaderID(P);const xe=s.getRenderTarget(),Te=s.state.buffers.depth.getReversed(),Ne=q.isInstancedMesh===!0,Ze=q.isBatchedMesh===!0,Et=!!P.map,gt=!!P.matcap,Pt=!!ue,j=!!P.aoMap,Jt=!!P.lightMap,ut=!!P.bumpMap,lt=!!P.normalMap,Ke=!!P.displacementMap,wt=!!P.emissiveMap,Ye=!!P.metalnessMap,D=!!P.roughnessMap,A=P.anisotropy>0,te=P.clearcoat>0,me=P.dispersion>0,ge=P.iridescence>0,pe=P.sheen>0,He=P.transmission>0,Re=A&&!!P.anisotropyMap,Le=te&&!!P.clearcoatMap,ct=te&&!!P.clearcoatNormalMap,ye=te&&!!P.clearcoatRoughnessMap,Ue=ge&&!!P.iridescenceMap,We=ge&&!!P.iridescenceThicknessMap,Qe=pe&&!!P.sheenColorMap,ke=pe&&!!P.sheenRoughnessMap,dt=!!P.specularMap,nt=!!P.specularColorMap,mt=!!P.specularIntensityMap,W=He&&!!P.transmissionMap,be=He&&!!P.thicknessMap,se=!!P.gradientMap,fe=!!P.alphaMap,Ce=P.alphaTest>0,Pe=!!P.alphaHash,it=!!P.extensions;let Dt=Fr;P.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Dt=s.toneMapping);const jt={shaderID:de,shaderType:P.type,shaderName:P.name,vertexShader:Ie,fragmentShader:ee,defines:P.defines,customVertexShaderID:he,customFragmentShaderID:we,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:S,batching:Ze,batchingColor:Ze&&q._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&q.instanceColor!==null,instancingMorph:Ne&&q.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:ha,alphaToCoverage:!!P.alphaToCoverage,map:Et,matcap:gt,envMap:Pt,envMapMode:Pt&&ue.mapping,envMapCubeUVHeight:V,aoMap:j,lightMap:Jt,bumpMap:ut,normalMap:lt,displacementMap:v&&Ke,emissiveMap:wt,normalMapObjectSpace:lt&&P.normalMapType===pv,normalMapTangentSpace:lt&&P.normalMapType===Ug,metalnessMap:Ye,roughnessMap:D,anisotropy:A,anisotropyMap:Re,clearcoat:te,clearcoatMap:Le,clearcoatNormalMap:ct,clearcoatRoughnessMap:ye,dispersion:me,iridescence:ge,iridescenceMap:Ue,iridescenceThicknessMap:We,sheen:pe,sheenColorMap:Qe,sheenRoughnessMap:ke,specularMap:dt,specularColorMap:nt,specularIntensityMap:mt,transmission:He,transmissionMap:W,thicknessMap:be,gradientMap:se,opaque:P.transparent===!1&&P.blending===na&&P.alphaToCoverage===!1,alphaMap:fe,alphaTest:Ce,alphaHash:Pe,combine:P.combine,mapUv:Et&&b(P.map.channel),aoMapUv:j&&b(P.aoMap.channel),lightMapUv:Jt&&b(P.lightMap.channel),bumpMapUv:ut&&b(P.bumpMap.channel),normalMapUv:lt&&b(P.normalMap.channel),displacementMapUv:Ke&&b(P.displacementMap.channel),emissiveMapUv:wt&&b(P.emissiveMap.channel),metalnessMapUv:Ye&&b(P.metalnessMap.channel),roughnessMapUv:D&&b(P.roughnessMap.channel),anisotropyMapUv:Re&&b(P.anisotropyMap.channel),clearcoatMapUv:Le&&b(P.clearcoatMap.channel),clearcoatNormalMapUv:ct&&b(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&b(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&b(P.iridescenceMap.channel),iridescenceThicknessMapUv:We&&b(P.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&b(P.sheenColorMap.channel),sheenRoughnessMapUv:ke&&b(P.sheenRoughnessMap.channel),specularMapUv:dt&&b(P.specularMap.channel),specularColorMapUv:nt&&b(P.specularColorMap.channel),specularIntensityMapUv:mt&&b(P.specularIntensityMap.channel),transmissionMapUv:W&&b(P.transmissionMap.channel),thicknessMapUv:be&&b(P.thicknessMap.channel),alphaMapUv:fe&&b(P.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(lt||A),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!oe.attributes.uv&&(Et||fe),fog:!!ce,useFog:P.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Te,skinning:q.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:ie,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:Dt,decodeVideoTexture:Et&&P.map.isVideoTexture===!0&&At.getTransfer(P.map.colorSpace)===Lt,decodeVideoTextureEmissive:wt&&P.emissiveMap.isVideoTexture===!0&&At.getTransfer(P.emissiveMap.colorSpace)===Lt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===er,flipSided:P.side===Bn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:it&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&P.extensions.multiDraw===!0||Ze)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return jt.vertexUv1s=m.has(1),jt.vertexUv2s=m.has(2),jt.vertexUv3s=m.has(3),m.clear(),jt}function x(P){const C=[];if(P.shaderID?C.push(P.shaderID):(C.push(P.customVertexShaderID),C.push(P.customFragmentShaderID)),P.defines!==void 0)for(const k in P.defines)C.push(k),C.push(P.defines[k]);return P.isRawShaderMaterial===!1&&(U(C,P),N(C,P),C.push(s.outputColorSpace)),C.push(P.customProgramCacheKey),C.join()}function U(P,C){P.push(C.precision),P.push(C.outputColorSpace),P.push(C.envMapMode),P.push(C.envMapCubeUVHeight),P.push(C.mapUv),P.push(C.alphaMapUv),P.push(C.lightMapUv),P.push(C.aoMapUv),P.push(C.bumpMapUv),P.push(C.normalMapUv),P.push(C.displacementMapUv),P.push(C.emissiveMapUv),P.push(C.metalnessMapUv),P.push(C.roughnessMapUv),P.push(C.anisotropyMapUv),P.push(C.clearcoatMapUv),P.push(C.clearcoatNormalMapUv),P.push(C.clearcoatRoughnessMapUv),P.push(C.iridescenceMapUv),P.push(C.iridescenceThicknessMapUv),P.push(C.sheenColorMapUv),P.push(C.sheenRoughnessMapUv),P.push(C.specularMapUv),P.push(C.specularColorMapUv),P.push(C.specularIntensityMapUv),P.push(C.transmissionMapUv),P.push(C.thicknessMapUv),P.push(C.combine),P.push(C.fogExp2),P.push(C.sizeAttenuation),P.push(C.morphTargetsCount),P.push(C.morphAttributeCount),P.push(C.numDirLights),P.push(C.numPointLights),P.push(C.numSpotLights),P.push(C.numSpotLightMaps),P.push(C.numHemiLights),P.push(C.numRectAreaLights),P.push(C.numDirLightShadows),P.push(C.numPointLightShadows),P.push(C.numSpotLightShadows),P.push(C.numSpotLightShadowsWithMaps),P.push(C.numLightProbes),P.push(C.shadowMapType),P.push(C.toneMapping),P.push(C.numClippingPlanes),P.push(C.numClipIntersection),P.push(C.depthPacking)}function N(P,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),P.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),P.push(d.mask)}function R(P){const C=T[P.type];let k;if(C){const K=Ii[C];k=Wv.clone(K.uniforms)}else k=P.uniforms;return k}function $(P,C){let k;for(let K=0,q=_.length;K<q;K++){const ce=_[K];if(ce.cacheKey===C){k=ce,++k.usedTimes;break}}return k===void 0&&(k=new iE(s,C,P,l),_.push(k)),k}function B(P){if(--P.usedTimes===0){const C=_.indexOf(P);_[C]=_[_.length-1],_.pop(),P.destroy()}}function L(P){h.remove(P)}function z(){h.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:R,acquireProgram:$,releaseProgram:B,releaseShaderCache:L,programs:_,dispose:z}}function lE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function o(u,d,h){s.get(u)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function cE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Zm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Qm(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(g,v,S,T,b,y){let x=s[e];return x===void 0?(x={id:g.id,object:g,geometry:v,material:S,groupOrder:T,renderOrder:g.renderOrder,z:b,group:y},s[e]=x):(x.id=g.id,x.object=g,x.geometry=v,x.material=S,x.groupOrder=T,x.renderOrder=g.renderOrder,x.z=b,x.group=y),e++,x}function d(g,v,S,T,b,y){const x=u(g,v,S,T,b,y);S.transmission>0?r.push(x):S.transparent===!0?o.push(x):t.push(x)}function h(g,v,S,T,b,y){const x=u(g,v,S,T,b,y);S.transmission>0?r.unshift(x):S.transparent===!0?o.unshift(x):t.unshift(x)}function m(g,v){t.length>1&&t.sort(g||cE),r.length>1&&r.sort(v||Zm),o.length>1&&o.sort(v||Zm)}function _(){for(let g=e,v=s.length;g<v;g++){const S=s[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:d,unshift:h,finish:_,sort:m}}function uE(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new Qm,s.set(r,[u])):o>=l.length?(u=new Qm,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function dE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new St};break;case"SpotLight":t={position:new Q,direction:new Q,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return s[e.id]=t,t}}}function fE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let hE=0;function pE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function mE(s){const e=new dE,t=fE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new Q);const o=new Q,l=new Wt,u=new Wt;function d(m){let _=0,g=0,v=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let S=0,T=0,b=0,y=0,x=0,U=0,N=0,R=0,$=0,B=0,L=0;m.sort(pE);for(let P=0,C=m.length;P<C;P++){const k=m[P],K=k.color,q=k.intensity,ce=k.distance,oe=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)_+=K.r*q,g+=K.g*q,v+=K.b*q;else if(k.isLightProbe){for(let ae=0;ae<9;ae++)r.probe[ae].addScaledVector(k.sh.coefficients[ae],q);L++}else if(k.isDirectionalLight){const ae=e.get(k);if(ae.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ue=k.shadow,V=t.get(k);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,r.directionalShadow[S]=V,r.directionalShadowMap[S]=oe,r.directionalShadowMatrix[S]=k.shadow.matrix,U++}r.directional[S]=ae,S++}else if(k.isSpotLight){const ae=e.get(k);ae.position.setFromMatrixPosition(k.matrixWorld),ae.color.copy(K).multiplyScalar(q),ae.distance=ce,ae.coneCos=Math.cos(k.angle),ae.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ae.decay=k.decay,r.spot[b]=ae;const ue=k.shadow;if(k.map&&(r.spotLightMap[$]=k.map,$++,ue.updateMatrices(k),k.castShadow&&B++),r.spotLightMatrix[b]=ue.matrix,k.castShadow){const V=t.get(k);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,r.spotShadow[b]=V,r.spotShadowMap[b]=oe,R++}b++}else if(k.isRectAreaLight){const ae=e.get(k);ae.color.copy(K).multiplyScalar(q),ae.halfWidth.set(k.width*.5,0,0),ae.halfHeight.set(0,k.height*.5,0),r.rectArea[y]=ae,y++}else if(k.isPointLight){const ae=e.get(k);if(ae.color.copy(k.color).multiplyScalar(k.intensity),ae.distance=k.distance,ae.decay=k.decay,k.castShadow){const ue=k.shadow,V=t.get(k);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,V.shadowCameraNear=ue.camera.near,V.shadowCameraFar=ue.camera.far,r.pointShadow[T]=V,r.pointShadowMap[T]=oe,r.pointShadowMatrix[T]=k.shadow.matrix,N++}r.point[T]=ae,T++}else if(k.isHemisphereLight){const ae=e.get(k);ae.skyColor.copy(k.color).multiplyScalar(q),ae.groundColor.copy(k.groundColor).multiplyScalar(q),r.hemi[x]=ae,x++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=De.LTC_FLOAT_1,r.rectAreaLTC2=De.LTC_FLOAT_2):(r.rectAreaLTC1=De.LTC_HALF_1,r.rectAreaLTC2=De.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=g,r.ambient[2]=v;const z=r.hash;(z.directionalLength!==S||z.pointLength!==T||z.spotLength!==b||z.rectAreaLength!==y||z.hemiLength!==x||z.numDirectionalShadows!==U||z.numPointShadows!==N||z.numSpotShadows!==R||z.numSpotMaps!==$||z.numLightProbes!==L)&&(r.directional.length=S,r.spot.length=b,r.rectArea.length=y,r.point.length=T,r.hemi.length=x,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=R,r.spotShadowMap.length=R,r.directionalShadowMatrix.length=U,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=R+$-B,r.spotLightMap.length=$,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=L,z.directionalLength=S,z.pointLength=T,z.spotLength=b,z.rectAreaLength=y,z.hemiLength=x,z.numDirectionalShadows=U,z.numPointShadows=N,z.numSpotShadows=R,z.numSpotMaps=$,z.numLightProbes=L,r.version=hE++)}function h(m,_){let g=0,v=0,S=0,T=0,b=0;const y=_.matrixWorldInverse;for(let x=0,U=m.length;x<U;x++){const N=m[x];if(N.isDirectionalLight){const R=r.directional[g];R.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(o),R.direction.transformDirection(y),g++}else if(N.isSpotLight){const R=r.spot[S];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(y),R.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(o),R.direction.transformDirection(y),S++}else if(N.isRectAreaLight){const R=r.rectArea[T];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(y),u.identity(),l.copy(N.matrixWorld),l.premultiply(y),u.extractRotation(l),R.halfWidth.set(N.width*.5,0,0),R.halfHeight.set(0,N.height*.5,0),R.halfWidth.applyMatrix4(u),R.halfHeight.applyMatrix4(u),T++}else if(N.isPointLight){const R=r.point[v];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(y),v++}else if(N.isHemisphereLight){const R=r.hemi[b];R.direction.setFromMatrixPosition(N.matrixWorld),R.direction.transformDirection(y),b++}}}return{setup:d,setupView:h,state:r}}function Jm(s){const e=new mE(s),t=[],r=[];function o(_){m.camera=_,t.length=0,r.length=0}function l(_){t.push(_)}function u(_){r.push(_)}function d(){e.setup(t)}function h(_){e.setupView(t,_)}const m={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:m,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function gE(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new Jm(s),e.set(o,[d])):l>=u.length?(d=new Jm(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class _E extends lo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xE extends lo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const vE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yE=`uniform sampler2D shadow_pass;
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
}`;function SE(s,e,t){let r=new _f;const o=new ot,l=new ot,u=new Yt,d=new _E({depthPacking:hv}),h=new xE,m={},_=t.maxTextureSize,g={[rr]:Bn,[Bn]:rr,[er]:er},v=new kr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:vE,fragmentShader:yE}),S=v.clone();S.defines.HORIZONTAL_PASS=1;const T=new ar;T.setAttribute("position",new Fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new vt(T,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yg;let x=this.type;this.render=function(B,L,z){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||B.length===0)return;const P=s.getRenderTarget(),C=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),K=s.state;K.setBlending(Ur),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const q=x!==Ji&&this.type===Ji,ce=x===Ji&&this.type!==Ji;for(let oe=0,ae=B.length;oe<ae;oe++){const ue=B[oe],V=ue.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const de=V.getFrameExtents();if(o.multiply(de),l.copy(V.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(l.x=Math.floor(_/de.x),o.x=l.x*de.x,V.mapSize.x=l.x),o.y>_&&(l.y=Math.floor(_/de.y),o.y=l.y*de.y,V.mapSize.y=l.y)),V.map===null||q===!0||ce===!0){const F=this.type!==Ji?{minFilter:bi,magFilter:bi}:{};V.map!==null&&V.map.dispose(),V.map=new us(o.x,o.y,F),V.map.texture.name=ue.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const le=V.getViewportCount();for(let F=0;F<le;F++){const ie=V.getViewport(F);u.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),K.viewport(u),V.updateMatrices(ue,F),r=V.getFrustum(),R(L,z,V.camera,ue,this.type)}V.isPointLightShadow!==!0&&this.type===Ji&&U(V,z),V.needsUpdate=!1}x=this.type,y.needsUpdate=!1,s.setRenderTarget(P,C,k)};function U(B,L){const z=e.update(b);v.defines.VSM_SAMPLES!==B.blurSamples&&(v.defines.VSM_SAMPLES=B.blurSamples,S.defines.VSM_SAMPLES=B.blurSamples,v.needsUpdate=!0,S.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new us(o.x,o.y)),v.uniforms.shadow_pass.value=B.map.texture,v.uniforms.resolution.value=B.mapSize,v.uniforms.radius.value=B.radius,s.setRenderTarget(B.mapPass),s.clear(),s.renderBufferDirect(L,null,z,v,b,null),S.uniforms.shadow_pass.value=B.mapPass.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,s.setRenderTarget(B.map),s.clear(),s.renderBufferDirect(L,null,z,S,b,null)}function N(B,L,z,P){let C=null;const k=z.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(k!==void 0)C=k;else if(C=z.isPointLight===!0?h:d,s.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const K=C.uuid,q=L.uuid;let ce=m[K];ce===void 0&&(ce={},m[K]=ce);let oe=ce[q];oe===void 0&&(oe=C.clone(),ce[q]=oe,L.addEventListener("dispose",$)),C=oe}if(C.visible=L.visible,C.wireframe=L.wireframe,P===Ji?C.side=L.shadowSide!==null?L.shadowSide:L.side:C.side=L.shadowSide!==null?L.shadowSide:g[L.side],C.alphaMap=L.alphaMap,C.alphaTest=L.alphaTest,C.map=L.map,C.clipShadows=L.clipShadows,C.clippingPlanes=L.clippingPlanes,C.clipIntersection=L.clipIntersection,C.displacementMap=L.displacementMap,C.displacementScale=L.displacementScale,C.displacementBias=L.displacementBias,C.wireframeLinewidth=L.wireframeLinewidth,C.linewidth=L.linewidth,z.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const K=s.properties.get(C);K.light=z}return C}function R(B,L,z,P,C){if(B.visible===!1)return;if(B.layers.test(L.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&C===Ji)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,B.matrixWorld);const q=e.update(B),ce=B.material;if(Array.isArray(ce)){const oe=q.groups;for(let ae=0,ue=oe.length;ae<ue;ae++){const V=oe[ae],de=ce[V.materialIndex];if(de&&de.visible){const le=N(B,de,P,C);B.onBeforeShadow(s,B,L,z,q,le,V),s.renderBufferDirect(z,null,q,le,B,V),B.onAfterShadow(s,B,L,z,q,le,V)}}}else if(ce.visible){const oe=N(B,ce,P,C);B.onBeforeShadow(s,B,L,z,q,oe,null),s.renderBufferDirect(z,null,q,oe,B,null),B.onAfterShadow(s,B,L,z,q,oe,null)}}const K=B.children;for(let q=0,ce=K.length;q<ce;q++)R(K[q],L,z,P,C)}function $(B){B.target.removeEventListener("dispose",$);for(const z in m){const P=m[z],C=B.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}const ME={[pd]:md,[gd]:vd,[_d]:yd,[oa]:xd,[md]:pd,[vd]:gd,[yd]:_d,[xd]:oa};function EE(s,e){function t(){let W=!1;const be=new Yt;let se=null;const fe=new Yt(0,0,0,0);return{setMask:function(Ce){se!==Ce&&!W&&(s.colorMask(Ce,Ce,Ce,Ce),se=Ce)},setLocked:function(Ce){W=Ce},setClear:function(Ce,Pe,it,Dt,jt){jt===!0&&(Ce*=Dt,Pe*=Dt,it*=Dt),be.set(Ce,Pe,it,Dt),fe.equals(be)===!1&&(s.clearColor(Ce,Pe,it,Dt),fe.copy(be))},reset:function(){W=!1,se=null,fe.set(-1,0,0,0)}}}function r(){let W=!1,be=!1,se=null,fe=null,Ce=null;return{setReversed:function(Pe){if(be!==Pe){const it=e.get("EXT_clip_control");be?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);const Dt=Ce;Ce=null,this.setClear(Dt)}be=Pe},getReversed:function(){return be},setTest:function(Pe){Pe?xe(s.DEPTH_TEST):Te(s.DEPTH_TEST)},setMask:function(Pe){se!==Pe&&!W&&(s.depthMask(Pe),se=Pe)},setFunc:function(Pe){if(be&&(Pe=ME[Pe]),fe!==Pe){switch(Pe){case pd:s.depthFunc(s.NEVER);break;case md:s.depthFunc(s.ALWAYS);break;case gd:s.depthFunc(s.LESS);break;case oa:s.depthFunc(s.LEQUAL);break;case _d:s.depthFunc(s.EQUAL);break;case xd:s.depthFunc(s.GEQUAL);break;case vd:s.depthFunc(s.GREATER);break;case yd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=Pe}},setLocked:function(Pe){W=Pe},setClear:function(Pe){Ce!==Pe&&(be&&(Pe=1-Pe),s.clearDepth(Pe),Ce=Pe)},reset:function(){W=!1,se=null,fe=null,Ce=null,be=!1}}}function o(){let W=!1,be=null,se=null,fe=null,Ce=null,Pe=null,it=null,Dt=null,jt=null;return{setTest:function(_t){W||(_t?xe(s.STENCIL_TEST):Te(s.STENCIL_TEST))},setMask:function(_t){be!==_t&&!W&&(s.stencilMask(_t),be=_t)},setFunc:function(_t,$t,on){(se!==_t||fe!==$t||Ce!==on)&&(s.stencilFunc(_t,$t,on),se=_t,fe=$t,Ce=on)},setOp:function(_t,$t,on){(Pe!==_t||it!==$t||Dt!==on)&&(s.stencilOp(_t,$t,on),Pe=_t,it=$t,Dt=on)},setLocked:function(_t){W=_t},setClear:function(_t){jt!==_t&&(s.clearStencil(_t),jt=_t)},reset:function(){W=!1,be=null,se=null,fe=null,Ce=null,Pe=null,it=null,Dt=null,jt=null}}}const l=new t,u=new r,d=new o,h=new WeakMap,m=new WeakMap;let _={},g={},v=new WeakMap,S=[],T=null,b=!1,y=null,x=null,U=null,N=null,R=null,$=null,B=null,L=new St(0,0,0),z=0,P=!1,C=null,k=null,K=null,q=null,ce=null;const oe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,ue=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(V)[1]),ae=ue>=1):V.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),ae=ue>=2);let de=null,le={};const F=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),Ie=new Yt().fromArray(F),ee=new Yt().fromArray(ie);function he(W,be,se,fe){const Ce=new Uint8Array(4),Pe=s.createTexture();s.bindTexture(W,Pe),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let it=0;it<se;it++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(be,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,Ce):s.texImage2D(be+it,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ce);return Pe}const we={};we[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),we[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),we[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),xe(s.DEPTH_TEST),u.setFunc(oa),ut(!1),lt(im),xe(s.CULL_FACE),j(Ur);function xe(W){_[W]!==!0&&(s.enable(W),_[W]=!0)}function Te(W){_[W]!==!1&&(s.disable(W),_[W]=!1)}function Ne(W,be){return g[W]!==be?(s.bindFramebuffer(W,be),g[W]=be,W===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=be),W===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=be),!0):!1}function Ze(W,be){let se=S,fe=!1;if(W){se=v.get(be),se===void 0&&(se=[],v.set(be,se));const Ce=W.textures;if(se.length!==Ce.length||se[0]!==s.COLOR_ATTACHMENT0){for(let Pe=0,it=Ce.length;Pe<it;Pe++)se[Pe]=s.COLOR_ATTACHMENT0+Pe;se.length=Ce.length,fe=!0}}else se[0]!==s.BACK&&(se[0]=s.BACK,fe=!0);fe&&s.drawBuffers(se)}function Et(W){return T!==W?(s.useProgram(W),T=W,!0):!1}const gt={[rs]:s.FUNC_ADD,[zx]:s.FUNC_SUBTRACT,[Hx]:s.FUNC_REVERSE_SUBTRACT};gt[Vx]=s.MIN,gt[Gx]=s.MAX;const Pt={[Wx]:s.ZERO,[jx]:s.ONE,[Xx]:s.SRC_COLOR,[fd]:s.SRC_ALPHA,[Qx]:s.SRC_ALPHA_SATURATE,[Kx]:s.DST_COLOR,[$x]:s.DST_ALPHA,[Yx]:s.ONE_MINUS_SRC_COLOR,[hd]:s.ONE_MINUS_SRC_ALPHA,[Zx]:s.ONE_MINUS_DST_COLOR,[qx]:s.ONE_MINUS_DST_ALPHA,[Jx]:s.CONSTANT_COLOR,[ev]:s.ONE_MINUS_CONSTANT_COLOR,[tv]:s.CONSTANT_ALPHA,[nv]:s.ONE_MINUS_CONSTANT_ALPHA};function j(W,be,se,fe,Ce,Pe,it,Dt,jt,_t){if(W===Ur){b===!0&&(Te(s.BLEND),b=!1);return}if(b===!1&&(xe(s.BLEND),b=!0),W!==Bx){if(W!==y||_t!==P){if((x!==rs||R!==rs)&&(s.blendEquation(s.FUNC_ADD),x=rs,R=rs),_t)switch(W){case na:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rm:s.blendFunc(s.ONE,s.ONE);break;case sm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case am:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case na:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case sm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case am:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}U=null,N=null,$=null,B=null,L.set(0,0,0),z=0,y=W,P=_t}return}Ce=Ce||be,Pe=Pe||se,it=it||fe,(be!==x||Ce!==R)&&(s.blendEquationSeparate(gt[be],gt[Ce]),x=be,R=Ce),(se!==U||fe!==N||Pe!==$||it!==B)&&(s.blendFuncSeparate(Pt[se],Pt[fe],Pt[Pe],Pt[it]),U=se,N=fe,$=Pe,B=it),(Dt.equals(L)===!1||jt!==z)&&(s.blendColor(Dt.r,Dt.g,Dt.b,jt),L.copy(Dt),z=jt),y=W,P=!1}function Jt(W,be){W.side===er?Te(s.CULL_FACE):xe(s.CULL_FACE);let se=W.side===Bn;be&&(se=!se),ut(se),W.blending===na&&W.transparent===!1?j(Ur):j(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),u.setFunc(W.depthFunc),u.setTest(W.depthTest),u.setMask(W.depthWrite),l.setMask(W.colorWrite);const fe=W.stencilWrite;d.setTest(fe),fe&&(d.setMask(W.stencilWriteMask),d.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),d.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),wt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):Te(s.SAMPLE_ALPHA_TO_COVERAGE)}function ut(W){C!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),C=W)}function lt(W){W!==kx?(xe(s.CULL_FACE),W!==k&&(W===im?s.cullFace(s.BACK):W===Ox?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Te(s.CULL_FACE),k=W}function Ke(W){W!==K&&(ae&&s.lineWidth(W),K=W)}function wt(W,be,se){W?(xe(s.POLYGON_OFFSET_FILL),(q!==be||ce!==se)&&(s.polygonOffset(be,se),q=be,ce=se)):Te(s.POLYGON_OFFSET_FILL)}function Ye(W){W?xe(s.SCISSOR_TEST):Te(s.SCISSOR_TEST)}function D(W){W===void 0&&(W=s.TEXTURE0+oe-1),de!==W&&(s.activeTexture(W),de=W)}function A(W,be,se){se===void 0&&(de===null?se=s.TEXTURE0+oe-1:se=de);let fe=le[se];fe===void 0&&(fe={type:void 0,texture:void 0},le[se]=fe),(fe.type!==W||fe.texture!==be)&&(de!==se&&(s.activeTexture(se),de=se),s.bindTexture(W,be||we[W]),fe.type=W,fe.texture=be)}function te(){const W=le[de];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function He(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Re(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Le(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ct(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ye(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ue(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function We(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Qe(W){Ie.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),Ie.copy(W))}function ke(W){ee.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),ee.copy(W))}function dt(W,be){let se=m.get(be);se===void 0&&(se=new WeakMap,m.set(be,se));let fe=se.get(W);fe===void 0&&(fe=s.getUniformBlockIndex(be,W.name),se.set(W,fe))}function nt(W,be){const fe=m.get(be).get(W);h.get(be)!==fe&&(s.uniformBlockBinding(be,fe,W.__bindingPointIndex),h.set(be,fe))}function mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),_={},de=null,le={},g={},v=new WeakMap,S=[],T=null,b=!1,y=null,x=null,U=null,N=null,R=null,$=null,B=null,L=new St(0,0,0),z=0,P=!1,C=null,k=null,K=null,q=null,ce=null,Ie.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:xe,disable:Te,bindFramebuffer:Ne,drawBuffers:Ze,useProgram:Et,setBlending:j,setMaterial:Jt,setFlipSided:ut,setCullFace:lt,setLineWidth:Ke,setPolygonOffset:wt,setScissorTest:Ye,activeTexture:D,bindTexture:A,unbindTexture:te,compressedTexImage2D:me,compressedTexImage3D:ge,texImage2D:Ue,texImage3D:We,updateUBOMapping:dt,uniformBlockBinding:nt,texStorage2D:ct,texStorage3D:ye,texSubImage2D:pe,texSubImage3D:He,compressedTexSubImage2D:Re,compressedTexSubImage3D:Le,scissor:Qe,viewport:ke,reset:mt}}function eg(s,e,t,r){const o=wE(r);switch(t){case Cg:return s*e;case Pg:return s*e;case Dg:return s*e*2;case Ng:return s*e/o.components*o.byteLength;case df:return s*e/o.components*o.byteLength;case Lg:return s*e*2/o.components*o.byteLength;case ff:return s*e*2/o.components*o.byteLength;case Rg:return s*e*3/o.components*o.byteLength;case Ai:return s*e*4/o.components*o.byteLength;case hf:return s*e*4/o.components*o.byteLength;case Il:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fl:case kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ad:case Cd:return Math.max(s,16)*Math.max(e,8)/4;case Td:case bd:return Math.max(s,8)*Math.max(e,8)/2;case Rd:case Pd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ld:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Id:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ud:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case kd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Od:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case zd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Gd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Xd:case Yd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ig:case $d:return Math.ceil(s/4)*Math.ceil(e/4)*8;case qd:case Kd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wE(s){switch(s){case sr:case Tg:return{byteLength:1,components:1};case ro:case Ag:case so:return{byteLength:2,components:1};case cf:case uf:return{byteLength:2,components:4};case cs:case lf:case tr:return{byteLength:4,components:1};case bg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function TE(s,e,t,r,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ot,_=new WeakMap;let g;const v=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(D,A){return S?new OffscreenCanvas(D,A):Gl("canvas")}function b(D,A,te){let me=1;const ge=Ye(D);if((ge.width>te||ge.height>te)&&(me=te/Math.max(ge.width,ge.height)),me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const pe=Math.floor(me*ge.width),He=Math.floor(me*ge.height);g===void 0&&(g=T(pe,He));const Re=A?T(pe,He):g;return Re.width=pe,Re.height=He,Re.getContext("2d").drawImage(D,0,0,pe,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+pe+"x"+He+")."),Re}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),D;return D}function y(D){return D.generateMipmaps}function x(D){s.generateMipmap(D)}function U(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function N(D,A,te,me,ge=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let pe=A;if(A===s.RED&&(te===s.FLOAT&&(pe=s.R32F),te===s.HALF_FLOAT&&(pe=s.R16F),te===s.UNSIGNED_BYTE&&(pe=s.R8)),A===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(pe=s.R8UI),te===s.UNSIGNED_SHORT&&(pe=s.R16UI),te===s.UNSIGNED_INT&&(pe=s.R32UI),te===s.BYTE&&(pe=s.R8I),te===s.SHORT&&(pe=s.R16I),te===s.INT&&(pe=s.R32I)),A===s.RG&&(te===s.FLOAT&&(pe=s.RG32F),te===s.HALF_FLOAT&&(pe=s.RG16F),te===s.UNSIGNED_BYTE&&(pe=s.RG8)),A===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(pe=s.RG8UI),te===s.UNSIGNED_SHORT&&(pe=s.RG16UI),te===s.UNSIGNED_INT&&(pe=s.RG32UI),te===s.BYTE&&(pe=s.RG8I),te===s.SHORT&&(pe=s.RG16I),te===s.INT&&(pe=s.RG32I)),A===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),te===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),te===s.UNSIGNED_INT&&(pe=s.RGB32UI),te===s.BYTE&&(pe=s.RGB8I),te===s.SHORT&&(pe=s.RGB16I),te===s.INT&&(pe=s.RGB32I)),A===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),te===s.UNSIGNED_INT&&(pe=s.RGBA32UI),te===s.BYTE&&(pe=s.RGBA8I),te===s.SHORT&&(pe=s.RGBA16I),te===s.INT&&(pe=s.RGBA32I)),A===s.RGB&&te===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),A===s.RGBA){const He=ge?Yl:At.getTransfer(me);te===s.FLOAT&&(pe=s.RGBA32F),te===s.HALF_FLOAT&&(pe=s.RGBA16F),te===s.UNSIGNED_BYTE&&(pe=He===Lt?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function R(D,A){let te;return D?A===null||A===cs||A===ua?te=s.DEPTH24_STENCIL8:A===tr?te=s.DEPTH32F_STENCIL8:A===ro&&(te=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===cs||A===ua?te=s.DEPTH_COMPONENT24:A===tr?te=s.DEPTH_COMPONENT32F:A===ro&&(te=s.DEPTH_COMPONENT16),te}function $(D,A){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==bi&&D.minFilter!==Ui?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function B(D){const A=D.target;A.removeEventListener("dispose",B),z(A),A.isVideoTexture&&_.delete(A)}function L(D){const A=D.target;A.removeEventListener("dispose",L),C(A)}function z(D){const A=r.get(D);if(A.__webglInit===void 0)return;const te=D.source,me=v.get(te);if(me){const ge=me[A.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&P(D),Object.keys(me).length===0&&v.delete(te)}r.remove(D)}function P(D){const A=r.get(D);s.deleteTexture(A.__webglTexture);const te=D.source,me=v.get(te);delete me[A.__cacheKey],u.memory.textures--}function C(D){const A=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(A.__webglFramebuffer[me]))for(let ge=0;ge<A.__webglFramebuffer[me].length;ge++)s.deleteFramebuffer(A.__webglFramebuffer[me][ge]);else s.deleteFramebuffer(A.__webglFramebuffer[me]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[me])}else{if(Array.isArray(A.__webglFramebuffer))for(let me=0;me<A.__webglFramebuffer.length;me++)s.deleteFramebuffer(A.__webglFramebuffer[me]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let me=0;me<A.__webglColorRenderbuffer.length;me++)A.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[me]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const te=D.textures;for(let me=0,ge=te.length;me<ge;me++){const pe=r.get(te[me]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),u.memory.textures--),r.remove(te[me])}r.remove(D)}let k=0;function K(){k=0}function q(){const D=k;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),k+=1,D}function ce(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function oe(D,A){const te=r.get(D);if(D.isVideoTexture&&Ke(D),D.isRenderTargetTexture===!1&&D.version>0&&te.__version!==D.version){const me=D.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(te,D,A);return}}t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+A)}function ae(D,A){const te=r.get(D);if(D.version>0&&te.__version!==D.version){ee(te,D,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+A)}function ue(D,A){const te=r.get(D);if(D.version>0&&te.__version!==D.version){ee(te,D,A);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+A)}function V(D,A){const te=r.get(D);if(D.version>0&&te.__version!==D.version){he(te,D,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+A)}const de={[Ed]:s.REPEAT,[os]:s.CLAMP_TO_EDGE,[wd]:s.MIRRORED_REPEAT},le={[bi]:s.NEAREST,[dv]:s.NEAREST_MIPMAP_NEAREST,[fl]:s.NEAREST_MIPMAP_LINEAR,[Ui]:s.LINEAR,[Uu]:s.LINEAR_MIPMAP_NEAREST,[ls]:s.LINEAR_MIPMAP_LINEAR},F={[mv]:s.NEVER,[Sv]:s.ALWAYS,[gv]:s.LESS,[Fg]:s.LEQUAL,[_v]:s.EQUAL,[yv]:s.GEQUAL,[xv]:s.GREATER,[vv]:s.NOTEQUAL};function ie(D,A){if(A.type===tr&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ui||A.magFilter===Uu||A.magFilter===fl||A.magFilter===ls||A.minFilter===Ui||A.minFilter===Uu||A.minFilter===fl||A.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,de[A.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,de[A.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,de[A.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,le[A.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,le[A.minFilter]),A.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,F[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===bi||A.minFilter!==fl&&A.minFilter!==ls||A.type===tr&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Ie(D,A){let te=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",B));const me=A.source;let ge=v.get(me);ge===void 0&&(ge={},v.set(me,ge));const pe=ce(A);if(pe!==D.__cacheKey){ge[pe]===void 0&&(ge[pe]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,te=!0),ge[pe].usedTimes++;const He=ge[D.__cacheKey];He!==void 0&&(ge[D.__cacheKey].usedTimes--,He.usedTimes===0&&P(A)),D.__cacheKey=pe,D.__webglTexture=ge[pe].texture}return te}function ee(D,A,te){let me=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=s.TEXTURE_3D);const ge=Ie(D,A),pe=A.source;t.bindTexture(me,D.__webglTexture,s.TEXTURE0+te);const He=r.get(pe);if(pe.version!==He.__version||ge===!0){t.activeTexture(s.TEXTURE0+te);const Re=At.getPrimaries(At.workingColorSpace),Le=A.colorSpace===Ir?null:At.getPrimaries(A.colorSpace),ct=A.colorSpace===Ir||Re===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let ye=b(A.image,!1,o.maxTextureSize);ye=wt(A,ye);const Ue=l.convert(A.format,A.colorSpace),We=l.convert(A.type);let Qe=N(A.internalFormat,Ue,We,A.colorSpace,A.isVideoTexture);ie(me,A);let ke;const dt=A.mipmaps,nt=A.isVideoTexture!==!0,mt=He.__version===void 0||ge===!0,W=pe.dataReady,be=$(A,ye);if(A.isDepthTexture)Qe=R(A.format===da,A.type),mt&&(nt?t.texStorage2D(s.TEXTURE_2D,1,Qe,ye.width,ye.height):t.texImage2D(s.TEXTURE_2D,0,Qe,ye.width,ye.height,0,Ue,We,null));else if(A.isDataTexture)if(dt.length>0){nt&&mt&&t.texStorage2D(s.TEXTURE_2D,be,Qe,dt[0].width,dt[0].height);for(let se=0,fe=dt.length;se<fe;se++)ke=dt[se],nt?W&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,ke.width,ke.height,Ue,We,ke.data):t.texImage2D(s.TEXTURE_2D,se,Qe,ke.width,ke.height,0,Ue,We,ke.data);A.generateMipmaps=!1}else nt?(mt&&t.texStorage2D(s.TEXTURE_2D,be,Qe,ye.width,ye.height),W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye.width,ye.height,Ue,We,ye.data)):t.texImage2D(s.TEXTURE_2D,0,Qe,ye.width,ye.height,0,Ue,We,ye.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){nt&&mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,Qe,dt[0].width,dt[0].height,ye.depth);for(let se=0,fe=dt.length;se<fe;se++)if(ke=dt[se],A.format!==Ai)if(Ue!==null)if(nt){if(W)if(A.layerUpdates.size>0){const Ce=eg(ke.width,ke.height,A.format,A.type);for(const Pe of A.layerUpdates){const it=ke.data.subarray(Pe*Ce/ke.data.BYTES_PER_ELEMENT,(Pe+1)*Ce/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,Pe,ke.width,ke.height,1,Ue,it)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,ke.width,ke.height,ye.depth,Ue,ke.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,Qe,ke.width,ke.height,ye.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?W&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,ke.width,ke.height,ye.depth,Ue,We,ke.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,Qe,ke.width,ke.height,ye.depth,0,Ue,We,ke.data)}else{nt&&mt&&t.texStorage2D(s.TEXTURE_2D,be,Qe,dt[0].width,dt[0].height);for(let se=0,fe=dt.length;se<fe;se++)ke=dt[se],A.format!==Ai?Ue!==null?nt?W&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,ke.width,ke.height,Ue,ke.data):t.compressedTexImage2D(s.TEXTURE_2D,se,Qe,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?W&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,ke.width,ke.height,Ue,We,ke.data):t.texImage2D(s.TEXTURE_2D,se,Qe,ke.width,ke.height,0,Ue,We,ke.data)}else if(A.isDataArrayTexture)if(nt){if(mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,be,Qe,ye.width,ye.height,ye.depth),W)if(A.layerUpdates.size>0){const se=eg(ye.width,ye.height,A.format,A.type);for(const fe of A.layerUpdates){const Ce=ye.data.subarray(fe*se/ye.data.BYTES_PER_ELEMENT,(fe+1)*se/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,fe,ye.width,ye.height,1,Ue,We,Ce)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ue,We,ye.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Qe,ye.width,ye.height,ye.depth,0,Ue,We,ye.data);else if(A.isData3DTexture)nt?(mt&&t.texStorage3D(s.TEXTURE_3D,be,Qe,ye.width,ye.height,ye.depth),W&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ue,We,ye.data)):t.texImage3D(s.TEXTURE_3D,0,Qe,ye.width,ye.height,ye.depth,0,Ue,We,ye.data);else if(A.isFramebufferTexture){if(mt)if(nt)t.texStorage2D(s.TEXTURE_2D,be,Qe,ye.width,ye.height);else{let se=ye.width,fe=ye.height;for(let Ce=0;Ce<be;Ce++)t.texImage2D(s.TEXTURE_2D,Ce,Qe,se,fe,0,Ue,We,null),se>>=1,fe>>=1}}else if(dt.length>0){if(nt&&mt){const se=Ye(dt[0]);t.texStorage2D(s.TEXTURE_2D,be,Qe,se.width,se.height)}for(let se=0,fe=dt.length;se<fe;se++)ke=dt[se],nt?W&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Ue,We,ke):t.texImage2D(s.TEXTURE_2D,se,Qe,Ue,We,ke);A.generateMipmaps=!1}else if(nt){if(mt){const se=Ye(ye);t.texStorage2D(s.TEXTURE_2D,be,Qe,se.width,se.height)}W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ue,We,ye)}else t.texImage2D(s.TEXTURE_2D,0,Qe,Ue,We,ye);y(A)&&x(me),He.__version=pe.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function he(D,A,te){if(A.image.length!==6)return;const me=Ie(D,A),ge=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+te);const pe=r.get(ge);if(ge.version!==pe.__version||me===!0){t.activeTexture(s.TEXTURE0+te);const He=At.getPrimaries(At.workingColorSpace),Re=A.colorSpace===Ir?null:At.getPrimaries(A.colorSpace),Le=A.colorSpace===Ir||He===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const ct=A.isCompressedTexture||A.image[0].isCompressedTexture,ye=A.image[0]&&A.image[0].isDataTexture,Ue=[];for(let fe=0;fe<6;fe++)!ct&&!ye?Ue[fe]=b(A.image[fe],!0,o.maxCubemapSize):Ue[fe]=ye?A.image[fe].image:A.image[fe],Ue[fe]=wt(A,Ue[fe]);const We=Ue[0],Qe=l.convert(A.format,A.colorSpace),ke=l.convert(A.type),dt=N(A.internalFormat,Qe,ke,A.colorSpace),nt=A.isVideoTexture!==!0,mt=pe.__version===void 0||me===!0,W=ge.dataReady;let be=$(A,We);ie(s.TEXTURE_CUBE_MAP,A);let se;if(ct){nt&&mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,be,dt,We.width,We.height);for(let fe=0;fe<6;fe++){se=Ue[fe].mipmaps;for(let Ce=0;Ce<se.length;Ce++){const Pe=se[Ce];A.format!==Ai?Qe!==null?nt?W&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,0,0,Pe.width,Pe.height,Qe,Pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,dt,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,0,0,Pe.width,Pe.height,Qe,ke,Pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,dt,Pe.width,Pe.height,0,Qe,ke,Pe.data)}}}else{if(se=A.mipmaps,nt&&mt){se.length>0&&be++;const fe=Ye(Ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,be,dt,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ye){nt?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ue[fe].width,Ue[fe].height,Qe,ke,Ue[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,dt,Ue[fe].width,Ue[fe].height,0,Qe,ke,Ue[fe].data);for(let Ce=0;Ce<se.length;Ce++){const it=se[Ce].image[fe].image;nt?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,0,0,it.width,it.height,Qe,ke,it.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,dt,it.width,it.height,0,Qe,ke,it.data)}}else{nt?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Qe,ke,Ue[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,dt,Qe,ke,Ue[fe]);for(let Ce=0;Ce<se.length;Ce++){const Pe=se[Ce];nt?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,0,0,Qe,ke,Pe.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,dt,Qe,ke,Pe.image[fe])}}}y(A)&&x(s.TEXTURE_CUBE_MAP),pe.__version=ge.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function we(D,A,te,me,ge,pe){const He=l.convert(te.format,te.colorSpace),Re=l.convert(te.type),Le=N(te.internalFormat,He,Re,te.colorSpace),ct=r.get(A),ye=r.get(te);if(ye.__renderTarget=A,!ct.__hasExternalTextures){const Ue=Math.max(1,A.width>>pe),We=Math.max(1,A.height>>pe);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,pe,Le,Ue,We,A.depth,0,He,Re,null):t.texImage2D(ge,pe,Le,Ue,We,0,He,Re,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),lt(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,ge,ye.__webglTexture,0,ut(A)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,ge,ye.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(D,A,te){if(s.bindRenderbuffer(s.RENDERBUFFER,D),A.depthBuffer){const me=A.depthTexture,ge=me&&me.isDepthTexture?me.type:null,pe=R(A.stencilBuffer,ge),He=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=ut(A);lt(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re,pe,A.width,A.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,pe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,pe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,He,s.RENDERBUFFER,D)}else{const me=A.textures;for(let ge=0;ge<me.length;ge++){const pe=me[ge],He=l.convert(pe.format,pe.colorSpace),Re=l.convert(pe.type),Le=N(pe.internalFormat,He,Re,pe.colorSpace),ct=ut(A);te&&lt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,Le,A.width,A.height):lt(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,Le,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Le,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(A.depthTexture);me.__renderTarget=A,(!me.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),oe(A.depthTexture,0);const ge=me.__webglTexture,pe=ut(A);if(A.depthTexture.format===ia)lt(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ge,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ge,0);else if(A.depthTexture.format===da)lt(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ge,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Ne(D){const A=r.get(D),te=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const me=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){const ge=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",ge)};me.addEventListener("dispose",ge),A.__depthDisposeCallback=ge}A.__boundDepthTexture=me}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");Te(A.__webglFramebuffer,D)}else if(te){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=s.createRenderbuffer(),xe(A.__webglDepthbuffer[me],D,!1);else{const ge=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),xe(A.__webglDepthbuffer,D,!1);else{const me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,ge)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ze(D,A,te){const me=r.get(D);A!==void 0&&we(me.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&Ne(D)}function Et(D){const A=D.texture,te=r.get(D),me=r.get(A);D.addEventListener("dispose",L);const ge=D.textures,pe=D.isWebGLCubeRenderTarget===!0,He=ge.length>1;if(He||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=A.version,u.memory.textures++),pe){te.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(A.mipmaps&&A.mipmaps.length>0){te.__webglFramebuffer[Re]=[];for(let Le=0;Le<A.mipmaps.length;Le++)te.__webglFramebuffer[Re][Le]=s.createFramebuffer()}else te.__webglFramebuffer[Re]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){te.__webglFramebuffer=[];for(let Re=0;Re<A.mipmaps.length;Re++)te.__webglFramebuffer[Re]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(He)for(let Re=0,Le=ge.length;Re<Le;Re++){const ct=r.get(ge[Re]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&lt(D)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Re=0;Re<ge.length;Re++){const Le=ge[Re];te.__webglColorRenderbuffer[Re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[Re]);const ct=l.convert(Le.format,Le.colorSpace),ye=l.convert(Le.type),Ue=N(Le.internalFormat,ct,ye,Le.colorSpace,D.isXRRenderTarget===!0),We=ut(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,We,Ue,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,te.__webglColorRenderbuffer[Re])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(te.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),ie(s.TEXTURE_CUBE_MAP,A);for(let Re=0;Re<6;Re++)if(A.mipmaps&&A.mipmaps.length>0)for(let Le=0;Le<A.mipmaps.length;Le++)we(te.__webglFramebuffer[Re][Le],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Le);else we(te.__webglFramebuffer[Re],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);y(A)&&x(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Re=0,Le=ge.length;Re<Le;Re++){const ct=ge[Re],ye=r.get(ct);t.bindTexture(s.TEXTURE_2D,ye.__webglTexture),ie(s.TEXTURE_2D,ct),we(te.__webglFramebuffer,D,ct,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,0),y(ct)&&x(s.TEXTURE_2D)}t.unbindTexture()}else{let Re=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Re=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Re,me.__webglTexture),ie(Re,A),A.mipmaps&&A.mipmaps.length>0)for(let Le=0;Le<A.mipmaps.length;Le++)we(te.__webglFramebuffer[Le],D,A,s.COLOR_ATTACHMENT0,Re,Le);else we(te.__webglFramebuffer,D,A,s.COLOR_ATTACHMENT0,Re,0);y(A)&&x(Re),t.unbindTexture()}D.depthBuffer&&Ne(D)}function gt(D){const A=D.textures;for(let te=0,me=A.length;te<me;te++){const ge=A[te];if(y(ge)){const pe=U(D),He=r.get(ge).__webglTexture;t.bindTexture(pe,He),x(pe),t.unbindTexture()}}}const Pt=[],j=[];function Jt(D){if(D.samples>0){if(lt(D)===!1){const A=D.textures,te=D.width,me=D.height;let ge=s.COLOR_BUFFER_BIT;const pe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,He=r.get(D),Re=A.length>1;if(Re)for(let Le=0;Le<A.length;Le++)t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Le=0;Le<A.length;Le++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),Re){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,He.__webglColorRenderbuffer[Le]);const ct=r.get(A[Le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ct,0)}s.blitFramebuffer(0,0,te,me,0,0,te,me,ge,s.NEAREST),h===!0&&(Pt.length=0,j.length=0,Pt.push(s.COLOR_ATTACHMENT0+Le),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Pt.push(pe),j.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,j)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Re)for(let Le=0;Le<A.length;Le++){t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,He.__webglColorRenderbuffer[Le]);const ct=r.get(A[Le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,ct,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&h){const A=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function ut(D){return Math.min(o.maxSamples,D.samples)}function lt(D){const A=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ke(D){const A=u.render.frame;_.get(D)!==A&&(_.set(D,A),D.update())}function wt(D,A){const te=D.colorSpace,me=D.format,ge=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||te!==ha&&te!==Ir&&(At.getTransfer(te)===Lt?(me!==Ai||ge!==sr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),A}function Ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(m.width=D.naturalWidth||D.width,m.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(m.width=D.displayWidth,m.height=D.displayHeight):(m.width=D.width,m.height=D.height),m}this.allocateTextureUnit=q,this.resetTextureUnits=K,this.setTexture2D=oe,this.setTexture2DArray=ae,this.setTexture3D=ue,this.setTextureCube=V,this.rebindTextures=Ze,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=we,this.useMultisampledRTT=lt}function AE(s,e){function t(r,o=Ir){let l;const u=At.getTransfer(o);if(r===sr)return s.UNSIGNED_BYTE;if(r===cf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===uf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===bg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Tg)return s.BYTE;if(r===Ag)return s.SHORT;if(r===ro)return s.UNSIGNED_SHORT;if(r===lf)return s.INT;if(r===cs)return s.UNSIGNED_INT;if(r===tr)return s.FLOAT;if(r===so)return s.HALF_FLOAT;if(r===Cg)return s.ALPHA;if(r===Rg)return s.RGB;if(r===Ai)return s.RGBA;if(r===Pg)return s.LUMINANCE;if(r===Dg)return s.LUMINANCE_ALPHA;if(r===ia)return s.DEPTH_COMPONENT;if(r===da)return s.DEPTH_STENCIL;if(r===Ng)return s.RED;if(r===df)return s.RED_INTEGER;if(r===Lg)return s.RG;if(r===ff)return s.RG_INTEGER;if(r===hf)return s.RGBA_INTEGER;if(r===Il||r===Ul||r===Fl||r===kl)if(u===Lt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Il)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ul)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Fl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===kl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Il)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ul)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Fl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===kl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Td||r===Ad||r===bd||r===Cd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Td)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ad)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===bd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Cd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Rd||r===Pd||r===Dd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Rd||r===Pd)return u===Lt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Dd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Nd||r===Ld||r===Id||r===Ud||r===Fd||r===kd||r===Od||r===Bd||r===zd||r===Hd||r===Vd||r===Gd||r===Wd||r===jd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Nd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ld)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Id)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ud)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Fd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Od)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Bd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===zd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Hd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Vd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Wd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===jd)return u===Lt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ol||r===Xd||r===Yd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Ol)return u===Lt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Yd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ig||r===$d||r===qd||r===Kd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Ol)return l.COMPRESSED_RED_RGTC1_EXT;if(r===$d)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===qd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Kd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ua?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class bE extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ai extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const CE={type:"move"};class cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const d=this._targetRay,h=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const b of e.hand.values()){const y=t.getJointPose(b,r),x=this._getHandJoint(m,b);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=_.position.distanceTo(g.position),S=.02,T=.005;m.inputState.pinching&&v>S+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=S-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(CE)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ai;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const RE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PE=`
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

}`;class DE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new zn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new kr({vertexShader:RE,fragmentShader:PE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new $l(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class NE extends fs{constructor(e,t){super();const r=this;let o=null,l=1,u=null,d="local-floor",h=1,m=null,_=null,g=null,v=null,S=null,T=null;const b=new DE,y=t.getContextAttributes();let x=null,U=null;const N=[],R=[],$=new ot;let B=null;const L=new li;L.viewport=new Yt;const z=new li;z.viewport=new Yt;const P=[L,z],C=new bE;let k=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let he=N[ee];return he===void 0&&(he=new cd,N[ee]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ee){let he=N[ee];return he===void 0&&(he=new cd,N[ee]=he),he.getGripSpace()},this.getHand=function(ee){let he=N[ee];return he===void 0&&(he=new cd,N[ee]=he),he.getHandSpace()};function q(ee){const he=R.indexOf(ee.inputSource);if(he===-1)return;const we=N[he];we!==void 0&&(we.update(ee.inputSource,ee.frame,m||u),we.dispatchEvent({type:ee.type,data:ee.inputSource}))}function ce(){o.removeEventListener("select",q),o.removeEventListener("selectstart",q),o.removeEventListener("selectend",q),o.removeEventListener("squeeze",q),o.removeEventListener("squeezestart",q),o.removeEventListener("squeezeend",q),o.removeEventListener("end",ce),o.removeEventListener("inputsourceschange",oe);for(let ee=0;ee<N.length;ee++){const he=R[ee];he!==null&&(R[ee]=null,N[ee].disconnect(he))}k=null,K=null,b.reset(),e.setRenderTarget(x),S=null,v=null,g=null,o=null,U=null,Ie.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize($.width,$.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){l=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){d=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(ee){m=ee},this.getBaseLayer=function(){return v!==null?v:S},this.getBinding=function(){return g},this.getFrame=function(){return T},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(x=e.getRenderTarget(),o.addEventListener("select",q),o.addEventListener("selectstart",q),o.addEventListener("selectend",q),o.addEventListener("squeeze",q),o.addEventListener("squeezestart",q),o.addEventListener("squeezeend",q),o.addEventListener("end",ce),o.addEventListener("inputsourceschange",oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize($),o.renderState.layers===void 0){const he={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(o,t,he),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),U=new us(S.framebufferWidth,S.framebufferHeight,{format:Ai,type:sr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let he=null,we=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=y.stencil?da:ia,we=y.stencil?ua:cs);const Te={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:l};g=new XRWebGLBinding(o,t),v=g.createProjectionLayer(Te),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),U=new us(v.textureWidth,v.textureHeight,{format:Ai,type:sr,depthTexture:new $g(v.textureWidth,v.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(h),m=null,u=await o.requestReferenceSpace(d),Ie.setContext(o),Ie.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function oe(ee){for(let he=0;he<ee.removed.length;he++){const we=ee.removed[he],xe=R.indexOf(we);xe>=0&&(R[xe]=null,N[xe].disconnect(we))}for(let he=0;he<ee.added.length;he++){const we=ee.added[he];let xe=R.indexOf(we);if(xe===-1){for(let Ne=0;Ne<N.length;Ne++)if(Ne>=R.length){R.push(we),xe=Ne;break}else if(R[Ne]===null){R[Ne]=we,xe=Ne;break}if(xe===-1)break}const Te=N[xe];Te&&Te.connect(we)}}const ae=new Q,ue=new Q;function V(ee,he,we){ae.setFromMatrixPosition(he.matrixWorld),ue.setFromMatrixPosition(we.matrixWorld);const xe=ae.distanceTo(ue),Te=he.projectionMatrix.elements,Ne=we.projectionMatrix.elements,Ze=Te[14]/(Te[10]-1),Et=Te[14]/(Te[10]+1),gt=(Te[9]+1)/Te[5],Pt=(Te[9]-1)/Te[5],j=(Te[8]-1)/Te[0],Jt=(Ne[8]+1)/Ne[0],ut=Ze*j,lt=Ze*Jt,Ke=xe/(-j+Jt),wt=Ke*-j;if(he.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(wt),ee.translateZ(Ke),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Te[10]===-1)ee.projectionMatrix.copy(he.projectionMatrix),ee.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Ye=Ze+Ke,D=Et+Ke,A=ut-wt,te=lt+(xe-wt),me=gt*Et/D*Ye,ge=Pt*Et/D*Ye;ee.projectionMatrix.makePerspective(A,te,me,ge,Ye,D),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function de(ee,he){he===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(he.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let he=ee.near,we=ee.far;b.texture!==null&&(b.depthNear>0&&(he=b.depthNear),b.depthFar>0&&(we=b.depthFar)),C.near=z.near=L.near=he,C.far=z.far=L.far=we,(k!==C.near||K!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),k=C.near,K=C.far),L.layers.mask=ee.layers.mask|2,z.layers.mask=ee.layers.mask|4,C.layers.mask=L.layers.mask|z.layers.mask;const xe=ee.parent,Te=C.cameras;de(C,xe);for(let Ne=0;Ne<Te.length;Ne++)de(Te[Ne],xe);Te.length===2?V(C,L,z):C.projectionMatrix.copy(L.projectionMatrix),le(ee,C,xe)};function le(ee,he,we){we===null?ee.matrix.copy(he.matrixWorld):(ee.matrix.copy(we.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(he.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(he.projectionMatrix),ee.projectionMatrixInverse.copy(he.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Zd*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(v===null&&S===null))return h},this.setFoveation=function(ee){h=ee,v!==null&&(v.fixedFoveation=ee),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=ee)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(C)};let F=null;function ie(ee,he){if(_=he.getViewerPose(m||u),T=he,_!==null){const we=_.views;S!==null&&(e.setRenderTargetFramebuffer(U,S.framebuffer),e.setRenderTarget(U));let xe=!1;we.length!==C.cameras.length&&(C.cameras.length=0,xe=!0);for(let Ne=0;Ne<we.length;Ne++){const Ze=we[Ne];let Et=null;if(S!==null)Et=S.getViewport(Ze);else{const Pt=g.getViewSubImage(v,Ze);Et=Pt.viewport,Ne===0&&(e.setRenderTargetTextures(U,Pt.colorTexture,v.ignoreDepthValues?void 0:Pt.depthStencilTexture),e.setRenderTarget(U))}let gt=P[Ne];gt===void 0&&(gt=new li,gt.layers.enable(Ne),gt.viewport=new Yt,P[Ne]=gt),gt.matrix.fromArray(Ze.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Ze.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Et.x,Et.y,Et.width,Et.height),Ne===0&&(C.matrix.copy(gt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xe===!0&&C.cameras.push(gt)}const Te=o.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Ne=g.getDepthInformation(we[0]);Ne&&Ne.isValid&&Ne.texture&&b.init(e,Ne,o.renderState)}}for(let we=0;we<N.length;we++){const xe=R[we],Te=N[we];xe!==null&&Te!==void 0&&Te.update(xe,he,m||u)}F&&F(ee,he),he.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:he}),T=null}const Ie=new Xg;Ie.setAnimationLoop(ie),this.setAnimationLoop=function(ee){F=ee},this.dispose=function(){}}}const ns=new ki,LE=new Wt;function IE(s,e){function t(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function r(y,x){x.color.getRGB(y.fogColor.value,Gg(s)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function o(y,x,U,N,R){x.isMeshBasicMaterial||x.isMeshLambertMaterial?l(y,x):x.isMeshToonMaterial?(l(y,x),g(y,x)):x.isMeshPhongMaterial?(l(y,x),_(y,x)):x.isMeshStandardMaterial?(l(y,x),v(y,x),x.isMeshPhysicalMaterial&&S(y,x,R)):x.isMeshMatcapMaterial?(l(y,x),T(y,x)):x.isMeshDepthMaterial?l(y,x):x.isMeshDistanceMaterial?(l(y,x),b(y,x)):x.isMeshNormalMaterial?l(y,x):x.isLineBasicMaterial?(u(y,x),x.isLineDashedMaterial&&d(y,x)):x.isPointsMaterial?h(y,x,U,N):x.isSpriteMaterial?m(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function l(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,t(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===Bn&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,t(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===Bn&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,t(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,t(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const U=e.get(x),N=U.envMap,R=U.envMapRotation;N&&(y.envMap.value=N,ns.copy(R),ns.x*=-1,ns.y*=-1,ns.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),y.envMapRotation.value.setFromMatrix4(LE.makeRotationFromEuler(ns)),y.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,y.aoMapTransform))}function u(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform))}function d(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function h(y,x,U,N){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*U,y.scale.value=N*.5,x.map&&(y.map.value=x.map,t(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function m(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function _(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function g(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function v(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function S(y,x,U){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Bn&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=U.texture,y.transmissionSamplerSize.value.set(U.width,U.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,x){x.matcap&&(y.matcap.value=x.matcap)}function b(y,x){const U=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(U.matrixWorld),y.nearDistance.value=U.shadow.camera.near,y.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function UE(s,e,t,r){let o={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(U,N){const R=N.program;r.uniformBlockBinding(U,R)}function m(U,N){let R=o[U.id];R===void 0&&(T(U),R=_(U),o[U.id]=R,U.addEventListener("dispose",y));const $=N.program;r.updateUBOMapping(U,$);const B=e.render.frame;l[U.id]!==B&&(v(U),l[U.id]=B)}function _(U){const N=g();U.__bindingPointIndex=N;const R=s.createBuffer(),$=U.__size,B=U.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,$,B),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,R),R}function g(){for(let U=0;U<d;U++)if(u.indexOf(U)===-1)return u.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(U){const N=o[U.id],R=U.uniforms,$=U.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let B=0,L=R.length;B<L;B++){const z=Array.isArray(R[B])?R[B]:[R[B]];for(let P=0,C=z.length;P<C;P++){const k=z[P];if(S(k,B,P,$)===!0){const K=k.__offset,q=Array.isArray(k.value)?k.value:[k.value];let ce=0;for(let oe=0;oe<q.length;oe++){const ae=q[oe],ue=b(ae);typeof ae=="number"||typeof ae=="boolean"?(k.__data[0]=ae,s.bufferSubData(s.UNIFORM_BUFFER,K+ce,k.__data)):ae.isMatrix3?(k.__data[0]=ae.elements[0],k.__data[1]=ae.elements[1],k.__data[2]=ae.elements[2],k.__data[3]=0,k.__data[4]=ae.elements[3],k.__data[5]=ae.elements[4],k.__data[6]=ae.elements[5],k.__data[7]=0,k.__data[8]=ae.elements[6],k.__data[9]=ae.elements[7],k.__data[10]=ae.elements[8],k.__data[11]=0):(ae.toArray(k.__data,ce),ce+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,K,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(U,N,R,$){const B=U.value,L=N+"_"+R;if($[L]===void 0)return typeof B=="number"||typeof B=="boolean"?$[L]=B:$[L]=B.clone(),!0;{const z=$[L];if(typeof B=="number"||typeof B=="boolean"){if(z!==B)return $[L]=B,!0}else if(z.equals(B)===!1)return z.copy(B),!0}return!1}function T(U){const N=U.uniforms;let R=0;const $=16;for(let L=0,z=N.length;L<z;L++){const P=Array.isArray(N[L])?N[L]:[N[L]];for(let C=0,k=P.length;C<k;C++){const K=P[C],q=Array.isArray(K.value)?K.value:[K.value];for(let ce=0,oe=q.length;ce<oe;ce++){const ae=q[ce],ue=b(ae),V=R%$,de=V%ue.boundary,le=V+de;R+=de,le!==0&&$-le<ue.storage&&(R+=$-le),K.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=R,R+=ue.storage}}}const B=R%$;return B>0&&(R+=$-B),U.__size=R,U.__cache={},this}function b(U){const N={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(N.boundary=4,N.storage=4):U.isVector2?(N.boundary=8,N.storage=8):U.isVector3||U.isColor?(N.boundary=16,N.storage=12):U.isVector4?(N.boundary=16,N.storage=16):U.isMatrix3?(N.boundary=48,N.storage=48):U.isMatrix4?(N.boundary=64,N.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),N}function y(U){const N=U.target;N.removeEventListener("dispose",y);const R=u.indexOf(N.__bindingPointIndex);u.splice(R,1),s.deleteBuffer(o[N.id]),delete o[N.id],delete l[N.id]}function x(){for(const U in o)s.deleteBuffer(o[U]);u=[],o={},l={}}return{bind:h,update:m,dispose:x}}class FE{constructor(e={}){const{canvas:t=wv(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=u;const T=new Uint32Array(4),b=new Int32Array(4);let y=null,x=null;const U=[],N=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oi,this.toneMapping=Fr,this.toneMappingExposure=1;const R=this;let $=!1,B=0,L=0,z=null,P=-1,C=null;const k=new Yt,K=new Yt;let q=null;const ce=new St(0);let oe=0,ae=t.width,ue=t.height,V=1,de=null,le=null;const F=new Yt(0,0,ae,ue),ie=new Yt(0,0,ae,ue);let Ie=!1;const ee=new _f;let he=!1,we=!1;const xe=new Wt,Te=new Wt,Ne=new Q,Ze=new Yt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Pt(){return z===null?V:1}let j=r;function Jt(w,O){return t.getContext(w,O)}try{const w={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${of}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),j===null){const O="webgl2";if(j=Jt(O,w),j===null)throw Jt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ut,lt,Ke,wt,Ye,D,A,te,me,ge,pe,He,Re,Le,ct,ye,Ue,We,Qe,ke,dt,nt,mt,W;function be(){ut=new H1(j),ut.init(),nt=new AE(j,ut),lt=new U1(j,ut,e,nt),Ke=new EE(j,ut),lt.reverseDepthBuffer&&v&&Ke.buffers.depth.setReversed(!0),wt=new W1(j),Ye=new lE,D=new TE(j,ut,Ke,Ye,lt,nt,wt),A=new k1(R),te=new z1(R),me=new Zv(j),mt=new L1(j,me),ge=new V1(j,me,wt,mt),pe=new X1(j,ge,me,wt),Qe=new j1(j,lt,D),ye=new F1(Ye),He=new oE(R,A,te,ut,lt,mt,ye),Re=new IE(R,Ye),Le=new uE,ct=new gE(ut),We=new N1(R,A,te,Ke,pe,S,h),Ue=new SE(R,pe,lt),W=new UE(j,wt,lt,Ke),ke=new I1(j,ut,wt),dt=new G1(j,ut,wt),wt.programs=He.programs,R.capabilities=lt,R.extensions=ut,R.properties=Ye,R.renderLists=Le,R.shadowMap=Ue,R.state=Ke,R.info=wt}be();const se=new NE(R,j);this.xr=se,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const w=ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(ae,ue,!1))},this.getSize=function(w){return w.set(ae,ue)},this.setSize=function(w,O,X=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=w,ue=O,t.width=Math.floor(w*V),t.height=Math.floor(O*V),X===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(ae*V,ue*V).floor()},this.setDrawingBufferSize=function(w,O,X){ae=w,ue=O,V=X,t.width=Math.floor(w*X),t.height=Math.floor(O*X),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(k)},this.getViewport=function(w){return w.copy(F)},this.setViewport=function(w,O,X,ne){w.isVector4?F.set(w.x,w.y,w.z,w.w):F.set(w,O,X,ne),Ke.viewport(k.copy(F).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(ie)},this.setScissor=function(w,O,X,ne){w.isVector4?ie.set(w.x,w.y,w.z,w.w):ie.set(w,O,X,ne),Ke.scissor(K.copy(ie).multiplyScalar(V).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(w){Ke.setScissorTest(Ie=w)},this.setOpaqueSort=function(w){de=w},this.setTransparentSort=function(w){le=w},this.getClearColor=function(w){return w.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(w=!0,O=!0,X=!0){let ne=0;if(w){let Y=!1;if(z!==null){const Me=z.texture.format;Y=Me===hf||Me===ff||Me===df}if(Y){const Me=z.texture.type,Se=Me===sr||Me===cs||Me===ro||Me===ua||Me===cf||Me===uf,Ve=We.getClearColor(),Be=We.getClearAlpha(),rt=Ve.r,at=Ve.g,je=Ve.b;Se?(T[0]=rt,T[1]=at,T[2]=je,T[3]=Be,j.clearBufferuiv(j.COLOR,0,T)):(b[0]=rt,b[1]=at,b[2]=je,b[3]=Be,j.clearBufferiv(j.COLOR,0,b))}else ne|=j.COLOR_BUFFER_BIT}O&&(ne|=j.DEPTH_BUFFER_BIT),X&&(ne|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Le.dispose(),ct.dispose(),Ye.dispose(),A.dispose(),te.dispose(),pe.dispose(),mt.dispose(),W.dispose(),He.dispose(),se.dispose(),se.removeEventListener("sessionstart",Oi),se.removeEventListener("sessionend",ci),$n.stop()};function fe(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),$=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),$=!1;const w=wt.autoReset,O=Ue.enabled,X=Ue.autoUpdate,ne=Ue.needsUpdate,Y=Ue.type;be(),wt.autoReset=w,Ue.enabled=O,Ue.autoUpdate=X,Ue.needsUpdate=ne,Ue.type=Y}function Pe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function it(w){const O=w.target;O.removeEventListener("dispose",it),Dt(O)}function Dt(w){jt(w),Ye.remove(w)}function jt(w){const O=Ye.get(w).programs;O!==void 0&&(O.forEach(function(X){He.releaseProgram(X)}),w.isShaderMaterial&&He.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,X,ne,Y,Me){O===null&&(O=Et);const Se=Y.isMesh&&Y.matrixWorld.determinant()<0,Ve=ms(w,O,X,ne,Y);Ke.setMaterial(ne,Se);let Be=X.index,rt=1;if(ne.wireframe===!0){if(Be=ge.getWireframeAttribute(X),Be===void 0)return;rt=2}const at=X.drawRange,je=X.attributes.position;let Mt=at.start*rt,Rt=(at.start+at.count)*rt;Me!==null&&(Mt=Math.max(Mt,Me.start*rt),Rt=Math.min(Rt,(Me.start+Me.count)*rt)),Be!==null?(Mt=Math.max(Mt,0),Rt=Math.min(Rt,Be.count)):je!=null&&(Mt=Math.max(Mt,0),Rt=Math.min(Rt,je.count));const yt=Rt-Mt;if(yt<0||yt===1/0)return;mt.setup(Y,ne,Ve,X,Be);let mn,ft=ke;if(Be!==null&&(mn=me.get(Be),ft=dt,ft.setIndex(mn)),Y.isMesh)ne.wireframe===!0?(Ke.setLineWidth(ne.wireframeLinewidth*Pt()),ft.setMode(j.LINES)):ft.setMode(j.TRIANGLES);else if(Y.isLine){let qe=ne.linewidth;qe===void 0&&(qe=1),Ke.setLineWidth(qe*Pt()),Y.isLineSegments?ft.setMode(j.LINES):Y.isLineLoop?ft.setMode(j.LINE_LOOP):ft.setMode(j.LINE_STRIP)}else Y.isPoints?ft.setMode(j.POINTS):Y.isSprite&&ft.setMode(j.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ft.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))ft.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const qe=Y._multiDrawStarts,fi=Y._multiDrawCounts,bt=Y._multiDrawCount,gn=Be?me.get(Be).bytesPerElement:1,hi=Ye.get(ne).currentProgram.getUniforms();for(let en=0;en<bt;en++)hi.setValue(j,"_gl_DrawID",en),ft.render(qe[en]/gn,fi[en])}else if(Y.isInstancedMesh)ft.renderInstances(Mt,yt,Y.count);else if(X.isInstancedBufferGeometry){const qe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,fi=Math.min(X.instanceCount,qe);ft.renderInstances(Mt,yt,fi)}else ft.render(Mt,yt)};function _t(w,O,X){w.transparent===!0&&w.side===er&&w.forceSinglePass===!1?(w.side=Bn,w.needsUpdate=!0,or(w,O,X),w.side=rr,w.needsUpdate=!0,or(w,O,X),w.side=er):or(w,O,X)}this.compile=function(w,O,X=null){X===null&&(X=w),x=ct.get(X),x.init(O),N.push(x),X.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),w!==X&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(x.pushLight(Y),Y.castShadow&&x.pushShadow(Y))}),x.setupLights();const ne=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Me=Y.material;if(Me)if(Array.isArray(Me))for(let Se=0;Se<Me.length;Se++){const Ve=Me[Se];_t(Ve,X,Y),ne.add(Ve)}else _t(Me,X,Y),ne.add(Me)}),N.pop(),x=null,ne},this.compileAsync=function(w,O,X=null){const ne=this.compile(w,O,X);return new Promise(Y=>{function Me(){if(ne.forEach(function(Se){Ye.get(Se).currentProgram.isReady()&&ne.delete(Se)}),ne.size===0){Y(w);return}setTimeout(Me,10)}ut.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let $t=null;function on(w){$t&&$t(w)}function Oi(){$n.stop()}function ci(){$n.start()}const $n=new Xg;$n.setAnimationLoop(on),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(w){$t=w,se.setAnimationLoop(w),w===null?$n.stop():$n.start()},se.addEventListener("sessionstart",Oi),se.addEventListener("sessionend",ci),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,O,z),x=ct.get(w,N.length),x.init(O),N.push(x),Te.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ee.setFromProjectionMatrix(Te),we=this.localClippingEnabled,he=ye.init(this.clippingPlanes,we),y=Le.get(w,U.length),y.init(),U.push(y),se.enabled===!0&&se.isPresenting===!0){const Me=R.xr.getDepthSensingMesh();Me!==null&&qn(Me,O,-1/0,R.sortObjects)}qn(w,O,0,R.sortObjects),y.finish(),R.sortObjects===!0&&y.sort(de,le),gt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,gt&&We.addToRenderList(y,w),this.info.render.frame++,he===!0&&ye.beginShadows();const X=x.state.shadowsArray;Ue.render(X,w,O),he===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=y.opaque,Y=y.transmissive;if(x.setupLights(),O.isArrayCamera){const Me=O.cameras;if(Y.length>0)for(let Se=0,Ve=Me.length;Se<Ve;Se++){const Be=Me[Se];ui(ne,Y,w,Be)}gt&&We.render(w);for(let Se=0,Ve=Me.length;Se<Ve;Se++){const Be=Me[Se];Ci(y,w,Be,Be.viewport)}}else Y.length>0&&ui(ne,Y,w,O),gt&&We.render(w),Ci(y,w,O);z!==null&&(D.updateMultisampleRenderTarget(z),D.updateRenderTargetMipmap(z)),w.isScene===!0&&w.onAfterRender(R,w,O),mt.resetDefaultState(),P=-1,C=null,N.pop(),N.length>0?(x=N[N.length-1],he===!0&&ye.setGlobalState(R.clippingPlanes,x.state.camera)):x=null,U.pop(),U.length>0?y=U[U.length-1]:y=null};function qn(w,O,X,ne){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)x.pushLight(w),w.castShadow&&x.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ee.intersectsSprite(w)){ne&&Ze.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Te);const Se=pe.update(w),Ve=w.material;Ve.visible&&y.push(w,Se,Ve,X,Ze.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ee.intersectsObject(w))){const Se=pe.update(w),Ve=w.material;if(ne&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ze.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ze.copy(Se.boundingSphere.center)),Ze.applyMatrix4(w.matrixWorld).applyMatrix4(Te)),Array.isArray(Ve)){const Be=Se.groups;for(let rt=0,at=Be.length;rt<at;rt++){const je=Be[rt],Mt=Ve[je.materialIndex];Mt&&Mt.visible&&y.push(w,Se,Mt,X,Ze.z,je)}}else Ve.visible&&y.push(w,Se,Ve,X,Ze.z,null)}}const Me=w.children;for(let Se=0,Ve=Me.length;Se<Ve;Se++)qn(Me[Se],O,X,ne)}function Ci(w,O,X,ne){const Y=w.opaque,Me=w.transmissive,Se=w.transparent;x.setupLightsView(X),he===!0&&ye.setGlobalState(R.clippingPlanes,X),ne&&Ke.viewport(k.copy(ne)),Y.length>0&&di(Y,O,X),Me.length>0&&di(Me,O,X),Se.length>0&&di(Se,O,X),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function ui(w,O,X,ne){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ne.id]===void 0&&(x.state.transmissionRenderTarget[ne.id]=new us(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?so:sr,minFilter:ls,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const Me=x.state.transmissionRenderTarget[ne.id],Se=ne.viewport||k;Me.setSize(Se.z,Se.w);const Ve=R.getRenderTarget();R.setRenderTarget(Me),R.getClearColor(ce),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),gt&&We.render(X);const Be=R.toneMapping;R.toneMapping=Fr;const rt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),x.setupLightsView(ne),he===!0&&ye.setGlobalState(R.clippingPlanes,ne),di(w,X,ne),D.updateMultisampleRenderTarget(Me),D.updateRenderTargetMipmap(Me),ut.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let je=0,Mt=O.length;je<Mt;je++){const Rt=O[je],yt=Rt.object,mn=Rt.geometry,ft=Rt.material,qe=Rt.group;if(ft.side===er&&yt.layers.test(ne.layers)){const fi=ft.side;ft.side=Bn,ft.needsUpdate=!0,hs(yt,X,ne,mn,ft,qe),ft.side=fi,ft.needsUpdate=!0,at=!0}}at===!0&&(D.updateMultisampleRenderTarget(Me),D.updateRenderTargetMipmap(Me))}R.setRenderTarget(Ve),R.setClearColor(ce,oe),rt!==void 0&&(ne.viewport=rt),R.toneMapping=Be}function di(w,O,X){const ne=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Me=w.length;Y<Me;Y++){const Se=w[Y],Ve=Se.object,Be=Se.geometry,rt=ne===null?Se.material:ne,at=Se.group;Ve.layers.test(X.layers)&&hs(Ve,O,X,Be,rt,at)}}function hs(w,O,X,ne,Y,Me){w.onBeforeRender(R,O,X,ne,Y,Me),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(R,O,X,ne,w,Me),Y.transparent===!0&&Y.side===er&&Y.forceSinglePass===!1?(Y.side=Bn,Y.needsUpdate=!0,R.renderBufferDirect(X,O,ne,Y,w,Me),Y.side=rr,Y.needsUpdate=!0,R.renderBufferDirect(X,O,ne,Y,w,Me),Y.side=er):R.renderBufferDirect(X,O,ne,Y,w,Me),w.onAfterRender(R,O,X,ne,Y,Me)}function or(w,O,X){O.isScene!==!0&&(O=Et);const ne=Ye.get(w),Y=x.state.lights,Me=x.state.shadowsArray,Se=Y.state.version,Ve=He.getParameters(w,Y.state,Me,O,X),Be=He.getProgramCacheKey(Ve);let rt=ne.programs;ne.environment=w.isMeshStandardMaterial?O.environment:null,ne.fog=O.fog,ne.envMap=(w.isMeshStandardMaterial?te:A).get(w.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,rt===void 0&&(w.addEventListener("dispose",it),rt=new Map,ne.programs=rt);let at=rt.get(Be);if(at!==void 0){if(ne.currentProgram===at&&ne.lightsStateVersion===Se)return Kn(w,Ve),at}else Ve.uniforms=He.getUniforms(w),w.onBeforeCompile(Ve,R),at=He.acquireProgram(Ve,Be),rt.set(Be,at),ne.uniforms=Ve.uniforms;const je=ne.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(je.clippingPlanes=ye.uniform),Kn(w,Ve),ne.needsLights=ma(w),ne.lightsStateVersion=Se,ne.needsLights&&(je.ambientLightColor.value=Y.state.ambient,je.lightProbe.value=Y.state.probe,je.directionalLights.value=Y.state.directional,je.directionalLightShadows.value=Y.state.directionalShadow,je.spotLights.value=Y.state.spot,je.spotLightShadows.value=Y.state.spotShadow,je.rectAreaLights.value=Y.state.rectArea,je.ltc_1.value=Y.state.rectAreaLTC1,je.ltc_2.value=Y.state.rectAreaLTC2,je.pointLights.value=Y.state.point,je.pointLightShadows.value=Y.state.pointShadow,je.hemisphereLights.value=Y.state.hemi,je.directionalShadowMap.value=Y.state.directionalShadowMap,je.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,je.spotShadowMap.value=Y.state.spotShadowMap,je.spotLightMatrix.value=Y.state.spotLightMatrix,je.spotLightMap.value=Y.state.spotLightMap,je.pointShadowMap.value=Y.state.pointShadowMap,je.pointShadowMatrix.value=Y.state.pointShadowMatrix),ne.currentProgram=at,ne.uniformsList=null,at}function ps(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=zl.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Kn(w,O){const X=Ye.get(w);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function ms(w,O,X,ne,Y){O.isScene!==!0&&(O=Et),D.resetTextureUnits();const Me=O.fog,Se=ne.isMeshStandardMaterial?O.environment:null,Ve=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ha,Be=(ne.isMeshStandardMaterial?te:A).get(ne.envMap||Se),rt=ne.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,at=!!X.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),je=!!X.morphAttributes.position,Mt=!!X.morphAttributes.normal,Rt=!!X.morphAttributes.color;let yt=Fr;ne.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(yt=R.toneMapping);const mn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ft=mn!==void 0?mn.length:0,qe=Ye.get(ne),fi=x.state.lights;if(he===!0&&(we===!0||w!==C)){const Tn=w===C&&ne.id===P;ye.setState(ne,w,Tn)}let bt=!1;ne.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==fi.state.version||qe.outputColorSpace!==Ve||Y.isBatchedMesh&&qe.batching===!1||!Y.isBatchedMesh&&qe.batching===!0||Y.isBatchedMesh&&qe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&qe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&qe.instancing===!1||!Y.isInstancedMesh&&qe.instancing===!0||Y.isSkinnedMesh&&qe.skinning===!1||!Y.isSkinnedMesh&&qe.skinning===!0||Y.isInstancedMesh&&qe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&qe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&qe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&qe.instancingMorph===!1&&Y.morphTexture!==null||qe.envMap!==Be||ne.fog===!0&&qe.fog!==Me||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ye.numPlanes||qe.numIntersection!==ye.numIntersection)||qe.vertexAlphas!==rt||qe.vertexTangents!==at||qe.morphTargets!==je||qe.morphNormals!==Mt||qe.morphColors!==Rt||qe.toneMapping!==yt||qe.morphTargetsCount!==ft)&&(bt=!0):(bt=!0,qe.__version=ne.version);let gn=qe.currentProgram;bt===!0&&(gn=or(ne,O,Y));let hi=!1,en=!1,Ri=!1;const Ut=gn.getUniforms(),Zn=qe.uniforms;if(Ke.useProgram(gn.program)&&(hi=!0,en=!0,Ri=!0),ne.id!==P&&(P=ne.id,en=!0),hi||C!==w){Ke.buffers.depth.getReversed()?(xe.copy(w.projectionMatrix),Av(xe),bv(xe),Ut.setValue(j,"projectionMatrix",xe)):Ut.setValue(j,"projectionMatrix",w.projectionMatrix),Ut.setValue(j,"viewMatrix",w.matrixWorldInverse);const Qn=Ut.map.cameraPosition;Qn!==void 0&&Qn.setValue(j,Ne.setFromMatrixPosition(w.matrixWorld)),lt.logarithmicDepthBuffer&&Ut.setValue(j,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Ut.setValue(j,"isOrthographic",w.isOrthographicCamera===!0),C!==w&&(C=w,en=!0,Ri=!0)}if(Y.isSkinnedMesh){Ut.setOptional(j,Y,"bindMatrix"),Ut.setOptional(j,Y,"bindMatrixInverse");const Tn=Y.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ut.setValue(j,"boneTexture",Tn.boneTexture,D))}Y.isBatchedMesh&&(Ut.setOptional(j,Y,"batchingTexture"),Ut.setValue(j,"batchingTexture",Y._matricesTexture,D),Ut.setOptional(j,Y,"batchingIdTexture"),Ut.setValue(j,"batchingIdTexture",Y._indirectTexture,D),Ut.setOptional(j,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ut.setValue(j,"batchingColorTexture",Y._colorsTexture,D));const Bi=X.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&Qe.update(Y,X,gn),(en||qe.receiveShadow!==Y.receiveShadow)&&(qe.receiveShadow=Y.receiveShadow,Ut.setValue(j,"receiveShadow",Y.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Zn.envMap.value=Be,Zn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&O.environment!==null&&(Zn.envMapIntensity.value=O.environmentIntensity),en&&(Ut.setValue(j,"toneMappingExposure",R.toneMappingExposure),qe.needsLights&&Or(Zn,Ri),Me&&ne.fog===!0&&Re.refreshFogUniforms(Zn,Me),Re.refreshMaterialUniforms(Zn,ne,V,ue,x.state.transmissionRenderTarget[w.id]),zl.upload(j,ps(qe),Zn,D)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(zl.upload(j,ps(qe),Zn,D),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Ut.setValue(j,"center",Y.center),Ut.setValue(j,"modelViewMatrix",Y.modelViewMatrix),Ut.setValue(j,"normalMatrix",Y.normalMatrix),Ut.setValue(j,"modelMatrix",Y.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const Tn=ne.uniformsGroups;for(let Qn=0,Rn=Tn.length;Qn<Rn;Qn++){const co=Tn[Qn];W.update(co,gn),W.bind(co,gn)}}return gn}function Or(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function ma(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(w,O,X){Ye.get(w.texture).__webglTexture=O,Ye.get(w.depthTexture).__webglTexture=X;const ne=Ye.get(w);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=X===void 0,ne.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){const X=Ye.get(w);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,X=0){z=w,B=O,L=X;let ne=!0,Y=null,Me=!1,Se=!1;if(w){const Be=Ye.get(w);if(Be.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(j.FRAMEBUFFER,null),ne=!1;else if(Be.__webglFramebuffer===void 0)D.setupRenderTarget(w);else if(Be.__hasExternalTextures)D.rebindTextures(w,Ye.get(w.texture).__webglTexture,Ye.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const je=w.depthTexture;if(Be.__boundDepthTexture!==je){if(je!==null&&Ye.has(je)&&(w.width!==je.image.width||w.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(w)}}const rt=w.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Se=!0);const at=Ye.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(at[O])?Y=at[O][X]:Y=at[O],Me=!0):w.samples>0&&D.useMultisampledRTT(w)===!1?Y=Ye.get(w).__webglMultisampledFramebuffer:Array.isArray(at)?Y=at[X]:Y=at,k.copy(w.viewport),K.copy(w.scissor),q=w.scissorTest}else k.copy(F).multiplyScalar(V).floor(),K.copy(ie).multiplyScalar(V).floor(),q=Ie;if(Ke.bindFramebuffer(j.FRAMEBUFFER,Y)&&ne&&Ke.drawBuffers(w,Y),Ke.viewport(k),Ke.scissor(K),Ke.setScissorTest(q),Me){const Be=Ye.get(w.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+O,Be.__webglTexture,X)}else if(Se){const Be=Ye.get(w.texture),rt=O||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,Be.__webglTexture,X||0,rt)}P=-1},this.readRenderTargetPixels=function(w,O,X,ne,Y,Me,Se){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ve=Ve[Se]),Ve){Ke.bindFramebuffer(j.FRAMEBUFFER,Ve);try{const Be=w.texture,rt=Be.format,at=Be.type;if(!lt.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-ne&&X>=0&&X<=w.height-Y&&j.readPixels(O,X,ne,Y,nt.convert(rt),nt.convert(at),Me)}finally{const Be=z!==null?Ye.get(z).__webglFramebuffer:null;Ke.bindFramebuffer(j.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(w,O,X,ne,Y,Me,Se){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Ve=Ve[Se]),Ve){const Be=w.texture,rt=Be.format,at=Be.type;if(!lt.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-ne&&X>=0&&X<=w.height-Y){Ke.bindFramebuffer(j.FRAMEBUFFER,Ve);const je=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,je),j.bufferData(j.PIXEL_PACK_BUFFER,Me.byteLength,j.STREAM_READ),j.readPixels(O,X,ne,Y,nt.convert(rt),nt.convert(at),0);const Mt=z!==null?Ye.get(z).__webglFramebuffer:null;Ke.bindFramebuffer(j.FRAMEBUFFER,Mt);const Rt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Tv(j,Rt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,je),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Me),j.deleteBuffer(je),j.deleteSync(Rt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,X=0){w.isTexture!==!0&&(to("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);const ne=Math.pow(2,-X),Y=Math.floor(w.image.width*ne),Me=Math.floor(w.image.height*ne),Se=O!==null?O.x:0,Ve=O!==null?O.y:0;D.setTexture2D(w,0),j.copyTexSubImage2D(j.TEXTURE_2D,X,0,0,Se,Ve,Y,Me),Ke.unbindTexture()},this.copyTextureToTexture=function(w,O,X=null,ne=null,Y=0){w.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,w=arguments[1],O=arguments[2],Y=arguments[3]||0,X=null);let Me,Se,Ve,Be,rt,at,je,Mt,Rt;const yt=w.isCompressedTexture?w.mipmaps[Y]:w.image;X!==null?(Me=X.max.x-X.min.x,Se=X.max.y-X.min.y,Ve=X.isBox3?X.max.z-X.min.z:1,Be=X.min.x,rt=X.min.y,at=X.isBox3?X.min.z:0):(Me=yt.width,Se=yt.height,Ve=yt.depth||1,Be=0,rt=0,at=0),ne!==null?(je=ne.x,Mt=ne.y,Rt=ne.z):(je=0,Mt=0,Rt=0);const mn=nt.convert(O.format),ft=nt.convert(O.type);let qe;O.isData3DTexture?(D.setTexture3D(O,0),qe=j.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(D.setTexture2DArray(O,0),qe=j.TEXTURE_2D_ARRAY):(D.setTexture2D(O,0),qe=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,O.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,O.unpackAlignment);const fi=j.getParameter(j.UNPACK_ROW_LENGTH),bt=j.getParameter(j.UNPACK_IMAGE_HEIGHT),gn=j.getParameter(j.UNPACK_SKIP_PIXELS),hi=j.getParameter(j.UNPACK_SKIP_ROWS),en=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,yt.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,yt.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Be),j.pixelStorei(j.UNPACK_SKIP_ROWS,rt),j.pixelStorei(j.UNPACK_SKIP_IMAGES,at);const Ri=w.isDataArrayTexture||w.isData3DTexture,Ut=O.isDataArrayTexture||O.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Zn=Ye.get(w),Bi=Ye.get(O),Tn=Ye.get(Zn.__renderTarget),Qn=Ye.get(Bi.__renderTarget);Ke.bindFramebuffer(j.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Ke.bindFramebuffer(j.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let Rn=0;Rn<Ve;Rn++)Ri&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ye.get(w).__webglTexture,Y,at+Rn),w.isDepthTexture?(Ut&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ye.get(O).__webglTexture,Y,Rt+Rn),j.blitFramebuffer(Be,rt,Me,Se,je,Mt,Me,Se,j.DEPTH_BUFFER_BIT,j.NEAREST)):Ut?j.copyTexSubImage3D(qe,Y,je,Mt,Rt+Rn,Be,rt,Me,Se):j.copyTexSubImage2D(qe,Y,je,Mt,Rt+Rn,Be,rt,Me,Se);Ke.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Ut?w.isDataTexture||w.isData3DTexture?j.texSubImage3D(qe,Y,je,Mt,Rt,Me,Se,Ve,mn,ft,yt.data):O.isCompressedArrayTexture?j.compressedTexSubImage3D(qe,Y,je,Mt,Rt,Me,Se,Ve,mn,yt.data):j.texSubImage3D(qe,Y,je,Mt,Rt,Me,Se,Ve,mn,ft,yt):w.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Y,je,Mt,Me,Se,mn,ft,yt.data):w.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Y,je,Mt,yt.width,yt.height,mn,yt.data):j.texSubImage2D(j.TEXTURE_2D,Y,je,Mt,Me,Se,mn,ft,yt);j.pixelStorei(j.UNPACK_ROW_LENGTH,fi),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,bt),j.pixelStorei(j.UNPACK_SKIP_PIXELS,gn),j.pixelStorei(j.UNPACK_SKIP_ROWS,hi),j.pixelStorei(j.UNPACK_SKIP_IMAGES,en),Y===0&&O.generateMipmaps&&j.generateMipmap(qe),Ke.unbindTexture()},this.copyTextureToTexture3D=function(w,O,X=null,ne=null,Y=0){return w.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,ne=arguments[1]||null,w=arguments[2],O=arguments[3],Y=arguments[4]||0),to('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,X,ne,Y)},this.initRenderTarget=function(w){Ye.get(w).__webglFramebuffer===void 0&&D.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?D.setTextureCube(w,0):w.isData3DTexture?D.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?D.setTexture2DArray(w,0):D.setTexture2D(w,0),Ke.unbindTexture()},this.resetState=function(){B=0,L=0,z=null,Ke.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}class kE extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ei extends ar{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h};const m=this;o=Math.floor(o),l=Math.floor(l);const _=[],g=[],v=[],S=[];let T=0;const b=[],y=r/2;let x=0;U(),u===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(_),this.setAttribute("position",new Yn(g,3)),this.setAttribute("normal",new Yn(v,3)),this.setAttribute("uv",new Yn(S,2));function U(){const R=new Q,$=new Q;let B=0;const L=(t-e)/r;for(let z=0;z<=l;z++){const P=[],C=z/l,k=C*(t-e)+e;for(let K=0;K<=o;K++){const q=K/o,ce=q*h+d,oe=Math.sin(ce),ae=Math.cos(ce);$.x=k*oe,$.y=-C*r+y,$.z=k*ae,g.push($.x,$.y,$.z),R.set(oe,L,ae).normalize(),v.push(R.x,R.y,R.z),S.push(q,1-C),P.push(T++)}b.push(P)}for(let z=0;z<o;z++)for(let P=0;P<l;P++){const C=b[P][z],k=b[P+1][z],K=b[P+1][z+1],q=b[P][z+1];(e>0||P!==0)&&(_.push(C,k,q),B+=3),(t>0||P!==l-1)&&(_.push(k,K,q),B+=3)}m.addGroup(x,B,0),x+=B}function N(R){const $=T,B=new ot,L=new Q;let z=0;const P=R===!0?e:t,C=R===!0?1:-1;for(let K=1;K<=o;K++)g.push(0,y*C,0),v.push(0,C,0),S.push(.5,.5),T++;const k=T;for(let K=0;K<=o;K++){const ce=K/o*h+d,oe=Math.cos(ce),ae=Math.sin(ce);L.x=P*ae,L.y=y*C,L.z=P*oe,g.push(L.x,L.y,L.z),v.push(0,C,0),B.x=oe*.5+.5,B.y=ae*.5*C+.5,S.push(B.x,B.y),T++}for(let K=0;K<o;K++){const q=$+K,ce=k+K;R===!0?_.push(ce,ce+1,q):_.push(ce+1,ce,q),z+=3}m.addGroup(x,z,R===!0?1:2),x+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class io extends Ei{constructor(e=1,t=1,r=32,o=1,l=!1,u=0,d=Math.PI*2){super(0,e,t,r,o,l,u,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:u,thetaLength:d}}static fromJSON(e){return new io(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class as extends ar{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l},r=Math.floor(r),o=Math.floor(o);const u=[],d=[],h=[],m=[],_=new Q,g=new Q,v=new Q;for(let S=0;S<=r;S++)for(let T=0;T<=o;T++){const b=T/o*l,y=S/r*Math.PI*2;g.x=(e+t*Math.cos(y))*Math.cos(b),g.y=(e+t*Math.cos(y))*Math.sin(b),g.z=t*Math.sin(y),d.push(g.x,g.y,g.z),_.x=e*Math.cos(b),_.y=e*Math.sin(b),v.subVectors(g,_).normalize(),h.push(v.x,v.y,v.z),m.push(T/o),m.push(S/r)}for(let S=1;S<=r;S++)for(let T=1;T<=o;T++){const b=(o+1)*S+T-1,y=(o+1)*(S-1)+T-1,x=(o+1)*(S-1)+T,U=(o+1)*S+T;u.push(b,y,U),u.push(y,x,U)}this.setIndex(u),this.setAttribute("position",new Yn(d,3)),this.setAttribute("normal",new Yn(h,3)),this.setAttribute("uv",new Yn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Qt extends lo{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ug,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class OE extends Qt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class vf extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class BE extends vf{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ud=new Wt,tg=new Q,ng=new Q;class zE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _f,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;tg.setFromMatrixPosition(e.matrixWorld),t.position.copy(tg),ng.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ng),t.updateMatrixWorld(),ud.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ud),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(ud)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class HE extends zE{constructor(){super(new Yg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ig extends vf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new HE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class VE extends vf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const rg=new Wt;class GE{constructor(e,t,r=0,o=1/0){this.ray=new mf(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new gf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rg),this}intersectObject(e,t=!0,r=[]){return Jd(e,this,r,t),r.sort(sg),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)Jd(e[o],this,r,t);return r.sort(sg),r}}function sg(s,e){return s.distance-e.distance}function Jd(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const l=s.children;for(let u=0,d=l.length;u<d;u++)Jd(l[u],e,t,!0)}}class ag{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(wn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class WE extends fs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:of}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=of);const og={type:"change"},yf={type:"start"},Jg={type:"end"},Ll=new mf,lg=new Lr,jE=Math.cos(70*Ev.DEG2RAD),rn=new Q,kn=2*Math.PI,It={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dd=1e-6;class XE extends WE{constructor(e,t=null){super(e,t),this.state=It.NONE,this.enabled=!0,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ta.ROTATE,MIDDLE:ta.DOLLY,RIGHT:ta.PAN},this.touches={ONE:Js.ROTATE,TWO:Js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new ds,this._lastTargetPosition=new Q,this._quat=new ds().setFromUnitVectors(e.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ag,this._sphericalDelta=new ag,this._scale=1,this._panOffset=new Q,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new Q,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$E.bind(this),this._onPointerDown=YE.bind(this),this._onPointerUp=qE.bind(this),this._onContextMenu=nw.bind(this),this._onMouseWheel=QE.bind(this),this._onKeyDown=JE.bind(this),this._onTouchStart=ew.bind(this),this._onTouchMove=tw.bind(this),this._onMouseDown=KE.bind(this),this._onMouseMove=ZE.bind(this),this._interceptControlDown=iw.bind(this),this._interceptControlUp=rw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(og),this.update(),this.state=It.NONE}update(e=null){const t=this.object.position;rn.copy(t).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===It.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=kn:r>Math.PI&&(r-=kn),o<-Math.PI?o+=kn:o>Math.PI&&(o-=kn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=rn.length();u=this._clampDistance(d*this._scale);const h=d-u;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new Q(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const m=new Q(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),u=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Ll.origin.copy(this.object.position),Ll.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ll.direction))<jE?this.object.lookAt(this.target):(lg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ll.intersectPlane(lg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>dd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dd||this._lastTargetPosition.distanceToSquared(this.target)>dd?(this.dispatchEvent(og),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?kn/60*this.autoRotateSpeed*e:kn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){rn.setFromMatrixColumn(t,0),rn.multiplyScalar(-e),this._panOffset.add(rn)}_panUp(e,t){this.screenSpacePanning===!0?rn.setFromMatrixColumn(t,1):(rn.setFromMatrixColumn(t,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(e),this._panOffset.add(rn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;rn.copy(o).sub(this.target);let l=rn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ot,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function YE(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function $E(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function qE(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jg),this.state=It.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function KE(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ta.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=It.DOLLY;break;case ta.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}break;case ta.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(yf)}function ZE(s){switch(this.state){case It.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case It.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case It.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function QE(s){this.enabled===!1||this.enableZoom===!1||this.state!==It.NONE||(s.preventDefault(),this.dispatchEvent(yf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Jg))}function JE(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function ew(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Js.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=It.TOUCH_ROTATE;break;case Js.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=It.TOUCH_PAN;break;default:this.state=It.NONE}break;case 2:switch(this.touches.TWO){case Js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=It.TOUCH_DOLLY_PAN;break;case Js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=It.TOUCH_DOLLY_ROTATE;break;default:this.state=It.NONE}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(yf)}function tw(s){switch(this._trackPointer(s),this.state){case It.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case It.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case It.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case It.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=It.NONE}}function nw(s){this.enabled!==!1&&s.preventDefault()}function iw(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function rw(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const jl=16,cg=[{x:0,y:.23,z:0,rotX:.02,rotZ:-.02,phase:0},{x:-.34,y:.23,z:.22,rotX:-.03,rotZ:.04,phase:.4},{x:.35,y:.23,z:.2,rotX:.04,rotZ:.02,phase:.8},{x:-.28,y:.23,z:-.3,rotX:-.02,rotZ:-.03,phase:1.2},{x:.3,y:.23,z:-.28,rotX:.03,rotZ:-.04,phase:1.6},{x:-.18,y:.31,z:.14,rotX:.06,rotZ:-.05,phase:2},{x:.2,y:.31,z:.1,rotX:-.05,rotZ:.06,phase:2.4},{x:-.14,y:.31,z:-.2,rotX:.04,rotZ:.05,phase:2.8},{x:.18,y:.31,z:-.18,rotX:-.06,rotZ:-.04,phase:3.2},{x:.02,y:.4,z:.02,rotX:-.04,rotZ:.05,phase:3.6},{x:-.26,y:.42,z:-.04,rotX:.09,rotZ:-.08,phase:4},{x:.26,y:.42,z:-.02,rotX:-.08,rotZ:.07,phase:4.4},{x:0,y:.43,z:.26,rotX:.1,rotZ:.03,phase:4.8},{x:-.14,y:.52,z:-.1,rotX:-.07,rotZ:-.08,phase:5.2},{x:.16,y:.53,z:.08,rotX:.08,rotZ:.09,phase:5.6},{x:0,y:.62,z:0,rotX:.02,rotZ:-.02,phase:6}],Ja={"on-track":12120683,caution:16767053,over:16739146},ug=new Q(3.6,3.05,5.1),dg=new Q(0,.78,0);function sw(s){const e=Math.max(0,Math.min(100,Number.isFinite(s)?s:0));return e<=0?0:Math.min(jl,Math.max(1,Math.round(e/100*jl)))}function aw(s,e={}){const t=new FE({canvas:s,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=Sg,t.toneMapping=Eg,t.toneMappingExposure=1.06;const r=new kE,o=Math.max(s.clientWidth||320,1),l=Math.max(s.clientHeight||280,1);t.setSize(o,l,!1);const u=new li(38,o/l,.1,40);u.position.copy(ug);const d=new XE(u,s);d.target.copy(dg),d.enableDamping=!0,d.dampingFactor=.08,d.enablePan=!1,d.minDistance=4,d.maxDistance=9.2,d.minPolarAngle=Math.PI*.18,d.maxPolarAngle=Math.PI*.46,d.update();const h=new VE(16775662,.85);r.add(h);const m=new BE(16776695,15063748,.7);r.add(m);const _=new ig(16774885,1.45);_.position.set(4.5,7.2,5),_.castShadow=!0,_.shadow.mapSize.set(1024,1024),_.shadow.camera.near=1.5,_.shadow.camera.far=18,_.shadow.camera.left=-4,_.shadow.camera.right=4,_.shadow.camera.top=4,_.shadow.camera.bottom=-4,_.shadow.bias=-5e-4,r.add(_);const g=new ig(13096959,.65);g.position.set(-4.5,4,-3.5),r.add(g);const v=new ai;r.add(v);const S=new Qt({color:15853783,roughness:.82,metalness:.04}),T=new vt(new En(6.2,.24,4.2),S);T.position.set(0,-.12,0),T.receiveShadow=!0,v.add(T);const b=new Qt({color:1579035,roughness:.7,metalness:.05}),y=new vt(new En(5.32,.036,3.36),b);y.position.set(0,.018,0),y.receiveShadow=!0,v.add(y);const x=new Qt({color:16513265,roughness:.88,metalness:.02}),U=new vt(new En(5.2,.045,3.24),x);U.position.set(0,.024,0),U.receiveShadow=!0,v.add(U);const N=new ai;N.position.set(-1.68,.046,-.45),N.rotation.y=.22,v.add(N);const R=new Qt({color:16645110,roughness:.9}),$=new vt(new En(1.08,.13,1.42),R);$.position.set(.02,.085,0),$.castShadow=!0,$.receiveShadow=!0,N.add($);const B=new Qt({color:16767053,roughness:.55,metalness:.05}),L=new vt(new En(1.14,.036,1.48),B);L.position.set(0,.165,0),L.castShadow=!0,L.receiveShadow=!0,N.add(L);const z=new vt(new En(1.14,.036,1.48),B);z.position.set(0,.018,0),z.receiveShadow=!0,N.add(z);const P=new Qt({color:1579035,roughness:.65}),C=new vt(new En(.11,.185,1.49),P);C.position.set(-.54,.092,0),C.castShadow=!0,N.add(C);const k=new Qt({color:16739146,roughness:.6}),K=new vt(new En(.11,.018,.34),k);K.position.set(.18,.186,.68),N.add(K);const q=new ai;q.position.set(-1.38,.102,.88),q.rotation.y=-.36,v.add(q);const ce=new Qt({color:3890175,roughness:.45,metalness:.1}),oe=new vt(new Ei(.055,.055,1.24,6),ce);oe.rotation.z=Math.PI/2,oe.castShadow=!0,q.add(oe);const ae=new Qt({color:15067115,roughness:.3,metalness:.75}),ue=new vt(new Ei(.058,.058,.12,16),ae);ue.rotation.z=Math.PI/2,ue.position.x=-.68,q.add(ue);const V=new Qt({color:16739146,roughness:.7}),de=new vt(new Ei(.054,.054,.11,16),V);de.rotation.z=Math.PI/2,de.position.x=-.79,q.add(de);const le=new Qt({color:15979957,roughness:.75}),F=new vt(new io(.055,.18,6),le);F.rotation.z=-Math.PI/2,F.position.x=.71,F.castShadow=!0,q.add(F);const ie=new Qt({color:1579035,roughness:.5}),Ie=new vt(new io(.02,.065,6),ie);Ie.rotation.z=-Math.PI/2,Ie.position.x=.8,q.add(Ie);const ee=new ai;ee.position.set(1.74,.046,-.52),ee.rotation.y=-.18,v.add(ee);const he=new Qt({color:12120683,roughness:.75}),we=new vt(new En(.76,.085,.76),he);we.position.y=.042,we.castShadow=!0,we.receiveShadow=!0,ee.add(we);const xe=new vt(new En(.46,.014,.06),P);xe.position.set(-.04,.088,-.12),ee.add(xe);const Te=new ai;Te.position.set(.18,.046,.06),r.add(Te);const Ne=[],Ze=new Qt({color:1579035,roughness:.45,metalness:.25}),Et=new vt(new Ei(.92,.98,.14,40),Ze);Et.position.y=.07,Et.castShadow=!0,Et.receiveShadow=!0,Te.add(Et),Ne.push(Et);const gt=new Qt({color:16096779,roughness:.3,metalness:.7,emissive:7877903,emissiveIntensity:.08}),Pt=new vt(new Ei(.84,.87,.05,40),gt);Pt.position.y=.155,Pt.receiveShadow=!0,Te.add(Pt);const j=new OE({color:15267071,roughness:.12,metalness:.08,clearcoat:1,clearcoatRoughness:.1,transparent:!0,opacity:.26,depthWrite:!1,side:rr}),Jt=new vt(new Ei(.84,.84,1.56,40,1,!0),j);Jt.position.y=.96,Te.add(Jt),Ne.push(Jt);const ut=new vt(new as(.835,.048,16,44),Ze);ut.rotation.x=Math.PI/2,ut.position.y=1.74,ut.castShadow=!0,Te.add(ut);const lt=new ai;lt.position.y=1.81,Te.add(lt);const Ke=new Qt({color:16767053,roughness:.34,metalness:.55,emissive:14251782,emissiveIntensity:.1}),wt=new vt(new Ei(.75,.78,.14,36),Ke);wt.castShadow=!0,lt.add(wt),Ne.push(wt);const Ye=new vt(new En(.44,.032,.08),Ze);Ye.position.y=.075,lt.add(Ye);const D=new ai;D.position.y=1.98,D.visible=!1,Te.add(D);const A=new Qt({color:16767053,roughness:.22,metalness:.8,emissive:16498468,emissiveIntensity:.45}),te=new vt(new as(.36,.045,12,32),A);te.rotation.x=Math.PI/2,D.add(te);for(let w=0;w<5;w+=1){const O=w/5*Math.PI*2,X=new vt(new io(.08,.2,4),A);X.position.set(Math.cos(O)*.36,.1,Math.sin(O)*.36),D.add(X)}const me=new Wl({color:16767053,transparent:!0,opacity:.55}),ge=new vt(new as(.72,.032,12,40),me);ge.rotation.x=Math.PI/2,ge.position.y=-.05,D.add(ge);const pe=new ai;Te.add(pe);const He=new Ei(.23,.23,.064,24),Re=new Qt({color:16767053,roughness:.24,metalness:.78,emissive:14251782,emissiveIntensity:.14}),Le=[];for(let w=0;w<jl;w+=1){const O=cg[w],X=new vt(He,Re);X.position.set(O.x,O.y,O.z),X.rotation.set(O.rotX,0,O.rotZ),X.castShadow=!0,X.receiveShadow=!0,X.visible=!1,pe.add(X),Le.push(X),Ne.push(X)}const ct=new Qt({color:Ja["on-track"],roughness:.35,metalness:.25,emissive:Ja["on-track"],emissiveIntensity:.35}),ye=new vt(new as(1.16,.052,16,48),ct);ye.rotation.x=Math.PI/2,ye.position.y=.24,Te.add(ye);const Ue=new Wl({color:16767053,transparent:!0,opacity:0}),We=new vt(new as(1.06,.036,12,48),Ue);We.rotation.x=Math.PI/2,We.position.y=.14,We.visible=!1,Te.add(We);let Qe=0,ke=0,dt=new St(Ja["on-track"]),nt=!1,mt=0,W=0,be=0,se=0,fe=-1,Ce=0,Pe=0,it=performance.now(),Dt=!1;const jt=new GE,_t=new ot(-99,-99);let $t=null;function on(w){var O;nt!==w&&(nt=w,s.style.cursor=w?"pointer":"grab",(O=e.onHoverChange)==null||O.call(e,w))}function Oi(w){const O=s.getBoundingClientRect();O.width<=0||O.height<=0||(_t.x=(w.clientX-O.left)/O.width*2-1,_t.y=-((w.clientY-O.top)/O.height)*2+1)}function ci(){return jt.setFromCamera(_t,u),jt.intersectObjects(Ne,!1).length>0}function $n(w){Oi(w),on(ci())}function qn(){_t.set(-99,-99),$t=null,on(!1)}function Ci(w){$t={x:w.clientX,y:w.clientY}}function ui(w,O){mt=Math.max(mt,O),be=Math.max(be,w)}function di(w){var ne;if(!$t)return;const O=w.clientX-$t.x,X=w.clientY-$t.y;$t=null,!(Math.hypot(O,X)>6)&&(Oi(w),ci()&&(ui(5.2,2.4),(ne=e.onVaultClick)==null||ne.call(e)))}s.style.cursor="grab",s.addEventListener("pointermove",$n),s.addEventListener("pointerleave",qn),s.addEventListener("pointerdown",Ci),s.addEventListener("pointerup",di);function hs(w){const O=Math.max(0,Math.min(100,Number.isFinite(w.progressPercent)?w.progressPercent:0));Qe=O,ke=sw(O);for(let X=0;X<jl;X+=1)Le[X].visible=X<ke;D.visible=O>=100,dt.setHex(Ja[w.budgetStatus]??Ja["on-track"])}function or(w){w==="in"?(se=1,ui(4.4,2.6),Ue.color.setHex(16767053),fe=0,We.visible=!0):(mt=Math.max(mt,1.4),Ue.color.setHex(16739146),fe=0,We.visible=!0)}function ps(){se=.85,ui(7.2,2.8)}function Kn(){u.position.copy(ug),d.target.copy(dg),d.update(),Te.rotation.y=0,be=0}function ms(w,O){if(Dt)return;const X=Math.max(Math.floor(w),1),ne=Math.max(Math.floor(O),1);u.aspect=X/ne,u.updateProjectionMatrix(),t.setSize(X,ne,!1)}function Or(w){if(Dt)return;Pe=window.requestAnimationFrame(Or);const O=Math.min((w-it)/1e3,.05);it=w,Ce+=O,ct.color.lerp(dt,Math.min(1,O*6)),ct.emissive.lerp(dt,Math.min(1,O*6)),ye.position.y=.24+Math.sin(Ce*2.2)*.032;const X=nt?.34:Qe>=100?.26:.14;Re.emissiveIntensity+=(X-Re.emissiveIntensity)*Math.min(1,O*8);const ne=nt?.32:Qe>=100?.28:.1;Ke.emissiveIntensity+=(ne-Ke.emissiveIntensity)*Math.min(1,O*8);const Y=nt?.36:.28;j.opacity+=(Y-j.opacity)*Math.min(1,O*8),(mt!==0||W!==0)&&(W+=mt*O,mt-=18*O,W<=0&&(W=0,mt=0)),Te.position.y=.046+W,be>.01?(Te.rotation.y+=be*O,be*=Math.exp(-3.4*O)):(be=0,Te.rotation.y+=Math.sin(Ce*.5)*8e-4),se>.005?se*=Math.exp(-4.2*O):se=0;for(let Me=0;Me<ke;Me+=1){const Se=cg[Me],Ve=se*(.12+Me%4*.06)*Math.abs(Math.sin(Ce*10+Se.phase)),Be=Math.sin(Ce*2+Se.phase)*.005;Le[Me].position.y=Se.y+Ve+Be,Le[Me].rotation.y=Ce*.4+Se.phase}if(D.visible&&(D.rotation.y=Ce*.9,D.position.y=2+Math.sin(Ce*2.8)*.04,me.opacity=.4+Math.sin(Ce*3.6)*.2),fe>=0)if(fe+=O*1.35,fe>=1)fe=-1,We.visible=!1,We.scale.setScalar(1),Ue.opacity=0;else{const Me=1+fe*.95;We.scale.setScalar(Me),Ue.opacity=(1-fe)*.85}d.update(),t.render(r,u)}Pe=window.requestAnimationFrame(Or);function ma(){if(Dt)return;Dt=!0,window.cancelAnimationFrame(Pe),s.removeEventListener("pointermove",$n),s.removeEventListener("pointerleave",qn),s.removeEventListener("pointerdown",Ci),s.removeEventListener("pointerup",di),d.dispose();const w=new Set,O=new Set;r.traverse(X=>{X instanceof vt&&(w.add(X.geometry),Array.isArray(X.material)?X.material.forEach(ne=>O.add(ne)):O.add(X.material))}),w.forEach(X=>X.dispose()),O.forEach(X=>X.dispose()),t.dispose()}return{updateState:hs,triggerImpulse:or,triggerSpin:ps,resetView:Kn,resize:ms,dispose:ma}}function e0(s){const e=Math.round((s+Number.EPSILON)*100)/100;return Object.is(e,-0)?0:e}function fg(s){const e=e0(Number.isFinite(s)?s:0),t=new Intl.NumberFormat("en-IN",{minimumFractionDigits:Number.isInteger(e)?0:2,maximumFractionDigits:2}).format(Math.abs(e));return e<0?`-₹${t}`:`₹${t}`}const hg={"on-track":{label:"On Track",dotClass:"bg-[#B8F26B]"},caution:{label:"Caution",dotClass:"bg-[#FFD84D]"},over:{label:"Over Budget",dotClass:"bg-[#FF6B4A]"}};function ow({progressPercent:s,currentBalance:e,goalTarget:t,goalTitle:r,streakDays:o,budgetStatus:l,lastImpulse:u}){const d=tt.useRef(null),h=tt.useRef(null),m=tt.useRef(null),_=tt.useRef(null),g=Math.max(0,Math.min(100,Number.isFinite(s)?e0(s):0)),v=Math.max(0,Number.isFinite(o)?Math.floor(o):0),S=tt.useRef({progressPercent:g,currentBalance:e,goalTarget:t,goalTitle:r,streakDays:v,budgetStatus:l,lastImpulse:u});S.current={progressPercent:g,currentBalance:e,goalTarget:t,goalTitle:r,streakDays:v,budgetStatus:l,lastImpulse:u};const[T,b]=tt.useState("active"),[y,x]=tt.useState(!1),[U,N]=tt.useState(!1),[R,$]=tt.useState(null),B=tt.useRef(null),L=()=>{N(!0),B.current!==null&&window.clearTimeout(B.current),B.current=window.setTimeout(()=>{N(!1),B.current=null},420)};tt.useEffect(()=>{const oe=d.current,ae=h.current;if(!oe||!ae)return;let ue=null;try{const de={antialias:!0,alpha:!0,powerPreference:"high-performance"};if(!(ae.getContext("webgl2",de)??ae.getContext("webgl",de))){b("fallback");return}ue=aw(ae,{onHoverChange:ie=>x(ie),onVaultClick:L}),m.current=ue,ue.updateState(S.current);const F=oe.getBoundingClientRect();F.width>0&&F.height>0&&ue.resize(F.width,F.height),b("active")}catch{m.current=null,b("fallback");return}const V=typeof ResizeObserver<"u"?new ResizeObserver(de=>{const le=de[0];if(!le||!m.current)return;const{width:F,height:ie}=le.contentRect;F>0&&ie>0&&m.current.resize(F,ie)}):null;return V==null||V.observe(oe),()=>{V==null||V.disconnect(),ue==null||ue.dispose(),m.current=null,B.current!==null&&(window.clearTimeout(B.current),B.current=null)}},[]),tt.useEffect(()=>{var oe;(oe=m.current)==null||oe.updateState({progressPercent:g,currentBalance:e,goalTarget:t,goalTitle:r,streakDays:v,budgetStatus:l,lastImpulse:u})},[g,e,t,r,v,l,u]),tt.useEffect(()=>{var ue;if(!u)return;const oe=`${u.id}:${u.timestamp}`;if(_.current===oe)return;_.current=oe,(ue=m.current)==null||ue.triggerImpulse(u.type),$(u.type);const ae=window.setTimeout(()=>{$(null)},1200);return()=>window.clearTimeout(ae)},[u]);const z=()=>{var oe;(oe=m.current)==null||oe.resetView()},P=()=>{var oe;(oe=m.current)==null||oe.triggerSpin(),L()},C=fg(e),k=fg(t),K=hg[l]??hg["on-track"],q=g<=0?0:Math.min(16,Math.max(1,Math.round(g/100*16))),ce=`Interactive 3D savings vault for ${r}: ${g}% complete, current balance ${C} of ${k} target, ${v} day no-spend streak, budget status ${K.label}.`;return E.jsxs("section",{ref:d,"data-testid":"scene-3d-container","data-webgl-status":T,"data-progress":g,"aria-label":ce,className:"relative h-[280px] w-full overflow-hidden rounded-2xl border-2 border-[#18181B] bg-gradient-to-br from-[#FBF8F1] via-[#F7F1E3] to-[#EFE6D2] shadow-[4px_4px_0px_#18181B] sm:h-[360px]",children:[E.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 opacity-35",style:{backgroundImage:"radial-gradient(#18181B 0.75px, transparent 0.75px)",backgroundSize:"18px 18px"}}),T==="active"?E.jsx("canvas",{ref:h,"data-testid":"scene-3d-canvas",className:"relative z-10 block h-full w-full touch-none"}):E.jsx("div",{role:"img","aria-label":`Savings vault illustration: ${g}% filled toward ${r}`,className:"relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center",children:E.jsxs("div",{className:`flex flex-col items-center rounded-2xl border-2 border-[#18181B] bg-white px-5 py-4 shadow-[4px_4px_0px_#18181B] transition-transform duration-300 ${U?"-translate-y-2 scale-105":""}`,children:[E.jsxs("svg",{width:"72",height:"84",viewBox:"0 0 72 84",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[E.jsx("rect",{x:"16",y:"6",width:"40",height:"10",rx:"4",fill:"#FFD84D",stroke:"#18181B",strokeWidth:"2.5"}),E.jsx("rect",{x:"12",y:"16",width:"48",height:"58",rx:"12",fill:"#E8F4FF",stroke:"#18181B",strokeWidth:"2.5"}),E.jsx("rect",{x:"15",y:Math.max(20,70-Math.round(g/100*48)),width:"42",height:Math.max(4,Math.round(g/100*48)),rx:"6",fill:"#FFD84D"}),E.jsx("ellipse",{cx:"36",cy:"77",rx:"26",ry:"3",fill:"#18181B"})]}),E.jsxs("p",{className:"mt-2 text-xs font-bold uppercase tracking-wider text-[#52525B]",children:["Editorial Vault Preview (",q,"/16 coins)"]}),E.jsxs("p",{className:"mt-0.5 text-sm font-extrabold text-[#18181B]",children:[r," · ",g,"%"]})]})}),E.jsxs("div",{className:"pointer-events-none absolute left-3 top-3 z-20 flex max-w-[calc(100%-24px)] flex-wrap items-center gap-1.5 sm:left-4 sm:top-4 sm:gap-2",children:[E.jsxs("div",{className:"flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-white/95 px-2.5 py-1.5 shadow-[2px_2px_0px_#18181B] backdrop-blur-sm sm:px-3",children:[E.jsx("span",{"aria-hidden":"true",className:`inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-[#18181B] ${K.dotClass}`}),E.jsx("span",{className:"max-w-[110px] truncate text-xs font-extrabold text-[#18181B] sm:max-w-[160px] sm:text-sm",children:r}),E.jsxs("span",{className:"rounded-md border border-[#18181B] bg-[#FFD84D] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#18181B]",children:[g,"%"]})]}),E.jsxs("div",{className:"flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-white/95 px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#18181B] shadow-[2px_2px_0px_#18181B] backdrop-blur-sm sm:text-xs",children:[E.jsx("span",{children:C}),E.jsx("span",{className:"text-[#52525B]","aria-hidden":"true",children:"•"}),E.jsxs("span",{className:"font-sans font-bold text-[#18181B]",children:[v,"d streak"]})]}),g>=100&&E.jsx("div",{className:"rounded-xl border-2 border-[#18181B] bg-[#B8F26B] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#18181B] shadow-[2px_2px_0px_#18181B]",children:"Goal Unlocked!"}),R&&E.jsx("div",{className:`rounded-xl border-2 border-[#18181B] px-2.5 py-1 text-[11px] font-extrabold shadow-[2px_2px_0px_#18181B] ${R==="in"?"bg-[#B8F26B] text-[#18181B]":"bg-[#FF6B4A] text-white"}`,children:R==="in"?"+ Coin Added":"Spend Logged"})]}),E.jsx("div",{className:"pointer-events-none absolute bottom-3 left-3 z-20 hidden sm:block",children:E.jsx("span",{className:"inline-block rounded-lg border border-[#18181B]/30 bg-white/80 px-2 py-1 text-[11px] font-semibold text-[#52525B] backdrop-blur-sm",children:y?"Click jar to bounce & spin!":"Drag to orbit • Click jar"})}),E.jsxs("div",{className:"absolute bottom-3 right-3 z-20 flex items-center gap-2 sm:bottom-4 sm:right-4",children:[E.jsx("button",{type:"button","data-testid":"scene-reset-view-btn",onClick:z,className:"rounded-xl border-2 border-[#18181B] bg-white px-2.5 py-1.5 text-xs font-bold text-[#18181B] shadow-[2px_2px_0px_#18181B] transition-transform hover:-translate-y-0.5 active:translate-y-0",children:"Reset View"}),E.jsx("button",{type:"button","data-testid":"scene-spin-btn","aria-label":"Spin Jar",onClick:P,className:"rounded-xl border-2 border-[#18181B] bg-[#FFD84D] px-2.5 py-1.5 text-xs font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B] transition-transform hover:-translate-y-0.5 active:translate-y-0",children:"Spin Jar"})]})]})}const lw={"on-track":{label:"On Track",pill:"bg-[#B8F26B] text-[#18181B]",bar:"bg-[#B8F26B]"},caution:{label:"Caution",pill:"bg-[#FFD84D] text-[#18181B]",bar:"bg-[#FFD84D]"},over:{label:"Over Budget",pill:"bg-[#FF6B4A] text-white",bar:"bg-[#FF6B4A]"}};function cw({budget:s,onUpdateBudget:e}){const[t,r]=tt.useState(String(s.limit)),[o,l]=tt.useState(null),[u,d]=tt.useState(!1);tt.useEffect(()=>{r(String(s.limit)),l(null)},[s.limit]);const h=g=>{g.preventDefault();const v=nx({limit:t});if(!v.ok){l(v.error),d(!1);return}l(null),e(v.value),d(!0),window.setTimeout(()=>d(!1),1800)},m=lw[s.status],_=Math.min(100,Math.max(0,s.usagePercent));return E.jsxs("section",{"data-testid":"monthly-budget-card","aria-labelledby":"monthly-budget-heading",className:"zine-card flex min-w-0 flex-col justify-between bg-white p-4 sm:p-5",children:[E.jsxs("div",{children:[E.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[E.jsxs("div",{className:"flex items-center gap-2",children:[E.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#FFD84D]",children:E.jsx(vx,{className:"h-4 w-4 text-[#18181B]"})}),E.jsxs("div",{children:[E.jsx("h2",{id:"monthly-budget-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Monthly Budget"}),E.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"This calendar month's spend cap"})]})]}),E.jsx("span",{className:`zine-pill px-2.5 py-0.5 text-[11px] font-extrabold ${m.pill}`,children:m.label})]}),E.jsxs("div",{className:"mt-4",children:[E.jsxs("div",{className:"mb-1.5 flex flex-wrap items-baseline justify-between gap-2 text-xs font-bold",children:[E.jsxs("span",{className:"font-mono-num tabular-nums text-[#18181B]",children:[$e(s.thisMonthSpent)," of ",$e(s.limit)," ","used (",s.usagePercent,"%)"]}),E.jsx("span",{className:`font-mono-num tabular-nums ${s.remaining<0?"text-[#C82A0E]":"text-[#52525B]"}`,children:s.remaining>=0?`${$e(s.remaining)} left`:`Over by ${$e(Math.abs(s.remaining))}`})]}),E.jsx("div",{className:"h-3.5 w-full overflow-hidden rounded-full border-2 border-[#18181B] bg-[#F3EFE4]",children:E.jsx("div",{role:"progressbar","aria-label":"Monthly budget usage","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.min(100,s.usagePercent),style:{width:`${_}%`},className:`h-full transition-all duration-300 ${m.bar}`})})]})]}),E.jsxs("form",{noValidate:!0,"data-testid":"budget-form",onSubmit:h,className:"mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[E.jsxs("div",{className:"flex flex-wrap items-end gap-2",children:[E.jsxs("label",{className:"min-w-0 flex-1",children:[E.jsx("span",{className:"mb-1 block text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Monthly Limit (₹)"}),E.jsx("input",{type:"text",inputMode:"decimal","data-testid":"budget-limit-input",value:t,onChange:g=>r(g.target.value),placeholder:"1500",className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"})]}),E.jsxs("button",{type:"submit","data-testid":"budget-submit-btn",className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#B8F26B] px-3.5 py-2 text-xs font-extrabold text-[#18181B]",children:[E.jsx(af,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),E.jsx("span",{children:u?"Saved!":"Set Budget"})]})]}),o&&E.jsx("p",{role:"alert","data-testid":"budget-error",className:"mt-2 rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-2.5 py-1.5 text-xs font-bold text-[#C82A0E]",children:o})]})]})}function uw({streak:s}){const[e,t]=tt.useState(Math.max(0,s.last7Days.length-1)),r=s.last7Days[e]??s.last7Days[0];return E.jsxs("section",{"data-testid":"streak-card","aria-labelledby":"streak-card-heading",className:"zine-card flex min-w-0 flex-col justify-between bg-white p-4 sm:p-5",children:[E.jsxs("div",{children:[E.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[E.jsxs("div",{className:"flex items-center gap-2",children:[E.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#B8F26B]",children:E.jsx(xx,{className:"h-4 w-4 text-[#18181B]"})}),E.jsxs("div",{children:[E.jsx("h2",{id:"streak-card-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"No-Spend Streak"}),E.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"Consecutive days without Money Out"})]})]}),E.jsxs("span",{className:"zine-pill inline-flex items-center gap-1 bg-[#F3EFE4] px-2.5 py-0.5 text-xs font-extrabold text-[#18181B]",children:[E.jsx(Rx,{className:"h-3.5 w-3.5 text-[#3B5BFF]","aria-hidden":"true"}),"Best: ",E.jsxs("span",{className:"font-mono-num tabular-nums",children:[s.bestStreak,"d"]})]})]}),E.jsxs("div",{className:"mt-4 flex items-baseline gap-3",children:[E.jsx("p",{className:"font-mono-num tabular-nums text-4xl font-extrabold text-[#18181B]",children:s.currentStreak}),E.jsxs("span",{className:"text-sm font-bold text-[#52525B]",children:["day",s.currentStreak===1?"":"s"," active streak"]})]})]}),E.jsxs("div",{className:"mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[E.jsx("div",{className:"grid grid-cols-7 gap-1.5",children:s.last7Days.map((o,l)=>{const u=l===e;return E.jsxs("button",{type:"button",onClick:()=>t(l),"aria-pressed":u,"aria-label":`${o.date} (${o.label}): ${o.hasSpend?"Spend logged":"No-spend day"}`,className:`flex flex-col items-center gap-1 rounded-lg border-2 py-1.5 text-center transition-transform ${u?"border-[#18181B] bg-white shadow-[2px_2px_0px_#18181B] -translate-y-0.5":"border-transparent hover:border-[#18181B]/40"}`,children:[E.jsx("span",{className:"text-[10px] font-extrabold text-[#52525B]",children:o.label}),E.jsx("span",{"aria-hidden":"true",className:`flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#18181B] text-[10px] font-extrabold ${o.hasSpend?"bg-[#FF6B4A] text-white":"bg-[#B8F26B] text-[#18181B]"}`,children:o.hasSpend?"₹":"✓"})]},o.date)})}),r&&E.jsxs("p",{className:"mt-2.5 text-center text-xs font-bold text-[#18181B]",children:[E.jsx("span",{className:"font-mono-num tabular-nums",children:r.date})," ","(",r.label,") —"," ",r.hasSpend?"Expense logged on this day":"Clean no-spend day!"]})]})]})}function dw({badges:s}){const e=s.filter(t=>t.unlocked).length;return E.jsxs("section",{"data-testid":"badges-grid","aria-labelledby":"badges-grid-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[E.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[E.jsxs("div",{className:"flex items-center gap-2",children:[E.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:E.jsx(dx,{className:"h-4 w-4"})}),E.jsxs("div",{children:[E.jsx("h2",{id:"badges-grid-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Savings Milestones"}),E.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"Unlock badges as your habits grow"})]})]}),E.jsxs("span",{className:"font-mono-num tabular-nums zine-pill bg-[#FFD84D] px-2.5 py-0.5 text-xs font-extrabold text-[#18181B]",children:[e,"/",s.length," Unlocked"]})]}),E.jsx("div",{className:"mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3",children:s.map(t=>E.jsxs("article",{"data-badge-id":t.id,"data-unlocked":t.unlocked?"true":"false",className:`flex min-w-0 items-start gap-2.5 rounded-xl border-2 p-3 transition-colors ${t.unlocked?"border-[#18181B] bg-[#F4FCE8] shadow-[2px_2px_0px_#18181B]":"border-dashed border-[#18181B]/45 bg-[#FBF8F1] opacity-75"}`,children:[E.jsx("span",{"aria-hidden":"true",className:`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] ${t.unlocked?"bg-[#B8F26B] text-[#18181B]":"bg-[#F3EFE4] text-[#52525B]"}`,children:t.unlocked?E.jsx(_g,{className:"h-4 w-4"}):E.jsx(Sx,{className:"h-3.5 w-3.5"})}),E.jsxs("div",{className:"min-w-0",children:[E.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[E.jsx("h3",{className:"text-xs font-extrabold text-[#18181B]",children:t.title}),E.jsx("span",{className:`rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${t.unlocked?"bg-[#B8F26B] text-[#18181B]":"bg-[#E4E0D3] text-[#52525B]"}`,children:t.unlocked?"Unlocked":"Locked"})]}),E.jsx("p",{className:"mt-0.5 text-[11px] font-medium leading-snug text-[#52525B]",children:t.description})]})]},t.id))})]})}const fw={positive:"bg-[#B8F26B] text-[#18181B]",caution:"bg-[#FF6B4A] text-white",neutral:"bg-[#F3EFE4] text-[#18181B]"};function hw({report:s}){var o;const[e,t]=tt.useState(((o=s.qaItems[0])==null?void 0:o.id)??""),r=s.qaItems.find(l=>l.id===e)??s.qaItems[0];return E.jsxs("section",{"data-testid":"local-coach-card","aria-labelledby":"local-coach-heading",className:"zine-card-muted min-w-0 p-4 sm:p-5",children:[E.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[E.jsxs("div",{className:"flex items-center gap-2",children:[E.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:E.jsx(hx,{className:"h-4 w-4"})}),E.jsxs("div",{children:[E.jsx("h2",{id:"local-coach-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Local Money Coach"}),E.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"100% client-side analysis • Zero external APIs"})]})]}),E.jsxs("span",{className:"zine-pill inline-flex items-center gap-1 bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#18181B]",children:[E.jsx(vg,{className:"h-3 w-3 text-[#3B5BFF]","aria-hidden":"true"}),"On-Device Insights"]})]}),E.jsxs("div",{className:"mt-3 rounded-xl border-2 border-[#18181B] bg-white p-3.5",children:[E.jsx("p",{className:"text-sm font-extrabold text-[#18181B]",children:s.coachHeadline}),E.jsx("p",{className:"mt-1 text-xs font-semibold text-[#52525B]",children:s.weeklyComparison.summary})]}),E.jsx("div",{className:"mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-3",children:s.insights.map(l=>E.jsxs("article",{className:"flex min-w-0 flex-col gap-1.5 rounded-xl border-2 border-[#18181B] bg-white p-3",children:[E.jsxs("div",{className:"flex items-center justify-between gap-2",children:[E.jsx("h3",{className:"text-xs font-extrabold text-[#18181B]",children:l.title}),E.jsx("span",{className:`rounded-md border border-[#18181B] px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${fw[l.tone]}`,children:l.tone})]}),E.jsx("p",{className:"text-xs font-medium leading-snug text-[#52525B]",children:l.detail})]},l.id))}),E.jsxs("div",{className:"mt-4 rounded-xl border-2 border-[#18181B] bg-white p-3.5",children:[E.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:[E.jsx(Mx,{className:"h-3.5 w-3.5","aria-hidden":"true"}),E.jsx("span",{children:"Ask your local coach"})]}),E.jsx("div",{className:"mt-2 flex flex-wrap gap-2",children:s.qaItems.map(l=>{const u=(r==null?void 0:r.id)===l.id;return E.jsx("button",{type:"button","aria-pressed":u,onClick:()=>t(l.id),className:`zine-btn rounded-xl px-3 py-1.5 text-xs font-extrabold ${u?"bg-[#FFD84D] text-[#18181B]":"bg-[#FBF8F1] text-[#18181B] hover:bg-[#F3EFE4]"}`,children:l.question},l.id)})}),r&&E.jsxs("div",{className:"mt-3 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[E.jsx("p",{className:"text-xs font-extrabold text-[#3B5BFF]",children:r.question}),E.jsx("p",{className:"mt-1 text-sm font-semibold leading-snug text-[#18181B]",children:r.answer})]})]})]})}const Kl=["Pocket Money","Allowance","Gift / Cashback","Side Gig","Other Income"],sa=["Food & Snacks","Travel","Books & Study","Entertainment","Gadgets & Gear","Other Spend"];function pw(s){return s==="in"?Kl[0]:sa[0]}function mw(s,e){return(e==="in"?Kl:sa).includes(s)}function gw({editingEntry:s,onSaveEntry:e,onCancelEdit:t}){const[r,o]=tt.useState(()=>On()),[l,u]=tt.useState("out"),[d,h]=tt.useState(sa[0]),[m,_]=tt.useState(""),[g,v]=tt.useState(""),[S,T]=tt.useState(null);tt.useEffect(()=>{s?(o(s.date),u(s.type),h(s.category),_(String(s.amount)),v(s.note),T(null)):(o(On()),u("out"),h(sa[0]),_(""),v(""),T(null))},[s]);const b=tt.useMemo(()=>{const N=l==="in"?[...Kl]:[...sa];return d&&!N.includes(d)&&N.push(d),N},[l,d]),y=N=>{u(N),mw(d,N)||h(pw(N)),T(null)},x=N=>{N.preventDefault();const R=ex({date:r,type:l,category:d,amount:m,note:g});if(!R.ok){T(R.error);return}T(null);const $=s?s.id:null;e(R.value,$),$||(_(""),v(""))},U=s!==null;return E.jsxs("section",{"aria-labelledby":"entry-form-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[E.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[E.jsxs("div",{className:"flex items-center gap-2",children:[E.jsx("span",{"aria-hidden":"true",className:`flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] ${U?"bg-[#FFD84D]":"bg-[#B8F26B]"}`,children:E.jsx(gx,{className:"h-4 w-4 text-[#18181B]"})}),E.jsxs("div",{children:[E.jsx("h2",{id:"entry-form-heading",className:"font-display text-xl font-extrabold text-[#18181B]",children:U?"Edit Entry":"Log Pocket Entry"}),E.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:U?"Update transaction details below":"Add Money In or Money Out — saved newest-first"})]})]}),U&&E.jsx("span",{className:"zine-pill bg-[#FFD84D] px-2.5 py-0.5 text-[11px] font-extrabold text-[#18181B]",children:"Editing Mode"})]}),E.jsxs("form",{noValidate:!0,"data-testid":"entry-form",onSubmit:x,className:"mt-4 space-y-3.5",children:[E.jsxs("div",{children:[E.jsx("span",{className:"mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Type"}),E.jsxs("div",{className:"grid grid-cols-2 gap-2.5",children:[E.jsxs("button",{type:"button","data-testid":"entry-type-in","aria-pressed":l==="in",onClick:()=>y("in"),className:`zine-btn flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${l==="in"?"bg-[#B8F26B] text-[#18181B]":"bg-[#FBF8F1] text-[#52525B]"}`,children:[E.jsx(rf,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),E.jsx("span",{children:"Money In"})]}),E.jsxs("button",{type:"button","data-testid":"entry-type-out","aria-pressed":l==="out",onClick:()=>y("out"),className:`zine-btn flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${l==="out"?"bg-[#FF6B4A] text-white":"bg-[#FBF8F1] text-[#52525B]"}`,children:[E.jsx(sf,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),E.jsx("span",{children:"Money Out"})]})]})]}),E.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2",children:[E.jsxs("div",{className:"min-w-0",children:[E.jsxs("div",{className:"mb-1 flex items-center justify-between gap-2",children:[E.jsx("label",{htmlFor:"entry-date-field",className:"text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Date"}),E.jsx("button",{type:"button",onClick:()=>{o(On()),T(null)},className:"rounded-md border border-[#18181B] bg-[#F3EFE4] px-2 py-0.5 text-[11px] font-bold text-[#18181B] hover:bg-[#FFD84D]",children:"Today"})]}),E.jsx("input",{id:"entry-date-field",type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"entry-date-input",value:r,onChange:N=>o(N.target.value),className:"zine-input font-mono-num w-full px-3 py-2 text-sm font-semibold"})]}),E.jsxs("div",{className:"min-w-0",children:[E.jsx("label",{htmlFor:"entry-amount-field",className:"mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Amount (₹)"}),E.jsx("input",{id:"entry-amount-field",type:"text",inputMode:"decimal",placeholder:"e.g. 250","data-testid":"entry-amount-input",value:m,onChange:N=>_(N.target.value),className:"zine-input font-mono-num w-full px-3 py-2 text-sm font-semibold"})]})]}),E.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2",children:[E.jsxs("div",{className:"min-w-0",children:[E.jsx("label",{htmlFor:"entry-category-field",className:"mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Category"}),E.jsx("select",{id:"entry-category-field","data-testid":"entry-category-select",value:d,onChange:N=>h(N.target.value),className:"zine-input w-full px-3 py-2 text-sm font-semibold",children:b.map(N=>E.jsx("option",{value:N,children:N},N))})]}),E.jsxs("div",{className:"min-w-0",children:[E.jsx("label",{htmlFor:"entry-note-field",className:"mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Note (Optional)"}),E.jsx("input",{id:"entry-note-field",type:"text",placeholder:"e.g. Canteen samosa","data-testid":"entry-note-input",value:g,onChange:N=>v(N.target.value),className:"zine-input w-full px-3 py-2 text-sm font-semibold"})]})]}),S&&E.jsx("p",{role:"alert","data-testid":"entry-error",className:"rounded-xl border-2 border-[#18181B] bg-[#FFF1EE] px-3 py-2 text-xs font-bold text-[#C82A0E]",children:S}),E.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-1",children:[E.jsxs("button",{type:"submit","data-testid":"entry-submit-btn",className:"zine-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#3B5BFF] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#2E4AE6]",children:[E.jsx(af,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),E.jsx("span",{children:U?"Update Entry":"Add Entry"})]}),U&&E.jsxs("button",{type:"button","data-testid":"entry-cancel-edit-btn",onClick:t,className:"zine-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3.5 py-2.5 text-sm font-extrabold text-[#18181B] hover:bg-[#FFD84D]",children:[E.jsx(Dx,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),E.jsx("span",{children:"Cancel"})]})]})]})]})}function _w({entries:s,allEntriesCount:e,allEntryCategories:t,filter:r,editingEntryId:o,onChangeFilter:l,onClearFilter:u,onEditEntry:d,onDeleteEntry:h}){const m=tt.useMemo(()=>{const g=new Set([...Kl,...sa,...t]);return Array.from(g)},[t]),_=r.type!=="all"||r.category!=="all"||r.dateFrom.trim()!==""||r.dateTo.trim()!==""||r.search.trim()!=="";return E.jsxs("section",{"data-testid":"entry-history-list","aria-labelledby":"history-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[E.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[E.jsxs("div",{className:"flex items-center gap-2",children:[E.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#F3EFE4]",children:E.jsx(_x,{className:"h-4 w-4 text-[#18181B]"})}),E.jsxs("div",{children:[E.jsx("h2",{id:"history-heading",className:"font-display text-xl font-extrabold text-[#18181B]",children:"Ledger History"}),E.jsxs("p",{className:"text-xs font-semibold text-[#52525B]",children:["Showing"," ",E.jsx("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:s.length})," ","of"," ",E.jsx("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:e})," ","entries (newest first)"]})]})]}),E.jsxs("button",{type:"button","data-testid":"filter-clear-btn",onClick:u,disabled:!_,className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-1.5 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D] disabled:cursor-not-allowed disabled:opacity-50",children:[E.jsx(xg,{className:"h-3.5 w-3.5","aria-hidden":"true"}),E.jsx("span",{children:"Clear Filters"})]})]}),E.jsxs("div",{className:"mt-4 grid grid-cols-1 gap-2.5 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3 sm:grid-cols-2 lg:grid-cols-5",children:[E.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[E.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Type"}),E.jsxs("select",{"data-testid":"filter-type","aria-label":"Filter by type",value:r.type,onChange:g=>l({...r,type:g.target.value}),className:"zine-input w-full px-2.5 py-1.5 text-xs font-bold",children:[E.jsx("option",{value:"all",children:"All Types"}),E.jsx("option",{value:"in",children:"Money In"}),E.jsx("option",{value:"out",children:"Money Out"})]})]}),E.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[E.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Category"}),E.jsxs("select",{"data-testid":"filter-category","aria-label":"Filter by category",value:r.category,onChange:g=>l({...r,category:g.target.value}),className:"zine-input w-full px-2.5 py-1.5 text-xs font-bold",children:[E.jsx("option",{value:"all",children:"All Categories"}),m.map(g=>E.jsx("option",{value:g,children:g},g))]})]}),E.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[E.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"From Date"}),E.jsx("input",{type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"filter-date-from","aria-label":"Filter from date",value:r.dateFrom,onChange:g=>l({...r,dateFrom:g.target.value}),className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-xs font-semibold"})]}),E.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[E.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"To Date"}),E.jsx("input",{type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"filter-date-to","aria-label":"Filter to date",value:r.dateTo,onChange:g=>l({...r,dateTo:g.target.value}),className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-xs font-semibold"})]}),E.jsxs("label",{className:"flex min-w-0 flex-col gap-1 sm:col-span-2 lg:col-span-1",children:[E.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Search"}),E.jsxs("div",{className:"relative",children:[E.jsx(wx,{className:"pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52525B]","aria-hidden":"true"}),E.jsx("input",{type:"text",placeholder:"Note, category...","data-testid":"filter-search","aria-label":"Search entries",value:r.search,onChange:g=>l({...r,search:g.target.value}),className:"zine-input w-full py-1.5 pl-8 pr-2.5 text-xs font-semibold"})]})]})]}),s.length===0?E.jsxs("div",{className:"mt-4 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#18181B]/35 bg-[#FBF8F1] px-4 py-10 text-center",children:[E.jsx("p",{className:"text-sm font-extrabold text-[#18181B]",children:e===0?"Your ledger is empty":"No entries match your active filters"}),E.jsx("p",{className:"mt-1 max-w-sm text-xs font-medium text-[#52525B]",children:e===0?"Log a pocket money or expense entry using the form to start tracking.":"Try clearing or widening your date range, category, or search term."})]}):E.jsx("ul",{className:"mt-4 space-y-2.5",children:s.map(g=>{const v=g.type==="in",S=o===g.id;return E.jsxs("li",{"data-testid":"entry-row","data-entry-id":g.id,className:`flex min-w-0 flex-col justify-between gap-3 rounded-xl border-2 border-[#18181B] p-3 transition-colors sm:flex-row sm:items-center ${S?"bg-[#FFFBEA] shadow-[3px_3px_0px_#18181B]":"bg-white hover:bg-[#FBF8F1]"}`,children:[E.jsxs("div",{className:"flex min-w-0 items-start gap-3",children:[E.jsx("span",{"aria-hidden":"true",className:`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] ${v?"bg-[#B8F26B] text-[#18181B]":"bg-[#FF6B4A] text-white"}`,children:v?E.jsx(rf,{className:"h-4 w-4"}):E.jsx(sf,{className:"h-4 w-4"})}),E.jsxs("div",{className:"min-w-0 flex-1",children:[E.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[E.jsx("span",{className:"text-sm font-extrabold text-[#18181B]",children:g.category}),E.jsx("span",{className:`zine-pill px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${v?"bg-[#B8F26B]/60 text-[#18181B]":"bg-[#FF6B4A]/20 text-[#18181B]"}`,children:v?"Money In":"Money Out"}),E.jsx("span",{className:"font-mono-num tabular-nums text-xs font-bold text-[#52525B]",children:g.date})]}),E.jsx("p",{className:"mt-0.5 break-words text-xs font-medium text-[#52525B]",children:g.note?g.note:"No note added"})]})]}),E.jsxs("div",{className:"flex shrink-0 items-center justify-between gap-3 sm:justify-end",children:[E.jsxs("span",{className:`font-mono-num tabular-nums text-base font-extrabold ${v?"text-[#15803D]":"text-[#C82A0E]"}`,children:[v?"+":"-",$e(g.amount)]}),E.jsxs("div",{className:"flex items-center gap-1.5",children:[E.jsxs("button",{type:"button","data-testid":"entry-edit-btn","aria-label":`Edit ${g.category} entry from ${g.date}`,onClick:()=>d(g),className:"zine-btn inline-flex items-center gap-1 rounded-lg bg-[#F3EFE4] px-2.5 py-1.5 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D]",children:[E.jsx(Ex,{className:"h-3.5 w-3.5","aria-hidden":"true"}),E.jsx("span",{children:"Edit"})]}),E.jsxs("button",{type:"button","data-testid":"entry-delete-btn","aria-label":`Delete ${g.category} entry from ${g.date}`,onClick:()=>h(g.id),className:"zine-btn inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-extrabold text-[#C82A0E] hover:bg-[#FFF1EE]",children:[E.jsx(bx,{className:"h-3.5 w-3.5","aria-hidden":"true"}),E.jsx("span",{children:"Delete"})]})]})]})]},g.id)})})]})}function xw(){const[s,e]=tt.useState(()=>ax()),[t,r]=tt.useState(Lu),[o,l]=tt.useState(null),[u,d]=tt.useState(null),h=tt.useRef(null);tt.useEffect(()=>{Iu(s)},[s]);const m=L=>{e(z=>{const P=L(z);return Iu(P),P})},_=On(),g=tt.useMemo(()=>Z_(s,_),[s,_]),v=tt.useMemo(()=>q_(s,g,_),[s,g,_]),S=tt.useMemo(()=>Q_(s,g,_),[s,g,_]),T=tt.useMemo(()=>ix(s.entries,t),[s.entries,t]),b=tt.useMemo(()=>Array.from(new Set(s.entries.map(L=>L.category))),[s.entries]),y=tt.useMemo(()=>o?s.entries.find(L=>L.id===o)??null:null,[s.entries,o]),x=(L,z)=>{const P=Date.now(),C=z??ox();m(k=>{if(z){const q=k.entries.map(ce=>ce.id===z?{...ce,date:L.date,type:L.type,category:L.category,amount:L.amount,note:L.note,updatedAt:P}:ce);return{...k,entries:Hl(q)}}const K={id:C,date:L.date,type:L.type,category:L.category,amount:L.amount,note:L.note,createdAt:P,updatedAt:P};return{...k,entries:Hl([K,...k.entries])}}),d({id:C,type:L.type,timestamp:P}),l(null)},U=L=>{var z;l(L.id),(z=h.current)==null||z.scrollIntoView({behavior:"smooth",block:"nearest"})},N=L=>{m(z=>({...z,entries:z.entries.filter(P=>P.id!==L)})),o===L&&l(null)},R=L=>{m(z=>({...z,goal:L}))},$=L=>{m(z=>({...z,monthlyBudget:L}))},B=()=>{const L=eo(On());Iu(L),e(L),r(Lu),l(null),d(null)};return E.jsxs("div",{className:"min-h-screen w-full overflow-x-hidden bg-[#FBF8F1] text-[#18181B]",children:[E.jsx(Nx,{studentName:s.studentName,onResetDemo:B}),E.jsxs("main",{className:"mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6",children:[E.jsxs("section",{"aria-label":"Dashboard overview and 3D savings vault",className:"grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start",children:[E.jsxs("div",{className:"min-w-0 space-y-4 lg:col-span-7",children:[E.jsx(Lx,{totalReceived:g.totalReceived,totalSpent:g.totalSpent,currentBalance:g.currentBalance}),E.jsx(Ix,{goal:s.goal,progress:g.goalProgress,onUpdateGoal:R})]}),E.jsx("div",{className:"min-w-0 lg:col-span-5",children:E.jsx(ow,{progressPercent:g.goalProgress.progressPercent,currentBalance:g.currentBalance,goalTarget:s.goal.targetAmount,goalTitle:s.goal.title,streakDays:g.noSpendStreak.currentStreak,budgetStatus:g.monthlyBudget.status,lastImpulse:u})})]}),E.jsx(Ux,{alerts:v}),E.jsxs("section",{"aria-label":"Spending breakdown, monthly budget, and no-spend streak",className:"grid grid-cols-1 gap-6 lg:grid-cols-12",children:[E.jsx("div",{className:"min-w-0 lg:col-span-5",children:E.jsx(Fx,{breakdown:g.categoryBreakdown,totalSpent:g.totalSpent})}),E.jsxs("div",{className:"grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-7",children:[E.jsx(cw,{budget:g.monthlyBudget,onUpdateBudget:$}),E.jsx(uw,{streak:g.noSpendStreak})]})]}),E.jsxs("section",{"aria-label":"Savings milestones and local money coach",className:"grid grid-cols-1 gap-6 lg:grid-cols-12",children:[E.jsx("div",{className:"min-w-0 lg:col-span-5",children:E.jsx(dw,{badges:g.badges})}),E.jsx("div",{className:"min-w-0 lg:col-span-7",children:E.jsx(hw,{report:S})})]}),E.jsxs("section",{"aria-label":"Pocket money entry form and ledger history",className:"grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start",children:[E.jsx("div",{ref:h,className:"min-w-0 lg:col-span-5",children:E.jsx(gw,{editingEntry:y,onSaveEntry:x,onCancelEdit:()=>l(null)})}),E.jsx("div",{className:"min-w-0 lg:col-span-7",children:E.jsx(_w,{entries:T,allEntriesCount:s.entries.length,allEntryCategories:b,filter:t,editingEntryId:o,onChangeFilter:r,onClearFilter:()=>r(Lu),onEditEntry:U,onDeleteEntry:N})})]})]}),E.jsx("footer",{className:"mt-8 border-t-2 border-[#18181B] bg-[#F3EFE4] py-4",children:E.jsxs("div",{className:"mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 text-xs font-semibold text-[#52525B] sm:px-6",children:[E.jsxs("span",{children:["MoneyWise • Fictional student demo (",s.studentName,") • Saved locally in browser storage"]}),E.jsx("span",{children:"Zero login • Zero external APIs"})]})})]})}H_.createRoot(document.getElementById("root")).render(E.jsx(tt.StrictMode,{children:E.jsx(xw,{})}));
