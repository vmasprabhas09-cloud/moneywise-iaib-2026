(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var Bu={exports:{}},$a={},Ou={exports:{}},vt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var im;function i_(){if(im)return vt;im=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),g=Symbol.iterator;function v(k){return k===null||typeof k!="object"?null:(k=g&&k[g]||k["@@iterator"],typeof k=="function"?k:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,b={};function y(k,re,Pe){this.props=k,this.context=re,this.refs=b,this.updater=Pe||M}y.prototype.isReactComponent={},y.prototype.setState=function(k,re){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,re,"setState")},y.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function _(){}_.prototype=y.prototype;function L(k,re,Pe){this.props=k,this.context=re,this.refs=b,this.updater=Pe||M}var N=L.prototype=new _;N.constructor=L,w(N,y.prototype),N.isPureReactComponent=!0;var R=Array.isArray,X=Object.prototype.hasOwnProperty,U={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function H(k,re,Pe){var Z,pe={},Me=null,_e=null;if(re!=null)for(Z in re.ref!==void 0&&(_e=re.ref),re.key!==void 0&&(Me=""+re.key),re)X.call(re,Z)&&!I.hasOwnProperty(Z)&&(pe[Z]=re[Z]);var ne=arguments.length-2;if(ne===1)pe.children=Pe;else if(1<ne){for(var ve=Array(ne),Ie=0;Ie<ne;Ie++)ve[Ie]=arguments[Ie+2];pe.children=ve}if(k&&k.defaultProps)for(Z in ne=k.defaultProps,ne)pe[Z]===void 0&&(pe[Z]=ne[Z]);return{$$typeof:r,type:k,key:Me,ref:_e,props:pe,_owner:U.current}}function P(k,re){return{$$typeof:r,type:k.type,key:re,ref:k.ref,props:k.props,_owner:k._owner}}function C(k){return typeof k=="object"&&k!==null&&k.$$typeof===r}function O(k){var re={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(Pe){return re[Pe]})}var te=/\/+/g;function q(k,re){return typeof k=="object"&&k!==null&&k.key!=null?O(""+k.key):re.toString(36)}function de(k,re,Pe,Z,pe){var Me=typeof k;(Me==="undefined"||Me==="boolean")&&(k=null);var _e=!1;if(k===null)_e=!0;else switch(Me){case"string":case"number":_e=!0;break;case"object":switch(k.$$typeof){case r:case e:_e=!0}}if(_e)return _e=k,pe=pe(_e),k=Z===""?"."+q(_e,0):Z,R(pe)?(Pe="",k!=null&&(Pe=k.replace(te,"$&/")+"/"),de(pe,re,Pe,"",function(Ie){return Ie})):pe!=null&&(C(pe)&&(pe=P(pe,Pe+(!pe.key||_e&&_e.key===pe.key?"":(""+pe.key).replace(te,"$&/")+"/")+k)),re.push(pe)),1;if(_e=0,Z=Z===""?".":Z+":",R(k))for(var ne=0;ne<k.length;ne++){Me=k[ne];var ve=Z+q(Me,ne);_e+=de(Me,re,Pe,ve,pe)}else if(ve=v(k),typeof ve=="function")for(k=ve.call(k),ne=0;!(Me=k.next()).done;)Me=Me.value,ve=Z+q(Me,ne++),_e+=de(Me,re,Pe,ve,pe);else if(Me==="object")throw re=String(k),Error("Objects are not valid as a React child (found: "+(re==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":re)+"). If you meant to render a collection of children, use an array instead.");return _e}function ue(k,re,Pe){if(k==null)return k;var Z=[],pe=0;return de(k,Z,"","",function(Me){return re.call(Pe,Me,pe++)}),Z}function se(k){if(k._status===-1){var re=k._result;re=re(),re.then(function(Pe){(k._status===0||k._status===-1)&&(k._status=1,k._result=Pe)},function(Pe){(k._status===0||k._status===-1)&&(k._status=2,k._result=Pe)}),k._status===-1&&(k._status=0,k._result=re)}if(k._status===1)return k._result.default;throw k._result}var fe={current:null},z={transition:null},ce={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:z,ReactCurrentOwner:U};function le(){throw Error("act(...) is not supported in production builds of React.")}return vt.Children={map:ue,forEach:function(k,re,Pe){ue(k,function(){re.apply(this,arguments)},Pe)},count:function(k){var re=0;return ue(k,function(){re++}),re},toArray:function(k){return ue(k,function(re){return re})||[]},only:function(k){if(!C(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},vt.Component=y,vt.Fragment=t,vt.Profiler=o,vt.PureComponent=L,vt.StrictMode=s,vt.Suspense=h,vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ce,vt.act=le,vt.cloneElement=function(k,re,Pe){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var Z=w({},k.props),pe=k.key,Me=k.ref,_e=k._owner;if(re!=null){if(re.ref!==void 0&&(Me=re.ref,_e=U.current),re.key!==void 0&&(pe=""+re.key),k.type&&k.type.defaultProps)var ne=k.type.defaultProps;for(ve in re)X.call(re,ve)&&!I.hasOwnProperty(ve)&&(Z[ve]=re[ve]===void 0&&ne!==void 0?ne[ve]:re[ve])}var ve=arguments.length-2;if(ve===1)Z.children=Pe;else if(1<ve){ne=Array(ve);for(var Ie=0;Ie<ve;Ie++)ne[Ie]=arguments[Ie+2];Z.children=ne}return{$$typeof:r,type:k.type,key:pe,ref:Me,props:Z,_owner:_e}},vt.createContext=function(k){return k={$$typeof:u,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:l,_context:k},k.Consumer=k},vt.createElement=H,vt.createFactory=function(k){var re=H.bind(null,k);return re.type=k,re},vt.createRef=function(){return{current:null}},vt.forwardRef=function(k){return{$$typeof:d,render:k}},vt.isValidElement=C,vt.lazy=function(k){return{$$typeof:x,_payload:{_status:-1,_result:k},_init:se}},vt.memo=function(k,re){return{$$typeof:m,type:k,compare:re===void 0?null:re}},vt.startTransition=function(k){var re=z.transition;z.transition={};try{k()}finally{z.transition=re}},vt.unstable_act=le,vt.useCallback=function(k,re){return fe.current.useCallback(k,re)},vt.useContext=function(k){return fe.current.useContext(k)},vt.useDebugValue=function(){},vt.useDeferredValue=function(k){return fe.current.useDeferredValue(k)},vt.useEffect=function(k,re){return fe.current.useEffect(k,re)},vt.useId=function(){return fe.current.useId()},vt.useImperativeHandle=function(k,re,Pe){return fe.current.useImperativeHandle(k,re,Pe)},vt.useInsertionEffect=function(k,re){return fe.current.useInsertionEffect(k,re)},vt.useLayoutEffect=function(k,re){return fe.current.useLayoutEffect(k,re)},vt.useMemo=function(k,re){return fe.current.useMemo(k,re)},vt.useReducer=function(k,re,Pe){return fe.current.useReducer(k,re,Pe)},vt.useRef=function(k){return fe.current.useRef(k)},vt.useState=function(k){return fe.current.useState(k)},vt.useSyncExternalStore=function(k,re,Pe){return fe.current.useSyncExternalStore(k,re,Pe)},vt.useTransition=function(){return fe.current.useTransition()},vt.version="18.3.1",vt}var rm;function hf(){return rm||(rm=1,Ou.exports=i_()),Ou.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sm;function r_(){if(sm)return $a;sm=1;var r=hf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,m){var x,g={},v=null,M=null;m!==void 0&&(v=""+m),h.key!==void 0&&(v=""+h.key),h.ref!==void 0&&(M=h.ref);for(x in h)s.call(h,x)&&!l.hasOwnProperty(x)&&(g[x]=h[x]);if(d&&d.defaultProps)for(x in h=d.defaultProps,h)g[x]===void 0&&(g[x]=h[x]);return{$$typeof:e,type:d,key:v,ref:M,props:g,_owner:o.current}}return $a.Fragment=t,$a.jsx=u,$a.jsxs=u,$a}var am;function s_(){return am||(am=1,Bu.exports=r_()),Bu.exports}var S=s_(),Ve=hf(),_l={},zu={exports:{}},kn={},Hu={exports:{}},Vu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var om;function a_(){return om||(om=1,(function(r){function e(z,ce){var le=z.length;z.push(ce);e:for(;0<le;){var k=le-1>>>1,re=z[k];if(0<o(re,ce))z[k]=ce,z[le]=re,le=k;else break e}}function t(z){return z.length===0?null:z[0]}function s(z){if(z.length===0)return null;var ce=z[0],le=z.pop();if(le!==ce){z[0]=le;e:for(var k=0,re=z.length,Pe=re>>>1;k<Pe;){var Z=2*(k+1)-1,pe=z[Z],Me=Z+1,_e=z[Me];if(0>o(pe,le))Me<re&&0>o(_e,pe)?(z[k]=_e,z[Me]=le,k=Me):(z[k]=pe,z[Z]=le,k=Z);else if(Me<re&&0>o(_e,le))z[k]=_e,z[Me]=le,k=Me;else break e}}return ce}function o(z,ce){var le=z.sortIndex-ce.sortIndex;return le!==0?le:z.id-ce.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();r.unstable_now=function(){return u.now()-d}}var h=[],m=[],x=1,g=null,v=3,M=!1,w=!1,b=!1,y=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(z){for(var ce=t(m);ce!==null;){if(ce.callback===null)s(m);else if(ce.startTime<=z)s(m),ce.sortIndex=ce.expirationTime,e(h,ce);else break;ce=t(m)}}function R(z){if(b=!1,N(z),!w)if(t(h)!==null)w=!0,se(X);else{var ce=t(m);ce!==null&&fe(R,ce.startTime-z)}}function X(z,ce){w=!1,b&&(b=!1,_(H),H=-1),M=!0;var le=v;try{for(N(ce),g=t(h);g!==null&&(!(g.expirationTime>ce)||z&&!O());){var k=g.callback;if(typeof k=="function"){g.callback=null,v=g.priorityLevel;var re=k(g.expirationTime<=ce);ce=r.unstable_now(),typeof re=="function"?g.callback=re:g===t(h)&&s(h),N(ce)}else s(h);g=t(h)}if(g!==null)var Pe=!0;else{var Z=t(m);Z!==null&&fe(R,Z.startTime-ce),Pe=!1}return Pe}finally{g=null,v=le,M=!1}}var U=!1,I=null,H=-1,P=5,C=-1;function O(){return!(r.unstable_now()-C<P)}function te(){if(I!==null){var z=r.unstable_now();C=z;var ce=!0;try{ce=I(!0,z)}finally{ce?q():(U=!1,I=null)}}else U=!1}var q;if(typeof L=="function")q=function(){L(te)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,ue=de.port2;de.port1.onmessage=te,q=function(){ue.postMessage(null)}}else q=function(){y(te,0)};function se(z){I=z,U||(U=!0,q())}function fe(z,ce){H=y(function(){z(r.unstable_now())},ce)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(z){z.callback=null},r.unstable_continueExecution=function(){w||M||(w=!0,se(X))},r.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<z?Math.floor(1e3/z):5},r.unstable_getCurrentPriorityLevel=function(){return v},r.unstable_getFirstCallbackNode=function(){return t(h)},r.unstable_next=function(z){switch(v){case 1:case 2:case 3:var ce=3;break;default:ce=v}var le=v;v=ce;try{return z()}finally{v=le}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(z,ce){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var le=v;v=z;try{return ce()}finally{v=le}},r.unstable_scheduleCallback=function(z,ce,le){var k=r.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?k+le:k):le=k,z){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=le+re,z={id:x++,callback:ce,priorityLevel:z,startTime:le,expirationTime:re,sortIndex:-1},le>k?(z.sortIndex=le,e(m,z),t(h)===null&&z===t(m)&&(b?(_(H),H=-1):b=!0,fe(R,le-k))):(z.sortIndex=re,e(h,z),w||M||(w=!0,se(X))),z},r.unstable_shouldYield=O,r.unstable_wrapCallback=function(z){var ce=v;return function(){var le=v;v=ce;try{return z.apply(this,arguments)}finally{v=le}}}})(Vu)),Vu}var lm;function o_(){return lm||(lm=1,Hu.exports=a_()),Hu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cm;function l_(){if(cm)return kn;cm=1;var r=hf(),e=o_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)s.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},g={};function v(n){return h.call(g,n)?!0:h.call(x,n)?!1:m.test(n)?g[n]=!0:(x[n]=!0,!1)}function M(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,a,c){if(i===null||typeof i>"u"||M(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function b(n,i,a,c,f,p,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=p,this.removeEmptyString=E}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new b(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new b(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new b(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new b(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new b(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new b(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new b(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new b(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new b(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,L);y[i]=new b(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,L);y[i]=new b(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,L);y[i]=new b(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new b(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new b("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new b(n,1,!1,n.toLowerCase(),null,!0,!0)});function N(n,i,a,c){var f=y.hasOwnProperty(i)?y[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,f,c)&&(a=null),c||f===null?v(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,c=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var R=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,X=Symbol.for("react.element"),U=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),O=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),de=Symbol.for("react.suspense_list"),ue=Symbol.for("react.memo"),se=Symbol.for("react.lazy"),fe=Symbol.for("react.offscreen"),z=Symbol.iterator;function ce(n){return n===null||typeof n!="object"?null:(n=z&&n[z]||n["@@iterator"],typeof n=="function"?n:null)}var le=Object.assign,k;function re(n){if(k===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+n}var Pe=!1;function Z(n,i){if(!n||Pe)return"";Pe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ae){var c=ae}Reflect.construct(n,[],i)}else{try{i.call()}catch(ae){c=ae}n.call(i.prototype)}else{try{throw Error()}catch(ae){c=ae}n()}}catch(ae){if(ae&&c&&typeof ae.stack=="string"){for(var f=ae.stack.split(`
`),p=c.stack.split(`
`),E=f.length-1,F=p.length-1;1<=E&&0<=F&&f[E]!==p[F];)F--;for(;1<=E&&0<=F;E--,F--)if(f[E]!==p[F]){if(E!==1||F!==1)do if(E--,F--,0>F||f[E]!==p[F]){var V=`
`+f[E].replace(" at new "," at ");return n.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",n.displayName)),V}while(1<=E&&0<=F);break}}}finally{Pe=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?re(n):""}function pe(n){switch(n.tag){case 5:return re(n.type);case 16:return re("Lazy");case 13:return re("Suspense");case 19:return re("SuspenseList");case 0:case 2:case 15:return n=Z(n.type,!1),n;case 11:return n=Z(n.type.render,!1),n;case 1:return n=Z(n.type,!0),n;default:return""}}function Me(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case I:return"Fragment";case U:return"Portal";case P:return"Profiler";case H:return"StrictMode";case q:return"Suspense";case de:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case O:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case te:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ue:return i=n.displayName||null,i!==null?i:Me(n.type)||"Memo";case se:i=n._payload,n=n._init;try{return Me(n(i))}catch{}}return null}function _e(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(i);case 8:return i===H?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function ne(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ve(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ie(n){var i=ve(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,p=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(E){c=""+E,p.call(this,E)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(E){c=""+E},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Je(n){n._valueTracker||(n._valueTracker=Ie(n))}function rt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=ve(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Tt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function W(n,i){var a=i.checked;return le({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Vt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=ne(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ut(n,i){i=i.checked,i!=null&&N(n,"checked",i,!1)}function lt(n,i){ut(n,i);var a=ne(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?At(n,i.type,a):i.hasOwnProperty("defaultValue")&&At(n,i.type,ne(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function $e(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function At(n,i,a){(i!=="number"||Tt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ze=Array.isArray;function D(n,i,a,c){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&c&&(n[a].defaultSelected=!0)}else{for(a=""+ne(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function A(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return le({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ee(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ze(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:ne(a)}}function ge(n,i){var a=ne(i.value),c=ne(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function xe(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function me(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ge(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?me(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ne,Fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ne=Ne||document.createElement("div"),Ne.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ne.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ft(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ue=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(n){Ue.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ee[i]=Ee[n]})});function Ye(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Ee.hasOwnProperty(n)&&Ee[n]?(""+i).trim():i+"px"}function et(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,f=Ye(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,f):n[a]=f}}var Be=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ht(n,i){if(i){if(Be[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function it(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xt=null;function j(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ce=null,oe=null,he=null;function Re(n){if(n=La(n)){if(typeof Ce!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Lo(i),Ce(n.stateNode,n.type,i))}}function De(n){oe?he?he.push(n):he=[n]:oe=n}function st(){if(oe){var n=oe,i=he;if(he=oe=null,Re(n),i)for(n=0;n<i.length;n++)Re(i[n])}}function Lt(n,i){return n(i)}function Yt(){}var _t=!1;function Kt(n,i,a){if(_t)return n(i,a);_t=!0;try{return Lt(n,i,a)}finally{_t=!1,(oe!==null||he!==null)&&(Yt(),st())}}function ln(n,i){var a=n.stateNode;if(a===null)return null;var c=Lo(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Oi=!1;if(d)try{var di={};Object.defineProperty(di,"passive",{get:function(){Oi=!0}}),window.addEventListener("test",di,di),window.removeEventListener("test",di,di)}catch{Oi=!1}function Kn(n,i,a,c,f,p,E,F,V){var ae=Array.prototype.slice.call(arguments,3);try{i.apply(a,ae)}catch(Se){this.onError(Se)}}var Zn=!1,Ri=null,fi=!1,hi=null,ms={onError:function(n){Zn=!0,Ri=n}};function lr(n,i,a,c,f,p,E,F,V){Zn=!1,Ri=null,Kn.apply(ms,arguments)}function gs(n,i,a,c,f,p,E,F,V){if(lr.apply(this,arguments),Zn){if(Zn){var ae=Ri;Zn=!1,Ri=null}else throw Error(t(198));fi||(fi=!0,hi=ae)}}function Qn(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function xs(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function zr(n){if(Qn(n)!==n)throw Error(t(188))}function ga(n){var i=n.alternate;if(!i){if(i=Qn(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var f=a.return;if(f===null)break;var p=f.alternate;if(p===null){if(c=f.return,c!==null){a=c;continue}break}if(f.child===p.child){for(p=f.child;p;){if(p===a)return zr(f),n;if(p===c)return zr(f),i;p=p.sibling}throw Error(t(188))}if(a.return!==c.return)a=f,c=p;else{for(var E=!1,F=f.child;F;){if(F===a){E=!0,a=f,c=p;break}if(F===c){E=!0,c=f,a=p;break}F=F.sibling}if(!E){for(F=p.child;F;){if(F===a){E=!0,a=p,c=f;break}if(F===c){E=!0,c=p,a=f;break}F=F.sibling}if(!E)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function T(n){return n=ga(n),n!==null?B(n):null}function B(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=B(n);if(i!==null)return i;n=n.sibling}return null}var Y=e.unstable_scheduleCallback,ie=e.unstable_cancelCallback,$=e.unstable_shouldYield,Te=e.unstable_requestPaint,we=e.unstable_now,je=e.unstable_getCurrentPriorityLevel,ze=e.unstable_ImmediatePriority,at=e.unstable_UserBlockingPriority,ct=e.unstable_NormalPriority,qe=e.unstable_LowPriority,wt=e.unstable_IdlePriority,Dt=null,St=null;function xn(n){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Dt,n,void 0,(n.current.flags&128)===128)}catch{}}var pt=Math.clz32?Math.clz32:Pt,Qe=Math.log,pi=Math.LN2;function Pt(n){return n>>>=0,n===0?32:31-(Qe(n)/pi|0)|0}var _n=64,mi=4194304;function tn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Pi(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,f=n.suspendedLanes,p=n.pingedLanes,E=a&268435455;if(E!==0){var F=E&~f;F!==0?c=tn(F):(p&=E,p!==0&&(c=tn(p)))}else E=a&~f,E!==0?c=tn(E):p!==0&&(c=tn(p));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,p=i&-i,f>=p||f===16&&(p&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-pt(i),f=1<<a,c|=n[a],i&=~f;return c}function Bt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,p=n.pendingLanes;0<p;){var E=31-pt(p),F=1<<E,V=f[E];V===-1?((F&a)===0||(F&c)!==0)&&(f[E]=Bt(F,i)):V<=i&&(n.expiredLanes|=F),p&=~F}}function zi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function An(){var n=_n;return _n<<=1,(_n&4194240)===0&&(_n=64),n}function ei(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Nn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-pt(i),n[i]=a}function xo(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-pt(a),p=1<<f;i[f]=0,c[f]=-1,n[f]=-1,a&=~p}}function oc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-pt(a),f=1<<c;f&i|n[c]&i&&(n[c]|=i),a&=~f}}var It=0;function Ff(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Uf,lc,kf,Bf,Of,cc=!1,_o=[],cr=null,ur=null,dr=null,xa=new Map,_a=new Map,fr=[],T0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function zf(n,i){switch(n){case"focusin":case"focusout":cr=null;break;case"dragenter":case"dragleave":ur=null;break;case"mouseover":case"mouseout":dr=null;break;case"pointerover":case"pointerout":xa.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":_a.delete(i.pointerId)}}function va(n,i,a,c,f,p){return n===null||n.nativeEvent!==p?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:p,targetContainers:[f]},i!==null&&(i=La(i),i!==null&&lc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function b0(n,i,a,c,f){switch(i){case"focusin":return cr=va(cr,n,i,a,c,f),!0;case"dragenter":return ur=va(ur,n,i,a,c,f),!0;case"mouseover":return dr=va(dr,n,i,a,c,f),!0;case"pointerover":var p=f.pointerId;return xa.set(p,va(xa.get(p)||null,n,i,a,c,f)),!0;case"gotpointercapture":return p=f.pointerId,_a.set(p,va(_a.get(p)||null,n,i,a,c,f)),!0}return!1}function Hf(n){var i=Hr(n.target);if(i!==null){var a=Qn(i);if(a!==null){if(i=a.tag,i===13){if(i=xs(a),i!==null){n.blockedOn=i,Of(n.priority,function(){kf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function vo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=dc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);xt=c,a.target.dispatchEvent(c),xt=null}else return i=La(a),i!==null&&lc(i),n.blockedOn=a,!1;i.shift()}return!0}function Vf(n,i,a){vo(n)&&a.delete(i)}function A0(){cc=!1,cr!==null&&vo(cr)&&(cr=null),ur!==null&&vo(ur)&&(ur=null),dr!==null&&vo(dr)&&(dr=null),xa.forEach(Vf),_a.forEach(Vf)}function ya(n,i){n.blockedOn===i&&(n.blockedOn=null,cc||(cc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,A0)))}function Sa(n){function i(f){return ya(f,n)}if(0<_o.length){ya(_o[0],n);for(var a=1;a<_o.length;a++){var c=_o[a];c.blockedOn===n&&(c.blockedOn=null)}}for(cr!==null&&ya(cr,n),ur!==null&&ya(ur,n),dr!==null&&ya(dr,n),xa.forEach(i),_a.forEach(i),a=0;a<fr.length;a++)c=fr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<fr.length&&(a=fr[0],a.blockedOn===null);)Hf(a),a.blockedOn===null&&fr.shift()}var _s=R.ReactCurrentBatchConfig,yo=!0;function C0(n,i,a,c){var f=It,p=_s.transition;_s.transition=null;try{It=1,uc(n,i,a,c)}finally{It=f,_s.transition=p}}function R0(n,i,a,c){var f=It,p=_s.transition;_s.transition=null;try{It=4,uc(n,i,a,c)}finally{It=f,_s.transition=p}}function uc(n,i,a,c){if(yo){var f=dc(n,i,a,c);if(f===null)Cc(n,i,c,So,a),zf(n,c);else if(b0(f,n,i,a,c))c.stopPropagation();else if(zf(n,c),i&4&&-1<T0.indexOf(n)){for(;f!==null;){var p=La(f);if(p!==null&&Uf(p),p=dc(n,i,a,c),p===null&&Cc(n,i,c,So,a),p===f)break;f=p}f!==null&&c.stopPropagation()}else Cc(n,i,c,null,a)}}var So=null;function dc(n,i,a,c){if(So=null,n=j(c),n=Hr(n),n!==null)if(i=Qn(n),i===null)n=null;else if(a=i.tag,a===13){if(n=xs(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return So=n,null}function Gf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(je()){case ze:return 1;case at:return 4;case ct:case qe:return 16;case wt:return 536870912;default:return 16}default:return 16}}var hr=null,fc=null,Mo=null;function jf(){if(Mo)return Mo;var n,i=fc,a=i.length,c,f="value"in hr?hr.value:hr.textContent,p=f.length;for(n=0;n<a&&i[n]===f[n];n++);var E=a-n;for(c=1;c<=E&&i[a-c]===f[p-c];c++);return Mo=f.slice(n,1<c?1-c:void 0)}function Eo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function wo(){return!0}function Wf(){return!1}function Vn(n){function i(a,c,f,p,E){this._reactName=a,this._targetInst=f,this.type=c,this.nativeEvent=p,this.target=E,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(a=n[F],this[F]=a?a(p):p[F]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?wo:Wf,this.isPropagationStopped=Wf,this}return le(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=wo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=wo)},persist:function(){},isPersistent:wo}),i}var vs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hc=Vn(vs),Ma=le({},vs,{view:0,detail:0}),P0=Vn(Ma),pc,mc,Ea,To=le({},Ma,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ea&&(Ea&&n.type==="mousemove"?(pc=n.screenX-Ea.screenX,mc=n.screenY-Ea.screenY):mc=pc=0,Ea=n),pc)},movementY:function(n){return"movementY"in n?n.movementY:mc}}),Xf=Vn(To),N0=le({},To,{dataTransfer:0}),D0=Vn(N0),L0=le({},Ma,{relatedTarget:0}),gc=Vn(L0),I0=le({},vs,{animationName:0,elapsedTime:0,pseudoElement:0}),F0=Vn(I0),U0=le({},vs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),k0=Vn(U0),B0=le({},vs,{data:0}),Yf=Vn(B0),O0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},z0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},H0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function V0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=H0[n])?!!i[n]:!1}function xc(){return V0}var G0=le({},Ma,{key:function(n){if(n.key){var i=O0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Eo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?z0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xc,charCode:function(n){return n.type==="keypress"?Eo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Eo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),j0=Vn(G0),W0=le({},To,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$f=Vn(W0),X0=le({},Ma,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xc}),Y0=Vn(X0),$0=le({},vs,{propertyName:0,elapsedTime:0,pseudoElement:0}),q0=Vn($0),K0=le({},To,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Z0=Vn(K0),Q0=[9,13,27,32],_c=d&&"CompositionEvent"in window,wa=null;d&&"documentMode"in document&&(wa=document.documentMode);var J0=d&&"TextEvent"in window&&!wa,qf=d&&(!_c||wa&&8<wa&&11>=wa),Kf=" ",Zf=!1;function Qf(n,i){switch(n){case"keyup":return Q0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ys=!1;function ex(n,i){switch(n){case"compositionend":return Jf(i);case"keypress":return i.which!==32?null:(Zf=!0,Kf);case"textInput":return n=i.data,n===Kf&&Zf?null:n;default:return null}}function tx(n,i){if(ys)return n==="compositionend"||!_c&&Qf(n,i)?(n=jf(),Mo=fc=hr=null,ys=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return qf&&i.locale!=="ko"?null:i.data;default:return null}}var nx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function eh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!nx[n.type]:i==="textarea"}function th(n,i,a,c){De(c),i=Po(i,"onChange"),0<i.length&&(a=new hc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Ta=null,ba=null;function ix(n){vh(n,0)}function bo(n){var i=Ts(n);if(rt(i))return n}function rx(n,i){if(n==="change")return i}var nh=!1;if(d){var vc;if(d){var yc="oninput"in document;if(!yc){var ih=document.createElement("div");ih.setAttribute("oninput","return;"),yc=typeof ih.oninput=="function"}vc=yc}else vc=!1;nh=vc&&(!document.documentMode||9<document.documentMode)}function rh(){Ta&&(Ta.detachEvent("onpropertychange",sh),ba=Ta=null)}function sh(n){if(n.propertyName==="value"&&bo(ba)){var i=[];th(i,ba,n,j(n)),Kt(ix,i)}}function sx(n,i,a){n==="focusin"?(rh(),Ta=i,ba=a,Ta.attachEvent("onpropertychange",sh)):n==="focusout"&&rh()}function ax(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return bo(ba)}function ox(n,i){if(n==="click")return bo(i)}function lx(n,i){if(n==="input"||n==="change")return bo(i)}function cx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var gi=typeof Object.is=="function"?Object.is:cx;function Aa(n,i){if(gi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var f=a[c];if(!h.call(i,f)||!gi(n[f],i[f]))return!1}return!0}function ah(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function oh(n,i){var a=ah(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=ah(a)}}function lh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?lh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function ch(){for(var n=window,i=Tt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Tt(n.document)}return i}function Sc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function ux(n){var i=ch(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&lh(a.ownerDocument.documentElement,a)){if(c!==null&&Sc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,p=Math.min(c.start,f);c=c.end===void 0?p:Math.min(c.end,f),!n.extend&&p>c&&(f=c,c=p,p=f),f=oh(a,p);var E=oh(a,c);f&&E&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==E.node||n.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),p>c?(n.addRange(i),n.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var dx=d&&"documentMode"in document&&11>=document.documentMode,Ss=null,Mc=null,Ca=null,Ec=!1;function uh(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ec||Ss==null||Ss!==Tt(c)||(c=Ss,"selectionStart"in c&&Sc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ca&&Aa(Ca,c)||(Ca=c,c=Po(Mc,"onSelect"),0<c.length&&(i=new hc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Ss)))}function Ao(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Ms={animationend:Ao("Animation","AnimationEnd"),animationiteration:Ao("Animation","AnimationIteration"),animationstart:Ao("Animation","AnimationStart"),transitionend:Ao("Transition","TransitionEnd")},wc={},dh={};d&&(dh=document.createElement("div").style,"AnimationEvent"in window||(delete Ms.animationend.animation,delete Ms.animationiteration.animation,delete Ms.animationstart.animation),"TransitionEvent"in window||delete Ms.transitionend.transition);function Co(n){if(wc[n])return wc[n];if(!Ms[n])return n;var i=Ms[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in dh)return wc[n]=i[a];return n}var fh=Co("animationend"),hh=Co("animationiteration"),ph=Co("animationstart"),mh=Co("transitionend"),gh=new Map,xh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function pr(n,i){gh.set(n,i),l(i,[n])}for(var Tc=0;Tc<xh.length;Tc++){var bc=xh[Tc],fx=bc.toLowerCase(),hx=bc[0].toUpperCase()+bc.slice(1);pr(fx,"on"+hx)}pr(fh,"onAnimationEnd"),pr(hh,"onAnimationIteration"),pr(ph,"onAnimationStart"),pr("dblclick","onDoubleClick"),pr("focusin","onFocus"),pr("focusout","onBlur"),pr(mh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ra="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),px=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ra));function _h(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,gs(c,i,void 0,n),n.currentTarget=null}function vh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],f=c.event;c=c.listeners;e:{var p=void 0;if(i)for(var E=c.length-1;0<=E;E--){var F=c[E],V=F.instance,ae=F.currentTarget;if(F=F.listener,V!==p&&f.isPropagationStopped())break e;_h(f,F,ae),p=V}else for(E=0;E<c.length;E++){if(F=c[E],V=F.instance,ae=F.currentTarget,F=F.listener,V!==p&&f.isPropagationStopped())break e;_h(f,F,ae),p=V}}}if(fi)throw n=hi,fi=!1,hi=null,n}function zt(n,i){var a=i[Ic];a===void 0&&(a=i[Ic]=new Set);var c=n+"__bubble";a.has(c)||(yh(i,n,2,!1),a.add(c))}function Ac(n,i,a){var c=0;i&&(c|=4),yh(a,n,c,i)}var Ro="_reactListening"+Math.random().toString(36).slice(2);function Pa(n){if(!n[Ro]){n[Ro]=!0,s.forEach(function(a){a!=="selectionchange"&&(px.has(a)||Ac(a,!1,n),Ac(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Ro]||(i[Ro]=!0,Ac("selectionchange",!1,i))}}function yh(n,i,a,c){switch(Gf(i)){case 1:var f=C0;break;case 4:f=R0;break;default:f=uc}a=f.bind(null,i,a,n),f=void 0,!Oi||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function Cc(n,i,a,c,f){var p=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var E=c.tag;if(E===3||E===4){var F=c.stateNode.containerInfo;if(F===f||F.nodeType===8&&F.parentNode===f)break;if(E===4)for(E=c.return;E!==null;){var V=E.tag;if((V===3||V===4)&&(V=E.stateNode.containerInfo,V===f||V.nodeType===8&&V.parentNode===f))return;E=E.return}for(;F!==null;){if(E=Hr(F),E===null)return;if(V=E.tag,V===5||V===6){c=p=E;continue e}F=F.parentNode}}c=c.return}Kt(function(){var ae=p,Se=j(a),be=[];e:{var ye=gh.get(n);if(ye!==void 0){var ke=hc,He=n;switch(n){case"keypress":if(Eo(a)===0)break e;case"keydown":case"keyup":ke=j0;break;case"focusin":He="focus",ke=gc;break;case"focusout":He="blur",ke=gc;break;case"beforeblur":case"afterblur":ke=gc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ke=Xf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ke=D0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ke=Y0;break;case fh:case hh:case ph:ke=F0;break;case mh:ke=q0;break;case"scroll":ke=P0;break;case"wheel":ke=Z0;break;case"copy":case"cut":case"paste":ke=k0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ke=$f}var We=(i&4)!==0,Zt=!We&&n==="scroll",K=We?ye!==null?ye+"Capture":null:ye;We=[];for(var G=ae,J;G!==null;){J=G;var Ae=J.stateNode;if(J.tag===5&&Ae!==null&&(J=Ae,K!==null&&(Ae=ln(G,K),Ae!=null&&We.push(Na(G,Ae,J)))),Zt)break;G=G.return}0<We.length&&(ye=new ke(ye,He,null,a,Se),be.push({event:ye,listeners:We}))}}if((i&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",ke=n==="mouseout"||n==="pointerout",ye&&a!==xt&&(He=a.relatedTarget||a.fromElement)&&(Hr(He)||He[Hi]))break e;if((ke||ye)&&(ye=Se.window===Se?Se:(ye=Se.ownerDocument)?ye.defaultView||ye.parentWindow:window,ke?(He=a.relatedTarget||a.toElement,ke=ae,He=He?Hr(He):null,He!==null&&(Zt=Qn(He),He!==Zt||He.tag!==5&&He.tag!==6)&&(He=null)):(ke=null,He=ae),ke!==He)){if(We=Xf,Ae="onMouseLeave",K="onMouseEnter",G="mouse",(n==="pointerout"||n==="pointerover")&&(We=$f,Ae="onPointerLeave",K="onPointerEnter",G="pointer"),Zt=ke==null?ye:Ts(ke),J=He==null?ye:Ts(He),ye=new We(Ae,G+"leave",ke,a,Se),ye.target=Zt,ye.relatedTarget=J,Ae=null,Hr(Se)===ae&&(We=new We(K,G+"enter",He,a,Se),We.target=J,We.relatedTarget=Zt,Ae=We),Zt=Ae,ke&&He)t:{for(We=ke,K=He,G=0,J=We;J;J=Es(J))G++;for(J=0,Ae=K;Ae;Ae=Es(Ae))J++;for(;0<G-J;)We=Es(We),G--;for(;0<J-G;)K=Es(K),J--;for(;G--;){if(We===K||K!==null&&We===K.alternate)break t;We=Es(We),K=Es(K)}We=null}else We=null;ke!==null&&Sh(be,ye,ke,We,!1),He!==null&&Zt!==null&&Sh(be,Zt,He,We,!0)}}e:{if(ye=ae?Ts(ae):window,ke=ye.nodeName&&ye.nodeName.toLowerCase(),ke==="select"||ke==="input"&&ye.type==="file")var Ke=rx;else if(eh(ye))if(nh)Ke=lx;else{Ke=ax;var tt=sx}else(ke=ye.nodeName)&&ke.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(Ke=ox);if(Ke&&(Ke=Ke(n,ae))){th(be,Ke,a,Se);break e}tt&&tt(n,ye,ae),n==="focusout"&&(tt=ye._wrapperState)&&tt.controlled&&ye.type==="number"&&At(ye,"number",ye.value)}switch(tt=ae?Ts(ae):window,n){case"focusin":(eh(tt)||tt.contentEditable==="true")&&(Ss=tt,Mc=ae,Ca=null);break;case"focusout":Ca=Mc=Ss=null;break;case"mousedown":Ec=!0;break;case"contextmenu":case"mouseup":case"dragend":Ec=!1,uh(be,a,Se);break;case"selectionchange":if(dx)break;case"keydown":case"keyup":uh(be,a,Se)}var nt;if(_c)e:{switch(n){case"compositionstart":var ot="onCompositionStart";break e;case"compositionend":ot="onCompositionEnd";break e;case"compositionupdate":ot="onCompositionUpdate";break e}ot=void 0}else ys?Qf(n,a)&&(ot="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ot="onCompositionStart");ot&&(qf&&a.locale!=="ko"&&(ys||ot!=="onCompositionStart"?ot==="onCompositionEnd"&&ys&&(nt=jf()):(hr=Se,fc="value"in hr?hr.value:hr.textContent,ys=!0)),tt=Po(ae,ot),0<tt.length&&(ot=new Yf(ot,n,null,a,Se),be.push({event:ot,listeners:tt}),nt?ot.data=nt:(nt=Jf(a),nt!==null&&(ot.data=nt)))),(nt=J0?ex(n,a):tx(n,a))&&(ae=Po(ae,"onBeforeInput"),0<ae.length&&(Se=new Yf("onBeforeInput","beforeinput",null,a,Se),be.push({event:Se,listeners:ae}),Se.data=nt))}vh(be,i)})}function Na(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Po(n,i){for(var a=i+"Capture",c=[];n!==null;){var f=n,p=f.stateNode;f.tag===5&&p!==null&&(f=p,p=ln(n,a),p!=null&&c.unshift(Na(n,p,f)),p=ln(n,i),p!=null&&c.push(Na(n,p,f))),n=n.return}return c}function Es(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Sh(n,i,a,c,f){for(var p=i._reactName,E=[];a!==null&&a!==c;){var F=a,V=F.alternate,ae=F.stateNode;if(V!==null&&V===c)break;F.tag===5&&ae!==null&&(F=ae,f?(V=ln(a,p),V!=null&&E.unshift(Na(a,V,F))):f||(V=ln(a,p),V!=null&&E.push(Na(a,V,F)))),a=a.return}E.length!==0&&n.push({event:i,listeners:E})}var mx=/\r\n?/g,gx=/\u0000|\uFFFD/g;function Mh(n){return(typeof n=="string"?n:""+n).replace(mx,`
`).replace(gx,"")}function No(n,i,a){if(i=Mh(i),Mh(n)!==i&&a)throw Error(t(425))}function Do(){}var Rc=null,Pc=null;function Nc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Dc=typeof setTimeout=="function"?setTimeout:void 0,xx=typeof clearTimeout=="function"?clearTimeout:void 0,Eh=typeof Promise=="function"?Promise:void 0,_x=typeof queueMicrotask=="function"?queueMicrotask:typeof Eh<"u"?function(n){return Eh.resolve(null).then(n).catch(vx)}:Dc;function vx(n){setTimeout(function(){throw n})}function Lc(n,i){var a=i,c=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(c===0){n.removeChild(f),Sa(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=f}while(a);Sa(i)}function mr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function wh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var ws=Math.random().toString(36).slice(2),Ni="__reactFiber$"+ws,Da="__reactProps$"+ws,Hi="__reactContainer$"+ws,Ic="__reactEvents$"+ws,yx="__reactListeners$"+ws,Sx="__reactHandles$"+ws;function Hr(n){var i=n[Ni];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Hi]||a[Ni]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=wh(n);n!==null;){if(a=n[Ni])return a;n=wh(n)}return i}n=a,a=n.parentNode}return null}function La(n){return n=n[Ni]||n[Hi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ts(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Lo(n){return n[Da]||null}var Fc=[],bs=-1;function gr(n){return{current:n}}function Ht(n){0>bs||(n.current=Fc[bs],Fc[bs]=null,bs--)}function Ot(n,i){bs++,Fc[bs]=n.current,n.current=i}var xr={},vn=gr(xr),Dn=gr(!1),Vr=xr;function As(n,i){var a=n.type.contextTypes;if(!a)return xr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},p;for(p in a)f[p]=i[p];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Ln(n){return n=n.childContextTypes,n!=null}function Io(){Ht(Dn),Ht(vn)}function Th(n,i,a){if(vn.current!==xr)throw Error(t(168));Ot(vn,i),Ot(Dn,a)}function bh(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,_e(n)||"Unknown",f));return le({},a,c)}function Fo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||xr,Vr=vn.current,Ot(vn,n),Ot(Dn,Dn.current),!0}function Ah(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=bh(n,i,Vr),c.__reactInternalMemoizedMergedChildContext=n,Ht(Dn),Ht(vn),Ot(vn,n)):Ht(Dn),Ot(Dn,a)}var Vi=null,Uo=!1,Uc=!1;function Ch(n){Vi===null?Vi=[n]:Vi.push(n)}function Mx(n){Uo=!0,Ch(n)}function _r(){if(!Uc&&Vi!==null){Uc=!0;var n=0,i=It;try{var a=Vi;for(It=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Vi=null,Uo=!1}catch(f){throw Vi!==null&&(Vi=Vi.slice(n+1)),Y(ze,_r),f}finally{It=i,Uc=!1}}return null}var Cs=[],Rs=0,ko=null,Bo=0,ti=[],ni=0,Gr=null,Gi=1,ji="";function jr(n,i){Cs[Rs++]=Bo,Cs[Rs++]=ko,ko=n,Bo=i}function Rh(n,i,a){ti[ni++]=Gi,ti[ni++]=ji,ti[ni++]=Gr,Gr=n;var c=Gi;n=ji;var f=32-pt(c)-1;c&=~(1<<f),a+=1;var p=32-pt(i)+f;if(30<p){var E=f-f%5;p=(c&(1<<E)-1).toString(32),c>>=E,f-=E,Gi=1<<32-pt(i)+f|a<<f|c,ji=p+n}else Gi=1<<p|a<<f|c,ji=n}function kc(n){n.return!==null&&(jr(n,1),Rh(n,1,0))}function Bc(n){for(;n===ko;)ko=Cs[--Rs],Cs[Rs]=null,Bo=Cs[--Rs],Cs[Rs]=null;for(;n===Gr;)Gr=ti[--ni],ti[ni]=null,ji=ti[--ni],ti[ni]=null,Gi=ti[--ni],ti[ni]=null}var Gn=null,jn=null,Gt=!1,xi=null;function Ph(n,i){var a=ai(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Nh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Gn=n,jn=mr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Gn=n,jn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Gr!==null?{id:Gi,overflow:ji}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ai(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Gn=n,jn=null,!0):!1;default:return!1}}function Oc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function zc(n){if(Gt){var i=jn;if(i){var a=i;if(!Nh(n,i)){if(Oc(n))throw Error(t(418));i=mr(a.nextSibling);var c=Gn;i&&Nh(n,i)?Ph(c,a):(n.flags=n.flags&-4097|2,Gt=!1,Gn=n)}}else{if(Oc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Gt=!1,Gn=n}}}function Dh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Gn=n}function Oo(n){if(n!==Gn)return!1;if(!Gt)return Dh(n),Gt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Nc(n.type,n.memoizedProps)),i&&(i=jn)){if(Oc(n))throw Lh(),Error(t(418));for(;i;)Ph(n,i),i=mr(i.nextSibling)}if(Dh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){jn=mr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}jn=null}}else jn=Gn?mr(n.stateNode.nextSibling):null;return!0}function Lh(){for(var n=jn;n;)n=mr(n.nextSibling)}function Ps(){jn=Gn=null,Gt=!1}function Hc(n){xi===null?xi=[n]:xi.push(n)}var Ex=R.ReactCurrentBatchConfig;function Ia(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var f=c,p=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(E){var F=f.refs;E===null?delete F[p]:F[p]=E},i._stringRef=p,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function zo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Ih(n){var i=n._init;return i(n._payload)}function Fh(n){function i(K,G){if(n){var J=K.deletions;J===null?(K.deletions=[G],K.flags|=16):J.push(G)}}function a(K,G){if(!n)return null;for(;G!==null;)i(K,G),G=G.sibling;return null}function c(K,G){for(K=new Map;G!==null;)G.key!==null?K.set(G.key,G):K.set(G.index,G),G=G.sibling;return K}function f(K,G){return K=br(K,G),K.index=0,K.sibling=null,K}function p(K,G,J){return K.index=J,n?(J=K.alternate,J!==null?(J=J.index,J<G?(K.flags|=2,G):J):(K.flags|=2,G)):(K.flags|=1048576,G)}function E(K){return n&&K.alternate===null&&(K.flags|=2),K}function F(K,G,J,Ae){return G===null||G.tag!==6?(G=Du(J,K.mode,Ae),G.return=K,G):(G=f(G,J),G.return=K,G)}function V(K,G,J,Ae){var Ke=J.type;return Ke===I?Se(K,G,J.props.children,Ae,J.key):G!==null&&(G.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===se&&Ih(Ke)===G.type)?(Ae=f(G,J.props),Ae.ref=Ia(K,G,J),Ae.return=K,Ae):(Ae=ul(J.type,J.key,J.props,null,K.mode,Ae),Ae.ref=Ia(K,G,J),Ae.return=K,Ae)}function ae(K,G,J,Ae){return G===null||G.tag!==4||G.stateNode.containerInfo!==J.containerInfo||G.stateNode.implementation!==J.implementation?(G=Lu(J,K.mode,Ae),G.return=K,G):(G=f(G,J.children||[]),G.return=K,G)}function Se(K,G,J,Ae,Ke){return G===null||G.tag!==7?(G=Qr(J,K.mode,Ae,Ke),G.return=K,G):(G=f(G,J),G.return=K,G)}function be(K,G,J){if(typeof G=="string"&&G!==""||typeof G=="number")return G=Du(""+G,K.mode,J),G.return=K,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case X:return J=ul(G.type,G.key,G.props,null,K.mode,J),J.ref=Ia(K,null,G),J.return=K,J;case U:return G=Lu(G,K.mode,J),G.return=K,G;case se:var Ae=G._init;return be(K,Ae(G._payload),J)}if(Ze(G)||ce(G))return G=Qr(G,K.mode,J,null),G.return=K,G;zo(K,G)}return null}function ye(K,G,J,Ae){var Ke=G!==null?G.key:null;if(typeof J=="string"&&J!==""||typeof J=="number")return Ke!==null?null:F(K,G,""+J,Ae);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case X:return J.key===Ke?V(K,G,J,Ae):null;case U:return J.key===Ke?ae(K,G,J,Ae):null;case se:return Ke=J._init,ye(K,G,Ke(J._payload),Ae)}if(Ze(J)||ce(J))return Ke!==null?null:Se(K,G,J,Ae,null);zo(K,J)}return null}function ke(K,G,J,Ae,Ke){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return K=K.get(J)||null,F(G,K,""+Ae,Ke);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case X:return K=K.get(Ae.key===null?J:Ae.key)||null,V(G,K,Ae,Ke);case U:return K=K.get(Ae.key===null?J:Ae.key)||null,ae(G,K,Ae,Ke);case se:var tt=Ae._init;return ke(K,G,J,tt(Ae._payload),Ke)}if(Ze(Ae)||ce(Ae))return K=K.get(J)||null,Se(G,K,Ae,Ke,null);zo(G,Ae)}return null}function He(K,G,J,Ae){for(var Ke=null,tt=null,nt=G,ot=G=0,dn=null;nt!==null&&ot<J.length;ot++){nt.index>ot?(dn=nt,nt=null):dn=nt.sibling;var Nt=ye(K,nt,J[ot],Ae);if(Nt===null){nt===null&&(nt=dn);break}n&&nt&&Nt.alternate===null&&i(K,nt),G=p(Nt,G,ot),tt===null?Ke=Nt:tt.sibling=Nt,tt=Nt,nt=dn}if(ot===J.length)return a(K,nt),Gt&&jr(K,ot),Ke;if(nt===null){for(;ot<J.length;ot++)nt=be(K,J[ot],Ae),nt!==null&&(G=p(nt,G,ot),tt===null?Ke=nt:tt.sibling=nt,tt=nt);return Gt&&jr(K,ot),Ke}for(nt=c(K,nt);ot<J.length;ot++)dn=ke(nt,K,ot,J[ot],Ae),dn!==null&&(n&&dn.alternate!==null&&nt.delete(dn.key===null?ot:dn.key),G=p(dn,G,ot),tt===null?Ke=dn:tt.sibling=dn,tt=dn);return n&&nt.forEach(function(Ar){return i(K,Ar)}),Gt&&jr(K,ot),Ke}function We(K,G,J,Ae){var Ke=ce(J);if(typeof Ke!="function")throw Error(t(150));if(J=Ke.call(J),J==null)throw Error(t(151));for(var tt=Ke=null,nt=G,ot=G=0,dn=null,Nt=J.next();nt!==null&&!Nt.done;ot++,Nt=J.next()){nt.index>ot?(dn=nt,nt=null):dn=nt.sibling;var Ar=ye(K,nt,Nt.value,Ae);if(Ar===null){nt===null&&(nt=dn);break}n&&nt&&Ar.alternate===null&&i(K,nt),G=p(Ar,G,ot),tt===null?Ke=Ar:tt.sibling=Ar,tt=Ar,nt=dn}if(Nt.done)return a(K,nt),Gt&&jr(K,ot),Ke;if(nt===null){for(;!Nt.done;ot++,Nt=J.next())Nt=be(K,Nt.value,Ae),Nt!==null&&(G=p(Nt,G,ot),tt===null?Ke=Nt:tt.sibling=Nt,tt=Nt);return Gt&&jr(K,ot),Ke}for(nt=c(K,nt);!Nt.done;ot++,Nt=J.next())Nt=ke(nt,K,ot,Nt.value,Ae),Nt!==null&&(n&&Nt.alternate!==null&&nt.delete(Nt.key===null?ot:Nt.key),G=p(Nt,G,ot),tt===null?Ke=Nt:tt.sibling=Nt,tt=Nt);return n&&nt.forEach(function(n_){return i(K,n_)}),Gt&&jr(K,ot),Ke}function Zt(K,G,J,Ae){if(typeof J=="object"&&J!==null&&J.type===I&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case X:e:{for(var Ke=J.key,tt=G;tt!==null;){if(tt.key===Ke){if(Ke=J.type,Ke===I){if(tt.tag===7){a(K,tt.sibling),G=f(tt,J.props.children),G.return=K,K=G;break e}}else if(tt.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===se&&Ih(Ke)===tt.type){a(K,tt.sibling),G=f(tt,J.props),G.ref=Ia(K,tt,J),G.return=K,K=G;break e}a(K,tt);break}else i(K,tt);tt=tt.sibling}J.type===I?(G=Qr(J.props.children,K.mode,Ae,J.key),G.return=K,K=G):(Ae=ul(J.type,J.key,J.props,null,K.mode,Ae),Ae.ref=Ia(K,G,J),Ae.return=K,K=Ae)}return E(K);case U:e:{for(tt=J.key;G!==null;){if(G.key===tt)if(G.tag===4&&G.stateNode.containerInfo===J.containerInfo&&G.stateNode.implementation===J.implementation){a(K,G.sibling),G=f(G,J.children||[]),G.return=K,K=G;break e}else{a(K,G);break}else i(K,G);G=G.sibling}G=Lu(J,K.mode,Ae),G.return=K,K=G}return E(K);case se:return tt=J._init,Zt(K,G,tt(J._payload),Ae)}if(Ze(J))return He(K,G,J,Ae);if(ce(J))return We(K,G,J,Ae);zo(K,J)}return typeof J=="string"&&J!==""||typeof J=="number"?(J=""+J,G!==null&&G.tag===6?(a(K,G.sibling),G=f(G,J),G.return=K,K=G):(a(K,G),G=Du(J,K.mode,Ae),G.return=K,K=G),E(K)):a(K,G)}return Zt}var Ns=Fh(!0),Uh=Fh(!1),Ho=gr(null),Vo=null,Ds=null,Vc=null;function Gc(){Vc=Ds=Vo=null}function jc(n){var i=Ho.current;Ht(Ho),n._currentValue=i}function Wc(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Ls(n,i){Vo=n,Vc=Ds=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(In=!0),n.firstContext=null)}function ii(n){var i=n._currentValue;if(Vc!==n)if(n={context:n,memoizedValue:i,next:null},Ds===null){if(Vo===null)throw Error(t(308));Ds=n,Vo.dependencies={lanes:0,firstContext:n}}else Ds=Ds.next=n;return i}var Wr=null;function Xc(n){Wr===null?Wr=[n]:Wr.push(n)}function kh(n,i,a,c){var f=i.interleaved;return f===null?(a.next=a,Xc(i)):(a.next=f.next,f.next=a),i.interleaved=a,Wi(n,c)}function Wi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var vr=!1;function Yc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Bh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Xi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function yr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Ct&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Wi(n,a)}return f=c.interleaved,f===null?(i.next=i,Xc(c)):(i.next=f.next,f.next=i),c.interleaved=i,Wi(n,a)}function Go(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,oc(n,a)}}function Oh(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var f=null,p=null;if(a=a.firstBaseUpdate,a!==null){do{var E={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};p===null?f=p=E:p=p.next=E,a=a.next}while(a!==null);p===null?f=p=i:p=p.next=i}else f=p=i;a={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:p,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function jo(n,i,a,c){var f=n.updateQueue;vr=!1;var p=f.firstBaseUpdate,E=f.lastBaseUpdate,F=f.shared.pending;if(F!==null){f.shared.pending=null;var V=F,ae=V.next;V.next=null,E===null?p=ae:E.next=ae,E=V;var Se=n.alternate;Se!==null&&(Se=Se.updateQueue,F=Se.lastBaseUpdate,F!==E&&(F===null?Se.firstBaseUpdate=ae:F.next=ae,Se.lastBaseUpdate=V))}if(p!==null){var be=f.baseState;E=0,Se=ae=V=null,F=p;do{var ye=F.lane,ke=F.eventTime;if((c&ye)===ye){Se!==null&&(Se=Se.next={eventTime:ke,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var He=n,We=F;switch(ye=i,ke=a,We.tag){case 1:if(He=We.payload,typeof He=="function"){be=He.call(ke,be,ye);break e}be=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=We.payload,ye=typeof He=="function"?He.call(ke,be,ye):He,ye==null)break e;be=le({},be,ye);break e;case 2:vr=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,ye=f.effects,ye===null?f.effects=[F]:ye.push(F))}else ke={eventTime:ke,lane:ye,tag:F.tag,payload:F.payload,callback:F.callback,next:null},Se===null?(ae=Se=ke,V=be):Se=Se.next=ke,E|=ye;if(F=F.next,F===null){if(F=f.shared.pending,F===null)break;ye=F,F=ye.next,ye.next=null,f.lastBaseUpdate=ye,f.shared.pending=null}}while(!0);if(Se===null&&(V=be),f.baseState=V,f.firstBaseUpdate=ae,f.lastBaseUpdate=Se,i=f.shared.interleaved,i!==null){f=i;do E|=f.lane,f=f.next;while(f!==i)}else p===null&&(f.shared.lanes=0);$r|=E,n.lanes=E,n.memoizedState=be}}function zh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=a,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var Fa={},Di=gr(Fa),Ua=gr(Fa),ka=gr(Fa);function Xr(n){if(n===Fa)throw Error(t(174));return n}function $c(n,i){switch(Ot(ka,i),Ot(Ua,n),Ot(Di,Fa),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ge(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ge(i,n)}Ht(Di),Ot(Di,i)}function Is(){Ht(Di),Ht(Ua),Ht(ka)}function Hh(n){Xr(ka.current);var i=Xr(Di.current),a=Ge(i,n.type);i!==a&&(Ot(Ua,n),Ot(Di,a))}function qc(n){Ua.current===n&&(Ht(Di),Ht(Ua))}var jt=gr(0);function Wo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Kc=[];function Zc(){for(var n=0;n<Kc.length;n++)Kc[n]._workInProgressVersionPrimary=null;Kc.length=0}var Xo=R.ReactCurrentDispatcher,Qc=R.ReactCurrentBatchConfig,Yr=0,Wt=null,nn=null,cn=null,Yo=!1,Ba=!1,Oa=0,wx=0;function yn(){throw Error(t(321))}function Jc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!gi(n[a],i[a]))return!1;return!0}function eu(n,i,a,c,f,p){if(Yr=p,Wt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Xo.current=n===null||n.memoizedState===null?Cx:Rx,n=a(c,f),Ba){p=0;do{if(Ba=!1,Oa=0,25<=p)throw Error(t(301));p+=1,cn=nn=null,i.updateQueue=null,Xo.current=Px,n=a(c,f)}while(Ba)}if(Xo.current=Ko,i=nn!==null&&nn.next!==null,Yr=0,cn=nn=Wt=null,Yo=!1,i)throw Error(t(300));return n}function tu(){var n=Oa!==0;return Oa=0,n}function Li(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?Wt.memoizedState=cn=n:cn=cn.next=n,cn}function ri(){if(nn===null){var n=Wt.alternate;n=n!==null?n.memoizedState:null}else n=nn.next;var i=cn===null?Wt.memoizedState:cn.next;if(i!==null)cn=i,nn=n;else{if(n===null)throw Error(t(310));nn=n,n={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},cn===null?Wt.memoizedState=cn=n:cn=cn.next=n}return cn}function za(n,i){return typeof i=="function"?i(n):i}function nu(n){var i=ri(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=nn,f=c.baseQueue,p=a.pending;if(p!==null){if(f!==null){var E=f.next;f.next=p.next,p.next=E}c.baseQueue=f=p,a.pending=null}if(f!==null){p=f.next,c=c.baseState;var F=E=null,V=null,ae=p;do{var Se=ae.lane;if((Yr&Se)===Se)V!==null&&(V=V.next={lane:0,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null}),c=ae.hasEagerState?ae.eagerState:n(c,ae.action);else{var be={lane:Se,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null};V===null?(F=V=be,E=c):V=V.next=be,Wt.lanes|=Se,$r|=Se}ae=ae.next}while(ae!==null&&ae!==p);V===null?E=c:V.next=F,gi(c,i.memoizedState)||(In=!0),i.memoizedState=c,i.baseState=E,i.baseQueue=V,a.lastRenderedState=c}if(n=a.interleaved,n!==null){f=n;do p=f.lane,Wt.lanes|=p,$r|=p,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function iu(n){var i=ri(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,f=a.pending,p=i.memoizedState;if(f!==null){a.pending=null;var E=f=f.next;do p=n(p,E.action),E=E.next;while(E!==f);gi(p,i.memoizedState)||(In=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),a.lastRenderedState=p}return[p,c]}function Vh(){}function Gh(n,i){var a=Wt,c=ri(),f=i(),p=!gi(c.memoizedState,f);if(p&&(c.memoizedState=f,In=!0),c=c.queue,ru(Xh.bind(null,a,c,n),[n]),c.getSnapshot!==i||p||cn!==null&&cn.memoizedState.tag&1){if(a.flags|=2048,Ha(9,Wh.bind(null,a,c,f,i),void 0,null),un===null)throw Error(t(349));(Yr&30)!==0||jh(a,i,f)}return f}function jh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Wh(n,i,a,c){i.value=a,i.getSnapshot=c,Yh(i)&&$h(n)}function Xh(n,i,a){return a(function(){Yh(i)&&$h(n)})}function Yh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!gi(n,a)}catch{return!0}}function $h(n){var i=Wi(n,1);i!==null&&Si(i,n,1,-1)}function qh(n){var i=Li();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:za,lastRenderedState:n},i.queue=n,n=n.dispatch=Ax.bind(null,Wt,n),[i.memoizedState,n]}function Ha(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Kh(){return ri().memoizedState}function $o(n,i,a,c){var f=Li();Wt.flags|=n,f.memoizedState=Ha(1|i,a,void 0,c===void 0?null:c)}function qo(n,i,a,c){var f=ri();c=c===void 0?null:c;var p=void 0;if(nn!==null){var E=nn.memoizedState;if(p=E.destroy,c!==null&&Jc(c,E.deps)){f.memoizedState=Ha(i,a,p,c);return}}Wt.flags|=n,f.memoizedState=Ha(1|i,a,p,c)}function Zh(n,i){return $o(8390656,8,n,i)}function ru(n,i){return qo(2048,8,n,i)}function Qh(n,i){return qo(4,2,n,i)}function Jh(n,i){return qo(4,4,n,i)}function ep(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function tp(n,i,a){return a=a!=null?a.concat([n]):null,qo(4,4,ep.bind(null,i,n),a)}function su(){}function np(n,i){var a=ri();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Jc(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function ip(n,i){var a=ri();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Jc(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function rp(n,i,a){return(Yr&21)===0?(n.baseState&&(n.baseState=!1,In=!0),n.memoizedState=a):(gi(a,i)||(a=An(),Wt.lanes|=a,$r|=a,n.baseState=!0),i)}function Tx(n,i){var a=It;It=a!==0&&4>a?a:4,n(!0);var c=Qc.transition;Qc.transition={};try{n(!1),i()}finally{It=a,Qc.transition=c}}function sp(){return ri().memoizedState}function bx(n,i,a){var c=wr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},ap(n))op(i,a);else if(a=kh(n,i,a,c),a!==null){var f=Rn();Si(a,n,c,f),lp(a,i,c)}}function Ax(n,i,a){var c=wr(n),f={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(ap(n))op(i,f);else{var p=n.alternate;if(n.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var E=i.lastRenderedState,F=p(E,a);if(f.hasEagerState=!0,f.eagerState=F,gi(F,E)){var V=i.interleaved;V===null?(f.next=f,Xc(i)):(f.next=V.next,V.next=f),i.interleaved=f;return}}catch{}finally{}a=kh(n,i,f,c),a!==null&&(f=Rn(),Si(a,n,c,f),lp(a,i,c))}}function ap(n){var i=n.alternate;return n===Wt||i!==null&&i===Wt}function op(n,i){Ba=Yo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function lp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,oc(n,a)}}var Ko={readContext:ii,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},Cx={readContext:ii,useCallback:function(n,i){return Li().memoizedState=[n,i===void 0?null:i],n},useContext:ii,useEffect:Zh,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,$o(4194308,4,ep.bind(null,i,n),a)},useLayoutEffect:function(n,i){return $o(4194308,4,n,i)},useInsertionEffect:function(n,i){return $o(4,2,n,i)},useMemo:function(n,i){var a=Li();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Li();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=bx.bind(null,Wt,n),[c.memoizedState,n]},useRef:function(n){var i=Li();return n={current:n},i.memoizedState=n},useState:qh,useDebugValue:su,useDeferredValue:function(n){return Li().memoizedState=n},useTransition:function(){var n=qh(!1),i=n[0];return n=Tx.bind(null,n[1]),Li().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Wt,f=Li();if(Gt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),un===null)throw Error(t(349));(Yr&30)!==0||jh(c,i,a)}f.memoizedState=a;var p={value:a,getSnapshot:i};return f.queue=p,Zh(Xh.bind(null,c,p,n),[n]),c.flags|=2048,Ha(9,Wh.bind(null,c,p,a,i),void 0,null),a},useId:function(){var n=Li(),i=un.identifierPrefix;if(Gt){var a=ji,c=Gi;a=(c&~(1<<32-pt(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Oa++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=wx++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Rx={readContext:ii,useCallback:np,useContext:ii,useEffect:ru,useImperativeHandle:tp,useInsertionEffect:Qh,useLayoutEffect:Jh,useMemo:ip,useReducer:nu,useRef:Kh,useState:function(){return nu(za)},useDebugValue:su,useDeferredValue:function(n){var i=ri();return rp(i,nn.memoizedState,n)},useTransition:function(){var n=nu(za)[0],i=ri().memoizedState;return[n,i]},useMutableSource:Vh,useSyncExternalStore:Gh,useId:sp,unstable_isNewReconciler:!1},Px={readContext:ii,useCallback:np,useContext:ii,useEffect:ru,useImperativeHandle:tp,useInsertionEffect:Qh,useLayoutEffect:Jh,useMemo:ip,useReducer:iu,useRef:Kh,useState:function(){return iu(za)},useDebugValue:su,useDeferredValue:function(n){var i=ri();return nn===null?i.memoizedState=n:rp(i,nn.memoizedState,n)},useTransition:function(){var n=iu(za)[0],i=ri().memoizedState;return[n,i]},useMutableSource:Vh,useSyncExternalStore:Gh,useId:sp,unstable_isNewReconciler:!1};function _i(n,i){if(n&&n.defaultProps){i=le({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function au(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:le({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Zo={isMounted:function(n){return(n=n._reactInternals)?Qn(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Rn(),f=wr(n),p=Xi(c,f);p.payload=i,a!=null&&(p.callback=a),i=yr(n,p,f),i!==null&&(Si(i,n,f,c),Go(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Rn(),f=wr(n),p=Xi(c,f);p.tag=1,p.payload=i,a!=null&&(p.callback=a),i=yr(n,p,f),i!==null&&(Si(i,n,f,c),Go(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Rn(),c=wr(n),f=Xi(a,c);f.tag=2,i!=null&&(f.callback=i),i=yr(n,f,c),i!==null&&(Si(i,n,c,a),Go(i,n,c))}};function cp(n,i,a,c,f,p,E){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,p,E):i.prototype&&i.prototype.isPureReactComponent?!Aa(a,c)||!Aa(f,p):!0}function up(n,i,a){var c=!1,f=xr,p=i.contextType;return typeof p=="object"&&p!==null?p=ii(p):(f=Ln(i)?Vr:vn.current,c=i.contextTypes,p=(c=c!=null)?As(n,f):xr),i=new i(a,p),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Zo,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=p),i}function dp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Zo.enqueueReplaceState(i,i.state,null)}function ou(n,i,a,c){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},Yc(n);var p=i.contextType;typeof p=="object"&&p!==null?f.context=ii(p):(p=Ln(i)?Vr:vn.current,f.context=As(n,p)),f.state=n.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(au(n,i,p,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Zo.enqueueReplaceState(f,f.state,null),jo(n,a,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function Fs(n,i){try{var a="",c=i;do a+=pe(c),c=c.return;while(c);var f=a}catch(p){f=`
Error generating stack: `+p.message+`
`+p.stack}return{value:n,source:i,stack:f,digest:null}}function lu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function cu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Nx=typeof WeakMap=="function"?WeakMap:Map;function fp(n,i,a){a=Xi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){rl||(rl=!0,wu=c),cu(n,i)},a}function hp(n,i,a){a=Xi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;a.payload=function(){return c(f)},a.callback=function(){cu(n,i)}}var p=n.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(a.callback=function(){cu(n,i),typeof c!="function"&&(Mr===null?Mr=new Set([this]):Mr.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),a}function pp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new Nx;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(a)||(f.add(a),n=Wx.bind(null,n,i,a),i.then(n,n))}function mp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function gp(n,i,a,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Xi(-1,1),i.tag=2,yr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var Dx=R.ReactCurrentOwner,In=!1;function Cn(n,i,a,c){i.child=n===null?Uh(i,null,a,c):Ns(i,n.child,a,c)}function xp(n,i,a,c,f){a=a.render;var p=i.ref;return Ls(i,f),c=eu(n,i,a,c,p,f),a=tu(),n!==null&&!In?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Yi(n,i,f)):(Gt&&a&&kc(i),i.flags|=1,Cn(n,i,c,f),i.child)}function _p(n,i,a,c,f){if(n===null){var p=a.type;return typeof p=="function"&&!Nu(p)&&p.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=p,vp(n,i,p,c,f)):(n=ul(a.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(p=n.child,(n.lanes&f)===0){var E=p.memoizedProps;if(a=a.compare,a=a!==null?a:Aa,a(E,c)&&n.ref===i.ref)return Yi(n,i,f)}return i.flags|=1,n=br(p,c),n.ref=i.ref,n.return=i,i.child=n}function vp(n,i,a,c,f){if(n!==null){var p=n.memoizedProps;if(Aa(p,c)&&n.ref===i.ref)if(In=!1,i.pendingProps=c=p,(n.lanes&f)!==0)(n.flags&131072)!==0&&(In=!0);else return i.lanes=n.lanes,Yi(n,i,f)}return uu(n,i,a,c,f)}function yp(n,i,a){var c=i.pendingProps,f=c.children,p=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(ks,Wn),Wn|=a;else{if((a&1073741824)===0)return n=p!==null?p.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ot(ks,Wn),Wn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=p!==null?p.baseLanes:a,Ot(ks,Wn),Wn|=c}else p!==null?(c=p.baseLanes|a,i.memoizedState=null):c=a,Ot(ks,Wn),Wn|=c;return Cn(n,i,f,a),i.child}function Sp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function uu(n,i,a,c,f){var p=Ln(a)?Vr:vn.current;return p=As(i,p),Ls(i,f),a=eu(n,i,a,c,p,f),c=tu(),n!==null&&!In?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Yi(n,i,f)):(Gt&&c&&kc(i),i.flags|=1,Cn(n,i,a,f),i.child)}function Mp(n,i,a,c,f){if(Ln(a)){var p=!0;Fo(i)}else p=!1;if(Ls(i,f),i.stateNode===null)Jo(n,i),up(i,a,c),ou(i,a,c,f),c=!0;else if(n===null){var E=i.stateNode,F=i.memoizedProps;E.props=F;var V=E.context,ae=a.contextType;typeof ae=="object"&&ae!==null?ae=ii(ae):(ae=Ln(a)?Vr:vn.current,ae=As(i,ae));var Se=a.getDerivedStateFromProps,be=typeof Se=="function"||typeof E.getSnapshotBeforeUpdate=="function";be||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(F!==c||V!==ae)&&dp(i,E,c,ae),vr=!1;var ye=i.memoizedState;E.state=ye,jo(i,c,E,f),V=i.memoizedState,F!==c||ye!==V||Dn.current||vr?(typeof Se=="function"&&(au(i,a,Se,c),V=i.memoizedState),(F=vr||cp(i,a,F,c,ye,V,ae))?(be||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=V),E.props=c,E.state=V,E.context=ae,c=F):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{E=i.stateNode,Bh(n,i),F=i.memoizedProps,ae=i.type===i.elementType?F:_i(i.type,F),E.props=ae,be=i.pendingProps,ye=E.context,V=a.contextType,typeof V=="object"&&V!==null?V=ii(V):(V=Ln(a)?Vr:vn.current,V=As(i,V));var ke=a.getDerivedStateFromProps;(Se=typeof ke=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(F!==be||ye!==V)&&dp(i,E,c,V),vr=!1,ye=i.memoizedState,E.state=ye,jo(i,c,E,f);var He=i.memoizedState;F!==be||ye!==He||Dn.current||vr?(typeof ke=="function"&&(au(i,a,ke,c),He=i.memoizedState),(ae=vr||cp(i,a,ae,c,ye,He,V)||!1)?(Se||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(c,He,V),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(c,He,V)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||F===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=He),E.props=c,E.state=He,E.context=V,c=ae):(typeof E.componentDidUpdate!="function"||F===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),c=!1)}return du(n,i,a,c,p,f)}function du(n,i,a,c,f,p){Sp(n,i);var E=(i.flags&128)!==0;if(!c&&!E)return f&&Ah(i,a,!1),Yi(n,i,p);c=i.stateNode,Dx.current=i;var F=E&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&E?(i.child=Ns(i,n.child,null,p),i.child=Ns(i,null,F,p)):Cn(n,i,F,p),i.memoizedState=c.state,f&&Ah(i,a,!0),i.child}function Ep(n){var i=n.stateNode;i.pendingContext?Th(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Th(n,i.context,!1),$c(n,i.containerInfo)}function wp(n,i,a,c,f){return Ps(),Hc(f),i.flags|=256,Cn(n,i,a,c),i.child}var fu={dehydrated:null,treeContext:null,retryLane:0};function hu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Tp(n,i,a){var c=i.pendingProps,f=jt.current,p=!1,E=(i.flags&128)!==0,F;if((F=E)||(F=n!==null&&n.memoizedState===null?!1:(f&2)!==0),F?(p=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),Ot(jt,f&1),n===null)return zc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=c.children,n=c.fallback,p?(c=i.mode,p=i.child,E={mode:"hidden",children:E},(c&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=E):p=dl(E,c,0,null),n=Qr(n,c,a,null),p.return=i,n.return=i,p.sibling=n,i.child=p,i.child.memoizedState=hu(a),i.memoizedState=fu,n):pu(i,E));if(f=n.memoizedState,f!==null&&(F=f.dehydrated,F!==null))return Lx(n,i,E,c,F,f,a);if(p){p=c.fallback,E=i.mode,f=n.child,F=f.sibling;var V={mode:"hidden",children:c.children};return(E&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=V,i.deletions=null):(c=br(f,V),c.subtreeFlags=f.subtreeFlags&14680064),F!==null?p=br(F,p):(p=Qr(p,E,a,null),p.flags|=2),p.return=i,c.return=i,c.sibling=p,i.child=c,c=p,p=i.child,E=n.child.memoizedState,E=E===null?hu(a):{baseLanes:E.baseLanes|a,cachePool:null,transitions:E.transitions},p.memoizedState=E,p.childLanes=n.childLanes&~a,i.memoizedState=fu,c}return p=n.child,n=p.sibling,c=br(p,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function pu(n,i){return i=dl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Qo(n,i,a,c){return c!==null&&Hc(c),Ns(i,n.child,null,a),n=pu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Lx(n,i,a,c,f,p,E){if(a)return i.flags&256?(i.flags&=-257,c=lu(Error(t(422))),Qo(n,i,E,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(p=c.fallback,f=i.mode,c=dl({mode:"visible",children:c.children},f,0,null),p=Qr(p,f,E,null),p.flags|=2,c.return=i,p.return=i,c.sibling=p,i.child=c,(i.mode&1)!==0&&Ns(i,n.child,null,E),i.child.memoizedState=hu(E),i.memoizedState=fu,p);if((i.mode&1)===0)return Qo(n,i,E,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var F=c.dgst;return c=F,p=Error(t(419)),c=lu(p,c,void 0),Qo(n,i,E,c)}if(F=(E&n.childLanes)!==0,In||F){if(c=un,c!==null){switch(E&-E){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|E))!==0?0:f,f!==0&&f!==p.retryLane&&(p.retryLane=f,Wi(n,f),Si(c,n,f,-1))}return Pu(),c=lu(Error(t(421))),Qo(n,i,E,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=Xx.bind(null,n),f._reactRetry=i,null):(n=p.treeContext,jn=mr(f.nextSibling),Gn=i,Gt=!0,xi=null,n!==null&&(ti[ni++]=Gi,ti[ni++]=ji,ti[ni++]=Gr,Gi=n.id,ji=n.overflow,Gr=i),i=pu(i,c.children),i.flags|=4096,i)}function bp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Wc(n.return,i,a)}function mu(n,i,a,c,f){var p=n.memoizedState;p===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:f}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=c,p.tail=a,p.tailMode=f)}function Ap(n,i,a){var c=i.pendingProps,f=c.revealOrder,p=c.tail;if(Cn(n,i,c.children,a),c=jt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&bp(n,a,i);else if(n.tag===19)bp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ot(jt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&Wo(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),mu(i,!1,f,a,p);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Wo(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}mu(i,!0,a,null,p);break;case"together":mu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Jo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Yi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),$r|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=br(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=br(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function Ix(n,i,a){switch(i.tag){case 3:Ep(i),Ps();break;case 5:Hh(i);break;case 1:Ln(i.type)&&Fo(i);break;case 4:$c(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;Ot(Ho,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ot(jt,jt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Tp(n,i,a):(Ot(jt,jt.current&1),n=Yi(n,i,a),n!==null?n.sibling:null);Ot(jt,jt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Ap(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Ot(jt,jt.current),c)break;return null;case 22:case 23:return i.lanes=0,yp(n,i,a)}return Yi(n,i,a)}var Cp,gu,Rp,Pp;Cp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},gu=function(){},Rp=function(n,i,a,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,Xr(Di.current);var p=null;switch(a){case"input":f=W(n,f),c=W(n,c),p=[];break;case"select":f=le({},f,{value:void 0}),c=le({},c,{value:void 0}),p=[];break;case"textarea":f=A(n,f),c=A(n,c),p=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Do)}ht(a,c);var E;a=null;for(ae in f)if(!c.hasOwnProperty(ae)&&f.hasOwnProperty(ae)&&f[ae]!=null)if(ae==="style"){var F=f[ae];for(E in F)F.hasOwnProperty(E)&&(a||(a={}),a[E]="")}else ae!=="dangerouslySetInnerHTML"&&ae!=="children"&&ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&ae!=="autoFocus"&&(o.hasOwnProperty(ae)?p||(p=[]):(p=p||[]).push(ae,null));for(ae in c){var V=c[ae];if(F=f!=null?f[ae]:void 0,c.hasOwnProperty(ae)&&V!==F&&(V!=null||F!=null))if(ae==="style")if(F){for(E in F)!F.hasOwnProperty(E)||V&&V.hasOwnProperty(E)||(a||(a={}),a[E]="");for(E in V)V.hasOwnProperty(E)&&F[E]!==V[E]&&(a||(a={}),a[E]=V[E])}else a||(p||(p=[]),p.push(ae,a)),a=V;else ae==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,F=F?F.__html:void 0,V!=null&&F!==V&&(p=p||[]).push(ae,V)):ae==="children"?typeof V!="string"&&typeof V!="number"||(p=p||[]).push(ae,""+V):ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&(o.hasOwnProperty(ae)?(V!=null&&ae==="onScroll"&&zt("scroll",n),p||F===V||(p=[])):(p=p||[]).push(ae,V))}a&&(p=p||[]).push("style",a);var ae=p;(i.updateQueue=ae)&&(i.flags|=4)}},Pp=function(n,i,a,c){a!==c&&(i.flags|=4)};function Va(n,i){if(!Gt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Sn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function Fx(n,i,a){var c=i.pendingProps;switch(Bc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Sn(i),null;case 1:return Ln(i.type)&&Io(),Sn(i),null;case 3:return c=i.stateNode,Is(),Ht(Dn),Ht(vn),Zc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Oo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,xi!==null&&(Au(xi),xi=null))),gu(n,i),Sn(i),null;case 5:qc(i);var f=Xr(ka.current);if(a=i.type,n!==null&&i.stateNode!=null)Rp(n,i,a,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Sn(i),null}if(n=Xr(Di.current),Oo(i)){c=i.stateNode,a=i.type;var p=i.memoizedProps;switch(c[Ni]=i,c[Da]=p,n=(i.mode&1)!==0,a){case"dialog":zt("cancel",c),zt("close",c);break;case"iframe":case"object":case"embed":zt("load",c);break;case"video":case"audio":for(f=0;f<Ra.length;f++)zt(Ra[f],c);break;case"source":zt("error",c);break;case"img":case"image":case"link":zt("error",c),zt("load",c);break;case"details":zt("toggle",c);break;case"input":Vt(c,p),zt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!p.multiple},zt("invalid",c);break;case"textarea":ee(c,p),zt("invalid",c)}ht(a,p),f=null;for(var E in p)if(p.hasOwnProperty(E)){var F=p[E];E==="children"?typeof F=="string"?c.textContent!==F&&(p.suppressHydrationWarning!==!0&&No(c.textContent,F,n),f=["children",F]):typeof F=="number"&&c.textContent!==""+F&&(p.suppressHydrationWarning!==!0&&No(c.textContent,F,n),f=["children",""+F]):o.hasOwnProperty(E)&&F!=null&&E==="onScroll"&&zt("scroll",c)}switch(a){case"input":Je(c),$e(c,p,!0);break;case"textarea":Je(c),xe(c);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(c.onclick=Do)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{E=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=me(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=E.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=E.createElement(a,{is:c.is}):(n=E.createElement(a),a==="select"&&(E=n,c.multiple?E.multiple=!0:c.size&&(E.size=c.size))):n=E.createElementNS(n,a),n[Ni]=i,n[Da]=c,Cp(n,i,!1,!1),i.stateNode=n;e:{switch(E=it(a,c),a){case"dialog":zt("cancel",n),zt("close",n),f=c;break;case"iframe":case"object":case"embed":zt("load",n),f=c;break;case"video":case"audio":for(f=0;f<Ra.length;f++)zt(Ra[f],n);f=c;break;case"source":zt("error",n),f=c;break;case"img":case"image":case"link":zt("error",n),zt("load",n),f=c;break;case"details":zt("toggle",n),f=c;break;case"input":Vt(n,c),f=W(n,c),zt("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=le({},c,{value:void 0}),zt("invalid",n);break;case"textarea":ee(n,c),f=A(n,c),zt("invalid",n);break;default:f=c}ht(a,f),F=f;for(p in F)if(F.hasOwnProperty(p)){var V=F[p];p==="style"?et(n,V):p==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,V!=null&&Fe(n,V)):p==="children"?typeof V=="string"?(a!=="textarea"||V!=="")&&ft(n,V):typeof V=="number"&&ft(n,""+V):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(o.hasOwnProperty(p)?V!=null&&p==="onScroll"&&zt("scroll",n):V!=null&&N(n,p,V,E))}switch(a){case"input":Je(n),$e(n,c,!1);break;case"textarea":Je(n),xe(n);break;case"option":c.value!=null&&n.setAttribute("value",""+ne(c.value));break;case"select":n.multiple=!!c.multiple,p=c.value,p!=null?D(n,!!c.multiple,p,!1):c.defaultValue!=null&&D(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=Do)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Sn(i),null;case 6:if(n&&i.stateNode!=null)Pp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Xr(ka.current),Xr(Di.current),Oo(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ni]=i,(p=c.nodeValue!==a)&&(n=Gn,n!==null))switch(n.tag){case 3:No(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&No(c.nodeValue,a,(n.mode&1)!==0)}p&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ni]=i,i.stateNode=c}return Sn(i),null;case 13:if(Ht(jt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Gt&&jn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Lh(),Ps(),i.flags|=98560,p=!1;else if(p=Oo(i),c!==null&&c.dehydrated!==null){if(n===null){if(!p)throw Error(t(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(t(317));p[Ni]=i}else Ps(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Sn(i),p=!1}else xi!==null&&(Au(xi),xi=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(jt.current&1)!==0?rn===0&&(rn=3):Pu())),i.updateQueue!==null&&(i.flags|=4),Sn(i),null);case 4:return Is(),gu(n,i),n===null&&Pa(i.stateNode.containerInfo),Sn(i),null;case 10:return jc(i.type._context),Sn(i),null;case 17:return Ln(i.type)&&Io(),Sn(i),null;case 19:if(Ht(jt),p=i.memoizedState,p===null)return Sn(i),null;if(c=(i.flags&128)!==0,E=p.rendering,E===null)if(c)Va(p,!1);else{if(rn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(E=Wo(n),E!==null){for(i.flags|=128,Va(p,!1),c=E.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)p=a,n=c,p.flags&=14680066,E=p.alternate,E===null?(p.childLanes=0,p.lanes=n,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=E.childLanes,p.lanes=E.lanes,p.child=E.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=E.memoizedProps,p.memoizedState=E.memoizedState,p.updateQueue=E.updateQueue,p.type=E.type,n=E.dependencies,p.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ot(jt,jt.current&1|2),i.child}n=n.sibling}p.tail!==null&&we()>Bs&&(i.flags|=128,c=!0,Va(p,!1),i.lanes=4194304)}else{if(!c)if(n=Wo(E),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Va(p,!0),p.tail===null&&p.tailMode==="hidden"&&!E.alternate&&!Gt)return Sn(i),null}else 2*we()-p.renderingStartTime>Bs&&a!==1073741824&&(i.flags|=128,c=!0,Va(p,!1),i.lanes=4194304);p.isBackwards?(E.sibling=i.child,i.child=E):(a=p.last,a!==null?a.sibling=E:i.child=E,p.last=E)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=we(),i.sibling=null,a=jt.current,Ot(jt,c?a&1|2:a&1),i):(Sn(i),null);case 22:case 23:return Ru(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Wn&1073741824)!==0&&(Sn(i),i.subtreeFlags&6&&(i.flags|=8192)):Sn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Ux(n,i){switch(Bc(i),i.tag){case 1:return Ln(i.type)&&Io(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Is(),Ht(Dn),Ht(vn),Zc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return qc(i),null;case 13:if(Ht(jt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ps()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ht(jt),null;case 4:return Is(),null;case 10:return jc(i.type._context),null;case 22:case 23:return Ru(),null;case 24:return null;default:return null}}var el=!1,Mn=!1,kx=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function Us(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){$t(n,i,c)}else a.current=null}function xu(n,i,a){try{a()}catch(c){$t(n,i,c)}}var Np=!1;function Bx(n,i){if(Rc=yo,n=ch(),Sc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var f=c.anchorOffset,p=c.focusNode;c=c.focusOffset;try{a.nodeType,p.nodeType}catch{a=null;break e}var E=0,F=-1,V=-1,ae=0,Se=0,be=n,ye=null;t:for(;;){for(var ke;be!==a||f!==0&&be.nodeType!==3||(F=E+f),be!==p||c!==0&&be.nodeType!==3||(V=E+c),be.nodeType===3&&(E+=be.nodeValue.length),(ke=be.firstChild)!==null;)ye=be,be=ke;for(;;){if(be===n)break t;if(ye===a&&++ae===f&&(F=E),ye===p&&++Se===c&&(V=E),(ke=be.nextSibling)!==null)break;be=ye,ye=be.parentNode}be=ke}a=F===-1||V===-1?null:{start:F,end:V}}else a=null}a=a||{start:0,end:0}}else a=null;for(Pc={focusedElem:n,selectionRange:a},yo=!1,Oe=i;Oe!==null;)if(i=Oe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Oe=n;else for(;Oe!==null;){i=Oe;try{var He=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(He!==null){var We=He.memoizedProps,Zt=He.memoizedState,K=i.stateNode,G=K.getSnapshotBeforeUpdate(i.elementType===i.type?We:_i(i.type,We),Zt);K.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var J=i.stateNode.containerInfo;J.nodeType===1?J.textContent="":J.nodeType===9&&J.documentElement&&J.removeChild(J.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){$t(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Oe=n;break}Oe=i.return}return He=Np,Np=!1,He}function Ga(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var p=f.destroy;f.destroy=void 0,p!==void 0&&xu(i,a,p)}f=f.next}while(f!==c)}}function tl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function _u(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Dp(n){var i=n.alternate;i!==null&&(n.alternate=null,Dp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ni],delete i[Da],delete i[Ic],delete i[yx],delete i[Sx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Lp(n){return n.tag===5||n.tag===3||n.tag===4}function Ip(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Lp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function vu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Do));else if(c!==4&&(n=n.child,n!==null))for(vu(n,i,a),n=n.sibling;n!==null;)vu(n,i,a),n=n.sibling}function yu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(yu(n,i,a),n=n.sibling;n!==null;)yu(n,i,a),n=n.sibling}var hn=null,vi=!1;function Sr(n,i,a){for(a=a.child;a!==null;)Fp(n,i,a),a=a.sibling}function Fp(n,i,a){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Dt,a)}catch{}switch(a.tag){case 5:Mn||Us(a,i);case 6:var c=hn,f=vi;hn=null,Sr(n,i,a),hn=c,vi=f,hn!==null&&(vi?(n=hn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):hn.removeChild(a.stateNode));break;case 18:hn!==null&&(vi?(n=hn,a=a.stateNode,n.nodeType===8?Lc(n.parentNode,a):n.nodeType===1&&Lc(n,a),Sa(n)):Lc(hn,a.stateNode));break;case 4:c=hn,f=vi,hn=a.stateNode.containerInfo,vi=!0,Sr(n,i,a),hn=c,vi=f;break;case 0:case 11:case 14:case 15:if(!Mn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var p=f,E=p.destroy;p=p.tag,E!==void 0&&((p&2)!==0||(p&4)!==0)&&xu(a,i,E),f=f.next}while(f!==c)}Sr(n,i,a);break;case 1:if(!Mn&&(Us(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(F){$t(a,i,F)}Sr(n,i,a);break;case 21:Sr(n,i,a);break;case 22:a.mode&1?(Mn=(c=Mn)||a.memoizedState!==null,Sr(n,i,a),Mn=c):Sr(n,i,a);break;default:Sr(n,i,a)}}function Up(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new kx),i.forEach(function(c){var f=Yx.bind(null,n,c);a.has(c)||(a.add(c),c.then(f,f))})}}function yi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var f=a[c];try{var p=n,E=i,F=E;e:for(;F!==null;){switch(F.tag){case 5:hn=F.stateNode,vi=!1;break e;case 3:hn=F.stateNode.containerInfo,vi=!0;break e;case 4:hn=F.stateNode.containerInfo,vi=!0;break e}F=F.return}if(hn===null)throw Error(t(160));Fp(p,E,f),hn=null,vi=!1;var V=f.alternate;V!==null&&(V.return=null),f.return=null}catch(ae){$t(f,i,ae)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)kp(i,n),i=i.sibling}function kp(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(yi(i,n),Ii(n),c&4){try{Ga(3,n,n.return),tl(3,n)}catch(We){$t(n,n.return,We)}try{Ga(5,n,n.return)}catch(We){$t(n,n.return,We)}}break;case 1:yi(i,n),Ii(n),c&512&&a!==null&&Us(a,a.return);break;case 5:if(yi(i,n),Ii(n),c&512&&a!==null&&Us(a,a.return),n.flags&32){var f=n.stateNode;try{ft(f,"")}catch(We){$t(n,n.return,We)}}if(c&4&&(f=n.stateNode,f!=null)){var p=n.memoizedProps,E=a!==null?a.memoizedProps:p,F=n.type,V=n.updateQueue;if(n.updateQueue=null,V!==null)try{F==="input"&&p.type==="radio"&&p.name!=null&&ut(f,p),it(F,E);var ae=it(F,p);for(E=0;E<V.length;E+=2){var Se=V[E],be=V[E+1];Se==="style"?et(f,be):Se==="dangerouslySetInnerHTML"?Fe(f,be):Se==="children"?ft(f,be):N(f,Se,be,ae)}switch(F){case"input":lt(f,p);break;case"textarea":ge(f,p);break;case"select":var ye=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!p.multiple;var ke=p.value;ke!=null?D(f,!!p.multiple,ke,!1):ye!==!!p.multiple&&(p.defaultValue!=null?D(f,!!p.multiple,p.defaultValue,!0):D(f,!!p.multiple,p.multiple?[]:"",!1))}f[Da]=p}catch(We){$t(n,n.return,We)}}break;case 6:if(yi(i,n),Ii(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,p=n.memoizedProps;try{f.nodeValue=p}catch(We){$t(n,n.return,We)}}break;case 3:if(yi(i,n),Ii(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Sa(i.containerInfo)}catch(We){$t(n,n.return,We)}break;case 4:yi(i,n),Ii(n);break;case 13:yi(i,n),Ii(n),f=n.child,f.flags&8192&&(p=f.memoizedState!==null,f.stateNode.isHidden=p,!p||f.alternate!==null&&f.alternate.memoizedState!==null||(Eu=we())),c&4&&Up(n);break;case 22:if(Se=a!==null&&a.memoizedState!==null,n.mode&1?(Mn=(ae=Mn)||Se,yi(i,n),Mn=ae):yi(i,n),Ii(n),c&8192){if(ae=n.memoizedState!==null,(n.stateNode.isHidden=ae)&&!Se&&(n.mode&1)!==0)for(Oe=n,Se=n.child;Se!==null;){for(be=Oe=Se;Oe!==null;){switch(ye=Oe,ke=ye.child,ye.tag){case 0:case 11:case 14:case 15:Ga(4,ye,ye.return);break;case 1:Us(ye,ye.return);var He=ye.stateNode;if(typeof He.componentWillUnmount=="function"){c=ye,a=ye.return;try{i=c,He.props=i.memoizedProps,He.state=i.memoizedState,He.componentWillUnmount()}catch(We){$t(c,a,We)}}break;case 5:Us(ye,ye.return);break;case 22:if(ye.memoizedState!==null){zp(be);continue}}ke!==null?(ke.return=ye,Oe=ke):zp(be)}Se=Se.sibling}e:for(Se=null,be=n;;){if(be.tag===5){if(Se===null){Se=be;try{f=be.stateNode,ae?(p=f.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(F=be.stateNode,V=be.memoizedProps.style,E=V!=null&&V.hasOwnProperty("display")?V.display:null,F.style.display=Ye("display",E))}catch(We){$t(n,n.return,We)}}}else if(be.tag===6){if(Se===null)try{be.stateNode.nodeValue=ae?"":be.memoizedProps}catch(We){$t(n,n.return,We)}}else if((be.tag!==22&&be.tag!==23||be.memoizedState===null||be===n)&&be.child!==null){be.child.return=be,be=be.child;continue}if(be===n)break e;for(;be.sibling===null;){if(be.return===null||be.return===n)break e;Se===be&&(Se=null),be=be.return}Se===be&&(Se=null),be.sibling.return=be.return,be=be.sibling}}break;case 19:yi(i,n),Ii(n),c&4&&Up(n);break;case 21:break;default:yi(i,n),Ii(n)}}function Ii(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Lp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(ft(f,""),c.flags&=-33);var p=Ip(n);yu(n,p,f);break;case 3:case 4:var E=c.stateNode.containerInfo,F=Ip(n);vu(n,F,E);break;default:throw Error(t(161))}}catch(V){$t(n,n.return,V)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Ox(n,i,a){Oe=n,Bp(n)}function Bp(n,i,a){for(var c=(n.mode&1)!==0;Oe!==null;){var f=Oe,p=f.child;if(f.tag===22&&c){var E=f.memoizedState!==null||el;if(!E){var F=f.alternate,V=F!==null&&F.memoizedState!==null||Mn;F=el;var ae=Mn;if(el=E,(Mn=V)&&!ae)for(Oe=f;Oe!==null;)E=Oe,V=E.child,E.tag===22&&E.memoizedState!==null?Hp(f):V!==null?(V.return=E,Oe=V):Hp(f);for(;p!==null;)Oe=p,Bp(p),p=p.sibling;Oe=f,el=F,Mn=ae}Op(n)}else(f.subtreeFlags&8772)!==0&&p!==null?(p.return=f,Oe=p):Op(n)}}function Op(n){for(;Oe!==null;){var i=Oe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Mn||tl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Mn)if(a===null)c.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:_i(i.type,a.memoizedProps);c.componentDidUpdate(f,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&zh(i,p,c);break;case 3:var E=i.updateQueue;if(E!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}zh(i,E,a)}break;case 5:var F=i.stateNode;if(a===null&&i.flags&4){a=F;var V=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":V.autoFocus&&a.focus();break;case"img":V.src&&(a.src=V.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ae=i.alternate;if(ae!==null){var Se=ae.memoizedState;if(Se!==null){var be=Se.dehydrated;be!==null&&Sa(be)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Mn||i.flags&512&&_u(i)}catch(ye){$t(i,i.return,ye)}}if(i===n){Oe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function zp(n){for(;Oe!==null;){var i=Oe;if(i===n){Oe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function Hp(n){for(;Oe!==null;){var i=Oe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{tl(4,i)}catch(V){$t(i,a,V)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(V){$t(i,f,V)}}var p=i.return;try{_u(i)}catch(V){$t(i,p,V)}break;case 5:var E=i.return;try{_u(i)}catch(V){$t(i,E,V)}}}catch(V){$t(i,i.return,V)}if(i===n){Oe=null;break}var F=i.sibling;if(F!==null){F.return=i.return,Oe=F;break}Oe=i.return}}var zx=Math.ceil,nl=R.ReactCurrentDispatcher,Su=R.ReactCurrentOwner,si=R.ReactCurrentBatchConfig,Ct=0,un=null,Qt=null,pn=0,Wn=0,ks=gr(0),rn=0,ja=null,$r=0,il=0,Mu=0,Wa=null,Fn=null,Eu=0,Bs=1/0,$i=null,rl=!1,wu=null,Mr=null,sl=!1,Er=null,al=0,Xa=0,Tu=null,ol=-1,ll=0;function Rn(){return(Ct&6)!==0?we():ol!==-1?ol:ol=we()}function wr(n){return(n.mode&1)===0?1:(Ct&2)!==0&&pn!==0?pn&-pn:Ex.transition!==null?(ll===0&&(ll=An()),ll):(n=It,n!==0||(n=window.event,n=n===void 0?16:Gf(n.type)),n)}function Si(n,i,a,c){if(50<Xa)throw Xa=0,Tu=null,Error(t(185));Nn(n,a,c),((Ct&2)===0||n!==un)&&(n===un&&((Ct&2)===0&&(il|=a),rn===4&&Tr(n,pn)),Un(n,c),a===1&&Ct===0&&(i.mode&1)===0&&(Bs=we()+500,Uo&&_r()))}function Un(n,i){var a=n.callbackNode;Jn(n,i);var c=Pi(n,n===un?pn:0);if(c===0)a!==null&&ie(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&ie(a),i===1)n.tag===0?Mx(Gp.bind(null,n)):Ch(Gp.bind(null,n)),_x(function(){(Ct&6)===0&&_r()}),a=null;else{switch(Ff(c)){case 1:a=ze;break;case 4:a=at;break;case 16:a=ct;break;case 536870912:a=wt;break;default:a=ct}a=Zp(a,Vp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Vp(n,i){if(ol=-1,ll=0,(Ct&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Os()&&n.callbackNode!==a)return null;var c=Pi(n,n===un?pn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=cl(n,c);else{i=c;var f=Ct;Ct|=2;var p=Wp();(un!==n||pn!==i)&&($i=null,Bs=we()+500,Kr(n,i));do try{Gx();break}catch(F){jp(n,F)}while(!0);Gc(),nl.current=p,Ct=f,Qt!==null?i=0:(un=null,pn=0,i=rn)}if(i!==0){if(i===2&&(f=zi(n),f!==0&&(c=f,i=bu(n,f))),i===1)throw a=ja,Kr(n,0),Tr(n,c),Un(n,we()),a;if(i===6)Tr(n,c);else{if(f=n.current.alternate,(c&30)===0&&!Hx(f)&&(i=cl(n,c),i===2&&(p=zi(n),p!==0&&(c=p,i=bu(n,p))),i===1))throw a=ja,Kr(n,0),Tr(n,c),Un(n,we()),a;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Zr(n,Fn,$i);break;case 3:if(Tr(n,c),(c&130023424)===c&&(i=Eu+500-we(),10<i)){if(Pi(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){Rn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Dc(Zr.bind(null,n,Fn,$i),i);break}Zr(n,Fn,$i);break;case 4:if(Tr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var E=31-pt(c);p=1<<E,E=i[E],E>f&&(f=E),c&=~p}if(c=f,c=we()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*zx(c/1960))-c,10<c){n.timeoutHandle=Dc(Zr.bind(null,n,Fn,$i),c);break}Zr(n,Fn,$i);break;case 5:Zr(n,Fn,$i);break;default:throw Error(t(329))}}}return Un(n,we()),n.callbackNode===a?Vp.bind(null,n):null}function bu(n,i){var a=Wa;return n.current.memoizedState.isDehydrated&&(Kr(n,i).flags|=256),n=cl(n,i),n!==2&&(i=Fn,Fn=a,i!==null&&Au(i)),n}function Au(n){Fn===null?Fn=n:Fn.push.apply(Fn,n)}function Hx(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var f=a[c],p=f.getSnapshot;f=f.value;try{if(!gi(p(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Tr(n,i){for(i&=~Mu,i&=~il,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-pt(i),c=1<<a;n[a]=-1,i&=~c}}function Gp(n){if((Ct&6)!==0)throw Error(t(327));Os();var i=Pi(n,0);if((i&1)===0)return Un(n,we()),null;var a=cl(n,i);if(n.tag!==0&&a===2){var c=zi(n);c!==0&&(i=c,a=bu(n,c))}if(a===1)throw a=ja,Kr(n,0),Tr(n,i),Un(n,we()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Zr(n,Fn,$i),Un(n,we()),null}function Cu(n,i){var a=Ct;Ct|=1;try{return n(i)}finally{Ct=a,Ct===0&&(Bs=we()+500,Uo&&_r())}}function qr(n){Er!==null&&Er.tag===0&&(Ct&6)===0&&Os();var i=Ct;Ct|=1;var a=si.transition,c=It;try{if(si.transition=null,It=1,n)return n()}finally{It=c,si.transition=a,Ct=i,(Ct&6)===0&&_r()}}function Ru(){Wn=ks.current,Ht(ks)}function Kr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,xx(a)),Qt!==null)for(a=Qt.return;a!==null;){var c=a;switch(Bc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Io();break;case 3:Is(),Ht(Dn),Ht(vn),Zc();break;case 5:qc(c);break;case 4:Is();break;case 13:Ht(jt);break;case 19:Ht(jt);break;case 10:jc(c.type._context);break;case 22:case 23:Ru()}a=a.return}if(un=n,Qt=n=br(n.current,null),pn=Wn=i,rn=0,ja=null,Mu=il=$r=0,Fn=Wa=null,Wr!==null){for(i=0;i<Wr.length;i++)if(a=Wr[i],c=a.interleaved,c!==null){a.interleaved=null;var f=c.next,p=a.pending;if(p!==null){var E=p.next;p.next=f,c.next=E}a.pending=c}Wr=null}return n}function jp(n,i){do{var a=Qt;try{if(Gc(),Xo.current=Ko,Yo){for(var c=Wt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Yo=!1}if(Yr=0,cn=nn=Wt=null,Ba=!1,Oa=0,Su.current=null,a===null||a.return===null){rn=1,ja=i,Qt=null;break}e:{var p=n,E=a.return,F=a,V=i;if(i=pn,F.flags|=32768,V!==null&&typeof V=="object"&&typeof V.then=="function"){var ae=V,Se=F,be=Se.tag;if((Se.mode&1)===0&&(be===0||be===11||be===15)){var ye=Se.alternate;ye?(Se.updateQueue=ye.updateQueue,Se.memoizedState=ye.memoizedState,Se.lanes=ye.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var ke=mp(E);if(ke!==null){ke.flags&=-257,gp(ke,E,F,p,i),ke.mode&1&&pp(p,ae,i),i=ke,V=ae;var He=i.updateQueue;if(He===null){var We=new Set;We.add(V),i.updateQueue=We}else He.add(V);break e}else{if((i&1)===0){pp(p,ae,i),Pu();break e}V=Error(t(426))}}else if(Gt&&F.mode&1){var Zt=mp(E);if(Zt!==null){(Zt.flags&65536)===0&&(Zt.flags|=256),gp(Zt,E,F,p,i),Hc(Fs(V,F));break e}}p=V=Fs(V,F),rn!==4&&(rn=2),Wa===null?Wa=[p]:Wa.push(p),p=E;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var K=fp(p,V,i);Oh(p,K);break e;case 1:F=V;var G=p.type,J=p.stateNode;if((p.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||J!==null&&typeof J.componentDidCatch=="function"&&(Mr===null||!Mr.has(J)))){p.flags|=65536,i&=-i,p.lanes|=i;var Ae=hp(p,F,i);Oh(p,Ae);break e}}p=p.return}while(p!==null)}Yp(a)}catch(Ke){i=Ke,Qt===a&&a!==null&&(Qt=a=a.return);continue}break}while(!0)}function Wp(){var n=nl.current;return nl.current=Ko,n===null?Ko:n}function Pu(){(rn===0||rn===3||rn===2)&&(rn=4),un===null||($r&268435455)===0&&(il&268435455)===0||Tr(un,pn)}function cl(n,i){var a=Ct;Ct|=2;var c=Wp();(un!==n||pn!==i)&&($i=null,Kr(n,i));do try{Vx();break}catch(f){jp(n,f)}while(!0);if(Gc(),Ct=a,nl.current=c,Qt!==null)throw Error(t(261));return un=null,pn=0,rn}function Vx(){for(;Qt!==null;)Xp(Qt)}function Gx(){for(;Qt!==null&&!$();)Xp(Qt)}function Xp(n){var i=Kp(n.alternate,n,Wn);n.memoizedProps=n.pendingProps,i===null?Yp(n):Qt=i,Su.current=null}function Yp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=Fx(a,i,Wn),a!==null){Qt=a;return}}else{if(a=Ux(a,i),a!==null){a.flags&=32767,Qt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{rn=6,Qt=null;return}}if(i=i.sibling,i!==null){Qt=i;return}Qt=i=n}while(i!==null);rn===0&&(rn=5)}function Zr(n,i,a){var c=It,f=si.transition;try{si.transition=null,It=1,jx(n,i,a,c)}finally{si.transition=f,It=c}return null}function jx(n,i,a,c){do Os();while(Er!==null);if((Ct&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var p=a.lanes|a.childLanes;if(xo(n,p),n===un&&(Qt=un=null,pn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||sl||(sl=!0,Zp(ct,function(){return Os(),null})),p=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||p){p=si.transition,si.transition=null;var E=It;It=1;var F=Ct;Ct|=4,Su.current=null,Bx(n,a),kp(a,n),ux(Pc),yo=!!Rc,Pc=Rc=null,n.current=a,Ox(a),Te(),Ct=F,It=E,si.transition=p}else n.current=a;if(sl&&(sl=!1,Er=n,al=f),p=n.pendingLanes,p===0&&(Mr=null),xn(a.stateNode),Un(n,we()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],c(f.value,{componentStack:f.stack,digest:f.digest});if(rl)throw rl=!1,n=wu,wu=null,n;return(al&1)!==0&&n.tag!==0&&Os(),p=n.pendingLanes,(p&1)!==0?n===Tu?Xa++:(Xa=0,Tu=n):Xa=0,_r(),null}function Os(){if(Er!==null){var n=Ff(al),i=si.transition,a=It;try{if(si.transition=null,It=16>n?16:n,Er===null)var c=!1;else{if(n=Er,Er=null,al=0,(Ct&6)!==0)throw Error(t(331));var f=Ct;for(Ct|=4,Oe=n.current;Oe!==null;){var p=Oe,E=p.child;if((Oe.flags&16)!==0){var F=p.deletions;if(F!==null){for(var V=0;V<F.length;V++){var ae=F[V];for(Oe=ae;Oe!==null;){var Se=Oe;switch(Se.tag){case 0:case 11:case 15:Ga(8,Se,p)}var be=Se.child;if(be!==null)be.return=Se,Oe=be;else for(;Oe!==null;){Se=Oe;var ye=Se.sibling,ke=Se.return;if(Dp(Se),Se===ae){Oe=null;break}if(ye!==null){ye.return=ke,Oe=ye;break}Oe=ke}}}var He=p.alternate;if(He!==null){var We=He.child;if(We!==null){He.child=null;do{var Zt=We.sibling;We.sibling=null,We=Zt}while(We!==null)}}Oe=p}}if((p.subtreeFlags&2064)!==0&&E!==null)E.return=p,Oe=E;else e:for(;Oe!==null;){if(p=Oe,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:Ga(9,p,p.return)}var K=p.sibling;if(K!==null){K.return=p.return,Oe=K;break e}Oe=p.return}}var G=n.current;for(Oe=G;Oe!==null;){E=Oe;var J=E.child;if((E.subtreeFlags&2064)!==0&&J!==null)J.return=E,Oe=J;else e:for(E=G;Oe!==null;){if(F=Oe,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:tl(9,F)}}catch(Ke){$t(F,F.return,Ke)}if(F===E){Oe=null;break e}var Ae=F.sibling;if(Ae!==null){Ae.return=F.return,Oe=Ae;break e}Oe=F.return}}if(Ct=f,_r(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Dt,n)}catch{}c=!0}return c}finally{It=a,si.transition=i}}return!1}function $p(n,i,a){i=Fs(a,i),i=fp(n,i,1),n=yr(n,i,1),i=Rn(),n!==null&&(Nn(n,1,i),Un(n,i))}function $t(n,i,a){if(n.tag===3)$p(n,n,a);else for(;i!==null;){if(i.tag===3){$p(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Mr===null||!Mr.has(c))){n=Fs(a,n),n=hp(i,n,1),i=yr(i,n,1),n=Rn(),i!==null&&(Nn(i,1,n),Un(i,n));break}}i=i.return}}function Wx(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Rn(),n.pingedLanes|=n.suspendedLanes&a,un===n&&(pn&a)===a&&(rn===4||rn===3&&(pn&130023424)===pn&&500>we()-Eu?Kr(n,0):Mu|=a),Un(n,i)}function qp(n,i){i===0&&((n.mode&1)===0?i=1:(i=mi,mi<<=1,(mi&130023424)===0&&(mi=4194304)));var a=Rn();n=Wi(n,i),n!==null&&(Nn(n,i,a),Un(n,a))}function Xx(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),qp(n,a)}function Yx(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),qp(n,a)}var Kp;Kp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Dn.current)In=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return In=!1,Ix(n,i,a);In=(n.flags&131072)!==0}else In=!1,Gt&&(i.flags&1048576)!==0&&Rh(i,Bo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Jo(n,i),n=i.pendingProps;var f=As(i,vn.current);Ls(i,a),f=eu(null,i,c,n,f,a);var p=tu();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Ln(c)?(p=!0,Fo(i)):p=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Yc(i),f.updater=Zo,i.stateNode=f,f._reactInternals=i,ou(i,c,n,a),i=du(null,i,c,!0,p,a)):(i.tag=0,Gt&&p&&kc(i),Cn(null,i,f,a),i=i.child),i;case 16:c=i.elementType;e:{switch(Jo(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=qx(c),n=_i(c,n),f){case 0:i=uu(null,i,c,n,a);break e;case 1:i=Mp(null,i,c,n,a);break e;case 11:i=xp(null,i,c,n,a);break e;case 14:i=_p(null,i,c,_i(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),uu(n,i,c,f,a);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),Mp(n,i,c,f,a);case 3:e:{if(Ep(i),n===null)throw Error(t(387));c=i.pendingProps,p=i.memoizedState,f=p.element,Bh(n,i),jo(i,c,null,a);var E=i.memoizedState;if(c=E.element,p.isDehydrated)if(p={element:c,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){f=Fs(Error(t(423)),i),i=wp(n,i,c,a,f);break e}else if(c!==f){f=Fs(Error(t(424)),i),i=wp(n,i,c,a,f);break e}else for(jn=mr(i.stateNode.containerInfo.firstChild),Gn=i,Gt=!0,xi=null,a=Uh(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ps(),c===f){i=Yi(n,i,a);break e}Cn(n,i,c,a)}i=i.child}return i;case 5:return Hh(i),n===null&&zc(i),c=i.type,f=i.pendingProps,p=n!==null?n.memoizedProps:null,E=f.children,Nc(c,f)?E=null:p!==null&&Nc(c,p)&&(i.flags|=32),Sp(n,i),Cn(n,i,E,a),i.child;case 6:return n===null&&zc(i),null;case 13:return Tp(n,i,a);case 4:return $c(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ns(i,null,c,a):Cn(n,i,c,a),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),xp(n,i,c,f,a);case 7:return Cn(n,i,i.pendingProps,a),i.child;case 8:return Cn(n,i,i.pendingProps.children,a),i.child;case 12:return Cn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,p=i.memoizedProps,E=f.value,Ot(Ho,c._currentValue),c._currentValue=E,p!==null)if(gi(p.value,E)){if(p.children===f.children&&!Dn.current){i=Yi(n,i,a);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var F=p.dependencies;if(F!==null){E=p.child;for(var V=F.firstContext;V!==null;){if(V.context===c){if(p.tag===1){V=Xi(-1,a&-a),V.tag=2;var ae=p.updateQueue;if(ae!==null){ae=ae.shared;var Se=ae.pending;Se===null?V.next=V:(V.next=Se.next,Se.next=V),ae.pending=V}}p.lanes|=a,V=p.alternate,V!==null&&(V.lanes|=a),Wc(p.return,a,i),F.lanes|=a;break}V=V.next}}else if(p.tag===10)E=p.type===i.type?null:p.child;else if(p.tag===18){if(E=p.return,E===null)throw Error(t(341));E.lanes|=a,F=E.alternate,F!==null&&(F.lanes|=a),Wc(E,a,i),E=p.sibling}else E=p.child;if(E!==null)E.return=p;else for(E=p;E!==null;){if(E===i){E=null;break}if(p=E.sibling,p!==null){p.return=E.return,E=p;break}E=E.return}p=E}Cn(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,Ls(i,a),f=ii(f),c=c(f),i.flags|=1,Cn(n,i,c,a),i.child;case 14:return c=i.type,f=_i(c,i.pendingProps),f=_i(c.type,f),_p(n,i,c,f,a);case 15:return vp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:_i(c,f),Jo(n,i),i.tag=1,Ln(c)?(n=!0,Fo(i)):n=!1,Ls(i,a),up(i,c,f),ou(i,c,f,a),du(null,i,c,!0,n,a);case 19:return Ap(n,i,a);case 22:return yp(n,i,a)}throw Error(t(156,i.tag))};function Zp(n,i){return Y(n,i)}function $x(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(n,i,a,c){return new $x(n,i,a,c)}function Nu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function qx(n){if(typeof n=="function")return Nu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===te)return 11;if(n===ue)return 14}return 2}function br(n,i){var a=n.alternate;return a===null?(a=ai(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function ul(n,i,a,c,f,p){var E=2;if(c=n,typeof n=="function")Nu(n)&&(E=1);else if(typeof n=="string")E=5;else e:switch(n){case I:return Qr(a.children,f,p,i);case H:E=8,f|=8;break;case P:return n=ai(12,a,i,f|2),n.elementType=P,n.lanes=p,n;case q:return n=ai(13,a,i,f),n.elementType=q,n.lanes=p,n;case de:return n=ai(19,a,i,f),n.elementType=de,n.lanes=p,n;case fe:return dl(a,f,p,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:E=10;break e;case O:E=9;break e;case te:E=11;break e;case ue:E=14;break e;case se:E=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ai(E,a,i,f),i.elementType=n,i.type=c,i.lanes=p,i}function Qr(n,i,a,c){return n=ai(7,n,c,i),n.lanes=a,n}function dl(n,i,a,c){return n=ai(22,n,c,i),n.elementType=fe,n.lanes=a,n.stateNode={isHidden:!1},n}function Du(n,i,a){return n=ai(6,n,null,i),n.lanes=a,n}function Lu(n,i,a){return i=ai(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Kx(n,i,a,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ei(0),this.expirationTimes=ei(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ei(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Iu(n,i,a,c,f,p,E,F,V){return n=new Kx(n,i,a,F,V),i===1?(i=1,p===!0&&(i|=8)):i=0,p=ai(3,null,null,i),n.current=p,p.stateNode=n,p.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Yc(p),n}function Zx(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Qp(n){if(!n)return xr;n=n._reactInternals;e:{if(Qn(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Ln(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Ln(a))return bh(n,a,i)}return i}function Jp(n,i,a,c,f,p,E,F,V){return n=Iu(a,c,!0,n,f,p,E,F,V),n.context=Qp(null),a=n.current,c=Rn(),f=wr(a),p=Xi(c,f),p.callback=i??null,yr(a,p,f),n.current.lanes=f,Nn(n,f,c),Un(n,c),n}function fl(n,i,a,c){var f=i.current,p=Rn(),E=wr(f);return a=Qp(a),i.context===null?i.context=a:i.pendingContext=a,i=Xi(p,E),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=yr(f,i,E),n!==null&&(Si(n,f,E,p),Go(n,f,E)),E}function hl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function em(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Fu(n,i){em(n,i),(n=n.alternate)&&em(n,i)}function Qx(){return null}var tm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Uu(n){this._internalRoot=n}pl.prototype.render=Uu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));fl(n,i,null,null)},pl.prototype.unmount=Uu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;qr(function(){fl(null,n,null,null)}),i[Hi]=null}};function pl(n){this._internalRoot=n}pl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Bf();n={blockedOn:null,target:n,priority:i};for(var a=0;a<fr.length&&i!==0&&i<fr[a].priority;a++);fr.splice(a,0,n),a===0&&Hf(n)}};function ku(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ml(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function nm(){}function Jx(n,i,a,c,f){if(f){if(typeof c=="function"){var p=c;c=function(){var ae=hl(E);p.call(ae)}}var E=Jp(i,c,n,0,null,!1,!1,"",nm);return n._reactRootContainer=E,n[Hi]=E.current,Pa(n.nodeType===8?n.parentNode:n),qr(),E}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var F=c;c=function(){var ae=hl(V);F.call(ae)}}var V=Iu(n,0,!1,null,null,!1,!1,"",nm);return n._reactRootContainer=V,n[Hi]=V.current,Pa(n.nodeType===8?n.parentNode:n),qr(function(){fl(i,V,a,c)}),V}function gl(n,i,a,c,f){var p=a._reactRootContainer;if(p){var E=p;if(typeof f=="function"){var F=f;f=function(){var V=hl(E);F.call(V)}}fl(i,E,n,f)}else E=Jx(a,i,n,f,c);return hl(E)}Uf=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=tn(i.pendingLanes);a!==0&&(oc(i,a|1),Un(i,we()),(Ct&6)===0&&(Bs=we()+500,_r()))}break;case 13:qr(function(){var c=Wi(n,1);if(c!==null){var f=Rn();Si(c,n,1,f)}}),Fu(n,1)}},lc=function(n){if(n.tag===13){var i=Wi(n,134217728);if(i!==null){var a=Rn();Si(i,n,134217728,a)}Fu(n,134217728)}},kf=function(n){if(n.tag===13){var i=wr(n),a=Wi(n,i);if(a!==null){var c=Rn();Si(a,n,i,c)}Fu(n,i)}},Bf=function(){return It},Of=function(n,i){var a=It;try{return It=n,i()}finally{It=a}},Ce=function(n,i,a){switch(i){case"input":if(lt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var f=Lo(c);if(!f)throw Error(t(90));rt(c),lt(c,f)}}}break;case"textarea":ge(n,a);break;case"select":i=a.value,i!=null&&D(n,!!a.multiple,i,!1)}},Lt=Cu,Yt=qr;var e_={usingClientEntryPoint:!1,Events:[La,Ts,Lo,De,st,Cu]},Ya={findFiberByHostInstance:Hr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},t_={bundleType:Ya.bundleType,version:Ya.version,rendererPackageName:Ya.rendererPackageName,rendererConfig:Ya.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=T(n),n===null?null:n.stateNode},findFiberByHostInstance:Ya.findFiberByHostInstance||Qx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var xl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!xl.isDisabled&&xl.supportsFiber)try{Dt=xl.inject(t_),St=xl}catch{}}return kn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=e_,kn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ku(i))throw Error(t(200));return Zx(n,i,null,a)},kn.createRoot=function(n,i){if(!ku(n))throw Error(t(299));var a=!1,c="",f=tm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Iu(n,1,!1,null,null,a,!1,c,f),n[Hi]=i.current,Pa(n.nodeType===8?n.parentNode:n),new Uu(i)},kn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=T(i),n=n===null?null:n.stateNode,n},kn.flushSync=function(n){return qr(n)},kn.hydrate=function(n,i,a){if(!ml(i))throw Error(t(200));return gl(null,n,i,!0,a)},kn.hydrateRoot=function(n,i,a){if(!ku(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,f=!1,p="",E=tm;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(p=a.identifierPrefix),a.onRecoverableError!==void 0&&(E=a.onRecoverableError)),i=Jp(i,null,n,1,a??null,f,!1,p,E),n[Hi]=i.current,Pa(n),c)for(n=0;n<c.length;n++)a=c[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new pl(i)},kn.render=function(n,i,a){if(!ml(i))throw Error(t(200));return gl(null,n,i,!1,a)},kn.unmountComponentAtNode=function(n){if(!ml(n))throw Error(t(40));return n._reactRootContainer?(qr(function(){gl(null,null,n,!1,function(){n._reactRootContainer=null,n[Hi]=null})}),!0):!1},kn.unstable_batchedUpdates=Cu,kn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!ml(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return gl(n,i,a,!1,c)},kn.version="18.3.1-next-f1338f8080-20240426",kn}var um;function c_(){if(um)return zu.exports;um=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),zu.exports=l_(),zu.exports}var dm;function u_(){if(dm)return _l;dm=1;var r=c_();return _l.createRoot=r.createRoot,_l.hydrateRoot=r.hydrateRoot,_l}var d_=u_();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f_=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ng=(...r)=>r.filter((e,t,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var h_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p_=Ve.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:s,className:o="",children:l,iconNode:u,...d},h)=>Ve.createElement("svg",{ref:h,...h_,width:e,height:e,stroke:r,strokeWidth:s?Number(t)*24/Number(e):t,className:Ng("lucide",o),...d},[...u.map(([m,x])=>Ve.createElement(m,x)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=(r,e)=>{const t=Ve.forwardRef(({className:s,...o},l)=>Ve.createElement(p_,{ref:l,iconNode:e,className:Ng(`lucide-${f_(r)}`,s),...o}));return t.displayName=`${r}`,t};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pf=bt("ArrowDownLeft",[["path",{d:"M17 7 7 17",key:"15tmo1"}],["path",{d:"M17 17H7V7",key:"1org7z"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gu=bt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mf=bt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_=bt("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g_=bt("BellRing",[["path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",key:"1qo2s2"}],["path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0",key:"qgo35s"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8",key:"tap9e0"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6",key:"5bb3ad"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x_=bt("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const __=bt("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_=bt("ChartPie",[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",key:"pzmjnu"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83",key:"k2fpak"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tc=bt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dg=bt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_=bt("CirclePlus",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S_=bt("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M_=bt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E_=bt("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w_=bt("Filter",[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T_=bt("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=bt("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A_=bt("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lg=bt("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C_=bt("MessageCircleQuestion",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R_=bt("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P_=bt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=bt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D_=bt("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ig=bt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=bt("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lo=bt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I_=bt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_=bt("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U_=bt("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=bt("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B_=bt("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O_=bt("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fg=bt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function Ft(r){const e=Math.round((r+Number.EPSILON)*100)/100;return Object.is(e,-0)?0:e}function Xe(r){const e=Ft(r),t=Math.abs(e),s=new Intl.NumberFormat("en-IN",{minimumFractionDigits:Number.isInteger(t)?0:2,maximumFractionDigits:2}).format(t);return e<0?`-₹${s}`:`₹${s}`}const z_=864e5,H_=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function gf(r){const[e,t,s]=r.split("-").map(Number);return[e,t,s]}function fm(r){const[e,t,s]=gf(r);return Date.UTC(e,t-1,s)}function $n(r=new Date){const e=r.getFullYear(),t=String(r.getMonth()+1).padStart(2,"0"),s=String(r.getDate()).padStart(2,"0");return`${e}-${t}-${s}`}function ea(r,e){return Math.round((fm(e)-fm(r))/z_)}function co(r,e){const[t,s,o]=gf(r),l=new Date(Date.UTC(t,s-1,o+e)),u=l.getUTCFullYear(),d=String(l.getUTCMonth()+1).padStart(2,"0"),h=String(l.getUTCDate()).padStart(2,"0");return`${u}-${d}-${h}`}function V_(r,e=$n()){const t=co(e,-6);return r>=t&&r<=e}function G_(r,e=$n()){const t=co(e,-13),s=co(e,-7);return r>=t&&r<=s}function j_(r,e=$n()){return r.slice(0,7)===e.slice(0,7)}function W_(r){const[e,t,s]=gf(r),o=new Date(Date.UTC(e,t-1,s)).getUTCDay();return H_[o]}function X_(r,e,t=$n()){const s=[],{goal:o}=r,{goalProgress:l,categoryBreakdown:u,totalSpent:d,thisWeekSpent:h,currentBalance:m,monthlyBudget:x}=e;if(!o||!l)s.push({id:"goal-pace",title:"Set a Savings Goal",severity:"info",message:"Add a target amount and date in Savings Goal to unlock live daily savings pace alerts."});else if(l.isAchieved)s.push({id:"goal-pace",title:"Goal Reached",severity:"success",message:`Goal reached! You've saved ${Xe(l.savedTowardGoal)} toward ${o.title}.`});else if(l.remainingDays<0)s.push({id:"goal-pace",title:"Target Date Passed",severity:"warning",message:`Target date (${o.targetDate}) passed ${Math.abs(l.remainingDays)} day(s) ago — ${Xe(l.amountRemaining)} still needed for ${o.title}.`});else if(l.remainingDays===0)s.push({id:"goal-pace",title:"Target Date Is Today",severity:"warning",message:`Target date is today! You need ${Xe(l.amountRemaining)} today to reach ${o.title}.`});else{const g=Ft(l.amountRemaining/l.remainingDays);s.push({id:"goal-pace",title:"Daily Savings Pace",severity:"info",message:`Save ${Xe(g)}/day over the next ${l.remainingDays} day(s) to reach your ${Xe(o.targetAmount)} ${o.title} goal.`})}if(d>0&&u.length>0){const g=u[0];s.push({id:"category-week",title:"Category & Weekly Pulse",severity:g.percentage>=45?"warning":"info",message:`${g.category} is ${g.percentage}% of your spending (${Xe(g.amount)}). This week (last 7 days): ${Xe(h)} spent.`})}else s.push({id:"category-week",title:"Weekly Spending Pulse",severity:"info",message:`No expenses logged yet (${Xe(0)} spent this week). Log your first real entry to track category share.`});return m<0?s.push({id:"budget-balance",title:"Balance Deficit",severity:"danger",message:`Balance is in deficit by ${Xe(Math.abs(m))}. Pause non-essential spends or log income received.`}):x?x.usagePercent>100?s.push({id:"budget-balance",title:"Monthly Budget Exceeded",severity:"danger",message:`Monthly budget exceeded (${x.usagePercent}% of ${Xe(x.limit)} used this month).`}):x.usagePercent>=80?s.push({id:"budget-balance",title:"Budget Watch",severity:"warning",message:`Heads up: ${x.usagePercent}% of your ${Xe(x.limit)} monthly budget is used.`}):s.push({id:"budget-balance",title:"Budget Healthy",severity:"success",message:`Budget healthy: ${Xe(x.remaining)} left of your ${Xe(x.limit)} monthly budget.`}):s.push({id:"budget-balance",title:"Set a Monthly Budget",severity:"info",message:"Add a monthly spending limit to track remaining headroom and get budget warnings."}),s}function Y_(r,e){const t=r.filter(g=>g.date<=e),s=new Set;let o=null;for(const g of t)(o===null||g.date<o)&&(o=g.date),g.type==="out"&&s.add(g.date);const l=[];for(let g=-6;g<=0;g+=1){const v=co(e,g),M=s.has(v),w=o===null||v<o?"untracked":M?"spend":"no-spend";l.push({date:v,label:W_(v),hasSpend:M,status:w})}if(o===null)return{currentStreak:0,bestStreak:0,last7Days:l};const u=Array.from(s).sort();if(u.length===0){const g=ea(o,e)+1;return{currentStreak:g,bestStreak:g,last7Days:l}}const d=u[0],h=u[u.length-1],m=Math.max(0,ea(h,e));let x=Math.max(m,Math.max(0,ea(o,d)));for(let g=0;g<u.length-1;g+=1){const v=ea(u[g],u[g+1])-1;v>x&&(x=v)}return{currentStreak:m,bestStreak:x,last7Days:l}}function ju(r,e=$n()){let t=0,s=0,o=0,l=0,u=0;const d=new Map;for(const R of r.entries){if(R.type==="in"){t+=R.amount;continue}s+=R.amount,V_(R.date,e)&&(o+=R.amount),G_(R.date,e)&&(l+=R.amount),j_(R.date,e)&&(u+=R.amount);const X=d.get(R.category);X?(X.amount+=R.amount,X.count+=1):d.set(R.category,{amount:R.amount,count:1})}const h=Ft(t),m=Ft(s),x=Ft(h-m),g=Ft(o),v=Ft(l),M=Array.from(d.entries()).map(([R,X])=>{const U=Ft(X.amount),I=m>0?Ft(U/m*100):0;return{category:R,amount:U,percentage:I,count:X.count}}).sort((R,X)=>{const U=X.amount-R.amount;return U!==0?U:R.category.localeCompare(X.category)}),w=Ft(Math.max(0,x)),b=r.goal?(()=>{const R=Ft(Math.max(0,r.goal.targetAmount-w)),X=r.goal.targetAmount>0?Math.min(100,Ft(w/r.goal.targetAmount*100)):0,U=w>=r.goal.targetAmount,I=ea(e,r.goal.targetDate),H=!U&&I>0?Ft(R/I):null;return{savedTowardGoal:w,amountRemaining:R,progressPercent:X,isAchieved:U,remainingDays:I,dailyNeeded:H}})():null,y=Ft(u),_=r.monthlyBudget?(()=>{const R=r.monthlyBudget.limit,X=Ft(R-y),U=R>0?Ft(y/R*100):0,I=U>=100?"over":U>=75?"caution":"on-track";return{limit:R,thisMonthSpent:y,remaining:X,usagePercent:U,status:I}})():null,L=Y_(r.entries,e),N=[{id:"first-entry",title:"First Entry",description:"Logged at least 1 money transaction.",unlocked:r.entries.length>=1},{id:"quarter-goal",title:"Quarter Way",description:"Reached 25% of your savings goal.",unlocked:b!==null&&b.progressPercent>=25},{id:"half-goal",title:"Halfway Hero",description:"Reached 50% of your savings goal.",unlocked:b!==null&&b.progressPercent>=50},{id:"goal-crusher",title:"Goal Crusher",description:"Hit 100% of your target savings goal.",unlocked:b!==null&&b.isAchieved},{id:"streak-3",title:"Streak Keeper",description:"Maintained a 3+ day no-spend streak.",unlocked:L.bestStreak>=3},{id:"budget-boss",title:"Budget Boss",description:"Tracked spending this month within your budget limit.",unlocked:_!==null&&y>0&&y<=_.limit}];return{totalReceived:h,totalSpent:m,currentBalance:x,thisWeekSpent:g,previousWeekSpent:v,categoryBreakdown:M,goalProgress:b,monthlyBudget:_,noSpendStreak:L,badges:N}}function $_(r,e,t=$n()){const{thisWeekSpent:s,previousWeekSpent:o,categoryBreakdown:l,goalProgress:u,currentBalance:d,monthlyBudget:h,noSpendStreak:m}=e,x=r.goal,g=x?x.title:"your savings goal",v=Ft(s-o);let M=null,w;r.entries.length===0?w="No entries logged yet — add your first income or expense to compare weeks.":o===0?(M=null,w=`${Xe(s)} spent this week (${Xe(0)} last week).`):(M=Ft(v/o*100),v>0?w=`${Xe(s)} spent this week — up ${M}% vs last week (${Xe(o)}).`:v<0?w=`${Xe(s)} spent this week — down ${Math.abs(M)}% vs last week (${Xe(o)}).`:w=`${Xe(s)} spent this week — matching last week (${Xe(o)}).`);const b=r.entries.filter(ue=>ue.date<=t);let y=null;for(const ue of b)(y===null||ue.date<y)&&(y=ue.date);const _=y===null?1:Math.max(1,ea(y,t)+1),L=b.length===0?0:Ft(d/_),N=l[0]??null;let R=null,X=0,U=0,I=null,H;if(!N)H="Log your first expense to spot top spending leaks and 20% trim opportunities.";else if(R=N.category,X=N.amount,U=Ft(N.amount*.2),u!=null&&u.isAchieved)I=null,H=`Goal achieved! Trimming ${N.category} by 20% would keep an extra ${Xe(U)} in reserve.`;else if(u&&L>0&&U>0){const ue=Math.min(u.amountRemaining,U);I=Math.max(1,Math.round(ue/L)),H=`Trimming ${N.category} by 20% frees ${Xe(U)}, shaving roughly ${I} day(s) off your ${g} timeline.`}else I=null,H=`Trimming ${N.category} by 20% frees ${Xe(U)} toward ${g} once net savings turn positive.`;const P=(u==null?void 0:u.dailyNeeded)??null;let C;if(!x||!u)C=b.length===0?"Set a savings goal and log your first entry to see live daily pace coaching.":`You're averaging ${Xe(L)}/day net — set a savings goal to measure against a target date.`;else if(u.isAchieved)C=`You've already hit your ${Xe(x.targetAmount)} target for ${x.title}!`;else if(L<=0)C=P!==null?`Net savings pace is currently ${Xe(L)}/day; aim for ${Xe(P)}/day to stay on schedule.`:`Net savings pace is currently ${Xe(L)}/day; add income or pause spends to rebuild momentum.`;else if(P!==null)if(L>=P)C=`On track! Your ${Xe(L)}/day net pace beats the ${Xe(P)}/day needed.`;else{const ue=Ft(P-L);C=`Close the gap: your ${Xe(L)}/day pace trails the ${Xe(P)}/day target by ${Xe(ue)}/day.`}else C=`You're saving ${Xe(L)}/day overall — update your target date to lock in a fresh daily milestone.`;let O;r.entries.length===0&&!x?O="Welcome to MoneyWise! Set your first goal and log an entry to activate personal coaching.":u!=null&&u.isAchieved&&x?O=`Goal unlocked! Keep guarding your ${Xe(d)} balance.`:d<0?O=`Deficit alert: recover ${Xe(Math.abs(d))} before resuming extra spends.`:(h==null?void 0:h.status)==="over"?O=`Budget cap crossed this month — lean on no-spend days to protect ${g}.`:x&&u&&P!==null&&L>=P?O=`Steady pace! At ${Xe(L)}/day, ${x.title} is well within reach.`:x&&u?O=`${Xe(u.amountRemaining)} left for ${x.title} — small daily trims add up fast.`:O=`Current balance is ${Xe(d)} — add a target goal to turn tracking into a plan.`;const te=h?m.currentStreak>=3?`${m.currentStreak}-day no-spend streak active with ${Xe(h.remaining)} remaining in your monthly budget.`:`Current no-spend streak: ${m.currentStreak} day(s) (best: ${m.bestStreak}). Monthly budget usage is ${h.usagePercent}%.`:r.entries.length===0?"Start logging transactions to track your no-spend streak. Set a monthly budget cap for spend warnings.":`Current no-spend streak: ${m.currentStreak} day(s) (best: ${m.bestStreak}). Add a monthly budget cap for spend alerts.`,q=[{id:"pace",title:"Goal Pace Check",detail:C,tone:u!=null&&u.isAchieved||P!==null&&L>=P?"positive":L<0?"caution":"neutral"},{id:"leak",title:"20% Category Trim",detail:H,tone:N?"neutral":"positive"},{id:"streak-budget",title:"Streak & Budget Guard",detail:te,tone:(h==null?void 0:h.status)==="over"?"caution":m.currentStreak>=3?"positive":"neutral"}],de=[{id:"hit-goal-faster",question:"How do I hit my goal faster?",answer:!x||!u?"Set a target amount and date in the Savings Goal card first so I can calculate your daily saving target.":u.isAchieved?`You've already reached ${x.title}! Set a higher stretch target or keep building your ${m.currentStreak}-day streak.`:N?h?`${H} Stacking 2 more no-spend days this week also protects your ${Xe(h.limit)} budget.`:`${H} Stacking 2 more no-spend days this week will push you closer to ${x.title}.`:`Log pocket money or side-gig income and protect no-spend days to close the ${Xe(u.amountRemaining)} gap.`},{id:"where-money-going",question:"Where is my money going?",answer:N?`Your #1 expense is ${N.category} at ${Xe(N.amount)} (${N.percentage}% of ${Xe(e.totalSpent)} total spent across ${l.length} categor${l.length===1?"y":"ies"}).`:"You have ₹0 in expenses logged so far — every rupee received is still in your balance."},{id:"week-vs-last-week",question:"How is this week vs last week?",answer:w}];return{coachHeadline:O,weeklyComparison:{thisWeekSpent:s,prevWeekSpent:o,deltaAmount:v,deltaPercent:M,summary:w},topLeakSimulation:{category:R,currentSpent:X,trim20Savings:U,daysSaved:I,summary:H},paceVerdict:{dailyNetPace:L,dailyNeeded:P,summary:C},insights:q,qaItems:de}}const Ug="moneywise:v1:sound";let qa=null,Md=null;const hm=new Map,q_={click:35,toggle:40,coin:80,spend:80,edit:80,delete:60,error:140,jar:110,celebrate:300};function Kl(){try{if(typeof globalThis<"u"&&"localStorage"in globalThis)return globalThis.localStorage}catch{return}}function K_(){if(typeof window>"u")return;const r=window;return r.AudioContext??r.webkitAudioContext}function Z_(){if(typeof window>"u"||typeof window.matchMedia!="function")return!1;try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Q_(r=Kl()){if(!r)return null;try{const e=r.getItem(Ug);return e==="on"||e==="off"?e:null}catch{return null}}function Ed(r=Kl(),e=Z_()){const t=r===Kl()&&Md!==null?Md:Q_(r);return t==="on"?!0:t==="off"?!1:!e}function J_(r,e=Kl()){const t=r?"on":"off";if(Md=t,e)try{e.setItem(Ug,t)}catch{}return r&&xf(),r}function xf(){try{if(!qa){const r=K_();if(!r)return null;qa=new r}return qa.state==="suspended"&&qa.resume().catch(()=>{}),qa}catch{return null}}function mn(r,e){const t=r.currentTime+e.startOffset,s=Math.min(e.attack??.005,e.duration*.4),o=t+e.duration,l=r.createOscillator(),u=r.createGain();l.type=e.type??"triangle",l.frequency.setValueAtTime(e.freq,t),e.endFreq!==void 0&&e.endFreq>0&&l.frequency.exponentialRampToValueAtTime(e.endFreq,o),u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(e.peakGain,t+s),u.gain.exponentialRampToValueAtTime(1e-4,o),l.connect(u),u.connect(r.destination),l.start(t),l.stop(o+.015)}function Ka(r,e,t,s,o){const l=Math.max(1,Math.floor(r.sampleRate*t)),u=r.createBuffer(1,l,r.sampleRate),d=u.getChannelData(0);for(let g=0;g<l;g+=1){const v=1-g/l;d[g]=(Math.random()*2-1)*v*v}const h=r.createBufferSource();h.buffer=u;const m=r.createBiquadFilter();m.type="bandpass",m.frequency.setValueAtTime(s,r.currentTime+e),m.Q.setValueAtTime(1.8,r.currentTime+e);const x=r.createGain();x.gain.setValueAtTime(o,r.currentTime+e),h.connect(m),m.connect(x),x.connect(r.destination),h.start(r.currentTime+e)}function Mt(r,e){if(!(e!=null&&e.force)&&!Ed())return!1;const t=Date.now(),s=hm.get(r)??0;if(t-s<q_[r])return!1;hm.set(r,t);const o=xf();if(!o||o.state==="closed")return!1;try{switch(r){case"click":Ka(o,0,.018,2600,.055),mn(o,{freq:760,endFreq:420,type:"triangle",startOffset:0,duration:.032,peakGain:.07,attack:.002});break;case"toggle":mn(o,{freq:620,endFreq:940,type:"sine",startOffset:0,duration:.04,peakGain:.065,attack:.003}),Ka(o,.008,.014,3200,.035);break;case"coin":mn(o,{freq:1046.5,type:"sine",startOffset:0,duration:.14,peakGain:.11,attack:.004}),mn(o,{freq:1568,type:"sine",startOffset:.055,duration:.21,peakGain:.12,attack:.004}),mn(o,{freq:2093,type:"triangle",startOffset:.055,duration:.12,peakGain:.035,attack:.004});break;case"spend":mn(o,{freq:330,endFreq:247,type:"triangle",startOffset:0,duration:.11,peakGain:.11,attack:.005}),Ka(o,0,.02,950,.045);break;case"edit":mn(o,{freq:659.25,type:"triangle",startOffset:0,duration:.075,peakGain:.085,attack:.004}),mn(o,{freq:880,type:"sine",startOffset:.055,duration:.12,peakGain:.095,attack:.004});break;case"delete":Ka(o,0,.045,1400,.06),mn(o,{freq:390,endFreq:175,type:"sine",startOffset:0,duration:.095,peakGain:.085,attack:.004});break;case"error":mn(o,{freq:196,endFreq:165,type:"sawtooth",startOffset:0,duration:.07,peakGain:.045,attack:.005}),mn(o,{freq:165,endFreq:138,type:"triangle",startOffset:.08,duration:.095,peakGain:.075,attack:.005});break;case"jar":mn(o,{freq:880,endFreq:865,type:"sine",startOffset:0,duration:.18,peakGain:.075,attack:.002}),mn(o,{freq:1318.5,type:"sine",startOffset:.025,duration:.22,peakGain:.065,attack:.002}),Ka(o,0,.015,4200,.04);break;case"celebrate":mn(o,{freq:523.25,type:"triangle",startOffset:0,duration:.14,peakGain:.09}),mn(o,{freq:659.25,type:"triangle",startOffset:.07,duration:.14,peakGain:.095}),mn(o,{freq:783.99,type:"sine",startOffset:.14,duration:.18,peakGain:.1}),mn(o,{freq:1046.5,type:"sine",startOffset:.22,duration:.28,peakGain:.11});break}return!0}catch{return!1}}const ev=1e7,pm=160,mm=60,gm=40;function tv(r){const e=typeof r=="string"?r.trim():"";return e.length>gm?{ok:!1,error:`Name must be ${gm} characters or fewer.`}:{ok:!0,value:e}}function oa(r){if(typeof r!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(r))return!1;const[e,t,s]=r.split("-"),o=Number(e),l=Number(t),u=Number(s),d=new Date(o,l-1,u);return d.getFullYear()===o&&d.getMonth()===l-1&&d.getDate()===u}function _f(r){const e=typeof r=="number"?Number.isFinite(r)?String(r):"":typeof r=="string"?r.trim():"";if(!e)return{ok:!1,error:"Please enter a positive amount greater than ₹0."};if(!/^\d+(\.\d+)?$/.test(e))return{ok:!1,error:"Enter a valid positive number using digits and at most one decimal point."};const t=Number(e);if(!Number.isFinite(t))return{ok:!1,error:"Amount must be a finite number."};if(t>ev)return{ok:!1,error:"Amount cannot exceed ₹1,00,00,000."};const s=Ft(t);return s<=0?{ok:!1,error:"Amount must be greater than ₹0.00."}:{ok:!0,value:s}}function nv(r){const e=typeof r.date=="string"?r.date.trim():"";if(!e)return{ok:!1,error:"Date is required (YYYY-MM-DD)."};if(!oa(e))return{ok:!1,error:"Please enter a valid calendar date in YYYY-MM-DD format."};if(r.type!=="in"&&r.type!=="out")return{ok:!1,error:"Entry type must be Money In or Money Out."};const t=typeof r.category=="string"?r.category.trim():"";if(!t)return{ok:!1,error:"Please select a category."};const s=_f(r.amount);if(!s.ok)return s;const o=typeof r.note=="string"?r.note.trim():"";return o.length>pm?{ok:!1,error:`Note must be ${pm} characters or fewer.`}:{ok:!0,value:{date:e,type:r.type,category:t,amount:s.value,note:o}}}function iv(r){const e=typeof r.title=="string"?r.title.trim():"";if(!e)return{ok:!1,error:"Goal title is required."};if(e.length>mm)return{ok:!1,error:`Goal title must be ${mm} characters or fewer.`};const t=_f(r.targetAmount);if(!t.ok)return t;const s=typeof r.targetDate=="string"?r.targetDate.trim():"";return s?oa(s)?{ok:!0,value:{title:e,targetAmount:t.value,targetDate:s}}:{ok:!1,error:"Please enter a valid target calendar date in YYYY-MM-DD format."}:{ok:!1,error:"Target date is required (YYYY-MM-DD)."}}function rv(r){const e=_f(r.limit);return e.ok?{ok:!0,value:{limit:e.value}}:e}const vf="moneywise:v2:state",kg="moneywise:v1:state",vl={type:"all",category:"all",dateFrom:"",dateTo:"",search:""};function ro(){return{version:2,studentName:"",entries:[],goal:null,monthlyBudget:null}}function Br(r){return[...r].sort((e,t)=>{const s=t.date.localeCompare(e.date);if(s!==0)return s;const o=t.createdAt-e.createdAt;return o!==0?o:t.id.localeCompare(e.id)})}function sv(r,e){const t=e.dateFrom.trim(),s=e.dateTo.trim(),o=t.length>0&&oa(t),l=s.length>0&&oa(s),u=e.search.trim().toLowerCase();return r.filter(d=>!(e.type!=="all"&&d.type!==e.type||e.category!=="all"&&d.category!==e.category||o&&d.date<t||l&&d.date>s||u.length>0&&![d.note.toLowerCase(),d.category.toLowerCase(),d.date.toLowerCase(),String(d.amount).toLowerCase()].some(m=>m.includes(u))))}function Bg(r){if(!r||typeof r!="object")return!1;const e=r;return!(typeof e.title!="string"||e.title.trim().length===0||typeof e.targetAmount!="number"||!Number.isFinite(e.targetAmount)||Ft(e.targetAmount)<=0||e.targetAmount>1e7||typeof e.targetDate!="string"||!oa(e.targetDate))}function Og(r){if(!r||typeof r!="object")return!1;const e=r;return!(typeof e.limit!="number"||!Number.isFinite(e.limit)||Ft(e.limit)<=0||e.limit>1e7)}function zg(r){if(!r||typeof r!="object")return!1;const e=r;return!(typeof e.id!="string"||e.id.trim().length===0||typeof e.date!="string"||!oa(e.date)||e.type!=="in"&&e.type!=="out"||typeof e.category!="string"||e.category.trim().length===0||typeof e.amount!="number"||!Number.isFinite(e.amount)||Ft(e.amount)<=0||e.amount>1e7||typeof e.note!="string"||typeof e.createdAt!="number"||!Number.isFinite(e.createdAt)||typeof e.updatedAt!="number"||!Number.isFinite(e.updatedAt))}function Hg(r){if(!r||typeof r!="object")return!1;const e=r;return!(e.version!==2||typeof e.studentName!="string"||e.studentName.length>40||!Array.isArray(e.entries)||!e.entries.every(zg)||e.goal!==null&&!Bg(e.goal)||e.monthlyBudget!==null&&!Og(e.monthlyBudget))}function Vg(r){if(!r||typeof r!="object")return!1;const e=r;return!(e.version!==1||typeof e.studentName!="string"||e.studentName.trim().length===0||!Array.isArray(e.entries)||!e.entries.every(zg)||!Bg(e.goal)||!Og(e.monthlyBudget))}function av(r){return r.studentName.trim()==="Kabir"&&r.goal.title.trim()==="Headphones"&&r.goal.targetAmount===2e3&&r.monthlyBudget.limit===1500?r.entries.every(t=>t.id.startsWith("sample-entry-")):!1}function Gg(r){return{version:2,studentName:r.studentName.trim()==="Kabir"?"":r.studentName.trim(),entries:Br(r.entries),goal:{title:r.goal.title.trim(),targetAmount:Ft(r.goal.targetAmount),targetDate:r.goal.targetDate},monthlyBudget:{limit:Ft(r.monthlyBudget.limit)}}}function yf(){try{if(typeof globalThis<"u"&&"localStorage"in globalThis)return globalThis.localStorage}catch{return}}function ov(r=yf()){if(!r)return ro();try{const e=r.getItem(vf);if(e){const s=JSON.parse(e);return Hg(s)?{...s,studentName:s.studentName.trim(),entries:Br(s.entries)}:ro()}const t=r.getItem(kg);if(t){const s=JSON.parse(t);if(Vg(s)&&!av(s))return Gg(s)}return ro()}catch{return ro()}}function yl(r,e=yf()){if(!e)return!1;try{const t={...r,version:2,studentName:r.studentName.trim(),entries:Br(r.entries)};return e.setItem(vf,JSON.stringify(t)),!0}catch{return!1}}function lv(r=yf()){if(!r)return!1;try{return r.removeItem(vf),r.removeItem(kg),!0}catch{return!1}}function cv(r){const e={...r,version:2,studentName:r.studentName.trim(),entries:Br(r.entries)};return JSON.stringify(e,null,2)}function uv(r){if(typeof r!="string"||r.trim().length===0)return{ok:!1,error:"Backup file is empty."};let e;try{e=JSON.parse(r)}catch{return{ok:!1,error:"Invalid JSON file. Choose a valid MoneyWise backup."}}return Hg(e)?{ok:!0,value:{...e,studentName:e.studentName.trim(),entries:Br(e.entries)}}:Vg(e)?{ok:!0,value:Gg(e)}:{ok:!1,error:"Backup schema does not match MoneyWise. Export a fresh backup and try again."}}function Za(r){const e=String(r);return/[",\r\n]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function dv(r){const e=["Date","Type","Category","Amount (INR)","Note"],s=Br(r).map(o=>[Za(o.date),Za(o.type==="in"?"Money In":"Money Out"),Za(o.category),Za(Ft(o.amount).toFixed(2)),Za(o.note)]);return[e.join(","),...s.map(o=>o.join(","))].join(`\r
`)}function fv(){return typeof globalThis<"u"&&globalThis.crypto&&typeof globalThis.crypto.randomUUID=="function"?globalThis.crypto.randomUUID():`mw_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}function hv({studentName:r,entriesCount:e,soundEnabled:t,onToggleSound:s,onUpdateStudentName:o,onExportJson:l,onExportCsv:u,onImportJson:d,onClearAllData:h}){const[m,x]=Ve.useState(!1),[g,v]=Ve.useState(r),[M,w]=Ve.useState(!1),[b,y]=Ve.useState(null),[_,L]=Ve.useState(!1),N=Ve.useRef(null);Ve.useEffect(()=>{v(r)},[r]);const R=I=>{I.preventDefault();const H=tv(g);if(!H.ok){Mt("error"),y({tone:"error",text:H.error});return}o(H.value),Mt("edit"),w(!0),y({tone:"ok",text:H.value?`Profile name updated to ${H.value}.`:"Profile name cleared."}),window.setTimeout(()=>w(!1),1800)},X=I=>{var C;const H=(C=I.target.files)==null?void 0:C[0];if(I.target.value="",!H)return;const P=new FileReader;P.onload=()=>{const O=typeof P.result=="string"?P.result:"",te=d(O);if(!te.ok){Mt("error"),y({tone:"error",text:te.error});return}Mt("edit"),L(!1),y({tone:"ok",text:`Imported backup with ${te.count} entr${te.count===1?"y":"ies"}.`})},P.onerror=()=>{Mt("error"),y({tone:"error",text:"Could not read the selected file. Please try again."})},P.readAsText(H)},U=()=>{h(),Mt("delete"),L(!1),y({tone:"ok",text:"All local data cleared. You are starting fresh."})};return S.jsx("header",{className:"w-full border-b-2 border-[#18181B] bg-[#FBF8F1]/95 backdrop-blur-sm",children:S.jsxs("div",{className:"mx-auto max-w-7xl px-4 py-4 sm:px-6",children:[S.jsxs("div",{className:"flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",children:[S.jsx("div",{className:"flex min-w-0 flex-wrap items-center gap-3",children:S.jsxs("div",{className:"flex items-center gap-2.5",children:[S.jsx("span",{"aria-hidden":"true",className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#B8F26B] font-display text-xl font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B]",children:"₹"}),S.jsxs("div",{className:"min-w-0",children:[S.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[S.jsx("h1",{className:"font-display text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl",children:"MoneyWise"}),S.jsxs("span",{className:"zine-pill hidden items-center gap-1 bg-[#B8F26B] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#18181B] sm:inline-flex",children:[S.jsx(Lg,{className:"h-3 w-3","aria-hidden":"true"}),"On-Device"]})]}),S.jsx("p",{className:"mt-0.5 truncate text-xs font-semibold text-[#52525B] sm:text-sm",children:r?`${r}'s Pocket Ledger • Saved locally in your browser`:"Personal Pocket Ledger • Saved locally in your browser"})]})]})}),S.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[S.jsxs("button",{type:"button","data-testid":"sound-toggle-btn","aria-pressed":t,"aria-label":t?"Mute sound effects":"Enable sound effects",onClick:s,className:`zine-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${t?"bg-[#FFD84D] text-[#18181B]":"bg-[#F3EFE4] text-[#52525B]"}`,children:[t?S.jsx(k_,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}):S.jsx(B_,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:t?"Sound On":"Muted"})]}),S.jsxs("button",{type:"button","data-testid":"data-menu-btn","aria-expanded":m,"aria-controls":"data-backup-panel",onClick:()=>{Mt("click"),x(I=>!I),L(!1),y(null)},className:`zine-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold text-[#18181B] sm:text-sm ${m?"bg-[#B8F26B]":"bg-white hover:bg-[#F3EFE4]"}`,children:[m?S.jsx(Fg,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}):S.jsx(S_,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:"Data & Backup"})]})]})]}),m&&S.jsxs("div",{id:"data-backup-panel","data-testid":"data-backup-panel",className:"mt-4 rounded-2xl border-2 border-[#18181B] bg-white p-4 shadow-[4px_4px_0px_#18181B]",children:[S.jsxs("div",{className:"grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end",children:[S.jsxs("form",{onSubmit:R,className:"flex min-w-0 flex-wrap items-end gap-2 lg:col-span-5",children:[S.jsxs("label",{className:"min-w-[160px] flex-1",children:[S.jsx("span",{className:"mb-1 block text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Your Display Name (Optional)"}),S.jsx("input",{type:"text",maxLength:40,"data-testid":"student-name-input",value:g,onChange:I=>v(I.target.value),placeholder:"e.g. Aanya, Rohan, Me",className:"zine-input w-full px-3 py-1.5 text-sm font-semibold"})]}),S.jsxs("button",{type:"submit","data-testid":"student-name-save-btn",className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#3B5BFF] px-3 py-2 text-xs font-extrabold text-white",children:[S.jsx(tc,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:M?"Saved!":"Save Name"})]})]}),S.jsxs("div",{className:"flex flex-wrap items-center gap-2 lg:col-span-7 lg:justify-end",children:[S.jsxs("button",{type:"button","data-testid":"export-json-btn",onClick:()=>{l(),Mt("edit"),y({tone:"ok",text:"JSON backup downloaded."})},className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D]",children:[S.jsx(M_,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:"Export JSON"})]}),S.jsxs("button",{type:"button","data-testid":"export-csv-btn",disabled:e===0,onClick:()=>{u(),Mt("edit"),y({tone:"ok",text:"CSV ledger downloaded."})},className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D] disabled:cursor-not-allowed disabled:opacity-50",children:[S.jsx(E_,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:"Export CSV"})]}),S.jsx("input",{ref:N,type:"file",accept:".json,application/json","data-testid":"import-json-input",onChange:X,className:"hidden"}),S.jsxs("button",{type:"button","data-testid":"import-json-trigger-btn",onClick:()=>{var I;Mt("click"),(I=N.current)==null||I.click()},className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#B8F26B]",children:[S.jsx(U_,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:"Import JSON"})]}),_?S.jsxs("div",{className:"flex items-center gap-1.5",children:[S.jsxs("button",{type:"button","data-testid":"confirm-clear-data-btn",onClick:U,className:"zine-btn inline-flex items-center gap-1 rounded-xl bg-[#FF6B4A] px-3 py-2 text-xs font-extrabold text-white",children:[S.jsx(lo,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:"Confirm Clear"})]}),S.jsx("button",{type:"button","data-testid":"cancel-clear-data-btn",onClick:()=>{Mt("click"),L(!1)},className:"zine-btn inline-flex items-center rounded-xl bg-[#F3EFE4] px-2.5 py-2 text-xs font-extrabold text-[#18181B]",children:"Cancel"})]}):S.jsxs("button",{type:"button","data-testid":"clear-data-btn",onClick:()=>{Mt("click"),L(!0)},className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-[#C82A0E] hover:bg-[#FFF1EE]",children:[S.jsx(lo,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:"Clear All Data"})]})]})]}),b&&S.jsx("p",{role:b.tone==="error"?"alert":"status","data-testid":"data-menu-status",className:`mt-3 rounded-xl border-2 border-[#18181B] px-3 py-2 text-xs font-bold ${b.tone==="error"?"bg-[#FFF1EE] text-[#C82A0E]":"bg-[#F4FCE8] text-[#15803D]"}`,children:b.text})]})]})})}function pv({totalReceived:r,totalSpent:e,currentBalance:t}){const s=t<0;return S.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4",children:[S.jsxs("article",{className:"zine-card min-w-0 bg-white p-4",children:[S.jsxs("div",{className:"flex items-center justify-between gap-2",children:[S.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Money Received"}),S.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#B8F26B] text-[#18181B]",children:S.jsx(pf,{className:"h-4 w-4"})})]}),S.jsx("p",{"data-testid":"kpi-received",className:"font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold text-[#18181B]",children:Xe(r)}),S.jsx("p",{className:"mt-1 text-xs font-medium text-[#52525B]",children:"Pocket money, gigs & cashback"})]}),S.jsxs("article",{className:"zine-card min-w-0 bg-white p-4",children:[S.jsxs("div",{className:"flex items-center justify-between gap-2",children:[S.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Money Spent"}),S.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FF6B4A] text-white",children:S.jsx(mf,{className:"h-4 w-4"})})]}),S.jsx("p",{"data-testid":"kpi-spent",className:"font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold text-[#18181B]",children:Xe(e)}),S.jsx("p",{className:"mt-1 text-xs font-medium text-[#52525B]",children:"Total tracked expenses"})]}),S.jsxs("article",{className:`zine-card min-w-0 p-4 ${s?"bg-[#FFF0EC]":"bg-[#F3EFE4]"}`,children:[S.jsxs("div",{className:"flex items-center justify-between gap-2",children:[S.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Current Balance"}),S.jsx("span",{"aria-hidden":"true",className:`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] ${s?"bg-[#FF6B4A] text-white":"bg-[#FFD84D] text-[#18181B]"}`,children:S.jsx(O_,{className:"h-4 w-4"})})]}),S.jsx("p",{"data-testid":"kpi-balance",className:`font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold ${s?"text-[#C82A0E]":"text-[#18181B]"}`,children:Xe(t)}),S.jsx("p",{className:"mt-1 text-xs font-medium text-[#52525B]",children:s?"Deficit — pause extra spends":"Available toward goal"})]})]})}function mv({goal:r,progress:e,onUpdateGoal:t,onClearGoal:s}){const[o,l]=Ve.useState((r==null?void 0:r.title)??""),[u,d]=Ve.useState(r?String(r.targetAmount):""),[h,m]=Ve.useState((r==null?void 0:r.targetDate)??""),[x,g]=Ve.useState(null),[v,M]=Ve.useState(!1);Ve.useEffect(()=>{l((r==null?void 0:r.title)??""),d(r?String(r.targetAmount):""),m((r==null?void 0:r.targetDate)??""),g(null)},[r==null?void 0:r.title,r==null?void 0:r.targetAmount,r==null?void 0:r.targetDate]);const w=y=>{y.preventDefault();const _=iv({title:o,targetAmount:u,targetDate:h});if(!_.ok){Mt("error"),g(_.error),M(!1);return}g(null),t(_.value),M(!0),window.setTimeout(()=>M(!1),1800)},b=e?e.remainingDays>0?`${e.remainingDays} day(s) left`:e.remainingDays===0?"Target date is today":`${Math.abs(e.remainingDays)} day(s) past target`:"Not set yet";return S.jsxs("section",{"data-testid":"goal-card","aria-labelledby":"savings-goal-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[S.jsx("div",{className:"flex flex-wrap items-start justify-between gap-2",children:S.jsxs("div",{className:"min-w-0 flex-1",children:[S.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[S.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:S.jsx(L_,{className:"h-4 w-4"})}),S.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#52525B]",children:"Savings Goal"}),S.jsx("span",{className:`zine-pill px-2.5 py-0.5 text-[11px] font-extrabold ${e!=null&&e.isAchieved?"bg-[#B8F26B] text-[#18181B]":"bg-[#F3EFE4] text-[#18181B]"}`,children:e!=null&&e.isAchieved?"Goal Achieved!":b}),r&&S.jsxs("button",{type:"button","data-testid":"goal-clear-btn","aria-label":"Clear savings goal",onClick:()=>{Mt("delete"),s()},className:"ml-auto inline-flex items-center gap-1 rounded-lg border border-[#18181B]/30 bg-white px-2 py-0.5 text-[11px] font-bold text-[#52525B] hover:border-[#18181B] hover:bg-[#FFF1EE] hover:text-[#C82A0E]",children:[S.jsx(lo,{className:"h-3 w-3","aria-hidden":"true"}),S.jsx("span",{children:"Clear"})]})]}),r&&e?S.jsxs("div",{className:"mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",children:[S.jsx("h2",{id:"savings-goal-heading",className:"font-display truncate text-xl font-extrabold text-[#18181B] sm:text-2xl",children:r.title}),S.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#52525B]",children:[S.jsxs("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:["Target: ",Xe(r.targetAmount)]}),S.jsxs("span",{className:"inline-flex items-center gap-1",children:[S.jsx(__,{className:"h-3.5 w-3.5","aria-hidden":"true"}),"By ",r.targetDate]})]})]}):S.jsxs("div",{className:"mt-2",children:[S.jsx("h2",{id:"savings-goal-heading",className:"font-display text-xl font-extrabold text-[#18181B] sm:text-2xl",children:"Set your savings goal"}),S.jsx("p",{className:"mt-0.5 text-xs font-medium text-[#52525B]",children:"Choose something you're saving for, a rupee target, and a deadline to fill the 3D vault."})]})]})}),r&&e?S.jsxs("div",{className:"mt-3",children:[S.jsxs("div",{className:"mb-1.5 flex flex-wrap items-baseline justify-between gap-2",children:[S.jsxs("p",{"data-testid":"goal-progress-text",className:"text-sm font-extrabold text-[#18181B]",children:[S.jsxs("span",{className:"font-mono-num tabular-nums",children:[e.progressPercent,"%"]})," ","funded (",Xe(e.savedTowardGoal)," of"," ",Xe(r.targetAmount),")"]}),S.jsx("span",{className:"font-mono-num tabular-nums text-xs font-bold text-[#52525B]",children:e.isAchieved?"Ready to buy!":`${Xe(e.amountRemaining)} to go`})]}),S.jsx("div",{className:"h-4 w-full overflow-hidden rounded-full border-2 border-[#18181B] bg-[#F3EFE4]",children:S.jsx("div",{"data-testid":"goal-progress-bar",role:"progressbar","aria-label":"Savings goal progress","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":e.progressPercent,style:{width:`${e.progressPercent}%`},className:`h-full transition-[width,background-color] duration-300 ${e.isAchieved?"bg-[#B8F26B]":"bg-[#3B5BFF]"}`})})]}):S.jsx("div",{"data-testid":"goal-progress-text",className:"mt-3 rounded-xl border-2 border-dashed border-[#18181B]/30 bg-[#FBF8F1] px-3 py-2 text-xs font-semibold text-[#52525B]",children:"No goal active yet — once saved, your progress bar and daily target appear here."}),S.jsxs("form",{noValidate:!0,"data-testid":"goal-form",onSubmit:w,className:"mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[S.jsxs("div",{className:"grid grid-cols-1 gap-2.5 sm:grid-cols-[1.2fr_0.9fr_1fr_auto] sm:items-end",children:[S.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[S.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Goal Title"}),S.jsx("input",{type:"text","data-testid":"goal-title-input",value:o,onChange:y=>l(y.target.value),placeholder:"e.g. Headphones",className:"zine-input w-full px-2.5 py-1.5 text-sm font-semibold"})]}),S.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[S.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Target (₹)"}),S.jsx("input",{type:"text",inputMode:"decimal","data-testid":"goal-amount-input",value:u,onChange:y=>d(y.target.value),placeholder:"e.g. 2000",className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"})]}),S.jsxs("div",{className:"flex min-w-0 flex-col gap-1",children:[S.jsxs("div",{className:"flex items-center justify-between gap-2",children:[S.jsx("label",{htmlFor:"goal-date-field",className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Target Date"}),S.jsx("button",{type:"button",onClick:()=>{Mt("click"),m(co($n(),30)),g(null)},className:"rounded-md border border-[#18181B] bg-[#F3EFE4] px-1.5 py-0.5 text-[10px] font-bold text-[#18181B] hover:bg-[#FFD84D]",children:"+30d"})]}),S.jsx("input",{id:"goal-date-field",type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"goal-date-input",value:h,onChange:y=>m(y.target.value),className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"})]}),S.jsxs("button",{type:"submit","data-testid":"goal-submit-btn",className:"zine-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FFD84D] px-3.5 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#B8F26B]",children:[S.jsx(tc,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:v?"Saved!":r?"Update Goal":"Save Goal"})]})]}),x&&S.jsx("p",{role:"alert","data-testid":"goal-error",className:"mt-2.5 rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-3 py-1.5 text-xs font-bold text-[#C82A0E]",children:x})]})]})}const xm={info:{card:"bg-white",badge:"bg-[#3B5BFF] text-white",label:"Insight",Icon:A_},success:{card:"bg-[#F4FCE8]",badge:"bg-[#B8F26B] text-[#18181B]",label:"On Track",Icon:Dg},warning:{card:"bg-[#FFFBEA]",badge:"bg-[#FFD84D] text-[#18181B]",label:"Watch",Icon:I_},danger:{card:"bg-[#FFF1EE]",badge:"bg-[#FF6B4A] text-white",label:"Alert",Icon:D_}};function gv({alerts:r}){return S.jsxs("section",{"aria-labelledby":"smart-alerts-heading",className:"min-w-0",children:[S.jsxs("div",{className:"mb-3 flex flex-wrap items-center justify-between gap-2",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FFD84D]",children:S.jsx(g_,{className:"h-4 w-4 text-[#18181B]"})}),S.jsx("h2",{id:"smart-alerts-heading",className:"font-display text-xl font-extrabold text-[#18181B]",children:"Smart Alerts"})]}),S.jsx("span",{className:"zine-pill bg-[#F3EFE4] px-2.5 py-0.5 text-xs font-bold text-[#52525B]",children:"Live recalculation • Last 7 days = This week"})]}),S.jsx("div",{"data-testid":"smart-alerts-list",className:"grid grid-cols-1 gap-3 md:grid-cols-3",children:r.map(e=>{const t=xm[e.severity]??xm.info,{Icon:s}=t;return S.jsxs("article",{"data-testid":"smart-alert-item",className:`zine-card flex min-w-0 flex-col justify-between gap-2 p-4 ${t.card}`,children:[S.jsxs("div",{className:"flex items-center justify-between gap-2",children:[S.jsx("h3",{className:"text-sm font-extrabold text-[#18181B]",children:e.title}),S.jsxs("span",{className:`zine-pill inline-flex shrink-0 items-center gap-1 px-2 py-0.5 text-[11px] font-extrabold ${t.badge}`,children:[S.jsx(s,{className:"h-3 w-3","aria-hidden":"true"}),t.label]})]}),S.jsx("p",{className:"text-sm font-medium leading-snug text-[#18181B]",children:e.message})]},e.id)})})]})}const _m=["#FF6B4A","#3B5BFF","#FFD84D","#B8F26B","#A855F7","#14B8A6"];function xv({breakdown:r,totalSpent:e}){const s=2*Math.PI*56;let o=0;const l=r.map((u,d)=>{const h=e>0?u.amount/e:0,m=h*s,x=-o*s;return o+=h,{...u,color:_m[d%_m.length],dashLength:m,dashOffset:x}});return S.jsxs("section",{"data-testid":"category-chart","aria-labelledby":"category-chart-heading",className:"zine-card flex min-w-0 flex-col justify-between bg-white p-4 sm:p-5",children:[S.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#FF6B4A] text-white",children:S.jsx(v_,{className:"h-4 w-4"})}),S.jsxs("div",{children:[S.jsx("h2",{id:"category-chart-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Spending by Category"}),S.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"Full ledger expense breakdown"})]})]}),S.jsx("span",{className:"font-mono-num tabular-nums zine-pill bg-[#F3EFE4] px-3 py-1 text-xs font-extrabold text-[#18181B]",children:Xe(e)})]}),e<=0||r.length===0?S.jsxs("div",{className:"mt-5 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#18181B]/35 bg-[#FBF8F1] px-4 py-10 text-center",children:[S.jsx("p",{className:"text-sm font-extrabold text-[#18181B]",children:"No expenses logged yet"}),S.jsx("p",{className:"mt-1 max-w-xs text-xs font-medium text-[#52525B]",children:"Add a Money Out entry below to see your donut breakdown and top spending categories."})]}):S.jsxs("div",{className:"mt-5 grid grid-cols-1 items-center gap-5 sm:grid-cols-[160px_1fr]",children:[S.jsxs("div",{className:"relative mx-auto flex h-40 w-40 shrink-0 items-center justify-center",children:[S.jsxs("svg",{viewBox:"0 0 148 148",className:"h-full w-full -rotate-90",role:"img","aria-label":`Category spending chart totaling ${Xe(e)}`,children:[S.jsx("circle",{cx:"74",cy:"74",r:56,fill:"none",stroke:"#F3EFE4",strokeWidth:"22"}),l.map(u=>S.jsx("circle",{cx:"74",cy:"74",r:56,fill:"none",stroke:u.color,strokeWidth:"22",strokeDasharray:`${u.dashLength} ${s}`,strokeDashoffset:u.dashOffset,strokeLinecap:"butt"},u.category)),S.jsx("circle",{cx:"74",cy:"74",r:45,fill:"none",stroke:"#18181B",strokeWidth:"2"}),S.jsx("circle",{cx:"74",cy:"74",r:67,fill:"none",stroke:"#18181B",strokeWidth:"2"})]}),S.jsxs("div",{className:"pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center",children:[S.jsx("span",{className:"text-[10px] font-extrabold uppercase tracking-wider text-[#52525B]",children:"Spent"}),S.jsx("span",{className:"font-mono-num tabular-nums text-sm font-extrabold text-[#18181B]",children:Xe(e)})]})]}),S.jsx("ul",{className:"min-w-0 space-y-2.5",children:l.map(u=>S.jsxs("li",{className:"min-w-0",children:[S.jsxs("div",{className:"mb-1 flex items-center justify-between gap-2 text-xs font-bold",children:[S.jsxs("span",{className:"flex min-w-0 items-center gap-2 text-[#18181B]",children:[S.jsx("span",{"aria-hidden":"true",className:"inline-block h-3 w-3 shrink-0 rounded-sm border border-[#18181B]",style:{backgroundColor:u.color}}),S.jsx("span",{className:"truncate",children:u.category})]}),S.jsxs("span",{className:"font-mono-num tabular-nums shrink-0 text-[#18181B]",children:[Xe(u.amount)," ",S.jsxs("span",{className:"text-[#52525B]",children:["(",u.percentage,"%)"]})]})]}),S.jsx("div",{className:"h-2.5 w-full overflow-hidden rounded-full border border-[#18181B] bg-[#F3EFE4]",children:S.jsx("div",{style:{width:`${Math.max(4,u.percentage)}%`,backgroundColor:u.color},className:"h-full"})})]},u.category))})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sf="170",ia={ROTATE:0,DOLLY:1,PAN:2},ta={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_v=0,vm=1,vv=2,jg=1,Wg=2,er=3,sr=0,zn=1,tr=2,Ur=0,ra=1,ym=2,Sm=3,Mm=4,yv=5,as=100,Sv=101,Mv=102,Ev=103,wv=104,Tv=200,bv=201,Av=202,Cv=203,wd=204,Td=205,Rv=206,Pv=207,Nv=208,Dv=209,Lv=210,Iv=211,Fv=212,Uv=213,kv=214,bd=0,Ad=1,Cd=2,la=3,Rd=4,Pd=5,Nd=6,Dd=7,Xg=0,Bv=1,Ov=2,kr=0,zv=1,Hv=2,Vv=3,Yg=4,Gv=5,jv=6,Wv=7,$g=300,ca=301,ua=302,Ld=303,Id=304,nc=306,Fd=1e3,cs=1001,Ud=1002,Ci=1003,Xv=1004,Sl=1005,Ui=1006,Wu=1007,us=1008,ar=1009,qg=1010,Kg=1011,uo=1012,Mf=1013,ds=1014,nr=1015,ho=1016,Ef=1017,wf=1018,da=1020,Zg=35902,Qg=1021,Jg=1022,Ai=1023,e0=1024,t0=1025,sa=1026,fa=1027,n0=1028,Tf=1029,i0=1030,bf=1031,Af=1033,Gl=33776,jl=33777,Wl=33778,Xl=33779,kd=35840,Bd=35841,Od=35842,zd=35843,Hd=36196,Vd=37492,Gd=37496,jd=37808,Wd=37809,Xd=37810,Yd=37811,$d=37812,qd=37813,Kd=37814,Zd=37815,Qd=37816,Jd=37817,ef=37818,tf=37819,nf=37820,rf=37821,Yl=36492,sf=36494,af=36495,r0=36283,of=36284,lf=36285,cf=36286,Yv=3200,$v=3201,s0=0,qv=1,Fr="",ci="srgb",pa="srgb-linear",ic="linear",Ut="srgb",zs=7680,Em=519,Kv=512,Zv=513,Qv=514,a0=515,Jv=516,ey=517,ty=518,ny=519,wm=35044,Tm="300 es",ir=2e3,Zl=2001;class ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$l=Math.PI/180,uf=180/Math.PI;function po(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(En[r&255]+En[r>>8&255]+En[r>>16&255]+En[r>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]).toLowerCase()}function bn(r,e,t){return Math.max(e,Math.min(t,r))}function iy(r,e){return(r%e+e)%e}function Xu(r,e,t){return(1-t)*r+t*e}function Qa(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Bn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const ry={DEG2RAD:$l};class dt{constructor(e=0,t=0){dt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(bn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*s-u*o+e.x,this.y=l*o+u*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mt{constructor(e,t,s,o,l,u,d,h,m){mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,d,h,m)}set(e,t,s,o,l,u,d,h,m){const x=this.elements;return x[0]=e,x[1]=o,x[2]=d,x[3]=t,x[4]=l,x[5]=h,x[6]=s,x[7]=u,x[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],d=s[3],h=s[6],m=s[1],x=s[4],g=s[7],v=s[2],M=s[5],w=s[8],b=o[0],y=o[3],_=o[6],L=o[1],N=o[4],R=o[7],X=o[2],U=o[5],I=o[8];return l[0]=u*b+d*L+h*X,l[3]=u*y+d*N+h*U,l[6]=u*_+d*R+h*I,l[1]=m*b+x*L+g*X,l[4]=m*y+x*N+g*U,l[7]=m*_+x*R+g*I,l[2]=v*b+M*L+w*X,l[5]=v*y+M*N+w*U,l[8]=v*_+M*R+w*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],x=e[8];return t*u*x-t*d*m-s*l*x+s*d*h+o*l*m-o*u*h}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],x=e[8],g=x*u-d*m,v=d*h-x*l,M=m*l-u*h,w=t*g+s*v+o*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=g*b,e[1]=(o*m-x*s)*b,e[2]=(d*s-o*u)*b,e[3]=v*b,e[4]=(x*t-o*h)*b,e[5]=(o*l-d*t)*b,e[6]=M*b,e[7]=(s*h-m*t)*b,e[8]=(u*t-s*l)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,u,d){const h=Math.cos(l),m=Math.sin(l);return this.set(s*h,s*m,-s*(h*u+m*d)+u+e,-o*m,o*h,-o*(-m*u+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(Yu.makeScale(e,t)),this}rotate(e){return this.premultiply(Yu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yu=new mt;function o0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ql(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function sy(){const r=Ql("canvas");return r.style.display="block",r}const bm={};function so(r){r in bm||(bm[r]=!0,console.warn(r))}function ay(r,e,t){return new Promise(function(s,o){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}function oy(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ly(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Rt={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(r.r=rr(r.r),r.g=rr(r.g),r.b=rr(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(r.r=aa(r.r),r.g=aa(r.g),r.b=aa(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fr?ic:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function rr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function aa(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Am=[.64,.33,.3,.6,.15,.06],Cm=[.2126,.7152,.0722],Rm=[.3127,.329],Pm=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nm=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Rt.define({[pa]:{primaries:Am,whitePoint:Rm,transfer:ic,toXYZ:Pm,fromXYZ:Nm,luminanceCoefficients:Cm,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:Am,whitePoint:Rm,transfer:Ut,toXYZ:Pm,fromXYZ:Nm,luminanceCoefficients:Cm,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}});let Hs;class cy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hs===void 0&&(Hs=Ql("canvas")),Hs.width=e.width,Hs.height=e.height;const s=Hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),t=Hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ql("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=rr(l[u]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(rr(t[s]/255)*255):t[s]=rr(t[s]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uy=0;class l0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=po(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push($u(o[u].image)):l.push($u(o[u]))}else l=$u(o);s.url=l}return t||(e.images[this.uuid]=s),s}}function $u(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?cy.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dy=0;class Hn extends ps{constructor(e=Hn.DEFAULT_IMAGE,t=Hn.DEFAULT_MAPPING,s=cs,o=cs,l=Ui,u=us,d=Ai,h=ar,m=Hn.DEFAULT_ANISOTROPY,x=Fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=po(),this.name="",this.source=new l0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=h,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$g)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fd:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case Ud:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fd:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case Ud:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=$g;Hn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,t=0,s=0,o=1){qt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*s+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*s+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*s+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*s+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l;const h=e.elements,m=h[0],x=h[4],g=h[8],v=h[1],M=h[5],w=h[9],b=h[2],y=h[6],_=h[10];if(Math.abs(x-v)<.01&&Math.abs(g-b)<.01&&Math.abs(w-y)<.01){if(Math.abs(x+v)<.1&&Math.abs(g+b)<.1&&Math.abs(w+y)<.1&&Math.abs(m+M+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(m+1)/2,R=(M+1)/2,X=(_+1)/2,U=(x+v)/4,I=(g+b)/4,H=(w+y)/4;return N>R&&N>X?N<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(N),o=U/s,l=I/s):R>X?R<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(R),s=U/o,l=H/o):X<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(X),s=I/l,o=H/l),this.set(s,o,l,t),this}let L=Math.sqrt((y-w)*(y-w)+(g-b)*(g-b)+(v-x)*(v-x));return Math.abs(L)<.001&&(L=1),this.x=(y-w)/L,this.y=(g-b)/L,this.z=(v-x)/L,this.w=Math.acos((m+M+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fy extends ps{constructor(e=1,t=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);const o={width:e,height:t,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const l=new Hn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);l.flipY=!1,l.generateMipmaps=s.generateMipmaps,l.internalFormat=s.internalFormat,this.textures=[];const u=s.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,o=e.textures.length;s<o;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new l0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fs extends fy{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class c0 extends Hn{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hy extends Hn{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hs{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,u,d){let h=s[o+0],m=s[o+1],x=s[o+2],g=s[o+3];const v=l[u+0],M=l[u+1],w=l[u+2],b=l[u+3];if(d===0){e[t+0]=h,e[t+1]=m,e[t+2]=x,e[t+3]=g;return}if(d===1){e[t+0]=v,e[t+1]=M,e[t+2]=w,e[t+3]=b;return}if(g!==b||h!==v||m!==M||x!==w){let y=1-d;const _=h*v+m*M+x*w+g*b,L=_>=0?1:-1,N=1-_*_;if(N>Number.EPSILON){const X=Math.sqrt(N),U=Math.atan2(X,_*L);y=Math.sin(y*U)/X,d=Math.sin(d*U)/X}const R=d*L;if(h=h*y+v*R,m=m*y+M*R,x=x*y+w*R,g=g*y+b*R,y===1-d){const X=1/Math.sqrt(h*h+m*m+x*x+g*g);h*=X,m*=X,x*=X,g*=X}}e[t]=h,e[t+1]=m,e[t+2]=x,e[t+3]=g}static multiplyQuaternionsFlat(e,t,s,o,l,u){const d=s[o],h=s[o+1],m=s[o+2],x=s[o+3],g=l[u],v=l[u+1],M=l[u+2],w=l[u+3];return e[t]=d*w+x*g+h*M-m*v,e[t+1]=h*w+x*v+m*g-d*M,e[t+2]=m*w+x*M+d*v-h*g,e[t+3]=x*w-d*g-h*v-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,m=d(s/2),x=d(o/2),g=d(l/2),v=h(s/2),M=h(o/2),w=h(l/2);switch(u){case"XYZ":this._x=v*x*g+m*M*w,this._y=m*M*g-v*x*w,this._z=m*x*w+v*M*g,this._w=m*x*g-v*M*w;break;case"YXZ":this._x=v*x*g+m*M*w,this._y=m*M*g-v*x*w,this._z=m*x*w-v*M*g,this._w=m*x*g+v*M*w;break;case"ZXY":this._x=v*x*g-m*M*w,this._y=m*M*g+v*x*w,this._z=m*x*w+v*M*g,this._w=m*x*g-v*M*w;break;case"ZYX":this._x=v*x*g-m*M*w,this._y=m*M*g+v*x*w,this._z=m*x*w-v*M*g,this._w=m*x*g+v*M*w;break;case"YZX":this._x=v*x*g+m*M*w,this._y=m*M*g+v*x*w,this._z=m*x*w-v*M*g,this._w=m*x*g-v*M*w;break;case"XZY":this._x=v*x*g-m*M*w,this._y=m*M*g-v*x*w,this._z=m*x*w+v*M*g,this._w=m*x*g+v*M*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],o=t[4],l=t[8],u=t[1],d=t[5],h=t[9],m=t[2],x=t[6],g=t[10],v=s+d+g;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(x-h)*M,this._y=(l-m)*M,this._z=(u-o)*M}else if(s>d&&s>g){const M=2*Math.sqrt(1+s-d-g);this._w=(x-h)/M,this._x=.25*M,this._y=(o+u)/M,this._z=(l+m)/M}else if(d>g){const M=2*Math.sqrt(1+d-s-g);this._w=(l-m)/M,this._x=(o+u)/M,this._y=.25*M,this._z=(h+x)/M}else{const M=2*Math.sqrt(1+g-s-d);this._w=(u-o)/M,this._x=(l+m)/M,this._y=(h+x)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bn(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,o=e._y,l=e._z,u=e._w,d=t._x,h=t._y,m=t._z,x=t._w;return this._x=s*x+u*d+o*m-l*h,this._y=o*x+u*h+l*d-s*m,this._z=l*x+u*m+s*h-o*d,this._w=u*x-s*d-o*h-l*m,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const s=this._x,o=this._y,l=this._z,u=this._w;let d=u*e._w+s*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=s,this._y=o,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const M=1-t;return this._w=M*u+t*this._w,this._x=M*s+t*this._x,this._y=M*o+t*this._y,this._z=M*l+t*this._z,this.normalize(),this}const m=Math.sqrt(h),x=Math.atan2(m,d),g=Math.sin((1-t)*x)/m,v=Math.sin(t*x)/m;return this._w=u*g+this._w*v,this._x=s*g+this._x*v,this._y=o*g+this._y*v,this._z=l*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,t=0,s=0){Q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,s=this.y,o=this.z,l=e.x,u=e.y,d=e.z,h=e.w,m=2*(u*o-d*s),x=2*(d*t-l*o),g=2*(l*s-u*t);return this.x=t+h*m+u*g-d*x,this.y=s+h*x+d*m-l*g,this.z=o+h*g+l*x-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,o=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*u-s*h,this.z=s*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return qu.copy(this).projectOnVector(e),this.sub(qu)}reflect(e){return this.sub(qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(bn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qu=new Q,Dm=new hs;class mo{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,Mi):Mi.fromBufferAttribute(l,u),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ml.copy(s.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ja),El.subVectors(this.max,Ja),Vs.subVectors(e.a,Ja),Gs.subVectors(e.b,Ja),js.subVectors(e.c,Ja),Cr.subVectors(Gs,Vs),Rr.subVectors(js,Gs),Jr.subVectors(Vs,js);let t=[0,-Cr.z,Cr.y,0,-Rr.z,Rr.y,0,-Jr.z,Jr.y,Cr.z,0,-Cr.x,Rr.z,0,-Rr.x,Jr.z,0,-Jr.x,-Cr.y,Cr.x,0,-Rr.y,Rr.x,0,-Jr.y,Jr.x,0];return!Ku(t,Vs,Gs,js,El)||(t=[1,0,0,0,1,0,0,0,1],!Ku(t,Vs,Gs,js,El))?!1:(wl.crossVectors(Cr,Rr),t=[wl.x,wl.y,wl.z],Ku(t,Vs,Gs,js,El))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const qi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Mi=new Q,Ml=new mo,Vs=new Q,Gs=new Q,js=new Q,Cr=new Q,Rr=new Q,Jr=new Q,Ja=new Q,El=new Q,wl=new Q,es=new Q;function Ku(r,e,t,s,o){for(let l=0,u=r.length-3;l<=u;l+=3){es.fromArray(r,l);const d=o.x*Math.abs(es.x)+o.y*Math.abs(es.y)+o.z*Math.abs(es.z),h=e.dot(es),m=t.dot(es),x=s.dot(es);if(Math.max(-Math.max(h,m,x),Math.min(h,m,x))>d)return!1}return!0}const py=new mo,eo=new Q,Zu=new Q;class Cf{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):py.setFromPoints(e).getCenter(s);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);const t=eo.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(eo,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(Zu)),this.expandByPoint(eo.copy(e.center).sub(Zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ki=new Q,Qu=new Q,Tl=new Q,Pr=new Q,Ju=new Q,bl=new Q,ed=new Q;class Rf{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){Qu.copy(e).add(t).multiplyScalar(.5),Tl.copy(t).sub(e).normalize(),Pr.copy(this.origin).sub(Qu);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Tl),d=Pr.dot(this.direction),h=-Pr.dot(Tl),m=Pr.lengthSq(),x=Math.abs(1-u*u);let g,v,M,w;if(x>0)if(g=u*h-d,v=u*d-h,w=l*x,g>=0)if(v>=-w)if(v<=w){const b=1/x;g*=b,v*=b,M=g*(g+u*v+2*d)+v*(u*g+v+2*h)+m}else v=l,g=Math.max(0,-(u*v+d)),M=-g*g+v*(v+2*h)+m;else v=-l,g=Math.max(0,-(u*v+d)),M=-g*g+v*(v+2*h)+m;else v<=-w?(g=Math.max(0,-(-u*l+d)),v=g>0?-l:Math.min(Math.max(-l,-h),l),M=-g*g+v*(v+2*h)+m):v<=w?(g=0,v=Math.min(Math.max(-l,-h),l),M=v*(v+2*h)+m):(g=Math.max(0,-(u*l+d)),v=g>0?l:Math.min(Math.max(-l,-h),l),M=-g*g+v*(v+2*h)+m);else v=u>0?-l:l,g=Math.max(0,-(u*v+d)),M=-g*g+v*(v+2*h)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(Qu).addScaledVector(Tl,v),M}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);const s=Ki.dot(this.direction),o=Ki.dot(Ki)-s*s,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=s-u,h=s+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,u,d,h;const m=1/this.direction.x,x=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(s=(e.min.x-v.x)*m,o=(e.max.x-v.x)*m):(s=(e.max.x-v.x)*m,o=(e.min.x-v.x)*m),x>=0?(l=(e.min.y-v.y)*x,u=(e.max.y-v.y)*x):(l=(e.max.y-v.y)*x,u=(e.min.y-v.y)*x),s>u||l>o||((l>s||isNaN(s))&&(s=l),(u<o||isNaN(o))&&(o=u),g>=0?(d=(e.min.z-v.z)*g,h=(e.max.z-v.z)*g):(d=(e.max.z-v.z)*g,h=(e.min.z-v.z)*g),s>h||d>o)||((d>s||s!==s)&&(s=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,s,o,l){Ju.subVectors(t,e),bl.subVectors(s,e),ed.crossVectors(Ju,bl);let u=this.direction.dot(ed),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Pr.subVectors(this.origin,e);const h=d*this.direction.dot(bl.crossVectors(Pr,bl));if(h<0)return null;const m=d*this.direction.dot(Ju.cross(Pr));if(m<0||h+m>u)return null;const x=-d*Pr.dot(ed);return x<0?null:this.at(x/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt{constructor(e,t,s,o,l,u,d,h,m,x,g,v,M,w,b,y){Xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,d,h,m,x,g,v,M,w,b,y)}set(e,t,s,o,l,u,d,h,m,x,g,v,M,w,b,y){const _=this.elements;return _[0]=e,_[4]=t,_[8]=s,_[12]=o,_[1]=l,_[5]=u,_[9]=d,_[13]=h,_[2]=m,_[6]=x,_[10]=g,_[14]=v,_[3]=M,_[7]=w,_[11]=b,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,s=e.elements,o=1/Ws.setFromMatrixColumn(e,0).length(),l=1/Ws.setFromMatrixColumn(e,1).length(),u=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*u,t[9]=s[9]*u,t[10]=s[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,o=e.y,l=e.z,u=Math.cos(s),d=Math.sin(s),h=Math.cos(o),m=Math.sin(o),x=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const v=u*x,M=u*g,w=d*x,b=d*g;t[0]=h*x,t[4]=-h*g,t[8]=m,t[1]=M+w*m,t[5]=v-b*m,t[9]=-d*h,t[2]=b-v*m,t[6]=w+M*m,t[10]=u*h}else if(e.order==="YXZ"){const v=h*x,M=h*g,w=m*x,b=m*g;t[0]=v+b*d,t[4]=w*d-M,t[8]=u*m,t[1]=u*g,t[5]=u*x,t[9]=-d,t[2]=M*d-w,t[6]=b+v*d,t[10]=u*h}else if(e.order==="ZXY"){const v=h*x,M=h*g,w=m*x,b=m*g;t[0]=v-b*d,t[4]=-u*g,t[8]=w+M*d,t[1]=M+w*d,t[5]=u*x,t[9]=b-v*d,t[2]=-u*m,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const v=u*x,M=u*g,w=d*x,b=d*g;t[0]=h*x,t[4]=w*m-M,t[8]=v*m+b,t[1]=h*g,t[5]=b*m+v,t[9]=M*m-w,t[2]=-m,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const v=u*h,M=u*m,w=d*h,b=d*m;t[0]=h*x,t[4]=b-v*g,t[8]=w*g+M,t[1]=g,t[5]=u*x,t[9]=-d*x,t[2]=-m*x,t[6]=M*g+w,t[10]=v-b*g}else if(e.order==="XZY"){const v=u*h,M=u*m,w=d*h,b=d*m;t[0]=h*x,t[4]=-g,t[8]=m*x,t[1]=v*g+b,t[5]=u*x,t[9]=M*g-w,t[2]=w*g-M,t[6]=d*x,t[10]=b*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(my,e,gy)}lookAt(e,t,s){const o=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Nr.crossVectors(s,Xn),Nr.lengthSq()===0&&(Math.abs(s.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Nr.crossVectors(s,Xn)),Nr.normalize(),Al.crossVectors(Xn,Nr),o[0]=Nr.x,o[4]=Al.x,o[8]=Xn.x,o[1]=Nr.y,o[5]=Al.y,o[9]=Xn.y,o[2]=Nr.z,o[6]=Al.z,o[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],d=s[4],h=s[8],m=s[12],x=s[1],g=s[5],v=s[9],M=s[13],w=s[2],b=s[6],y=s[10],_=s[14],L=s[3],N=s[7],R=s[11],X=s[15],U=o[0],I=o[4],H=o[8],P=o[12],C=o[1],O=o[5],te=o[9],q=o[13],de=o[2],ue=o[6],se=o[10],fe=o[14],z=o[3],ce=o[7],le=o[11],k=o[15];return l[0]=u*U+d*C+h*de+m*z,l[4]=u*I+d*O+h*ue+m*ce,l[8]=u*H+d*te+h*se+m*le,l[12]=u*P+d*q+h*fe+m*k,l[1]=x*U+g*C+v*de+M*z,l[5]=x*I+g*O+v*ue+M*ce,l[9]=x*H+g*te+v*se+M*le,l[13]=x*P+g*q+v*fe+M*k,l[2]=w*U+b*C+y*de+_*z,l[6]=w*I+b*O+y*ue+_*ce,l[10]=w*H+b*te+y*se+_*le,l[14]=w*P+b*q+y*fe+_*k,l[3]=L*U+N*C+R*de+X*z,l[7]=L*I+N*O+R*ue+X*ce,l[11]=L*H+N*te+R*se+X*le,l[15]=L*P+N*q+R*fe+X*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],u=e[1],d=e[5],h=e[9],m=e[13],x=e[2],g=e[6],v=e[10],M=e[14],w=e[3],b=e[7],y=e[11],_=e[15];return w*(+l*h*g-o*m*g-l*d*v+s*m*v+o*d*M-s*h*M)+b*(+t*h*M-t*m*v+l*u*v-o*u*M+o*m*x-l*h*x)+y*(+t*m*g-t*d*M-l*u*g+s*u*M+l*d*x-s*m*x)+_*(-o*d*x-t*h*g+t*d*v+o*u*g-s*u*v+s*h*x)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],x=e[8],g=e[9],v=e[10],M=e[11],w=e[12],b=e[13],y=e[14],_=e[15],L=g*y*m-b*v*m+b*h*M-d*y*M-g*h*_+d*v*_,N=w*v*m-x*y*m-w*h*M+u*y*M+x*h*_-u*v*_,R=x*b*m-w*g*m+w*d*M-u*b*M-x*d*_+u*g*_,X=w*g*h-x*b*h-w*d*v+u*b*v+x*d*y-u*g*y,U=t*L+s*N+o*R+l*X;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/U;return e[0]=L*I,e[1]=(b*v*l-g*y*l-b*o*M+s*y*M+g*o*_-s*v*_)*I,e[2]=(d*y*l-b*h*l+b*o*m-s*y*m-d*o*_+s*h*_)*I,e[3]=(g*h*l-d*v*l-g*o*m+s*v*m+d*o*M-s*h*M)*I,e[4]=N*I,e[5]=(x*y*l-w*v*l+w*o*M-t*y*M-x*o*_+t*v*_)*I,e[6]=(w*h*l-u*y*l-w*o*m+t*y*m+u*o*_-t*h*_)*I,e[7]=(u*v*l-x*h*l+x*o*m-t*v*m-u*o*M+t*h*M)*I,e[8]=R*I,e[9]=(w*g*l-x*b*l-w*s*M+t*b*M+x*s*_-t*g*_)*I,e[10]=(u*b*l-w*d*l+w*s*m-t*b*m-u*s*_+t*d*_)*I,e[11]=(x*d*l-u*g*l-x*s*m+t*g*m+u*s*M-t*d*M)*I,e[12]=X*I,e[13]=(x*b*o-w*g*o+w*s*v-t*b*v-x*s*y+t*g*y)*I,e[14]=(w*d*o-u*b*o-w*s*h+t*b*h+u*s*y-t*d*y)*I,e[15]=(u*g*o-x*d*o+x*s*h-t*g*h-u*s*v+t*d*v)*I,this}scale(e){const t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),o=Math.sin(t),l=1-s,u=e.x,d=e.y,h=e.z,m=l*u,x=l*d;return this.set(m*u+s,m*d-o*h,m*h+o*d,0,m*d+o*h,x*d+s,x*h-o*u,0,m*h-o*d,x*h+o*u,l*h*h+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,u){return this.set(1,s,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){const o=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,m=l+l,x=u+u,g=d+d,v=l*m,M=l*x,w=l*g,b=u*x,y=u*g,_=d*g,L=h*m,N=h*x,R=h*g,X=s.x,U=s.y,I=s.z;return o[0]=(1-(b+_))*X,o[1]=(M+R)*X,o[2]=(w-N)*X,o[3]=0,o[4]=(M-R)*U,o[5]=(1-(v+_))*U,o[6]=(y+L)*U,o[7]=0,o[8]=(w+N)*I,o[9]=(y-L)*I,o[10]=(1-(v+b))*I,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){const o=this.elements;let l=Ws.set(o[0],o[1],o[2]).length();const u=Ws.set(o[4],o[5],o[6]).length(),d=Ws.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Ei.copy(this);const m=1/l,x=1/u,g=1/d;return Ei.elements[0]*=m,Ei.elements[1]*=m,Ei.elements[2]*=m,Ei.elements[4]*=x,Ei.elements[5]*=x,Ei.elements[6]*=x,Ei.elements[8]*=g,Ei.elements[9]*=g,Ei.elements[10]*=g,t.setFromRotationMatrix(Ei),s.x=l,s.y=u,s.z=d,this}makePerspective(e,t,s,o,l,u,d=ir){const h=this.elements,m=2*l/(t-e),x=2*l/(s-o),g=(t+e)/(t-e),v=(s+o)/(s-o);let M,w;if(d===ir)M=-(u+l)/(u-l),w=-2*u*l/(u-l);else if(d===Zl)M=-u/(u-l),w=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=m,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=x,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,s,o,l,u,d=ir){const h=this.elements,m=1/(t-e),x=1/(s-o),g=1/(u-l),v=(t+e)*m,M=(s+o)*x;let w,b;if(d===ir)w=(u+l)*g,b=-2*g;else if(d===Zl)w=l*g,b=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*m,h[4]=0,h[8]=0,h[12]=-v,h[1]=0,h[5]=2*x,h[9]=0,h[13]=-M,h[2]=0,h[6]=0,h[10]=b,h[14]=-w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const Ws=new Q,Ei=new Xt,my=new Q(0,0,0),gy=new Q(1,1,1),Nr=new Q,Al=new Q,Xn=new Q,Lm=new Xt,Im=new hs;class Bi{constructor(e=0,t=0,s=0,o=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],m=o[5],x=o[9],g=o[2],v=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(bn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,M),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(bn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-bn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(bn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,m),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-bn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-x,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return Lm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lm,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Im.setFromEuler(this),this.setFromQuaternion(Im,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class Pf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xy=0;const Fm=new Q,Xs=new hs,Zi=new Xt,Cl=new Q,to=new Q,_y=new Q,vy=new hs,Um=new Q(1,0,0),km=new Q(0,1,0),Bm=new Q(0,0,1),Om={type:"added"},yy={type:"removed"},Ys={type:"childadded",child:null},td={type:"childremoved",child:null};class gn extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new Q,t=new Bi,s=new hs,o=new Q(1,1,1);function l(){s.setFromEuler(t,!1)}function u(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Xt},normalMatrix:{value:new mt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Um,e)}rotateY(e){return this.rotateOnAxis(km,e)}rotateZ(e){return this.rotateOnAxis(Bm,e)}translateOnAxis(e,t){return Fm.copy(e).applyQuaternion(this.quaternion),this.position.add(Fm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Um,e)}translateY(e){return this.translateOnAxis(km,e)}translateZ(e){return this.translateOnAxis(Bm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Cl.copy(e):Cl.set(e,t,s);const o=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(to,Cl,this.up):Zi.lookAt(Cl,to,this.up),this.quaternion.setFromRotationMatrix(Zi),o&&(Zi.extractRotation(o.matrixWorld),Xs.setFromRotationMatrix(Zi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Om),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yy),td.child=e,this.dispatchEvent(td),td.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Om),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){const u=this.children[s].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,_y),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,vy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let m=0,x=h.length;m<x;m++){const g=h[m];l(e.shapes,g)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,m=this.material.length;h<m;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),m=u(e.textures),x=u(e.images),g=u(e.shapes),v=u(e.skeletons),M=u(e.animations),w=u(e.nodes);d.length>0&&(s.geometries=d),h.length>0&&(s.materials=h),m.length>0&&(s.textures=m),x.length>0&&(s.images=x),g.length>0&&(s.shapes=g),v.length>0&&(s.skeletons=v),M.length>0&&(s.animations=M),w.length>0&&(s.nodes=w)}return s.object=o,s;function u(d){const h=[];for(const m in d){const x=d[m];delete x.metadata,h.push(x)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}}gn.DEFAULT_UP=new Q(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new Q,Qi=new Q,nd=new Q,Ji=new Q,$s=new Q,qs=new Q,zm=new Q,id=new Q,rd=new Q,sd=new Q,ad=new qt,od=new qt,ld=new qt;class bi{constructor(e=new Q,t=new Q,s=new Q){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),wi.subVectors(e,t),o.cross(wi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){wi.subVectors(o,t),Qi.subVectors(s,t),nd.subVectors(e,t);const u=wi.dot(wi),d=wi.dot(Qi),h=wi.dot(nd),m=Qi.dot(Qi),x=Qi.dot(nd),g=u*m-d*d;if(g===0)return l.set(0,0,0),null;const v=1/g,M=(m*h-d*x)*v,w=(u*x-d*h)*v;return l.set(1-M-w,w,M)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,s,o,l,u,d,h){return this.getBarycoord(e,t,s,o,Ji)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Ji.x),h.addScaledVector(u,Ji.y),h.addScaledVector(d,Ji.z),h)}static getInterpolatedAttribute(e,t,s,o,l,u){return ad.setScalar(0),od.setScalar(0),ld.setScalar(0),ad.fromBufferAttribute(e,t),od.fromBufferAttribute(e,s),ld.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(ad,l.x),u.addScaledVector(od,l.y),u.addScaledVector(ld,l.z),u}static isFrontFacing(e,t,s,o){return wi.subVectors(s,t),Qi.subVectors(e,t),wi.cross(Qi).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),wi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return bi.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,o=this.b,l=this.c;let u,d;$s.subVectors(o,s),qs.subVectors(l,s),id.subVectors(e,s);const h=$s.dot(id),m=qs.dot(id);if(h<=0&&m<=0)return t.copy(s);rd.subVectors(e,o);const x=$s.dot(rd),g=qs.dot(rd);if(x>=0&&g<=x)return t.copy(o);const v=h*g-x*m;if(v<=0&&h>=0&&x<=0)return u=h/(h-x),t.copy(s).addScaledVector($s,u);sd.subVectors(e,l);const M=$s.dot(sd),w=qs.dot(sd);if(w>=0&&M<=w)return t.copy(l);const b=M*m-h*w;if(b<=0&&m>=0&&w<=0)return d=m/(m-w),t.copy(s).addScaledVector(qs,d);const y=x*w-M*g;if(y<=0&&g-x>=0&&M-w>=0)return zm.subVectors(l,o),d=(g-x)/(g-x+(M-w)),t.copy(o).addScaledVector(zm,d);const _=1/(y+b+v);return u=b*_,d=v*_,t.copy(s).addScaledVector($s,u).addScaledVector(qs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const u0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},Rl={h:0,s:0,l:0};function cd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Et{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,s,o=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=s,Rt.toWorkingColorSpace(this,o),this}setHSL(e,t,s,o=Rt.workingColorSpace){if(e=iy(e,1),t=bn(t,0,1),s=bn(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,u=2*s-l;this.r=cd(u,l,e+1/3),this.g=cd(u,l,e),this.b=cd(u,l,e-1/3)}return Rt.toWorkingColorSpace(this,o),this}setStyle(e,t=ci){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ci){const s=u0[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return Rt.fromWorkingColorSpace(wn.copy(this),e),Math.round(bn(wn.r*255,0,255))*65536+Math.round(bn(wn.g*255,0,255))*256+Math.round(bn(wn.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(wn.copy(this),t);const s=wn.r,o=wn.g,l=wn.b,u=Math.max(s,o,l),d=Math.min(s,o,l);let h,m;const x=(d+u)/2;if(d===u)h=0,m=0;else{const g=u-d;switch(m=x<=.5?g/(u+d):g/(2-u-d),u){case s:h=(o-l)/g+(o<l?6:0);break;case o:h=(l-s)/g+2;break;case l:h=(s-o)/g+4;break}h/=6}return e.h=h,e.s=m,e.l=x,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=ci){Rt.fromWorkingColorSpace(wn.copy(this),e);const t=wn.r,s=wn.g,o=wn.b;return e!==ci?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,t,s){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(Rl);const s=Xu(Dr.h,Rl.h,t),o=Xu(Dr.s,Rl.s,t),l=Xu(Dr.l,Rl.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new Et;Et.NAMES=u0;let Sy=0;class go extends ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=po(),this.name="",this.blending=ra,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wd,this.blendDst=Td,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Em,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==ra&&(s.blending=this.blending),this.side!==sr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==wd&&(s.blendSrc=this.blendSrc),this.blendDst!==Td&&(s.blendDst=this.blendDst),this.blendEquation!==as&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==la&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Em&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(s.textures=l),u.length>0&&(s.images=u)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jl extends go{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Xg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new Q,Pl=new dt;class ki{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=wm,this.updateRanges=[],this.gpuType=nr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Pl.fromBufferAttribute(this,t),Pl.applyMatrix3(e),this.setXY(t,Pl.x,Pl.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=Qa(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Bn(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qa(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qa(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qa(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),s=Bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),s=Bn(s,this.array),o=Bn(o,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),s=Bn(s,this.array),o=Bn(o,this.array),l=Bn(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wm&&(e.usage=this.usage),e}}class d0 extends ki{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class f0 extends ki{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class qn extends ki{constructor(e,t,s){super(new Float32Array(e),t,s)}}let My=0;const oi=new Xt,ud=new gn,Ks=new Q,Yn=new mo,no=new mo,fn=new Q;class or extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(o0(e)?f0:d0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new mt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,s){return oi.makeTranslation(e,t,s),this.applyMatrix4(oi),this}scale(e,t,s){return oi.makeScale(e,t,s),this.applyMatrix4(oi),this}lookAt(e){return ud.lookAt(e),ud.updateMatrix(),this.applyMatrix4(ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];s.push(u.x,u.y,u.z||0)}this.setAttribute("position",new qn(s,3))}else{for(let s=0,o=t.count;s<o;s++){const l=e[s];t.setXYZ(s,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];Yn.setFromBufferAttribute(l),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cf);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const s=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];no.setFromBufferAttribute(d),this.morphTargetsRelative?(fn.addVectors(Yn.min,no.min),Yn.expandByPoint(fn),fn.addVectors(Yn.max,no.max),Yn.expandByPoint(fn)):(Yn.expandByPoint(no.min),Yn.expandByPoint(no.max))}Yn.getCenter(s);let o=0;for(let l=0,u=e.count;l<u;l++)fn.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(fn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let m=0,x=d.count;m<x;m++)fn.fromBufferAttribute(d,m),h&&(Ks.fromBufferAttribute(e,m),fn.add(Ks)),o=Math.max(o,s.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ki(new Float32Array(4*s.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let H=0;H<s.count;H++)d[H]=new Q,h[H]=new Q;const m=new Q,x=new Q,g=new Q,v=new dt,M=new dt,w=new dt,b=new Q,y=new Q;function _(H,P,C){m.fromBufferAttribute(s,H),x.fromBufferAttribute(s,P),g.fromBufferAttribute(s,C),v.fromBufferAttribute(l,H),M.fromBufferAttribute(l,P),w.fromBufferAttribute(l,C),x.sub(m),g.sub(m),M.sub(v),w.sub(v);const O=1/(M.x*w.y-w.x*M.y);isFinite(O)&&(b.copy(x).multiplyScalar(w.y).addScaledVector(g,-M.y).multiplyScalar(O),y.copy(g).multiplyScalar(M.x).addScaledVector(x,-w.x).multiplyScalar(O),d[H].add(b),d[P].add(b),d[C].add(b),h[H].add(y),h[P].add(y),h[C].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let H=0,P=L.length;H<P;++H){const C=L[H],O=C.start,te=C.count;for(let q=O,de=O+te;q<de;q+=3)_(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const N=new Q,R=new Q,X=new Q,U=new Q;function I(H){X.fromBufferAttribute(o,H),U.copy(X);const P=d[H];N.copy(P),N.sub(X.multiplyScalar(X.dot(P))).normalize(),R.crossVectors(U,P);const O=R.dot(h[H])<0?-1:1;u.setXYZW(H,N.x,N.y,N.z,O)}for(let H=0,P=L.length;H<P;++H){const C=L[H],O=C.start,te=C.count;for(let q=O,de=O+te;q<de;q+=3)I(e.getX(q+0)),I(e.getX(q+1)),I(e.getX(q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ki(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let v=0,M=s.count;v<M;v++)s.setXYZ(v,0,0,0);const o=new Q,l=new Q,u=new Q,d=new Q,h=new Q,m=new Q,x=new Q,g=new Q;if(e)for(let v=0,M=e.count;v<M;v+=3){const w=e.getX(v+0),b=e.getX(v+1),y=e.getX(v+2);o.fromBufferAttribute(t,w),l.fromBufferAttribute(t,b),u.fromBufferAttribute(t,y),x.subVectors(u,l),g.subVectors(o,l),x.cross(g),d.fromBufferAttribute(s,w),h.fromBufferAttribute(s,b),m.fromBufferAttribute(s,y),d.add(x),h.add(x),m.add(x),s.setXYZ(w,d.x,d.y,d.z),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let v=0,M=t.count;v<M;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),x.subVectors(u,l),g.subVectors(o,l),x.cross(g),s.setXYZ(v+0,x.x,x.y,x.z),s.setXYZ(v+1,x.x,x.y,x.z),s.setXYZ(v+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(d,h){const m=d.array,x=d.itemSize,g=d.normalized,v=new m.constructor(h.length*x);let M=0,w=0;for(let b=0,y=h.length;b<y;b++){d.isInterleavedBufferAttribute?M=h[b]*d.data.stride+d.offset:M=h[b]*x;for(let _=0;_<x;_++)v[w++]=m[M++]}return new ki(v,x,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new or,s=this.index.array,o=this.attributes;for(const d in o){const h=o[d],m=e(h,s);t.setAttribute(d,m)}const l=this.morphAttributes;for(const d in l){const h=[],m=l[d];for(let x=0,g=m.length;x<g;x++){const v=m[x],M=e(v,s);h.push(M)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const m=u[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(e[m]=h[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const h in s){const m=s[h];e.data.attributes[h]=m.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],x=[];for(let g=0,v=m.length;g<v;g++){const M=m[g];x.push(M.toJSON(e.data))}x.length>0&&(o[h]=x,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(t));const o=e.attributes;for(const m in o){const x=o[m];this.setAttribute(m,x.clone(t))}const l=e.morphAttributes;for(const m in l){const x=[],g=l[m];for(let v=0,M=g.length;v<M;v++)x.push(g[v].clone(t));this.morphAttributes[m]=x}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,x=u.length;m<x;m++){const g=u[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hm=new Xt,ts=new Rf,Nl=new Cf,Vm=new Q,Dl=new Q,Ll=new Q,Il=new Q,dd=new Q,Fl=new Q,Gm=new Q,Ul=new Q;class yt extends gn{constructor(e=new or,t=new Jl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const s=this.geometry,o=s.attributes.position,l=s.morphAttributes.position,u=s.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){Fl.set(0,0,0);for(let h=0,m=l.length;h<m;h++){const x=d[h],g=l[h];x!==0&&(dd.fromBufferAttribute(g,e),u?Fl.addScaledVector(dd,x):Fl.addScaledVector(dd.sub(t),x))}t.add(Fl)}return t}raycast(e,t){const s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Nl.copy(s.boundingSphere),Nl.applyMatrix4(l),ts.copy(e.ray).recast(e.near),!(Nl.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Nl,Vm)===null||ts.origin.distanceToSquared(Vm)>(e.far-e.near)**2))&&(Hm.copy(l).invert(),ts.copy(e.ray).applyMatrix4(Hm),!(s.boundingBox!==null&&ts.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,s){let o;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,m=l.attributes.uv,x=l.attributes.uv1,g=l.attributes.normal,v=l.groups,M=l.drawRange;if(d!==null)if(Array.isArray(u))for(let w=0,b=v.length;w<b;w++){const y=v[w],_=u[y.materialIndex],L=Math.max(y.start,M.start),N=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let R=L,X=N;R<X;R+=3){const U=d.getX(R),I=d.getX(R+1),H=d.getX(R+2);o=kl(this,_,e,s,m,x,g,U,I,H),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,M.start),b=Math.min(d.count,M.start+M.count);for(let y=w,_=b;y<_;y+=3){const L=d.getX(y),N=d.getX(y+1),R=d.getX(y+2);o=kl(this,u,e,s,m,x,g,L,N,R),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let w=0,b=v.length;w<b;w++){const y=v[w],_=u[y.materialIndex],L=Math.max(y.start,M.start),N=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let R=L,X=N;R<X;R+=3){const U=R,I=R+1,H=R+2;o=kl(this,_,e,s,m,x,g,U,I,H),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,M.start),b=Math.min(h.count,M.start+M.count);for(let y=w,_=b;y<_;y+=3){const L=y,N=y+1,R=y+2;o=kl(this,u,e,s,m,x,g,L,N,R),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function Ey(r,e,t,s,o,l,u,d){let h;if(e.side===zn?h=s.intersectTriangle(u,l,o,!0,d):h=s.intersectTriangle(o,l,u,e.side===sr,d),h===null)return null;Ul.copy(d),Ul.applyMatrix4(r.matrixWorld);const m=t.ray.origin.distanceTo(Ul);return m<t.near||m>t.far?null:{distance:m,point:Ul.clone(),object:r}}function kl(r,e,t,s,o,l,u,d,h,m){r.getVertexPosition(d,Dl),r.getVertexPosition(h,Ll),r.getVertexPosition(m,Il);const x=Ey(r,e,t,s,Dl,Ll,Il,Gm);if(x){const g=new Q;bi.getBarycoord(Gm,Dl,Ll,Il,g),o&&(x.uv=bi.getInterpolatedAttribute(o,d,h,m,g,new dt)),l&&(x.uv1=bi.getInterpolatedAttribute(l,d,h,m,g,new dt)),u&&(x.normal=bi.getInterpolatedAttribute(u,d,h,m,g,new Q),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const v={a:d,b:h,c:m,normal:new Q,materialIndex:0};bi.getNormal(Dl,Ll,Il,v.normal),x.face=v,x.barycoord=g}return x}class Tn extends or{constructor(e=1,t=1,s=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],m=[],x=[],g=[];let v=0,M=0;w("z","y","x",-1,-1,s,t,e,u,l,0),w("z","y","x",1,-1,s,t,-e,u,l,1),w("x","z","y",1,1,e,s,t,o,u,2),w("x","z","y",1,-1,e,s,-t,o,u,3),w("x","y","z",1,-1,e,t,s,o,l,4),w("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(h),this.setAttribute("position",new qn(m,3)),this.setAttribute("normal",new qn(x,3)),this.setAttribute("uv",new qn(g,2));function w(b,y,_,L,N,R,X,U,I,H,P){const C=R/I,O=X/H,te=R/2,q=X/2,de=U/2,ue=I+1,se=H+1;let fe=0,z=0;const ce=new Q;for(let le=0;le<se;le++){const k=le*O-q;for(let re=0;re<ue;re++){const Pe=re*C-te;ce[b]=Pe*L,ce[y]=k*N,ce[_]=de,m.push(ce.x,ce.y,ce.z),ce[b]=0,ce[y]=0,ce[_]=U>0?1:-1,x.push(ce.x,ce.y,ce.z),g.push(re/I),g.push(1-le/H),fe+=1}}for(let le=0;le<H;le++)for(let k=0;k<I;k++){const re=v+k+ue*le,Pe=v+k+ue*(le+1),Z=v+(k+1)+ue*(le+1),pe=v+(k+1)+ue*le;h.push(re,Pe,pe),h.push(Pe,Z,pe),z+=6}d.addGroup(M,z,P),M+=z,v+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ha(r){const e={};for(const t in r){e[t]={};for(const s in r[t]){const o=r[t][s];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone():Array.isArray(o)?e[t][s]=o.slice():e[t][s]=o}}return e}function Pn(r){const e={};for(let t=0;t<r.length;t++){const s=ha(r[t]);for(const o in s)e[o]=s[o]}return e}function wy(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function h0(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}const Ty={clone:ha,merge:Pn};var by=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ay=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Or extends go{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=by,this.fragmentShader=Ay,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=wy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}}class p0 extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=ir}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Lr=new Q,jm=new dt,Wm=new dt;class ui extends p0{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=uf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($l*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uf*2*Math.atan(Math.tan($l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,jm,Wm),t.subVectors(Wm,jm)}setViewOffset(e,t,s,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($l*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,m=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*s/m,o*=u.width/h,s*=u.height/m}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Zs=-90,Qs=1;class Cy extends gn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ui(Zs,Qs,e,t);o.layers=this.layers,this.add(o);const l=new ui(Zs,Qs,e,t);l.layers=this.layers,this.add(l);const u=new ui(Zs,Qs,e,t);u.layers=this.layers,this.add(u);const d=new ui(Zs,Qs,e,t);d.layers=this.layers,this.add(d);const h=new ui(Zs,Qs,e,t);h.layers=this.layers,this.add(h);const m=new ui(Zs,Qs,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,o,l,u,d,h]=t;for(const m of t)this.remove(m);if(e===ir)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Zl)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,m,x]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const b=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,o),e.render(t,l),e.setRenderTarget(s,1,o),e.render(t,u),e.setRenderTarget(s,2,o),e.render(t,d),e.setRenderTarget(s,3,o),e.render(t,h),e.setRenderTarget(s,4,o),e.render(t,m),s.texture.generateMipmaps=b,e.setRenderTarget(s,5,o),e.render(t,x),e.setRenderTarget(g,v,M),e.xr.enabled=w,s.texture.needsPMREMUpdate=!0}}class m0 extends Hn{constructor(e,t,s,o,l,u,d,h,m,x){e=e!==void 0?e:[],t=t!==void 0?t:ca,super(e,t,s,o,l,u,d,h,m,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ry extends fs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new m0(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ui}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Tn(5,5,5),l=new Or({name:"CubemapFromEquirect",uniforms:ha(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:zn,blending:Ur});l.uniforms.tEquirect.value=t;const u=new yt(o,l),d=t.minFilter;return t.minFilter===us&&(t.minFilter=Ui),new Cy(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,s,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,s,o);e.setRenderTarget(l)}}const fd=new Q,Py=new Q,Ny=new mt;class Ir{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const o=fd.subVectors(s,t).cross(Py.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const s=e.delta(fd),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||Ny.getNormalMatrix(e),o=this.coplanarPoint(fd).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new Cf,Bl=new Q;class Nf{constructor(e=new Ir,t=new Ir,s=new Ir,o=new Ir,l=new Ir,u=new Ir){this.planes=[e,t,s,o,l,u]}set(e,t,s,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(s),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=ir){const s=this.planes,o=e.elements,l=o[0],u=o[1],d=o[2],h=o[3],m=o[4],x=o[5],g=o[6],v=o[7],M=o[8],w=o[9],b=o[10],y=o[11],_=o[12],L=o[13],N=o[14],R=o[15];if(s[0].setComponents(h-l,v-m,y-M,R-_).normalize(),s[1].setComponents(h+l,v+m,y+M,R+_).normalize(),s[2].setComponents(h+u,v+x,y+w,R+L).normalize(),s[3].setComponents(h-u,v-x,y-w,R-L).normalize(),s[4].setComponents(h-d,v-g,y-b,R-N).normalize(),t===ir)s[5].setComponents(h+d,v+g,y+b,R+N).normalize();else if(t===Zl)s[5].setComponents(d,g,b,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const o=t[s];if(Bl.x=o.normal.x>0?e.max.x:e.min.x,Bl.y=o.normal.y>0?e.max.y:e.min.y,Bl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Bl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function g0(){let r=null,e=!1,t=null,s=null;function o(l,u){t(l,u),s=r.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(s=r.requestAnimationFrame(o),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function Dy(r){const e=new WeakMap;function t(d,h){const m=d.array,x=d.usage,g=m.byteLength,v=r.createBuffer();r.bindBuffer(h,v),r.bufferData(h,m,x),d.onUploadCallback();let M;if(m instanceof Float32Array)M=r.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=r.HALF_FLOAT:M=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=r.SHORT;else if(m instanceof Uint32Array)M=r.UNSIGNED_INT;else if(m instanceof Int32Array)M=r.INT;else if(m instanceof Int8Array)M=r.BYTE;else if(m instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,h,m){const x=h.array,g=h.updateRanges;if(r.bindBuffer(m,d),g.length===0)r.bufferSubData(m,0,x);else{g.sort((M,w)=>M.start-w.start);let v=0;for(let M=1;M<g.length;M++){const w=g[v],b=g[M];b.start<=w.start+w.count+1?w.count=Math.max(w.count,b.start+b.count-w.start):(++v,g[v]=b)}g.length=v+1;for(let M=0,w=g.length;M<w;M++){const b=g[M];r.bufferSubData(m,b.start*x.BYTES_PER_ELEMENT,x,b.start,b.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(r.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const x=e.get(d);(!x||x.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,h));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,h),m.version=d.version}}return{get:o,remove:l,update:u}}class rc extends or{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(s),h=Math.floor(o),m=d+1,x=h+1,g=e/d,v=t/h,M=[],w=[],b=[],y=[];for(let _=0;_<x;_++){const L=_*v-u;for(let N=0;N<m;N++){const R=N*g-l;w.push(R,-L,0),b.push(0,0,1),y.push(N/d),y.push(1-_/h)}}for(let _=0;_<h;_++)for(let L=0;L<d;L++){const N=L+m*_,R=L+m*(_+1),X=L+1+m*(_+1),U=L+1+m*_;M.push(N,R,U),M.push(R,X,U)}this.setIndex(M),this.setAttribute("position",new qn(w,3)),this.setAttribute("normal",new qn(b,3)),this.setAttribute("uv",new qn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.width,e.height,e.widthSegments,e.heightSegments)}}var Ly=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iy=`#ifdef USE_ALPHAHASH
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
#endif`,Fy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ky=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,By=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Oy=`#ifdef USE_AOMAP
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
#endif`,zy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hy=`#ifdef USE_BATCHING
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
#endif`,Vy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xy=`#ifdef USE_IRIDESCENCE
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
#endif`,Yy=`#ifdef USE_BUMPMAP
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
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,n1=`#define PI 3.141592653589793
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
} // validated`,i1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,r1=`vec3 transformedNormal = objectNormal;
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
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c1="gl_FragColor = linearToOutputTexel( gl_FragColor );",u1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y1=`#ifdef USE_GRADIENTMAP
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
}`,S1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w1=`uniform bool receiveShadow;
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
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,b1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P1=`PhysicalMaterial material;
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
#endif`,N1=`struct PhysicalMaterial {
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
}`,D1=`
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V1=`#if defined( USE_POINTS_UV )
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
#endif`,G1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`#ifdef USE_MORPHTARGETS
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
#endif`,q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tS=`#ifdef USE_NORMALMAP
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
#endif`,nS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xS=`float getShadowMask() {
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
}`,_S=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vS=`#ifdef USE_SKINNING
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
#endif`,yS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,SS=`#ifdef USE_SKINNING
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
#endif`,MS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ES=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bS=`#ifdef USE_TRANSMISSION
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
#endif`,AS=`#ifdef USE_TRANSMISSION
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
#endif`,CS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const DS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LS=`uniform sampler2D t2D;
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
}`,IS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BS=`#include <common>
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
}`,OS=`#if DEPTH_PACKING == 3200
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
}`,zS=`#define DISTANCE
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
}`,HS=`#define DISTANCE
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
}`,VS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jS=`uniform float scale;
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
}`,WS=`uniform vec3 diffuse;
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
}`,XS=`#include <common>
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
}`,YS=`uniform vec3 diffuse;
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
}`,$S=`#define LAMBERT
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
}`,qS=`#define LAMBERT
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
}`,KS=`#define MATCAP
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
}`,ZS=`#define MATCAP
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
}`,QS=`#define NORMAL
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
}`,JS=`#define NORMAL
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
}`,eM=`#define PHONG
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
}`,tM=`#define PHONG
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
}`,nM=`#define STANDARD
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
}`,iM=`#define STANDARD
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
}`,rM=`#define TOON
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
}`,sM=`#define TOON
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
}`,aM=`uniform float size;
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
}`,oM=`uniform vec3 diffuse;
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
}`,lM=`#include <common>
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
}`,cM=`uniform vec3 color;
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
}`,uM=`uniform float rotation;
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
}`,dM=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Ly,alphahash_pars_fragment:Iy,alphamap_fragment:Fy,alphamap_pars_fragment:Uy,alphatest_fragment:ky,alphatest_pars_fragment:By,aomap_fragment:Oy,aomap_pars_fragment:zy,batching_pars_vertex:Hy,batching_vertex:Vy,begin_vertex:Gy,beginnormal_vertex:jy,bsdfs:Wy,iridescence_fragment:Xy,bumpmap_pars_fragment:Yy,clipping_planes_fragment:$y,clipping_planes_pars_fragment:qy,clipping_planes_pars_vertex:Ky,clipping_planes_vertex:Zy,color_fragment:Qy,color_pars_fragment:Jy,color_pars_vertex:e1,color_vertex:t1,common:n1,cube_uv_reflection_fragment:i1,defaultnormal_vertex:r1,displacementmap_pars_vertex:s1,displacementmap_vertex:a1,emissivemap_fragment:o1,emissivemap_pars_fragment:l1,colorspace_fragment:c1,colorspace_pars_fragment:u1,envmap_fragment:d1,envmap_common_pars_fragment:f1,envmap_pars_fragment:h1,envmap_pars_vertex:p1,envmap_physical_pars_fragment:T1,envmap_vertex:m1,fog_vertex:g1,fog_pars_vertex:x1,fog_fragment:_1,fog_pars_fragment:v1,gradientmap_pars_fragment:y1,lightmap_pars_fragment:S1,lights_lambert_fragment:M1,lights_lambert_pars_fragment:E1,lights_pars_begin:w1,lights_toon_fragment:b1,lights_toon_pars_fragment:A1,lights_phong_fragment:C1,lights_phong_pars_fragment:R1,lights_physical_fragment:P1,lights_physical_pars_fragment:N1,lights_fragment_begin:D1,lights_fragment_maps:L1,lights_fragment_end:I1,logdepthbuf_fragment:F1,logdepthbuf_pars_fragment:U1,logdepthbuf_pars_vertex:k1,logdepthbuf_vertex:B1,map_fragment:O1,map_pars_fragment:z1,map_particle_fragment:H1,map_particle_pars_fragment:V1,metalnessmap_fragment:G1,metalnessmap_pars_fragment:j1,morphinstance_vertex:W1,morphcolor_vertex:X1,morphnormal_vertex:Y1,morphtarget_pars_vertex:$1,morphtarget_vertex:q1,normal_fragment_begin:K1,normal_fragment_maps:Z1,normal_pars_fragment:Q1,normal_pars_vertex:J1,normal_vertex:eS,normalmap_pars_fragment:tS,clearcoat_normal_fragment_begin:nS,clearcoat_normal_fragment_maps:iS,clearcoat_pars_fragment:rS,iridescence_pars_fragment:sS,opaque_fragment:aS,packing:oS,premultiplied_alpha_fragment:lS,project_vertex:cS,dithering_fragment:uS,dithering_pars_fragment:dS,roughnessmap_fragment:fS,roughnessmap_pars_fragment:hS,shadowmap_pars_fragment:pS,shadowmap_pars_vertex:mS,shadowmap_vertex:gS,shadowmask_pars_fragment:xS,skinbase_vertex:_S,skinning_pars_vertex:vS,skinning_vertex:yS,skinnormal_vertex:SS,specularmap_fragment:MS,specularmap_pars_fragment:ES,tonemapping_fragment:wS,tonemapping_pars_fragment:TS,transmission_fragment:bS,transmission_pars_fragment:AS,uv_pars_fragment:CS,uv_pars_vertex:RS,uv_vertex:PS,worldpos_vertex:NS,background_vert:DS,background_frag:LS,backgroundCube_vert:IS,backgroundCube_frag:FS,cube_vert:US,cube_frag:kS,depth_vert:BS,depth_frag:OS,distanceRGBA_vert:zS,distanceRGBA_frag:HS,equirect_vert:VS,equirect_frag:GS,linedashed_vert:jS,linedashed_frag:WS,meshbasic_vert:XS,meshbasic_frag:YS,meshlambert_vert:$S,meshlambert_frag:qS,meshmatcap_vert:KS,meshmatcap_frag:ZS,meshnormal_vert:QS,meshnormal_frag:JS,meshphong_vert:eM,meshphong_frag:tM,meshphysical_vert:nM,meshphysical_frag:iM,meshtoon_vert:rM,meshtoon_frag:sM,points_vert:aM,points_frag:oM,shadow_vert:lM,shadow_frag:cM,sprite_vert:uM,sprite_frag:dM},Le={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Fi={basic:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Et(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Pn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Pn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Et(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Pn([Le.points,Le.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Pn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Pn([Le.common,Le.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Pn([Le.sprite,Le.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Pn([Le.common,Le.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Pn([Le.lights,Le.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Fi.physical={uniforms:Pn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const Ol={r:0,b:0,g:0},is=new Bi,fM=new Xt;function hM(r,e,t,s,o,l,u){const d=new Et(0);let h=l===!0?0:1,m,x,g=null,v=0,M=null;function w(L){let N=L.isScene===!0?L.background:null;return N&&N.isTexture&&(N=(L.backgroundBlurriness>0?t:e).get(N)),N}function b(L){let N=!1;const R=w(L);R===null?_(d,h):R&&R.isColor&&(_(R,1),N=!0);const X=r.xr.getEnvironmentBlendMode();X==="additive"?s.buffers.color.setClear(0,0,0,1,u):X==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,u),(r.autoClear||N)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(L,N){const R=w(N);R&&(R.isCubeTexture||R.mapping===nc)?(x===void 0&&(x=new yt(new Tn(1,1,1),new Or({name:"BackgroundCubeMaterial",uniforms:ha(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(X,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(x)),is.copy(N.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),x.material.uniforms.envMap.value=R,x.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(fM.makeRotationFromEuler(is)),x.material.toneMapped=Rt.getTransfer(R.colorSpace)!==Ut,(g!==R||v!==R.version||M!==r.toneMapping)&&(x.material.needsUpdate=!0,g=R,v=R.version,M=r.toneMapping),x.layers.enableAll(),L.unshift(x,x.geometry,x.material,0,0,null)):R&&R.isTexture&&(m===void 0&&(m=new yt(new rc(2,2),new Or({name:"BackgroundMaterial",uniforms:ha(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=R,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.toneMapped=Rt.getTransfer(R.colorSpace)!==Ut,R.matrixAutoUpdate===!0&&R.updateMatrix(),m.material.uniforms.uvTransform.value.copy(R.matrix),(g!==R||v!==R.version||M!==r.toneMapping)&&(m.material.needsUpdate=!0,g=R,v=R.version,M=r.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function _(L,N){L.getRGB(Ol,h0(r)),s.buffers.color.setClear(Ol.r,Ol.g,Ol.b,N,u)}return{getClearColor:function(){return d},setClearColor:function(L,N=1){d.set(L),h=N,_(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(L){h=L,_(d,h)},render:b,addToRenderList:y}}function pM(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},o=v(null);let l=o,u=!1;function d(C,O,te,q,de){let ue=!1;const se=g(q,te,O);l!==se&&(l=se,m(l.object)),ue=M(C,q,te,de),ue&&w(C,q,te,de),de!==null&&e.update(de,r.ELEMENT_ARRAY_BUFFER),(ue||u)&&(u=!1,R(C,O,te,q),de!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(de).buffer))}function h(){return r.createVertexArray()}function m(C){return r.bindVertexArray(C)}function x(C){return r.deleteVertexArray(C)}function g(C,O,te){const q=te.wireframe===!0;let de=s[C.id];de===void 0&&(de={},s[C.id]=de);let ue=de[O.id];ue===void 0&&(ue={},de[O.id]=ue);let se=ue[q];return se===void 0&&(se=v(h()),ue[q]=se),se}function v(C){const O=[],te=[],q=[];for(let de=0;de<t;de++)O[de]=0,te[de]=0,q[de]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:te,attributeDivisors:q,object:C,attributes:{},index:null}}function M(C,O,te,q){const de=l.attributes,ue=O.attributes;let se=0;const fe=te.getAttributes();for(const z in fe)if(fe[z].location>=0){const le=de[z];let k=ue[z];if(k===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),le===void 0||le.attribute!==k||k&&le.data!==k.data)return!0;se++}return l.attributesNum!==se||l.index!==q}function w(C,O,te,q){const de={},ue=O.attributes;let se=0;const fe=te.getAttributes();for(const z in fe)if(fe[z].location>=0){let le=ue[z];le===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(le=C.instanceColor));const k={};k.attribute=le,le&&le.data&&(k.data=le.data),de[z]=k,se++}l.attributes=de,l.attributesNum=se,l.index=q}function b(){const C=l.newAttributes;for(let O=0,te=C.length;O<te;O++)C[O]=0}function y(C){_(C,0)}function _(C,O){const te=l.newAttributes,q=l.enabledAttributes,de=l.attributeDivisors;te[C]=1,q[C]===0&&(r.enableVertexAttribArray(C),q[C]=1),de[C]!==O&&(r.vertexAttribDivisor(C,O),de[C]=O)}function L(){const C=l.newAttributes,O=l.enabledAttributes;for(let te=0,q=O.length;te<q;te++)O[te]!==C[te]&&(r.disableVertexAttribArray(te),O[te]=0)}function N(C,O,te,q,de,ue,se){se===!0?r.vertexAttribIPointer(C,O,te,de,ue):r.vertexAttribPointer(C,O,te,q,de,ue)}function R(C,O,te,q){b();const de=q.attributes,ue=te.getAttributes(),se=O.defaultAttributeValues;for(const fe in ue){const z=ue[fe];if(z.location>=0){let ce=de[fe];if(ce===void 0&&(fe==="instanceMatrix"&&C.instanceMatrix&&(ce=C.instanceMatrix),fe==="instanceColor"&&C.instanceColor&&(ce=C.instanceColor)),ce!==void 0){const le=ce.normalized,k=ce.itemSize,re=e.get(ce);if(re===void 0)continue;const Pe=re.buffer,Z=re.type,pe=re.bytesPerElement,Me=Z===r.INT||Z===r.UNSIGNED_INT||ce.gpuType===Mf;if(ce.isInterleavedBufferAttribute){const _e=ce.data,ne=_e.stride,ve=ce.offset;if(_e.isInstancedInterleavedBuffer){for(let Ie=0;Ie<z.locationSize;Ie++)_(z.location+Ie,_e.meshPerAttribute);C.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ie=0;Ie<z.locationSize;Ie++)y(z.location+Ie);r.bindBuffer(r.ARRAY_BUFFER,Pe);for(let Ie=0;Ie<z.locationSize;Ie++)N(z.location+Ie,k/z.locationSize,Z,le,ne*pe,(ve+k/z.locationSize*Ie)*pe,Me)}else{if(ce.isInstancedBufferAttribute){for(let _e=0;_e<z.locationSize;_e++)_(z.location+_e,ce.meshPerAttribute);C.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let _e=0;_e<z.locationSize;_e++)y(z.location+_e);r.bindBuffer(r.ARRAY_BUFFER,Pe);for(let _e=0;_e<z.locationSize;_e++)N(z.location+_e,k/z.locationSize,Z,le,k*pe,k/z.locationSize*_e*pe,Me)}}else if(se!==void 0){const le=se[fe];if(le!==void 0)switch(le.length){case 2:r.vertexAttrib2fv(z.location,le);break;case 3:r.vertexAttrib3fv(z.location,le);break;case 4:r.vertexAttrib4fv(z.location,le);break;default:r.vertexAttrib1fv(z.location,le)}}}}L()}function X(){H();for(const C in s){const O=s[C];for(const te in O){const q=O[te];for(const de in q)x(q[de].object),delete q[de];delete O[te]}delete s[C]}}function U(C){if(s[C.id]===void 0)return;const O=s[C.id];for(const te in O){const q=O[te];for(const de in q)x(q[de].object),delete q[de];delete O[te]}delete s[C.id]}function I(C){for(const O in s){const te=s[O];if(te[C.id]===void 0)continue;const q=te[C.id];for(const de in q)x(q[de].object),delete q[de];delete te[C.id]}}function H(){P(),u=!0,l!==o&&(l=o,m(l.object))}function P(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:H,resetDefaultState:P,dispose:X,releaseStatesOfGeometry:U,releaseStatesOfProgram:I,initAttributes:b,enableAttribute:y,disableUnusedAttributes:L}}function mM(r,e,t){let s;function o(m){s=m}function l(m,x){r.drawArrays(s,m,x),t.update(x,s,1)}function u(m,x,g){g!==0&&(r.drawArraysInstanced(s,m,x,g),t.update(x,s,g))}function d(m,x,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,x,0,g);let M=0;for(let w=0;w<g;w++)M+=x[w];t.update(M,s,1)}function h(m,x,g,v){if(g===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let w=0;w<m.length;w++)u(m[w],x[w],v[w]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,x,0,v,0,g);let w=0;for(let b=0;b<g;b++)w+=x[b]*v[b];t.update(w,s,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function gM(r,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");o=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(I){return!(I!==Ai&&s.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(I){const H=I===ho&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ar&&s.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==nr&&!H)}function h(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const x=h(m);x!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",x,"instead."),m=x);const g=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),w=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),L=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),N=r.getParameter(r.MAX_VARYING_VECTORS),R=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),X=w>0,U=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:M,maxVertexTextures:w,maxTextureSize:b,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:R,vertexTextures:X,maxSamples:U}}function xM(r){const e=this;let t=null,s=0,o=!1,l=!1;const u=new Ir,d=new mt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const M=g.length!==0||v||s!==0||o;return o=v,s=g.length,M},this.beginShadows=function(){l=!0,x(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,v){t=x(g,v,0)},this.setState=function(g,v,M){const w=g.clippingPlanes,b=g.clipIntersection,y=g.clipShadows,_=r.get(g);if(!o||w===null||w.length===0||l&&!y)l?x(null):m();else{const L=l?0:s,N=L*4;let R=_.clippingState||null;h.value=R,R=x(w,v,N,M);for(let X=0;X!==N;++X)R[X]=t[X];_.clippingState=R,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=L}};function m(){h.value!==t&&(h.value=t,h.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(g,v,M,w){const b=g!==null?g.length:0;let y=null;if(b!==0){if(y=h.value,w!==!0||y===null){const _=M+b*4,L=v.matrixWorldInverse;d.getNormalMatrix(L),(y===null||y.length<_)&&(y=new Float32Array(_));for(let N=0,R=M;N!==b;++N,R+=4)u.copy(g[N]).applyMatrix4(L,d),u.normal.toArray(y,R),y[R+3]=u.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,y}}function _M(r){let e=new WeakMap;function t(u,d){return d===Ld?u.mapping=ca:d===Id&&(u.mapping=ua),u}function s(u){if(u&&u.isTexture){const d=u.mapping;if(d===Ld||d===Id)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const m=new Ry(h.height);return m.fromEquirectangularTexture(r,u),e.set(u,m),u.addEventListener("dispose",o),t(m.texture,u.mapping)}else return null}}return u}function o(u){const d=u.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}class x0 extends p0{constructor(e=-1,t=1,s=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,u=s+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,u=l+m*this.view.width,d-=x*this.view.offsetY,h=d-x*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const na=4,Xm=[.125,.215,.35,.446,.526,.582],os=20,hd=new x0,Ym=new Et;let pd=null,md=0,gd=0,xd=!1;const ss=(1+Math.sqrt(5))/2,Js=1/ss,$m=[new Q(-ss,Js,0),new Q(ss,Js,0),new Q(-Js,0,ss),new Q(Js,0,ss),new Q(0,ss,-Js),new Q(0,ss,Js),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)];class qm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,o=100){pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pd,md,gd),this._renderer.xr.enabled=xd,e.scissorTest=!1,zl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ca||e.mapping===ua?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Ui,minFilter:Ui,generateMipmaps:!1,type:ho,format:Ai,colorSpace:pa,depthBuffer:!1},o=Km(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Km(e,t,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vM(l)),this._blurMaterial=yM(l,e,t)}return o}_compileMaterial(e){const t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,hd)}_sceneToCubeUV(e,t,s,o){const d=new ui(90,1,t,s),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],x=this._renderer,g=x.autoClear,v=x.toneMapping;x.getClearColor(Ym),x.toneMapping=kr,x.autoClear=!1;const M=new Jl({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),w=new yt(new Tn,M);let b=!1;const y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,b=!0):(M.color.copy(Ym),b=!0);for(let _=0;_<6;_++){const L=_%3;L===0?(d.up.set(0,h[_],0),d.lookAt(m[_],0,0)):L===1?(d.up.set(0,0,h[_]),d.lookAt(0,m[_],0)):(d.up.set(0,h[_],0),d.lookAt(0,0,m[_]));const N=this._cubeSize;zl(o,L*N,_>2?N:0,N,N),x.setRenderTarget(o),b&&x.render(w,d),x.render(e,d)}w.geometry.dispose(),w.material.dispose(),x.toneMapping=v,x.autoClear=g,e.background=y}_textureToCubeUV(e,t){const s=this._renderer,o=e.mapping===ca||e.mapping===ua;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zm());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new yt(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;zl(t,0,0,3*h,2*h),s.setRenderTarget(t),s.render(u,hd)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=$m[(o-l-1)%$m.length];this._blur(e,l-1,l,u,d)}t.autoClear=s}_blur(e,t,s,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,s,o,"latitudinal",l),this._halfBlur(u,e,s,s,o,"longitudinal",l)}_halfBlur(e,t,s,o,l,u,d){const h=this._renderer,m=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,g=new yt(this._lodPlanes[o],m),v=m.uniforms,M=this._sizeLods[s]-1,w=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*os-1),b=l/w,y=isFinite(l)?1+Math.floor(x*b):os;y>os&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${os}`);const _=[];let L=0;for(let I=0;I<os;++I){const H=I/b,P=Math.exp(-H*H/2);_.push(P),I===0?L+=P:I<y&&(L+=2*P)}for(let I=0;I<_.length;I++)_[I]=_[I]/L;v.envMap.value=e.texture,v.samples.value=y,v.weights.value=_,v.latitudinal.value=u==="latitudinal",d&&(v.poleAxis.value=d);const{_lodMax:N}=this;v.dTheta.value=w,v.mipInt.value=N-s;const R=this._sizeLods[o],X=3*R*(o>N-na?o-N+na:0),U=4*(this._cubeSize-R);zl(t,X,U,3*R,2*R),h.setRenderTarget(t),h.render(g,hd)}}function vM(r){const e=[],t=[],s=[];let o=r;const l=r-na+1+Xm.length;for(let u=0;u<l;u++){const d=Math.pow(2,o);t.push(d);let h=1/d;u>r-na?h=Xm[u-r+na-1]:u===0&&(h=0),s.push(h);const m=1/(d-2),x=-m,g=1+m,v=[x,x,g,x,g,g,x,x,g,g,x,g],M=6,w=6,b=3,y=2,_=1,L=new Float32Array(b*w*M),N=new Float32Array(y*w*M),R=new Float32Array(_*w*M);for(let U=0;U<M;U++){const I=U%3*2/3-1,H=U>2?0:-1,P=[I,H,0,I+2/3,H,0,I+2/3,H+1,0,I,H,0,I+2/3,H+1,0,I,H+1,0];L.set(P,b*w*U),N.set(v,y*w*U);const C=[U,U,U,U,U,U];R.set(C,_*w*U)}const X=new or;X.setAttribute("position",new ki(L,b)),X.setAttribute("uv",new ki(N,y)),X.setAttribute("faceIndex",new ki(R,_)),e.push(X),o>na&&o--}return{lodPlanes:e,sizeLods:t,sigmas:s}}function Km(r,e,t){const s=new fs(r,e,t);return s.texture.mapping=nc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function zl(r,e,t,s,o){r.viewport.set(e,t,s,o),r.scissor.set(e,t,s,o)}function yM(r,e,t){const s=new Float32Array(os),o=new Q(0,1,0);return new Or({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Df(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function Zm(){return new Or({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Df(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function Qm(){return new Or({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function Df(){return`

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
	`}function SM(r){let e=new WeakMap,t=null;function s(d){if(d&&d.isTexture){const h=d.mapping,m=h===Ld||h===Id,x=h===ca||h===ua;if(m||x){let g=e.get(d);const v=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return t===null&&(t=new qm(r)),g=m?t.fromEquirectangular(d,g):t.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return m&&M&&M.height>0||x&&M&&o(M)?(t===null&&(t=new qm(r)),g=m?t.fromEquirectangular(d):t.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",l),g.texture):null}}}return d}function o(d){let h=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&h++;return h===m}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:s,dispose:u}}function MM(r){const e={};function t(s){if(e[s]!==void 0)return e[s];let o;switch(s){case"WEBGL_depth_texture":o=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=r.getExtension(s)}return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const o=t(s);return o===null&&so("THREE.WebGLRenderer: "+s+" extension not supported."),o}}}function EM(r,e,t,s){const o={},l=new WeakMap;function u(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const w in v.attributes)e.remove(v.attributes[w]);for(const w in v.morphAttributes){const b=v.morphAttributes[w];for(let y=0,_=b.length;y<_;y++)e.remove(b[y])}v.removeEventListener("dispose",u),delete o[v.id];const M=l.get(v);M&&(e.remove(M),l.delete(v)),s.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function d(g,v){return o[v.id]===!0||(v.addEventListener("dispose",u),o[v.id]=!0,t.memory.geometries++),v}function h(g){const v=g.attributes;for(const w in v)e.update(v[w],r.ARRAY_BUFFER);const M=g.morphAttributes;for(const w in M){const b=M[w];for(let y=0,_=b.length;y<_;y++)e.update(b[y],r.ARRAY_BUFFER)}}function m(g){const v=[],M=g.index,w=g.attributes.position;let b=0;if(M!==null){const L=M.array;b=M.version;for(let N=0,R=L.length;N<R;N+=3){const X=L[N+0],U=L[N+1],I=L[N+2];v.push(X,U,U,I,I,X)}}else if(w!==void 0){const L=w.array;b=w.version;for(let N=0,R=L.length/3-1;N<R;N+=3){const X=N+0,U=N+1,I=N+2;v.push(X,U,U,I,I,X)}}else return;const y=new(o0(v)?f0:d0)(v,1);y.version=b;const _=l.get(g);_&&e.remove(_),l.set(g,y)}function x(g){const v=l.get(g);if(v){const M=g.index;M!==null&&v.version<M.version&&m(g)}else m(g);return l.get(g)}return{get:d,update:h,getWireframeAttribute:x}}function wM(r,e,t){let s;function o(v){s=v}let l,u;function d(v){l=v.type,u=v.bytesPerElement}function h(v,M){r.drawElements(s,M,l,v*u),t.update(M,s,1)}function m(v,M,w){w!==0&&(r.drawElementsInstanced(s,M,l,v*u,w),t.update(M,s,w))}function x(v,M,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,l,v,0,w);let y=0;for(let _=0;_<w;_++)y+=M[_];t.update(y,s,1)}function g(v,M,w,b){if(w===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<v.length;_++)m(v[_]/u,M[_],b[_]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,l,v,0,b,0,w);let _=0;for(let L=0;L<w;L++)_+=M[L]*b[L];t.update(_,s,1)}}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=m,this.renderMultiDraw=x,this.renderMultiDrawInstances=g}function TM(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,u,d){switch(t.calls++,u){case r.TRIANGLES:t.triangles+=d*(l/3);break;case r.LINES:t.lines+=d*(l/2);break;case r.LINE_STRIP:t.lines+=d*(l-1);break;case r.LINE_LOOP:t.lines+=d*l;break;case r.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function bM(r,e,t){const s=new WeakMap,o=new qt;function l(u,d,h){const m=u.morphTargetInfluences,x=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=x!==void 0?x.length:0;let v=s.get(d);if(v===void 0||v.count!==g){let C=function(){H.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var M=C;v!==void 0&&v.texture.dispose();const w=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let R=0;w===!0&&(R=1),b===!0&&(R=2),y===!0&&(R=3);let X=d.attributes.position.count*R,U=1;X>e.maxTextureSize&&(U=Math.ceil(X/e.maxTextureSize),X=e.maxTextureSize);const I=new Float32Array(X*U*4*g),H=new c0(I,X,U,g);H.type=nr,H.needsUpdate=!0;const P=R*4;for(let O=0;O<g;O++){const te=_[O],q=L[O],de=N[O],ue=X*U*4*O;for(let se=0;se<te.count;se++){const fe=se*P;w===!0&&(o.fromBufferAttribute(te,se),I[ue+fe+0]=o.x,I[ue+fe+1]=o.y,I[ue+fe+2]=o.z,I[ue+fe+3]=0),b===!0&&(o.fromBufferAttribute(q,se),I[ue+fe+4]=o.x,I[ue+fe+5]=o.y,I[ue+fe+6]=o.z,I[ue+fe+7]=0),y===!0&&(o.fromBufferAttribute(de,se),I[ue+fe+8]=o.x,I[ue+fe+9]=o.y,I[ue+fe+10]=o.z,I[ue+fe+11]=de.itemSize===4?o.w:1)}}v={count:g,texture:H,size:new dt(X,U)},s.set(d,v),d.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(r,"morphTexture",u.morphTexture,t);else{let w=0;for(let y=0;y<m.length;y++)w+=m[y];const b=d.morphTargetsRelative?1:1-w;h.getUniforms().setValue(r,"morphTargetBaseInfluence",b),h.getUniforms().setValue(r,"morphTargetInfluences",m)}h.getUniforms().setValue(r,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",v.size)}return{update:l}}function AM(r,e,t,s){let o=new WeakMap;function l(h){const m=s.render.frame,x=h.geometry,g=e.get(h,x);if(o.get(g)!==m&&(e.update(g),o.set(g,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==m&&(t.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,r.ARRAY_BUFFER),o.set(h,m))),h.isSkinnedMesh){const v=h.skeleton;o.get(v)!==m&&(v.update(),o.set(v,m))}return g}function u(){o=new WeakMap}function d(h){const m=h.target;m.removeEventListener("dispose",d),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:u}}class _0 extends Hn{constructor(e,t,s,o,l,u,d,h,m,x=sa){if(x!==sa&&x!==fa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&x===sa&&(s=ds),s===void 0&&x===fa&&(s=da),super(null,o,l,u,d,h,x,s,m),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:Ci,this.minFilter=h!==void 0?h:Ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const v0=new Hn,Jm=new _0(1,1),y0=new c0,S0=new hy,M0=new m0,eg=[],tg=[],ng=new Float32Array(16),ig=new Float32Array(9),rg=new Float32Array(4);function ma(r,e,t){const s=r[0];if(s<=0||s>0)return r;const o=e*t;let l=eg[o];if(l===void 0&&(l=new Float32Array(o),eg[o]=l),e!==0){s.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,r[u].toArray(l,d)}return l}function an(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function on(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function sc(r,e){let t=tg[e];t===void 0&&(t=new Int32Array(e),tg[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function CM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function RM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2fv(this.addr,e),on(t,e)}}function PM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;r.uniform3fv(this.addr,e),on(t,e)}}function NM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4fv(this.addr,e),on(t,e)}}function DM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(an(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,s))return;rg.set(s),r.uniformMatrix2fv(this.addr,!1,rg),on(t,s)}}function LM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(an(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,s))return;ig.set(s),r.uniformMatrix3fv(this.addr,!1,ig),on(t,s)}}function IM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(an(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,s))return;ng.set(s),r.uniformMatrix4fv(this.addr,!1,ng),on(t,s)}}function FM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function UM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2iv(this.addr,e),on(t,e)}}function kM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;r.uniform3iv(this.addr,e),on(t,e)}}function BM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4iv(this.addr,e),on(t,e)}}function OM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function zM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;r.uniform2uiv(this.addr,e),on(t,e)}}function HM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;r.uniform3uiv(this.addr,e),on(t,e)}}function VM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;r.uniform4uiv(this.addr,e),on(t,e)}}function GM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_2D_SHADOW?(Jm.compareFunction=a0,l=Jm):l=v0,t.setTexture2D(e||l,o)}function jM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||S0,o)}function WM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTextureCube(e||M0,o)}function XM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||y0,o)}function YM(r){switch(r){case 5126:return CM;case 35664:return RM;case 35665:return PM;case 35666:return NM;case 35674:return DM;case 35675:return LM;case 35676:return IM;case 5124:case 35670:return FM;case 35667:case 35671:return UM;case 35668:case 35672:return kM;case 35669:case 35673:return BM;case 5125:return OM;case 36294:return zM;case 36295:return HM;case 36296:return VM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return jM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return XM}}function $M(r,e){r.uniform1fv(this.addr,e)}function qM(r,e){const t=ma(e,this.size,2);r.uniform2fv(this.addr,t)}function KM(r,e){const t=ma(e,this.size,3);r.uniform3fv(this.addr,t)}function ZM(r,e){const t=ma(e,this.size,4);r.uniform4fv(this.addr,t)}function QM(r,e){const t=ma(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function JM(r,e){const t=ma(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function eE(r,e){const t=ma(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function tE(r,e){r.uniform1iv(this.addr,e)}function nE(r,e){r.uniform2iv(this.addr,e)}function iE(r,e){r.uniform3iv(this.addr,e)}function rE(r,e){r.uniform4iv(this.addr,e)}function sE(r,e){r.uniform1uiv(this.addr,e)}function aE(r,e){r.uniform2uiv(this.addr,e)}function oE(r,e){r.uniform3uiv(this.addr,e)}function lE(r,e){r.uniform4uiv(this.addr,e)}function cE(r,e,t){const s=this.cache,o=e.length,l=sc(t,o);an(s,l)||(r.uniform1iv(this.addr,l),on(s,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||v0,l[u])}function uE(r,e,t){const s=this.cache,o=e.length,l=sc(t,o);an(s,l)||(r.uniform1iv(this.addr,l),on(s,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||S0,l[u])}function dE(r,e,t){const s=this.cache,o=e.length,l=sc(t,o);an(s,l)||(r.uniform1iv(this.addr,l),on(s,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||M0,l[u])}function fE(r,e,t){const s=this.cache,o=e.length,l=sc(t,o);an(s,l)||(r.uniform1iv(this.addr,l),on(s,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||y0,l[u])}function hE(r){switch(r){case 5126:return $M;case 35664:return qM;case 35665:return KM;case 35666:return ZM;case 35674:return QM;case 35675:return JM;case 35676:return eE;case 5124:case 35670:return tE;case 35667:case 35671:return nE;case 35668:case 35672:return iE;case 35669:case 35673:return rE;case 5125:return sE;case 36294:return aE;case 36295:return oE;case 36296:return lE;case 35678:case 36198:case 36298:case 36306:case 35682:return cE;case 35679:case 36299:case 36307:return uE;case 35680:case 36300:case 36308:case 36293:return dE;case 36289:case 36303:case 36311:case 36292:return fE}}class pE{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=YM(t.type)}}class mE{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hE(t.type)}}class gE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],s)}}}const _d=/(\w+)(\])?(\[|\.)?/g;function sg(r,e){r.seq.push(e),r.map[e.id]=e}function xE(r,e,t){const s=r.name,o=s.length;for(_d.lastIndex=0;;){const l=_d.exec(s),u=_d.lastIndex;let d=l[1];const h=l[2]==="]",m=l[3];if(h&&(d=d|0),m===void 0||m==="["&&u+2===o){sg(t,m===void 0?new pE(d,r,e):new mE(d,r,e));break}else{let g=t.map[d];g===void 0&&(g=new gE(d),sg(t,g)),t=g}}}class ql{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);xE(l,u,this)}}setValue(e,t,s,o){const l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){const o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=s[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const s=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&s.push(u)}return s}}function ag(r,e,t){const s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}const _E=37297;let vE=0;function yE(r,e){const t=r.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;s.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return s.join(`
`)}const og=new mt;function SE(r){Rt._getMatrix(og,Rt.workingColorSpace,r);const e=`mat3( ${og.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(r)){case ic:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function lg(r,e,t){const s=r.getShaderParameter(e,r.COMPILE_STATUS),o=r.getShaderInfoLog(e).trim();if(s&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+yE(r.getShaderSource(e),u)}else return o}function ME(r,e){const t=SE(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function EE(r,e){let t;switch(e){case zv:t="Linear";break;case Hv:t="Reinhard";break;case Vv:t="Cineon";break;case Yg:t="ACESFilmic";break;case jv:t="AgX";break;case Wv:t="Neutral";break;case Gv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hl=new Q;function wE(){Rt.getLuminanceCoefficients(Hl);const r=Hl.x.toFixed(4),e=Hl.y.toFixed(4),t=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TE(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function bE(r){const e=[];for(const t in r){const s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function AE(r,e){const t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const l=r.getActiveAttrib(e,o),u=l.name;let d=1;l.type===r.FLOAT_MAT2&&(d=2),l.type===r.FLOAT_MAT3&&(d=3),l.type===r.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:r.getAttribLocation(e,u),locationSize:d}}return t}function ao(r){return r!==""}function cg(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ug(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const CE=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(r){return r.replace(CE,PE)}const RE=new Map;function PE(r,e){let t=gt[e];if(t===void 0){const s=RE.get(e);if(s!==void 0)t=gt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return df(t)}const NE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dg(r){return r.replace(NE,DE)}function DE(r,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function fg(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function LE(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===jg?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Wg?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function IE(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ca:case ua:e="ENVMAP_TYPE_CUBE";break;case nc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function FE(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ua:e="ENVMAP_MODE_REFRACTION";break}return e}function UE(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Xg:e="ENVMAP_BLENDING_MULTIPLY";break;case Bv:e="ENVMAP_BLENDING_MIX";break;case Ov:e="ENVMAP_BLENDING_ADD";break}return e}function kE(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function BE(r,e,t,s){const o=r.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=LE(t),m=IE(t),x=FE(t),g=UE(t),v=kE(t),M=TE(t),w=bE(l),b=o.createProgram();let y,_,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(ao).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(ao).join(`
`),_.length>0&&(_+=`
`)):(y=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),_=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+x:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kr?"#define TONE_MAPPING":"",t.toneMapping!==kr?gt.tonemapping_pars_fragment:"",t.toneMapping!==kr?EE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,ME("linearToOutputTexel",t.outputColorSpace),wE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),u=df(u),u=cg(u,t),u=ug(u,t),d=df(d),d=cg(d,t),d=ug(d,t),u=dg(u),d=dg(d),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",t.glslVersion===Tm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const N=L+y+u,R=L+_+d,X=ag(o,o.VERTEX_SHADER,N),U=ag(o,o.FRAGMENT_SHADER,R);o.attachShader(b,X),o.attachShader(b,U),t.index0AttributeName!==void 0?o.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(b,0,"position"),o.linkProgram(b);function I(O){if(r.debug.checkShaderErrors){const te=o.getProgramInfoLog(b).trim(),q=o.getShaderInfoLog(X).trim(),de=o.getShaderInfoLog(U).trim();let ue=!0,se=!0;if(o.getProgramParameter(b,o.LINK_STATUS)===!1)if(ue=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,b,X,U);else{const fe=lg(o,X,"vertex"),z=lg(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(b,o.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+te+`
`+fe+`
`+z)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(q===""||de==="")&&(se=!1);se&&(O.diagnostics={runnable:ue,programLog:te,vertexShader:{log:q,prefix:y},fragmentShader:{log:de,prefix:_}})}o.deleteShader(X),o.deleteShader(U),H=new ql(o,b),P=AE(o,b)}let H;this.getUniforms=function(){return H===void 0&&I(this),H};let P;this.getAttributes=function(){return P===void 0&&I(this),P};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(b,_E)),C},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vE++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=X,this.fragmentShader=U,this}let OE=0;class zE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,s=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(s),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new HE(e),t.set(e,s)),s}}class HE{constructor(e){this.id=OE++,this.code=e,this.usedTimes=0}}function VE(r,e,t,s,o,l,u){const d=new Pf,h=new zE,m=new Set,x=[],g=o.logarithmicDepthBuffer,v=o.vertexTextures;let M=o.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(P){return m.add(P),P===0?"uv":`uv${P}`}function y(P,C,O,te,q){const de=te.fog,ue=q.geometry,se=P.isMeshStandardMaterial?te.environment:null,fe=(P.isMeshStandardMaterial?t:e).get(P.envMap||se),z=fe&&fe.mapping===nc?fe.image.height:null,ce=w[P.type];P.precision!==null&&(M=o.getMaxPrecision(P.precision),M!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",M,"instead."));const le=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,k=le!==void 0?le.length:0;let re=0;ue.morphAttributes.position!==void 0&&(re=1),ue.morphAttributes.normal!==void 0&&(re=2),ue.morphAttributes.color!==void 0&&(re=3);let Pe,Z,pe,Me;if(ce){const _t=Fi[ce];Pe=_t.vertexShader,Z=_t.fragmentShader}else Pe=P.vertexShader,Z=P.fragmentShader,h.update(P),pe=h.getVertexShaderID(P),Me=h.getFragmentShaderID(P);const _e=r.getRenderTarget(),ne=r.state.buffers.depth.getReversed(),ve=q.isInstancedMesh===!0,Ie=q.isBatchedMesh===!0,Je=!!P.map,rt=!!P.matcap,Tt=!!fe,W=!!P.aoMap,Vt=!!P.lightMap,ut=!!P.bumpMap,lt=!!P.normalMap,$e=!!P.displacementMap,At=!!P.emissiveMap,Ze=!!P.metalnessMap,D=!!P.roughnessMap,A=P.anisotropy>0,ee=P.clearcoat>0,ge=P.dispersion>0,xe=P.iridescence>0,me=P.sheen>0,Ge=P.transmission>0,Ne=A&&!!P.anisotropyMap,Fe=ee&&!!P.clearcoatMap,ft=ee&&!!P.clearcoatNormalMap,Ee=ee&&!!P.clearcoatRoughnessMap,Ue=xe&&!!P.iridescenceMap,Ye=xe&&!!P.iridescenceThicknessMap,et=me&&!!P.sheenColorMap,Be=me&&!!P.sheenRoughnessMap,ht=!!P.specularMap,it=!!P.specularColorMap,xt=!!P.specularIntensityMap,j=Ge&&!!P.transmissionMap,Ce=Ge&&!!P.thicknessMap,oe=!!P.gradientMap,he=!!P.alphaMap,Re=P.alphaTest>0,De=!!P.alphaHash,st=!!P.extensions;let Lt=kr;P.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Lt=r.toneMapping);const Yt={shaderID:ce,shaderType:P.type,shaderName:P.name,vertexShader:Pe,fragmentShader:Z,defines:P.defines,customVertexShaderID:pe,customFragmentShaderID:Me,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:M,batching:Ie,batchingColor:Ie&&q._colorsTexture!==null,instancing:ve,instancingColor:ve&&q.instanceColor!==null,instancingMorph:ve&&q.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:_e===null?r.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:pa,alphaToCoverage:!!P.alphaToCoverage,map:Je,matcap:rt,envMap:Tt,envMapMode:Tt&&fe.mapping,envMapCubeUVHeight:z,aoMap:W,lightMap:Vt,bumpMap:ut,normalMap:lt,displacementMap:v&&$e,emissiveMap:At,normalMapObjectSpace:lt&&P.normalMapType===qv,normalMapTangentSpace:lt&&P.normalMapType===s0,metalnessMap:Ze,roughnessMap:D,anisotropy:A,anisotropyMap:Ne,clearcoat:ee,clearcoatMap:Fe,clearcoatNormalMap:ft,clearcoatRoughnessMap:Ee,dispersion:ge,iridescence:xe,iridescenceMap:Ue,iridescenceThicknessMap:Ye,sheen:me,sheenColorMap:et,sheenRoughnessMap:Be,specularMap:ht,specularColorMap:it,specularIntensityMap:xt,transmission:Ge,transmissionMap:j,thicknessMap:Ce,gradientMap:oe,opaque:P.transparent===!1&&P.blending===ra&&P.alphaToCoverage===!1,alphaMap:he,alphaTest:Re,alphaHash:De,combine:P.combine,mapUv:Je&&b(P.map.channel),aoMapUv:W&&b(P.aoMap.channel),lightMapUv:Vt&&b(P.lightMap.channel),bumpMapUv:ut&&b(P.bumpMap.channel),normalMapUv:lt&&b(P.normalMap.channel),displacementMapUv:$e&&b(P.displacementMap.channel),emissiveMapUv:At&&b(P.emissiveMap.channel),metalnessMapUv:Ze&&b(P.metalnessMap.channel),roughnessMapUv:D&&b(P.roughnessMap.channel),anisotropyMapUv:Ne&&b(P.anisotropyMap.channel),clearcoatMapUv:Fe&&b(P.clearcoatMap.channel),clearcoatNormalMapUv:ft&&b(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&b(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&b(P.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&b(P.iridescenceThicknessMap.channel),sheenColorMapUv:et&&b(P.sheenColorMap.channel),sheenRoughnessMapUv:Be&&b(P.sheenRoughnessMap.channel),specularMapUv:ht&&b(P.specularMap.channel),specularColorMapUv:it&&b(P.specularColorMap.channel),specularIntensityMapUv:xt&&b(P.specularIntensityMap.channel),transmissionMapUv:j&&b(P.transmissionMap.channel),thicknessMapUv:Ce&&b(P.thicknessMap.channel),alphaMapUv:he&&b(P.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(lt||A),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!ue.attributes.uv&&(Je||he),fog:!!de,useFog:P.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:ne,skinning:q.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:re,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:r.shadowMap.enabled&&O.length>0,shadowMapType:r.shadowMap.type,toneMapping:Lt,decodeVideoTexture:Je&&P.map.isVideoTexture===!0&&Rt.getTransfer(P.map.colorSpace)===Ut,decodeVideoTextureEmissive:At&&P.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(P.emissiveMap.colorSpace)===Ut,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===tr,flipSided:P.side===zn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:st&&P.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&P.extensions.multiDraw===!0||Ie)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Yt.vertexUv1s=m.has(1),Yt.vertexUv2s=m.has(2),Yt.vertexUv3s=m.has(3),m.clear(),Yt}function _(P){const C=[];if(P.shaderID?C.push(P.shaderID):(C.push(P.customVertexShaderID),C.push(P.customFragmentShaderID)),P.defines!==void 0)for(const O in P.defines)C.push(O),C.push(P.defines[O]);return P.isRawShaderMaterial===!1&&(L(C,P),N(C,P),C.push(r.outputColorSpace)),C.push(P.customProgramCacheKey),C.join()}function L(P,C){P.push(C.precision),P.push(C.outputColorSpace),P.push(C.envMapMode),P.push(C.envMapCubeUVHeight),P.push(C.mapUv),P.push(C.alphaMapUv),P.push(C.lightMapUv),P.push(C.aoMapUv),P.push(C.bumpMapUv),P.push(C.normalMapUv),P.push(C.displacementMapUv),P.push(C.emissiveMapUv),P.push(C.metalnessMapUv),P.push(C.roughnessMapUv),P.push(C.anisotropyMapUv),P.push(C.clearcoatMapUv),P.push(C.clearcoatNormalMapUv),P.push(C.clearcoatRoughnessMapUv),P.push(C.iridescenceMapUv),P.push(C.iridescenceThicknessMapUv),P.push(C.sheenColorMapUv),P.push(C.sheenRoughnessMapUv),P.push(C.specularMapUv),P.push(C.specularColorMapUv),P.push(C.specularIntensityMapUv),P.push(C.transmissionMapUv),P.push(C.thicknessMapUv),P.push(C.combine),P.push(C.fogExp2),P.push(C.sizeAttenuation),P.push(C.morphTargetsCount),P.push(C.morphAttributeCount),P.push(C.numDirLights),P.push(C.numPointLights),P.push(C.numSpotLights),P.push(C.numSpotLightMaps),P.push(C.numHemiLights),P.push(C.numRectAreaLights),P.push(C.numDirLightShadows),P.push(C.numPointLightShadows),P.push(C.numSpotLightShadows),P.push(C.numSpotLightShadowsWithMaps),P.push(C.numLightProbes),P.push(C.shadowMapType),P.push(C.toneMapping),P.push(C.numClippingPlanes),P.push(C.numClipIntersection),P.push(C.depthPacking)}function N(P,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),P.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),P.push(d.mask)}function R(P){const C=w[P.type];let O;if(C){const te=Fi[C];O=Ty.clone(te.uniforms)}else O=P.uniforms;return O}function X(P,C){let O;for(let te=0,q=x.length;te<q;te++){const de=x[te];if(de.cacheKey===C){O=de,++O.usedTimes;break}}return O===void 0&&(O=new BE(r,C,P,l),x.push(O)),O}function U(P){if(--P.usedTimes===0){const C=x.indexOf(P);x[C]=x[x.length-1],x.pop(),P.destroy()}}function I(P){h.remove(P)}function H(){h.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:R,acquireProgram:X,releaseProgram:U,releaseShaderCache:I,programs:x,dispose:H}}function GE(){let r=new WeakMap;function e(u){return r.has(u)}function t(u){let d=r.get(u);return d===void 0&&(d={},r.set(u,d)),d}function s(u){r.delete(u)}function o(u,d,h){r.get(u)[d]=h}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function jE(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function hg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function pg(){const r=[];let e=0;const t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function u(g,v,M,w,b,y){let _=r[e];return _===void 0?(_={id:g.id,object:g,geometry:v,material:M,groupOrder:w,renderOrder:g.renderOrder,z:b,group:y},r[e]=_):(_.id=g.id,_.object=g,_.geometry=v,_.material=M,_.groupOrder=w,_.renderOrder=g.renderOrder,_.z=b,_.group=y),e++,_}function d(g,v,M,w,b,y){const _=u(g,v,M,w,b,y);M.transmission>0?s.push(_):M.transparent===!0?o.push(_):t.push(_)}function h(g,v,M,w,b,y){const _=u(g,v,M,w,b,y);M.transmission>0?s.unshift(_):M.transparent===!0?o.unshift(_):t.unshift(_)}function m(g,v){t.length>1&&t.sort(g||jE),s.length>1&&s.sort(v||hg),o.length>1&&o.sort(v||hg)}function x(){for(let g=e,v=r.length;g<v;g++){const M=r[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:d,unshift:h,finish:x,sort:m}}function WE(){let r=new WeakMap;function e(s,o){const l=r.get(s);let u;return l===void 0?(u=new pg,r.set(s,[u])):o>=l.length?(u=new pg,l.push(u)):u=l[o],u}function t(){r=new WeakMap}return{get:e,dispose:t}}function XE(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new Et};break;case"SpotLight":t={position:new Q,direction:new Q,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return r[e.id]=t,t}}}function YE(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let $E=0;function qE(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function KE(r){const e=new XE,t=YE(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new Q);const o=new Q,l=new Xt,u=new Xt;function d(m){let x=0,g=0,v=0;for(let P=0;P<9;P++)s.probe[P].set(0,0,0);let M=0,w=0,b=0,y=0,_=0,L=0,N=0,R=0,X=0,U=0,I=0;m.sort(qE);for(let P=0,C=m.length;P<C;P++){const O=m[P],te=O.color,q=O.intensity,de=O.distance,ue=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)x+=te.r*q,g+=te.g*q,v+=te.b*q;else if(O.isLightProbe){for(let se=0;se<9;se++)s.probe[se].addScaledVector(O.sh.coefficients[se],q);I++}else if(O.isDirectionalLight){const se=e.get(O);if(se.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const fe=O.shadow,z=t.get(O);z.shadowIntensity=fe.intensity,z.shadowBias=fe.bias,z.shadowNormalBias=fe.normalBias,z.shadowRadius=fe.radius,z.shadowMapSize=fe.mapSize,s.directionalShadow[M]=z,s.directionalShadowMap[M]=ue,s.directionalShadowMatrix[M]=O.shadow.matrix,L++}s.directional[M]=se,M++}else if(O.isSpotLight){const se=e.get(O);se.position.setFromMatrixPosition(O.matrixWorld),se.color.copy(te).multiplyScalar(q),se.distance=de,se.coneCos=Math.cos(O.angle),se.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),se.decay=O.decay,s.spot[b]=se;const fe=O.shadow;if(O.map&&(s.spotLightMap[X]=O.map,X++,fe.updateMatrices(O),O.castShadow&&U++),s.spotLightMatrix[b]=fe.matrix,O.castShadow){const z=t.get(O);z.shadowIntensity=fe.intensity,z.shadowBias=fe.bias,z.shadowNormalBias=fe.normalBias,z.shadowRadius=fe.radius,z.shadowMapSize=fe.mapSize,s.spotShadow[b]=z,s.spotShadowMap[b]=ue,R++}b++}else if(O.isRectAreaLight){const se=e.get(O);se.color.copy(te).multiplyScalar(q),se.halfWidth.set(O.width*.5,0,0),se.halfHeight.set(0,O.height*.5,0),s.rectArea[y]=se,y++}else if(O.isPointLight){const se=e.get(O);if(se.color.copy(O.color).multiplyScalar(O.intensity),se.distance=O.distance,se.decay=O.decay,O.castShadow){const fe=O.shadow,z=t.get(O);z.shadowIntensity=fe.intensity,z.shadowBias=fe.bias,z.shadowNormalBias=fe.normalBias,z.shadowRadius=fe.radius,z.shadowMapSize=fe.mapSize,z.shadowCameraNear=fe.camera.near,z.shadowCameraFar=fe.camera.far,s.pointShadow[w]=z,s.pointShadowMap[w]=ue,s.pointShadowMatrix[w]=O.shadow.matrix,N++}s.point[w]=se,w++}else if(O.isHemisphereLight){const se=e.get(O);se.skyColor.copy(O.color).multiplyScalar(q),se.groundColor.copy(O.groundColor).multiplyScalar(q),s.hemi[_]=se,_++}}y>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_FLOAT_1,s.rectAreaLTC2=Le.LTC_FLOAT_2):(s.rectAreaLTC1=Le.LTC_HALF_1,s.rectAreaLTC2=Le.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=g,s.ambient[2]=v;const H=s.hash;(H.directionalLength!==M||H.pointLength!==w||H.spotLength!==b||H.rectAreaLength!==y||H.hemiLength!==_||H.numDirectionalShadows!==L||H.numPointShadows!==N||H.numSpotShadows!==R||H.numSpotMaps!==X||H.numLightProbes!==I)&&(s.directional.length=M,s.spot.length=b,s.rectArea.length=y,s.point.length=w,s.hemi.length=_,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=R+X-U,s.spotLightMap.length=X,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=I,H.directionalLength=M,H.pointLength=w,H.spotLength=b,H.rectAreaLength=y,H.hemiLength=_,H.numDirectionalShadows=L,H.numPointShadows=N,H.numSpotShadows=R,H.numSpotMaps=X,H.numLightProbes=I,s.version=$E++)}function h(m,x){let g=0,v=0,M=0,w=0,b=0;const y=x.matrixWorldInverse;for(let _=0,L=m.length;_<L;_++){const N=m[_];if(N.isDirectionalLight){const R=s.directional[g];R.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(o),R.direction.transformDirection(y),g++}else if(N.isSpotLight){const R=s.spot[M];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(y),R.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(o),R.direction.transformDirection(y),M++}else if(N.isRectAreaLight){const R=s.rectArea[w];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(y),u.identity(),l.copy(N.matrixWorld),l.premultiply(y),u.extractRotation(l),R.halfWidth.set(N.width*.5,0,0),R.halfHeight.set(0,N.height*.5,0),R.halfWidth.applyMatrix4(u),R.halfHeight.applyMatrix4(u),w++}else if(N.isPointLight){const R=s.point[v];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(y),v++}else if(N.isHemisphereLight){const R=s.hemi[b];R.direction.setFromMatrixPosition(N.matrixWorld),R.direction.transformDirection(y),b++}}}return{setup:d,setupView:h,state:s}}function mg(r){const e=new KE(r),t=[],s=[];function o(x){m.camera=x,t.length=0,s.length=0}function l(x){t.push(x)}function u(x){s.push(x)}function d(){e.setup(t)}function h(x){e.setupView(t,x)}const m={lightsArray:t,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:m,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function ZE(r){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new mg(r),e.set(o,[d])):l>=u.length?(d=new mg(r),u.push(d)):d=u[l],d}function s(){e=new WeakMap}return{get:t,dispose:s}}class QE extends go{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class JE extends go{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ew=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tw=`uniform sampler2D shadow_pass;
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
}`;function nw(r,e,t){let s=new Nf;const o=new dt,l=new dt,u=new qt,d=new QE({depthPacking:$v}),h=new JE,m={},x=t.maxTextureSize,g={[sr]:zn,[zn]:sr,[tr]:tr},v=new Or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:ew,fragmentShader:tw}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const w=new or;w.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new yt(w,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jg;let _=this.type;this.render=function(U,I,H){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;const P=r.getRenderTarget(),C=r.getActiveCubeFace(),O=r.getActiveMipmapLevel(),te=r.state;te.setBlending(Ur),te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const q=_!==er&&this.type===er,de=_===er&&this.type!==er;for(let ue=0,se=U.length;ue<se;ue++){const fe=U[ue],z=fe.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;o.copy(z.mapSize);const ce=z.getFrameExtents();if(o.multiply(ce),l.copy(z.mapSize),(o.x>x||o.y>x)&&(o.x>x&&(l.x=Math.floor(x/ce.x),o.x=l.x*ce.x,z.mapSize.x=l.x),o.y>x&&(l.y=Math.floor(x/ce.y),o.y=l.y*ce.y,z.mapSize.y=l.y)),z.map===null||q===!0||de===!0){const k=this.type!==er?{minFilter:Ci,magFilter:Ci}:{};z.map!==null&&z.map.dispose(),z.map=new fs(o.x,o.y,k),z.map.texture.name=fe.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();const le=z.getViewportCount();for(let k=0;k<le;k++){const re=z.getViewport(k);u.set(l.x*re.x,l.y*re.y,l.x*re.z,l.y*re.w),te.viewport(u),z.updateMatrices(fe,k),s=z.getFrustum(),R(I,H,z.camera,fe,this.type)}z.isPointLightShadow!==!0&&this.type===er&&L(z,H),z.needsUpdate=!1}_=this.type,y.needsUpdate=!1,r.setRenderTarget(P,C,O)};function L(U,I){const H=e.update(b);v.defines.VSM_SAMPLES!==U.blurSamples&&(v.defines.VSM_SAMPLES=U.blurSamples,M.defines.VSM_SAMPLES=U.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new fs(o.x,o.y)),v.uniforms.shadow_pass.value=U.map.texture,v.uniforms.resolution.value=U.mapSize,v.uniforms.radius.value=U.radius,r.setRenderTarget(U.mapPass),r.clear(),r.renderBufferDirect(I,null,H,v,b,null),M.uniforms.shadow_pass.value=U.mapPass.texture,M.uniforms.resolution.value=U.mapSize,M.uniforms.radius.value=U.radius,r.setRenderTarget(U.map),r.clear(),r.renderBufferDirect(I,null,H,M,b,null)}function N(U,I,H,P){let C=null;const O=H.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(O!==void 0)C=O;else if(C=H.isPointLight===!0?h:d,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const te=C.uuid,q=I.uuid;let de=m[te];de===void 0&&(de={},m[te]=de);let ue=de[q];ue===void 0&&(ue=C.clone(),de[q]=ue,I.addEventListener("dispose",X)),C=ue}if(C.visible=I.visible,C.wireframe=I.wireframe,P===er?C.side=I.shadowSide!==null?I.shadowSide:I.side:C.side=I.shadowSide!==null?I.shadowSide:g[I.side],C.alphaMap=I.alphaMap,C.alphaTest=I.alphaTest,C.map=I.map,C.clipShadows=I.clipShadows,C.clippingPlanes=I.clippingPlanes,C.clipIntersection=I.clipIntersection,C.displacementMap=I.displacementMap,C.displacementScale=I.displacementScale,C.displacementBias=I.displacementBias,C.wireframeLinewidth=I.wireframeLinewidth,C.linewidth=I.linewidth,H.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const te=r.properties.get(C);te.light=H}return C}function R(U,I,H,P,C){if(U.visible===!1)return;if(U.layers.test(I.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&C===er)&&(!U.frustumCulled||s.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,U.matrixWorld);const q=e.update(U),de=U.material;if(Array.isArray(de)){const ue=q.groups;for(let se=0,fe=ue.length;se<fe;se++){const z=ue[se],ce=de[z.materialIndex];if(ce&&ce.visible){const le=N(U,ce,P,C);U.onBeforeShadow(r,U,I,H,q,le,z),r.renderBufferDirect(H,null,q,le,U,z),U.onAfterShadow(r,U,I,H,q,le,z)}}}else if(de.visible){const ue=N(U,de,P,C);U.onBeforeShadow(r,U,I,H,q,ue,null),r.renderBufferDirect(H,null,q,ue,U,null),U.onAfterShadow(r,U,I,H,q,ue,null)}}const te=U.children;for(let q=0,de=te.length;q<de;q++)R(te[q],I,H,P,C)}function X(U){U.target.removeEventListener("dispose",X);for(const H in m){const P=m[H],C=U.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}const iw={[bd]:Ad,[Cd]:Nd,[Rd]:Dd,[la]:Pd,[Ad]:bd,[Nd]:Cd,[Dd]:Rd,[Pd]:la};function rw(r,e){function t(){let j=!1;const Ce=new qt;let oe=null;const he=new qt(0,0,0,0);return{setMask:function(Re){oe!==Re&&!j&&(r.colorMask(Re,Re,Re,Re),oe=Re)},setLocked:function(Re){j=Re},setClear:function(Re,De,st,Lt,Yt){Yt===!0&&(Re*=Lt,De*=Lt,st*=Lt),Ce.set(Re,De,st,Lt),he.equals(Ce)===!1&&(r.clearColor(Re,De,st,Lt),he.copy(Ce))},reset:function(){j=!1,oe=null,he.set(-1,0,0,0)}}}function s(){let j=!1,Ce=!1,oe=null,he=null,Re=null;return{setReversed:function(De){if(Ce!==De){const st=e.get("EXT_clip_control");Ce?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT);const Lt=Re;Re=null,this.setClear(Lt)}Ce=De},getReversed:function(){return Ce},setTest:function(De){De?_e(r.DEPTH_TEST):ne(r.DEPTH_TEST)},setMask:function(De){oe!==De&&!j&&(r.depthMask(De),oe=De)},setFunc:function(De){if(Ce&&(De=iw[De]),he!==De){switch(De){case bd:r.depthFunc(r.NEVER);break;case Ad:r.depthFunc(r.ALWAYS);break;case Cd:r.depthFunc(r.LESS);break;case la:r.depthFunc(r.LEQUAL);break;case Rd:r.depthFunc(r.EQUAL);break;case Pd:r.depthFunc(r.GEQUAL);break;case Nd:r.depthFunc(r.GREATER);break;case Dd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}he=De}},setLocked:function(De){j=De},setClear:function(De){Re!==De&&(Ce&&(De=1-De),r.clearDepth(De),Re=De)},reset:function(){j=!1,oe=null,he=null,Re=null,Ce=!1}}}function o(){let j=!1,Ce=null,oe=null,he=null,Re=null,De=null,st=null,Lt=null,Yt=null;return{setTest:function(_t){j||(_t?_e(r.STENCIL_TEST):ne(r.STENCIL_TEST))},setMask:function(_t){Ce!==_t&&!j&&(r.stencilMask(_t),Ce=_t)},setFunc:function(_t,Kt,ln){(oe!==_t||he!==Kt||Re!==ln)&&(r.stencilFunc(_t,Kt,ln),oe=_t,he=Kt,Re=ln)},setOp:function(_t,Kt,ln){(De!==_t||st!==Kt||Lt!==ln)&&(r.stencilOp(_t,Kt,ln),De=_t,st=Kt,Lt=ln)},setLocked:function(_t){j=_t},setClear:function(_t){Yt!==_t&&(r.clearStencil(_t),Yt=_t)},reset:function(){j=!1,Ce=null,oe=null,he=null,Re=null,De=null,st=null,Lt=null,Yt=null}}}const l=new t,u=new s,d=new o,h=new WeakMap,m=new WeakMap;let x={},g={},v=new WeakMap,M=[],w=null,b=!1,y=null,_=null,L=null,N=null,R=null,X=null,U=null,I=new Et(0,0,0),H=0,P=!1,C=null,O=null,te=null,q=null,de=null;const ue=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let se=!1,fe=0;const z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(z)[1]),se=fe>=1):z.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),se=fe>=2);let ce=null,le={};const k=r.getParameter(r.SCISSOR_BOX),re=r.getParameter(r.VIEWPORT),Pe=new qt().fromArray(k),Z=new qt().fromArray(re);function pe(j,Ce,oe,he){const Re=new Uint8Array(4),De=r.createTexture();r.bindTexture(j,De),r.texParameteri(j,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(j,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let st=0;st<oe;st++)j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?r.texImage3D(Ce,0,r.RGBA,1,1,he,0,r.RGBA,r.UNSIGNED_BYTE,Re):r.texImage2D(Ce+st,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Re);return De}const Me={};Me[r.TEXTURE_2D]=pe(r.TEXTURE_2D,r.TEXTURE_2D,1),Me[r.TEXTURE_CUBE_MAP]=pe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[r.TEXTURE_2D_ARRAY]=pe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Me[r.TEXTURE_3D]=pe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),_e(r.DEPTH_TEST),u.setFunc(la),ut(!1),lt(vm),_e(r.CULL_FACE),W(Ur);function _e(j){x[j]!==!0&&(r.enable(j),x[j]=!0)}function ne(j){x[j]!==!1&&(r.disable(j),x[j]=!1)}function ve(j,Ce){return g[j]!==Ce?(r.bindFramebuffer(j,Ce),g[j]=Ce,j===r.DRAW_FRAMEBUFFER&&(g[r.FRAMEBUFFER]=Ce),j===r.FRAMEBUFFER&&(g[r.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Ie(j,Ce){let oe=M,he=!1;if(j){oe=v.get(Ce),oe===void 0&&(oe=[],v.set(Ce,oe));const Re=j.textures;if(oe.length!==Re.length||oe[0]!==r.COLOR_ATTACHMENT0){for(let De=0,st=Re.length;De<st;De++)oe[De]=r.COLOR_ATTACHMENT0+De;oe.length=Re.length,he=!0}}else oe[0]!==r.BACK&&(oe[0]=r.BACK,he=!0);he&&r.drawBuffers(oe)}function Je(j){return w!==j?(r.useProgram(j),w=j,!0):!1}const rt={[as]:r.FUNC_ADD,[Sv]:r.FUNC_SUBTRACT,[Mv]:r.FUNC_REVERSE_SUBTRACT};rt[Ev]=r.MIN,rt[wv]=r.MAX;const Tt={[Tv]:r.ZERO,[bv]:r.ONE,[Av]:r.SRC_COLOR,[wd]:r.SRC_ALPHA,[Lv]:r.SRC_ALPHA_SATURATE,[Nv]:r.DST_COLOR,[Rv]:r.DST_ALPHA,[Cv]:r.ONE_MINUS_SRC_COLOR,[Td]:r.ONE_MINUS_SRC_ALPHA,[Dv]:r.ONE_MINUS_DST_COLOR,[Pv]:r.ONE_MINUS_DST_ALPHA,[Iv]:r.CONSTANT_COLOR,[Fv]:r.ONE_MINUS_CONSTANT_COLOR,[Uv]:r.CONSTANT_ALPHA,[kv]:r.ONE_MINUS_CONSTANT_ALPHA};function W(j,Ce,oe,he,Re,De,st,Lt,Yt,_t){if(j===Ur){b===!0&&(ne(r.BLEND),b=!1);return}if(b===!1&&(_e(r.BLEND),b=!0),j!==yv){if(j!==y||_t!==P){if((_!==as||R!==as)&&(r.blendEquation(r.FUNC_ADD),_=as,R=as),_t)switch(j){case ra:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ym:r.blendFunc(r.ONE,r.ONE);break;case Sm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mm:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case ra:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ym:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Sm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mm:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}L=null,N=null,X=null,U=null,I.set(0,0,0),H=0,y=j,P=_t}return}Re=Re||Ce,De=De||oe,st=st||he,(Ce!==_||Re!==R)&&(r.blendEquationSeparate(rt[Ce],rt[Re]),_=Ce,R=Re),(oe!==L||he!==N||De!==X||st!==U)&&(r.blendFuncSeparate(Tt[oe],Tt[he],Tt[De],Tt[st]),L=oe,N=he,X=De,U=st),(Lt.equals(I)===!1||Yt!==H)&&(r.blendColor(Lt.r,Lt.g,Lt.b,Yt),I.copy(Lt),H=Yt),y=j,P=!1}function Vt(j,Ce){j.side===tr?ne(r.CULL_FACE):_e(r.CULL_FACE);let oe=j.side===zn;Ce&&(oe=!oe),ut(oe),j.blending===ra&&j.transparent===!1?W(Ur):W(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),u.setFunc(j.depthFunc),u.setTest(j.depthTest),u.setMask(j.depthWrite),l.setMask(j.colorWrite);const he=j.stencilWrite;d.setTest(he),he&&(d.setMask(j.stencilWriteMask),d.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),d.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),At(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?_e(r.SAMPLE_ALPHA_TO_COVERAGE):ne(r.SAMPLE_ALPHA_TO_COVERAGE)}function ut(j){C!==j&&(j?r.frontFace(r.CW):r.frontFace(r.CCW),C=j)}function lt(j){j!==_v?(_e(r.CULL_FACE),j!==O&&(j===vm?r.cullFace(r.BACK):j===vv?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ne(r.CULL_FACE),O=j}function $e(j){j!==te&&(se&&r.lineWidth(j),te=j)}function At(j,Ce,oe){j?(_e(r.POLYGON_OFFSET_FILL),(q!==Ce||de!==oe)&&(r.polygonOffset(Ce,oe),q=Ce,de=oe)):ne(r.POLYGON_OFFSET_FILL)}function Ze(j){j?_e(r.SCISSOR_TEST):ne(r.SCISSOR_TEST)}function D(j){j===void 0&&(j=r.TEXTURE0+ue-1),ce!==j&&(r.activeTexture(j),ce=j)}function A(j,Ce,oe){oe===void 0&&(ce===null?oe=r.TEXTURE0+ue-1:oe=ce);let he=le[oe];he===void 0&&(he={type:void 0,texture:void 0},le[oe]=he),(he.type!==j||he.texture!==Ce)&&(ce!==oe&&(r.activeTexture(oe),ce=oe),r.bindTexture(j,Ce||Me[j]),he.type=j,he.texture=Ce)}function ee(){const j=le[ce];j!==void 0&&j.type!==void 0&&(r.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ge(){try{r.compressedTexImage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function xe(){try{r.compressedTexImage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function me(){try{r.texSubImage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ge(){try{r.texSubImage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ne(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Fe(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ft(){try{r.texStorage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ee(){try{r.texStorage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ue(){try{r.texImage2D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ye(){try{r.texImage3D.apply(r,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function et(j){Pe.equals(j)===!1&&(r.scissor(j.x,j.y,j.z,j.w),Pe.copy(j))}function Be(j){Z.equals(j)===!1&&(r.viewport(j.x,j.y,j.z,j.w),Z.copy(j))}function ht(j,Ce){let oe=m.get(Ce);oe===void 0&&(oe=new WeakMap,m.set(Ce,oe));let he=oe.get(j);he===void 0&&(he=r.getUniformBlockIndex(Ce,j.name),oe.set(j,he))}function it(j,Ce){const he=m.get(Ce).get(j);h.get(Ce)!==he&&(r.uniformBlockBinding(Ce,he,j.__bindingPointIndex),h.set(Ce,he))}function xt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),x={},ce=null,le={},g={},v=new WeakMap,M=[],w=null,b=!1,y=null,_=null,L=null,N=null,R=null,X=null,U=null,I=new Et(0,0,0),H=0,P=!1,C=null,O=null,te=null,q=null,de=null,Pe.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:_e,disable:ne,bindFramebuffer:ve,drawBuffers:Ie,useProgram:Je,setBlending:W,setMaterial:Vt,setFlipSided:ut,setCullFace:lt,setLineWidth:$e,setPolygonOffset:At,setScissorTest:Ze,activeTexture:D,bindTexture:A,unbindTexture:ee,compressedTexImage2D:ge,compressedTexImage3D:xe,texImage2D:Ue,texImage3D:Ye,updateUBOMapping:ht,uniformBlockBinding:it,texStorage2D:ft,texStorage3D:Ee,texSubImage2D:me,texSubImage3D:Ge,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Fe,scissor:et,viewport:Be,reset:xt}}function gg(r,e,t,s){const o=sw(s);switch(t){case Qg:return r*e;case e0:return r*e;case t0:return r*e*2;case n0:return r*e/o.components*o.byteLength;case Tf:return r*e/o.components*o.byteLength;case i0:return r*e*2/o.components*o.byteLength;case bf:return r*e*2/o.components*o.byteLength;case Jg:return r*e*3/o.components*o.byteLength;case Ai:return r*e*4/o.components*o.byteLength;case Af:return r*e*4/o.components*o.byteLength;case Gl:case jl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Wl:case Xl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bd:case zd:return Math.max(r,16)*Math.max(e,8)/4;case kd:case Od:return Math.max(r,8)*Math.max(e,8)/2;case Hd:case Vd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Gd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case jd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Xd:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case $d:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case qd:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Qd:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ef:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case tf:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case nf:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case rf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Yl:case sf:case af:return Math.ceil(r/4)*Math.ceil(e/4)*16;case r0:case of:return Math.ceil(r/4)*Math.ceil(e/4)*8;case lf:case cf:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sw(r){switch(r){case ar:case qg:return{byteLength:1,components:1};case uo:case Kg:case ho:return{byteLength:2,components:1};case Ef:case wf:return{byteLength:2,components:4};case ds:case Mf:case nr:return{byteLength:4,components:1};case Zg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function aw(r,e,t,s,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new dt,x=new WeakMap;let g;const v=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(D,A){return M?new OffscreenCanvas(D,A):Ql("canvas")}function b(D,A,ee){let ge=1;const xe=Ze(D);if((xe.width>ee||xe.height>ee)&&(ge=ee/Math.max(xe.width,xe.height)),ge<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const me=Math.floor(ge*xe.width),Ge=Math.floor(ge*xe.height);g===void 0&&(g=w(me,Ge));const Ne=A?w(me,Ge):g;return Ne.width=me,Ne.height=Ge,Ne.getContext("2d").drawImage(D,0,0,me,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+me+"x"+Ge+")."),Ne}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),D;return D}function y(D){return D.generateMipmaps}function _(D){r.generateMipmap(D)}function L(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function N(D,A,ee,ge,xe=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let me=A;if(A===r.RED&&(ee===r.FLOAT&&(me=r.R32F),ee===r.HALF_FLOAT&&(me=r.R16F),ee===r.UNSIGNED_BYTE&&(me=r.R8)),A===r.RED_INTEGER&&(ee===r.UNSIGNED_BYTE&&(me=r.R8UI),ee===r.UNSIGNED_SHORT&&(me=r.R16UI),ee===r.UNSIGNED_INT&&(me=r.R32UI),ee===r.BYTE&&(me=r.R8I),ee===r.SHORT&&(me=r.R16I),ee===r.INT&&(me=r.R32I)),A===r.RG&&(ee===r.FLOAT&&(me=r.RG32F),ee===r.HALF_FLOAT&&(me=r.RG16F),ee===r.UNSIGNED_BYTE&&(me=r.RG8)),A===r.RG_INTEGER&&(ee===r.UNSIGNED_BYTE&&(me=r.RG8UI),ee===r.UNSIGNED_SHORT&&(me=r.RG16UI),ee===r.UNSIGNED_INT&&(me=r.RG32UI),ee===r.BYTE&&(me=r.RG8I),ee===r.SHORT&&(me=r.RG16I),ee===r.INT&&(me=r.RG32I)),A===r.RGB_INTEGER&&(ee===r.UNSIGNED_BYTE&&(me=r.RGB8UI),ee===r.UNSIGNED_SHORT&&(me=r.RGB16UI),ee===r.UNSIGNED_INT&&(me=r.RGB32UI),ee===r.BYTE&&(me=r.RGB8I),ee===r.SHORT&&(me=r.RGB16I),ee===r.INT&&(me=r.RGB32I)),A===r.RGBA_INTEGER&&(ee===r.UNSIGNED_BYTE&&(me=r.RGBA8UI),ee===r.UNSIGNED_SHORT&&(me=r.RGBA16UI),ee===r.UNSIGNED_INT&&(me=r.RGBA32UI),ee===r.BYTE&&(me=r.RGBA8I),ee===r.SHORT&&(me=r.RGBA16I),ee===r.INT&&(me=r.RGBA32I)),A===r.RGB&&ee===r.UNSIGNED_INT_5_9_9_9_REV&&(me=r.RGB9_E5),A===r.RGBA){const Ge=xe?ic:Rt.getTransfer(ge);ee===r.FLOAT&&(me=r.RGBA32F),ee===r.HALF_FLOAT&&(me=r.RGBA16F),ee===r.UNSIGNED_BYTE&&(me=Ge===Ut?r.SRGB8_ALPHA8:r.RGBA8),ee===r.UNSIGNED_SHORT_4_4_4_4&&(me=r.RGBA4),ee===r.UNSIGNED_SHORT_5_5_5_1&&(me=r.RGB5_A1)}return(me===r.R16F||me===r.R32F||me===r.RG16F||me===r.RG32F||me===r.RGBA16F||me===r.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function R(D,A){let ee;return D?A===null||A===ds||A===da?ee=r.DEPTH24_STENCIL8:A===nr?ee=r.DEPTH32F_STENCIL8:A===uo&&(ee=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ds||A===da?ee=r.DEPTH_COMPONENT24:A===nr?ee=r.DEPTH_COMPONENT32F:A===uo&&(ee=r.DEPTH_COMPONENT16),ee}function X(D,A){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ci&&D.minFilter!==Ui?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function U(D){const A=D.target;A.removeEventListener("dispose",U),H(A),A.isVideoTexture&&x.delete(A)}function I(D){const A=D.target;A.removeEventListener("dispose",I),C(A)}function H(D){const A=s.get(D);if(A.__webglInit===void 0)return;const ee=D.source,ge=v.get(ee);if(ge){const xe=ge[A.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&P(D),Object.keys(ge).length===0&&v.delete(ee)}s.remove(D)}function P(D){const A=s.get(D);r.deleteTexture(A.__webglTexture);const ee=D.source,ge=v.get(ee);delete ge[A.__cacheKey],u.memory.textures--}function C(D){const A=s.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),s.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(A.__webglFramebuffer[ge]))for(let xe=0;xe<A.__webglFramebuffer[ge].length;xe++)r.deleteFramebuffer(A.__webglFramebuffer[ge][xe]);else r.deleteFramebuffer(A.__webglFramebuffer[ge]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[ge])}else{if(Array.isArray(A.__webglFramebuffer))for(let ge=0;ge<A.__webglFramebuffer.length;ge++)r.deleteFramebuffer(A.__webglFramebuffer[ge]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ge=0;ge<A.__webglColorRenderbuffer.length;ge++)A.__webglColorRenderbuffer[ge]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[ge]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ee=D.textures;for(let ge=0,xe=ee.length;ge<xe;ge++){const me=s.get(ee[ge]);me.__webglTexture&&(r.deleteTexture(me.__webglTexture),u.memory.textures--),s.remove(ee[ge])}s.remove(D)}let O=0;function te(){O=0}function q(){const D=O;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),O+=1,D}function de(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function ue(D,A){const ee=s.get(D);if(D.isVideoTexture&&$e(D),D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){const ge=D.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(ee,D,A);return}}t.bindTexture(r.TEXTURE_2D,ee.__webglTexture,r.TEXTURE0+A)}function se(D,A){const ee=s.get(D);if(D.version>0&&ee.__version!==D.version){Z(ee,D,A);return}t.bindTexture(r.TEXTURE_2D_ARRAY,ee.__webglTexture,r.TEXTURE0+A)}function fe(D,A){const ee=s.get(D);if(D.version>0&&ee.__version!==D.version){Z(ee,D,A);return}t.bindTexture(r.TEXTURE_3D,ee.__webglTexture,r.TEXTURE0+A)}function z(D,A){const ee=s.get(D);if(D.version>0&&ee.__version!==D.version){pe(ee,D,A);return}t.bindTexture(r.TEXTURE_CUBE_MAP,ee.__webglTexture,r.TEXTURE0+A)}const ce={[Fd]:r.REPEAT,[cs]:r.CLAMP_TO_EDGE,[Ud]:r.MIRRORED_REPEAT},le={[Ci]:r.NEAREST,[Xv]:r.NEAREST_MIPMAP_NEAREST,[Sl]:r.NEAREST_MIPMAP_LINEAR,[Ui]:r.LINEAR,[Wu]:r.LINEAR_MIPMAP_NEAREST,[us]:r.LINEAR_MIPMAP_LINEAR},k={[Kv]:r.NEVER,[ny]:r.ALWAYS,[Zv]:r.LESS,[a0]:r.LEQUAL,[Qv]:r.EQUAL,[ty]:r.GEQUAL,[Jv]:r.GREATER,[ey]:r.NOTEQUAL};function re(D,A){if(A.type===nr&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ui||A.magFilter===Wu||A.magFilter===Sl||A.magFilter===us||A.minFilter===Ui||A.minFilter===Wu||A.minFilter===Sl||A.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,ce[A.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,ce[A.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,ce[A.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,le[A.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,le[A.minFilter]),A.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,k[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ci||A.minFilter!==Sl&&A.minFilter!==us||A.type===nr&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function Pe(D,A){let ee=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",U));const ge=A.source;let xe=v.get(ge);xe===void 0&&(xe={},v.set(ge,xe));const me=de(A);if(me!==D.__cacheKey){xe[me]===void 0&&(xe[me]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,ee=!0),xe[me].usedTimes++;const Ge=xe[D.__cacheKey];Ge!==void 0&&(xe[D.__cacheKey].usedTimes--,Ge.usedTimes===0&&P(A)),D.__cacheKey=me,D.__webglTexture=xe[me].texture}return ee}function Z(D,A,ee){let ge=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ge=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ge=r.TEXTURE_3D);const xe=Pe(D,A),me=A.source;t.bindTexture(ge,D.__webglTexture,r.TEXTURE0+ee);const Ge=s.get(me);if(me.version!==Ge.__version||xe===!0){t.activeTexture(r.TEXTURE0+ee);const Ne=Rt.getPrimaries(Rt.workingColorSpace),Fe=A.colorSpace===Fr?null:Rt.getPrimaries(A.colorSpace),ft=A.colorSpace===Fr||Ne===Fe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Ee=b(A.image,!1,o.maxTextureSize);Ee=At(A,Ee);const Ue=l.convert(A.format,A.colorSpace),Ye=l.convert(A.type);let et=N(A.internalFormat,Ue,Ye,A.colorSpace,A.isVideoTexture);re(ge,A);let Be;const ht=A.mipmaps,it=A.isVideoTexture!==!0,xt=Ge.__version===void 0||xe===!0,j=me.dataReady,Ce=X(A,Ee);if(A.isDepthTexture)et=R(A.format===fa,A.type),xt&&(it?t.texStorage2D(r.TEXTURE_2D,1,et,Ee.width,Ee.height):t.texImage2D(r.TEXTURE_2D,0,et,Ee.width,Ee.height,0,Ue,Ye,null));else if(A.isDataTexture)if(ht.length>0){it&&xt&&t.texStorage2D(r.TEXTURE_2D,Ce,et,ht[0].width,ht[0].height);for(let oe=0,he=ht.length;oe<he;oe++)Be=ht[oe],it?j&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,Be.width,Be.height,Ue,Ye,Be.data):t.texImage2D(r.TEXTURE_2D,oe,et,Be.width,Be.height,0,Ue,Ye,Be.data);A.generateMipmaps=!1}else it?(xt&&t.texStorage2D(r.TEXTURE_2D,Ce,et,Ee.width,Ee.height),j&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Ue,Ye,Ee.data)):t.texImage2D(r.TEXTURE_2D,0,et,Ee.width,Ee.height,0,Ue,Ye,Ee.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){it&&xt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ce,et,ht[0].width,ht[0].height,Ee.depth);for(let oe=0,he=ht.length;oe<he;oe++)if(Be=ht[oe],A.format!==Ai)if(Ue!==null)if(it){if(j)if(A.layerUpdates.size>0){const Re=gg(Be.width,Be.height,A.format,A.type);for(const De of A.layerUpdates){const st=Be.data.subarray(De*Re/Be.data.BYTES_PER_ELEMENT,(De+1)*Re/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,De,Be.width,Be.height,1,Ue,st)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,Be.width,Be.height,Ee.depth,Ue,Be.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,oe,et,Be.width,Be.height,Ee.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?j&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,Be.width,Be.height,Ee.depth,Ue,Ye,Be.data):t.texImage3D(r.TEXTURE_2D_ARRAY,oe,et,Be.width,Be.height,Ee.depth,0,Ue,Ye,Be.data)}else{it&&xt&&t.texStorage2D(r.TEXTURE_2D,Ce,et,ht[0].width,ht[0].height);for(let oe=0,he=ht.length;oe<he;oe++)Be=ht[oe],A.format!==Ai?Ue!==null?it?j&&t.compressedTexSubImage2D(r.TEXTURE_2D,oe,0,0,Be.width,Be.height,Ue,Be.data):t.compressedTexImage2D(r.TEXTURE_2D,oe,et,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?j&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,Be.width,Be.height,Ue,Ye,Be.data):t.texImage2D(r.TEXTURE_2D,oe,et,Be.width,Be.height,0,Ue,Ye,Be.data)}else if(A.isDataArrayTexture)if(it){if(xt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ce,et,Ee.width,Ee.height,Ee.depth),j)if(A.layerUpdates.size>0){const oe=gg(Ee.width,Ee.height,A.format,A.type);for(const he of A.layerUpdates){const Re=Ee.data.subarray(he*oe/Ee.data.BYTES_PER_ELEMENT,(he+1)*oe/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,he,Ee.width,Ee.height,1,Ue,Ye,Re)}A.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ue,Ye,Ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,et,Ee.width,Ee.height,Ee.depth,0,Ue,Ye,Ee.data);else if(A.isData3DTexture)it?(xt&&t.texStorage3D(r.TEXTURE_3D,Ce,et,Ee.width,Ee.height,Ee.depth),j&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ue,Ye,Ee.data)):t.texImage3D(r.TEXTURE_3D,0,et,Ee.width,Ee.height,Ee.depth,0,Ue,Ye,Ee.data);else if(A.isFramebufferTexture){if(xt)if(it)t.texStorage2D(r.TEXTURE_2D,Ce,et,Ee.width,Ee.height);else{let oe=Ee.width,he=Ee.height;for(let Re=0;Re<Ce;Re++)t.texImage2D(r.TEXTURE_2D,Re,et,oe,he,0,Ue,Ye,null),oe>>=1,he>>=1}}else if(ht.length>0){if(it&&xt){const oe=Ze(ht[0]);t.texStorage2D(r.TEXTURE_2D,Ce,et,oe.width,oe.height)}for(let oe=0,he=ht.length;oe<he;oe++)Be=ht[oe],it?j&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,Ue,Ye,Be):t.texImage2D(r.TEXTURE_2D,oe,et,Ue,Ye,Be);A.generateMipmaps=!1}else if(it){if(xt){const oe=Ze(Ee);t.texStorage2D(r.TEXTURE_2D,Ce,et,oe.width,oe.height)}j&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ue,Ye,Ee)}else t.texImage2D(r.TEXTURE_2D,0,et,Ue,Ye,Ee);y(A)&&_(ge),Ge.__version=me.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function pe(D,A,ee){if(A.image.length!==6)return;const ge=Pe(D,A),xe=A.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+ee);const me=s.get(xe);if(xe.version!==me.__version||ge===!0){t.activeTexture(r.TEXTURE0+ee);const Ge=Rt.getPrimaries(Rt.workingColorSpace),Ne=A.colorSpace===Fr?null:Rt.getPrimaries(A.colorSpace),Fe=A.colorSpace===Fr||Ge===Ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const ft=A.isCompressedTexture||A.image[0].isCompressedTexture,Ee=A.image[0]&&A.image[0].isDataTexture,Ue=[];for(let he=0;he<6;he++)!ft&&!Ee?Ue[he]=b(A.image[he],!0,o.maxCubemapSize):Ue[he]=Ee?A.image[he].image:A.image[he],Ue[he]=At(A,Ue[he]);const Ye=Ue[0],et=l.convert(A.format,A.colorSpace),Be=l.convert(A.type),ht=N(A.internalFormat,et,Be,A.colorSpace),it=A.isVideoTexture!==!0,xt=me.__version===void 0||ge===!0,j=xe.dataReady;let Ce=X(A,Ye);re(r.TEXTURE_CUBE_MAP,A);let oe;if(ft){it&&xt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ce,ht,Ye.width,Ye.height);for(let he=0;he<6;he++){oe=Ue[he].mipmaps;for(let Re=0;Re<oe.length;Re++){const De=oe[Re];A.format!==Ai?et!==null?it?j&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re,0,0,De.width,De.height,et,De.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re,ht,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re,0,0,De.width,De.height,et,Be,De.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re,ht,De.width,De.height,0,et,Be,De.data)}}}else{if(oe=A.mipmaps,it&&xt){oe.length>0&&Ce++;const he=Ze(Ue[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ce,ht,he.width,he.height)}for(let he=0;he<6;he++)if(Ee){it?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ue[he].width,Ue[he].height,et,Be,Ue[he].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ht,Ue[he].width,Ue[he].height,0,et,Be,Ue[he].data);for(let Re=0;Re<oe.length;Re++){const st=oe[Re].image[he].image;it?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re+1,0,0,st.width,st.height,et,Be,st.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re+1,ht,st.width,st.height,0,et,Be,st.data)}}else{it?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,et,Be,Ue[he]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ht,et,Be,Ue[he]);for(let Re=0;Re<oe.length;Re++){const De=oe[Re];it?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re+1,0,0,et,Be,De.image[he]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re+1,ht,et,Be,De.image[he])}}}y(A)&&_(r.TEXTURE_CUBE_MAP),me.__version=xe.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Me(D,A,ee,ge,xe,me){const Ge=l.convert(ee.format,ee.colorSpace),Ne=l.convert(ee.type),Fe=N(ee.internalFormat,Ge,Ne,ee.colorSpace),ft=s.get(A),Ee=s.get(ee);if(Ee.__renderTarget=A,!ft.__hasExternalTextures){const Ue=Math.max(1,A.width>>me),Ye=Math.max(1,A.height>>me);xe===r.TEXTURE_3D||xe===r.TEXTURE_2D_ARRAY?t.texImage3D(xe,me,Fe,Ue,Ye,A.depth,0,Ge,Ne,null):t.texImage2D(xe,me,Fe,Ue,Ye,0,Ge,Ne,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),lt(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ge,xe,Ee.__webglTexture,0,ut(A)):(xe===r.TEXTURE_2D||xe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ge,xe,Ee.__webglTexture,me),t.bindFramebuffer(r.FRAMEBUFFER,null)}function _e(D,A,ee){if(r.bindRenderbuffer(r.RENDERBUFFER,D),A.depthBuffer){const ge=A.depthTexture,xe=ge&&ge.isDepthTexture?ge.type:null,me=R(A.stencilBuffer,xe),Ge=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ne=ut(A);lt(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ne,me,A.width,A.height):ee?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ne,me,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,me,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ge,r.RENDERBUFFER,D)}else{const ge=A.textures;for(let xe=0;xe<ge.length;xe++){const me=ge[xe],Ge=l.convert(me.format,me.colorSpace),Ne=l.convert(me.type),Fe=N(me.internalFormat,Ge,Ne,me.colorSpace),ft=ut(A);ee&&lt(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ft,Fe,A.width,A.height):lt(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ft,Fe,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Fe,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ne(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ge=s.get(A.depthTexture);ge.__renderTarget=A,(!ge.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ue(A.depthTexture,0);const xe=ge.__webglTexture,me=ut(A);if(A.depthTexture.format===sa)lt(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,xe,0,me):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,xe,0);else if(A.depthTexture.format===fa)lt(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,xe,0,me):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function ve(D){const A=s.get(D),ee=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const ge=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ge){const xe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ge.removeEventListener("dispose",xe)};ge.addEventListener("dispose",xe),A.__depthDisposeCallback=xe}A.__boundDepthTexture=ge}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");ne(A.__webglFramebuffer,D)}else if(ee){A.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[ge]),A.__webglDepthbuffer[ge]===void 0)A.__webglDepthbuffer[ge]=r.createRenderbuffer(),_e(A.__webglDepthbuffer[ge],D,!1);else{const xe=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer[ge];r.bindRenderbuffer(r.RENDERBUFFER,me),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,me)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),_e(A.__webglDepthbuffer,D,!1);else{const ge=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,xe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,xe)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ie(D,A,ee){const ge=s.get(D);A!==void 0&&Me(ge.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ee!==void 0&&ve(D)}function Je(D){const A=D.texture,ee=s.get(D),ge=s.get(A);D.addEventListener("dispose",I);const xe=D.textures,me=D.isWebGLCubeRenderTarget===!0,Ge=xe.length>1;if(Ge||(ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture()),ge.__version=A.version,u.memory.textures++),me){ee.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer[Ne]=[];for(let Fe=0;Fe<A.mipmaps.length;Fe++)ee.__webglFramebuffer[Ne][Fe]=r.createFramebuffer()}else ee.__webglFramebuffer[Ne]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Ne=0;Ne<A.mipmaps.length;Ne++)ee.__webglFramebuffer[Ne]=r.createFramebuffer()}else ee.__webglFramebuffer=r.createFramebuffer();if(Ge)for(let Ne=0,Fe=xe.length;Ne<Fe;Ne++){const ft=s.get(xe[Ne]);ft.__webglTexture===void 0&&(ft.__webglTexture=r.createTexture(),u.memory.textures++)}if(D.samples>0&&lt(D)===!1){ee.__webglMultisampledFramebuffer=r.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Ne=0;Ne<xe.length;Ne++){const Fe=xe[Ne];ee.__webglColorRenderbuffer[Ne]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ee.__webglColorRenderbuffer[Ne]);const ft=l.convert(Fe.format,Fe.colorSpace),Ee=l.convert(Fe.type),Ue=N(Fe.internalFormat,ft,Ee,Fe.colorSpace,D.isXRRenderTarget===!0),Ye=ut(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ye,Ue,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.RENDERBUFFER,ee.__webglColorRenderbuffer[Ne])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(ee.__webglDepthRenderbuffer=r.createRenderbuffer(),_e(ee.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(me){t.bindTexture(r.TEXTURE_CUBE_MAP,ge.__webglTexture),re(r.TEXTURE_CUBE_MAP,A);for(let Ne=0;Ne<6;Ne++)if(A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)Me(ee.__webglFramebuffer[Ne][Fe],D,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Fe);else Me(ee.__webglFramebuffer[Ne],D,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);y(A)&&_(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Ne=0,Fe=xe.length;Ne<Fe;Ne++){const ft=xe[Ne],Ee=s.get(ft);t.bindTexture(r.TEXTURE_2D,Ee.__webglTexture),re(r.TEXTURE_2D,ft),Me(ee.__webglFramebuffer,D,ft,r.COLOR_ATTACHMENT0+Ne,r.TEXTURE_2D,0),y(ft)&&_(r.TEXTURE_2D)}t.unbindTexture()}else{let Ne=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ne=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ne,ge.__webglTexture),re(Ne,A),A.mipmaps&&A.mipmaps.length>0)for(let Fe=0;Fe<A.mipmaps.length;Fe++)Me(ee.__webglFramebuffer[Fe],D,A,r.COLOR_ATTACHMENT0,Ne,Fe);else Me(ee.__webglFramebuffer,D,A,r.COLOR_ATTACHMENT0,Ne,0);y(A)&&_(Ne),t.unbindTexture()}D.depthBuffer&&ve(D)}function rt(D){const A=D.textures;for(let ee=0,ge=A.length;ee<ge;ee++){const xe=A[ee];if(y(xe)){const me=L(D),Ge=s.get(xe).__webglTexture;t.bindTexture(me,Ge),_(me),t.unbindTexture()}}}const Tt=[],W=[];function Vt(D){if(D.samples>0){if(lt(D)===!1){const A=D.textures,ee=D.width,ge=D.height;let xe=r.COLOR_BUFFER_BIT;const me=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ge=s.get(D),Ne=A.length>1;if(Ne)for(let Fe=0;Fe<A.length;Fe++)t.bindFramebuffer(r.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Fe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Fe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Fe=0;Fe<A.length;Fe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(xe|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(xe|=r.STENCIL_BUFFER_BIT)),Ne){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ge.__webglColorRenderbuffer[Fe]);const ft=s.get(A[Fe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ft,0)}r.blitFramebuffer(0,0,ee,ge,0,0,ee,ge,xe,r.NEAREST),h===!0&&(Tt.length=0,W.length=0,Tt.push(r.COLOR_ATTACHMENT0+Fe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Tt.push(me),W.push(me),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,W)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ne)for(let Fe=0;Fe<A.length;Fe++){t.bindFramebuffer(r.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Fe,r.RENDERBUFFER,Ge.__webglColorRenderbuffer[Fe]);const ft=s.get(A[Fe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Fe,r.TEXTURE_2D,ft,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&h){const A=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function ut(D){return Math.min(o.maxSamples,D.samples)}function lt(D){const A=s.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function $e(D){const A=u.render.frame;x.get(D)!==A&&(x.set(D,A),D.update())}function At(D,A){const ee=D.colorSpace,ge=D.format,xe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ee!==pa&&ee!==Fr&&(Rt.getTransfer(ee)===Ut?(ge!==Ai||xe!==ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),A}function Ze(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(m.width=D.naturalWidth||D.width,m.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(m.width=D.displayWidth,m.height=D.displayHeight):(m.width=D.width,m.height=D.height),m}this.allocateTextureUnit=q,this.resetTextureUnits=te,this.setTexture2D=ue,this.setTexture2DArray=se,this.setTexture3D=fe,this.setTextureCube=z,this.rebindTextures=Ie,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=lt}function ow(r,e){function t(s,o=Fr){let l;const u=Rt.getTransfer(o);if(s===ar)return r.UNSIGNED_BYTE;if(s===Ef)return r.UNSIGNED_SHORT_4_4_4_4;if(s===wf)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Zg)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===qg)return r.BYTE;if(s===Kg)return r.SHORT;if(s===uo)return r.UNSIGNED_SHORT;if(s===Mf)return r.INT;if(s===ds)return r.UNSIGNED_INT;if(s===nr)return r.FLOAT;if(s===ho)return r.HALF_FLOAT;if(s===Qg)return r.ALPHA;if(s===Jg)return r.RGB;if(s===Ai)return r.RGBA;if(s===e0)return r.LUMINANCE;if(s===t0)return r.LUMINANCE_ALPHA;if(s===sa)return r.DEPTH_COMPONENT;if(s===fa)return r.DEPTH_STENCIL;if(s===n0)return r.RED;if(s===Tf)return r.RED_INTEGER;if(s===i0)return r.RG;if(s===bf)return r.RG_INTEGER;if(s===Af)return r.RGBA_INTEGER;if(s===Gl||s===jl||s===Wl||s===Xl)if(u===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===Gl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Wl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Xl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===Gl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===jl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Wl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Xl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===kd||s===Bd||s===Od||s===zd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===kd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Bd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Od)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===zd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Hd||s===Vd||s===Gd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===Hd||s===Vd)return u===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===Gd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===jd||s===Wd||s===Xd||s===Yd||s===$d||s===qd||s===Kd||s===Zd||s===Qd||s===Jd||s===ef||s===tf||s===nf||s===rf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===jd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Wd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Xd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Yd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===$d)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===qd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Kd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Zd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Qd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Jd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===ef)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===tf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===nf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===rf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Yl||s===sf||s===af)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===Yl)return u===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===sf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===af)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===r0||s===of||s===lf||s===cf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===Yl)return l.COMPRESSED_RED_RGTC1_EXT;if(s===of)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===lf)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===cf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===da?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}class lw extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class li extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cw={type:"move"};class vd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,u=null;const d=this._targetRay,h=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const b of e.hand.values()){const y=t.getJointPose(b,s),_=this._getHandJoint(m,b);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const x=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=x.position.distanceTo(g.position),M=.02,w=.005;m.inputState.pinching&&v>M+w?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=M-w&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(cw)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new li;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const uw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dw=`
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

}`;class fw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,s){if(this.texture===null){const o=new Hn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=s.depthNear||t.depthFar!=s.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new Or({vertexShader:uw,fragmentShader:dw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new rc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hw extends ps{constructor(e,t){super();const s=this;let o=null,l=1,u=null,d="local-floor",h=1,m=null,x=null,g=null,v=null,M=null,w=null;const b=new fw,y=t.getContextAttributes();let _=null,L=null;const N=[],R=[],X=new dt;let U=null;const I=new ui;I.viewport=new qt;const H=new ui;H.viewport=new qt;const P=[I,H],C=new lw;let O=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pe=N[Z];return pe===void 0&&(pe=new vd,N[Z]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Z){let pe=N[Z];return pe===void 0&&(pe=new vd,N[Z]=pe),pe.getGripSpace()},this.getHand=function(Z){let pe=N[Z];return pe===void 0&&(pe=new vd,N[Z]=pe),pe.getHandSpace()};function q(Z){const pe=R.indexOf(Z.inputSource);if(pe===-1)return;const Me=N[pe];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,m||u),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function de(){o.removeEventListener("select",q),o.removeEventListener("selectstart",q),o.removeEventListener("selectend",q),o.removeEventListener("squeeze",q),o.removeEventListener("squeezestart",q),o.removeEventListener("squeezeend",q),o.removeEventListener("end",de),o.removeEventListener("inputsourceschange",ue);for(let Z=0;Z<N.length;Z++){const pe=R[Z];pe!==null&&(R[Z]=null,N[Z].disconnect(pe))}O=null,te=null,b.reset(),e.setRenderTarget(_),M=null,v=null,g=null,o=null,L=null,Pe.stop(),s.isPresenting=!1,e.setPixelRatio(U),e.setSize(X.width,X.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){l=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){d=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(Z){m=Z},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return g},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(Z){if(o=Z,o!==null){if(_=e.getRenderTarget(),o.addEventListener("select",q),o.addEventListener("selectstart",q),o.addEventListener("selectend",q),o.addEventListener("squeeze",q),o.addEventListener("squeezestart",q),o.addEventListener("squeezeend",q),o.addEventListener("end",de),o.addEventListener("inputsourceschange",ue),y.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(X),o.renderState.layers===void 0){const pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,pe),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new fs(M.framebufferWidth,M.framebufferHeight,{format:Ai,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let pe=null,Me=null,_e=null;y.depth&&(_e=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=y.stencil?fa:sa,Me=y.stencil?da:ds);const ne={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:l};g=new XRWebGLBinding(o,t),v=g.createProjectionLayer(ne),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new fs(v.textureWidth,v.textureHeight,{format:Ai,type:ar,depthTexture:new _0(v.textureWidth,v.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(h),m=null,u=await o.requestReferenceSpace(d),Pe.setContext(o),Pe.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ue(Z){for(let pe=0;pe<Z.removed.length;pe++){const Me=Z.removed[pe],_e=R.indexOf(Me);_e>=0&&(R[_e]=null,N[_e].disconnect(Me))}for(let pe=0;pe<Z.added.length;pe++){const Me=Z.added[pe];let _e=R.indexOf(Me);if(_e===-1){for(let ve=0;ve<N.length;ve++)if(ve>=R.length){R.push(Me),_e=ve;break}else if(R[ve]===null){R[ve]=Me,_e=ve;break}if(_e===-1)break}const ne=N[_e];ne&&ne.connect(Me)}}const se=new Q,fe=new Q;function z(Z,pe,Me){se.setFromMatrixPosition(pe.matrixWorld),fe.setFromMatrixPosition(Me.matrixWorld);const _e=se.distanceTo(fe),ne=pe.projectionMatrix.elements,ve=Me.projectionMatrix.elements,Ie=ne[14]/(ne[10]-1),Je=ne[14]/(ne[10]+1),rt=(ne[9]+1)/ne[5],Tt=(ne[9]-1)/ne[5],W=(ne[8]-1)/ne[0],Vt=(ve[8]+1)/ve[0],ut=Ie*W,lt=Ie*Vt,$e=_e/(-W+Vt),At=$e*-W;if(pe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(At),Z.translateZ($e),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ne[10]===-1)Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Ze=Ie+$e,D=Je+$e,A=ut-At,ee=lt+(_e-At),ge=rt*Je/D*Ze,xe=Tt*Je/D*Ze;Z.projectionMatrix.makePerspective(A,ee,ge,xe,Ze,D),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ce(Z,pe){pe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(o===null)return;let pe=Z.near,Me=Z.far;b.texture!==null&&(b.depthNear>0&&(pe=b.depthNear),b.depthFar>0&&(Me=b.depthFar)),C.near=H.near=I.near=pe,C.far=H.far=I.far=Me,(O!==C.near||te!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,te=C.far),I.layers.mask=Z.layers.mask|2,H.layers.mask=Z.layers.mask|4,C.layers.mask=I.layers.mask|H.layers.mask;const _e=Z.parent,ne=C.cameras;ce(C,_e);for(let ve=0;ve<ne.length;ve++)ce(ne[ve],_e);ne.length===2?z(C,I,H):C.projectionMatrix.copy(I.projectionMatrix),le(Z,C,_e)};function le(Z,pe,Me){Me===null?Z.matrix.copy(pe.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=uf*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(v===null&&M===null))return h},this.setFoveation=function(Z){h=Z,v!==null&&(v.fixedFoveation=Z),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Z)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(C)};let k=null;function re(Z,pe){if(x=pe.getViewerPose(m||u),w=pe,x!==null){const Me=x.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let _e=!1;Me.length!==C.cameras.length&&(C.cameras.length=0,_e=!0);for(let ve=0;ve<Me.length;ve++){const Ie=Me[ve];let Je=null;if(M!==null)Je=M.getViewport(Ie);else{const Tt=g.getViewSubImage(v,Ie);Je=Tt.viewport,ve===0&&(e.setRenderTargetTextures(L,Tt.colorTexture,v.ignoreDepthValues?void 0:Tt.depthStencilTexture),e.setRenderTarget(L))}let rt=P[ve];rt===void 0&&(rt=new ui,rt.layers.enable(ve),rt.viewport=new qt,P[ve]=rt),rt.matrix.fromArray(Ie.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Ie.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Je.x,Je.y,Je.width,Je.height),ve===0&&(C.matrix.copy(rt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),_e===!0&&C.cameras.push(rt)}const ne=o.enabledFeatures;if(ne&&ne.includes("depth-sensing")){const ve=g.getDepthInformation(Me[0]);ve&&ve.isValid&&ve.texture&&b.init(e,ve,o.renderState)}}for(let Me=0;Me<N.length;Me++){const _e=R[Me],ne=N[Me];_e!==null&&ne!==void 0&&ne.update(_e,pe,m||u)}k&&k(Z,pe),pe.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:pe}),w=null}const Pe=new g0;Pe.setAnimationLoop(re),this.setAnimationLoop=function(Z){k=Z},this.dispose=function(){}}}const rs=new Bi,pw=new Xt;function mw(r,e){function t(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function s(y,_){_.color.getRGB(y.fogColor.value,h0(r)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function o(y,_,L,N,R){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(y,_):_.isMeshToonMaterial?(l(y,_),g(y,_)):_.isMeshPhongMaterial?(l(y,_),x(y,_)):_.isMeshStandardMaterial?(l(y,_),v(y,_),_.isMeshPhysicalMaterial&&M(y,_,R)):_.isMeshMatcapMaterial?(l(y,_),w(y,_)):_.isMeshDepthMaterial?l(y,_):_.isMeshDistanceMaterial?(l(y,_),b(y,_)):_.isMeshNormalMaterial?l(y,_):_.isLineBasicMaterial?(u(y,_),_.isLineDashedMaterial&&d(y,_)):_.isPointsMaterial?h(y,_,L,N):_.isSpriteMaterial?m(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,t(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===zn&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,t(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===zn&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,t(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,t(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const L=e.get(_),N=L.envMap,R=L.envMapRotation;N&&(y.envMap.value=N,rs.copy(R),rs.x*=-1,rs.y*=-1,rs.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),y.envMapRotation.value.setFromMatrix4(pw.makeRotationFromEuler(rs)),y.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,y.aoMapTransform))}function u(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform))}function d(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function h(y,_,L,N){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*L,y.scale.value=N*.5,_.map&&(y.map.value=_.map,t(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function m(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function x(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function g(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function v(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function M(y,_,L){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===zn&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,_){_.matcap&&(y.matcap.value=_.matcap)}function b(y,_){const L=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function gw(r,e,t,s){let o={},l={},u=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,N){const R=N.program;s.uniformBlockBinding(L,R)}function m(L,N){let R=o[L.id];R===void 0&&(w(L),R=x(L),o[L.id]=R,L.addEventListener("dispose",y));const X=N.program;s.updateUBOMapping(L,X);const U=e.render.frame;l[L.id]!==U&&(v(L),l[L.id]=U)}function x(L){const N=g();L.__bindingPointIndex=N;const R=r.createBuffer(),X=L.__size,U=L.usage;return r.bindBuffer(r.UNIFORM_BUFFER,R),r.bufferData(r.UNIFORM_BUFFER,X,U),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,N,R),R}function g(){for(let L=0;L<d;L++)if(u.indexOf(L)===-1)return u.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(L){const N=o[L.id],R=L.uniforms,X=L.__cache;r.bindBuffer(r.UNIFORM_BUFFER,N);for(let U=0,I=R.length;U<I;U++){const H=Array.isArray(R[U])?R[U]:[R[U]];for(let P=0,C=H.length;P<C;P++){const O=H[P];if(M(O,U,P,X)===!0){const te=O.__offset,q=Array.isArray(O.value)?O.value:[O.value];let de=0;for(let ue=0;ue<q.length;ue++){const se=q[ue],fe=b(se);typeof se=="number"||typeof se=="boolean"?(O.__data[0]=se,r.bufferSubData(r.UNIFORM_BUFFER,te+de,O.__data)):se.isMatrix3?(O.__data[0]=se.elements[0],O.__data[1]=se.elements[1],O.__data[2]=se.elements[2],O.__data[3]=0,O.__data[4]=se.elements[3],O.__data[5]=se.elements[4],O.__data[6]=se.elements[5],O.__data[7]=0,O.__data[8]=se.elements[6],O.__data[9]=se.elements[7],O.__data[10]=se.elements[8],O.__data[11]=0):(se.toArray(O.__data,de),de+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,te,O.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function M(L,N,R,X){const U=L.value,I=N+"_"+R;if(X[I]===void 0)return typeof U=="number"||typeof U=="boolean"?X[I]=U:X[I]=U.clone(),!0;{const H=X[I];if(typeof U=="number"||typeof U=="boolean"){if(H!==U)return X[I]=U,!0}else if(H.equals(U)===!1)return H.copy(U),!0}return!1}function w(L){const N=L.uniforms;let R=0;const X=16;for(let I=0,H=N.length;I<H;I++){const P=Array.isArray(N[I])?N[I]:[N[I]];for(let C=0,O=P.length;C<O;C++){const te=P[C],q=Array.isArray(te.value)?te.value:[te.value];for(let de=0,ue=q.length;de<ue;de++){const se=q[de],fe=b(se),z=R%X,ce=z%fe.boundary,le=z+ce;R+=ce,le!==0&&X-le<fe.storage&&(R+=X-le),te.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=R,R+=fe.storage}}}const U=R%X;return U>0&&(R+=X-U),L.__size=R,L.__cache={},this}function b(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function y(L){const N=L.target;N.removeEventListener("dispose",y);const R=u.indexOf(N.__bindingPointIndex);u.splice(R,1),r.deleteBuffer(o[N.id]),delete o[N.id],delete l[N.id]}function _(){for(const L in o)r.deleteBuffer(o[L]);u=[],o={},l={}}return{bind:h,update:m,dispose:_}}class xw{constructor(e={}){const{canvas:t=sy(),context:s=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=u;const w=new Uint32Array(4),b=new Int32Array(4);let y=null,_=null;const L=[],N=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ci,this.toneMapping=kr,this.toneMappingExposure=1;const R=this;let X=!1,U=0,I=0,H=null,P=-1,C=null;const O=new qt,te=new qt;let q=null;const de=new Et(0);let ue=0,se=t.width,fe=t.height,z=1,ce=null,le=null;const k=new qt(0,0,se,fe),re=new qt(0,0,se,fe);let Pe=!1;const Z=new Nf;let pe=!1,Me=!1;const _e=new Xt,ne=new Xt,ve=new Q,Ie=new qt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function Tt(){return H===null?z:1}let W=s;function Vt(T,B){return t.getContext(T,B)}try{const T={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:x,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sf}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",De,!1),W===null){const B="webgl2";if(W=Vt(B,T),W===null)throw Vt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ut,lt,$e,At,Ze,D,A,ee,ge,xe,me,Ge,Ne,Fe,ft,Ee,Ue,Ye,et,Be,ht,it,xt,j;function Ce(){ut=new MM(W),ut.init(),it=new ow(W,ut),lt=new gM(W,ut,e,it),$e=new rw(W,ut),lt.reverseDepthBuffer&&v&&$e.buffers.depth.setReversed(!0),At=new TM(W),Ze=new GE,D=new aw(W,ut,$e,Ze,lt,it,At),A=new _M(R),ee=new SM(R),ge=new Dy(W),xt=new pM(W,ge),xe=new EM(W,ge,At,xt),me=new AM(W,xe,ge,At),et=new bM(W,lt,D),Ee=new xM(Ze),Ge=new VE(R,A,ee,ut,lt,xt,Ee),Ne=new mw(R,Ze),Fe=new WE,ft=new ZE(ut),Ye=new hM(R,A,ee,$e,me,M,h),Ue=new nw(R,me,lt),j=new gw(W,At,lt,$e),Be=new mM(W,ut,At),ht=new wM(W,ut,At),At.programs=Ge.programs,R.capabilities=lt,R.extensions=ut,R.properties=Ze,R.renderLists=Fe,R.shadowMap=Ue,R.state=$e,R.info=At}Ce();const oe=new hw(R,W);this.xr=oe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const T=ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(se,fe,!1))},this.getSize=function(T){return T.set(se,fe)},this.setSize=function(T,B,Y=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}se=T,fe=B,t.width=Math.floor(T*z),t.height=Math.floor(B*z),Y===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(se*z,fe*z).floor()},this.setDrawingBufferSize=function(T,B,Y){se=T,fe=B,z=Y,t.width=Math.floor(T*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(O)},this.getViewport=function(T){return T.copy(k)},this.setViewport=function(T,B,Y,ie){T.isVector4?k.set(T.x,T.y,T.z,T.w):k.set(T,B,Y,ie),$e.viewport(O.copy(k).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,B,Y,ie){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,B,Y,ie),$e.scissor(te.copy(re).multiplyScalar(z).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(T){$e.setScissorTest(Pe=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){le=T},this.getClearColor=function(T){return T.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(T=!0,B=!0,Y=!0){let ie=0;if(T){let $=!1;if(H!==null){const Te=H.texture.format;$=Te===Af||Te===bf||Te===Tf}if($){const Te=H.texture.type,we=Te===ar||Te===ds||Te===uo||Te===da||Te===Ef||Te===wf,je=Ye.getClearColor(),ze=Ye.getClearAlpha(),at=je.r,ct=je.g,qe=je.b;we?(w[0]=at,w[1]=ct,w[2]=qe,w[3]=ze,W.clearBufferuiv(W.COLOR,0,w)):(b[0]=at,b[1]=ct,b[2]=qe,b[3]=ze,W.clearBufferiv(W.COLOR,0,b))}else ie|=W.COLOR_BUFFER_BIT}B&&(ie|=W.DEPTH_BUFFER_BIT),Y&&(ie|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Fe.dispose(),ft.dispose(),Ze.dispose(),A.dispose(),ee.dispose(),me.dispose(),xt.dispose(),j.dispose(),Ge.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Oi),oe.removeEventListener("sessionend",di),Kn.stop()};function he(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;const T=At.autoReset,B=Ue.enabled,Y=Ue.autoUpdate,ie=Ue.needsUpdate,$=Ue.type;Ce(),At.autoReset=T,Ue.enabled=B,Ue.autoUpdate=Y,Ue.needsUpdate=ie,Ue.type=$}function De(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function st(T){const B=T.target;B.removeEventListener("dispose",st),Lt(B)}function Lt(T){Yt(T),Ze.remove(T)}function Yt(T){const B=Ze.get(T).programs;B!==void 0&&(B.forEach(function(Y){Ge.releaseProgram(Y)}),T.isShaderMaterial&&Ge.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Y,ie,$,Te){B===null&&(B=Je);const we=$.isMesh&&$.matrixWorld.determinant()<0,je=xs(T,B,Y,ie,$);$e.setMaterial(ie,we);let ze=Y.index,at=1;if(ie.wireframe===!0){if(ze=xe.getWireframeAttribute(Y),ze===void 0)return;at=2}const ct=Y.drawRange,qe=Y.attributes.position;let wt=ct.start*at,Dt=(ct.start+ct.count)*at;Te!==null&&(wt=Math.max(wt,Te.start*at),Dt=Math.min(Dt,(Te.start+Te.count)*at)),ze!==null?(wt=Math.max(wt,0),Dt=Math.min(Dt,ze.count)):qe!=null&&(wt=Math.max(wt,0),Dt=Math.min(Dt,qe.count));const St=Dt-wt;if(St<0||St===1/0)return;xt.setup($,ie,je,Y,ze);let xn,pt=Be;if(ze!==null&&(xn=ge.get(ze),pt=ht,pt.setIndex(xn)),$.isMesh)ie.wireframe===!0?($e.setLineWidth(ie.wireframeLinewidth*Tt()),pt.setMode(W.LINES)):pt.setMode(W.TRIANGLES);else if($.isLine){let Qe=ie.linewidth;Qe===void 0&&(Qe=1),$e.setLineWidth(Qe*Tt()),$.isLineSegments?pt.setMode(W.LINES):$.isLineLoop?pt.setMode(W.LINE_LOOP):pt.setMode(W.LINE_STRIP)}else $.isPoints?pt.setMode(W.POINTS):$.isSprite&&pt.setMode(W.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)pt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))pt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Qe=$._multiDrawStarts,pi=$._multiDrawCounts,Pt=$._multiDrawCount,_n=ze?ge.get(ze).bytesPerElement:1,mi=Ze.get(ie).currentProgram.getUniforms();for(let tn=0;tn<Pt;tn++)mi.setValue(W,"_gl_DrawID",tn),pt.render(Qe[tn]/_n,pi[tn])}else if($.isInstancedMesh)pt.renderInstances(wt,St,$.count);else if(Y.isInstancedBufferGeometry){const Qe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,pi=Math.min(Y.instanceCount,Qe);pt.renderInstances(wt,St,pi)}else pt.render(wt,St)};function _t(T,B,Y){T.transparent===!0&&T.side===tr&&T.forceSinglePass===!1?(T.side=zn,T.needsUpdate=!0,lr(T,B,Y),T.side=sr,T.needsUpdate=!0,lr(T,B,Y),T.side=tr):lr(T,B,Y)}this.compile=function(T,B,Y=null){Y===null&&(Y=T),_=ft.get(Y),_.init(B),N.push(_),Y.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),T!==Y&&T.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),_.setupLights();const ie=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Te=$.material;if(Te)if(Array.isArray(Te))for(let we=0;we<Te.length;we++){const je=Te[we];_t(je,Y,$),ie.add(je)}else _t(Te,Y,$),ie.add(Te)}),N.pop(),_=null,ie},this.compileAsync=function(T,B,Y=null){const ie=this.compile(T,B,Y);return new Promise($=>{function Te(){if(ie.forEach(function(we){Ze.get(we).currentProgram.isReady()&&ie.delete(we)}),ie.size===0){$(T);return}setTimeout(Te,10)}ut.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Kt=null;function ln(T){Kt&&Kt(T)}function Oi(){Kn.stop()}function di(){Kn.start()}const Kn=new g0;Kn.setAnimationLoop(ln),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(T){Kt=T,oe.setAnimationLoop(T),T===null?Kn.stop():Kn.start()},oe.addEventListener("sessionstart",Oi),oe.addEventListener("sessionend",di),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(B),B=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,B,H),_=ft.get(T,N.length),_.init(B),N.push(_),ne.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(ne),Me=this.localClippingEnabled,pe=Ee.init(this.clippingPlanes,Me),y=Fe.get(T,L.length),y.init(),L.push(y),oe.enabled===!0&&oe.isPresenting===!0){const Te=R.xr.getDepthSensingMesh();Te!==null&&Zn(Te,B,-1/0,R.sortObjects)}Zn(T,B,0,R.sortObjects),y.finish(),R.sortObjects===!0&&y.sort(ce,le),rt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,rt&&Ye.addToRenderList(y,T),this.info.render.frame++,pe===!0&&Ee.beginShadows();const Y=_.state.shadowsArray;Ue.render(Y,T,B),pe===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=y.opaque,$=y.transmissive;if(_.setupLights(),B.isArrayCamera){const Te=B.cameras;if($.length>0)for(let we=0,je=Te.length;we<je;we++){const ze=Te[we];fi(ie,$,T,ze)}rt&&Ye.render(T);for(let we=0,je=Te.length;we<je;we++){const ze=Te[we];Ri(y,T,ze,ze.viewport)}}else $.length>0&&fi(ie,$,T,B),rt&&Ye.render(T),Ri(y,T,B);H!==null&&(D.updateMultisampleRenderTarget(H),D.updateRenderTargetMipmap(H)),T.isScene===!0&&T.onAfterRender(R,T,B),xt.resetDefaultState(),P=-1,C=null,N.pop(),N.length>0?(_=N[N.length-1],pe===!0&&Ee.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,L.pop(),L.length>0?y=L[L.length-1]:y=null};function Zn(T,B,Y,ie){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){ie&&Ie.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ne);const we=me.update(T),je=T.material;je.visible&&y.push(T,we,je,Y,Ie.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){const we=me.update(T),je=T.material;if(ie&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ie.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ie.copy(we.boundingSphere.center)),Ie.applyMatrix4(T.matrixWorld).applyMatrix4(ne)),Array.isArray(je)){const ze=we.groups;for(let at=0,ct=ze.length;at<ct;at++){const qe=ze[at],wt=je[qe.materialIndex];wt&&wt.visible&&y.push(T,we,wt,Y,Ie.z,qe)}}else je.visible&&y.push(T,we,je,Y,Ie.z,null)}}const Te=T.children;for(let we=0,je=Te.length;we<je;we++)Zn(Te[we],B,Y,ie)}function Ri(T,B,Y,ie){const $=T.opaque,Te=T.transmissive,we=T.transparent;_.setupLightsView(Y),pe===!0&&Ee.setGlobalState(R.clippingPlanes,Y),ie&&$e.viewport(O.copy(ie)),$.length>0&&hi($,B,Y),Te.length>0&&hi(Te,B,Y),we.length>0&&hi(we,B,Y),$e.buffers.depth.setTest(!0),$e.buffers.depth.setMask(!0),$e.buffers.color.setMask(!0),$e.setPolygonOffset(!1)}function fi(T,B,Y,ie){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ie.id]===void 0&&(_.state.transmissionRenderTarget[ie.id]=new fs(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?ho:ar,minFilter:us,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));const Te=_.state.transmissionRenderTarget[ie.id],we=ie.viewport||O;Te.setSize(we.z,we.w);const je=R.getRenderTarget();R.setRenderTarget(Te),R.getClearColor(de),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),rt&&Ye.render(Y);const ze=R.toneMapping;R.toneMapping=kr;const at=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),_.setupLightsView(ie),pe===!0&&Ee.setGlobalState(R.clippingPlanes,ie),hi(T,Y,ie),D.updateMultisampleRenderTarget(Te),D.updateRenderTargetMipmap(Te),ut.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let qe=0,wt=B.length;qe<wt;qe++){const Dt=B[qe],St=Dt.object,xn=Dt.geometry,pt=Dt.material,Qe=Dt.group;if(pt.side===tr&&St.layers.test(ie.layers)){const pi=pt.side;pt.side=zn,pt.needsUpdate=!0,ms(St,Y,ie,xn,pt,Qe),pt.side=pi,pt.needsUpdate=!0,ct=!0}}ct===!0&&(D.updateMultisampleRenderTarget(Te),D.updateRenderTargetMipmap(Te))}R.setRenderTarget(je),R.setClearColor(de,ue),at!==void 0&&(ie.viewport=at),R.toneMapping=ze}function hi(T,B,Y){const ie=B.isScene===!0?B.overrideMaterial:null;for(let $=0,Te=T.length;$<Te;$++){const we=T[$],je=we.object,ze=we.geometry,at=ie===null?we.material:ie,ct=we.group;je.layers.test(Y.layers)&&ms(je,B,Y,ze,at,ct)}}function ms(T,B,Y,ie,$,Te){T.onBeforeRender(R,B,Y,ie,$,Te),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(R,B,Y,ie,T,Te),$.transparent===!0&&$.side===tr&&$.forceSinglePass===!1?($.side=zn,$.needsUpdate=!0,R.renderBufferDirect(Y,B,ie,$,T,Te),$.side=sr,$.needsUpdate=!0,R.renderBufferDirect(Y,B,ie,$,T,Te),$.side=tr):R.renderBufferDirect(Y,B,ie,$,T,Te),T.onAfterRender(R,B,Y,ie,$,Te)}function lr(T,B,Y){B.isScene!==!0&&(B=Je);const ie=Ze.get(T),$=_.state.lights,Te=_.state.shadowsArray,we=$.state.version,je=Ge.getParameters(T,$.state,Te,B,Y),ze=Ge.getProgramCacheKey(je);let at=ie.programs;ie.environment=T.isMeshStandardMaterial?B.environment:null,ie.fog=B.fog,ie.envMap=(T.isMeshStandardMaterial?ee:A).get(T.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,at===void 0&&(T.addEventListener("dispose",st),at=new Map,ie.programs=at);let ct=at.get(ze);if(ct!==void 0){if(ie.currentProgram===ct&&ie.lightsStateVersion===we)return Qn(T,je),ct}else je.uniforms=Ge.getUniforms(T),T.onBeforeCompile(je,R),ct=Ge.acquireProgram(je,ze),at.set(ze,ct),ie.uniforms=je.uniforms;const qe=ie.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qe.clippingPlanes=Ee.uniform),Qn(T,je),ie.needsLights=ga(T),ie.lightsStateVersion=we,ie.needsLights&&(qe.ambientLightColor.value=$.state.ambient,qe.lightProbe.value=$.state.probe,qe.directionalLights.value=$.state.directional,qe.directionalLightShadows.value=$.state.directionalShadow,qe.spotLights.value=$.state.spot,qe.spotLightShadows.value=$.state.spotShadow,qe.rectAreaLights.value=$.state.rectArea,qe.ltc_1.value=$.state.rectAreaLTC1,qe.ltc_2.value=$.state.rectAreaLTC2,qe.pointLights.value=$.state.point,qe.pointLightShadows.value=$.state.pointShadow,qe.hemisphereLights.value=$.state.hemi,qe.directionalShadowMap.value=$.state.directionalShadowMap,qe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,qe.spotShadowMap.value=$.state.spotShadowMap,qe.spotLightMatrix.value=$.state.spotLightMatrix,qe.spotLightMap.value=$.state.spotLightMap,qe.pointShadowMap.value=$.state.pointShadowMap,qe.pointShadowMatrix.value=$.state.pointShadowMatrix),ie.currentProgram=ct,ie.uniformsList=null,ct}function gs(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=ql.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Qn(T,B){const Y=Ze.get(T);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function xs(T,B,Y,ie,$){B.isScene!==!0&&(B=Je),D.resetTextureUnits();const Te=B.fog,we=ie.isMeshStandardMaterial?B.environment:null,je=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:pa,ze=(ie.isMeshStandardMaterial?ee:A).get(ie.envMap||we),at=ie.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ct=!!Y.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),qe=!!Y.morphAttributes.position,wt=!!Y.morphAttributes.normal,Dt=!!Y.morphAttributes.color;let St=kr;ie.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(St=R.toneMapping);const xn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pt=xn!==void 0?xn.length:0,Qe=Ze.get(ie),pi=_.state.lights;if(pe===!0&&(Me===!0||T!==C)){const An=T===C&&ie.id===P;Ee.setState(ie,T,An)}let Pt=!1;ie.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==pi.state.version||Qe.outputColorSpace!==je||$.isBatchedMesh&&Qe.batching===!1||!$.isBatchedMesh&&Qe.batching===!0||$.isBatchedMesh&&Qe.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Qe.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Qe.instancing===!1||!$.isInstancedMesh&&Qe.instancing===!0||$.isSkinnedMesh&&Qe.skinning===!1||!$.isSkinnedMesh&&Qe.skinning===!0||$.isInstancedMesh&&Qe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Qe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Qe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Qe.instancingMorph===!1&&$.morphTexture!==null||Qe.envMap!==ze||ie.fog===!0&&Qe.fog!==Te||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Ee.numPlanes||Qe.numIntersection!==Ee.numIntersection)||Qe.vertexAlphas!==at||Qe.vertexTangents!==ct||Qe.morphTargets!==qe||Qe.morphNormals!==wt||Qe.morphColors!==Dt||Qe.toneMapping!==St||Qe.morphTargetsCount!==pt)&&(Pt=!0):(Pt=!0,Qe.__version=ie.version);let _n=Qe.currentProgram;Pt===!0&&(_n=lr(ie,B,$));let mi=!1,tn=!1,Pi=!1;const Bt=_n.getUniforms(),Jn=Qe.uniforms;if($e.useProgram(_n.program)&&(mi=!0,tn=!0,Pi=!0),ie.id!==P&&(P=ie.id,tn=!0),mi||C!==T){$e.buffers.depth.getReversed()?(_e.copy(T.projectionMatrix),oy(_e),ly(_e),Bt.setValue(W,"projectionMatrix",_e)):Bt.setValue(W,"projectionMatrix",T.projectionMatrix),Bt.setValue(W,"viewMatrix",T.matrixWorldInverse);const ei=Bt.map.cameraPosition;ei!==void 0&&ei.setValue(W,ve.setFromMatrixPosition(T.matrixWorld)),lt.logarithmicDepthBuffer&&Bt.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Bt.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),C!==T&&(C=T,tn=!0,Pi=!0)}if($.isSkinnedMesh){Bt.setOptional(W,$,"bindMatrix"),Bt.setOptional(W,$,"bindMatrixInverse");const An=$.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Bt.setValue(W,"boneTexture",An.boneTexture,D))}$.isBatchedMesh&&(Bt.setOptional(W,$,"batchingTexture"),Bt.setValue(W,"batchingTexture",$._matricesTexture,D),Bt.setOptional(W,$,"batchingIdTexture"),Bt.setValue(W,"batchingIdTexture",$._indirectTexture,D),Bt.setOptional(W,$,"batchingColorTexture"),$._colorsTexture!==null&&Bt.setValue(W,"batchingColorTexture",$._colorsTexture,D));const zi=Y.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&et.update($,Y,_n),(tn||Qe.receiveShadow!==$.receiveShadow)&&(Qe.receiveShadow=$.receiveShadow,Bt.setValue(W,"receiveShadow",$.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Jn.envMap.value=ze,Jn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&B.environment!==null&&(Jn.envMapIntensity.value=B.environmentIntensity),tn&&(Bt.setValue(W,"toneMappingExposure",R.toneMappingExposure),Qe.needsLights&&zr(Jn,Pi),Te&&ie.fog===!0&&Ne.refreshFogUniforms(Jn,Te),Ne.refreshMaterialUniforms(Jn,ie,z,fe,_.state.transmissionRenderTarget[T.id]),ql.upload(W,gs(Qe),Jn,D)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ql.upload(W,gs(Qe),Jn,D),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Bt.setValue(W,"center",$.center),Bt.setValue(W,"modelViewMatrix",$.modelViewMatrix),Bt.setValue(W,"normalMatrix",$.normalMatrix),Bt.setValue(W,"modelMatrix",$.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const An=ie.uniformsGroups;for(let ei=0,Nn=An.length;ei<Nn;ei++){const xo=An[ei];j.update(xo,_n),j.bind(xo,_n)}}return _n}function zr(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function ga(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,B,Y){Ze.get(T.texture).__webglTexture=B,Ze.get(T.depthTexture).__webglTexture=Y;const ie=Ze.get(T);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=Y===void 0,ie.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){const Y=Ze.get(T);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Y=0){H=T,U=B,I=Y;let ie=!0,$=null,Te=!1,we=!1;if(T){const ze=Ze.get(T);if(ze.__useDefaultFramebuffer!==void 0)$e.bindFramebuffer(W.FRAMEBUFFER,null),ie=!1;else if(ze.__webglFramebuffer===void 0)D.setupRenderTarget(T);else if(ze.__hasExternalTextures)D.rebindTextures(T,Ze.get(T.texture).__webglTexture,Ze.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const qe=T.depthTexture;if(ze.__boundDepthTexture!==qe){if(qe!==null&&Ze.has(qe)&&(T.width!==qe.image.width||T.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(T)}}const at=T.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(we=!0);const ct=Ze.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ct[B])?$=ct[B][Y]:$=ct[B],Te=!0):T.samples>0&&D.useMultisampledRTT(T)===!1?$=Ze.get(T).__webglMultisampledFramebuffer:Array.isArray(ct)?$=ct[Y]:$=ct,O.copy(T.viewport),te.copy(T.scissor),q=T.scissorTest}else O.copy(k).multiplyScalar(z).floor(),te.copy(re).multiplyScalar(z).floor(),q=Pe;if($e.bindFramebuffer(W.FRAMEBUFFER,$)&&ie&&$e.drawBuffers(T,$),$e.viewport(O),$e.scissor(te),$e.setScissorTest(q),Te){const ze=Ze.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+B,ze.__webglTexture,Y)}else if(we){const ze=Ze.get(T.texture),at=B||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,ze.__webglTexture,Y||0,at)}P=-1},this.readRenderTargetPixels=function(T,B,Y,ie,$,Te,we){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(je=je[we]),je){$e.bindFramebuffer(W.FRAMEBUFFER,je);try{const ze=T.texture,at=ze.format,ct=ze.type;if(!lt.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-ie&&Y>=0&&Y<=T.height-$&&W.readPixels(B,Y,ie,$,it.convert(at),it.convert(ct),Te)}finally{const ze=H!==null?Ze.get(H).__webglFramebuffer:null;$e.bindFramebuffer(W.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(T,B,Y,ie,$,Te,we){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(je=je[we]),je){const ze=T.texture,at=ze.format,ct=ze.type;if(!lt.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-ie&&Y>=0&&Y<=T.height-$){$e.bindFramebuffer(W.FRAMEBUFFER,je);const qe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,qe),W.bufferData(W.PIXEL_PACK_BUFFER,Te.byteLength,W.STREAM_READ),W.readPixels(B,Y,ie,$,it.convert(at),it.convert(ct),0);const wt=H!==null?Ze.get(H).__webglFramebuffer:null;$e.bindFramebuffer(W.FRAMEBUFFER,wt);const Dt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await ay(W,Dt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,qe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Te),W.deleteBuffer(qe),W.deleteSync(Dt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,Y=0){T.isTexture!==!0&&(so("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);const ie=Math.pow(2,-Y),$=Math.floor(T.image.width*ie),Te=Math.floor(T.image.height*ie),we=B!==null?B.x:0,je=B!==null?B.y:0;D.setTexture2D(T,0),W.copyTexSubImage2D(W.TEXTURE_2D,Y,0,0,we,je,$,Te),$e.unbindTexture()},this.copyTextureToTexture=function(T,B,Y=null,ie=null,$=0){T.isTexture!==!0&&(so("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,T=arguments[1],B=arguments[2],$=arguments[3]||0,Y=null);let Te,we,je,ze,at,ct,qe,wt,Dt;const St=T.isCompressedTexture?T.mipmaps[$]:T.image;Y!==null?(Te=Y.max.x-Y.min.x,we=Y.max.y-Y.min.y,je=Y.isBox3?Y.max.z-Y.min.z:1,ze=Y.min.x,at=Y.min.y,ct=Y.isBox3?Y.min.z:0):(Te=St.width,we=St.height,je=St.depth||1,ze=0,at=0,ct=0),ie!==null?(qe=ie.x,wt=ie.y,Dt=ie.z):(qe=0,wt=0,Dt=0);const xn=it.convert(B.format),pt=it.convert(B.type);let Qe;B.isData3DTexture?(D.setTexture3D(B,0),Qe=W.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(D.setTexture2DArray(B,0),Qe=W.TEXTURE_2D_ARRAY):(D.setTexture2D(B,0),Qe=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,B.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,B.unpackAlignment);const pi=W.getParameter(W.UNPACK_ROW_LENGTH),Pt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),_n=W.getParameter(W.UNPACK_SKIP_PIXELS),mi=W.getParameter(W.UNPACK_SKIP_ROWS),tn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,St.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,St.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,ze),W.pixelStorei(W.UNPACK_SKIP_ROWS,at),W.pixelStorei(W.UNPACK_SKIP_IMAGES,ct);const Pi=T.isDataArrayTexture||T.isData3DTexture,Bt=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Jn=Ze.get(T),zi=Ze.get(B),An=Ze.get(Jn.__renderTarget),ei=Ze.get(zi.__renderTarget);$e.bindFramebuffer(W.READ_FRAMEBUFFER,An.__webglFramebuffer),$e.bindFramebuffer(W.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let Nn=0;Nn<je;Nn++)Pi&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ze.get(T).__webglTexture,$,ct+Nn),T.isDepthTexture?(Bt&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ze.get(B).__webglTexture,$,Dt+Nn),W.blitFramebuffer(ze,at,Te,we,qe,wt,Te,we,W.DEPTH_BUFFER_BIT,W.NEAREST)):Bt?W.copyTexSubImage3D(Qe,$,qe,wt,Dt+Nn,ze,at,Te,we):W.copyTexSubImage2D(Qe,$,qe,wt,Dt+Nn,ze,at,Te,we);$e.bindFramebuffer(W.READ_FRAMEBUFFER,null),$e.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Bt?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(Qe,$,qe,wt,Dt,Te,we,je,xn,pt,St.data):B.isCompressedArrayTexture?W.compressedTexSubImage3D(Qe,$,qe,wt,Dt,Te,we,je,xn,St.data):W.texSubImage3D(Qe,$,qe,wt,Dt,Te,we,je,xn,pt,St):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,$,qe,wt,Te,we,xn,pt,St.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,$,qe,wt,St.width,St.height,xn,St.data):W.texSubImage2D(W.TEXTURE_2D,$,qe,wt,Te,we,xn,pt,St);W.pixelStorei(W.UNPACK_ROW_LENGTH,pi),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Pt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,_n),W.pixelStorei(W.UNPACK_SKIP_ROWS,mi),W.pixelStorei(W.UNPACK_SKIP_IMAGES,tn),$===0&&B.generateMipmaps&&W.generateMipmap(Qe),$e.unbindTexture()},this.copyTextureToTexture3D=function(T,B,Y=null,ie=null,$=0){return T.isTexture!==!0&&(so("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,ie=arguments[1]||null,T=arguments[2],B=arguments[3],$=arguments[4]||0),so('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,Y,ie,$)},this.initRenderTarget=function(T){Ze.get(T).__webglFramebuffer===void 0&&D.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?D.setTextureCube(T,0):T.isData3DTexture?D.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?D.setTexture2DArray(T,0):D.setTexture2D(T,0),$e.unbindTexture()},this.resetState=function(){U=0,I=0,H=null,$e.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}}class _w extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ti extends or{constructor(e=1,t=1,s=1,o=32,l=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:s,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h};const m=this;o=Math.floor(o),l=Math.floor(l);const x=[],g=[],v=[],M=[];let w=0;const b=[],y=s/2;let _=0;L(),u===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(x),this.setAttribute("position",new qn(g,3)),this.setAttribute("normal",new qn(v,3)),this.setAttribute("uv",new qn(M,2));function L(){const R=new Q,X=new Q;let U=0;const I=(t-e)/s;for(let H=0;H<=l;H++){const P=[],C=H/l,O=C*(t-e)+e;for(let te=0;te<=o;te++){const q=te/o,de=q*h+d,ue=Math.sin(de),se=Math.cos(de);X.x=O*ue,X.y=-C*s+y,X.z=O*se,g.push(X.x,X.y,X.z),R.set(ue,I,se).normalize(),v.push(R.x,R.y,R.z),M.push(q,1-C),P.push(w++)}b.push(P)}for(let H=0;H<o;H++)for(let P=0;P<l;P++){const C=b[P][H],O=b[P+1][H],te=b[P+1][H+1],q=b[P][H+1];(e>0||P!==0)&&(x.push(C,O,q),U+=3),(t>0||P!==l-1)&&(x.push(O,te,q),U+=3)}m.addGroup(_,U,0),_+=U}function N(R){const X=w,U=new dt,I=new Q;let H=0;const P=R===!0?e:t,C=R===!0?1:-1;for(let te=1;te<=o;te++)g.push(0,y*C,0),v.push(0,C,0),M.push(.5,.5),w++;const O=w;for(let te=0;te<=o;te++){const de=te/o*h+d,ue=Math.cos(de),se=Math.sin(de);I.x=P*se,I.y=y*C,I.z=P*ue,g.push(I.x,I.y,I.z),v.push(0,C,0),U.x=ue*.5+.5,U.y=se*.5*C+.5,M.push(U.x,U.y),w++}for(let te=0;te<o;te++){const q=X+te,de=O+te;R===!0?x.push(de,de+1,q):x.push(de+1,de,q),H+=3}m.addGroup(_,H,R===!0?1:2),_+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oo extends Ti{constructor(e=1,t=1,s=32,o=1,l=!1,u=0,d=Math.PI*2){super(0,e,t,s,o,l,u,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:s,heightSegments:o,openEnded:l,thetaStart:u,thetaLength:d}}static fromJSON(e){return new oo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls extends or{constructor(e=1,t=.4,s=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:s,tubularSegments:o,arc:l},s=Math.floor(s),o=Math.floor(o);const u=[],d=[],h=[],m=[],x=new Q,g=new Q,v=new Q;for(let M=0;M<=s;M++)for(let w=0;w<=o;w++){const b=w/o*l,y=M/s*Math.PI*2;g.x=(e+t*Math.cos(y))*Math.cos(b),g.y=(e+t*Math.cos(y))*Math.sin(b),g.z=t*Math.sin(y),d.push(g.x,g.y,g.z),x.x=e*Math.cos(b),x.y=e*Math.sin(b),v.subVectors(g,x).normalize(),h.push(v.x,v.y,v.z),m.push(w/o),m.push(M/s)}for(let M=1;M<=s;M++)for(let w=1;w<=o;w++){const b=(o+1)*M+w-1,y=(o+1)*(M-1)+w-1,_=(o+1)*(M-1)+w,L=(o+1)*M+w;u.push(b,y,L),u.push(y,_,L)}this.setIndex(u),this.setAttribute("position",new qn(d,3)),this.setAttribute("normal",new qn(h,3)),this.setAttribute("uv",new qn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class en extends go{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=s0,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vw extends en{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Lf extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class yw extends Lf{constructor(e,t,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const yd=new Xt,xg=new Q,_g=new Q;class Sw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nf,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,s=this.matrix;xg.setFromMatrixPosition(e.matrixWorld),t.position.copy(xg),_g.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_g),t.updateMatrixWorld(),yd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(yd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Mw extends Sw{constructor(){super(new x0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vg extends Lf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Mw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ew extends Lf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const yg=new Xt;class ww{constructor(e,t,s=0,o=1/0){this.ray=new Rf(e,t),this.near=s,this.far=o,this.camera=null,this.layers=new Pf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yg),this}intersectObject(e,t=!0,s=[]){return ff(e,this,s,t),s.sort(Sg),s}intersectObjects(e,t=!0,s=[]){for(let o=0,l=e.length;o<l;o++)ff(e[o],this,s,t);return s.sort(Sg),s}}function Sg(r,e){return r.distance-e.distance}function ff(r,e,t,s){let o=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(o=!1),o===!0&&s===!0){const l=r.children;for(let u=0,d=l.length;u<d;u++)ff(l[u],e,t,!0)}}class Mg{constructor(e=1,t=0,s=0){return this.radius=e,this.phi=t,this.theta=s,this}set(e,t,s){return this.radius=e,this.phi=t,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,s){return this.radius=Math.sqrt(e*e+t*t+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(bn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Tw extends ps{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sf);const Eg={type:"change"},If={type:"start"},E0={type:"end"},Vl=new Rf,wg=new Ir,bw=Math.cos(70*ry.DEG2RAD),sn=new Q,On=2*Math.PI,kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sd=1e-6;class Aw extends Tw{constructor(e,t=null){super(e,t),this.state=kt.NONE,this.enabled=!0,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ia.ROTATE,MIDDLE:ia.DOLLY,RIGHT:ia.PAN},this.touches={ONE:ta.ROTATE,TWO:ta.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new hs,this._lastTargetPosition=new Q,this._quat=new hs().setFromUnitVectors(e.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mg,this._sphericalDelta=new Mg,this._scale=1,this._panOffset=new Q,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new Q,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Rw.bind(this),this._onPointerDown=Cw.bind(this),this._onPointerUp=Pw.bind(this),this._onContextMenu=kw.bind(this),this._onMouseWheel=Lw.bind(this),this._onKeyDown=Iw.bind(this),this._onTouchStart=Fw.bind(this),this._onTouchMove=Uw.bind(this),this._onMouseDown=Nw.bind(this),this._onMouseMove=Dw.bind(this),this._interceptControlDown=Bw.bind(this),this._interceptControlUp=Ow.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Eg),this.update(),this.state=kt.NONE}update(e=null){const t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(s)&&isFinite(o)&&(s<-Math.PI?s+=On:s>Math.PI&&(s-=On),o<-Math.PI?o+=On:o>Math.PI&&(o-=On),s<=o?this._spherical.theta=Math.max(s,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+o)/2?Math.max(s,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=sn.length();u=this._clampDistance(d*this._scale);const h=d-u;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new Q(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const m=new Q(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),u=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Vl.origin.copy(this.object.position),Vl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vl.direction))<bw?this.object.lookAt(this.target):(wg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vl.intersectPlane(wg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Sd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sd||this._lastTargetPosition.distanceToSquared(this.target)>Sd?(this.dispatchEvent(Eg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){const s=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;sn.copy(o).sub(this.target);let l=sn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/s.clientHeight,this.object.matrix),this._panUp(2*t*l/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),o=e-s.left,l=t-s.top,u=s.width,d=s.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(s,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(s,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(s*s+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),o=.5*(e.pageX+s.x),l=.5*(e.pageY+s.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(s,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(s*s+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new dt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function Cw(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function Rw(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function Pw(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(E0),this.state=kt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Nw(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ia.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=kt.DOLLY;break;case ia.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=kt.ROTATE}break;case ia.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=kt.PAN}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(If)}function Dw(r){switch(this.state){case kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function Lw(r){this.enabled===!1||this.enableZoom===!1||this.state!==kt.NONE||(r.preventDefault(),this.dispatchEvent(If),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(E0))}function Iw(r){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(r)}function Fw(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case ta.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=kt.TOUCH_ROTATE;break;case ta.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=kt.TOUCH_PAN;break;default:this.state=kt.NONE}break;case 2:switch(this.touches.TWO){case ta.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=kt.TOUCH_DOLLY_PAN;break;case ta.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=kt.TOUCH_DOLLY_ROTATE;break;default:this.state=kt.NONE}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(If)}function Uw(r){switch(this._trackPointer(r),this.state){case kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=kt.NONE}}function kw(r){this.enabled!==!1&&r.preventDefault()}function Bw(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ow(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ec=16,Tg=[{x:0,y:.23,z:0,rotX:.02,rotZ:-.02,phase:0},{x:-.34,y:.23,z:.22,rotX:-.03,rotZ:.04,phase:.4},{x:.35,y:.23,z:.2,rotX:.04,rotZ:.02,phase:.8},{x:-.28,y:.23,z:-.3,rotX:-.02,rotZ:-.03,phase:1.2},{x:.3,y:.23,z:-.28,rotX:.03,rotZ:-.04,phase:1.6},{x:-.18,y:.31,z:.14,rotX:.06,rotZ:-.05,phase:2},{x:.2,y:.31,z:.1,rotX:-.05,rotZ:.06,phase:2.4},{x:-.14,y:.31,z:-.2,rotX:.04,rotZ:.05,phase:2.8},{x:.18,y:.31,z:-.18,rotX:-.06,rotZ:-.04,phase:3.2},{x:.02,y:.4,z:.02,rotX:-.04,rotZ:.05,phase:3.6},{x:-.26,y:.42,z:-.04,rotX:.09,rotZ:-.08,phase:4},{x:.26,y:.42,z:-.02,rotX:-.08,rotZ:.07,phase:4.4},{x:0,y:.43,z:.26,rotX:.1,rotZ:.03,phase:4.8},{x:-.14,y:.52,z:-.1,rotX:-.07,rotZ:-.08,phase:5.2},{x:.16,y:.53,z:.08,rotX:.08,rotZ:.09,phase:5.6},{x:0,y:.62,z:0,rotX:.02,rotZ:-.02,phase:6}],io={unset:3890175,"on-track":12120683,caution:16767053,over:16739146},bg=new Q(3.6,3.05,5.1),Ag=new Q(0,.78,0);function zw(r){const e=Math.max(0,Math.min(100,Number.isFinite(r)?r:0));return e<=0?0:Math.min(ec,Math.max(1,Math.round(e/100*ec)))}function Hw(r,e={}){const t=new xw({canvas:r,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=Wg,t.toneMapping=Yg,t.toneMappingExposure=1.06;const s=new _w,o=Math.max(r.clientWidth||320,1),l=Math.max(r.clientHeight||280,1);t.setSize(o,l,!1);const u=new ui(38,o/l,.1,40);u.position.copy(bg);const d=new Aw(u,r);d.target.copy(Ag),d.enableDamping=!0,d.dampingFactor=.08,d.enablePan=!1,d.minDistance=4,d.maxDistance=9.2,d.minPolarAngle=Math.PI*.18,d.maxPolarAngle=Math.PI*.46,d.update();const h=new Ew(16775662,.85);s.add(h);const m=new yw(16776695,15063748,.7);s.add(m);const x=new vg(16774885,1.45);x.position.set(4.5,7.2,5),x.castShadow=!0,x.shadow.mapSize.set(1024,1024),x.shadow.camera.near=1.5,x.shadow.camera.far=18,x.shadow.camera.left=-4,x.shadow.camera.right=4,x.shadow.camera.top=4,x.shadow.camera.bottom=-4,x.shadow.bias=-5e-4,s.add(x);const g=new vg(13096959,.65);g.position.set(-4.5,4,-3.5),s.add(g);const v=new li;s.add(v);const M=new en({color:15853783,roughness:.82,metalness:.04}),w=new yt(new Tn(6.2,.24,4.2),M);w.position.set(0,-.12,0),w.receiveShadow=!0,v.add(w);const b=new en({color:1579035,roughness:.7,metalness:.05}),y=new yt(new Tn(5.32,.036,3.36),b);y.position.set(0,.018,0),y.receiveShadow=!0,v.add(y);const _=new en({color:16513265,roughness:.88,metalness:.02}),L=new yt(new Tn(5.2,.045,3.24),_);L.position.set(0,.024,0),L.receiveShadow=!0,v.add(L);const N=new li;N.position.set(-1.68,.046,-.45),N.rotation.y=.22,v.add(N);const R=new en({color:16645110,roughness:.9}),X=new yt(new Tn(1.08,.13,1.42),R);X.position.set(.02,.085,0),X.castShadow=!0,X.receiveShadow=!0,N.add(X);const U=new en({color:16767053,roughness:.55,metalness:.05}),I=new yt(new Tn(1.14,.036,1.48),U);I.position.set(0,.165,0),I.castShadow=!0,I.receiveShadow=!0,N.add(I);const H=new yt(new Tn(1.14,.036,1.48),U);H.position.set(0,.018,0),H.receiveShadow=!0,N.add(H);const P=new en({color:1579035,roughness:.65}),C=new yt(new Tn(.11,.185,1.49),P);C.position.set(-.54,.092,0),C.castShadow=!0,N.add(C);const O=new en({color:16739146,roughness:.6}),te=new yt(new Tn(.11,.018,.34),O);te.position.set(.18,.186,.68),N.add(te);const q=new li;q.position.set(-1.38,.102,.88),q.rotation.y=-.36,v.add(q);const de=new en({color:3890175,roughness:.45,metalness:.1}),ue=new yt(new Ti(.055,.055,1.24,6),de);ue.rotation.z=Math.PI/2,ue.castShadow=!0,q.add(ue);const se=new en({color:15067115,roughness:.3,metalness:.75}),fe=new yt(new Ti(.058,.058,.12,16),se);fe.rotation.z=Math.PI/2,fe.position.x=-.68,q.add(fe);const z=new en({color:16739146,roughness:.7}),ce=new yt(new Ti(.054,.054,.11,16),z);ce.rotation.z=Math.PI/2,ce.position.x=-.79,q.add(ce);const le=new en({color:15979957,roughness:.75}),k=new yt(new oo(.055,.18,6),le);k.rotation.z=-Math.PI/2,k.position.x=.71,k.castShadow=!0,q.add(k);const re=new en({color:1579035,roughness:.5}),Pe=new yt(new oo(.02,.065,6),re);Pe.rotation.z=-Math.PI/2,Pe.position.x=.8,q.add(Pe);const Z=new li;Z.position.set(1.74,.046,-.52),Z.rotation.y=-.18,v.add(Z);const pe=new en({color:12120683,roughness:.75}),Me=new yt(new Tn(.76,.085,.76),pe);Me.position.y=.042,Me.castShadow=!0,Me.receiveShadow=!0,Z.add(Me);const _e=new yt(new Tn(.46,.014,.06),P);_e.position.set(-.04,.088,-.12),Z.add(_e);const ne=new li;ne.position.set(.18,.046,.06),s.add(ne);const ve=[],Ie=new en({color:1579035,roughness:.45,metalness:.25}),Je=new yt(new Ti(.92,.98,.14,40),Ie);Je.position.y=.07,Je.castShadow=!0,Je.receiveShadow=!0,ne.add(Je),ve.push(Je);const rt=new en({color:16096779,roughness:.3,metalness:.7,emissive:7877903,emissiveIntensity:.08}),Tt=new yt(new Ti(.84,.87,.05,40),rt);Tt.position.y=.155,Tt.receiveShadow=!0,ne.add(Tt);const W=new vw({color:15267071,roughness:.12,metalness:.08,clearcoat:1,clearcoatRoughness:.1,transparent:!0,opacity:.26,depthWrite:!1,side:sr}),Vt=new yt(new Ti(.84,.84,1.56,40,1,!0),W);Vt.position.y=.96,ne.add(Vt),ve.push(Vt);const ut=new yt(new ls(.835,.048,16,44),Ie);ut.rotation.x=Math.PI/2,ut.position.y=1.74,ut.castShadow=!0,ne.add(ut);const lt=new li;lt.position.y=1.81,ne.add(lt);const $e=new en({color:16767053,roughness:.34,metalness:.55,emissive:14251782,emissiveIntensity:.1}),At=new yt(new Ti(.75,.78,.14,36),$e);At.castShadow=!0,lt.add(At),ve.push(At);const Ze=new yt(new Tn(.44,.032,.08),Ie);Ze.position.y=.075,lt.add(Ze);const D=new li;D.position.y=1.98,D.visible=!1,ne.add(D);const A=new en({color:16767053,roughness:.22,metalness:.8,emissive:16498468,emissiveIntensity:.45}),ee=new yt(new ls(.36,.045,12,32),A);ee.rotation.x=Math.PI/2,D.add(ee);for(let T=0;T<5;T+=1){const B=T/5*Math.PI*2,Y=new yt(new oo(.08,.2,4),A);Y.position.set(Math.cos(B)*.36,.1,Math.sin(B)*.36),D.add(Y)}const ge=new Jl({color:16767053,transparent:!0,opacity:.55}),xe=new yt(new ls(.72,.032,12,40),ge);xe.rotation.x=Math.PI/2,xe.position.y=-.05,D.add(xe);const me=new li;ne.add(me);const Ge=new Ti(.23,.23,.064,24),Ne=new en({color:16767053,roughness:.24,metalness:.78,emissive:14251782,emissiveIntensity:.14}),Fe=[];for(let T=0;T<ec;T+=1){const B=Tg[T],Y=new yt(Ge,Ne);Y.position.set(B.x,B.y,B.z),Y.rotation.set(B.rotX,0,B.rotZ),Y.castShadow=!0,Y.receiveShadow=!0,Y.visible=!1,me.add(Y),Fe.push(Y),ve.push(Y)}const ft=new en({color:io["on-track"],roughness:.35,metalness:.25,emissive:io["on-track"],emissiveIntensity:.35}),Ee=new yt(new ls(1.16,.052,16,48),ft);Ee.rotation.x=Math.PI/2,Ee.position.y=.24,ne.add(Ee);const Ue=new Jl({color:16767053,transparent:!0,opacity:0}),Ye=new yt(new ls(1.06,.036,12,48),Ue);Ye.rotation.x=Math.PI/2,Ye.position.y=.14,Ye.visible=!1,ne.add(Ye);let et=0,Be=0,ht=new Et(io["on-track"]),it=!1,xt=0,j=0,Ce=0,oe=0,he=-1,Re=0,De=0,st=performance.now(),Lt=!1;const Yt=new ww,_t=new dt(-99,-99);let Kt=null;function ln(T){var B;it!==T&&(it=T,r.style.cursor=T?"pointer":"grab",(B=e.onHoverChange)==null||B.call(e,T))}function Oi(T){const B=r.getBoundingClientRect();B.width<=0||B.height<=0||(_t.x=(T.clientX-B.left)/B.width*2-1,_t.y=-((T.clientY-B.top)/B.height)*2+1)}function di(){return Yt.setFromCamera(_t,u),Yt.intersectObjects(ve,!1).length>0}function Kn(T){Oi(T),ln(di())}function Zn(){_t.set(-99,-99),Kt=null,ln(!1)}function Ri(T){Kt={x:T.clientX,y:T.clientY}}function fi(T,B){xt=Math.max(xt,B),Ce=Math.max(Ce,T)}function hi(T){var ie;if(!Kt)return;const B=T.clientX-Kt.x,Y=T.clientY-Kt.y;Kt=null,!(Math.hypot(B,Y)>6)&&(Oi(T),di()&&(fi(5.2,2.4),(ie=e.onVaultClick)==null||ie.call(e)))}r.style.cursor="grab",r.addEventListener("pointermove",Kn),r.addEventListener("pointerleave",Zn),r.addEventListener("pointerdown",Ri),r.addEventListener("pointerup",hi);function ms(T){const B=Math.max(0,Math.min(100,Number.isFinite(T.progressPercent)?T.progressPercent:0));et=B,Be=zw(B);for(let Y=0;Y<ec;Y+=1)Fe[Y].visible=Y<Be;D.visible=B>=100,ht.setHex(io[T.budgetStatus]??io.unset)}function lr(T){T==="in"?(oe=1,fi(4.4,2.6),Ue.color.setHex(16767053),he=0,Ye.visible=!0):(xt=Math.max(xt,1.4),Ue.color.setHex(16739146),he=0,Ye.visible=!0)}function gs(){oe=.85,fi(7.2,2.8)}function Qn(){u.position.copy(bg),d.target.copy(Ag),d.update(),ne.rotation.y=0,Ce=0}function xs(T,B){if(Lt)return;const Y=Math.max(Math.floor(T),1),ie=Math.max(Math.floor(B),1);u.aspect=Y/ie,u.updateProjectionMatrix(),t.setSize(Y,ie,!1)}function zr(T){if(Lt)return;De=window.requestAnimationFrame(zr);const B=Math.min((T-st)/1e3,.05);st=T,Re+=B,ft.color.lerp(ht,Math.min(1,B*6)),ft.emissive.lerp(ht,Math.min(1,B*6)),Ee.position.y=.24+Math.sin(Re*2.2)*.032;const Y=it?.34:et>=100?.26:.14;Ne.emissiveIntensity+=(Y-Ne.emissiveIntensity)*Math.min(1,B*8);const ie=it?.32:et>=100?.28:.1;$e.emissiveIntensity+=(ie-$e.emissiveIntensity)*Math.min(1,B*8);const $=it?.36:.28;W.opacity+=($-W.opacity)*Math.min(1,B*8),(xt!==0||j!==0)&&(j+=xt*B,xt-=18*B,j<=0&&(j=0,xt=0)),ne.position.y=.046+j,Ce>.01?(ne.rotation.y+=Ce*B,Ce*=Math.exp(-3.4*B)):(Ce=0,ne.rotation.y+=Math.sin(Re*.5)*8e-4),oe>.005?oe*=Math.exp(-4.2*B):oe=0;for(let Te=0;Te<Be;Te+=1){const we=Tg[Te],je=oe*(.12+Te%4*.06)*Math.abs(Math.sin(Re*10+we.phase)),ze=Math.sin(Re*2+we.phase)*.005;Fe[Te].position.y=we.y+je+ze,Fe[Te].rotation.y=Re*.4+we.phase}if(D.visible&&(D.rotation.y=Re*.9,D.position.y=2+Math.sin(Re*2.8)*.04,ge.opacity=.4+Math.sin(Re*3.6)*.2),he>=0)if(he+=B*1.35,he>=1)he=-1,Ye.visible=!1,Ye.scale.setScalar(1),Ue.opacity=0;else{const Te=1+he*.95;Ye.scale.setScalar(Te),Ue.opacity=(1-he)*.85}d.update(),t.render(s,u)}De=window.requestAnimationFrame(zr);function ga(){if(Lt)return;Lt=!0,window.cancelAnimationFrame(De),r.removeEventListener("pointermove",Kn),r.removeEventListener("pointerleave",Zn),r.removeEventListener("pointerdown",Ri),r.removeEventListener("pointerup",hi),d.dispose();const T=new Set,B=new Set;s.traverse(Y=>{Y instanceof yt&&(T.add(Y.geometry),Array.isArray(Y.material)?Y.material.forEach(ie=>B.add(ie)):B.add(Y.material))}),T.forEach(Y=>Y.dispose()),B.forEach(Y=>Y.dispose()),t.dispose()}return{updateState:ms,triggerImpulse:lr,triggerSpin:gs,resetView:Qn,resize:xs,dispose:ga}}function w0(r){const e=Math.round((r+Number.EPSILON)*100)/100;return Object.is(e,-0)?0:e}function Cg(r){const e=w0(Number.isFinite(r)?r:0),t=new Intl.NumberFormat("en-IN",{minimumFractionDigits:Number.isInteger(e)?0:2,maximumFractionDigits:2}).format(Math.abs(e));return e<0?`-₹${t}`:`₹${t}`}const Rg={unset:{label:"Ready",dotClass:"bg-[#3B5BFF]"},"on-track":{label:"On Track",dotClass:"bg-[#B8F26B]"},caution:{label:"Caution",dotClass:"bg-[#FFD84D]"},over:{label:"Over Budget",dotClass:"bg-[#FF6B4A]"}};function Vw({progressPercent:r,currentBalance:e,goalTarget:t,goalTitle:s,streakDays:o,budgetStatus:l,lastImpulse:u}){const d=Ve.useRef(null),h=Ve.useRef(null),m=Ve.useRef(null),x=Ve.useRef(null),g=Math.max(0,Math.min(100,Number.isFinite(r)?w0(r):0)),v=Math.max(0,Number.isFinite(o)?Math.floor(o):0),M=Ve.useRef({progressPercent:g,currentBalance:e,goalTarget:t,goalTitle:s,streakDays:v,budgetStatus:l,lastImpulse:u});M.current={progressPercent:g,currentBalance:e,goalTarget:t,goalTitle:s,streakDays:v,budgetStatus:l,lastImpulse:u};const[w,b]=Ve.useState("active"),[y,_]=Ve.useState(!1),[L,N]=Ve.useState(!1),[R,X]=Ve.useState(null),U=Ve.useRef(null),I=()=>{N(!0),U.current!==null&&window.clearTimeout(U.current),U.current=window.setTimeout(()=>{N(!1),U.current=null},420)};Ve.useEffect(()=>{const se=d.current,fe=h.current;if(!se||!fe)return;let z=null;try{const le={antialias:!0,alpha:!0,powerPreference:"high-performance"};if(!(fe.getContext("webgl2",le)??fe.getContext("webgl",le))){b("fallback");return}z=Hw(fe,{onHoverChange:Pe=>_(Pe),onVaultClick:()=>{Mt("jar"),I()}}),m.current=z,z.updateState(M.current);const re=se.getBoundingClientRect();re.width>0&&re.height>0&&z.resize(re.width,re.height),b("active")}catch{m.current=null,b("fallback");return}const ce=typeof ResizeObserver<"u"?new ResizeObserver(le=>{const k=le[0];if(!k||!m.current)return;const{width:re,height:Pe}=k.contentRect;re>0&&Pe>0&&m.current.resize(re,Pe)}):null;return ce==null||ce.observe(se),()=>{ce==null||ce.disconnect(),z==null||z.dispose(),m.current=null,U.current!==null&&(window.clearTimeout(U.current),U.current=null)}},[]),Ve.useEffect(()=>{var se;(se=m.current)==null||se.updateState({progressPercent:g,currentBalance:e,goalTarget:t,goalTitle:s,streakDays:v,budgetStatus:l,lastImpulse:u})},[g,e,t,s,v,l,u]),Ve.useEffect(()=>{var z;if(!u)return;const se=`${u.id}:${u.timestamp}`;if(x.current===se)return;x.current=se,(z=m.current)==null||z.triggerImpulse(u.type),X(u.type);const fe=window.setTimeout(()=>{X(null)},1200);return()=>window.clearTimeout(fe)},[u]);const H=()=>{var se;Mt("click"),(se=m.current)==null||se.resetView()},P=()=>{var se;Mt("jar"),(se=m.current)==null||se.triggerSpin(),I()},C=Cg(e),O=s.trim()?s:"Your Vault",te=t!==null?Cg(t):"No goal set",q=Rg[l]??Rg.unset,de=g<=0?0:Math.min(16,Math.max(1,Math.round(g/100*16))),ue=`Interactive 3D savings vault for ${O}: ${g}% complete, current balance ${C}, target ${te}, ${v} day no-spend streak, budget status ${q.label}.`;return S.jsxs("section",{ref:d,"data-testid":"scene-3d-container","data-webgl-status":w,"data-progress":g,"aria-label":ue,className:"relative h-[280px] w-full overflow-hidden rounded-2xl border-2 border-[#18181B] bg-gradient-to-br from-[#FBF8F1] via-[#F7F1E3] to-[#EFE6D2] shadow-[4px_4px_0px_#18181B] sm:h-[360px]",children:[S.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 opacity-35",style:{backgroundImage:"radial-gradient(#18181B 0.75px, transparent 0.75px)",backgroundSize:"18px 18px"}}),w==="active"?S.jsx("canvas",{ref:h,"data-testid":"scene-3d-canvas",className:"relative z-10 block h-full w-full touch-none"}):S.jsx("div",{role:"img","aria-label":`Savings vault illustration: ${g}% filled toward ${O}`,className:"relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center",children:S.jsxs("div",{className:`flex flex-col items-center rounded-2xl border-2 border-[#18181B] bg-white px-5 py-4 shadow-[4px_4px_0px_#18181B] transition-transform duration-300 ${L?"-translate-y-2 scale-105":""}`,children:[S.jsxs("svg",{width:"72",height:"84",viewBox:"0 0 72 84",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[S.jsx("rect",{x:"16",y:"6",width:"40",height:"10",rx:"4",fill:"#FFD84D",stroke:"#18181B",strokeWidth:"2.5"}),S.jsx("rect",{x:"12",y:"16",width:"48",height:"58",rx:"12",fill:"#E8F4FF",stroke:"#18181B",strokeWidth:"2.5"}),S.jsx("rect",{x:"15",y:Math.max(20,70-Math.round(g/100*48)),width:"42",height:Math.max(4,Math.round(g/100*48)),rx:"6",fill:"#FFD84D"}),S.jsx("ellipse",{cx:"36",cy:"77",rx:"26",ry:"3",fill:"#18181B"})]}),S.jsxs("p",{className:"mt-2 text-xs font-bold uppercase tracking-wider text-[#52525B]",children:["Editorial Vault Preview (",de,"/16 coins)"]}),S.jsxs("p",{className:"mt-0.5 text-sm font-extrabold text-[#18181B]",children:[O," · ",g,"%"]})]})}),S.jsxs("div",{className:"pointer-events-none absolute left-3 top-3 z-20 flex max-w-[calc(100%-24px)] flex-wrap items-center gap-1.5 sm:left-4 sm:top-4 sm:gap-2",children:[S.jsxs("div",{className:"flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-white/95 px-2.5 py-1.5 shadow-[2px_2px_0px_#18181B] backdrop-blur-sm sm:px-3",children:[S.jsx("span",{"aria-hidden":"true",className:`inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-[#18181B] ${q.dotClass}`}),S.jsx("span",{className:"max-w-[110px] truncate text-xs font-extrabold text-[#18181B] sm:max-w-[160px] sm:text-sm",children:O}),S.jsx("span",{className:"rounded-md border border-[#18181B] bg-[#FFD84D] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#18181B]",children:t!==null?`${g}%`:"Setup"})]}),S.jsxs("div",{className:"flex items-center gap-2 rounded-xl border-2 border-[#18181B] bg-white/95 px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#18181B] shadow-[2px_2px_0px_#18181B] backdrop-blur-sm sm:text-xs",children:[S.jsx("span",{children:C}),S.jsx("span",{className:"text-[#52525B]","aria-hidden":"true",children:"•"}),S.jsxs("span",{className:"font-sans font-bold text-[#18181B]",children:[v,"d streak"]})]}),g>=100&&S.jsx("div",{className:"rounded-xl border-2 border-[#18181B] bg-[#B8F26B] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#18181B] shadow-[2px_2px_0px_#18181B]",children:"Goal Unlocked!"}),R&&S.jsx("div",{className:`rounded-xl border-2 border-[#18181B] px-2.5 py-1 text-[11px] font-extrabold shadow-[2px_2px_0px_#18181B] ${R==="in"?"bg-[#B8F26B] text-[#18181B]":"bg-[#FF6B4A] text-white"}`,children:R==="in"?"+ Coin Added":"Spend Logged"})]}),S.jsx("div",{className:"pointer-events-none absolute bottom-3 left-3 z-20 hidden sm:block",children:S.jsx("span",{className:"inline-block rounded-lg border border-[#18181B]/30 bg-white/80 px-2 py-1 text-[11px] font-semibold text-[#52525B] backdrop-blur-sm",children:y?"Click jar to bounce & spin!":"Drag to orbit • Click jar"})}),S.jsxs("div",{className:"absolute bottom-3 right-3 z-20 flex items-center gap-2 sm:bottom-4 sm:right-4",children:[S.jsx("button",{type:"button","data-testid":"scene-reset-view-btn",onClick:H,className:"rounded-xl border-2 border-[#18181B] bg-white px-2.5 py-1.5 text-xs font-bold text-[#18181B] shadow-[2px_2px_0px_#18181B] transition-transform hover:-translate-y-0.5 active:translate-y-0",children:"Reset View"}),S.jsx("button",{type:"button","data-testid":"scene-spin-btn","aria-label":"Spin Jar",onClick:P,className:"rounded-xl border-2 border-[#18181B] bg-[#FFD84D] px-2.5 py-1.5 text-xs font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B] transition-transform hover:-translate-y-0.5 active:translate-y-0",children:"Spin Jar"})]})]})}const Gw={"on-track":{label:"On Track",pill:"bg-[#B8F26B] text-[#18181B]",bar:"bg-[#B8F26B]"},caution:{label:"Caution",pill:"bg-[#FFD84D] text-[#18181B]",bar:"bg-[#FFD84D]"},over:{label:"Over Budget",pill:"bg-[#FF6B4A] text-white",bar:"bg-[#FF6B4A]"}};function jw({budget:r,thisMonthSpent:e,onUpdateBudget:t,onClearBudget:s}){const[o,l]=Ve.useState(r?String(r.limit):""),[u,d]=Ve.useState(null),[h,m]=Ve.useState(!1);Ve.useEffect(()=>{l(r?String(r.limit):""),d(null)},[r==null?void 0:r.limit]);const x=M=>{M.preventDefault();const w=rv({limit:o});if(!w.ok){Mt("error"),d(w.error),m(!1);return}d(null),Mt("edit"),t(w.value),m(!0),window.setTimeout(()=>m(!1),1800)},g=r?Gw[r.status]:null,v=r?Math.min(100,Math.max(0,r.usagePercent)):0;return S.jsxs("section",{"data-testid":"monthly-budget-card","aria-labelledby":"monthly-budget-heading",className:"zine-card flex h-full min-w-0 flex-col justify-between bg-white p-4 sm:p-5",children:[S.jsxs("div",{children:[S.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#FFD84D]",children:S.jsx(b_,{className:"h-4 w-4 text-[#18181B]"})}),S.jsxs("div",{children:[S.jsx("h2",{id:"monthly-budget-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Monthly Budget"}),S.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"This calendar month's spend cap"})]})]}),S.jsxs("div",{className:"flex items-center gap-1.5",children:[S.jsx("span",{className:`zine-pill px-2.5 py-0.5 text-[11px] font-extrabold ${g?g.pill:"bg-[#F3EFE4] text-[#52525B]"}`,children:g?g.label:"Not Set"}),r&&S.jsx("button",{type:"button","data-testid":"budget-clear-btn","aria-label":"Clear monthly budget",onClick:()=>{Mt("delete"),s()},className:"inline-flex items-center rounded-lg border border-[#18181B]/30 bg-white p-1 text-[#52525B] hover:border-[#18181B] hover:bg-[#FFF1EE] hover:text-[#C82A0E]",children:S.jsx(lo,{className:"h-3.5 w-3.5","aria-hidden":"true"})})]})]}),r&&g?S.jsxs("div",{className:"mt-4",children:[S.jsxs("div",{className:"mb-1.5 flex flex-wrap items-baseline justify-between gap-2 text-xs font-bold",children:[S.jsxs("span",{className:"font-mono-num tabular-nums text-[#18181B]",children:[Xe(r.thisMonthSpent)," of ",Xe(r.limit)," ","used (",r.usagePercent,"%)"]}),S.jsx("span",{className:`font-mono-num tabular-nums ${r.remaining<0?"text-[#C82A0E]":"text-[#52525B]"}`,children:r.remaining>=0?`${Xe(r.remaining)} left`:`Over by ${Xe(Math.abs(r.remaining))}`})]}),S.jsx("div",{className:"h-3.5 w-full overflow-hidden rounded-full border-2 border-[#18181B] bg-[#F3EFE4]",children:S.jsx("div",{role:"progressbar","aria-label":"Monthly budget usage","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.min(100,r.usagePercent),style:{width:`${v}%`},className:`h-full transition-[width,background-color] duration-300 ${g.bar}`})})]}):S.jsxs("div",{className:"mt-4 rounded-xl border-2 border-dashed border-[#18181B]/30 bg-[#FBF8F1] px-3 py-3 text-xs font-semibold text-[#52525B]",children:["Spent this month:"," ",S.jsx("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:Xe(e)}),". Set a monthly cap below to activate budget tracking and warnings."]})]}),S.jsxs("form",{noValidate:!0,"data-testid":"budget-form",onSubmit:x,className:"mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[S.jsxs("div",{className:"flex flex-wrap items-end gap-2",children:[S.jsxs("label",{className:"min-w-0 flex-1",children:[S.jsx("span",{className:"mb-1 block text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Monthly Limit (₹)"}),S.jsx("input",{type:"text",inputMode:"decimal","data-testid":"budget-limit-input",value:o,onChange:M=>l(M.target.value),placeholder:"e.g. 1500",className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"})]}),S.jsxs("button",{type:"submit","data-testid":"budget-submit-btn",className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#B8F26B] px-3.5 py-2 text-xs font-extrabold text-[#18181B]",children:[S.jsx(tc,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:h?"Saved!":r?"Update Budget":"Set Budget"})]})]}),u&&S.jsx("p",{role:"alert","data-testid":"budget-error",className:"mt-2 rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-2.5 py-1.5 text-xs font-bold text-[#C82A0E]",children:u})]})]})}function Ww({streak:r}){const[e,t]=Ve.useState(Math.max(0,r.last7Days.length-1)),s=r.last7Days[e]??r.last7Days[0];return S.jsxs("section",{"data-testid":"streak-card","aria-labelledby":"streak-card-heading",className:"zine-card flex min-w-0 flex-col justify-between bg-white p-4 sm:p-5",children:[S.jsxs("div",{children:[S.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#B8F26B]",children:S.jsx(T_,{className:"h-4 w-4 text-[#18181B]"})}),S.jsxs("div",{children:[S.jsx("h2",{id:"streak-card-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"No-Spend Streak"}),S.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"Consecutive days without Money Out"})]})]}),S.jsxs("span",{className:"zine-pill inline-flex items-center gap-1 bg-[#F3EFE4] px-2.5 py-0.5 text-xs font-extrabold text-[#18181B]",children:[S.jsx(F_,{className:"h-3.5 w-3.5 text-[#3B5BFF]","aria-hidden":"true"}),"Best: ",S.jsxs("span",{className:"font-mono-num tabular-nums",children:[r.bestStreak,"d"]})]})]}),S.jsxs("div",{className:"mt-4 flex items-baseline gap-3",children:[S.jsx("p",{className:"font-mono-num tabular-nums text-4xl font-extrabold text-[#18181B]",children:r.currentStreak}),S.jsxs("span",{className:"text-sm font-bold text-[#52525B]",children:["day",r.currentStreak===1?"":"s"," active streak"]})]})]}),S.jsxs("div",{className:"mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[S.jsx("div",{className:"grid grid-cols-7 gap-1.5",children:r.last7Days.map((o,l)=>{const u=l===e,d=o.status==="spend"?"Spend logged":o.status==="no-spend"?"No-spend day":"Not tracked yet",h=o.status==="spend"?"bg-[#FF6B4A] text-white":o.status==="no-spend"?"bg-[#B8F26B] text-[#18181B]":"bg-[#F3EFE4] text-[#52525B]",m=o.status==="spend"?"₹":o.status==="no-spend"?"✓":"–";return S.jsxs("button",{type:"button",onClick:()=>{Mt("click"),t(l)},"aria-pressed":u,"aria-label":`${o.date} (${o.label}): ${d}`,className:`flex flex-col items-center gap-1 rounded-lg border-2 py-1.5 text-center transition-transform ${u?"-translate-y-0.5 border-[#18181B] bg-white shadow-[2px_2px_0px_#18181B]":"border-transparent hover:border-[#18181B]/40"}`,children:[S.jsx("span",{className:"text-[10px] font-extrabold text-[#52525B]",children:o.label}),S.jsx("span",{"aria-hidden":"true",className:`flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#18181B] text-[10px] font-extrabold ${h}`,children:m})]},o.date)})}),s&&S.jsxs("p",{className:"mt-2.5 text-center text-xs font-bold text-[#18181B]",children:[S.jsx("span",{className:"font-mono-num tabular-nums",children:s.date})," ","(",s.label,") —"," ",s.status==="spend"?"Expense logged on this day":s.status==="no-spend"?"Clean no-spend day!":"No entries logged yet"]})]})]})}function Xw({badges:r}){const e=r.filter(t=>t.unlocked).length;return S.jsxs("section",{"data-testid":"badges-grid","aria-labelledby":"badges-grid-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[S.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:S.jsx(m_,{className:"h-4 w-4"})}),S.jsxs("div",{children:[S.jsx("h2",{id:"badges-grid-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Savings Milestones"}),S.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"Unlock badges as your habits grow"})]})]}),S.jsxs("span",{className:"font-mono-num tabular-nums zine-pill bg-[#FFD84D] px-2.5 py-0.5 text-xs font-extrabold text-[#18181B]",children:[e,"/",r.length," Unlocked"]})]}),S.jsx("div",{className:"mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3",children:r.map(t=>S.jsxs("article",{"data-badge-id":t.id,"data-unlocked":t.unlocked?"true":"false",className:`flex min-w-0 items-start gap-2.5 rounded-xl border-2 p-3 transition-colors ${t.unlocked?"border-[#18181B] bg-[#F4FCE8] shadow-[2px_2px_0px_#18181B]":"border-dashed border-[#18181B]/45 bg-[#FBF8F1] opacity-75"}`,children:[S.jsx("span",{"aria-hidden":"true",className:`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] ${t.unlocked?"bg-[#B8F26B] text-[#18181B]":"bg-[#F3EFE4] text-[#52525B]"}`,children:t.unlocked?S.jsx(Dg,{className:"h-4 w-4"}):S.jsx(Lg,{className:"h-3.5 w-3.5"})}),S.jsxs("div",{className:"min-w-0",children:[S.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[S.jsx("h3",{className:"text-xs font-extrabold text-[#18181B]",children:t.title}),S.jsx("span",{className:`rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${t.unlocked?"bg-[#B8F26B] text-[#18181B]":"bg-[#E4E0D3] text-[#52525B]"}`,children:t.unlocked?"Unlocked":"Locked"})]}),S.jsx("p",{className:"mt-0.5 text-[11px] font-medium leading-snug text-[#52525B]",children:t.description})]})]},t.id))})]})}const Yw={positive:"bg-[#B8F26B] text-[#18181B]",caution:"bg-[#FF6B4A] text-white",neutral:"bg-[#F3EFE4] text-[#18181B]"};function $w({report:r}){var o;const[e,t]=Ve.useState(((o=r.qaItems[0])==null?void 0:o.id)??""),s=r.qaItems.find(l=>l.id===e)??r.qaItems[0];return S.jsxs("section",{"data-testid":"local-coach-card","aria-labelledby":"local-coach-heading",className:"zine-card-muted min-w-0 p-4 sm:p-5",children:[S.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#3B5BFF] text-white",children:S.jsx(x_,{className:"h-4 w-4"})}),S.jsxs("div",{children:[S.jsx("h2",{id:"local-coach-heading",className:"font-display text-lg font-extrabold text-[#18181B]",children:"Local Money Coach"}),S.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:"100% client-side analysis • Zero external APIs"})]})]}),S.jsxs("span",{className:"zine-pill inline-flex items-center gap-1 bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#18181B]",children:[S.jsx(Ig,{className:"h-3 w-3 text-[#3B5BFF]","aria-hidden":"true"}),"On-Device Insights"]})]}),S.jsxs("div",{className:"mt-3 rounded-xl border-2 border-[#18181B] bg-white p-3.5",children:[S.jsx("p",{className:"text-sm font-extrabold text-[#18181B]",children:r.coachHeadline}),S.jsx("p",{className:"mt-1 text-xs font-semibold text-[#52525B]",children:r.weeklyComparison.summary})]}),S.jsx("div",{className:"mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-3",children:r.insights.map(l=>S.jsxs("article",{className:"flex min-w-0 flex-col gap-1.5 rounded-xl border-2 border-[#18181B] bg-white p-3",children:[S.jsxs("div",{className:"flex items-center justify-between gap-2",children:[S.jsx("h3",{className:"text-xs font-extrabold text-[#18181B]",children:l.title}),S.jsx("span",{className:`rounded-md border border-[#18181B] px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${Yw[l.tone]}`,children:l.tone})]}),S.jsx("p",{className:"text-xs font-medium leading-snug text-[#52525B]",children:l.detail})]},l.id))}),S.jsxs("div",{className:"mt-4 rounded-xl border-2 border-[#18181B] bg-white p-3.5",children:[S.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:[S.jsx(C_,{className:"h-3.5 w-3.5","aria-hidden":"true"}),S.jsx("span",{children:"Ask your local coach"})]}),S.jsx("div",{className:"mt-2 flex flex-wrap gap-2",children:r.qaItems.map(l=>{const u=(s==null?void 0:s.id)===l.id;return S.jsx("button",{type:"button","aria-pressed":u,onClick:()=>{Mt("click"),t(l.id)},className:`zine-btn rounded-xl px-3 py-1.5 text-xs font-extrabold ${u?"bg-[#FFD84D] text-[#18181B]":"bg-[#FBF8F1] text-[#18181B] hover:bg-[#F3EFE4]"}`,children:l.question},l.id)})}),s&&S.jsxs("div",{className:"mt-3 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3",children:[S.jsx("p",{className:"text-xs font-extrabold text-[#3B5BFF]",children:s.question}),S.jsx("p",{className:"mt-1 text-sm font-semibold leading-snug text-[#18181B]",children:s.answer})]})]})]})}const ac=["Pocket Money","Allowance","Gift / Cashback","Side Gig","Other Income"],fo=["Food & Snacks","Travel","Books & Study","Entertainment","Gadgets & Gear","Other Spend"];function qw(r){return r==="in"?ac[0]:fo[0]}function Kw(r,e){return(e==="in"?ac:fo).includes(r)}function Zw({editingEntry:r,onSaveEntry:e,onCancelEdit:t}){const[s,o]=Ve.useState(()=>(r==null?void 0:r.date)??$n()),[l,u]=Ve.useState((r==null?void 0:r.type)??"out"),[d,h]=Ve.useState((r==null?void 0:r.category)??fo[0]),[m,x]=Ve.useState(r?String(r.amount):""),[g,v]=Ve.useState((r==null?void 0:r.note)??""),[M,w]=Ve.useState(null),b=Ve.useMemo(()=>{const N=l==="in"?[...ac]:[...fo];return d&&!N.includes(d)&&N.push(d),N},[l,d]),y=N=>{Mt("toggle"),u(N),Kw(d,N)||h(qw(N)),w(null)},_=N=>{N.preventDefault();const R=nv({date:s,type:l,category:d,amount:m,note:g});if(!R.ok){Mt("error"),w(R.error);return}w(null);const X=r?r.id:null;e(R.value,X),X||(x(""),v(""))},L=r!==null;return S.jsxs("section",{"aria-labelledby":"entry-form-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[S.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx("span",{"aria-hidden":"true",className:`flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] ${L?"bg-[#FFD84D]":"bg-[#B8F26B]"}`,children:S.jsx(y_,{className:"h-4 w-4 text-[#18181B]"})}),S.jsxs("div",{children:[S.jsx("h2",{id:"entry-form-heading",className:"font-display text-xl font-extrabold text-[#18181B]",children:L?"Edit Entry":"Log Pocket Entry"}),S.jsx("p",{className:"text-xs font-semibold text-[#52525B]",children:L?"Update transaction details below":"Add Money In or Money Out — saved newest-first"})]})]}),L&&S.jsx("span",{className:"zine-pill bg-[#FFD84D] px-2.5 py-0.5 text-[11px] font-extrabold text-[#18181B]",children:"Editing Mode"})]}),S.jsxs("form",{noValidate:!0,"data-testid":"entry-form",onSubmit:_,className:"mt-4 space-y-3.5",children:[S.jsxs("div",{children:[S.jsx("span",{className:"mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Type"}),S.jsxs("div",{className:"grid grid-cols-2 gap-2.5",children:[S.jsxs("button",{type:"button","data-testid":"entry-type-in","aria-pressed":l==="in",onClick:()=>y("in"),className:`zine-btn flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${l==="in"?"bg-[#B8F26B] text-[#18181B]":"bg-[#FBF8F1] text-[#52525B]"}`,children:[S.jsx(pf,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:"Money In"})]}),S.jsxs("button",{type:"button","data-testid":"entry-type-out","aria-pressed":l==="out",onClick:()=>y("out"),className:`zine-btn flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${l==="out"?"bg-[#FF6B4A] text-white":"bg-[#FBF8F1] text-[#52525B]"}`,children:[S.jsx(mf,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:"Money Out"})]})]})]}),S.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-end",children:[S.jsxs("div",{className:"min-w-0",children:[S.jsxs("div",{className:"mb-1 flex items-center justify-between gap-2",children:[S.jsx("label",{htmlFor:"entry-date-field",className:"text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Date"}),S.jsx("button",{type:"button",onClick:()=>{Mt("click"),o($n()),w(null)},className:"rounded-md border border-[#18181B] bg-[#F3EFE4] px-2 py-0.5 text-[11px] font-bold text-[#18181B] hover:bg-[#FFD84D]",children:"Today"})]}),S.jsx("input",{id:"entry-date-field",type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"entry-date-input",value:s,onChange:N=>o(N.target.value),className:"zine-input font-mono-num w-full px-3 py-2 text-sm font-semibold"})]}),S.jsxs("div",{className:"min-w-0",children:[S.jsx("label",{htmlFor:"entry-amount-field",className:"mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Amount (₹)"}),S.jsx("input",{id:"entry-amount-field",type:"text",inputMode:"decimal",placeholder:"e.g. 250","data-testid":"entry-amount-input",value:m,onChange:N=>x(N.target.value),className:"zine-input font-mono-num w-full px-3 py-2 text-sm font-semibold"})]})]}),S.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2",children:[S.jsxs("div",{className:"min-w-0",children:[S.jsx("label",{htmlFor:"entry-category-field",className:"mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Category"}),S.jsx("select",{id:"entry-category-field","data-testid":"entry-category-select",value:d,onChange:N=>h(N.target.value),className:"zine-input w-full px-3 py-2 text-sm font-semibold",children:b.map(N=>S.jsx("option",{value:N,children:N},N))})]}),S.jsxs("div",{className:"min-w-0",children:[S.jsx("label",{htmlFor:"entry-note-field",className:"mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]",children:"Note (Optional)"}),S.jsx("input",{id:"entry-note-field",type:"text",placeholder:"e.g. Canteen samosa","data-testid":"entry-note-input",value:g,onChange:N=>v(N.target.value),className:"zine-input w-full px-3 py-2 text-sm font-semibold"})]})]}),M&&S.jsx("p",{role:"alert","data-testid":"entry-error",className:"rounded-xl border-2 border-[#18181B] bg-[#FFF1EE] px-3 py-2 text-xs font-bold text-[#C82A0E]",children:M}),S.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-1",children:[S.jsxs("button",{type:"submit","data-testid":"entry-submit-btn",className:"zine-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#3B5BFF] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#2E4AE6]",children:[S.jsx(tc,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:L?"Update Entry":"Add Entry"})]}),L&&S.jsxs("button",{type:"button","data-testid":"entry-cancel-edit-btn",onClick:()=>{Mt("click"),t()},className:"zine-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3.5 py-2.5 text-sm font-extrabold text-[#18181B] hover:bg-[#FFD84D]",children:[S.jsx(Fg,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),S.jsx("span",{children:"Cancel"})]})]})]})]})}function Qw({entries:r,allEntriesCount:e,allEntryCategories:t,filter:s,editingEntryId:o,onChangeFilter:l,onClearFilter:u,onEditEntry:d,onDeleteEntry:h}){const m=Ve.useMemo(()=>{const g=new Set([...ac,...fo,...t]);return Array.from(g)},[t]),x=s.type!=="all"||s.category!=="all"||s.dateFrom.trim()!==""||s.dateTo.trim()!==""||s.search.trim()!=="";return S.jsxs("section",{"data-testid":"entry-history-list","aria-labelledby":"history-heading",className:"zine-card min-w-0 bg-white p-4 sm:p-5",children:[S.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx("span",{"aria-hidden":"true",className:"flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#F3EFE4]",children:S.jsx(w_,{className:"h-4 w-4 text-[#18181B]"})}),S.jsxs("div",{children:[S.jsx("h2",{id:"history-heading",className:"font-display text-xl font-extrabold text-[#18181B]",children:"Ledger History"}),S.jsxs("p",{className:"text-xs font-semibold text-[#52525B]",children:["Showing"," ",S.jsx("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:r.length})," ","of"," ",S.jsx("span",{className:"font-mono-num tabular-nums font-bold text-[#18181B]",children:e})," ","entries (newest first)"]})]})]}),S.jsxs("button",{type:"button","data-testid":"filter-clear-btn",onClick:()=>{Mt("click"),u()},disabled:!x,className:"zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-1.5 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D] disabled:cursor-not-allowed disabled:opacity-50",children:[S.jsx(P_,{className:"h-3.5 w-3.5","aria-hidden":"true"}),S.jsx("span",{children:"Clear Filters"})]})]}),S.jsxs("div",{className:"mt-4 grid grid-cols-1 gap-2.5 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3 sm:grid-cols-2 lg:grid-cols-5",children:[S.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[S.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Type"}),S.jsxs("select",{"data-testid":"filter-type","aria-label":"Filter by type",value:s.type,onChange:g=>l({...s,type:g.target.value}),className:"zine-input w-full px-2.5 py-1.5 text-xs font-bold",children:[S.jsx("option",{value:"all",children:"All Types"}),S.jsx("option",{value:"in",children:"Money In"}),S.jsx("option",{value:"out",children:"Money Out"})]})]}),S.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[S.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Category"}),S.jsxs("select",{"data-testid":"filter-category","aria-label":"Filter by category",value:s.category,onChange:g=>l({...s,category:g.target.value}),className:"zine-input w-full px-2.5 py-1.5 text-xs font-bold",children:[S.jsx("option",{value:"all",children:"All Categories"}),m.map(g=>S.jsx("option",{value:g,children:g},g))]})]}),S.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[S.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"From Date"}),S.jsx("input",{type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"filter-date-from","aria-label":"Filter from date",value:s.dateFrom,onChange:g=>l({...s,dateFrom:g.target.value}),className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-xs font-semibold"})]}),S.jsxs("label",{className:"flex min-w-0 flex-col gap-1",children:[S.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"To Date"}),S.jsx("input",{type:"text",inputMode:"numeric",placeholder:"YYYY-MM-DD","data-testid":"filter-date-to","aria-label":"Filter to date",value:s.dateTo,onChange:g=>l({...s,dateTo:g.target.value}),className:"zine-input font-mono-num w-full px-2.5 py-1.5 text-xs font-semibold"})]}),S.jsxs("label",{className:"flex min-w-0 flex-col gap-1 sm:col-span-2 lg:col-span-1",children:[S.jsx("span",{className:"text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]",children:"Search"}),S.jsxs("div",{className:"relative",children:[S.jsx(N_,{className:"pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52525B]","aria-hidden":"true"}),S.jsx("input",{type:"text",placeholder:"Note, category...","data-testid":"filter-search","aria-label":"Search entries",value:s.search,onChange:g=>l({...s,search:g.target.value}),className:"zine-input w-full py-1.5 pl-8 pr-2.5 text-xs font-semibold"})]})]})]}),r.length===0?S.jsxs("div",{className:"mt-4 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#18181B]/35 bg-[#FBF8F1] px-4 py-10 text-center",children:[S.jsx("p",{className:"text-sm font-extrabold text-[#18181B]",children:e===0?"Your ledger is empty":"No entries match your active filters"}),S.jsx("p",{className:"mt-1 max-w-sm text-xs font-medium text-[#52525B]",children:e===0?"Log a pocket money or expense entry using the form to start tracking.":"Try clearing or widening your date range, category, or search term."})]}):S.jsx("ul",{className:"mt-4 space-y-2.5",children:r.map(g=>{const v=g.type==="in",M=o===g.id;return S.jsxs("li",{"data-testid":"entry-row","data-entry-id":g.id,className:`flex min-w-0 flex-col justify-between gap-3 rounded-xl border-2 border-[#18181B] p-3 transition-colors sm:flex-row sm:items-center ${M?"bg-[#FFFBEA] shadow-[3px_3px_0px_#18181B]":"bg-white hover:bg-[#FBF8F1]"}`,children:[S.jsxs("div",{className:"flex min-w-0 items-start gap-3",children:[S.jsx("span",{"aria-hidden":"true",className:`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] ${v?"bg-[#B8F26B] text-[#18181B]":"bg-[#FF6B4A] text-white"}`,children:v?S.jsx(pf,{className:"h-4 w-4"}):S.jsx(mf,{className:"h-4 w-4"})}),S.jsxs("div",{className:"min-w-0 flex-1",children:[S.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[S.jsx("span",{className:"text-sm font-extrabold text-[#18181B]",children:g.category}),S.jsx("span",{className:`zine-pill px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${v?"bg-[#B8F26B]/60 text-[#18181B]":"bg-[#FF6B4A]/20 text-[#18181B]"}`,children:v?"Money In":"Money Out"}),S.jsx("span",{className:"font-mono-num tabular-nums text-xs font-bold text-[#52525B]",children:g.date})]}),S.jsx("p",{className:"mt-0.5 break-words text-xs font-medium text-[#52525B]",children:g.note?g.note:"No note added"})]})]}),S.jsxs("div",{className:"flex shrink-0 items-center justify-between gap-3 sm:justify-end",children:[S.jsxs("span",{className:`font-mono-num tabular-nums text-base font-extrabold ${v?"text-[#15803D]":"text-[#C82A0E]"}`,children:[v?"+":"-",Xe(g.amount)]}),S.jsxs("div",{className:"flex items-center gap-1.5",children:[S.jsxs("button",{type:"button","data-testid":"entry-edit-btn","aria-label":`Edit ${g.category} entry from ${g.date}`,onClick:()=>{Mt("click"),d(g)},className:"zine-btn inline-flex items-center gap-1 rounded-lg bg-[#F3EFE4] px-2.5 py-1.5 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D]",children:[S.jsx(R_,{className:"h-3.5 w-3.5","aria-hidden":"true"}),S.jsx("span",{children:"Edit"})]}),S.jsxs("button",{type:"button","data-testid":"entry-delete-btn","aria-label":`Delete ${g.category} entry from ${g.date}`,onClick:()=>{Mt("delete"),h(g.id)},className:"zine-btn inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-extrabold text-[#C82A0E] hover:bg-[#FFF1EE]",children:[S.jsx(lo,{className:"h-3.5 w-3.5","aria-hidden":"true"}),S.jsx("span",{children:"Delete"})]})]})]})]},g.id)})})]})}function Pg(r,e,t){const s=new Blob([r],{type:t}),o=URL.createObjectURL(s),l=document.createElement("a");l.href=o,l.download=e,document.body.appendChild(l),l.click(),document.body.removeChild(l),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}function Jw(){var Z,pe,Me,_e;const[r,e]=Ve.useState(()=>ov()),[t,s]=Ve.useState(vl),[o,l]=Ve.useState(null),[u,d]=Ve.useState(()=>Ed()),[h,m]=Ve.useState(null),x=Ve.useRef(null),g=Ve.useRef(null),v=Ve.useRef(null),M=Ve.useRef(null);Ve.useEffect(()=>{yl(r)},[r]),Ve.useEffect(()=>{const ne=()=>{Ed()&&xf(),window.removeEventListener("pointerdown",ne),window.removeEventListener("keydown",ne)};return window.addEventListener("pointerdown",ne,{passive:!0}),window.addEventListener("keydown",ne),()=>{window.removeEventListener("pointerdown",ne),window.removeEventListener("keydown",ne),M.current!==null&&(window.clearTimeout(M.current),M.current=null)}},[]);const w=(ne,ve)=>{var ut,lt;const Ie=$n(),Je=ju(ne,Ie),rt=ju(ve,Ie),Tt=Je.badges.filter($e=>$e.unlocked).length,W=rt.badges.filter($e=>$e.unlocked).length;(!((ut=Je.goalProgress)!=null&&ut.isAchieved)&&!!((lt=rt.goalProgress)!=null&&lt.isAchieved)||W>Tt)&&(M.current!==null&&window.clearTimeout(M.current),M.current=window.setTimeout(()=>{Mt("celebrate"),M.current=null},220))},b=(ne,ve=!1)=>{e(Ie=>{const Je=ne(Ie);return yl(Je),ve&&w(Ie,Je),Je})},y=$n(),_=Ve.useMemo(()=>ju(r,y),[r,y]),L=Ve.useMemo(()=>X_(r,_,y),[r,_,y]),N=Ve.useMemo(()=>$_(r,_,y),[r,_,y]),R=Ve.useMemo(()=>sv(r.entries,t),[r.entries,t]),X=Ve.useMemo(()=>Array.from(new Set(r.entries.map(ne=>ne.category))),[r.entries]),U=Ve.useMemo(()=>o?r.entries.find(ne=>ne.id===o)??null:null,[r.entries,o]),I=r.entries.length===0&&!r.goal&&!r.monthlyBudget,H=Ve.useMemo(()=>{const ne=y.slice(0,7),ve=r.entries.reduce((Ie,Je)=>Je.type==="out"&&Je.date.slice(0,7)===ne?Ie+Je.amount:Ie,0);return Ft(ve)},[r.entries,y]),P=_.monthlyBudget?_.monthlyBudget.thisMonthSpent:H,C=(ne,ve)=>{const Ie=Date.now(),Je=ve??fv();Mt(ve?"edit":ne.type==="in"?"coin":"spend"),b(rt=>{if(ve){const W=rt.entries.map(Vt=>Vt.id===ve?{...Vt,date:ne.date,type:ne.type,category:ne.category,amount:ne.amount,note:ne.note,updatedAt:Ie}:Vt);return{...rt,entries:Br(W)}}const Tt={id:Je,date:ne.date,type:ne.type,category:ne.category,amount:ne.amount,note:ne.note,createdAt:Ie,updatedAt:Ie};return{...rt,entries:Br([Tt,...rt.entries])}},!0),m({id:Je,type:ne.type,timestamp:Ie}),l(null)},O=ne=>{var ve;l(ne.id),(ve=x.current)==null||ve.scrollIntoView({behavior:"smooth",block:"nearest"})},te=ne=>{b(ve=>({...ve,entries:ve.entries.filter(Ie=>Ie.id!==ne)})),o===ne&&l(null)},q=ne=>{Mt("edit"),b(ve=>({...ve,goal:ne}),!0)},de=()=>{b(ne=>({...ne,goal:null}))},ue=ne=>{b(ve=>({...ve,monthlyBudget:ne}),!0)},se=()=>{b(ne=>({...ne,monthlyBudget:null}))},fe=ne=>{b(ve=>({...ve,studentName:ne}))},z=()=>{const ne=!u;J_(ne),d(ne),ne&&Mt("toggle",{force:!0})},ce=()=>{const ne=cv(r);Pg(ne,`moneywise-backup-${$n()}.json`,"application/json")},le=()=>{const ne=dv(r.entries);Pg(ne,`moneywise-ledger-${$n()}.csv`,"text/csv;charset=utf-8")},k=ne=>{const ve=uv(ne);return ve.ok?(yl(ve.value),e(ve.value),s(vl),l(null),m(null),{ok:!0,count:ve.value.entries.length}):ve},re=()=>{lv();const ne=ro();yl(ne),e(ne),s(vl),l(null),m(null)},Pe=(ne,ve)=>{var Ie;Mt("click"),(Ie=ne.current)==null||Ie.scrollIntoView({behavior:"smooth",block:"center"}),window.setTimeout(()=>{var rt;const Je=(rt=ne.current)==null?void 0:rt.querySelector(ve);Je==null||Je.focus({preventScroll:!0})},320)};return S.jsxs("div",{className:"min-h-screen w-full overflow-x-hidden bg-[#FBF8F1] text-[#18181B]",children:[S.jsx(hv,{studentName:r.studentName,entriesCount:r.entries.length,soundEnabled:u,onToggleSound:z,onUpdateStudentName:fe,onExportJson:ce,onExportCsv:le,onImportJson:k,onClearAllData:re}),S.jsxs("main",{className:"mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6",children:[I&&S.jsxs("section",{"data-testid":"welcome-onboarding","aria-label":"Getting started with MoneyWise",className:"zine-card flex flex-col gap-3 bg-[#FFFBEA] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5",children:[S.jsxs("div",{className:"min-w-0",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx("span",{"aria-hidden":"true",className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FFD84D]",children:S.jsx(Ig,{className:"h-4 w-4 text-[#18181B]"})}),S.jsx("h2",{className:"font-display text-lg font-extrabold text-[#18181B] sm:text-xl",children:"Ready for your real numbers"})]}),S.jsx("p",{className:"mt-1 text-xs font-semibold text-[#52525B] sm:text-sm",children:"No demo data is loaded. Everything you add stays privately in this browser — export a backup anytime from Data & Backup."})]}),S.jsxs("div",{className:"flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap",children:[S.jsxs("button",{type:"button",onClick:()=>Pe(g,'[data-testid="goal-title-input"]'),className:"zine-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FFD84D] px-3 py-2 text-xs font-extrabold text-[#18181B]",children:[S.jsx("span",{children:"1. Set Goal"}),S.jsx(Gu,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"})]}),S.jsxs("button",{type:"button",onClick:()=>Pe(x,'[data-testid="entry-amount-input"]'),className:"zine-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#3B5BFF] px-3 py-2 text-xs font-extrabold text-white",children:[S.jsx("span",{children:"2. Log Entry"}),S.jsx(Gu,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"})]}),S.jsxs("button",{type:"button",onClick:()=>Pe(v,'[data-testid="budget-limit-input"]'),className:"zine-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#B8F26B] px-3 py-2 text-xs font-extrabold text-[#18181B]",children:[S.jsx("span",{children:"3. Set Budget"}),S.jsx(Gu,{className:"h-3.5 w-3.5 shrink-0","aria-hidden":"true"})]})]})]}),S.jsxs("section",{"aria-label":"Dashboard overview and 3D savings vault",className:"grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start",children:[S.jsxs("div",{className:"min-w-0 space-y-4 lg:col-span-7",children:[S.jsx(pv,{totalReceived:_.totalReceived,totalSpent:_.totalSpent,currentBalance:_.currentBalance}),S.jsx("div",{ref:g,children:S.jsx(mv,{goal:r.goal,progress:_.goalProgress,onUpdateGoal:q,onClearGoal:de})})]}),S.jsx("div",{className:"min-w-0 lg:col-span-5",children:S.jsx(Vw,{progressPercent:((Z=_.goalProgress)==null?void 0:Z.progressPercent)??0,currentBalance:_.currentBalance,goalTarget:((pe=r.goal)==null?void 0:pe.targetAmount)??null,goalTitle:((Me=r.goal)==null?void 0:Me.title)??"",streakDays:_.noSpendStreak.currentStreak,budgetStatus:((_e=_.monthlyBudget)==null?void 0:_e.status)??"unset",lastImpulse:h})})]}),S.jsx(gv,{alerts:L}),S.jsxs("section",{"aria-label":"Spending breakdown, monthly budget, and no-spend streak",className:"grid grid-cols-1 gap-6 lg:grid-cols-12",children:[S.jsx("div",{className:"min-w-0 lg:col-span-5",children:S.jsx(xv,{breakdown:_.categoryBreakdown,totalSpent:_.totalSpent})}),S.jsxs("div",{className:"grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-7",children:[S.jsx("div",{ref:v,className:"flex min-w-0 flex-col",children:S.jsx(jw,{budget:_.monthlyBudget,thisMonthSpent:P,onUpdateBudget:ue,onClearBudget:se})}),S.jsx(Ww,{streak:_.noSpendStreak})]})]}),S.jsxs("section",{"aria-label":"Savings milestones and local money coach",className:"grid grid-cols-1 gap-6 lg:grid-cols-12",children:[S.jsx("div",{className:"min-w-0 lg:col-span-5",children:S.jsx(Xw,{badges:_.badges})}),S.jsx("div",{className:"min-w-0 lg:col-span-7",children:S.jsx($w,{report:N})})]}),S.jsxs("section",{"aria-label":"Pocket money entry form and ledger history",className:"grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start",children:[S.jsx("div",{ref:x,className:"min-w-0 lg:col-span-5",children:S.jsx(Zw,{editingEntry:U,onSaveEntry:C,onCancelEdit:()=>l(null)},U?`edit-${U.id}-${U.updatedAt}`:"new-entry")}),S.jsx("div",{className:"min-w-0 lg:col-span-7",children:S.jsx(Qw,{entries:R,allEntriesCount:r.entries.length,allEntryCategories:X,filter:t,editingEntryId:o,onChangeFilter:s,onClearFilter:()=>s(vl),onEditEntry:O,onDeleteEntry:te})})]})]}),S.jsx("footer",{className:"mt-8 border-t-2 border-[#18181B] bg-[#F3EFE4] py-4",children:S.jsxs("div",{className:"mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 text-xs font-semibold text-[#52525B] sm:px-6",children:[S.jsxs("span",{children:["MoneyWise • Personal pocket ledger",r.studentName?` (${r.studentName})`:""," • Saved privately in browser storage"]}),S.jsx("span",{children:"Zero login • Zero servers • Zero external APIs"})]})})]})}d_.createRoot(document.getElementById("root")).render(S.jsx(Ve.StrictMode,{children:S.jsx(Jw,{})}));
