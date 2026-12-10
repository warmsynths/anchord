(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:f,getOwnPropertySymbols:p,getPrototypeOf:m}=Object,h=globalThis,g=h.trustedTypes,ee=g?g.emptyScript:``,_=h.reactiveElementPolyfillSupport,v=(e,t)=>e,y={toAttribute(e,t){switch(t){case Boolean:e=e?ee:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},te=(e,t)=>!l(e,t),ne={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:te};Symbol.metadata??=Symbol(`metadata`),h.litPropertyMetadata??=new WeakMap;var b=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ne){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ne}static _$Ei(){if(this.hasOwnProperty(v(`elementProperties`)))return;let e=m(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v(`properties`))){let e=this.properties,t=[...f(e),...p(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?y:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?y:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??te)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};b.elementStyles=[],b.shadowRootOptions={mode:`open`},b[v(`elementProperties`)]=new Map,b[v(`finalized`)]=new Map,_?.({ReactiveElement:b}),(h.reactiveElementVersions??=[]).push(`2.1.2`);var re=globalThis,ie=e=>e,ae=re.trustedTypes,oe=ae?ae.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,se=`$lit$`,x=`lit$${Math.random().toFixed(9).slice(2)}$`,ce=`?`+x,le=`<${ce}>`,S=document,C=()=>S.createComment(``),w=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ue=Array.isArray,de=e=>ue(e)||typeof e?.[Symbol.iterator]==`function`,fe=`[ 	
\f\r]`,T=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,pe=/-->/g,me=/>/g,E=RegExp(`>|${fe}(?:([^\\s"'>=/]+)(${fe}*=${fe}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),he=/'/g,ge=/"/g,_e=/^(?:script|style|textarea|title)$/i,D=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),O=Symbol.for(`lit-noChange`),k=Symbol.for(`lit-nothing`),ve=new WeakMap,A=S.createTreeWalker(S,129);function ye(e,t){if(!ue(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return oe===void 0?t:oe.createHTML(t)}var be=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=T;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===T?c[1]===`!--`?o=pe:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=E):(_e.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=E):o=me:o===E?c[0]===`>`?(o=i??T,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?E:c[3]===`"`?ge:he):o===ge||o===he?o=E:o===pe||o===me?o=T:(o=E,i=void 0);let d=o===E&&e[t+1].startsWith(`/>`)?` `:``;a+=o===T?n+le:l>=0?(r.push(s),n.slice(0,l)+se+n.slice(l)+x+d):n+x+(l===-2?t:d)}return[ye(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},xe=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=be(t,n);if(this.el=e.createElement(l,r),A.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=A.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(se)){let t=u[o++],n=i.getAttribute(e).split(x),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Te:r[1]===`?`?Ee:r[1]===`@`?De:we}),i.removeAttribute(e)}else e.startsWith(x)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(_e.test(i.tagName)){let e=i.textContent.split(x),t=e.length-1;if(t>0){i.textContent=ae?ae.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],C()),A.nextNode(),c.push({type:2,index:++a});i.append(e[t],C())}}}else if(i.nodeType===8){if(i.data===ce)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(x,e+1))!==-1;)c.push({type:7,index:a}),e+=x.length-1}}a++}}static createElement(e,t){let n=S.createElement(`template`);return n.innerHTML=e,n}};function j(e,t,n=e,r){if(t===O)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=w(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=j(e,i._$AS(e,t.values),i,r)),t}var Se=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??S).importNode(t,!0);A.currentNode=r;let i=A.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new Ce(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Oe(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=A.nextNode(),a++)}return A.currentNode=S,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},Ce=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=k,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=j(this,e,t),w(e)?e===k||e==null||e===``?(this._$AH!==k&&this._$AR(),this._$AH=k):e!==this._$AH&&e!==O&&this._(e):e._$litType$===void 0?e.nodeType===void 0?de(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==k&&w(this._$AH)?this._$AA.nextSibling.data=e:this.T(S.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=xe.createElement(ye(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Se(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ve.get(e.strings);return t===void 0&&ve.set(e.strings,t=new xe(e)),t}k(t){ue(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(C()),this.O(C()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ie(e).nextSibling;ie(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},we=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=k,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=k}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=j(this,e,t,0),a=!w(e)||e!==this._$AH&&e!==O,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=j(this,r[n+o],t,o),s===O&&(s=this._$AH[o]),a||=!w(s)||s!==this._$AH[o],s===k?e=k:e!==k&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===k?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Te=class extends we{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===k?void 0:e}},Ee=class extends we{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==k)}},De=class extends we{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=j(this,e,t,0)??k)===O)return;let n=this._$AH,r=e===k&&n!==k||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==k&&(n===k||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Oe=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){j(this,e)}};(0,re.litHtmlPolyfillSupport)?.(xe,Ce),(re.litHtmlVersions??=[]).push(`3.3.3`);var ke=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new Ce(t.insertBefore(C(),e),e,void 0,n??{})}return i._$AI(e),i},Ae=globalThis,M=class extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ke(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return O}};M._$litElement$=!0,M.finalized=!0,Ae.litElementHydrateSupport?.({LitElement:M}),(0,Ae.litElementPolyfillSupport)?.({LitElement:M}),(Ae.litElementVersions??=[]).push(`4.2.2`);var je=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},Me={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:te},Ne=(e=Me,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function Pe(e){return(t,n)=>typeof n==`object`?Ne(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function N(e){return Pe({...e,state:!0,attribute:!1})}var Fe=/^[A-G][#b]?/,Ie=[[/^m(?:in)?maj11/i,`mMaj11`],[/^m(?:in)?maj9/i,`mMaj9`],[/^m(?:in)?maj7/i,`mMaj7`],[/^maj11/i,`maj11`],[/^maj13/i,`maj13`],[/^maj9/i,`maj9`],[/^maj7/i,`maj7`],[/^m7b5/i,`m7b5`],[/^[oø]7/i,`m7b5`],[/^dim7/i,`dim7`],[/^°7/,`dim7`],[/^dim/i,`dim`],[/^[oø°]/,`dim`],[/^aug/i,`aug`],[/^\+/,`aug`],[/^m11/i,`m11`],[/^m13/i,`m13`],[/^m9/i,`m9`],[/^m6\/9/i,`m6/9`],[/^m69/i,`m6/9`],[/^m6/i,`m6`],[/^m7/i,`m7`],[/^min7/i,`m7`],[/^madd9/i,`mAdd9`],[/^6\/9/,`6/9`],[/^69/,`6/9`],[/^add9/i,`add9`],[/^7sus4/i,`7sus4`],[/^sus2/i,`sus2`],[/^sus4?/i,`sus4`],[/^6/,`6`],[/^9/,`9`],[/^11/,`11`],[/^13/,`13`],[/^7/,`7`],[/^maj/i,`maj`],[/^m(?!aj)/i,`min`],[/^-/,`min`]],Le=/([#b])(11|13|5|6|9)/g;function Re(e){return e.trim().replace(/♭/g,`b`).replace(/♯/g,`#`).replace(/Δ/g,`maj7`)}function P(e){let t=Re(e),n=Fe.exec(t);if(!n)throw Error(`parseChordSymbol: "${e}" does not start with a note name (A-G).`);let r=n[0],i=t.slice(r.length),a=`maj`;for(let[e,t]of Ie){let n=e.exec(i);if(n){a=t,i=i.slice(n[0].length);break}}let o=i.replace(/[(),\s]/g,``),s=[],c;for(Le.lastIndex=0;c=Le.exec(o);)s.push({accidental:c[1],degree:Number(c[2])});o=o.replace(Le,``);let l,u=o.indexOf(`/`);if(u>=0){let e=Fe.exec(o.slice(u+1));e&&(l=e[0])}return{symbol:e,root:r,quality:a,alterations:s,bass:l}}var ze=[0,1,2,3,4,5];function Be(e){for(let t of ze){let n=e.frets[t],r=e.fingers[t];if(n===`x`){if(r!==null)throw Error(`${e.symbol}: string ${t} is muted but has a finger (${r}).`)}else if(n===0){if(r!==0)throw Error(`${e.symbol}: string ${t} is open but finger is ${String(r)}, expected 0.`)}else if(n>0){if(r===null||r===0)throw Error(`${e.symbol}: string ${t} is fretted at ${n} but has no finger assigned.`)}else throw Error(`${e.symbol}: string ${t} has an invalid fret value ${String(n)}.`)}if(e.barre){let{fret:t,fromString:n,toString:r,finger:i}=e.barre;if(n>=r)throw Error(`${e.symbol}: barre fromString must be lower than toString.`);for(let a=n;a<=r;a++){let n=a;if(e.fingers[n]===i&&e.frets[n]!==t)throw Error(`${e.symbol}: barre claims finger ${i} on string ${n} at fret ${t}, but the shape has it at ${String(e.frets[n])}.`)}}}function F(e){let t=[];for(let n of ze){let r=e.frets[n],i=e.fingers[n];typeof r==`number`&&r>0&&i!==null&&i!==0&&t.push({string:n,fret:r,finger:i})}return t}function Ve(e){let t=F(e);return t.length?t.reduce((e,t)=>e+t.fret,0)/t.length:0}function He(e){let t=new Set;for(let n of F(e))t.add(n.finger);return t}function Ue(e){let t=F(e);if(!t.length)return 0;let n=e.barre?2:0,r=t.map(e=>e.fret),i=Math.max(...r)-Math.min(...r),a=He(e).size;return n+i+Math.max(0,a-1)*.5}function I(e,t,n,r){return{symbol:e,chord:P(e),frets:t,fingers:n,barre:r,family:`chords-db`}}var We=[I(`C`,[`x`,3,2,0,1,0],[null,3,2,0,1,0]),I(`C`,[3,3,5,5,5,3],[1,1,2,3,4,1],{fret:3,fromString:0,toString:5,finger:1}),I(`C`,[`x`,`x`,5,5,5,8],[null,null,1,1,1,4],{fret:5,fromString:2,toString:4,finger:1}),I(`C`,[8,10,10,9,8,8],[1,3,4,2,1,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Cm`,[`x`,3,1,0,1,3],[null,3,2,0,1,4]),I(`Cm`,[3,3,5,5,4,3],[1,1,3,4,2,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Cm`,[8,6,5,5,`x`,`x`],[4,2,1,1,null,null],{fret:5,fromString:2,toString:3,finger:1}),I(`Cm`,[8,10,10,8,8,8],[1,3,4,1,1,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Cdim`,[`x`,3,1,`x`,1,2],[null,4,1,null,2,3]),I(`Cdim`,[`x`,3,4,5,4,`x`],[null,1,2,4,3,null]),I(`Cdim`,[8,6,`x`,8,7,`x`],[3,1,null,4,2,null]),I(`Cdim`,[`x`,`x`,10,11,`x`,11],[null,null,1,2,null,3]),I(`Cdim7`,[`x`,`x`,1,2,1,2],[null,null,1,3,2,4]),I(`Cdim7`,[`x`,3,4,2,4,2],[null,2,3,1,4,1],{fret:2,fromString:3,toString:5,finger:1}),I(`Cdim7`,[8,`x`,7,8,7,`x`],[2,null,1,3,1,null],{fret:7,fromString:2,toString:4,finger:1}),I(`Cdim7`,[`x`,`x`,10,11,10,11],[null,null,1,3,1,4],{fret:10,fromString:2,toString:4,finger:1}),I(`Csus2`,[`x`,3,0,0,1,3],[null,3,0,0,1,4]),I(`Csus2`,[`x`,3,0,0,3,3],[null,1,0,0,2,3]),I(`Csus2`,[3,3,5,5,3,3],[1,1,3,4,1,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Csus2`,[8,`x`,0,7,8,8],[2,null,0,1,3,4]),I(`Csus4`,[`x`,3,3,0,1,1],[null,3,4,0,1,1],{fret:1,fromString:4,toString:5,finger:1}),I(`Csus4`,[3,3,5,5,6,3],[1,1,2,3,4,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Csus4`,[8,8,`x`,0,6,8],[2,3,null,0,1,4]),I(`Csus4`,[8,10,10,10,8,8],[1,2,3,4,1,1],{fret:8,fromString:0,toString:5,finger:1}),I(`C7sus4`,[`x`,3,3,3,1,1],[null,2,3,4,1,1],{fret:1,fromString:4,toString:5,finger:1}),I(`C7sus4`,[3,3,5,3,6,3],[1,1,3,1,4,1],{fret:3,fromString:0,toString:5,finger:1}),I(`C7sus4`,[`x`,`x`,5,5,6,6],[null,null,1,1,2,3],{fret:5,fromString:2,toString:3,finger:1}),I(`C7sus4`,[8,10,8,10,8,8],[1,3,1,4,1,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Caug`,[`x`,3,2,1,1,`x`],[null,3,2,1,1,null],{fret:1,fromString:3,toString:4,finger:1}),I(`Caug`,[`x`,3,6,5,5,`x`],[null,1,4,2,3,null]),I(`Caug`,[8,7,6,5,5,`x`],[4,3,2,1,1,null],{fret:5,fromString:3,toString:4,finger:1}),I(`Caug`,[`x`,`x`,10,9,9,8],[null,null,4,2,3,1]),I(`C6`,[`x`,3,2,2,1,0],[null,4,2,3,1,0]),I(`C6`,[`x`,3,5,5,5,5],[null,1,3,3,3,4]),I(`C6`,[8,`x`,7,9,8,`x`],[2,null,1,4,3,null]),I(`C6`,[8,`x`,10,9,10,8],[1,null,3,2,4,1],{fret:8,fromString:0,toString:5,finger:1}),I(`C6/9`,[`x`,3,2,2,3,3],[null,3,1,1,3,4],{fret:2,fromString:2,toString:3,finger:1}),I(`C6/9`,[`x`,3,0,0,5,5],[null,1,0,0,3,4]),I(`C6/9`,[8,7,7,7,8,8],[2,1,1,1,3,4],{fret:7,fromString:1,toString:3,finger:1}),I(`C6/9`,[`x`,10,10,9,10,10],[null,2,2,1,3,4]),I(`C7`,[`x`,3,2,3,1,0],[null,3,2,4,1,0]),I(`C7`,[3,3,5,3,5,3],[1,1,3,1,4,1],{fret:3,fromString:0,toString:5,finger:1}),I(`C7`,[`x`,`x`,5,5,5,6],[null,null,1,1,1,2],{fret:5,fromString:2,toString:4,finger:1}),I(`C7`,[8,10,8,9,8,8],[1,3,1,2,1,1],{fret:8,fromString:0,toString:5,finger:1}),I(`C7b5`,[`x`,`x`,2,3,1,2],[null,null,2,4,1,3]),I(`C7b5`,[`x`,3,4,3,5,`x`],[null,1,2,1,3,null],{fret:3,fromString:1,toString:3,finger:1}),I(`C7b5`,[8,`x`,8,9,7,0],[2,null,3,4,1,0]),I(`C7b5`,[`x`,`x`,10,11,11,12],[null,null,1,2,3,4]),I(`C7#5`,[`x`,3,2,3,`x`,4],[null,2,1,3,null,4]),I(`C7#5`,[`x`,3,6,3,5,4],[null,1,4,1,3,2],{fret:3,fromString:1,toString:3,finger:1}),I(`C7#5`,[8,`x`,8,9,9,0],[1,null,2,3,4,0]),I(`C7#5`,[`x`,`x`,10,13,11,12],[null,null,1,4,2,3]),I(`C9`,[0,3,2,0,3,0],[0,2,3,0,4,0]),I(`C9`,[3,3,2,3,3,3],[2,2,1,3,3,4]),I(`C9`,[8,7,8,7,8,8],[2,1,3,1,4,4],{fret:7,fromString:1,toString:3,finger:1}),I(`C9`,[8,10,8,7,8,10],[1,3,1,2,1,4],{fret:8,fromString:0,toString:4,finger:1}),I(`C9`,[`x`,`x`,10,9,11,10],[null,null,2,1,4,3]),I(`C9b5`,[`x`,3,2,3,3,2],[null,2,1,3,4,1],{fret:2,fromString:2,toString:5,finger:1}),I(`C9b5`,[`x`,3,4,3,3,0],[null,1,4,2,3,0]),I(`C9b5`,[8,7,8,7,7,8],[2,1,3,1,1,4],{fret:7,fromString:1,toString:4,finger:1}),I(`C9b5`,[8,9,8,9,`x`,10],[1,2,1,3,null,4],{fret:8,fromString:0,toString:2,finger:1}),I(`C9#5`,[`x`,3,2,3,3,4],[null,2,1,3,3,4]),I(`C9#5`,[`x`,3,0,3,5,4],[null,1,0,2,4,3]),I(`C9#5`,[6,5,6,5,5,6],[2,1,3,1,1,4],{fret:5,fromString:1,toString:4,finger:1}),I(`C9#5`,[8,7,8,7,9,`x`],[2,1,3,1,4,null],{fret:7,fromString:1,toString:3,finger:1}),I(`C7b9`,[`x`,3,2,3,2,3],[null,2,1,3,1,4],{fret:2,fromString:2,toString:4,finger:1}),I(`C7b9`,[8,7,8,6,`x`,`x`],[3,2,4,1,null,null]),I(`C7b9`,[8,`x`,8,9,8,9],[1,null,1,2,1,3],{fret:8,fromString:0,toString:4,finger:1}),I(`C7b9`,[`x`,`x`,10,9,11,9],[null,null,3,1,4,2]),I(`C7#9`,[`x`,3,2,3,4,`x`],[null,2,1,3,4,null]),I(`C7#9`,[`x`,3,5,3,4,0],[null,1,3,1,2,0],{fret:3,fromString:1,toString:3,finger:1}),I(`C7#9`,[8,10,8,9,8,11],[1,3,1,2,1,4],{fret:8,fromString:0,toString:4,finger:1}),I(`C7#9`,[`x`,`x`,10,9,11,11],[null,null,2,1,3,4]),I(`C11`,[`x`,3,2,3,1,1],[null,3,2,4,1,1],{fret:1,fromString:4,toString:5,finger:1}),I(`C11`,[`x`,3,3,3,5,3],[null,1,1,1,3,1],{fret:3,fromString:1,toString:5,finger:1}),I(`C11`,[8,7,0,0,6,6],[3,2,0,0,1,1],{fret:6,fromString:4,toString:5,finger:1}),I(`C11`,[8,8,8,9,8,8],[1,1,1,2,1,1],{fret:8,fromString:0,toString:5,finger:1}),I(`C9#11`,[`x`,3,2,3,3,2],[null,2,1,3,4,1],{fret:2,fromString:2,toString:5,finger:1}),I(`C9#11`,[`x`,3,4,3,5,3],[null,1,2,1,3,1],{fret:3,fromString:1,toString:5,finger:1}),I(`C9#11`,[8,7,8,7,7,8],[2,1,3,1,1,4],{fret:7,fromString:1,toString:4,finger:1}),I(`C9#11`,[`x`,`x`,10,11,11,12],[null,null,1,2,3,4]),I(`C13`,[`x`,3,2,3,5,5],[null,2,1,3,4,4],{fret:5,fromString:4,toString:5,finger:4}),I(`C13`,[3,3,3,3,5,5],[1,1,1,1,3,4],{fret:3,fromString:0,toString:3,finger:1}),I(`C13`,[8,7,7,7,8,6],[3,2,2,2,4,1],{fret:7,fromString:1,toString:3,finger:2}),I(`C13`,[8,10,8,9,10,8],[1,3,1,2,4,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Cmaj7`,[3,3,2,0,0,0],[2,3,1,0,0,0]),I(`Cmaj7`,[3,3,5,4,5,3],[1,1,3,2,4,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Cmaj7`,[`x`,`x`,5,5,5,7],[null,null,1,1,1,4],{fret:5,fromString:2,toString:4,finger:1}),I(`Cmaj7`,[`x`,`x`,10,12,12,12],[null,null,1,3,3,3],{fret:12,fromString:3,toString:5,finger:3}),I(`Cmaj7b5`,[`x`,3,2,4,0,2],[null,3,1,4,0,2]),I(`Cmaj7b5`,[`x`,3,4,4,5,`x`],[null,1,2,3,4,null]),I(`Cmaj7b5`,[8,7,9,9,7,7],[2,1,3,4,1,1],{fret:7,fromString:1,toString:5,finger:1}),I(`Cmaj7b5`,[`x`,`x`,10,11,12,12],[null,null,1,2,3,4]),I(`Cmaj7#5`,[`x`,3,2,1,0,0],[null,3,2,1,0,0]),I(`Cmaj7#5`,[`x`,3,6,4,5,0],[null,1,4,2,3,0]),I(`Cmaj7#5`,[8,7,6,5,0,0],[4,3,2,1,0,0]),I(`Cmaj7#5`,[8,11,10,9,0,0],[1,4,3,2,0,0]),I(`Cmaj9`,[`x`,3,0,0,0,0],[null,3,0,0,0,0]),I(`Cmaj9`,[3,3,2,4,3,`x`],[2,2,1,4,3,null]),I(`Cmaj9`,[0,5,5,5,5,7],[0,1,1,1,1,3],{fret:5,fromString:1,toString:4,finger:1}),I(`Cmaj9`,[8,`x`,9,9,8,10],[1,null,2,3,1,4],{fret:8,fromString:0,toString:4,finger:1}),I(`Cmaj11`,[`x`,3,2,0,0,1],[null,3,2,0,0,1]),I(`Cmaj11`,[`x`,3,3,0,0,0],[null,1,1,0,0,0],{fret:3,fromString:1,toString:2,finger:1}),I(`Cmaj11`,[8,7,9,0,6,0],[3,2,4,0,1,0]),I(`Cmaj11`,[8,8,9,9,8,8],[1,1,2,3,1,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Cmaj13`,[`x`,3,2,2,0,1],[null,4,2,3,0,1]),I(`Cmaj13`,[`x`,3,3,4,5,5],[null,1,1,2,3,4],{fret:3,fromString:1,toString:2,finger:1}),I(`Cmaj13`,[8,7,7,7,8,7],[2,1,1,1,3,1],{fret:7,fromString:1,toString:5,finger:1}),I(`Cmaj13`,[8,8,9,9,10,8],[1,1,2,3,4,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Cm6`,[`x`,3,1,2,1,3],[null,3,1,2,1,4],{fret:1,fromString:2,toString:4,finger:1}),I(`Cm6`,[`x`,3,5,`x`,4,5],[null,1,3,null,2,4]),I(`Cm6`,[8,`x`,7,8,8,8],[2,null,1,3,3,4]),I(`Cm6`,[8,10,10,8,10,8],[1,2,3,1,4,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Cm7`,[`x`,3,1,3,4,`x`],[null,2,1,3,4,null]),I(`Cm7`,[3,3,5,3,4,3],[1,1,3,1,2,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Cm7`,[`x`,`x`,5,5,4,6],[null,null,2,3,1,4]),I(`Cm7`,[8,10,8,8,8,8],[1,3,1,1,1,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Cm7b5`,[`x`,3,4,3,4,`x`],[null,1,3,2,4,null]),I(`Cm7b5`,[`x`,`x`,4,5,4,6],[null,null,1,2,1,4],{fret:4,fromString:2,toString:4,finger:1}),I(`Cm7b5`,[8,9,10,8,11,8],[1,2,3,1,4,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Cm7b5`,[`x`,`x`,10,11,11,11],[null,null,1,3,3,3],{fret:11,fromString:3,toString:5,finger:3}),I(`Cm9`,[`x`,3,1,3,3,3],[null,2,1,3,4,4]),I(`Cm9`,[`x`,3,0,3,4,3],[null,1,0,2,4,3]),I(`Cm9`,[`x`,6,8,7,8,8],[null,1,3,2,4,4]),I(`Cm9`,[8,10,8,8,8,10],[1,3,1,1,1,4],{fret:8,fromString:0,toString:4,finger:1}),I(`Cm6/9`,[`x`,3,1,2,3,3],[null,3,1,2,4,4]),I(`Cm6/9`,[`x`,3,0,0,4,5],[null,1,0,0,2,4]),I(`Cm6/9`,[8,6,7,7,`x`,`x`],[4,1,2,3,null,null]),I(`Cm6/9`,[`x`,10,10,8,10,10],[null,2,2,1,3,4]),I(`Cm11`,[`x`,3,1,3,3,1],[null,2,1,3,4,1],{fret:1,fromString:2,toString:5,finger:1}),I(`Cm11`,[`x`,3,3,3,4,3],[null,1,1,1,2,1],{fret:3,fromString:1,toString:5,finger:1}),I(`Cm11`,[8,6,8,7,6,6],[3,1,4,2,1,1],{fret:6,fromString:1,toString:5,finger:1}),I(`Cm11`,[8,8,8,8,8,10],[1,1,1,1,1,4],{fret:8,fromString:0,toString:4,finger:1}),I(`Cmmaj7`,[`x`,3,1,0,0,`x`],[null,3,1,0,0,null]),I(`Cmmaj7`,[3,3,5,4,4,3],[1,1,4,2,3,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Cmmaj7`,[8,10,9,8,8,8],[1,3,2,1,1,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Cmmaj7`,[`x`,`x`,10,12,12,11],[null,null,1,3,4,2]),I(`Cmmaj7b5`,[`x`,3,`x`,4,4,2],[null,2,null,3,4,1]),I(`Cmmaj7b5`,[`x`,3,4,4,4,`x`],[null,1,2,3,4,null]),I(`Cmmaj7b5`,[8,9,9,8,`x`,8],[1,2,3,1,null,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Cmmaj7b5`,[`x`,`x`,10,11,12,11],[null,null,1,2,4,3]),I(`Cmmaj9`,[`x`,3,1,4,3,`x`],[null,2,1,4,3,null]),I(`Cmmaj9`,[`x`,3,0,4,4,3],[null,1,0,3,4,2]),I(`Cmmaj9`,[8,6,`x`,7,0,8],[3,1,null,2,0,4]),I(`Cmmaj9`,[8,10,9,8,8,10],[1,3,2,1,1,4],{fret:8,fromString:0,toString:4,finger:1}),I(`Cmmaj11`,[`x`,3,1,0,0,1],[null,3,1,0,0,2]),I(`Cmmaj11`,[3,3,3,4,4,3],[1,1,1,2,3,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Cmmaj11`,[8,8,9,8,8,10],[1,1,2,1,1,4],{fret:8,fromString:0,toString:4,finger:1}),I(`Cmmaj11`,[`x`,`x`,10,10,12,11],[null,null,1,1,3,2],{fret:10,fromString:2,toString:3,finger:1}),I(`Cadd9`,[`x`,3,2,0,3,0],[null,2,1,0,3,0]),I(`Cadd9`,[`x`,3,0,0,3,0],[null,1,0,0,3,0]),I(`Cadd9`,[8,7,0,0,8,0],[2,1,0,0,3,0]),I(`Cadd9`,[`x`,`x`,10,9,8,10],[null,null,3,2,1,4]),I(`Cmadd9`,[`x`,3,1,0,3,3],[null,2,1,0,3,4]),I(`Cmadd9`,[`x`,3,0,5,4,3],[null,1,0,4,3,2]),I(`Cmadd9`,[8,6,0,7,8,8],[3,1,0,2,4,4]),I(`Cmadd9`,[`x`,`x`,10,8,8,10],[null,null,3,1,1,4],{fret:8,fromString:3,toString:4,finger:1}),I(`C/E`,[0,3,2,0,1,0],[0,3,2,0,1,0]),I(`C/E`,[0,3,2,0,1,3],[0,3,2,0,1,4]),I(`C/E`,[`x`,7,5,5,8,8],[null,3,1,1,4,4],{fret:5,fromString:2,toString:3,finger:1}),I(`C/F`,[`x`,`x`,3,0,1,0],[null,null,3,0,1,0]),I(`C/F`,[1,3,2,0,1,0],[1,4,3,0,2,0]),I(`C/F`,[`x`,`x`,3,5,5,3],[null,null,1,3,4,2]),I(`C/G`,[3,3,2,0,1,0],[3,4,2,0,1,0]),I(`C/G`,[3,3,5,5,5,3],[1,1,2,3,4,1],{fret:3,fromString:0,toString:5,finger:1}),I(`C/G`,[3,3,2,5,5,`x`],[2,3,1,4,4,null],{fret:5,fromString:3,toString:4,finger:4}),I(`C#`,[`x`,4,3,1,2,1],[null,4,3,1,2,1],{fret:1,fromString:3,toString:5,finger:1}),I(`C#`,[4,4,6,6,6,4],[1,1,2,3,4,1],{fret:4,fromString:0,toString:5,finger:1}),I(`C#`,[9,8,6,6,6,9],[3,2,1,1,1,4],{fret:6,fromString:2,toString:4,finger:1}),I(`C#`,[9,11,11,10,9,9],[1,3,4,2,1,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#m`,[`x`,4,2,1,2,`x`],[null,4,2,1,3,null]),I(`C#m`,[4,4,6,6,5,4],[1,1,3,4,2,1],{fret:4,fromString:0,toString:5,finger:1}),I(`C#m`,[9,7,6,6,`x`,9],[3,2,1,1,null,4],{fret:6,fromString:2,toString:3,finger:1}),I(`C#m`,[9,11,11,9,9,9],[1,3,4,1,1,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#dim`,[`x`,4,2,`x`,2,3],[null,4,1,null,2,3]),I(`C#dim`,[`x`,4,5,6,5,`x`],[null,1,2,4,3,null]),I(`C#dim`,[9,7,`x`,9,8,`x`],[3,1,null,4,2,null]),I(`C#dim`,[`x`,`x`,11,12,`x`,12],[null,null,1,2,null,3]),I(`C#dim7`,[`x`,`x`,2,3,2,3],[null,null,1,3,2,4]),I(`C#dim7`,[`x`,4,5,3,5,3],[null,2,3,1,4,1],{fret:3,fromString:3,toString:5,finger:1}),I(`C#dim7`,[9,`x`,8,9,8,`x`],[2,null,1,3,1,null],{fret:8,fromString:2,toString:4,finger:1}),I(`C#dim7`,[`x`,`x`,11,12,11,12],[null,null,1,3,2,4]),I(`C#sus2`,[4,4,6,6,4,4],[1,1,3,4,1,1],{fret:4,fromString:0,toString:5,finger:1}),I(`C#sus2`,[9,11,11,`x`,9,11],[1,2,3,null,1,4],{fret:9,fromString:0,toString:4,finger:1}),I(`C#sus2`,[11,11,11,13,14,11],[1,1,1,3,4,1],{fret:11,fromString:0,toString:5,finger:1}),I(`C#sus4`,[`x`,4,4,1,2,`x`],[null,3,4,1,2,null]),I(`C#sus4`,[4,4,6,6,7,4],[1,1,2,3,4,1],{fret:4,fromString:0,toString:5,finger:1}),I(`C#sus4`,[9,11,11,11,9,9],[1,2,3,4,1,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#7sus4`,[`x`,4,4,4,2,2],[null,2,3,4,1,1],{fret:2,fromString:4,toString:5,finger:1}),I(`C#7sus4`,[4,4,6,4,7,4],[1,1,3,1,4,1],{fret:4,fromString:0,toString:5,finger:1}),I(`C#7sus4`,[`x`,`x`,`x`,6,7,7],[null,null,null,1,2,3]),I(`C#7sus4`,[9,11,9,11,9,9],[1,3,1,4,1,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#aug`,[`x`,4,4,4,2,2],[null,2,3,4,1,1],{fret:2,fromString:4,toString:5,finger:1}),I(`C#aug`,[4,4,6,4,7,4],[1,1,3,1,4,1],{fret:4,fromString:0,toString:5,finger:1}),I(`C#aug`,[9,8,7,6,6,`x`],[4,3,2,1,1,null],{fret:6,fromString:3,toString:4,finger:1}),I(`C#aug`,[9,`x`,11,10,10,9],[1,null,4,2,3,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#6`,[`x`,4,3,3,2,`x`],[null,4,2,3,1,null]),I(`C#6`,[`x`,4,6,6,6,6],[null,1,3,3,3,3],{fret:6,fromString:2,toString:5,finger:3}),I(`C#6`,[9,8,8,6,6,6],[4,2,3,1,1,1],{fret:6,fromString:3,toString:5,finger:1}),I(`C#6`,[9,`x`,11,10,11,9],[1,null,3,2,4,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#6/9`,[`x`,4,1,3,2,1],[null,4,1,3,2,1],{fret:1,fromString:2,toString:5,finger:1}),I(`C#6/9`,[`x`,4,3,3,4,4],[null,2,1,1,3,4],{fret:3,fromString:2,toString:3,finger:1}),I(`C#6/9`,[9,8,8,8,9,9],[2,1,1,1,3,4],{fret:8,fromString:1,toString:3,finger:1}),I(`C#6/9`,[`x`,`x`,11,10,11,11],[null,null,2,1,3,4]),I(`C#7`,[`x`,4,3,4,2,`x`],[null,3,2,4,1,null]),I(`C#7`,[`x`,4,6,4,6,4],[null,1,3,1,4,1],{fret:4,fromString:1,toString:5,finger:1}),I(`C#7`,[9,8,6,6,6,7],[4,3,1,1,1,2],{fret:6,fromString:2,toString:4,finger:1}),I(`C#7`,[9,11,9,10,9,9],[1,3,1,2,1,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#7b5`,[`x`,4,3,0,0,1],[null,4,3,0,0,1]),I(`C#7b5`,[`x`,4,5,4,6,`x`],[null,1,2,1,3,null],{fret:4,fromString:1,toString:3,finger:1}),I(`C#7b5`,[9,`x`,9,10,8,`x`],[2,null,3,4,1,null]),I(`C#7b5`,[`x`,`x`,12,13,13,14],[null,null,1,2,3,4]),I(`C#7#5`,[`x`,4,3,2,0,1],[null,4,3,2,0,1]),I(`C#7#5`,[`x`,4,7,4,6,5],[null,1,4,1,3,2],{fret:4,fromString:1,toString:3,finger:1}),I(`C#7#5`,[9,8,7,`x`,0,7],[4,3,1,null,0,2]),I(`C#7#5`,[9,`x`,9,10,10,`x`],[1,null,2,3,4,null]),I(`C#9`,[4,4,3,4,4,4],[2,2,1,3,3,4]),I(`C#9`,[9,8,9,8,`x`,`x`],[3,1,4,2,null,null]),I(`C#9`,[9,11,9,10,9,11],[1,3,1,2,1,4],{fret:9,fromString:0,toString:4,finger:1}),I(`C#9`,[`x`,`x`,11,10,12,11],[null,null,2,1,4,3]),I(`C#9b5`,[`x`,4,3,4,4,3],[null,2,1,3,4,1],{fret:3,fromString:2,toString:5,finger:1}),I(`C#9b5`,[9,8,9,8,8,9],[2,1,3,1,1,4],{fret:8,fromString:1,toString:4,finger:1}),I(`C#9b5`,[9,10,`x`,10,0,11],[1,2,null,3,0,4]),I(`C#9#5`,[`x`,4,3,4,4,5],[null,2,1,3,3,4]),I(`C#9#5`,[9,8,7,8,0,`x`],[4,2,1,3,0,null]),I(`C#9#5`,[9,8,9,8,10,`x`],[2,1,3,1,4,null],{fret:8,fromString:1,toString:3,finger:1}),I(`C#9#5`,[9,12,9,10,0,11],[1,4,1,2,0,3],{fret:9,fromString:0,toString:2,finger:1}),I(`C#7b9`,[`x`,4,3,4,3,4],[null,2,1,3,1,4],{fret:3,fromString:2,toString:4,finger:1}),I(`C#7b9`,[`x`,4,0,4,6,7],[null,1,0,2,3,4]),I(`C#7b9`,[9,8,9,7,0,`x`],[3,2,4,1,0,null]),I(`C#7b9`,[`x`,`x`,9,10,9,10],[null,null,1,3,2,4]),I(`C#7#9`,[`x`,4,3,4,2,0],[null,3,2,4,1,0]),I(`C#7#9`,[`x`,4,3,4,5,`x`],[null,2,1,3,4,null]),I(`C#7#9`,[`x`,8,9,9,9,9],[null,1,2,2,3,4]),I(`C#7#9`,[9,11,9,10,9,12],[1,3,1,2,1,4],{fret:9,fromString:0,toString:4,finger:1}),I(`C#11`,[`x`,4,3,0,0,4],[null,2,1,0,0,3]),I(`C#11`,[`x`,4,5,4,6,4],[null,1,2,1,3,1],{fret:4,fromString:1,toString:5,finger:1}),I(`C#11`,[9,8,9,8,8,9],[2,1,3,1,1,4],{fret:8,fromString:1,toString:4,finger:1}),I(`C#11`,[9,10,9,10,9,9],[1,2,1,3,1,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#9#11`,[`x`,3,2,0,0,3],[null,2,1,0,0,3]),I(`C#9#11`,[`x`,4,5,4,6,4],[null,1,2,1,3,1],{fret:4,fromString:1,toString:5,finger:1}),I(`C#9#11`,[9,8,9,8,8,9],[2,1,3,1,1,4],{fret:8,fromString:1,toString:4,finger:1}),I(`C#9#11`,[9,10,9,10,9,9],[1,2,1,3,1,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#13`,[`x`,4,3,3,0,2],[null,4,2,3,0,1]),I(`C#13`,[4,4,4,4,6,6],[1,1,1,1,3,4],{fret:4,fromString:0,toString:3,finger:1}),I(`C#13`,[9,8,8,8,9,7],[3,2,2,2,4,1],{fret:8,fromString:1,toString:3,finger:2}),I(`C#13`,[9,9,9,10,11,11],[1,1,1,2,3,4],{fret:9,fromString:0,toString:2,finger:1}),I(`C#maj7`,[`x`,4,3,1,1,1],[null,4,3,1,1,1],{fret:1,fromString:3,toString:5,finger:1}),I(`C#maj7`,[4,4,6,5,6,4],[1,1,3,2,4,1],{fret:4,fromString:0,toString:5,finger:1}),I(`C#maj7`,[`x`,`x`,`x`,6,6,8],[null,null,null,1,1,3],{fret:6,fromString:3,toString:4,finger:1}),I(`C#maj7`,[9,`x`,10,10,9,`x`],[1,null,3,4,2,null]),I(`C#maj7b5`,[`x`,4,3,5,6,3],[null,2,1,3,4,1],{fret:3,fromString:2,toString:5,finger:1}),I(`C#maj7b5`,[`x`,4,5,5,6,`x`],[null,1,2,3,4,null]),I(`C#maj7b5`,[9,8,10,10,8,8],[2,1,3,4,1,1],{fret:8,fromString:1,toString:5,finger:1}),I(`C#maj7b5`,[`x`,`x`,11,12,13,13],[null,null,1,2,3,4]),I(`C#maj7#5`,[1,4,3,2,1,1],[1,4,3,2,1,1],{fret:1,fromString:0,toString:5,finger:1}),I(`C#maj7#5`,[`x`,4,7,5,6,`x`],[null,1,4,2,3,null]),I(`C#maj7#5`,[`x`,`x`,11,10,10,8],[null,null,4,2,3,1]),I(`C#maj7#5`,[`x`,`x`,11,14,13,13],[null,null,1,4,2,3]),I(`C#maj9`,[`x`,4,1,1,1,1],[null,4,1,1,1,1],{fret:1,fromString:2,toString:5,finger:1}),I(`C#maj9`,[`x`,4,3,5,4,`x`],[null,2,1,4,3,null]),I(`C#maj9`,[9,8,10,8,9,8],[2,1,4,1,3,1],{fret:8,fromString:1,toString:5,finger:1}),I(`C#maj9`,[`x`,`x`,11,10,13,11],[null,null,2,1,4,3]),I(`C#maj11`,[`x`,4,3,5,2,2],[null,3,2,4,1,1],{fret:2,fromString:4,toString:5,finger:1}),I(`C#maj11`,[4,4,4,5,6,4],[1,1,1,2,3,1],{fret:4,fromString:0,toString:5,finger:1}),I(`C#maj11`,[9,8,`x`,`x`,7,8],[4,2,null,null,1,3]),I(`C#maj11`,[9,9,10,10,9,9],[1,1,2,3,1,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#maj13`,[`x`,4,4,5,6,6],[null,1,1,2,3,4],{fret:4,fromString:1,toString:2,finger:1}),I(`C#maj13`,[9,8,8,8,9,8],[2,1,1,1,3,1],{fret:8,fromString:1,toString:5,finger:1}),I(`C#maj13`,[9,9,10,10,11,9],[1,1,2,3,4,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#m6`,[`x`,4,2,3,2,4],[null,3,1,2,1,4],{fret:2,fromString:2,toString:4,finger:1}),I(`C#m6`,[`x`,`x`,6,6,5,6],[null,null,2,3,1,4]),I(`C#m6`,[9,`x`,8,9,9,`x`],[2,null,1,3,4,null]),I(`C#m6`,[9,11,11,9,11,9],[1,2,3,1,4,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#m7`,[`x`,4,6,4,5,4],[null,1,3,1,2,1],{fret:4,fromString:1,toString:5,finger:1}),I(`C#m7`,[`x`,`x`,6,6,5,7],[null,null,2,3,1,4]),I(`C#m7`,[9,11,9,9,9,9],[1,4,1,1,1,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#m7`,[`x`,`x`,11,13,12,12],[null,null,1,4,2,3]),I(`C#m7b5`,[`x`,4,5,4,5,`x`],[null,1,3,2,4,null]),I(`C#m7b5`,[`x`,`x`,5,6,5,7],[null,null,1,2,1,4],{fret:5,fromString:2,toString:4,finger:1}),I(`C#m7b5`,[9,`x`,9,9,8,`x`],[2,null,3,4,1,null]),I(`C#m7b5`,[`x`,`x`,11,12,12,12],[null,null,1,2,2,2],{fret:12,fromString:3,toString:5,finger:2}),I(`C#m9`,[`x`,4,2,4,4,4],[null,2,1,3,4,4]),I(`C#m9`,[`x`,6,6,6,5,7],[null,2,2,3,1,4]),I(`C#m9`,[`x`,7,9,8,9,9],[null,1,3,2,4,4]),I(`C#m9`,[9,11,9,9,9,11],[1,3,1,1,1,4],{fret:9,fromString:0,toString:4,finger:1}),I(`C#m6/9`,[`x`,4,1,3,2,0],[null,4,1,3,2,0]),I(`C#m6/9`,[`x`,4,2,3,4,`x`],[null,3,1,2,4,null]),I(`C#m6/9`,[9,7,8,8,`x`,0],[4,1,2,3,null,0]),I(`C#m6/9`,[`x`,11,11,9,11,11],[null,2,2,1,3,4]),I(`C#m11`,[`x`,4,2,4,2,2],[null,2,1,3,1,1],{fret:2,fromString:2,toString:5,finger:1}),I(`C#m11`,[9,7,9,8,7,7],[3,1,4,2,1,1],{fret:7,fromString:1,toString:5,finger:1}),I(`C#m11`,[9,9,9,9,9,11],[1,1,1,1,1,4],{fret:9,fromString:0,toString:4,finger:1}),I(`C#m11`,[`x`,`x`,11,11,12,12],[null,null,1,1,2,3],{fret:11,fromString:2,toString:3,finger:1}),I(`C#mmaj7`,[`x`,4,2,1,1,`x`],[null,4,2,1,1,null],{fret:1,fromString:3,toString:4,finger:1}),I(`C#mmaj7`,[4,4,6,5,5,4],[1,1,4,2,3,1],{fret:4,fromString:0,toString:5,finger:1}),I(`C#mmaj7`,[9,11,10,9,9,9],[1,3,2,1,1,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#mmaj7`,[`x`,11,11,13,13,12],[null,1,1,3,4,2],{fret:11,fromString:1,toString:2,finger:1}),I(`C#mmaj7b5`,[`x`,4,2,0,1,0],[null,4,2,0,1,0]),I(`C#mmaj7b5`,[`x`,4,5,5,5,`x`],[null,1,2,3,4,null]),I(`C#mmaj7b5`,[9,10,10,9,`x`,9],[1,2,2,1,null,1],{fret:9,fromString:0,toString:5,finger:1}),I(`C#mmaj7b5`,[`x`,`x`,11,12,13,12],[null,null,1,2,4,3]),I(`C#mmaj9`,[`x`,4,1,1,1,0],[null,4,1,1,1,0],{fret:1,fromString:2,toString:4,finger:1}),I(`C#mmaj9`,[`x`,4,2,5,4,0],[null,2,1,4,3,0]),I(`C#mmaj9`,[4,4,6,5,4,0],[1,1,4,3,2,0]),I(`C#mmaj9`,[9,11,10,9,9,11],[1,3,2,1,1,4],{fret:9,fromString:0,toString:4,finger:1}),I(`C#mmaj11`,[`x`,4,2,5,4,2],[null,3,1,4,3,1],{fret:2,fromString:2,toString:5,finger:1}),I(`C#mmaj11`,[4,4,4,5,5,4],[1,1,1,2,3,1],{fret:4,fromString:0,toString:5,finger:1}),I(`C#mmaj11`,[9,9,10,9,9,11],[1,1,2,1,1,4],{fret:9,fromString:0,toString:4,finger:1}),I(`C#mmaj11`,[`x`,`x`,11,11,13,12],[null,null,1,1,3,2],{fret:11,fromString:2,toString:3,finger:1}),I(`C#add9`,[`x`,4,3,1,4,1],[null,3,2,1,4,1],{fret:1,fromString:3,toString:5,finger:1}),I(`C#add9`,[`x`,4,3,`x`,4,4],[null,2,1,null,3,4]),I(`C#add9`,[9,8,`x`,8,9,`x`],[3,1,null,2,4,null]),I(`C#add9`,[`x`,`x`,11,10,9,11],[null,null,3,2,1,4]),I(`C#madd9`,[`x`,4,2,1,4,`x`],[null,3,2,1,4,null]),I(`C#madd9`,[`x`,4,6,6,4,0],[null,1,3,4,2,0]),I(`C#madd9`,[9,7,`x`,8,9,0],[3,1,null,2,4,0]),I(`C#madd9`,[`x`,`x`,11,9,9,11],[null,null,3,1,1,4],{fret:9,fromString:3,toString:4,finger:1}),I(`D`,[`x`,`x`,0,2,3,2],[null,null,0,1,3,2]),I(`D`,[2,5,4,2,3,2],[1,4,3,1,2,1],{fret:2,fromString:0,toString:5,finger:1}),I(`D`,[5,5,7,7,7,5],[1,1,2,3,4,1],{fret:5,fromString:0,toString:5,finger:1}),I(`D`,[10,12,12,11,10,10],[1,3,4,2,1,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Dm`,[`x`,`x`,0,2,3,1],[null,null,0,2,3,1]),I(`Dm`,[5,5,7,7,6,5],[1,1,3,4,2,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Dm`,[`x`,8,7,7,6,`x`],[null,4,2,3,1,null]),I(`Dm`,[10,12,12,10,10,10],[1,3,4,1,1,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Ddim`,[`x`,`x`,0,1,`x`,1],[null,null,0,1,null,2]),I(`Ddim`,[`x`,5,3,`x`,3,4],[null,4,1,null,2,3]),I(`Ddim`,[`x`,5,6,7,6,`x`],[null,1,2,4,3,null]),I(`Ddim`,[10,8,`x`,10,9,`x`],[3,1,null,4,2,null]),I(`Ddim7`,[`x`,`x`,0,1,0,1],[null,null,0,2,0,3]),I(`Ddim7`,[`x`,5,6,4,6,4],[null,2,3,1,4,1],{fret:4,fromString:3,toString:5,finger:1}),I(`Ddim7`,[`x`,8,0,10,9,7],[null,2,0,4,3,1]),I(`Ddim7`,[10,11,12,10,12,10],[1,2,3,1,4,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Dsus2`,[`x`,`x`,0,2,3,0],[null,null,0,2,3,0]),I(`Dsus2`,[`x`,`x`,2,2,3,5],[null,null,1,1,2,4],{fret:2,fromString:2,toString:3,finger:1}),I(`Dsus2`,[5,5,7,7,5,5],[1,1,3,4,1,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Dsus2`,[`x`,7,7,7,10,10],[null,1,1,1,4,4],{fret:7,fromString:1,toString:3,finger:1}),I(`Dsus4`,[`x`,`x`,0,2,3,3],[null,null,0,1,2,3]),I(`Dsus4`,[`x`,5,0,0,3,5],[null,3,0,0,1,4]),I(`Dsus4`,[5,5,7,7,8,5],[1,1,2,3,4,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Dsus4`,[10,12,12,12,10,10],[1,2,3,4,1,1],{fret:10,fromString:0,toString:5,finger:1}),I(`D7sus4`,[`x`,`x`,0,2,1,3],[null,null,0,2,1,4]),I(`D7sus4`,[`x`,5,5,5,3,`x`],[null,2,3,4,1,null]),I(`D7sus4`,[5,5,7,5,8,5],[1,1,3,1,4,1],{fret:5,fromString:0,toString:5,finger:1}),I(`D7sus4`,[10,12,10,12,10,10],[1,3,1,4,1,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Daug`,[`x`,`x`,0,3,3,2],[null,null,0,2,3,1]),I(`Daug`,[`x`,5,4,3,3,`x`],[null,3,2,1,1,null],{fret:3,fromString:3,toString:4,finger:1}),I(`Daug`,[10,9,8,7,7,`x`],[4,3,2,1,1,null],{fret:7,fromString:3,toString:4,finger:1}),I(`Daug`,[10,`x`,12,11,11,`x`],[1,null,4,2,3,null]),I(`D6`,[`x`,`x`,0,2,0,2],[null,null,0,2,0,3]),I(`D6`,[`x`,5,4,4,3,`x`],[null,4,2,3,1,null]),I(`D6`,[`x`,5,7,7,7,7],[null,1,3,3,3,4]),I(`D6`,[7,9,7,7,10,7],[1,3,1,1,4,1],{fret:7,fromString:0,toString:5,finger:1}),I(`D6/9`,[`x`,5,4,2,0,0],[null,4,3,1,0,0]),I(`D6/9`,[`x`,5,4,4,5,5],[null,2,1,1,3,4],{fret:4,fromString:2,toString:3,finger:1}),I(`D6/9`,[10,9,9,9,10,10],[2,1,1,1,3,4],{fret:9,fromString:1,toString:3,finger:1}),I(`D6/9`,[`x`,12,12,11,12,12],[null,2,2,1,3,4]),I(`D7`,[`x`,`x`,0,2,1,2],[null,null,0,2,1,3]),I(`D7`,[`x`,5,4,5,3,`x`],[null,3,2,4,1,null]),I(`D7`,[5,5,7,5,7,5],[1,1,3,1,4,1],{fret:5,fromString:0,toString:5,finger:1}),I(`D7`,[10,12,10,11,10,10],[1,3,1,2,1,1],{fret:10,fromString:0,toString:5,finger:1}),I(`D7b5`,[`x`,`x`,0,1,1,2],[null,null,0,1,1,2],{fret:1,fromString:3,toString:4,finger:1}),I(`D7b5`,[`x`,`x`,4,5,3,4],[null,null,2,4,1,3]),I(`D7b5`,[`x`,5,6,5,7,`x`],[null,1,2,1,3,null],{fret:5,fromString:1,toString:3,finger:1}),I(`D7b5`,[10,`x`,10,11,9,`x`],[2,null,3,4,1,null]),I(`D7#5`,[`x`,`x`,0,3,1,2],[null,null,0,4,1,2]),I(`D7#5`,[`x`,5,4,5,`x`,6],[null,2,1,3,null,4]),I(`D7#5`,[`x`,5,8,5,7,6],[null,1,4,1,3,2],{fret:5,fromString:1,toString:3,finger:1}),I(`D7#5`,[10,`x`,10,11,11,`x`],[1,null,2,3,4,null]),I(`D9`,[5,5,4,5,5,5],[2,2,1,3,3,4]),I(`D9`,[`x`,7,0,7,7,8],[null,1,0,2,3,4]),I(`D9`,[10,9,10,9,10,`x`],[2,1,3,1,4,null],{fret:9,fromString:1,toString:3,finger:1}),I(`D9`,[10,12,10,11,10,12],[1,3,1,2,1,4],{fret:10,fromString:0,toString:4,finger:1}),I(`D9b5`,[`x`,5,4,5,5,4],[null,2,1,3,4,1],{fret:4,fromString:2,toString:5,finger:1}),I(`D9b5`,[`x`,5,6,5,7,0],[null,1,3,2,4,0]),I(`D9b5`,[10,9,10,9,9,10],[2,1,3,1,1,4],{fret:9,fromString:1,toString:4,finger:1}),I(`D9b5`,[10,11,10,11,`x`,12],[1,2,1,3,null,4],{fret:10,fromString:0,toString:2,finger:1}),I(`D9#5`,[`x`,5,4,5,5,6],[null,2,1,3,3,4]),I(`D9#5`,[`x`,7,0,5,7,6],[null,3,0,1,4,2]),I(`D9#5`,[10,9,10,9,11,`x`],[2,1,3,1,4,null],{fret:9,fromString:1,toString:3,finger:1}),I(`D9#5`,[10,`x`,10,11,11,0],[1,null,2,3,4,0]),I(`D7b9`,[`x`,`x`,0,5,4,2],[null,null,0,4,3,1]),I(`D7b9`,[`x`,5,4,5,4,5],[null,2,1,3,1,4],{fret:4,fromString:2,toString:4,finger:1}),I(`D7b9`,[`x`,6,0,5,7,5],[null,2,0,1,4,1],{fret:5,fromString:3,toString:5,finger:1}),I(`D7b9`,[10,9,10,8,`x`,`x`],[3,2,4,1,null,null]),I(`D7#9`,[`x`,5,4,5,6,`x`],[null,2,1,3,4,null]),I(`D7#9`,[0,0,0,10,7,8],[0,0,0,4,1,2]),I(`D7#9`,[`x`,8,7,7,7,8],[null,2,1,1,1,3],{fret:7,fromString:2,toString:4,finger:1}),I(`D7#9`,[10,12,10,11,10,13],[1,3,1,2,1,4],{fret:10,fromString:0,toString:4,finger:1}),I(`D11`,[`x`,`x`,0,0,1,2],[null,null,0,0,1,2]),I(`D11`,[`x`,5,4,5,3,3],[null,3,2,4,1,1],{fret:3,fromString:4,toString:5,finger:1}),I(`D11`,[`x`,5,5,5,7,5],[null,1,1,1,3,1],{fret:5,fromString:1,toString:5,finger:1}),I(`D11`,[`x`,9,7,7,8,8],[null,1,1,2,1,1],{fret:8,fromString:4,toString:5,finger:1}),I(`D9#11`,[`x`,`x`,0,1,1,2],[null,null,0,1,2,3]),I(`D9#11`,[`x`,5,4,5,5,4],[null,2,1,3,4,1],{fret:4,fromString:2,toString:5,finger:1}),I(`D9#11`,[`x`,9,0,7,9,8],[null,3,0,1,4,2]),I(`D9#11`,[10,9,10,9,9,10],[2,1,3,1,1,4],{fret:9,fromString:1,toString:4,finger:1}),I(`D13`,[`x`,`x`,0,4,1,2],[null,null,0,4,1,2]),I(`D13`,[5,5,5,5,7,7],[1,1,1,1,3,4],{fret:5,fromString:0,toString:3,finger:1}),I(`D13`,[10,9,0,9,0,8],[4,2,0,3,0,1]),I(`D13`,[10,`x`,10,11,12,`x`],[1,null,2,3,4,null]),I(`Dmaj7`,[`x`,`x`,0,2,2,2],[null,null,0,1,1,1],{fret:2,fromString:3,toString:5,finger:1}),I(`Dmaj7`,[`x`,5,4,2,2,2],[null,4,3,1,1,1],{fret:2,fromString:3,toString:5,finger:1}),I(`Dmaj7`,[5,5,7,6,7,5],[1,1,3,2,4,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Dmaj7`,[`x`,`x`,7,7,7,9],[null,null,1,1,1,4],{fret:7,fromString:2,toString:4,finger:1}),I(`Dmaj7b5`,[`x`,`x`,0,1,2,2],[null,null,0,1,2,3]),I(`Dmaj7b5`,[`x`,5,6,6,7,`x`],[null,1,2,3,4,null]),I(`Dmaj7b5`,[10,9,11,11,9,9],[2,1,3,4,1,1],{fret:9,fromString:1,toString:5,finger:1}),I(`Dmaj7b5`,[10,11,11,11,`x`,10],[1,2,3,4,null,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Dmaj7#5`,[`x`,`x`,0,3,2,2],[null,null,0,4,2,3]),I(`Dmaj7#5`,[2,5,4,3,2,2],[1,4,3,2,1,1],{fret:2,fromString:0,toString:5,finger:1}),I(`Dmaj7#5`,[`x`,5,0,6,7,6],[null,1,0,2,4,3]),I(`Dmaj7#5`,[`x`,`x`,0,11,11,9],[null,null,0,2,3,1]),I(`Dmaj9`,[`x`,5,2,2,2,2],[null,4,1,1,1,1],{fret:2,fromString:2,toString:5,finger:1}),I(`Dmaj9`,[`x`,5,4,6,4,`x`],[null,2,1,4,3,null]),I(`Dmaj9`,[`x`,9,0,9,7,9],[null,2,0,3,1,4]),I(`Dmaj9`,[10,`x`,11,11,10,12],[1,null,2,3,1,4],{fret:10,fromString:0,toString:4,finger:1}),I(`Dmaj11`,[`x`,`x`,0,0,2,2],[null,null,0,0,1,1],{fret:2,fromString:4,toString:5,finger:1}),I(`Dmaj11`,[5,5,5,6,7,5],[1,1,1,2,3,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Dmaj11`,[`x`,9,0,7,8,9],[null,3,0,1,2,4]),I(`Dmaj11`,[10,10,11,11,10,10],[1,1,2,3,1,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Dmaj13`,[`x`,`x`,0,4,2,2],[null,null,0,3,1,1],{fret:2,fromString:4,toString:5,finger:1}),I(`Dmaj13`,[`x`,5,4,4,2,0],[null,4,2,3,1,0]),I(`Dmaj13`,[`x`,5,5,6,7,7],[null,1,1,2,3,4],{fret:5,fromString:1,toString:2,finger:1}),I(`Dmaj13`,[10,9,9,9,10,9],[2,1,1,1,3,1],{fret:9,fromString:1,toString:5,finger:1}),I(`Dm6`,[`x`,`x`,0,2,0,1],[null,null,0,2,0,1]),I(`Dm6`,[`x`,5,3,4,3,5],[null,3,1,2,1,4],{fret:3,fromString:2,toString:4,finger:1}),I(`Dm6`,[`x`,5,7,`x`,6,7],[null,1,3,null,2,4]),I(`Dm6`,[10,`x`,9,10,10,10],[2,null,1,3,3,3]),I(`Dm7`,[`x`,`x`,0,2,1,1],[null,null,0,3,1,2]),I(`Dm7`,[5,5,7,5,6,5],[1,1,3,1,2,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Dm7`,[`x`,`x`,7,7,6,8],[null,null,2,3,1,4]),I(`Dm7`,[10,12,10,10,10,10],[1,3,1,1,1,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Dm7b5`,[`x`,`x`,0,1,1,1],[null,null,0,1,1,1],{fret:1,fromString:3,toString:5,finger:1}),I(`Dm7b5`,[`x`,5,3,5,3,4],[null,3,1,4,1,2],{fret:3,fromString:2,toString:4,finger:1}),I(`Dm7b5`,[`x`,5,6,5,6,`x`],[null,1,3,2,4,null]),I(`Dm7b5`,[`x`,8,0,10,9,8],[null,1,0,4,3,2]),I(`Dm9`,[1,0,0,2,1,0],[1,0,0,3,2,0]),I(`Dm9`,[`x`,5,3,5,5,5],[null,2,1,3,4,4]),I(`Dm9`,[`x`,5,7,5,6,0],[null,1,4,2,3,0]),I(`Dm9`,[10,12,10,10,10,12],[1,3,1,1,1,4],{fret:10,fromString:0,toString:4,finger:1}),I(`Dm6/9`,[`x`,5,3,2,0,0],[null,4,2,1,0,0]),I(`Dm6/9`,[`x`,5,3,4,5,0],[null,3,1,2,4,0]),I(`Dm6/9`,[`x`,7,0,7,6,7],[null,2,0,3,1,4]),I(`Dm6/9`,[`x`,12,12,10,12,12],[null,2,2,1,3,4]),I(`Dm11`,[`x`,`x`,0,0,1,1],[null,null,0,0,1,1],{fret:1,fromString:4,toString:5,finger:1}),I(`Dm11`,[`x`,5,3,5,5,3],[null,2,1,3,4,1],{fret:3,fromString:2,toString:5,finger:1}),I(`Dm11`,[10,8,10,9,8,8],[3,1,4,2,1,1],{fret:8,fromString:1,toString:5,finger:1}),I(`Dm11`,[10,10,10,10,10,12],[1,1,1,1,1,4],{fret:10,fromString:0,toString:4,finger:1}),I(`Dmmaj7`,[`x`,`x`,0,2,2,1],[null,null,0,2,3,1]),I(`Dmmaj7`,[`x`,5,3,2,2,0],[null,4,2,1,1,0],{fret:2,fromString:3,toString:4,finger:1}),I(`Dmmaj7`,[5,5,7,6,6,5],[1,1,4,2,3,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Dmmaj7`,[10,12,11,10,10,10],[1,3,2,1,1,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Dmmaj7b5`,[`x`,`x`,0,1,2,1],[null,null,0,1,3,2]),I(`Dmmaj7b5`,[4,5,6,6,6,`x`],[1,2,3,3,3,null],{fret:6,fromString:2,toString:4,finger:3}),I(`Dmmaj7b5`,[`x`,5,6,6,6,`x`],[null,1,2,3,4,null]),I(`Dmmaj7b5`,[10,11,11,10,`x`,10],[1,2,2,1,null,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Dmmaj9`,[`x`,5,3,6,5,0],[null,2,1,4,3,0]),I(`Dmmaj9`,[`x`,7,0,6,6,5],[null,4,0,2,3,1]),I(`Dmmaj9`,[`x`,8,0,9,10,9],[null,1,0,2,4,3]),I(`Dmmaj9`,[10,12,11,10,10,12],[1,3,2,1,1,4],{fret:10,fromString:0,toString:4,finger:1}),I(`Dmmaj11`,[`x`,`x`,0,0,2,1],[null,null,0,0,2,1]),I(`Dmmaj11`,[`x`,5,3,6,5,3],[null,2,1,4,3,1],{fret:3,fromString:2,toString:5,finger:1}),I(`Dmmaj11`,[5,5,5,7,7,5],[1,1,1,2,3,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Dmmaj11`,[10,10,11,10,10,12],[1,1,2,1,1,4],{fret:10,fromString:0,toString:4,finger:1}),I(`Dadd9`,[`x`,5,4,2,5,2],[null,3,2,1,4,1],{fret:2,fromString:3,toString:5,finger:1}),I(`Dadd9`,[`x`,5,7,7,7,0],[null,1,2,3,4,0]),I(`Dadd9`,[`x`,`x`,0,9,7,10],[null,null,0,3,1,4]),I(`Dadd9`,[`x`,`x`,12,11,10,12],[null,null,3,2,1,4]),I(`Dmadd9`,[`x`,5,3,2,3,0],[null,4,2,1,3,0]),I(`Dmadd9`,[`x`,5,3,2,5,`x`],[null,3,2,1,4,null]),I(`Dmadd9`,[`x`,5,7,7,6,0],[null,1,3,4,2,0]),I(`Dmadd9`,[`x`,`x`,12,10,10,12],[null,null,3,1,1,4],{fret:10,fromString:3,toString:4,finger:1}),I(`D/F#`,[2,0,0,2,3,2],[1,0,0,2,4,3]),I(`D/F#`,[2,5,4,2,3,2],[1,4,3,1,2,1],{fret:2,fromString:0,toString:5,finger:1}),I(`D/F#`,[`x`,`x`,4,2,3,5],[null,null,3,1,2,4]),I(`D/A`,[`x`,0,0,2,3,2],[null,0,0,1,3,2]),I(`D/A`,[5,5,7,7,7,5],[1,1,2,3,4,1],{fret:5,fromString:0,toString:5,finger:1}),I(`D/A`,[5,5,4,7,7,`x`],[2,3,1,4,4,null],{fret:7,fromString:3,toString:4,finger:4}),I(`D/Bb`,[`x`,1,0,2,3,2],[null,1,0,2,4,3]),I(`D/Bb`,[`x`,1,4,2,3,2],[null,1,4,2,3,2],{fret:2,fromString:3,toString:5,finger:2}),I(`D/Bb`,[6,5,7,7,7,`x`],[2,1,3,3,3,null],{fret:7,fromString:2,toString:4,finger:3}),I(`D/B`,[`x`,2,0,2,3,2],[null,1,0,2,4,3]),I(`D/B`,[`x`,2,4,2,3,2],[null,1,3,1,2,1],{fret:2,fromString:1,toString:5,finger:1}),I(`D/B`,[`x`,2,4,2,3,5],[null,1,3,1,2,4],{fret:2,fromString:1,toString:3,finger:1}),I(`D/C`,[`x`,3,0,2,3,2],[null,3,0,1,4,2]),I(`D/C`,[`x`,3,4,2,3,2],[null,2,4,1,3,1],{fret:2,fromString:3,toString:5,finger:1}),I(`D/C`,[8,5,7,7,7,`x`],[4,1,3,3,3,null],{fret:7,fromString:2,toString:4,finger:3}),I(`Eb`,[`x`,`x`,1,3,4,3],[null,null,1,2,4,3]),I(`Eb`,[`x`,6,5,3,4,3],[null,4,3,1,2,1],{fret:3,fromString:3,toString:5,finger:1}),I(`Eb`,[`x`,6,8,8,8,6],[null,1,2,3,4,1],{fret:6,fromString:1,toString:5,finger:1}),I(`Eb`,[`x`,`x`,8,8,8,11],[null,null,1,1,1,4],{fret:8,fromString:2,toString:4,finger:1}),I(`Ebm`,[`x`,`x`,1,3,4,2],[null,null,1,3,4,2]),I(`Ebm`,[`x`,`x`,4,3,4,2],[null,null,3,2,4,1]),I(`Ebm`,[6,6,8,8,7,6],[1,1,3,4,2,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Ebm`,[11,13,13,11,11,11],[1,3,4,1,1,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Ebdim`,[`x`,`x`,1,2,`x`,2],[null,null,1,2,null,3]),I(`Ebdim`,[`x`,6,4,`x`,4,5],[null,4,1,null,2,3]),I(`Ebdim`,[`x`,6,7,8,7,`x`],[null,1,2,4,3,null]),I(`Ebdim`,[11,9,`x`,11,10,`x`],[3,1,null,4,2,null]),I(`Ebdim7`,[`x`,`x`,1,2,1,2],[null,null,1,3,2,4]),I(`Ebdim7`,[`x`,6,7,5,7,5],[null,2,3,1,4,1],{fret:5,fromString:3,toString:5,finger:1}),I(`Ebdim7`,[`x`,`x`,7,8,7,8],[null,null,1,3,2,4]),I(`Ebdim7`,[11,`x`,10,11,10,`x`],[2,null,1,3,1,null],{fret:10,fromString:2,toString:4,finger:1}),I(`Ebsus2`,[1,1,1,3,4,1],[1,1,1,3,4,1],{fret:1,fromString:0,toString:5,finger:1}),I(`Ebsus2`,[6,6,8,8,6,6],[1,1,3,4,1,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Ebsus2`,[11,8,8,10,11,`x`],[3,1,1,2,4,null],{fret:8,fromString:1,toString:2,finger:1}),I(`Ebsus2`,[11,13,13,`x`,11,13],[1,2,3,null,1,4],{fret:11,fromString:0,toString:4,finger:1}),I(`Ebsus4`,[`x`,`x`,1,3,4,4],[null,null,1,2,3,4]),I(`Ebsus4`,[6,6,8,8,9,6],[1,1,2,3,4,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Ebsus4`,[`x`,`x`,8,8,9,`x`],[null,null,1,1,2,null],{fret:8,fromString:2,toString:3,finger:1}),I(`Ebsus4`,[11,13,13,13,11,11],[1,2,3,4,1,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Eb7sus4`,[`x`,`x`,1,3,2,4],[null,null,1,3,2,4]),I(`Eb7sus4`,[`x`,6,6,6,4,4],[null,2,3,4,1,1],{fret:4,fromString:4,toString:5,finger:1}),I(`Eb7sus4`,[6,6,8,6,9,6],[1,1,3,1,4,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Eb7sus4`,[11,13,11,13,11,11],[1,3,1,4,1,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Ebaug`,[`x`,`x`,5,4,4,3],[null,null,4,2,3,1]),I(`Ebaug`,[`x`,6,5,4,4,`x`],[null,3,2,1,1,null],{fret:4,fromString:3,toString:4,finger:1}),I(`Ebaug`,[11,10,9,8,8,`x`],[4,3,2,1,1,null],{fret:8,fromString:3,toString:4,finger:1}),I(`Ebaug`,[11,`x`,13,12,12,`x`],[1,null,4,2,3,null]),I(`Eb6`,[`x`,`x`,1,3,1,3],[null,null,1,3,1,4],{fret:1,fromString:2,toString:4,finger:1}),I(`Eb6`,[`x`,6,5,5,4,`x`],[null,4,2,3,1,null]),I(`Eb6`,[`x`,6,8,8,8,8],[null,1,3,3,3,3],{fret:8,fromString:2,toString:5,finger:3}),I(`Eb6`,[11,`x`,10,12,11,`x`],[2,null,1,4,3,null]),I(`Eb6/9`,[`x`,`x`,1,0,1,1],[null,null,2,0,3,4]),I(`Eb6/9`,[`x`,3,3,3,4,3],[null,1,1,1,2,1],{fret:3,fromString:1,toString:5,finger:1}),I(`Eb6/9`,[`x`,6,5,5,6,6],[null,2,1,1,3,4],{fret:5,fromString:2,toString:3,finger:1}),I(`Eb6/9`,[11,10,10,10,11,11],[2,1,1,1,3,4],{fret:10,fromString:1,toString:3,finger:1}),I(`Eb7`,[`x`,`x`,1,3,2,3],[null,null,1,3,2,4]),I(`Eb7`,[`x`,6,8,6,8,6],[null,1,3,1,4,1],{fret:6,fromString:1,toString:5,finger:1}),I(`Eb7`,[`x`,`x`,8,8,8,9],[null,null,1,1,1,2],{fret:8,fromString:2,toString:4,finger:1}),I(`Eb7`,[11,13,11,12,11,11],[1,3,1,2,1,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Eb7b5`,[`x`,`x`,1,2,2,3],[null,null,1,2,3,4]),I(`Eb7b5`,[`x`,`x`,5,6,4,5],[null,null,2,4,1,3]),I(`Eb7b5`,[11,`x`,11,12,10,`x`],[2,null,3,4,1,null]),I(`Eb7#5`,[`x`,`x`,1,4,2,3],[null,null,1,4,2,3]),I(`Eb7#5`,[`x`,6,9,6,8,7],[null,1,4,1,3,2],{fret:6,fromString:1,toString:3,finger:1}),I(`Eb7#5`,[11,10,11,0,0,9],[3,2,4,0,0,1]),I(`Eb7#5`,[11,`x`,11,12,12,`x`],[1,null,2,3,4,null]),I(`Eb9`,[`x`,`x`,1,0,2,1],[null,null,1,0,3,2]),I(`Eb9`,[`x`,6,5,6,6,6],[null,2,1,3,3,4]),I(`Eb9`,[11,10,11,10,`x`,`x`],[3,1,4,2,null,null]),I(`Eb9`,[11,13,11,12,11,13],[1,3,1,2,1,4],{fret:11,fromString:0,toString:4,finger:1}),I(`Eb9b5`,[`x`,6,5,6,6,5],[null,2,1,3,4,1],{fret:5,fromString:2,toString:5,finger:1}),I(`Eb9b5`,[`x`,6,7,0,6,9],[null,1,3,0,2,4]),I(`Eb9b5`,[11,12,11,12,`x`,13],[1,2,1,3,null,4],{fret:11,fromString:0,toString:2,finger:1}),I(`Eb9#5`,[3,4,3,4,4,3],[1,2,1,3,4,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Eb9#5`,[`x`,6,5,6,6,7],[null,2,1,3,3,4]),I(`Eb9#5`,[11,10,`x`,10,0,9],[4,2,null,3,0,1]),I(`Eb9#5`,[11,10,11,10,12,`x`],[2,1,3,1,4,null],{fret:10,fromString:1,toString:3,finger:1}),I(`Eb7b9`,[`x`,`x`,1,0,2,0],[null,null,2,0,4,0]),I(`Eb7b9`,[`x`,6,5,6,5,6],[null,2,1,3,1,4],{fret:5,fromString:2,toString:4,finger:1}),I(`Eb7b9`,[`x`,6,8,6,8,0],[null,1,3,1,4,0],{fret:6,fromString:1,toString:3,finger:1}),I(`Eb7b9`,[11,10,11,9,`x`,`x`],[3,2,4,1,null,null]),I(`Eb7#9`,[`x`,`x`,1,0,2,2],[null,null,2,0,3,4]),I(`Eb7#9`,[`x`,6,5,6,7,`x`],[null,2,1,3,4,null]),I(`Eb7#9`,[`x`,9,8,8,8,9],[null,2,1,1,1,3],{fret:8,fromString:2,toString:4,finger:1}),I(`Eb7#9`,[11,10,11,11,`x`,`x`],[2,1,3,4,null,null]),I(`Eb11`,[1,1,1,1,2,3],[1,1,1,1,2,3],{fret:1,fromString:0,toString:3,finger:1}),I(`Eb11`,[`x`,6,5,6,4,4],[null,3,2,4,1,1],{fret:4,fromString:4,toString:5,finger:1}),I(`Eb11`,[0,6,6,6,8,6],[0,1,1,1,3,1],{fret:6,fromString:1,toString:5,finger:1}),I(`Eb11`,[11,11,11,12,11,11],[1,1,1,2,1,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Eb9#11`,[`x`,`x`,1,2,2,3],[null,null,1,2,3,4]),I(`Eb9#11`,[`x`,6,5,6,6,5],[null,2,1,3,4,1],{fret:5,fromString:2,toString:5,finger:1}),I(`Eb9#11`,[`x`,6,7,6,8,`x`],[null,1,2,1,3,null],{fret:6,fromString:1,toString:3,finger:1}),I(`Eb9#11`,[11,10,11,10,10,11],[2,1,3,1,1,4],{fret:10,fromString:1,toString:4,finger:1}),I(`Eb13`,[`x`,6,5,6,8,8],[null,2,1,3,4,4],{fret:8,fromString:4,toString:5,finger:4}),I(`Eb13`,[6,6,6,6,8,8],[1,1,1,1,3,4],{fret:6,fromString:0,toString:3,finger:1}),I(`Eb13`,[11,10,10,0,9,9],[4,2,3,0,1,1],{fret:9,fromString:4,toString:5,finger:1}),I(`Eb13`,[11,11,11,12,13,13],[1,1,1,2,3,4],{fret:11,fromString:0,toString:2,finger:1}),I(`Ebmaj7`,[`x`,1,1,3,3,3],[null,1,1,3,3,3],{fret:3,fromString:3,toString:5,finger:3}),I(`Ebmaj7`,[`x`,6,5,3,3,3],[null,4,3,1,1,1],{fret:3,fromString:3,toString:5,finger:1}),I(`Ebmaj7`,[6,6,8,7,8,6],[1,1,3,2,4,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Ebmaj7`,[`x`,`x`,8,8,8,10],[null,null,1,1,1,4],{fret:8,fromString:2,toString:4,finger:1}),I(`Ebmaj7b5`,[`x`,`x`,1,2,3,3],[null,null,1,2,3,4]),I(`Ebmaj7b5`,[11,10,12,12,10,10],[2,1,3,4,1,1],{fret:10,fromString:1,toString:5,finger:1}),I(`Ebmaj7b5`,[11,12,12,12,`x`,11],[1,2,2,2,null,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Ebmaj7#5`,[3,6,5,4,3,3],[1,4,3,2,1,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Ebmaj7#5`,[`x`,6,5,7,`x`,7],[null,2,1,3,null,4]),I(`Ebmaj7#5`,[`x`,6,9,7,8,`x`],[null,1,4,2,3,null]),I(`Ebmaj7#5`,[11,`x`,12,12,12,11],[1,null,2,3,4,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Ebmaj9`,[`x`,6,3,3,3,3],[null,4,1,1,1,1],{fret:3,fromString:2,toString:5,finger:1}),I(`Ebmaj9`,[`x`,6,5,7,6,`x`],[null,2,1,4,3,null]),I(`Ebmaj9`,[`x`,8,8,8,8,10],[null,1,1,1,1,4],{fret:8,fromString:1,toString:4,finger:1}),I(`Ebmaj9`,[`x`,`x`,12,12,11,13],[null,null,2,3,1,4]),I(`Ebmaj11`,[`x`,`x`,1,1,3,3],[null,null,1,1,3,4],{fret:1,fromString:2,toString:3,finger:1}),I(`Ebmaj11`,[`x`,6,5,7,4,4],[null,3,2,4,1,1],{fret:4,fromString:4,toString:5,finger:1}),I(`Ebmaj11`,[6,6,6,7,8,6],[1,1,1,2,3,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Ebmaj11`,[11,11,12,12,11,11],[1,1,2,3,1,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Ebmaj13`,[`x`,3,1,0,3,`x`],[null,3,1,0,4,null]),I(`Ebmaj13`,[`x`,6,5,5,3,3],[null,4,2,3,1,1],{fret:3,fromString:4,toString:5,finger:1}),I(`Ebmaj13`,[`x`,6,6,7,8,8],[null,1,1,2,3,4],{fret:6,fromString:1,toString:2,finger:1}),I(`Ebmaj13`,[11,10,10,10,11,10],[2,1,1,1,3,1],{fret:10,fromString:1,toString:5,finger:1}),I(`Ebm6`,[`x`,1,1,3,1,2],[null,1,1,3,1,2],{fret:1,fromString:1,toString:4,finger:1}),I(`Ebm6`,[`x`,6,4,5,4,6],[null,3,1,2,1,4],{fret:4,fromString:2,toString:4,finger:1}),I(`Ebm6`,[`x`,`x`,8,8,7,8],[null,null,2,3,1,4]),I(`Ebm6`,[11,13,13,11,13,11],[1,2,3,1,4,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Ebm7`,[`x`,`x`,1,3,2,2],[null,null,1,4,2,3]),I(`Ebm7`,[6,6,8,6,7,6],[1,1,3,1,2,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Ebm7`,[`x`,`x`,8,8,7,9],[null,null,2,3,1,4]),I(`Ebm7`,[11,13,11,11,11,11],[1,4,1,1,1,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Ebm7b5`,[`x`,`x`,1,2,2,2],[null,null,1,2,2,2],{fret:2,fromString:3,toString:5,finger:2}),I(`Ebm7b5`,[`x`,6,7,6,7,`x`],[null,1,3,2,4,null]),I(`Ebm7b5`,[`x`,`x`,7,8,7,9],[null,null,1,2,1,4],{fret:7,fromString:2,toString:4,finger:1}),I(`Ebm7b5`,[11,`x`,11,11,10,`x`],[2,null,3,4,1,null]),I(`Ebm9`,[`x`,6,4,6,6,6],[null,2,1,3,4,4]),I(`Ebm9`,[`x`,`x`,8,10,7,9],[null,null,2,4,1,3]),I(`Ebm9`,[`x`,9,11,10,11,11],[null,1,3,2,4,4]),I(`Ebm9`,[11,13,11,11,11,13],[1,3,1,1,1,4],{fret:11,fromString:0,toString:4,finger:1}),I(`Ebm6/9`,[2,`x`,1,3,1,1],[2,null,1,3,1,1],{fret:1,fromString:2,toString:5,finger:1}),I(`Ebm6/9`,[`x`,6,4,5,6,`x`],[null,3,1,2,4,null]),I(`Ebm6/9`,[`x`,`x`,13,11,13,13],[null,null,2,1,3,4]),I(`Ebm11`,[`x`,`x`,1,1,2,2],[null,null,1,1,3,4],{fret:1,fromString:2,toString:3,finger:1}),I(`Ebm11`,[`x`,6,4,6,6,4],[null,2,1,3,4,1],{fret:4,fromString:2,toString:5,finger:1}),I(`Ebm11`,[11,9,11,10,9,9],[3,1,4,2,1,1],{fret:9,fromString:1,toString:5,finger:1}),I(`Ebm11`,[11,11,11,11,11,13],[1,1,1,1,1,4],{fret:11,fromString:0,toString:4,finger:1}),I(`Ebmmaj7`,[`x`,`x`,1,3,3,2],[null,null,1,3,4,2]),I(`Ebmmaj7`,[`x`,6,4,3,3,`x`],[null,4,3,1,2,null]),I(`Ebmmaj7`,[`x`,6,8,7,7,6],[null,1,4,2,3,1],{fret:6,fromString:1,toString:5,finger:1}),I(`Ebmmaj7`,[11,13,12,11,11,11],[1,3,2,1,1,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Ebmmaj7b5`,[`x`,`x`,1,2,3,2],[null,null,1,2,4,3]),I(`Ebmmaj7b5`,[5,6,7,7,7,`x`],[1,2,3,3,3,null],{fret:7,fromString:2,toString:4,finger:3}),I(`Ebmmaj7b5`,[`x`,6,7,7,7,`x`],[null,1,2,3,4,null]),I(`Ebmmaj7b5`,[11,12,12,11,`x`,11],[1,2,2,1,null,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Ebmmaj9`,[`x`,6,4,7,6,`x`],[null,2,1,4,3,null]),I(`Ebmmaj9`,[6,9,8,7,6,6],[1,4,3,2,1,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Ebmmaj9`,[11,9,12,10,`x`,`x`],[3,1,4,2,null,null]),I(`Ebmmaj9`,[11,13,12,11,11,13],[1,3,2,1,1,4],{fret:11,fromString:0,toString:4,finger:1}),I(`Ebmmaj11`,[`x`,1,1,1,3,2],[null,1,1,1,3,2],{fret:1,fromString:1,toString:3,finger:1}),I(`Ebmmaj11`,[`x`,6,4,7,6,4],[null,3,1,4,3,1],{fret:4,fromString:2,toString:5,finger:1}),I(`Ebmmaj11`,[6,6,6,7,7,6],[1,1,1,2,3,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Ebmmaj11`,[11,11,12,11,11,13],[1,1,2,1,1,4],{fret:11,fromString:0,toString:4,finger:1}),I(`Ebadd9`,[`x`,6,5,3,6,3],[null,3,2,1,4,1],{fret:3,fromString:3,toString:5,finger:1}),I(`Ebadd9`,[`x`,6,5,0,6,6],[null,2,1,0,3,4]),I(`Ebadd9`,[11,10,`x`,10,11,`x`],[3,1,null,2,4,null]),I(`Ebadd9`,[`x`,`x`,13,12,11,13],[null,null,3,2,1,4]),I(`Ebmadd9`,[`x`,`x`,4,3,4,1],[null,null,3,2,4,1]),I(`Ebmadd9`,[`x`,6,4,3,6,`x`],[null,3,2,1,4,null]),I(`Ebmadd9`,[`x`,6,4,`x`,6,6],[null,2,1,null,3,4]),I(`Ebmadd9`,[`x`,`x`,13,11,11,13],[null,null,3,1,1,4],{fret:11,fromString:3,toString:4,finger:1}),I(`E`,[0,2,2,1,0,0],[0,2,3,1,0,0]),I(`E`,[`x`,`x`,2,4,5,4],[null,null,1,2,4,3]),I(`E`,[4,7,6,4,5,4],[1,4,3,1,2,1],{fret:4,fromString:0,toString:5,finger:1}),I(`E`,[7,7,9,9,9,7],[1,1,2,3,4,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Em`,[0,2,2,0,0,0],[0,2,3,0,0,0]),I(`Em`,[0,2,2,4,5,3],[0,1,1,3,4,2],{fret:2,fromString:1,toString:2,finger:1}),I(`Em`,[7,7,9,9,8,7],[1,1,3,4,2,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Em`,[12,10,9,9,`x`,`x`],[4,3,1,2,null,null]),I(`Edim`,[`x`,`x`,2,3,`x`,3],[null,null,1,2,null,3]),I(`Edim`,[`x`,7,5,`x`,5,6],[null,4,1,null,2,3]),I(`Edim`,[`x`,7,8,9,8,`x`],[null,1,2,4,3,null]),I(`Edim`,[12,10,`x`,12,11,`x`],[3,1,null,4,2,null]),I(`Edim7`,[0,1,2,0,2,0],[0,1,2,0,3,0]),I(`Edim7`,[`x`,`x`,2,3,2,3],[null,null,1,3,2,4]),I(`Edim7`,[`x`,7,8,6,8,`x`],[null,2,3,1,4,null]),I(`Edim7`,[12,`x`,11,12,11,`x`],[2,null,1,3,1,null],{fret:11,fromString:2,toString:4,finger:1}),I(`Esus2`,[2,2,2,4,5,2],[1,1,1,3,4,1],{fret:2,fromString:0,toString:5,finger:1}),I(`Esus2`,[0,7,9,9,7,7],[0,1,3,4,1,1],{fret:7,fromString:1,toString:5,finger:1}),I(`Esus2`,[0,9,9,9,0,0],[0,1,2,3,0,0]),I(`Esus2`,[12,14,14,`x`,12,14],[1,3,4,null,1,4],{fret:12,fromString:0,toString:4,finger:1}),I(`Esus4`,[0,2,2,2,0,0],[0,2,3,4,0,0]),I(`Esus4`,[0,2,2,4,5,5],[0,1,1,2,3,4],{fret:2,fromString:1,toString:2,finger:1}),I(`Esus4`,[7,7,9,9,10,7],[1,1,2,3,4,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Esus4`,[`x`,`x`,9,9,10,0],[null,null,1,1,2,0],{fret:9,fromString:2,toString:3,finger:1}),I(`E7sus4`,[0,2,0,2,0,0],[0,2,0,3,0,0]),I(`E7sus4`,[`x`,7,7,7,5,5],[null,2,3,4,1,1],{fret:5,fromString:4,toString:5,finger:1}),I(`E7sus4`,[7,7,9,7,10,7],[1,1,3,1,4,1],{fret:7,fromString:0,toString:5,finger:1}),I(`E7sus4`,[`x`,`x`,9,9,10,10],[null,null,1,1,2,3],{fret:9,fromString:2,toString:3,finger:1}),I(`Eaug`,[0,3,2,1,1,0],[0,4,3,1,2,0]),I(`Eaug`,[`x`,7,6,5,5,`x`],[null,3,2,1,1,null],{fret:5,fromString:3,toString:4,finger:1}),I(`Eaug`,[`x`,7,10,9,9,`x`],[null,3,2,1,1,null]),I(`Eaug`,[12,11,10,9,9,0],[4,3,2,1,1,0],{fret:9,fromString:3,toString:4,finger:1}),I(`E6`,[0,2,2,1,2,0],[0,2,3,1,4,0]),I(`E6`,[0,2,2,4,2,4],[0,1,1,3,1,4],{fret:2,fromString:1,toString:4,finger:1}),I(`E6`,[`x`,7,6,6,5,`x`],[null,4,2,3,1,null]),I(`E6`,[`x`,7,9,9,9,9],[null,1,3,3,3,3],{fret:9,fromString:2,toString:5,finger:3}),I(`E6/9`,[0,2,2,1,2,2],[0,2,2,1,3,4]),I(`E6/9`,[`x`,7,6,6,7,7],[null,2,1,1,3,4],{fret:6,fromString:2,toString:3,finger:1}),I(`E6/9`,[`x`,9,9,9,9,9],[null,1,1,1,1,1],{fret:9,fromString:1,toString:5,finger:1}),I(`E6/9`,[0,11,11,11,12,12],[0,1,1,1,3,4],{fret:11,fromString:1,toString:3,finger:1}),I(`E7`,[0,2,0,1,0,0],[0,2,0,1,0,0]),I(`E7`,[`x`,7,6,7,5,`x`],[null,3,2,4,1,null]),I(`E7`,[7,7,9,7,9,7],[1,1,3,1,4,1],{fret:7,fromString:0,toString:5,finger:1}),I(`E7`,[`x`,`x`,9,9,9,10],[null,null,1,1,1,2],{fret:9,fromString:2,toString:4,finger:1}),I(`E7b5`,[0,1,0,1,3,0],[0,1,0,2,4,0]),I(`E7b5`,[`x`,`x`,2,3,3,4],[null,null,1,2,3,4]),I(`E7b5`,[`x`,`x`,6,7,5,6],[null,null,2,4,1,3]),I(`E7b5`,[`x`,7,8,7,9,`x`],[null,1,2,1,3,null],{fret:7,fromString:1,toString:3,finger:1}),I(`E7#5`,[0,3,0,1,1,0],[0,4,0,1,2,0]),I(`E7#5`,[`x`,`x`,2,5,3,4],[null,null,1,4,2,3]),I(`E7#5`,[`x`,7,10,7,9,8],[null,1,4,1,3,2],{fret:7,fromString:1,toString:3,finger:1}),I(`E7#5`,[12,`x`,12,13,13,`x`],[1,null,2,3,4,null]),I(`E9`,[0,2,0,1,0,2],[0,2,0,1,0,3]),I(`E9`,[4,`x`,2,4,3,2],[3,null,1,4,2,1],{fret:2,fromString:2,toString:5,finger:1}),I(`E9`,[7,7,6,7,7,7],[2,2,1,3,3,4]),I(`E9`,[0,9,9,9,9,10],[0,1,1,1,1,2],{fret:9,fromString:1,toString:4,finger:1}),I(`E9b5`,[0,1,2,1,3,2],[0,1,2,1,4,3],{fret:1,fromString:1,toString:3,finger:1}),I(`E9b5`,[0,5,4,3,3,4],[0,4,2,1,1,3],{fret:3,fromString:3,toString:4,finger:1}),I(`E9b5`,[`x`,7,6,7,7,6],[null,2,1,3,4,1],{fret:6,fromString:2,toString:5,finger:1}),I(`E9b5`,[0,9,8,7,9,0],[0,3,2,1,4,0]),I(`E9#5`,[0,3,0,1,3,2],[0,3,0,1,4,2]),I(`E9#5`,[0,5,4,5,5,4],[0,2,1,3,4,1],{fret:4,fromString:2,toString:5,finger:1}),I(`E9#5`,[`x`,7,6,7,7,8],[null,2,1,3,3,4]),I(`E9#5`,[0,9,10,9,9,10],[0,1,2,1,1,3],{fret:9,fromString:1,toString:4,finger:1}),I(`E7b9`,[0,2,0,1,0,1],[0,3,0,1,0,2]),I(`E7b9`,[0,5,0,4,6,4],[0,3,0,1,4,1],{fret:4,fromString:3,toString:5,finger:1}),I(`E7b9`,[`x`,7,6,7,6,7],[null,2,1,3,1,4],{fret:6,fromString:2,toString:4,finger:1}),I(`E7b9`,[12,11,12,10,`x`,`x`],[3,2,4,1,null,null]),I(`E7#9`,[0,2,0,1,0,3],[0,2,0,1,0,4]),I(`E7#9`,[0,5,0,0,3,4],[0,3,0,0,1,2]),I(`E7#9`,[`x`,7,6,7,8,`x`],[null,2,1,3,4,null]),I(`E7#9`,[0,10,9,9,9,10],[0,2,1,1,1,3],{fret:9,fromString:2,toString:4,finger:1}),I(`E11`,[0,0,0,1,0,0],[0,0,0,1,0,0]),I(`E11`,[0,0,4,4,3,4],[0,0,2,3,1,4]),I(`E11`,[`x`,7,6,7,5,5],[null,3,2,4,1,1],{fret:5,fromString:4,toString:5,finger:1}),I(`E11`,[`x`,7,7,7,9,7],[null,1,1,1,3,1],{fret:7,fromString:1,toString:5,finger:1}),I(`E9#11`,[0,1,0,1,0,0],[0,1,0,2,0,0]),I(`E9#11`,[0,5,0,3,5,4],[0,3,0,1,4,2]),I(`E9#11`,[`x`,7,6,7,7,6],[null,2,1,3,4,1],{fret:6,fromString:2,toString:5,finger:1}),I(`E9#11`,[12,11,12,11,11,12],[2,1,3,1,1,4],{fret:11,fromString:1,toString:4,finger:1}),I(`E13`,[0,2,0,1,2,0],[0,2,0,1,3,0]),I(`E13`,[0,0,0,1,2,2],[0,0,0,1,2,3]),I(`E13`,[0,5,6,6,5,0],[0,1,3,4,2,0]),I(`E13`,[7,7,7,7,9,9],[1,1,1,1,3,4],{fret:7,fromString:0,toString:3,finger:1}),I(`Emaj7`,[0,2,1,1,0,0],[0,3,1,2,0,0]),I(`Emaj7`,[`x`,`x`,2,4,4,4],[null,null,1,3,3,3],{fret:4,fromString:3,toString:5,finger:3}),I(`Emaj7`,[`x`,7,6,4,4,4],[null,4,3,1,1,1],{fret:4,fromString:3,toString:5,finger:1}),I(`Emaj7`,[7,7,9,8,9,7],[1,1,3,2,4,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Emaj7b5`,[0,1,1,1,4,0],[0,1,1,1,4,0],{fret:1,fromString:1,toString:3,finger:1}),I(`Emaj7b5`,[`x`,`x`,2,3,4,4],[null,null,1,2,3,4]),I(`Emaj7b5`,[`x`,7,8,8,9,`x`],[null,1,2,3,4,null]),I(`Emaj7b5`,[0,11,13,13,11,11],[0,1,3,4,1,1],{fret:11,fromString:1,toString:5,finger:1}),I(`Emaj7#5`,[0,3,2,1,4,4],[0,3,2,1,4,4],{fret:4,fromString:4,toString:5,finger:4}),I(`Emaj7#5`,[4,7,6,5,4,4],[1,4,3,2,1,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Emaj7#5`,[`x`,7,10,8,9,`x`],[null,1,4,2,3,null]),I(`Emaj7#5`,[0,11,10,9,9,11],[0,3,2,1,1,4],{fret:9,fromString:3,toString:4,finger:1}),I(`Emaj9`,[0,2,1,1,0,2],[0,3,1,2,0,4]),I(`Emaj9`,[4,2,2,4,4,2],[2,1,1,3,4,1],{fret:2,fromString:1,toString:5,finger:1}),I(`Emaj9`,[`x`,7,6,8,7,`x`],[null,2,1,4,3,null]),I(`Emaj9`,[`x`,`x`,9,11,9,11],[null,null,1,3,1,4],{fret:9,fromString:2,toString:4,finger:1}),I(`Emaj11`,[0,0,1,1,0,0],[0,0,1,2,0,0]),I(`Emaj11`,[0,0,6,4,4,5],[0,0,3,1,1,2],{fret:4,fromString:3,toString:4,finger:1}),I(`Emaj11`,[7,7,7,8,9,7],[1,1,1,2,3,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Emaj11`,[0,11,9,9,10,11],[0,3,1,1,2,4],{fret:9,fromString:2,toString:3,finger:1}),I(`Emaj13`,[0,2,1,1,2,2],[0,2,1,1,3,4],{fret:1,fromString:2,toString:3,finger:1}),I(`Emaj13`,[`x`,7,6,6,4,4],[null,4,2,3,1,1],{fret:4,fromString:4,toString:5,finger:1}),I(`Emaj13`,[`x`,7,7,8,9,9],[null,1,1,2,3,4],{fret:7,fromString:1,toString:2,finger:1}),I(`Emaj13`,[12,11,11,11,12,11],[2,1,1,1,3,1],{fret:11,fromString:1,toString:5,finger:1}),I(`Em6`,[0,2,2,0,2,0],[0,1,2,0,3,0]),I(`Em6`,[0,2,2,4,2,3],[0,1,1,3,1,2],{fret:2,fromString:1,toString:4,finger:1}),I(`Em6`,[`x`,7,5,6,5,7],[null,3,1,2,1,4],{fret:5,fromString:2,toString:4,finger:1}),I(`Em6`,[`x`,`x`,9,9,8,9],[null,null,2,3,1,4]),I(`Em7`,[0,2,2,0,3,0],[0,2,3,0,4,0]),I(`Em7`,[0,2,0,0,0,0],[0,2,0,0,0,0]),I(`Em7`,[0,2,2,4,3,3],[0,1,1,4,2,3],{fret:2,fromString:1,toString:2,finger:1}),I(`Em7`,[7,7,9,7,8,7],[1,1,3,1,2,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Em7`,[`x`,`x`,9,9,8,10],[null,null,2,3,1,4]),I(`Em7b5`,[0,1,2,3,3,3],[0,1,2,3,3,3],{fret:3,fromString:3,toString:5,finger:3}),I(`Em7b5`,[`x`,7,8,7,8,`x`],[null,1,3,2,4,null]),I(`Em7b5`,[`x`,`x`,8,9,8,10],[null,null,1,2,1,4],{fret:8,fromString:2,toString:4,finger:1}),I(`Em7b5`,[12,`x`,12,12,11,`x`],[2,null,3,4,1,null]),I(`Em9`,[0,2,0,0,0,2],[0,2,0,0,0,4]),I(`Em9`,[0,2,2,0,3,2],[0,1,2,0,4,3]),I(`Em9`,[`x`,7,5,7,7,7],[null,2,1,3,4,4]),I(`Em9`,[0,10,12,11,12,10],[0,1,3,2,4,1],{fret:10,fromString:1,toString:5,finger:1}),I(`Em6/9`,[0,2,2,0,2,2],[0,1,1,0,2,3]),I(`Em6/9`,[3,`x`,2,4,2,2],[2,null,1,3,1,1],{fret:2,fromString:2,toString:5,finger:1}),I(`Em6/9`,[`x`,7,5,6,7,7],[null,3,1,2,4,4]),I(`Em6/9`,[0,10,11,11,12,0],[0,1,2,3,4,0]),I(`Em11`,[0,0,0,0,0,2],[0,0,0,0,0,1]),I(`Em11`,[0,0,5,4,3,0],[0,0,3,2,1,0]),I(`Em11`,[`x`,7,5,7,7,5],[null,2,1,3,4,1],{fret:5,fromString:2,toString:5,finger:1}),I(`Em11`,[12,10,12,11,10,10],[3,1,4,2,1,1],{fret:10,fromString:1,toString:5,finger:1}),I(`Emmaj7`,[0,2,1,0,0,0],[0,2,1,0,0,0]),I(`Emmaj7`,[0,2,2,4,4,3],[0,1,1,3,4,2],{fret:2,fromString:1,toString:2,finger:1}),I(`Emmaj7`,[`x`,7,5,4,4,`x`],[null,4,2,1,1,null],{fret:4,fromString:3,toString:4,finger:1}),I(`Emmaj7`,[7,7,9,8,8,7],[1,1,4,2,3,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Emmaj7b5`,[0,1,1,0,`x`,0],[0,1,2,0,null,0]),I(`Emmaj7b5`,[`x`,`x`,2,3,4,3],[null,null,1,2,4,3]),I(`Emmaj7b5`,[6,7,8,8,8,`x`],[1,2,3,3,3,null],{fret:8,fromString:2,toString:4,finger:3}),I(`Emmaj7b5`,[`x`,7,8,8,8,`x`],[null,1,2,3,4,null]),I(`Emmaj9`,[0,2,1,0,0,2],[0,2,1,0,0,3]),I(`Emmaj9`,[0,`x`,4,4,4,3],[0,null,2,2,4,1]),I(`Emmaj9`,[0,10,9,8,7,0],[0,4,3,2,1,0]),I(`Emmaj9`,[12,14,13,12,12,14],[1,3,2,1,1,4],{fret:12,fromString:0,toString:4,finger:1}),I(`Emmaj11`,[0,0,1,0,0,2],[0,0,1,0,0,3]),I(`Emmaj11`,[`x`,2,2,2,4,3],[null,1,1,1,3,2],{fret:2,fromString:1,toString:3,finger:1}),I(`Emmaj11`,[`x`,7,5,8,7,5],[null,2,1,4,3,1],{fret:5,fromString:2,toString:5,finger:1}),I(`Emmaj11`,[7,7,7,8,8,7],[1,1,1,2,3,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Eadd9`,[0,2,2,1,0,2],[0,2,3,1,0,4]),I(`Eadd9`,[`x`,7,6,4,7,4],[null,3,2,1,4,1],{fret:4,fromString:3,toString:5,finger:1}),I(`Eadd9`,[`x`,7,6,`x`,7,7],[null,2,1,null,3,4]),I(`Eadd9`,[`x`,`x`,14,13,12,14],[null,null,3,2,1,4]),I(`Emadd9`,[`x`,`x`,3,1,1,3],[null,null,3,1,1,4],{fret:1,fromString:3,toString:4,finger:1}),I(`Emadd9`,[`x`,8,6,5,8,`x`],[null,3,2,1,4,null]),I(`Emadd9`,[`x`,8,6,0,6,8],[null,3,1,0,2,4]),I(`Emadd9`,[`x`,8,10,0,9,8],[null,1,4,0,3,2]),I(`E/B`,[`x`,2,2,1,0,0],[null,2,3,1,0,0]),I(`E/B`,[`x`,2,2,4,5,4],[null,1,1,3,4,3],{fret:2,fromString:1,toString:2,finger:1}),I(`E/B`,[7,7,9,9,9,7],[1,1,2,3,4,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Em/B`,[`x`,2,2,0,0,0],[null,1,2,0,0,0]),I(`Em/B`,[`x`,2,2,0,0,3],[null,1,2,0,0,3]),I(`Em/B`,[`x`,2,2,4,5,3],[null,1,1,3,4,2]),I(`E/C#`,[`x`,4,6,4,5,4],[null,1,3,1,2,1],{fret:4,fromString:1,toString:5,finger:1}),I(`E/C#`,[`x`,4,6,4,5,7],[null,1,3,1,2,4],{fret:4,fromString:1,toString:3,finger:1}),I(`E/C#`,[9,11,9,9,12,12],[1,3,1,1,4,4],{fret:9,fromString:0,toString:3,finger:1}),I(`Em/C#`,[`x`,4,2,0,0,0],[null,3,1,0,0,0]),I(`Em/C#`,[`x`,4,5,4,5,7],[null,1,2,1,3,4]),I(`Em/C#`,[9,10,9,12,12,12],[1,2,1,4,4,4],{fret:9,fromString:0,toString:2,finger:1}),I(`E/D`,[`x`,`x`,0,1,0,0],[null,null,0,1,0,0]),I(`E/D`,[`x`,5,6,4,5,4],[null,2,4,1,3,1],{fret:4,fromString:3,toString:5,finger:1}),I(`E/D`,[`x`,5,2,4,5,4],[null,3,1,2,4,2],{fret:4,fromString:3,toString:5,finger:2}),I(`Em/D`,[`x`,`x`,0,0,0,0],[null,null,0,0,0,0]),I(`Em/D`,[`x`,5,5,4,5,`x`],[null,2,3,1,4,null]),I(`Em/D`,[`x`,`x`,12,12,12,12],[null,null,1,1,1,1],{fret:12,fromString:2,toString:5,finger:1}),I(`E/D#`,[`x`,`x`,1,1,0,0],[null,null,1,2,0,0]),I(`E/D#`,[`x`,6,6,4,5,4],[null,3,4,1,2,1],{fret:4,fromString:3,toString:5,finger:1}),I(`E/D#`,[11,11,9,9,12,12],[2,3,1,1,4,4],{fret:9,fromString:2,toString:3,finger:1}),I(`Em/D#`,[`x`,`x`,1,0,0,0],[null,null,1,0,0,0]),I(`Em/D#`,[`x`,6,5,4,5,`x`],[null,4,2,1,3,null]),I(`Em/D#`,[`x`,6,9,9,8,`x`],[null,1,3,4,2,null]),I(`E/F`,[1,2,2,1,0,0],[1,3,4,2,0,0]),I(`E/F`,[`x`,`x`,3,1,0,0],[null,null,3,1,0,0]),I(`E/F`,[`x`,`x`,3,4,5,4],[null,null,1,2,4,3]),I(`E/F#`,[2,2,2,1,0,0],[2,3,4,1,0,0]),I(`E/F#`,[`x`,`x`,4,4,5,4],[null,null,1,1,2,1],{fret:4,fromString:2,toString:5,finger:1}),I(`E/F#`,[2,2,2,4,5,4],[1,1,1,3,4,3],{fret:2,fromString:0,toString:2,finger:1}),I(`E/G`,[3,2,2,1,0,0],[4,2,3,1,0,0]),I(`E/G`,[3,2,2,4,5,4],[2,1,1,3,4,3],{fret:2,fromString:1,toString:2,finger:1}),I(`E/G`,[`x`,`x`,5,4,5,4],[null,null,3,1,4,2]),I(`E/G#`,[`x`,`x`,`x`,1,0,0],[null,null,null,1,0,0]),I(`E/G#`,[4,2,2,1,0,0],[4,2,3,1,0,0]),I(`E/G#`,[4,7,6,4,5,4],[1,4,3,1,2,1],{fret:4,fromString:0,toString:5,finger:1}),I(`E/G#`,[4,2,2,4,5,`x`],[2,1,1,3,4,null],{fret:2,fromString:1,toString:2,finger:1}),I(`Em/F`,[`x`,`x`,3,0,0,0],[null,null,1,0,0,0]),I(`Em/F`,[1,2,2,0,0,0],[1,2,3,0,0,0]),I(`Em/F`,[1,2,2,0,0,3],[1,2,3,0,0,4]),I(`Em/F#`,[2,2,2,0,0,0],[1,2,3,0,0,0]),I(`Em/F#`,[2,2,2,0,0,3],[1,2,3,0,0,4]),I(`Em/F#`,[2,2,2,4,5,3],[1,1,1,3,4,2],{fret:2,fromString:0,toString:2,finger:1}),I(`Em/G`,[3,2,2,0,0,0],[3,1,2,0,0,0]),I(`Em/G`,[3,2,2,0,0,3],[3,1,2,0,0,4]),I(`Em/G`,[3,2,2,4,5,0],[2,1,1,3,4,0],{fret:2,fromString:1,toString:2,finger:1}),I(`Em/G#`,[4,2,2,0,0,0],[4,1,2,0,0,0]),I(`Em/G#`,[4,7,5,4,5,`x`],[1,4,2,1,3,null],{fret:4,fromString:0,toString:3,finger:1}),I(`Em/G#`,[`x`,`x`,6,4,5,3],[null,null,4,2,3,1]),I(`F`,[1,3,3,2,1,1],[1,3,4,2,1,1],{fret:1,fromString:0,toString:5,finger:1}),I(`F`,[`x`,3,3,5,6,5],[null,1,1,2,4,3],{fret:3,fromString:1,toString:2,finger:1}),I(`F`,[5,8,7,5,6,5],[1,4,3,1,2,1],{fret:5,fromString:0,toString:5,finger:1}),I(`F`,[8,8,10,10,10,8],[1,1,2,3,4,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Fm`,[1,3,3,1,1,1],[1,3,4,1,1,1],{fret:1,fromString:0,toString:5,finger:1}),I(`Fm`,[`x`,`x`,3,5,6,4],[null,null,1,3,4,2]),I(`Fm`,[8,8,10,10,9,8],[1,1,3,4,2,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Fm`,[13,11,10,10,`x`,`x`],[4,2,1,1,null,null],{fret:10,fromString:2,toString:3,finger:1}),I(`Fdim`,[`x`,`x`,3,4,`x`,4],[null,null,1,2,null,3]),I(`Fdim`,[`x`,8,6,`x`,6,7],[null,4,1,null,2,3]),I(`Fdim`,[`x`,8,9,10,9,`x`],[null,1,2,4,3,null]),I(`Fdim`,[13,11,`x`,13,12,`x`],[3,1,null,4,2,null]),I(`Fdim7`,[1,`x`,0,1,0,1],[1,null,0,2,0,3]),I(`Fdim7`,[`x`,`x`,3,4,3,4],[null,null,1,3,1,4],{fret:3,fromString:2,toString:4,finger:1}),I(`Fdim7`,[7,8,9,7,9,7],[1,2,3,1,4,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Fdim7`,[13,`x`,12,13,12,`x`],[3,null,1,4,2,null]),I(`Fsus2`,[1,3,3,`x`,1,3],[1,2,3,null,1,4],{fret:1,fromString:0,toString:4,finger:1}),I(`Fsus2`,[3,3,3,5,6,3],[1,1,1,3,4,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Fsus2`,[8,8,10,10,8,8],[1,1,3,4,1,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Fsus2`,[13,10,10,12,13,`x`],[3,1,1,2,4,null],{fret:10,fromString:1,toString:2,finger:1}),I(`Fsus4`,[1,3,3,3,1,1],[1,2,3,4,1,1],{fret:1,fromString:0,toString:5,finger:1}),I(`Fsus4`,[`x`,`x`,3,5,6,6],[null,null,1,2,3,4]),I(`Fsus4`,[8,8,10,10,11,8],[1,1,2,3,4,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Fsus4`,[`x`,`x`,10,10,11,`x`],[null,null,1,1,2,null],{fret:10,fromString:2,toString:3,finger:1}),I(`F7sus4`,[1,3,1,3,1,1],[1,3,1,4,1,1],{fret:1,fromString:0,toString:5,finger:1}),I(`F7sus4`,[6,8,8,8,6,6],[1,2,3,4,1,1],{fret:6,fromString:0,toString:5,finger:1}),I(`F7sus4`,[8,8,10,8,11,8],[1,1,3,1,4,1],{fret:8,fromString:0,toString:5,finger:1}),I(`F7sus4`,[`x`,`x`,10,10,11,11],[null,null,1,1,3,4],{fret:10,fromString:2,toString:3,finger:1}),I(`Faug`,[`x`,`x`,3,2,2,1],[null,null,4,2,3,1]),I(`Faug`,[`x`,8,7,6,6,`x`],[null,3,2,1,1,null],{fret:6,fromString:3,toString:4,finger:1}),I(`Faug`,[`x`,8,`x`,10,10,9],[null,1,null,3,4,2]),I(`Faug`,[13,12,11,10,10,`x`],[4,3,2,1,1,null],{fret:10,fromString:3,toString:4,finger:1}),I(`F6`,[1,`x`,3,2,3,1],[1,null,3,2,4,1],{fret:1,fromString:0,toString:5,finger:1}),I(`F6`,[`x`,3,3,5,3,5],[null,1,1,3,1,4],{fret:3,fromString:1,toString:4,finger:1}),I(`F6`,[`x`,8,7,7,6,`x`],[null,4,2,3,1,null]),I(`F6`,[8,8,10,10,10,10],[1,1,3,3,3,3],{fret:10,fromString:2,toString:5,finger:3}),I(`F6/9`,[1,0,0,0,1,1],[1,0,0,0,2,3]),I(`F6/9`,[`x`,`x`,3,2,3,3],[null,null,2,1,3,4]),I(`F6/9`,[`x`,5,5,5,6,5],[null,1,1,1,2,1],{fret:5,fromString:1,toString:5,finger:1}),I(`F6/9`,[`x`,8,7,7,8,8],[null,2,1,1,3,4],{fret:7,fromString:2,toString:3,finger:1}),I(`F7`,[1,3,1,2,1,1],[1,3,1,2,1,1],{fret:1,fromString:0,toString:5,finger:1}),I(`F7`,[`x`,3,3,5,4,5],[null,1,1,3,2,4],{fret:3,fromString:1,toString:2,finger:1}),I(`F7`,[8,8,10,8,10,8],[1,1,3,1,4,1],{fret:8,fromString:0,toString:5,finger:1}),I(`F7`,[`x`,`x`,10,10,10,11],[null,null,1,1,1,2],{fret:10,fromString:2,toString:4,finger:1}),I(`F7b5`,[1,0,1,2,0,1],[1,0,2,4,0,3]),I(`F7b5`,[`x`,`x`,3,4,4,5],[null,null,1,2,3,4]),I(`F7b5`,[`x`,`x`,7,8,6,7],[null,null,2,4,1,3]),I(`F7b5`,[`x`,8,9,8,10,`x`],[null,1,2,1,3,null],{fret:8,fromString:1,toString:3,finger:1}),I(`F7#5`,[1,0,1,2,2,`x`],[1,0,2,3,4,null]),I(`F7#5`,[`x`,`x`,3,6,4,5],[null,null,1,4,2,3]),I(`F7#5`,[`x`,8,11,8,10,9],[null,1,4,1,3,2],{fret:8,fromString:1,toString:3,finger:1}),I(`F7#5`,[13,12,13,`x`,14,`x`],[2,1,3,null,4,null]),I(`F9`,[1,3,1,2,1,3],[1,3,1,2,1,4],{fret:1,fromString:0,toString:4,finger:1}),I(`F9`,[`x`,`x`,3,2,4,3],[null,null,2,1,4,3]),I(`F9`,[8,8,7,8,8,8],[2,2,1,3,3,4]),I(`F9`,[`x`,10,10,10,10,11],[null,1,1,1,1,2],{fret:10,fromString:1,toString:4,finger:1}),I(`F9b5`,[1,0,1,0,0,1],[1,0,2,0,0,3]),I(`F9b5`,[`x`,8,7,8,8,7],[null,2,1,3,4,1],{fret:7,fromString:2,toString:5,finger:1}),I(`F9b5`,[`x`,8,9,0,10,11],[null,1,2,0,3,4]),I(`F9b5`,[13,12,13,0,0,13],[2,1,2,0,0,3]),I(`F9#5`,[1,0,1,0,2,1],[1,0,2,0,4,3]),I(`F9#5`,[5,6,5,6,6,5],[1,2,1,3,4,1],{fret:5,fromString:0,toString:5,finger:1}),I(`F9#5`,[`x`,8,7,8,8,9],[null,2,1,3,3,4]),I(`F9#5`,[13,12,13,12,14,`x`],[2,1,3,1,4,null],{fret:12,fromString:1,toString:3,finger:1}),I(`F7b9`,[1,3,1,2,1,2],[1,4,1,2,1,3],{fret:1,fromString:0,toString:4,finger:1}),I(`F7b9`,[`x`,`x`,3,2,4,2],[null,null,2,1,3,1],{fret:2,fromString:3,toString:5,finger:1}),I(`F7b9`,[`x`,8,7,8,7,8],[null,2,1,3,1,4],{fret:7,fromString:2,toString:4,finger:1}),I(`F7b9`,[13,12,13,11,`x`,`x`],[3,2,4,1,null,null]),I(`F7#9`,[1,3,1,2,1,4],[1,3,1,2,1,4],{fret:1,fromString:0,toString:4,finger:1}),I(`F7#9`,[`x`,`x`,3,2,4,4],[null,null,2,1,3,4]),I(`F7#9`,[`x`,8,7,8,9,`x`],[null,2,1,3,4,null]),I(`F7#9`,[`x`,11,10,10,10,11],[null,2,1,1,1,3],{fret:10,fromString:2,toString:4,finger:1}),I(`F11`,[1,1,1,2,1,1],[1,1,1,2,1,1],{fret:1,fromString:0,toString:5,finger:1}),I(`F11`,[3,3,3,3,4,5],[1,1,1,1,2,3],{fret:3,fromString:0,toString:3,finger:1}),I(`F11`,[`x`,8,7,8,6,6],[null,3,2,4,1,1],{fret:6,fromString:4,toString:5,finger:1}),I(`F11`,[`x`,8,8,8,10,8],[null,1,1,1,3,1],{fret:8,fromString:1,toString:5,finger:1}),I(`F9#11`,[1,0,1,0,0,1],[1,0,2,0,0,3]),I(`F9#11`,[`x`,`x`,3,4,4,5],[null,null,1,2,3,4]),I(`F9#11`,[`x`,8,7,8,8,7],[null,2,1,3,4,1],{fret:7,fromString:2,toString:5,finger:1}),I(`F9#11`,[`x`,8,9,8,10,8],[null,1,2,1,3,1],{fret:8,fromString:1,toString:5,finger:1}),I(`F13`,[1,3,1,2,3,1],[1,3,1,2,4,1],{fret:1,fromString:0,toString:5,finger:1}),I(`F13`,[1,1,1,2,3,3],[1,1,1,2,3,4],{fret:1,fromString:0,toString:2,finger:1}),I(`F13`,[`x`,8,7,8,10,10],[null,2,1,3,4,4],{fret:10,fromString:4,toString:5,finger:4}),I(`F13`,[8,8,8,8,10,10],[1,1,1,1,3,4],{fret:8,fromString:0,toString:3,finger:1}),I(`Fmaj7`,[`x`,`x`,3,2,1,0],[null,null,3,2,1,0]),I(`Fmaj7`,[1,3,2,2,1,1],[1,4,2,3,1,1],{fret:1,fromString:0,toString:5,finger:1}),I(`Fmaj7`,[`x`,3,3,5,5,5],[null,1,1,3,3,3],{fret:3,fromString:1,toString:2,finger:1}),I(`Fmaj7`,[8,8,10,9,10,8],[1,1,3,2,4,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Fmaj7b5`,[1,0,2,2,0,0],[1,0,2,3,0,0]),I(`Fmaj7b5`,[`x`,`x`,3,4,5,5],[null,null,1,2,3,4]),I(`Fmaj7b5`,[`x`,8,9,9,10,`x`],[null,1,2,3,4,null]),I(`Fmaj7b5`,[13,12,14,14,12,12],[2,1,3,4,1,1],{fret:12,fromString:1,toString:5,finger:1}),I(`Fmaj7#5`,[1,0,2,2,2,0],[1,0,2,3,4,0]),I(`Fmaj7#5`,[5,8,7,6,5,5],[1,4,3,2,1,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Fmaj7#5`,[`x`,8,11,9,10,`x`],[null,1,4,2,3,null]),I(`Fmaj7#5`,[`x`,`x`,15,14,14,12],[null,null,4,2,3,1]),I(`Fmaj9`,[1,0,2,0,1,0],[1,0,3,0,2,0]),I(`Fmaj9`,[`x`,`x`,2,2,1,3],[null,null,2,3,1,4]),I(`Fmaj9`,[`x`,8,7,9,8,`x`],[null,2,1,4,3,null]),I(`Fmaj9`,[`x`,`x`,10,12,10,12],[null,null,1,3,1,4],{fret:10,fromString:2,toString:4,finger:1}),I(`Fmaj11`,[1,1,2,2,1,1],[1,1,2,3,1,1],{fret:1,fromString:0,toString:5,finger:1}),I(`Fmaj11`,[`x`,`x`,3,3,5,5],[null,null,1,1,3,4],{fret:3,fromString:2,toString:3,finger:1}),I(`Fmaj11`,[8,8,8,9,10,8],[1,1,1,2,3,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Fmaj11`,[13,12,14,0,11,0],[3,2,4,0,1,0]),I(`Fmaj13`,[1,0,0,0,1,0],[1,0,0,0,2,0]),I(`Fmaj13`,[`x`,`x`,3,2,3,0],[null,null,2,1,3,0]),I(`Fmaj13`,[`x`,8,7,7,5,5],[null,4,2,3,1,1],{fret:5,fromString:4,toString:5,finger:1}),I(`Fmaj13`,[`x`,8,8,9,10,10],[null,1,1,2,3,4],{fret:8,fromString:1,toString:2,finger:1}),I(`Fm6`,[1,`x`,0,1,1,1],[1,null,0,2,3,4]),I(`Fm6`,[`x`,`x`,3,5,3,4],[null,null,1,3,1,2],{fret:3,fromString:2,toString:4,finger:1}),I(`Fm6`,[`x`,8,6,7,6,8],[null,3,1,2,1,4],{fret:6,fromString:2,toString:4,finger:1}),I(`Fm6`,[`x`,`x`,10,10,9,10],[null,null,2,3,1,4]),I(`Fm7`,[1,3,1,1,1,1],[1,3,1,1,1,1],{fret:1,fromString:0,toString:5,finger:1}),I(`Fm7`,[`x`,`x`,3,5,4,4],[null,null,1,4,2,3]),I(`Fm7`,[8,8,10,8,9,8],[1,1,3,1,2,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Fm7`,[`x`,`x`,10,10,9,11],[null,null,2,3,1,4]),I(`Fm7b5`,[1,`x`,1,1,0,`x`],[1,null,2,3,0,null]),I(`Fm7b5`,[`x`,`x`,3,4,4,4],[null,null,1,2,2,2],{fret:4,fromString:3,toString:5,finger:2}),I(`Fm7b5`,[`x`,8,9,8,9,`x`],[null,1,3,2,4,null]),I(`Fm7b5`,[13,11,13,13,0,`x`],[2,1,3,4,0,null]),I(`Fm9`,[1,3,1,1,1,3],[1,3,1,1,1,4],{fret:1,fromString:0,toString:4,finger:1}),I(`Fm9`,[`x`,3,3,0,4,4],[null,1,2,0,3,4]),I(`Fm9`,[`x`,8,6,8,8,8],[null,2,1,3,4,4]),I(`Fm9`,[13,11,13,0,13,13],[2,1,3,0,4,4]),I(`Fm6/9`,[1,3,3,1,3,3],[1,2,2,1,3,4],{fret:1,fromString:0,toString:3,finger:1}),I(`Fm6/9`,[4,`x`,3,5,3,3],[2,null,1,3,1,1],{fret:3,fromString:2,toString:5,finger:1}),I(`Fm6/9`,[`x`,8,6,7,8,`x`],[null,3,1,2,4,null]),I(`Fm6/9`,[13,11,12,0,13,`x`],[3,1,2,0,4,null]),I(`Fm11`,[1,1,1,1,1,3],[1,1,1,1,1,4],{fret:1,fromString:0,toString:4,finger:1}),I(`Fm11`,[`x`,`x`,3,3,4,4],[null,null,1,1,2,3],{fret:3,fromString:2,toString:3,finger:1}),I(`Fm11`,[`x`,8,6,8,8,6],[null,2,1,3,4,1],{fret:6,fromString:2,toString:5,finger:1}),I(`Fm11`,[13,11,13,12,11,11],[3,1,4,2,1,1],{fret:11,fromString:1,toString:5,finger:1}),I(`Fmmaj7`,[1,3,2,1,1,1],[1,3,2,1,1,1],{fret:1,fromString:0,toString:5,finger:1}),I(`Fmmaj7`,[`x`,`x`,3,5,5,4],[null,null,1,3,4,2]),I(`Fmmaj7`,[8,8,10,9,9,8],[1,1,4,2,3,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Fmmaj7`,[`x`,`x`,15,13,13,12],[null,null,4,2,3,1]),I(`Fmmaj7b5`,[1,2,2,1,0,0],[1,2,3,1,0,0],{fret:1,fromString:0,toString:3,finger:1}),I(`Fmmaj7b5`,[`x`,`x`,3,4,5,4],[null,null,1,2,4,3]),I(`Fmmaj7b5`,[7,8,9,9,9,`x`],[1,2,3,3,3,null],{fret:9,fromString:2,toString:4,finger:3}),I(`Fmmaj7b5`,[`x`,8,9,9,9,`x`],[null,1,2,3,4,null]),I(`Fmmaj9`,[1,3,2,1,1,3],[1,3,2,1,1,4],{fret:1,fromString:0,toString:4,finger:1}),I(`Fmmaj9`,[`x`,`x`,3,0,5,4],[null,null,1,0,4,2]),I(`Fmmaj9`,[`x`,8,6,9,8,`x`],[null,2,1,4,3,null]),I(`Fmmaj9`,[13,11,`x`,12,13,0],[3,1,null,2,4,0]),I(`Fmmaj11`,[1,1,2,1,1,3],[1,1,2,1,1,4],{fret:1,fromString:0,toString:4,finger:1}),I(`Fmmaj11`,[`x`,3,3,3,5,4],[null,1,1,1,3,2],{fret:3,fromString:1,toString:3,finger:1}),I(`Fmmaj11`,[`x`,8,6,9,8,6],[null,2,1,4,3,1],{fret:6,fromString:2,toString:5,finger:1}),I(`Fmmaj11`,[8,8,8,9,9,8],[1,1,1,2,3,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Fadd9`,[`x`,`x`,3,2,1,3],[null,null,3,2,1,4]),I(`Fadd9`,[`x`,`x`,3,0,6,5],[null,null,1,0,4,3]),I(`Fadd9`,[`x`,8,7,5,8,5],[null,3,2,1,4,1],{fret:5,fromString:3,toString:5,finger:1}),I(`Fadd9`,[`x`,8,7,0,8,8],[null,2,1,0,3,4]),I(`Fmadd9`,[`x`,`x`,3,1,1,3],[null,null,3,1,1,4],{fret:1,fromString:3,toString:4,finger:1}),I(`Fmadd9`,[`x`,8,6,5,8,`x`],[null,3,2,1,4,null]),I(`Fmadd9`,[`x`,8,6,0,6,8],[null,3,1,0,2,4]),I(`Fmadd9`,[`x`,8,10,0,9,8],[null,1,4,0,3,2]),I(`F/C`,[`x`,3,3,2,1,1],[null,3,4,2,1,1],{fret:1,fromString:4,toString:5,finger:1}),I(`F/C`,[`x`,3,3,5,6,5],[null,1,1,3,4,3],{fret:3,fromString:1,toString:2,finger:1}),I(`F/C`,[8,8,10,10,10,8],[1,1,2,3,4,1],{fret:8,fromString:0,toString:5,finger:1}),I(`F/D`,[`x`,`x`,0,2,1,1],[null,null,0,2,1,1],{fret:1,fromString:4,toString:5,finger:1}),I(`F/D`,[`x`,5,7,5,6,5],[null,1,3,1,2,1],{fret:5,fromString:1,toString:5,finger:1}),I(`F/D`,[`x`,5,7,5,6,8],[null,1,3,1,2,4]),I(`F/D#`,[`x`,`x`,1,2,1,1],[null,null,1,2,1,1],{fret:1,fromString:2,toString:5,finger:1}),I(`F/D#`,[`x`,6,7,5,6,5],[null,2,4,1,3,1],{fret:5,fromString:3,toString:5,finger:1}),I(`F/D#`,[`x`,6,3,5,6,5],[null,3,1,2,4,2],{fret:5,fromString:3,toString:5,finger:2}),I(`F/E`,[0,0,3,2,1,1],[0,0,3,2,1,1],{fret:1,fromString:4,toString:5,finger:1}),I(`F/E`,[`x`,`x`,2,2,1,1],[null,null,2,3,1,1],{fret:1,fromString:4,toString:5,finger:1}),I(`F/E`,[0,3,3,2,1,1],[0,3,4,2,1,1],{fret:1,fromString:4,toString:5,finger:1}),I(`F/G`,[3,0,3,2,1,1],[3,0,4,2,1,1],{fret:1,fromString:4,toString:5,finger:1}),I(`F/G`,[3,3,3,2,`x`,`x`],[2,3,4,1,null,null]),I(`F/G`,[3,3,3,5,6,5],[1,1,1,3,4,3],{fret:3,fromString:0,toString:2,finger:1}),I(`F/A`,[`x`,0,3,2,1,1],[null,0,3,2,1,1],{fret:1,fromString:4,toString:5,finger:1}),I(`F/A`,[5,3,3,2,`x`,`x`],[4,2,3,1,null,null]),I(`F/A`,[5,3,3,5,6,0],[2,1,1,3,4,0],{fret:3,fromString:1,toString:2,finger:1}),I(`Fm/C`,[`x`,3,3,1,1,1],[null,3,4,1,1,1],{fret:1,fromString:3,toString:5,finger:1}),I(`Fm/C`,[`x`,3,3,1,1,4],[null,2,3,1,1,4],{fret:1,fromString:3,toString:4,finger:1}),I(`Fm/C`,[8,8,10,10,9,8],[1,1,3,4,2,1],{fret:8,fromString:0,toString:5,finger:1}),I(`F#`,[2,4,4,3,2,2],[1,3,4,2,1,1],{fret:2,fromString:0,toString:5,finger:1}),I(`F#`,[`x`,4,4,6,7,6],[null,1,1,2,4,3],{fret:4,fromString:1,toString:2,finger:1}),I(`F#`,[6,9,8,6,7,6],[1,4,3,1,2,1],{fret:6,fromString:0,toString:5,finger:1}),I(`F#`,[9,9,11,11,11,9],[1,1,2,3,4,1],{fret:9,fromString:0,toString:5,finger:1}),I(`F#m`,[2,4,4,2,2,2],[1,3,4,1,1,1],{fret:2,fromString:0,toString:5,finger:1}),I(`F#m`,[`x`,4,4,6,7,5],[null,1,1,3,4,2],{fret:4,fromString:1,toString:2,finger:1}),I(`F#m`,[`x`,`x`,7,6,7,5],[null,null,3,2,4,1]),I(`F#m`,[9,9,11,11,10,9],[1,1,3,4,2,1],{fret:9,fromString:0,toString:5,finger:1}),I(`F#dim`,[2,0,`x`,2,1,`x`],[2,0,null,3,1,null]),I(`F#dim`,[`x`,`x`,4,5,`x`,5],[null,null,1,2,null,3]),I(`F#dim`,[`x`,9,7,`x`,7,8],[null,4,1,null,2,3]),I(`F#dim`,[`x`,9,10,11,10,`x`],[null,1,2,4,3,null]),I(`F#dim7`,[2,`x`,1,2,1,`x`],[2,null,1,3,1,null],{fret:1,fromString:2,toString:4,finger:1}),I(`F#dim7`,[2,3,4,2,4,2],[1,2,3,1,4,1],{fret:2,fromString:0,toString:5,finger:1}),I(`F#dim7`,[`x`,`x`,4,5,4,5],[null,null,1,3,2,4]),I(`F#dim7`,[8,9,10,8,10,8],[1,2,3,1,4,1],{fret:8,fromString:0,toString:5,finger:1}),I(`F#sus2`,[2,`x`,`x`,1,2,2],[2,null,null,1,3,4]),I(`F#sus2`,[4,4,4,6,7,4],[1,1,1,3,4,1],{fret:4,fromString:0,toString:5,finger:1}),I(`F#sus2`,[9,9,11,11,9,9],[1,1,3,4,1,1],{fret:9,fromString:0,toString:5,finger:1}),I(`F#sus2`,[14,11,11,13,14,`x`],[3,1,1,2,4,null],{fret:11,fromString:1,toString:2,finger:1}),I(`F#sus4`,[2,4,4,4,2,2],[1,2,3,4,1,1],{fret:2,fromString:0,toString:5,finger:1}),I(`F#sus4`,[`x`,4,4,6,7,7],[null,1,1,2,3,4],{fret:4,fromString:1,toString:2,finger:1}),I(`F#sus4`,[9,9,11,11,12,9],[1,1,2,3,4,1],{fret:9,fromString:0,toString:5,finger:1}),I(`F#sus4`,[`x`,`x`,11,11,12,14],[null,null,1,1,2,4],{fret:11,fromString:2,toString:3,finger:1}),I(`F#7sus4`,[2,4,2,4,2,2],[1,3,1,4,1,1],{fret:2,fromString:0,toString:5,finger:1}),I(`F#7sus4`,[`x`,`x`,4,6,5,7],[null,null,1,3,2,4]),I(`F#7sus4`,[`x`,9,9,9,7,7],[null,2,3,4,1,1],{fret:7,fromString:4,toString:5,finger:1}),I(`F#7sus4`,[9,9,11,9,12,9],[1,1,3,1,4,1],{fret:9,fromString:0,toString:5,finger:1}),I(`F#aug`,[`x`,`x`,4,3,3,2],[null,null,4,2,3,1]),I(`F#aug`,[`x`,`x`,4,3,3,`x`],[null,null,2,1,1,null],{fret:3,fromString:3,toString:4,finger:1}),I(`F#aug`,[`x`,9,8,7,7,`x`],[null,3,2,1,1,null],{fret:7,fromString:3,toString:4,finger:1}),I(`F#aug`,[14,13,12,11,11,`x`],[4,3,2,1,1,null],{fret:11,fromString:3,toString:4,finger:1}),I(`F#6`,[2,`x`,1,3,2,`x`],[2,null,1,4,3,null]),I(`F#6`,[2,`x`,4,3,4,2],[1,null,3,2,4,1],{fret:2,fromString:0,toString:5,finger:1}),I(`F#6`,[`x`,4,4,6,4,6],[null,1,1,3,1,4],{fret:4,fromString:1,toString:4,finger:1}),I(`F#6`,[`x`,9,11,11,11,11],[null,1,3,3,3,3],{fret:11,fromString:2,toString:5,finger:3}),I(`F#6/9`,[2,1,1,1,2,2],[2,1,1,1,3,4],{fret:1,fromString:1,toString:3,finger:1}),I(`F#6/9`,[`x`,`x`,4,3,4,4],[null,null,2,1,3,4]),I(`F#6/9`,[`x`,6,6,6,7,6],[null,1,1,1,2,1],{fret:6,fromString:1,toString:5,finger:1}),I(`F#6/9`,[`x`,9,8,8,9,9],[null,2,1,1,3,4],{fret:8,fromString:2,toString:3,finger:1}),I(`F#7`,[2,4,2,3,2,2],[1,3,1,2,1,1],{fret:2,fromString:0,toString:5,finger:1}),I(`F#7`,[`x`,4,4,6,5,6],[null,1,1,3,2,4],{fret:4,fromString:1,toString:2,finger:1}),I(`F#7`,[`x`,9,8,9,7,`x`],[null,3,2,4,1,null]),I(`F#7`,[9,9,11,9,11,9],[1,1,3,1,4,1],{fret:9,fromString:0,toString:5,finger:1}),I(`F#7b5`,[2,`x`,2,3,1,`x`],[2,null,3,4,1,null]),I(`F#7b5`,[`x`,`x`,4,5,5,6],[null,null,1,2,3,4]),I(`F#7b5`,[`x`,7,8,9,7,8],[null,1,2,4,1,3],{fret:7,fromString:1,toString:4,finger:1}),I(`F#7b5`,[`x`,9,10,9,11,0],[null,1,2,1,3,0],{fret:9,fromString:1,toString:3,finger:1}),I(`F#7#5`,[2,`x`,2,3,3,`x`],[1,null,2,3,4,null]),I(`F#7#5`,[`x`,`x`,4,7,5,6],[null,null,1,4,2,3]),I(`F#7#5`,[`x`,9,8,7,7,0],[null,4,3,1,2,0]),I(`F#7#5`,[`x`,9,12,9,11,10],[null,1,4,1,3,2],{fret:9,fromString:1,toString:3,finger:1}),I(`F#9`,[2,4,2,3,2,4],[1,3,1,2,1,4],{fret:2,fromString:0,toString:4,finger:1}),I(`F#9`,[`x`,`x`,4,3,5,4],[null,null,2,1,4,3]),I(`F#9`,[9,9,8,9,9,9],[2,2,1,3,3,4]),I(`F#9`,[`x`,11,11,11,11,12],[null,1,1,1,1,2],{fret:11,fromString:1,toString:4,finger:1}),I(`F#9b5`,[2,1,2,1,1,2],[2,1,3,1,1,4],{fret:1,fromString:1,toString:4,finger:1}),I(`F#9b5`,[2,1,2,1,1,0],[2,1,3,1,1,0],{fret:1,fromString:1,toString:4,finger:1}),I(`F#9b5`,[`x`,3,4,3,5,4],[null,1,2,1,4,3],{fret:3,fromString:1,toString:3,finger:1}),I(`F#9b5`,[`x`,9,8,9,9,8],[null,2,1,3,4,1],{fret:8,fromString:2,toString:5,finger:1}),I(`F#9#5`,[2,1,2,1,3,0],[2,1,3,1,4,0],{fret:1,fromString:1,toString:3,finger:1}),I(`F#9#5`,[`x`,9,8,7,9,0],[null,3,2,1,4,0]),I(`F#9#5`,[`x`,9,8,9,9,10],[null,2,1,3,3,4]),I(`F#9#5`,[14,`x`,12,13,11,0],[4,null,2,3,1,0]),I(`F#7b9`,[2,1,2,0,2,0],[2,1,3,0,4,0]),I(`F#7b9`,[`x`,`x`,4,3,5,3],[null,null,2,1,3,1],{fret:3,fromString:3,toString:5,finger:1}),I(`F#7b9`,[`x`,9,8,9,8,9],[null,2,1,3,1,4],{fret:8,fromString:2,toString:4,finger:1}),I(`F#7b9`,[14,13,14,12,`x`,`x`],[3,2,4,1,null,null]),I(`F#7#9`,[2,1,2,2,2,2],[2,1,3,3,3,4]),I(`F#7#9`,[2,4,2,3,2,5],[1,3,1,2,1,4],{fret:2,fromString:0,toString:4,finger:1}),I(`F#7#9`,[`x`,`x`,4,3,5,5],[null,null,2,1,3,4]),I(`F#7#9`,[`x`,9,8,9,10,`x`],[null,2,1,3,4,null]),I(`F#11`,[2,1,2,1,0,0],[3,1,4,2,0,0]),I(`F#11`,[4,4,4,4,5,6],[1,1,1,1,2,3],{fret:4,fromString:0,toString:3,finger:1}),I(`F#11`,[`x`,9,8,9,7,7],[null,3,2,4,1,1],{fret:7,fromString:4,toString:5,finger:1}),I(`F#11`,[`x`,9,9,9,11,9],[null,1,1,1,3,1],{fret:9,fromString:1,toString:5,finger:1}),I(`F#9#11`,[2,1,2,1,1,2],[2,1,3,1,1,4],{fret:1,fromString:1,toString:4,finger:1}),I(`F#9#11`,[`x`,`x`,4,5,5,6],[null,null,1,2,3,4]),I(`F#9#11`,[`x`,9,8,9,9,8],[null,2,1,3,4,1],{fret:8,fromString:2,toString:5,finger:1}),I(`F#9#11`,[`x`,9,10,9,11,9],[null,1,2,1,3,1],{fret:9,fromString:1,toString:5,finger:1}),I(`F#13`,[2,2,1,3,0,0],[2,3,1,4,0,0]),I(`F#13`,[2,2,2,3,4,4],[1,1,1,2,3,4],{fret:2,fromString:0,toString:2,finger:1}),I(`F#13`,[`x`,9,8,8,7,0],[null,4,2,3,1,0]),I(`F#13`,[9,9,9,9,11,11],[1,1,1,1,3,4],{fret:9,fromString:0,toString:3,finger:1}),I(`F#maj7`,[2,4,3,3,2,2],[1,4,2,3,1,1],{fret:2,fromString:0,toString:5,finger:1}),I(`F#maj7`,[`x`,4,4,6,6,6],[null,1,1,3,3,3],{fret:4,fromString:1,toString:2,finger:1}),I(`F#maj7`,[`x`,9,8,6,6,6],[null,4,3,1,1,1],{fret:6,fromString:3,toString:5,finger:1}),I(`F#maj7`,[9,9,11,10,11,9],[1,1,3,2,4,1],{fret:9,fromString:0,toString:5,finger:1}),I(`F#maj7b5`,[2,1,3,3,1,1],[2,1,3,4,1,1],{fret:1,fromString:1,toString:5,finger:1}),I(`F#maj7b5`,[`x`,`x`,4,5,6,6],[null,null,1,2,3,4]),I(`F#maj7b5`,[`x`,9,8,10,11,8],[null,2,1,3,4,1],{fret:8,fromString:2,toString:5,finger:1}),I(`F#maj7b5`,[`x`,9,10,10,11,`x`],[null,1,2,3,4,null]),I(`F#maj7#5`,[2,`x`,3,3,3,`x`],[1,null,2,3,4,null]),I(`F#maj7#5`,[6,9,8,7,6,6],[1,4,3,2,1,1],{fret:6,fromString:0,toString:5,finger:1}),I(`F#maj7#5`,[`x`,9,12,10,11,`x`],[null,1,4,2,3,null]),I(`F#maj7#5`,[`x`,`x`,12,11,11,13],[null,null,2,1,1,4],{fret:11,fromString:3,toString:4,finger:1}),I(`F#maj9`,[2,1,3,1,2,1],[2,1,4,1,3,1],{fret:1,fromString:1,toString:5,finger:1}),I(`F#maj9`,[2,`x`,3,3,2,4],[1,null,2,3,1,4],{fret:2,fromString:0,toString:4,finger:1}),I(`F#maj9`,[`x`,`x`,4,3,6,4],[null,null,2,1,4,3]),I(`F#maj9`,[9,9,8,10,9,`x`],[2,2,1,4,3,null]),I(`F#maj11`,[2,2,3,3,2,2],[1,1,2,3,1,1],{fret:2,fromString:0,toString:5,finger:1}),I(`F#maj11`,[`x`,`x`,4,4,6,6],[null,null,1,1,3,4],{fret:4,fromString:2,toString:3,finger:1}),I(`F#maj11`,[`x`,9,8,10,0,9],[null,2,1,4,0,3]),I(`F#maj11`,[9,9,9,10,11,9],[1,1,1,2,4,1],{fret:9,fromString:0,toString:5,finger:1}),I(`F#maj13`,[2,1,1,1,2,1],[2,1,1,1,3,1],{fret:1,fromString:1,toString:5,finger:1}),I(`F#maj13`,[`x`,6,4,4,6,6],[null,2,1,1,3,4],{fret:4,fromString:2,toString:3,finger:1}),I(`F#maj13`,[`x`,9,8,8,6,6],[null,4,2,3,1,1],{fret:6,fromString:4,toString:5,finger:1}),I(`F#maj13`,[`x`,9,9,10,11,11],[null,1,1,2,3,4],{fret:9,fromString:1,toString:2,finger:1}),I(`F#m6`,[2,`x`,1,2,2,2],[2,null,1,3,3,4]),I(`F#m6`,[`x`,4,4,6,4,5],[null,1,1,3,1,2],{fret:4,fromString:1,toString:4,finger:1}),I(`F#m6`,[`x`,9,7,8,7,9],[null,3,1,2,1,4],{fret:7,fromString:2,toString:4,finger:1}),I(`F#m6`,[`x`,9,11,8,10,`x`],[null,2,4,1,3,null]),I(`F#m7`,[2,4,2,2,2,2],[1,3,1,1,1,1],{fret:2,fromString:0,toString:5,finger:1}),I(`F#m7`,[`x`,`x`,4,6,5,5],[null,null,1,4,2,3]),I(`F#m7`,[9,9,11,9,10,9],[1,1,3,1,2,1],{fret:9,fromString:0,toString:5,finger:1}),I(`F#m7`,[`x`,`x`,11,11,10,12],[null,null,2,3,1,4]),I(`F#m7b5`,[2,0,2,2,1,0],[2,0,3,4,1,0]),I(`F#m7b5`,[`x`,`x`,4,5,5,5],[null,null,1,2,2,2],{fret:5,fromString:3,toString:5,finger:2}),I(`F#m7b5`,[`x`,9,10,9,10,`x`],[null,1,3,2,4,null]),I(`F#m7b5`,[`x`,`x`,10,11,10,12],[null,null,1,2,1,4],{fret:10,fromString:2,toString:4,finger:1}),I(`F#m9`,[2,0,2,1,2,0],[2,0,3,1,4,0]),I(`F#m9`,[2,4,2,2,2,4],[1,2,1,1,1,3],{fret:2,fromString:0,toString:4,finger:1}),I(`F#m9`,[`x`,9,7,9,9,9],[null,2,1,3,4,4]),I(`F#m9`,[`x`,`x`,11,13,10,12],[null,null,2,4,1,3]),I(`F#m6/9`,[2,0,1,1,2,2],[2,0,1,1,3,4],{fret:1,fromString:2,toString:3,finger:1}),I(`F#m6/9`,[2,4,4,2,4,4],[1,2,2,1,3,4]),I(`F#m6/9`,[5,4,4,6,4,4],[2,1,1,3,1,1],{fret:4,fromString:1,toString:5,finger:1}),I(`F#m6/9`,[`x`,9,7,8,9,`x`],[null,3,1,2,4,null]),I(`F#m11`,[2,0,2,1,0,0],[2,0,3,1,0,0]),I(`F#m11`,[2,2,2,2,2,4],[1,1,1,1,1,4],{fret:2,fromString:0,toString:4,finger:1}),I(`F#m11`,[`x`,`x`,4,4,5,5],[null,null,1,1,2,3],{fret:4,fromString:2,toString:3,finger:1}),I(`F#m11`,[`x`,9,7,9,9,7],[null,2,1,3,4,1],{fret:7,fromString:2,toString:5,finger:1}),I(`F#mmaj7`,[2,4,3,2,2,2],[1,3,2,1,1,1],{fret:2,fromString:0,toString:5,finger:1}),I(`F#mmaj7`,[`x`,4,4,6,6,5],[null,1,1,3,4,2],{fret:4,fromString:1,toString:2,finger:1}),I(`F#mmaj7`,[`x`,9,7,6,6,`x`],[null,4,2,1,1,null],{fret:6,fromString:3,toString:4,finger:1}),I(`F#mmaj7`,[9,9,11,10,10,9],[1,1,4,2,3,1],{fret:9,fromString:0,toString:5,finger:1}),I(`F#mmaj7b5`,[2,3,3,2,`x`,2],[1,2,3,1,null,1],{fret:2,fromString:0,toString:5,finger:1}),I(`F#mmaj7b5`,[`x`,`x`,4,5,6,5],[null,null,1,2,4,3]),I(`F#mmaj7b5`,[8,9,10,10,10,`x`],[1,2,3,3,3,null],{fret:10,fromString:2,toString:4,finger:3}),I(`F#mmaj7b5`,[`x`,9,10,10,10,`x`],[null,1,2,3,4,null]),I(`F#mmaj9`,[2,0,3,1,2,1],[2,0,4,1,3,1],{fret:1,fromString:3,toString:5,finger:1}),I(`F#mmaj9`,[2,0,3,1,2,`x`],[2,0,4,1,3,null]),I(`F#mmaj9`,[2,4,3,2,2,4],[1,3,2,1,1,4],{fret:2,fromString:0,toString:4,finger:1}),I(`F#mmaj9`,[`x`,9,7,10,9,`x`],[null,2,1,4,3,null]),I(`F#mmaj11`,[2,2,3,2,2,4],[1,1,2,1,1,4],{fret:2,fromString:0,toString:4,finger:1}),I(`F#mmaj11`,[`x`,4,4,4,6,5],[null,1,1,1,3,2],{fret:4,fromString:1,toString:3,finger:1}),I(`F#mmaj11`,[`x`,9,7,10,9,7],[null,2,1,4,3,1],{fret:7,fromString:2,toString:5,finger:1}),I(`F#mmaj11`,[9,9,9,10,10,9],[1,1,1,2,3,1],{fret:9,fromString:0,toString:5,finger:1}),I(`F#add9`,[2,1,`x`,1,2,2],[3,1,null,2,4,4]),I(`F#add9`,[`x`,`x`,4,3,2,4],[null,null,3,2,1,4]),I(`F#add9`,[`x`,9,8,6,9,6],[null,3,2,1,4,1],{fret:6,fromString:3,toString:5,finger:1}),I(`F#add9`,[`x`,9,8,`x`,9,9],[null,2,1,null,3,4]),I(`F#madd9`,[`x`,`x`,4,2,2,4],[null,null,3,1,1,4],{fret:2,fromString:3,toString:4,finger:1}),I(`F#madd9`,[2,4,4,2,2,4],[1,2,3,1,1,4],{fret:2,fromString:0,toString:4,finger:1}),I(`F#madd9`,[`x`,9,7,6,9,`x`],[null,3,2,1,4,null]),I(`F#madd9`,[`x`,9,7,`x`,9,9],[null,2,1,null,3,4]),I(`G`,[3,2,0,0,0,3],[2,1,0,0,0,3]),I(`G`,[3,5,5,4,3,3],[1,3,4,2,1,1],{fret:3,fromString:0,toString:5,finger:1}),I(`G`,[`x`,5,5,7,8,7],[null,1,1,2,4,3],{fret:5,fromString:1,toString:2,finger:1}),I(`G`,[7,10,9,7,8,7],[1,4,3,1,2,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Gm`,[3,1,0,0,3,3],[2,1,0,0,3,4]),I(`Gm`,[3,5,5,3,3,3],[1,3,4,1,1,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Gm`,[`x`,`x`,5,7,8,6],[null,null,1,3,4,2]),I(`Gm`,[10,10,12,12,11,10],[1,1,3,4,2,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Gdim`,[3,1,`x`,3,2,`x`],[3,1,null,4,2,null]),I(`Gdim`,[`x`,`x`,5,6,`x`,6],[null,null,1,2,null,3]),I(`Gdim`,[`x`,10,11,12,11,`x`],[null,1,2,4,3,null]),I(`Gdim7`,[3,1,`x`,3,2,0],[3,1,null,4,2,0]),I(`Gdim7`,[3,`x`,2,3,2,0],[3,null,1,4,2,0]),I(`Gdim7`,[3,4,5,3,5,3],[1,2,3,1,4,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Gdim7`,[`x`,`x`,5,6,5,6],[null,null,1,3,2,4]),I(`Gsus2`,[3,0,0,0,3,3],[1,0,0,0,2,3]),I(`Gsus2`,[5,5,5,7,8,5],[1,1,1,3,4,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Gsus2`,[`x`,10,7,7,8,10],[null,3,1,1,2,4],{fret:7,fromString:2,toString:3,finger:1}),I(`Gsus2`,[10,10,12,12,10,10],[1,1,3,4,1,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Gsus4`,[3,3,0,0,1,3],[2,3,0,0,1,4]),I(`Gsus4`,[3,5,5,5,3,3],[1,2,3,4,1,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Gsus4`,[`x`,5,5,7,8,8],[null,1,1,3,4,4],{fret:5,fromString:1,toString:2,finger:1}),I(`Gsus4`,[10,10,12,12,13,10],[1,1,2,3,4,1],{fret:10,fromString:0,toString:5,finger:1}),I(`G7sus4`,[3,3,0,0,1,1],[2,3,0,0,1,1],{fret:1,fromString:4,toString:5,finger:1}),I(`G7sus4`,[3,5,3,5,3,3],[1,3,1,4,1,1],{fret:3,fromString:0,toString:5,finger:1}),I(`G7sus4`,[`x`,10,10,10,8,8],[null,2,3,4,1,1],{fret:8,fromString:4,toString:5,finger:1}),I(`G7sus4`,[10,10,12,10,13,10],[1,1,3,1,4,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Gaug`,[3,2,1,0,0,`x`],[3,2,1,0,0,null]),I(`Gaug`,[3,`x`,5,4,4,`x`],[1,null,4,2,3,null]),I(`Gaug`,[`x`,`x`,5,4,4,`x`],[null,null,2,1,1,null],{fret:4,fromString:3,toString:4,finger:1}),I(`Gaug`,[`x`,10,9,8,8,`x`],[null,3,2,1,1,null],{fret:8,fromString:3,toString:4,finger:1}),I(`G6`,[3,2,0,0,0,0],[2,1,0,0,0,0]),I(`G6`,[3,`x`,2,4,3,`x`],[2,null,1,4,3,null]),I(`G6`,[`x`,5,5,7,5,7],[null,1,1,3,1,4],{fret:5,fromString:1,toString:4,finger:1}),I(`G6`,[`x`,10,12,12,12,12],[null,1,3,3,3,4]),I(`G6/9`,[3,0,0,0,0,0],[1,0,0,0,0,0]),I(`G6/9`,[3,2,2,2,3,3],[2,1,1,1,3,4],{fret:2,fromString:1,toString:3,finger:1}),I(`G6/9`,[`x`,5,5,4,5,5],[null,2,2,1,3,4]),I(`G6/9`,[`x`,10,9,9,10,10],[null,2,1,1,3,4],{fret:9,fromString:2,toString:3,finger:1}),I(`G7`,[3,2,0,0,0,1],[3,2,0,0,0,1]),I(`G7`,[3,5,3,4,3,3],[1,3,1,2,1,1],{fret:3,fromString:0,toString:5,finger:1}),I(`G7`,[`x`,5,5,7,6,7],[null,1,1,3,2,4],{fret:5,fromString:1,toString:2,finger:1}),I(`G7`,[10,10,12,10,12,10],[1,1,3,1,4,1],{fret:10,fromString:0,toString:5,finger:1}),I(`G7b5`,[3,`x`,3,4,2,`x`],[2,null,3,4,1,null]),I(`G7b5`,[`x`,`x`,5,6,6,7],[null,null,1,2,3,4]),I(`G7b5`,[`x`,10,9,10,0,9],[null,3,1,4,0,2]),I(`G7b5`,[`x`,10,11,10,12,`x`],[null,1,2,1,3,null],{fret:10,fromString:1,toString:3,finger:1}),I(`G7#5`,[3,2,1,0,0,1],[4,3,1,0,0,2]),I(`G7#5`,[3,`x`,3,4,4,`x`],[1,null,2,3,4,null]),I(`G7#5`,[`x`,`x`,5,8,6,7],[null,null,1,4,2,3]),I(`G7#5`,[`x`,10,13,10,12,11],[null,1,4,1,3,2],{fret:10,fromString:1,toString:3,finger:1}),I(`G9`,[3,0,0,0,0,1],[3,0,0,0,0,1]),I(`G9`,[3,2,3,2,3,`x`],[2,1,3,1,4,null],{fret:2,fromString:1,toString:3,finger:1}),I(`G9`,[3,5,3,4,3,5],[1,3,1,2,1,4],{fret:3,fromString:0,toString:4,finger:1}),I(`G9`,[10,10,9,10,10,10],[2,2,1,3,3,4]),I(`G9b5`,[3,2,3,2,2,3],[2,1,3,1,1,4],{fret:2,fromString:1,toString:4,finger:1}),I(`G9b5`,[3,4,3,4,0,5],[1,2,1,3,0,4],{fret:3,fromString:0,toString:2,finger:1}),I(`G9b5`,[`x`,10,9,10,10,9],[null,2,1,3,4,1],{fret:9,fromString:2,toString:5,finger:1}),I(`G9b5`,[`x`,12,11,0,0,13],[null,2,1,0,0,3]),I(`G9#5`,[3,0,1,0,0,1],[3,0,2,0,0,1]),I(`G9#5`,[3,2,3,2,4,`x`],[2,1,3,1,4,null]),I(`G9#5`,[`x`,10,9,10,10,11],[null,2,1,3,3,4]),I(`G9#5`,[`x`,12,13,0,12,13],[null,1,3,0,2,4]),I(`G7b9`,[3,2,0,1,3,1],[3,2,0,1,4,1],{fret:1,fromString:3,toString:5,finger:1}),I(`G7b9`,[3,`x`,3,4,3,4],[1,null,1,2,1,3],{fret:3,fromString:0,toString:4,finger:1}),I(`G7b9`,[`x`,`x`,5,4,6,4],[null,null,2,1,3,1],{fret:4,fromString:3,toString:5,finger:1}),I(`G7b9`,[`x`,10,9,10,9,10],[null,2,1,3,1,4],{fret:9,fromString:2,toString:4,finger:1}),I(`G7#9`,[3,2,0,3,0,1],[3,2,0,4,0,1]),I(`G7#9`,[3,5,3,4,6,6],[1,3,1,2,4,4],{fret:3,fromString:0,toString:2,finger:1}),I(`G7#9`,[`x`,5,5,4,6,6],[null,2,3,1,4,4],{fret:6,fromString:4,toString:5,finger:4}),I(`G7#9`,[`x`,10,9,10,11,`x`],[null,2,1,3,4,null]),I(`G11`,[3,2,0,0,1,1],[3,2,0,0,1,1],{fret:1,fromString:4,toString:5,finger:1}),I(`G11`,[5,5,5,5,6,7],[1,1,1,1,2,3],{fret:5,fromString:0,toString:3,finger:1}),I(`G11`,[`x`,10,9,10,8,8],[null,3,2,4,1,1],{fret:8,fromString:4,toString:5,finger:1}),I(`G11`,[`x`,10,10,10,12,10],[null,1,1,1,3,1],{fret:10,fromString:1,toString:5,finger:1}),I(`G9#11`,[3,2,3,2,2,3],[2,1,3,1,1,4],{fret:2,fromString:1,toString:4,finger:1}),I(`G9#11`,[`x`,`x`,5,6,6,7],[null,null,1,2,3,4]),I(`G9#11`,[`x`,10,9,10,10,9],[null,2,1,3,4,1],{fret:9,fromString:2,toString:5,finger:1}),I(`G9#11`,[`x`,10,11,10,12,10],[null,1,2,1,3,1],{fret:10,fromString:1,toString:5,finger:1}),I(`G13`,[3,0,2,0,0,1],[3,0,2,0,0,1]),I(`G13`,[3,`x`,3,4,5,5],[1,null,1,2,3,4],{fret:3,fromString:0,toString:2,finger:1}),I(`G13`,[3,5,3,4,5,3],[1,3,1,2,4,1],{fret:3,fromString:0,toString:5,finger:1}),I(`G13`,[`x`,10,9,10,10,12],[null,2,1,3,3,4]),I(`Gmaj7`,[3,2,0,0,0,2],[3,2,0,0,0,1]),I(`Gmaj7`,[3,5,4,4,3,3],[1,4,2,3,1,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Gmaj7`,[`x`,5,5,7,7,7],[null,1,1,3,3,3],{fret:7,fromString:3,toString:5,finger:3}),I(`Gmaj7`,[`x`,10,12,11,12,10],[null,1,3,2,4,1],{fret:10,fromString:1,toString:5,finger:1}),I(`Gmaj7b5`,[3,2,4,4,2,2],[2,1,3,4,1,1],{fret:2,fromString:1,toString:5,finger:1}),I(`Gmaj7b5`,[3,4,4,4,`x`,`x`],[1,2,3,4,null,null]),I(`Gmaj7b5`,[`x`,`x`,5,6,7,7],[null,null,1,2,3,4]),I(`Gmaj7b5`,[`x`,10,11,11,12,`x`],[null,1,2,3,4,null]),I(`Gmaj7#5`,[`x`,`x`,1,0,0,2],[null,null,1,0,0,3]),I(`Gmaj7#5`,[3,`x`,4,4,4,`x`],[1,null,2,3,4,null]),I(`Gmaj7#5`,[7,10,9,8,7,7],[1,4,3,2,1,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Gmaj7#5`,[`x`,10,13,11,12,`x`],[null,1,4,2,3,null]),I(`Gmaj9`,[3,0,0,0,0,2],[2,0,0,0,0,1]),I(`Gmaj9`,[3,2,4,2,3,2],[2,1,4,1,3,1],{fret:2,fromString:1,toString:5,finger:1}),I(`Gmaj9`,[`x`,`x`,4,4,3,5],[null,null,2,3,1,4]),I(`Gmaj9`,[`x`,10,9,11,10,`x`],[null,2,1,4,3,null]),I(`Gmaj11`,[3,2,0,0,1,2],[4,2,0,0,1,3]),I(`Gmaj11`,[3,3,4,4,3,3],[1,1,2,3,1,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Gmaj11`,[`x`,`x`,9,0,7,8],[null,null,3,0,1,2]),I(`Gmaj11`,[10,10,10,11,12,10],[1,1,1,2,3,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Gmaj13`,[3,2,2,2,3,2],[3,1,1,1,3,1],{fret:2,fromString:1,toString:5,finger:1}),I(`Gmaj13`,[3,3,4,4,5,3],[1,1,2,3,4,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Gmaj13`,[`x`,10,9,9,7,7],[null,4,2,3,1,1],{fret:7,fromString:4,toString:5,finger:1}),I(`Gmaj13`,[`x`,10,10,11,12,12],[null,1,1,2,3,4],{fret:10,fromString:1,toString:2,finger:1}),I(`Gm6`,[3,`x`,2,3,3,3],[2,null,1,3,4,4]),I(`Gm6`,[3,5,5,3,5,3],[1,2,3,1,4,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Gm6`,[`x`,5,5,7,5,6],[null,1,1,3,1,2],{fret:5,fromString:1,toString:4,finger:1}),I(`Gm6`,[`x`,10,8,9,8,10],[null,3,1,2,1,4],{fret:8,fromString:2,toString:4,finger:1}),I(`Gm7`,[3,5,3,3,3,3],[1,3,1,1,1,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Gm7`,[`x`,5,5,7,6,6],[null,1,1,4,2,3],{fret:5,fromString:1,toString:2,finger:1}),I(`Gm7`,[`x`,10,8,10,8,10],[null,2,1,3,1,4],{fret:8,fromString:2,toString:4,finger:1}),I(`Gm7`,[10,10,12,10,11,10],[1,1,3,1,2,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Gm7b5`,[3,`x`,`x`,3,2,1],[3,null,null,4,2,1]),I(`Gm7b5`,[3,`x`,3,3,2,`x`],[2,null,3,4,1,null]),I(`Gm7b5`,[`x`,`x`,5,6,6,6],[null,null,1,2,2,2],{fret:6,fromString:3,toString:5,finger:2}),I(`Gm7b5`,[`x`,10,11,10,11,`x`],[null,1,3,2,4,null]),I(`Gm9`,[3,0,0,3,3,1],[2,0,0,3,4,1]),I(`Gm9`,[3,5,3,3,3,5],[1,3,1,1,1,4],{fret:3,fromString:0,toString:4,finger:1}),I(`Gm9`,[`x`,`x`,7,0,6,6],[null,null,2,0,1,1],{fret:6,fromString:4,toString:5,finger:1}),I(`Gm9`,[`x`,10,8,10,10,10],[null,2,1,3,4,4]),I(`Gm6/9`,[3,1,0,2,3,0],[3,1,0,2,4,0]),I(`Gm6/9`,[`x`,5,5,3,5,5],[null,2,2,1,3,4]),I(`Gm6/9`,[6,5,5,7,5,5],[2,1,1,3,1,1],{fret:5,fromString:1,toString:5,finger:1}),I(`Gm6/9`,[`x`,10,8,9,10,10],[null,3,1,2,4,4]),I(`Gm11`,[3,`x`,3,3,1,`x`],[2,null,3,4,1,null]),I(`Gm11`,[3,3,3,3,3,5],[1,1,1,1,1,4],{fret:3,fromString:0,toString:4,finger:1}),I(`Gm11`,[`x`,`x`,5,5,7,7],[null,null,1,1,2,3],{fret:5,fromString:2,toString:3,finger:1}),I(`Gm11`,[`x`,10,8,10,10,8],[null,2,1,3,4,1],{fret:8,fromString:2,toString:5,finger:1}),I(`Gmmaj7`,[3,1,0,0,3,2],[3,1,0,0,4,2]),I(`Gmmaj7`,[3,5,4,3,3,3],[1,3,2,1,1,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Gmmaj7`,[`x`,5,5,7,7,6],[null,1,1,3,4,2],{fret:5,fromString:1,toString:2,finger:1}),I(`Gmmaj7`,[`x`,10,12,11,11,10],[null,1,4,2,3,1],{fret:10,fromString:1,toString:5,finger:1}),I(`Gmmaj7b5`,[3,4,4,3,`x`,3],[1,2,3,1,null,1],{fret:3,fromString:0,toString:5,finger:1}),I(`Gmmaj7b5`,[`x`,`x`,5,6,7,6],[null,null,1,2,4,3]),I(`Gmmaj7b5`,[9,10,11,11,11,`x`],[1,2,3,3,3,null],{fret:11,fromString:2,toString:4,finger:3}),I(`Gmmaj7b5`,[`x`,10,11,11,11,`x`],[null,1,2,3,4,null]),I(`Gmmaj9`,[3,0,0,3,3,2],[2,0,0,3,4,1]),I(`Gmmaj9`,[3,5,4,3,3,5],[1,3,2,1,1,4],{fret:3,fromString:0,toString:4,finger:1}),I(`Gmmaj9`,[`x`,`x`,7,0,7,6],[null,null,2,0,3,1]),I(`Gmmaj9`,[`x`,10,8,11,10,`x`],[null,2,1,4,3,null]),I(`Gmmaj11`,[3,3,4,3,3,5],[1,1,2,1,1,4],{fret:3,fromString:0,toString:4,finger:1}),I(`Gmmaj11`,[`x`,5,5,5,7,6],[null,1,1,1,3,2],{fret:5,fromString:1,toString:3,finger:1}),I(`Gmmaj11`,[`x`,10,8,11,10,8],[null,2,1,4,3,1],{fret:8,fromString:2,toString:5,finger:1}),I(`Gmmaj11`,[10,10,10,11,11,10],[1,1,1,2,3,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Gadd9`,[3,0,0,2,0,3],[2,0,0,1,0,3]),I(`Gadd9`,[`x`,`x`,3,2,1,4],[null,null,3,2,1,4]),I(`Gadd9`,[`x`,10,9,7,10,7],[null,3,2,1,4,1],{fret:7,fromString:3,toString:5,finger:1}),I(`Gadd9`,[`x`,10,9,0,10,10],[null,2,1,0,3,4]),I(`Gmadd9`,[3,1,0,2,3,3],[3,1,0,2,4,4]),I(`Gmadd9`,[`x`,`x`,5,3,3,5],[null,null,3,1,1,4],{fret:3,fromString:3,toString:4,finger:1}),I(`Gmadd9`,[`x`,`x`,7,0,8,6],[null,null,2,0,3,1]),I(`Gmadd9`,[`x`,10,8,7,10,`x`],[null,3,2,1,4,null]),I(`G/F#`,[2,2,0,0,0,3],[1,2,0,0,0,3]),I(`G/F#`,[2,2,0,0,3,3],[1,2,0,0,3,4]),I(`G/F#`,[`x`,`x`,4,4,3,3],[null,null,2,3,1,1],{fret:3,fromString:4,toString:5,finger:1}),I(`G/B`,[`x`,2,0,0,3,3],[null,1,0,0,2,3]),I(`G/B`,[`x`,2,0,0,0,3],[null,1,0,0,0,2]),I(`G/B`,[`x`,2,5,4,3,3],[null,1,4,3,2,2],{fret:3,fromString:4,toString:5,finger:2}),I(`G/D`,[`x`,`x`,0,0,0,3],[null,null,0,0,0,1]),I(`G/D`,[`x`,5,5,4,3,3],[null,3,4,2,1,1],{fret:3,fromString:4,toString:5,finger:1}),I(`G/D`,[`x`,5,5,7,8,7],[null,1,1,3,4,3],{fret:5,fromString:1,toString:2,finger:1}),I(`G/E`,[0,2,0,0,3,3],[0,1,0,0,2,3]),I(`G/E`,[0,2,0,0,0,3],[0,1,0,0,0,2]),I(`G/E`,[`x`,`x`,2,4,3,3],[null,null,1,4,2,3]),I(`G/F`,[1,2,0,0,3,3],[1,2,0,0,3,4]),I(`G/F`,[1,2,0,0,0,3],[1,2,0,0,0,3]),I(`G/F`,[`x`,`x`,3,4,3,3],[null,null,1,2,1,1]),I(`Ab`,[4,3,1,1,1,`x`],[3,2,1,1,1,null],{fret:1,fromString:2,toString:4,finger:1}),I(`Ab`,[4,6,6,5,4,4],[1,3,4,2,1,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Ab`,[`x`,6,6,8,9,8],[null,1,1,2,4,3],{fret:6,fromString:1,toString:2,finger:1}),I(`Ab`,[8,11,10,8,9,8],[1,4,3,1,2,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Abm`,[4,6,6,4,4,4],[1,3,4,1,1,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Abm`,[`x`,`x`,6,8,9,7],[null,null,1,3,4,2]),I(`Abm`,[`x`,`x`,9,8,9,7],[null,null,3,2,4,1]),I(`Abm`,[11,11,13,13,12,11],[1,1,3,4,2,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Abdim`,[4,2,`x`,4,3,`x`],[3,1,null,4,2,null]),I(`Abdim`,[`x`,`x`,6,7,`x`,7],[null,null,1,2,null,3]),I(`Abdim`,[`x`,11,9,`x`,9,10],[null,4,1,null,2,3]),I(`Abdim`,[`x`,11,12,13,12,`x`],[null,1,2,4,3,null]),I(`Abdim7`,[`x`,`x`,0,1,0,1],[null,null,0,1,0,2]),I(`Abdim7`,[4,`x`,3,4,3,4],[2,null,1,3,1,4],{fret:3,fromString:2,toString:4,finger:1}),I(`Abdim7`,[`x`,`x`,6,7,6,7],[null,null,1,3,2,4]),I(`Abdim7`,[10,11,12,10,12,10],[1,2,3,1,4,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Absus2`,[4,`x`,`x`,3,4,4],[2,null,null,1,3,4]),I(`Absus2`,[4,6,6,`x`,4,6],[1,2,3,null,1,4],{fret:4,fromString:0,toString:4,finger:1}),I(`Absus2`,[6,6,6,8,9,6],[1,1,1,3,4,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Absus2`,[11,11,13,13,11,11],[1,1,3,4,1,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Absus4`,[`x`,`x`,1,1,2,4],[null,null,1,1,2,4],{fret:1,fromString:2,toString:3,finger:1}),I(`Absus4`,[4,6,6,6,4,4],[1,2,3,4,1,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Absus4`,[`x`,6,6,8,9,9],[null,1,1,2,3,4],{fret:6,fromString:1,toString:2,finger:1}),I(`Absus4`,[11,11,13,13,14,11],[1,1,2,3,4,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Ab7sus4`,[`x`,`x`,1,1,2,2],[null,null,1,1,2,2],{fret:1,fromString:2,toString:3,finger:1}),I(`Ab7sus4`,[4,6,4,6,4,4],[1,3,1,4,1,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Ab7sus4`,[`x`,11,11,11,9,9],[null,2,3,4,1,1],{fret:9,fromString:4,toString:5,finger:1}),I(`Ab7sus4`,[11,11,13,11,14,11],[1,1,3,1,4,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Abaug`,[4,3,2,1,1,`x`],[4,3,2,1,1,null],{fret:1,fromString:3,toString:4,finger:1}),I(`Abaug`,[4,`x`,6,5,5,`x`],[1,null,4,2,3,null]),I(`Abaug`,[`x`,`x`,6,5,5,`x`],[null,null,2,1,1,null],{fret:5,fromString:3,toString:4,finger:1}),I(`Abaug`,[`x`,11,10,9,9,`x`],[null,3,2,1,1,null],{fret:9,fromString:3,toString:4,finger:1}),I(`Ab6`,[`x`,3,1,1,1,1],[null,3,1,1,1,1],{fret:1,fromString:2,toString:5,finger:1}),I(`Ab6`,[4,`x`,3,5,4,`x`],[2,null,1,4,3,null]),I(`Ab6`,[`x`,6,6,8,6,8],[null,1,1,3,1,4],{fret:6,fromString:1,toString:4,finger:1}),I(`Ab6`,[`x`,11,10,10,9,`x`],[null,4,2,3,1,null]),I(`Ab6/9`,[`x`,1,1,1,1,1],[null,1,1,1,1,1],{fret:1,fromString:1,toString:5,finger:1}),I(`Ab6/9`,[4,3,3,3,4,4],[2,1,1,1,3,4],{fret:3,fromString:1,toString:3,finger:1}),I(`Ab6/9`,[`x`,`x`,6,5,6,6],[null,null,2,1,3,4]),I(`Ab6/9`,[`x`,11,10,10,11,11],[null,2,1,1,3,4],{fret:10,fromString:2,toString:3,finger:1}),I(`Ab7`,[`x`,`x`,1,1,1,2],[null,null,1,1,1,2],{fret:1,fromString:2,toString:4,finger:1}),I(`Ab7`,[4,6,4,5,4,4],[1,3,1,2,1,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Ab7`,[`x`,6,6,8,7,8],[null,1,1,3,2,4],{fret:6,fromString:1,toString:2,finger:1}),I(`Ab7`,[11,11,13,11,13,11],[1,1,3,1,4,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Ab7b5`,[4,`x`,4,5,3,`x`],[2,null,3,4,1,null]),I(`Ab7b5`,[`x`,`x`,6,7,7,8],[null,null,1,2,3,4]),I(`Ab7b5`,[`x`,9,10,11,9,10],[null,1,2,4,1,3],{fret:9,fromString:1,toString:4,finger:1}),I(`Ab7b5`,[`x`,11,12,11,13,`x`],[null,1,2,1,3,null],{fret:11,fromString:1,toString:3,finger:1}),I(`Ab7#5`,[4,`x`,4,5,5,0],[1,null,2,3,4,0]),I(`Ab7#5`,[`x`,`x`,6,9,7,8],[null,null,1,4,2,3]),I(`Ab7#5`,[`x`,11,10,11,9,0],[null,3,2,4,1,0]),I(`Ab7#5`,[`x`,11,14,11,13,12],[null,1,4,1,3,2],{fret:11,fromString:1,toString:3,finger:1}),I(`Ab9`,[4,3,4,3,4,`x`],[2,1,3,1,4,null],{fret:3,fromString:1,toString:3,finger:1}),I(`Ab9`,[4,6,4,5,4,6],[1,3,1,2,1,4],{fret:4,fromString:0,toString:4,finger:1}),I(`Ab9`,[`x`,`x`,6,5,7,6],[null,null,2,1,4,3]),I(`Ab9`,[11,11,10,11,11,11],[2,2,1,3,3,4]),I(`Ab9b5`,[4,3,0,3,`x`,2],[4,2,0,3,null,1]),I(`Ab9b5`,[4,3,4,3,3,4],[2,1,3,1,1,4],{fret:3,fromString:1,toString:4,finger:1}),I(`Ab9b5`,[4,5,4,5,`x`,6],[1,2,1,3,null,4],{fret:4,fromString:0,toString:2,finger:1}),I(`Ab9b5`,[`x`,11,10,11,11,10],[null,2,1,3,4,1],{fret:10,fromString:2,toString:5,finger:1}),I(`Ab9#5`,[2,1,2,1,1,2],[2,1,3,1,1,4],{fret:1,fromString:1,toString:4,finger:1}),I(`Ab9#5`,[4,3,4,3,5,0],[2,1,3,1,4,0],{fret:3,fromString:1,toString:3,finger:1}),I(`Ab9#5`,[`x`,`x`,4,5,5,6],[null,null,1,2,3,4]),I(`Ab9#5`,[`x`,11,10,11,11,0],[null,2,1,3,4,0]),I(`Ab7b9`,[`x`,0,1,1,1,2],[null,0,1,1,1,2],{fret:1,fromString:2,toString:4,finger:1}),I(`Ab7b9`,[`x`,`x`,4,5,4,5],[null,null,1,2,1,3],{fret:4,fromString:2,toString:4,finger:1}),I(`Ab7b9`,[`x`,`x`,6,5,7,5],[null,null,2,1,3,1],{fret:5,fromString:3,toString:5,finger:1}),I(`Ab7b9`,[`x`,11,10,11,10,11],[null,2,1,3,1,4],{fret:10,fromString:2,toString:4,finger:1}),I(`Ab7#9`,[4,3,4,4,4,4],[2,1,3,3,3,4]),I(`Ab7#9`,[4,6,4,5,7,7],[1,3,1,2,4,4],{fret:4,fromString:0,toString:2,finger:1}),I(`Ab7#9`,[`x`,`x`,6,5,7,7],[null,null,3,1,4,4],{fret:7,fromString:4,toString:5,finger:4}),I(`Ab7#9`,[`x`,11,10,11,12,`x`],[null,2,1,3,4,null]),I(`Ab11`,[4,4,4,5,4,4],[1,1,1,2,1,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Ab11`,[6,6,6,6,7,8],[1,1,1,1,2,3],{fret:6,fromString:0,toString:3,finger:1}),I(`Ab11`,[`x`,11,10,11,9,9],[null,3,2,4,1,1],{fret:9,fromString:4,toString:5,finger:1}),I(`Ab11`,[`x`,11,11,11,13,11],[null,1,1,1,3,1],{fret:11,fromString:1,toString:5,finger:1}),I(`Ab9#11`,[4,`x`,4,5,3,`x`],[2,null,3,4,1,null]),I(`Ab9#11`,[`x`,`x`,6,7,7,8],[null,null,1,2,3,4]),I(`Ab9#11`,[`x`,11,10,11,11,10],[null,2,1,3,4,1],{fret:10,fromString:2,toString:5,finger:1}),I(`Ab9#11`,[`x`,11,12,11,13,11],[null,1,2,1,3,1],{fret:11,fromString:1,toString:5,finger:1}),I(`Ab13`,[4,1,3,1,1,2],[4,1,3,1,1,2],{fret:1,fromString:1,toString:4,finger:1}),I(`Ab13`,[4,6,4,5,6,4],[1,3,1,2,4,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Ab13`,[4,4,4,5,6,6],[1,1,1,2,3,4],{fret:4,fromString:0,toString:2,finger:1}),I(`Ab13`,[`x`,11,10,11,13,13],[null,2,1,3,4,4],{fret:13,fromString:4,toString:5,finger:4}),I(`Abmaj7`,[4,6,5,5,4,4],[1,4,2,3,1,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Abmaj7`,[`x`,6,6,8,8,8],[null,1,1,3,3,3],{fret:6,fromString:1,toString:2,finger:1}),I(`Abmaj7`,[`x`,11,10,12,9,`x`],[null,3,2,4,1,null]),I(`Abmaj7`,[11,11,13,12,13,11],[1,1,3,2,4,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Abmaj7b5`,[4,3,5,5,3,3],[2,1,3,4,1,1],{fret:3,fromString:1,toString:5,finger:1}),I(`Abmaj7b5`,[4,5,5,5,`x`,`x`],[1,2,3,4,null,null]),I(`Abmaj7b5`,[0,0,6,7,8,8],[0,0,1,2,3,4]),I(`Abmaj7b5`,[`x`,11,12,12,13,`x`],[null,1,2,2,4,null],{fret:12,fromString:2,toString:3,finger:2}),I(`Abmaj7#5`,[4,3,2,0,1,0],[4,3,2,0,1,0]),I(`Abmaj7#5`,[4,3,5,0,5,0],[2,1,3,0,4,0]),I(`Abmaj7#5`,[8,11,10,9,8,8],[1,4,3,2,1,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Abmaj7#5`,[`x`,11,14,12,13,`x`],[null,1,4,2,3,null]),I(`Abmaj9`,[`x`,1,1,1,1,3],[null,1,1,1,1,4],{fret:1,fromString:1,toString:4,finger:1}),I(`Abmaj9`,[4,3,5,3,4,3],[2,1,4,1,3,1],{fret:3,fromString:1,toString:5,finger:1}),I(`Abmaj9`,[4,6,5,5,4,6],[1,3,2,2,1,4],{fret:4,fromString:0,toString:4,finger:1}),I(`Abmaj9`,[11,11,10,12,11,`x`],[2,2,1,4,3,null]),I(`Abmaj11`,[4,3,1,0,2,`x`],[4,3,1,0,2,null]),I(`Abmaj11`,[4,4,5,5,4,4],[1,1,2,3,1,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Abmaj11`,[`x`,`x`,6,6,8,8],[null,null,1,1,3,4],{fret:6,fromString:2,toString:3,finger:1}),I(`Abmaj11`,[11,11,11,12,13,11],[1,1,1,2,3,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Abmaj13`,[4,3,3,3,4,3],[2,1,1,1,3,1],{fret:3,fromString:1,toString:5,finger:1}),I(`Abmaj13`,[4,4,5,5,6,4],[1,1,2,3,4,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Abmaj13`,[`x`,11,10,10,8,8],[null,4,2,3,1,1],{fret:8,fromString:4,toString:5,finger:1}),I(`Abmaj13`,[`x`,11,11,12,13,13],[null,1,1,2,3,4],{fret:11,fromString:1,toString:2,finger:1}),I(`Abm6`,[4,`x`,3,4,4,`x`],[2,null,1,3,4,null]),I(`Abm6`,[4,6,6,4,6,4],[1,2,3,1,4,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Abm6`,[`x`,6,6,8,6,7],[null,1,1,3,1,2],{fret:6,fromString:1,toString:4,finger:1}),I(`Abm6`,[`x`,11,9,10,9,11],[null,3,1,2,1,4],{fret:9,fromString:2,toString:4,finger:1}),I(`Abm7`,[4,6,4,4,4,4],[1,3,1,1,1,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Abm7`,[`x`,6,6,8,7,7],[null,1,1,4,2,3],{fret:6,fromString:1,toString:2,finger:1}),I(`Abm7`,[`x`,11,9,11,9,`x`],[null,2,1,3,1,null],{fret:9,fromString:2,toString:4,finger:1}),I(`Abm7`,[11,11,13,11,12,11],[1,1,3,1,2,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Abm7b5`,[`x`,`x`,0,1,0,2],[null,null,0,1,0,3]),I(`Abm7b5`,[4,`x`,4,4,3,`x`],[2,null,3,4,1,null]),I(`Abm7b5`,[`x`,`x`,6,7,7,7],[null,null,1,2,2,2],{fret:7,fromString:3,toString:5,finger:2}),I(`Abm7b5`,[`x`,11,12,11,12,`x`],[null,1,3,2,4,null]),I(`Abm9`,[4,1,1,1,0,2],[4,1,1,2,0,3]),I(`Abm9`,[4,6,4,4,4,6],[1,3,1,1,1,4],{fret:4,fromString:0,toString:4,finger:1}),I(`Abm9`,[7,9,8,8,9,7],[1,3,2,2,4,1],{fret:8,fromString:2,toString:3,finger:2}),I(`Abm9`,[`x`,11,9,11,11,11],[null,2,1,3,4,4]),I(`Abm6/9`,[4,`x`,3,4,4,6],[2,null,1,3,3,4]),I(`Abm6/9`,[4,6,6,4,6,6],[1,2,2,1,3,4],{fret:4,fromString:0,toString:3,finger:1}),I(`Abm6/9`,[7,6,6,8,6,6],[2,1,1,3,1,1],{fret:6,fromString:1,toString:5,finger:1}),I(`Abm6/9`,[`x`,11,9,10,11,11],[null,3,1,2,4,4]),I(`Abm11`,[4,2,4,3,2,2],[3,1,4,2,1,1],{fret:2,fromString:1,toString:5,finger:1}),I(`Abm11`,[4,4,4,4,4,6],[1,1,1,1,1,4],{fret:4,fromString:0,toString:4,finger:1}),I(`Abm11`,[`x`,`x`,6,6,7,7],[null,null,1,1,2,3],{fret:6,fromString:2,toString:3,finger:1}),I(`Abm11`,[`x`,11,9,11,11,9],[null,3,1,3,4,1],{fret:9,fromString:2,toString:5,finger:1}),I(`Abmmaj7`,[`x`,2,1,1,4,3],[null,2,1,1,4,3],{fret:1,fromString:2,toString:3,finger:1}),I(`Abmmaj7`,[4,6,5,4,4,4],[1,3,2,1,1,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Abmmaj7`,[`x`,6,6,8,8,7],[null,1,1,3,4,2],{fret:6,fromString:1,toString:2,finger:1}),I(`Abmmaj7`,[`x`,11,13,12,12,11],[null,1,4,2,3,1],{fret:11,fromString:1,toString:5,finger:1}),I(`Abmmaj7b5`,[4,5,5,4,`x`,4],[1,2,3,1,null,1],{fret:4,fromString:0,toString:5,finger:1}),I(`Abmmaj7b5`,[`x`,`x`,6,7,8,7],[null,null,1,2,4,3]),I(`Abmmaj7b5`,[10,11,12,12,12,`x`],[1,2,3,3,3,null],{fret:12,fromString:2,toString:4,finger:3}),I(`Abmmaj7b5`,[`x`,11,12,12,12,`x`],[null,1,2,3,4,null]),I(`Abmmaj9`,[4,`x`,5,3,0,4],[2,null,4,1,0,3]),I(`Abmmaj9`,[4,6,5,4,4,6],[1,3,2,1,1,4],{fret:4,fromString:0,toString:4,finger:1}),I(`Abmmaj9`,[6,6,6,8,8,7],[1,1,1,3,4,2],{fret:6,fromString:0,toString:2,finger:1}),I(`Abmmaj9`,[`x`,11,9,12,11,`x`],[null,2,1,4,3,null]),I(`Abmmaj11`,[4,4,5,4,4,6],[1,1,2,1,1,4],{fret:4,fromString:0,toString:4,finger:1}),I(`Abmmaj11`,[`x`,6,6,6,8,7],[null,1,1,1,3,2],{fret:6,fromString:1,toString:3,finger:1}),I(`Abmmaj11`,[`x`,11,9,12,11,9],[null,2,1,4,3,1],{fret:9,fromString:2,toString:5,finger:1}),I(`Abmmaj11`,[11,11,11,12,12,11],[1,1,1,2,3,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Abadd9`,[4,3,`x`,3,4,`x`],[3,1,null,2,4,null]),I(`Abadd9`,[`x`,`x`,6,5,4,6],[null,null,3,2,1,4]),I(`Abadd9`,[`x`,11,10,8,11,8],[null,3,2,1,4,1],{fret:8,fromString:3,toString:5,finger:1}),I(`Abadd9`,[`x`,11,10,`x`,11,11],[null,2,1,null,3,4]),I(`Abmadd9`,[4,2,`x`,3,4,`x`],[3,1,null,2,4,null]),I(`Abmadd9`,[`x`,`x`,6,4,4,6],[null,null,3,1,1,4],{fret:4,fromString:3,toString:4,finger:1}),I(`Abmadd9`,[4,6,6,4,4,6],[1,2,3,1,1,4],{fret:4,fromString:0,toString:4,finger:1}),I(`Abmadd9`,[`x`,11,9,8,11,`x`],[null,3,2,1,4,null]),I(`A`,[`x`,0,2,2,2,0],[null,0,1,2,3,0]),I(`A`,[`x`,0,2,2,2,5],[null,0,1,1,1,4],{fret:2,fromString:2,toString:4,finger:1}),I(`A`,[5,7,7,6,5,5],[1,3,4,2,1,1],{fret:5,fromString:0,toString:5,finger:1}),I(`A`,[`x`,0,7,9,10,9],[null,0,1,2,4,3]),I(`Am`,[`x`,0,2,2,1,0],[null,0,2,3,1,0]),I(`Am`,[`x`,0,2,5,5,5],[null,0,1,4,4,4],{fret:5,fromString:3,toString:5,finger:4}),I(`Am`,[5,7,7,5,5,5],[1,3,4,1,1,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Am`,[`x`,0,7,9,10,8],[null,0,1,3,4,2]),I(`Adim`,[`x`,0,1,2,1,`x`],[null,0,1,3,2,null]),I(`Adim`,[5,3,`x`,4,3,`x`],[3,1,null,4,2,null]),I(`Adim`,[`x`,`x`,7,8,`x`,8],[null,null,1,2,null,3]),I(`Adim`,[`x`,12,10,`x`,10,11],[null,4,1,null,2,3]),I(`Adim7`,[`x`,0,1,2,1,2],[null,0,1,3,2,4]),I(`Adim7`,[5,`x`,4,5,4,`x`],[2,null,1,3,1,null],{fret:4,fromString:2,toString:4,finger:1}),I(`Adim7`,[5,6,7,5,7,5],[1,2,3,1,4,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Adim7`,[`x`,0,7,8,7,8],[null,0,1,3,2,4]),I(`Asus2`,[`x`,0,2,2,0,0],[null,0,2,3,0,0]),I(`Asus2`,[`x`,0,2,4,0,0],[null,0,1,4,0,0]),I(`Asus2`,[7,7,7,9,10,7],[1,1,1,3,4,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Asus2`,[`x`,0,9,9,0,0],[null,0,1,2,0,0]),I(`Asus4`,[`x`,0,2,2,3,0],[null,0,1,2,3,0]),I(`Asus4`,[`x`,0,0,`x`,3,0],[null,0,0,null,1,0]),I(`Asus4`,[5,7,7,7,5,5],[1,3,3,4,1,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Asus4`,[`x`,7,7,9,10,10],[null,1,1,2,3,4],{fret:7,fromString:1,toString:2,finger:1}),I(`A7sus4`,[`x`,0,2,0,3,0],[null,0,2,0,3,0]),I(`A7sus4`,[5,7,5,7,5,5],[1,3,1,4,1,1],{fret:5,fromString:0,toString:5,finger:1}),I(`A7sus4`,[`x`,0,7,9,8,10],[null,0,1,3,2,4]),I(`A7sus4`,[`x`,12,12,12,10,10],[null,2,3,4,1,1],{fret:10,fromString:4,toString:5,finger:1}),I(`Aaug`,[`x`,0,3,2,2,1],[null,0,4,2,3,1]),I(`Aaug`,[5,4,3,2,2,`x`],[4,3,2,1,1,null],{fret:2,fromString:3,toString:4,finger:1}),I(`Aaug`,[5,`x`,7,6,6,5],[1,null,4,2,3,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Aaug`,[`x`,12,11,10,10,`x`],[null,3,2,1,1,null],{fret:10,fromString:3,toString:4,finger:1}),I(`A6`,[`x`,0,2,2,2,2],[null,0,1,1,1,1],{fret:2,fromString:2,toString:5,finger:1}),I(`A6`,[5,`x`,4,6,5,`x`],[2,null,1,4,3,null]),I(`A6`,[5,7,`x`,6,7,5],[1,3,null,2,4,1],{fret:5,fromString:0,toString:5,finger:1}),I(`A6`,[`x`,12,11,11,10,`x`],[null,4,2,3,1,null]),I(`A6/9`,[`x`,0,4,4,2,2],[null,0,3,4,1,1],{fret:2,fromString:4,toString:5,finger:1}),I(`A6/9`,[5,4,4,4,5,5],[2,1,1,1,3,4],{fret:4,fromString:1,toString:3,finger:1}),I(`A6/9`,[`x`,7,7,6,7,7],[null,2,2,1,3,4]),I(`A6/9`,[`x`,12,11,11,12,12],[null,2,1,1,3,4],{fret:11,fromString:2,toString:3,finger:1}),I(`A7`,[`x`,0,2,0,2,0],[null,0,2,0,3,0]),I(`A7`,[`x`,0,2,2,2,3],[null,0,1,1,1,2],{fret:2,fromString:2,toString:4,finger:1}),I(`A7`,[5,7,5,6,5,5],[1,3,1,2,1,1],{fret:5,fromString:0,toString:5,finger:1}),I(`A7`,[`x`,0,7,9,8,9],[null,0,1,3,2,4]),I(`A7b5`,[`x`,0,1,2,2,3],[null,0,1,2,3,4]),I(`A7b5`,[`x`,0,5,6,4,5],[null,0,2,4,1,3]),I(`A7b5`,[`x`,`x`,7,8,8,9],[null,null,1,2,3,4]),I(`A7b5`,[`x`,10,11,12,10,11],[null,1,2,4,1,3],{fret:10,fromString:1,toString:4,finger:1}),I(`A7#5`,[`x`,0,3,0,2,1],[null,0,3,0,2,1]),I(`A7#5`,[`x`,0,3,2,2,3],[null,0,2,1,1,3],{fret:2,fromString:3,toString:4,finger:1}),I(`A7#5`,[`x`,0,5,6,6,5],[null,0,1,2,3,1],{fret:5,fromString:2,toString:5,finger:1}),I(`A7#5`,[`x`,`x`,7,10,8,9],[null,null,1,4,2,3]),I(`A9`,[5,4,2,0,0,0],[4,3,1,0,0,0]),I(`A9`,[`x`,0,2,4,2,3],[null,0,1,3,1,2],{fret:2,fromString:2,toString:4,finger:1}),I(`A9`,[5,7,5,6,5,7],[1,3,1,2,1,4],{fret:5,fromString:0,toString:4,finger:1}),I(`A9`,[`x`,12,11,12,12,12],[null,2,1,3,3,3]),I(`A9b5`,[`x`,0,1,4,2,3],[null,0,1,4,2,3]),I(`A9b5`,[5,4,5,4,4,5],[2,1,3,1,1,4],{fret:4,fromString:1,toString:4,finger:1}),I(`A9b5`,[`x`,0,9,8,8,9],[null,0,2,1,1,3],{fret:8,fromString:3,toString:4,finger:1}),I(`A9b5`,[`x`,12,11,12,12,11],[null,2,1,3,4,1],{fret:11,fromString:2,toString:5,finger:1}),I(`A9#5`,[`x`,0,3,4,2,3],[null,0,2,4,1,3]),I(`A9#5`,[5,4,3,0,0,5],[3,2,1,0,0,4]),I(`A9#5`,[`x`,0,5,6,6,7],[null,0,1,2,3,4]),I(`A9#5`,[`x`,12,11,12,0,13],[null,2,1,3,0,4]),I(`A7b9`,[`x`,0,2,3,2,3],[null,0,1,2,1,3],{fret:2,fromString:2,toString:4,finger:1}),I(`A7b9`,[5,7,5,6,5,6],[1,4,1,2,1,3],{fret:5,fromString:0,toString:4,finger:1}),I(`A7b9`,[`x`,`x`,7,6,8,6],[null,null,2,1,3,1],{fret:6,fromString:3,toString:5,finger:1}),I(`A7b9`,[`x`,12,11,12,11,12],[null,2,1,3,1,4],{fret:11,fromString:2,toString:4,finger:1}),I(`A7#9`,[5,7,5,6,8,8],[1,3,1,2,4,4],{fret:5,fromString:0,toString:2,finger:1}),I(`A7#9`,[`x`,`x`,7,6,8,8],[null,null,2,1,3,4]),I(`A7#9`,[`x`,0,10,9,8,9],[null,0,4,2,1,3]),I(`A7#9`,[`x`,12,11,12,13,`x`],[null,2,1,3,4,null]),I(`A11`,[`x`,0,0,0,2,0],[null,0,0,0,2,0]),I(`A11`,[5,4,0,0,0,3],[3,2,0,0,0,1]),I(`A11`,[5,5,5,6,5,5],[1,1,1,2,1,1],{fret:5,fromString:0,toString:5,finger:1}),I(`A11`,[7,7,7,7,8,9],[1,1,1,1,2,3],{fret:7,fromString:0,toString:3,finger:1}),I(`A9#11`,[`x`,0,1,0,2,0],[null,0,1,0,3,0]),I(`A9#11`,[5,4,5,4,4,5],[2,1,3,1,1,4],{fret:4,fromString:1,toString:4,finger:1}),I(`A9#11`,[`x`,`x`,7,8,8,9],[null,null,1,2,3,4]),I(`A9#11`,[`x`,12,11,12,12,11],[null,2,1,3,4,1],{fret:11,fromString:2,toString:5,finger:1}),I(`A13`,[`x`,0,2,0,2,2],[null,0,1,0,2,3]),I(`A13`,[5,4,4,0,3,0],[4,2,3,0,1,0]),I(`A13`,[5,7,5,6,7,5],[1,3,1,2,4,1],{fret:5,fromString:0,toString:5,finger:1}),I(`A13`,[`x`,12,11,12,14,14],[null,2,1,3,4,4],{fret:14,fromString:4,toString:5,finger:4}),I(`Amaj7`,[`x`,0,2,1,2,0],[null,0,2,1,3,0]),I(`Amaj7`,[`x`,0,2,2,2,4],[null,0,1,1,1,4],{fret:2,fromString:2,toString:4,finger:1}),I(`Amaj7`,[5,7,6,6,5,5],[1,4,2,3,1,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Amaj7`,[`x`,0,7,9,9,9],[null,0,1,3,3,3],{fret:9,fromString:3,toString:5,finger:3}),I(`Amaj7b5`,[`x`,0,1,1,2,4],[null,0,1,1,2,4],{fret:1,fromString:2,toString:3,finger:1}),I(`Amaj7b5`,[`x`,0,1,2,2,4],[null,0,1,2,2,4],{fret:2,fromString:3,toString:4,finger:2}),I(`Amaj7b5`,[5,6,6,6,`x`,`x`],[1,2,3,4,null,null]),I(`Amaj7b5`,[`x`,0,7,8,9,9],[null,0,1,2,3,4]),I(`Amaj7#5`,[`x`,0,3,1,2,1],[null,0,3,1,2,1],{fret:1,fromString:3,toString:5,finger:1}),I(`Amaj7#5`,[`x`,0,3,2,2,4],[null,0,2,1,1,3],{fret:2,fromString:3,toString:4,finger:1}),I(`Amaj7#5`,[`x`,0,6,6,6,5],[null,0,2,3,4,1]),I(`Amaj9`,[`x`,0,2,4,2,4],[null,0,1,3,1,4],{fret:2,fromString:2,toString:4,finger:1}),I(`Amaj9`,[5,4,6,4,5,0],[2,1,4,1,3,0],{fret:4,fromString:1,toString:3,finger:1}),I(`Amaj9`,[`x`,0,6,6,5,7],[null,0,2,3,1,4]),I(`Amaj9`,[12,12,11,13,12,`x`],[2,2,1,4,3,null]),I(`Amaj11`,[`x`,0,0,1,2,0],[null,0,0,1,2,0]),I(`Amaj11`,[`x`,0,0,2,2,4],[null,0,0,1,1,4],{fret:2,fromString:3,toString:4,finger:1}),I(`Amaj11`,[5,5,6,6,5,7],[1,1,2,3,1,4],{fret:5,fromString:0,toString:4,finger:1}),I(`Amaj11`,[10,0,9,9,9,9],[2,0,1,1,1,1],{fret:9,fromString:2,toString:5,finger:1}),I(`Amaj13`,[`x`,0,2,1,2,2],[null,0,2,1,3,4]),I(`Amaj13`,[5,4,4,4,5,4],[2,1,1,1,3,1],{fret:4,fromString:1,toString:5,finger:1}),I(`Amaj13`,[`x`,0,6,6,7,7],[null,0,1,1,3,4],{fret:6,fromString:2,toString:3,finger:1}),I(`Amaj13`,[`x`,12,11,11,9,9],[null,4,2,3,1,1],{fret:9,fromString:4,toString:5,finger:1}),I(`Am6`,[`x`,0,2,2,1,2],[null,0,2,3,1,4]),I(`Am6`,[5,`x`,4,5,5,5],[2,null,1,3,3,4]),I(`Am6`,[5,7,7,5,7,5],[1,2,3,1,4,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Am6`,[`x`,7,7,9,7,8],[null,1,1,3,1,2],{fret:7,fromString:1,toString:4,finger:1}),I(`Am7`,[`x`,0,2,0,1,0],[null,0,2,0,1,0]),I(`Am7`,[`x`,0,2,2,1,3],[null,0,2,3,1,4]),I(`Am7`,[5,7,5,5,5,5],[1,3,1,1,1,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Am7`,[`x`,7,7,9,8,8],[null,1,1,4,2,3],{fret:7,fromString:1,toString:2,finger:1}),I(`Am7b5`,[`x`,0,1,0,1,`x`],[null,0,2,0,3,null]),I(`Am7b5`,[5,`x`,5,5,4,`x`],[2,null,3,4,1,null]),I(`Am7b5`,[5,6,7,5,8,5],[1,2,3,1,4,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Am7b5`,[`x`,`x`,7,8,8,8],[null,null,1,2,2,2],{fret:8,fromString:3,toString:5,finger:2}),I(`Am9`,[`x`,0,2,4,1,3],[null,0,2,4,1,3]),I(`Am9`,[5,7,5,5,5,7],[1,3,1,1,1,4],{fret:5,fromString:0,toString:4,finger:1}),I(`Am9`,[8,0,9,0,8,0],[1,0,3,0,2,0]),I(`Am9`,[`x`,12,10,12,12,12],[null,2,1,3,4,4]),I(`Am6/9`,[`x`,0,4,5,0,0],[null,0,2,4,0,0]),I(`Am6/9`,[5,7,7,5,7,7],[1,2,2,1,3,4],{fret:5,fromString:0,toString:3,finger:1}),I(`Am6/9`,[8,0,7,9,7,7],[2,0,1,3,1,1],{fret:7,fromString:2,toString:5,finger:1}),I(`Am6/9`,[`x`,12,10,11,12,12],[null,3,1,2,4,4]),I(`Am11`,[`x`,0,0,0,1,0],[null,0,0,0,1,0]),I(`Am11`,[5,3,5,4,3,3],[3,1,4,2,1,1],{fret:3,fromString:1,toString:5,finger:1}),I(`Am11`,[5,5,5,5,5,7],[1,1,1,1,1,4],{fret:5,fromString:0,toString:4,finger:1}),I(`Am11`,[`x`,12,10,12,12,10],[null,2,1,3,4,1],{fret:10,fromString:2,toString:5,finger:1}),I(`Ammaj7`,[`x`,0,2,1,1,0],[null,0,3,1,2,0]),I(`Ammaj7`,[5,7,6,5,5,5],[1,3,2,1,1,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Ammaj7`,[`x`,7,7,9,9,8],[null,1,1,3,4,2],{fret:7,fromString:1,toString:2,finger:1}),I(`Ammaj7`,[`x`,12,10,9,9,`x`],[null,4,2,1,1,null],{fret:9,fromString:3,toString:4,finger:1}),I(`Ammaj7b5`,[`x`,0,1,1,1,4],[null,0,1,1,1,4],{fret:1,fromString:2,toString:4,finger:1}),I(`Ammaj7b5`,[5,6,6,5,`x`,5],[1,2,3,1,null,1],{fret:5,fromString:0,toString:5,finger:1}),I(`Ammaj7b5`,[`x`,`x`,7,8,9,8],[null,null,1,2,4,3]),I(`Ammaj7b5`,[11,12,13,13,13,`x`],[1,2,3,3,3,null],{fret:13,fromString:2,toString:4,finger:3}),I(`Ammaj9`,[5,3,6,4,0,0],[3,1,4,2,0,0]),I(`Ammaj9`,[`x`,0,6,5,0,4],[null,0,3,2,0,1]),I(`Ammaj9`,[5,7,6,5,5,7],[1,3,2,1,1,4],{fret:5,fromString:0,toString:4,finger:1}),I(`Ammaj9`,[`x`,0,9,9,9,8],[null,0,2,3,4,1]),I(`Ammaj11`,[`x`,0,0,1,1,0],[null,0,0,1,2,0]),I(`Ammaj11`,[5,5,6,5,5,7],[1,1,2,1,1,4],{fret:5,fromString:0,toString:4,finger:1}),I(`Ammaj11`,[`x`,0,7,7,9,8],[null,0,1,1,3,2],{fret:7,fromString:2,toString:3,finger:1}),I(`Ammaj11`,[`x`,12,10,13,12,10],[null,2,1,4,3,1],{fret:10,fromString:2,toString:5,finger:1}),I(`Aadd9`,[`x`,0,2,4,2,0],[null,0,1,3,2,0]),I(`Aadd9`,[`x`,`x`,7,6,5,7],[null,null,3,2,1,4]),I(`Aadd9`,[`x`,12,11,9,12,9],[null,3,2,1,4,1],{fret:9,fromString:3,toString:5,finger:1}),I(`Aadd9`,[`x`,12,11,`x`,12,12],[null,2,1,null,3,4]),I(`Amadd9`,[`x`,0,2,4,1,0],[null,0,2,4,1,0]),I(`Amadd9`,[`x`,`x`,7,5,5,7],[null,null,3,1,1,4],{fret:5,fromString:3,toString:4,finger:1}),I(`Amadd9`,[`x`,`x`,7,9,0,8],[null,null,1,3,0,2]),I(`Amadd9`,[`x`,12,10,9,12,`x`],[null,3,2,1,4,null]),I(`A/C#`,[`x`,4,2,2,5,5],[null,3,1,1,4,4],{fret:2,fromString:2,toString:3,finger:1}),I(`A/C#`,[`x`,4,2,2,2,5],[null,3,1,1,1,4],{fret:2,fromString:2,toString:4,finger:1}),I(`A/C#`,[`x`,4,7,6,5,5],[null,1,4,3,2,2],{fret:5,fromString:4,toString:5,finger:2}),I(`A/E`,[0,0,2,2,2,0],[0,0,1,2,3,0]),I(`A/E`,[`x`,7,7,6,5,5],[null,3,4,2,1,1],{fret:5,fromString:4,toString:5,finger:1}),I(`A/E`,[`x`,`x`,2,2,2,5],[null,null,1,1,1,4],{fret:2,fromString:2,toString:4,finger:1}),I(`A/F`,[1,0,2,2,2,0],[1,0,2,3,4,0]),I(`A/F`,[`x`,`x`,3,2,2,0],[null,null,3,1,2,0]),I(`A/F`,[1,4,2,2,2,`x`],[1,4,2,2,2,null],{fret:2,fromString:2,toString:4,finger:2}),I(`A/F#`,[2,0,2,2,2,0],[1,0,2,3,4,0]),I(`A/F#`,[2,4,2,2,5,5],[1,3,1,1,4,4],{fret:2,fromString:0,toString:3,finger:1}),I(`A/F#`,[2,4,2,2,2,5],[1,3,1,1,1,4],{fret:2,fromString:0,toString:4,finger:1}),I(`A/G`,[3,0,2,2,2,0],[4,0,1,2,3,0]),I(`A/G`,[`x`,`x`,5,6,5,5],[null,null,1,2,1,1],{fret:5,fromString:2,toString:5,finger:1}),I(`A/G`,[3,4,2,2,5,5],[2,3,1,1,4,4]),I(`A/G#`,[4,4,2,2,5,5],[2,3,1,1,4,4],{fret:2,fromString:2,toString:3,finger:1}),I(`A/G#`,[4,4,2,2,2,5],[2,3,1,1,1,4],{fret:2,fromString:2,toString:4,finger:1}),I(`A/G#`,[`x`,`x`,6,6,5,5],[null,null,2,3,1,1],{fret:5,fromString:4,toString:5,finger:1}),I(`Am/C`,[`x`,3,2,2,1,0],[null,4,2,3,1,0]),I(`Am/C`,[`x`,3,2,5,5,5],[null,2,1,4,4,4],{fret:5,fromString:3,toString:5,finger:4}),I(`Am/C`,[`x`,3,2,2,5,5],[null,2,1,1,4,4],{fret:2,fromString:2,toString:3,finger:1}),I(`Am/E`,[0,0,2,2,1,0],[0,0,2,3,1,0]),I(`Am/E`,[0,3,2,2,1,0],[0,4,2,3,1,0]),I(`Am/E`,[`x`,7,7,5,5,5],[null,3,4,1,1,1],{fret:5,fromString:3,toString:5,finger:1}),I(`Am/F`,[1,0,2,2,1,0],[1,0,3,4,2,0]),I(`Am/F`,[`x`,`x`,3,2,1,0],[null,null,3,2,1,0]),I(`Am/F`,[1,3,2,2,1,`x`],[1,4,2,3,1,null],{fret:1,fromString:0,toString:4,finger:1}),I(`Am/F#`,[2,0,2,2,1,0],[2,0,3,4,1,0]),I(`Am/F#`,[`x`,`x`,4,5,5,5],[null,null,1,2,3,4]),I(`Am/F#`,[2,3,2,5,5,5],[1,2,1,4,4,4],{fret:2,fromString:0,toString:2,finger:1}),I(`Am/G`,[`x`,`x`,5,5,5,5],[null,null,1,1,1,1],{fret:5,fromString:2,toString:5,finger:1}),I(`Am/G`,[3,0,2,2,1,0],[4,0,2,3,1,0]),I(`Am/G`,[3,3,2,5,5,5],[2,3,1,4,4,4],{fret:5,fromString:3,toString:5,finger:4}),I(`Am/G#`,[`x`,`x`,4,5,5,5],[null,null,2,1,1,1],{fret:5,fromString:3,toString:5,finger:1}),I(`Am/G#`,[4,3,2,5,5,5],[3,2,1,4,4,4],{fret:5,fromString:3,toString:5,finger:4}),I(`Am/G#`,[4,3,2,2,5,5],[3,2,1,1,4,4],{fret:2,fromString:2,toString:3,finger:1}),I(`Bb`,[`x`,1,3,3,3,1],[null,1,2,3,4,1],{fret:1,fromString:1,toString:5,finger:1}),I(`Bb`,[6,5,3,3,3,`x`],[4,3,1,1,1,null],{fret:3,fromString:2,toString:4,finger:1}),I(`Bb`,[6,8,8,7,6,6],[1,3,4,2,1,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Bb`,[`x`,8,8,10,11,10],[null,1,1,2,4,3],{fret:8,fromString:1,toString:2,finger:1}),I(`Bbm`,[`x`,1,3,3,2,1],[null,1,3,4,2,1],{fret:1,fromString:1,toString:5,finger:1}),I(`Bbm`,[6,8,8,6,6,6],[1,3,4,1,1,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Bbm`,[`x`,`x`,8,6,6,6],[null,null,3,1,1,1],{fret:6,fromString:3,toString:5,finger:1}),I(`Bbm`,[`x`,`x`,8,10,11,9],[null,null,1,3,4,2]),I(`Bbdim`,[`x`,1,2,3,2,`x`],[null,1,2,4,3,null]),I(`Bbdim`,[6,4,`x`,6,5,`x`],[3,1,null,4,2,null]),I(`Bbdim`,[`x`,`x`,8,9,`x`,9],[null,null,1,2,null,3]),I(`Bbdim`,[`x`,13,11,`x`,11,12],[null,4,1,null,2,3]),I(`Bbdim7`,[`x`,1,2,0,2,0],[null,1,2,0,3,0]),I(`Bbdim7`,[`x`,`x`,2,3,2,3],[null,null,1,3,2,4]),I(`Bbdim7`,[6,7,8,6,8,6],[1,2,3,1,4,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Bbdim7`,[`x`,`x`,8,9,8,9],[null,null,1,3,2,4]),I(`Bbsus2`,[1,1,3,3,1,1],[1,1,3,4,1,1],{fret:1,fromString:0,toString:5,finger:1}),I(`Bbsus2`,[6,3,3,5,6,`x`],[3,1,1,2,4,null],{fret:3,fromString:1,toString:2,finger:1}),I(`Bbsus2`,[8,8,8,10,11,8],[1,1,1,3,4,1],{fret:8,fromString:0,toString:5,finger:1}),I(`Bbsus2`,[`x`,13,10,10,11,13],[null,3,1,1,2,4],{fret:10,fromString:2,toString:3,finger:1}),I(`Bbsus4`,[`x`,1,3,3,4,1],[null,1,2,3,4,1],{fret:1,fromString:1,toString:5,finger:1}),I(`Bbsus4`,[`x`,`x`,3,3,4,6],[null,null,1,1,2,4],{fret:3,fromString:2,toString:3,finger:1}),I(`Bbsus4`,[6,8,8,8,6,6],[1,3,3,3,1,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Bbsus4`,[`x`,8,8,10,11,11],[null,1,1,2,3,4],{fret:8,fromString:1,toString:2,finger:1}),I(`Bb7sus4`,[`x`,1,3,1,4,1],[null,1,3,1,4,1],{fret:1,fromString:1,toString:5,finger:1}),I(`Bb7sus4`,[`x`,`x`,3,3,4,4],[null,null,1,1,2,2],{fret:3,fromString:2,toString:3,finger:1}),I(`Bb7sus4`,[6,8,6,8,6,6],[1,3,1,4,1,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Bb7sus4`,[`x`,`x`,8,10,9,11],[null,null,1,3,2,4]),I(`Bbaug`,[`x`,1,4,3,3,`x`],[null,1,4,2,3,null]),I(`Bbaug`,[6,5,4,3,3,`x`],[4,3,2,1,1,null],{fret:3,fromString:3,toString:4,finger:1}),I(`Bbaug`,[`x`,`x`,8,7,7,6],[null,null,4,2,3,1]),I(`Bbaug`,[`x`,`x`,8,7,7,`x`],[null,null,2,1,1,null],{fret:7,fromString:3,toString:4,finger:1}),I(`Bb6`,[`x`,1,3,3,3,3],[null,1,3,3,3,3],{fret:3,fromString:2,toString:5,finger:3}),I(`Bb6`,[6,5,0,0,6,6],[2,1,0,0,3,4]),I(`Bb6`,[`x`,13,11,11,10,`x`],[null,4,2,3,1,null]),I(`Bb6/9`,[`x`,1,0,0,1,1],[null,1,0,0,2,3]),I(`Bb6/9`,[6,5,5,5,6,6],[2,1,1,1,3,4],{fret:5,fromString:1,toString:3,finger:1}),I(`Bb6/9`,[`x`,8,8,7,8,8],[null,2,2,1,3,4]),I(`Bb6/9`,[`x`,13,12,12,13,13],[null,2,1,1,3,4],{fret:12,fromString:2,toString:3,finger:1}),I(`Bb7`,[`x`,1,3,1,3,1],[null,1,3,1,4,1],{fret:1,fromString:1,toString:5,finger:1}),I(`Bb7`,[6,8,6,7,6,6],[1,3,1,2,1,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Bb7`,[`x`,8,8,10,9,10],[null,1,1,3,2,4],{fret:8,fromString:1,toString:2,finger:1}),I(`Bb7`,[`x`,13,12,13,11,`x`],[null,3,2,4,1,null]),I(`Bb7b5`,[`x`,1,2,1,3,`x`],[null,1,2,1,3,null],{fret:1,fromString:1,toString:3,finger:1}),I(`Bb7b5`,[6,`x`,6,7,5,0],[2,null,3,4,1,0]),I(`Bb7b5`,[`x`,`x`,8,9,9,10],[null,null,1,2,3,4]),I(`Bb7b5`,[`x`,13,12,13,11,0],[null,3,2,4,1,0]),I(`Bb7#5`,[`x`,1,4,1,3,2],[null,1,4,1,3,2],{fret:1,fromString:1,toString:3,finger:1}),I(`Bb7#5`,[6,`x`,6,7,7,`x`],[1,null,2,3,4,null]),I(`Bb7#5`,[`x`,`x`,8,11,9,10],[null,null,1,4,2,3]),I(`Bb7#5`,[`x`,13,12,13,`x`,14],[null,2,1,3,null,4]),I(`Bb9`,[`x`,1,0,1,1,1],[null,1,0,2,3,4]),I(`Bb9`,[6,5,6,5,6,`x`],[2,1,3,1,4,null],{fret:5,fromString:1,toString:3,finger:1}),I(`Bb9`,[6,8,6,7,6,8],[1,3,1,2,1,4],{fret:6,fromString:0,toString:4,finger:1}),I(`Bb9`,[`x`,13,12,13,13,13],[null,2,1,3,3,3]),I(`Bb9b5`,[`x`,1,0,1,1,0],[null,1,0,2,3,0]),I(`Bb9b5`,[6,`x`,0,5,5,4],[4,null,0,2,3,1]),I(`Bb9b5`,[6,5,6,5,5,6],[2,1,3,1,1,4],{fret:5,fromString:1,toString:4,finger:1}),I(`Bb9b5`,[`x`,13,12,13,13,0],[null,2,1,3,4,0]),I(`Bb9#5`,[`x`,1,0,1,1,2],[null,1,0,2,3,4]),I(`Bb9#5`,[4,3,4,3,3,4],[2,1,3,1,1,4],{fret:3,fromString:1,toString:4,finger:1}),I(`Bb9#5`,[6,5,6,5,7,`x`],[2,1,3,1,4,null],{fret:5,fromString:1,toString:3,finger:1}),I(`Bb9#5`,[6,`x`,6,7,7,8],[1,null,1,2,3,4],{fret:6,fromString:0,toString:2,finger:1}),I(`Bb7b9`,[`x`,1,0,1,0,1],[null,1,0,2,0,3]),I(`Bb7b9`,[6,5,6,4,`x`,`x`],[3,2,4,1,null,null]),I(`Bb7b9`,[6,`x`,6,7,6,7],[1,null,1,2,1,3],{fret:6,fromString:0,toString:4,finger:1}),I(`Bb7b9`,[`x`,13,12,13,12,13],[null,2,1,3,1,4],{fret:12,fromString:2,toString:4,finger:1}),I(`Bb7#9`,[`x`,1,0,1,2,`x`],[null,1,0,2,3,null]),I(`Bb7#9`,[6,8,6,7,9,9],[1,3,1,2,4,4],{fret:6,fromString:0,toString:2,finger:1}),I(`Bb7#9`,[`x`,`x`,8,7,9,9],[null,null,2,1,3,4]),I(`Bb7#9`,[`x`,13,12,13,14,`x`],[null,2,1,3,4,null]),I(`Bb11`,[`x`,1,1,1,3,1],[null,1,1,1,3,1],{fret:1,fromString:1,toString:5,finger:1}),I(`Bb11`,[6,5,0,5,4,4],[4,2,0,3,1,1],{fret:4,fromString:4,toString:5,finger:1}),I(`Bb11`,[8,8,8,8,9,10],[1,1,1,1,2,3],{fret:8,fromString:0,toString:3,finger:1}),I(`Bb11`,[`x`,13,12,13,11,11],[null,3,2,4,1,1],{fret:11,fromString:4,toString:5,finger:1}),I(`Bb9#11`,[`x`,1,0,1,1,0],[null,1,0,2,3,0]),I(`Bb9#11`,[6,5,6,5,5,`x`],[2,1,3,1,1,null],{fret:5,fromString:1,toString:4,finger:1}),I(`Bb9#11`,[`x`,`x`,8,9,9,10],[null,null,1,2,3,4]),I(`Bb9#11`,[`x`,13,12,13,13,12],[null,2,1,3,4,1],{fret:12,fromString:2,toString:5,finger:1}),I(`Bb13`,[`x`,1,0,1,3,3],[null,1,0,2,4,4],{fret:3,fromString:4,toString:5,finger:4}),I(`Bb13`,[6,5,0,0,4,4],[3,2,0,0,1,1],{fret:4,fromString:4,toString:5,finger:1}),I(`Bb13`,[6,6,6,7,8,8],[1,1,1,2,3,4],{fret:6,fromString:0,toString:2,finger:1}),I(`Bb13`,[`x`,13,12,13,15,15],[null,2,1,3,4,4],{fret:15,fromString:4,toString:5,finger:4}),I(`Bbmaj7`,[`x`,1,3,2,3,1],[null,1,3,2,4,1],{fret:1,fromString:1,toString:5,finger:1}),I(`Bbmaj7`,[`x`,`x`,3,3,3,5],[null,null,1,1,1,4],{fret:3,fromString:2,toString:4,finger:1}),I(`Bbmaj7`,[6,8,7,7,6,6],[1,4,2,3,1,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Bbmaj7`,[`x`,8,8,10,10,10],[null,1,1,3,3,3],{fret:10,fromString:3,toString:5,finger:3}),I(`Bbmaj7b5`,[`x`,1,2,2,3,`x`],[null,1,2,3,4,null]),I(`Bbmaj7b5`,[6,5,7,7,5,5],[2,1,3,4,1,1],{fret:5,fromString:1,toString:5,finger:1}),I(`Bbmaj7b5`,[6,7,7,7,`x`,0],[1,2,3,4,null,0]),I(`Bbmaj7b5`,[`x`,`x`,8,9,10,10],[null,null,1,2,3,4]),I(`Bbmaj7#5`,[`x`,1,0,2,3,2],[null,1,0,2,4,3]),I(`Bbmaj7#5`,[`x`,`x`,4,3,3,5],[null,null,2,1,1,4],{fret:3,fromString:3,toString:4,finger:1}),I(`Bbmaj7#5`,[6,`x`,7,7,7,`x`],[1,null,2,3,4,null]),I(`Bbmaj7#5`,[10,13,12,11,10,10],[1,4,3,2,1,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Bbmaj9`,[1,1,0,2,1,`x`],[1,1,0,3,2,null]),I(`Bbmaj9`,[6,3,3,3,3,5],[4,1,1,1,1,3],{fret:3,fromString:1,toString:4,finger:1}),I(`Bbmaj9`,[6,5,7,5,6,`x`],[2,1,4,1,3,null],{fret:5,fromString:1,toString:3,finger:1}),I(`Bbmaj9`,[6,8,7,7,6,8],[1,3,2,2,1,4],{fret:6,fromString:0,toString:4,finger:1}),I(`Bbmaj11`,[`x`,1,1,2,3,1],[null,1,1,2,3,1],{fret:1,fromString:1,toString:5,finger:1}),I(`Bbmaj11`,[6,`x`,0,5,4,5],[4,null,0,2,1,3]),I(`Bbmaj11`,[6,6,7,7,6,6],[1,1,2,3,1,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Bbmaj11`,[`x`,`x`,8,8,10,10],[null,null,1,1,3,4],{fret:8,fromString:2,toString:3,finger:1}),I(`Bbmaj13`,[`x`,1,1,2,3,3],[null,1,1,2,3,4],{fret:1,fromString:1,toString:2,finger:1}),I(`Bbmaj13`,[6,5,5,5,6,5],[2,1,1,1,3,1],{fret:5,fromString:1,toString:5,finger:1}),I(`Bbmaj13`,[6,6,7,7,8,6],[1,1,2,3,4,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Bbmaj13`,[`x`,13,12,12,10,10],[null,4,2,3,1,1],{fret:10,fromString:4,toString:5,finger:1}),I(`Bbm6`,[`x`,1,3,`x`,2,3],[null,1,3,null,2,4]),I(`Bbm6`,[`x`,4,5,3,6,`x`],[null,2,3,1,4,null]),I(`Bbm6`,[6,`x`,5,6,6,6],[2,null,1,3,3,4]),I(`Bbm6`,[6,8,8,6,8,6],[1,2,3,1,4,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Bbm7`,[`x`,1,3,1,2,1],[null,1,3,1,2,1],{fret:1,fromString:1,toString:5,finger:1}),I(`Bbm7`,[`x`,`x`,3,3,2,4],[null,null,2,3,1,4]),I(`Bbm7`,[6,8,6,6,6,6],[1,3,1,1,1,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Bbm7`,[`x`,8,8,10,9,9],[null,1,1,4,2,3],{fret:8,fromString:1,toString:2,finger:1}),I(`Bbm7b5`,[`x`,1,2,1,2,`x`],[null,1,3,2,4,null]),I(`Bbm7b5`,[`x`,`x`,2,3,2,4],[null,null,1,2,1,4],{fret:2,fromString:2,toString:4,finger:1}),I(`Bbm7b5`,[6,`x`,6,6,5,`x`],[2,null,3,4,1,null]),I(`Bbm7b5`,[`x`,`x`,8,9,9,9],[null,null,1,2,2,2],{fret:9,fromString:3,toString:5,finger:2}),I(`Bbm9`,[`x`,`x`,3,5,2,4],[null,null,2,4,1,3]),I(`Bbm9`,[6,4,`x`,5,6,4],[3,1,null,2,4,1],{fret:4,fromString:1,toString:5,finger:1}),I(`Bbm9`,[6,8,6,6,6,8],[1,3,1,1,1,4],{fret:6,fromString:0,toString:4,finger:1}),I(`Bbm9`,[`x`,13,11,13,13,`x`],[null,2,1,3,4,null]),I(`Bbm6/9`,[6,`x`,5,6,6,8],[2,null,1,3,3,4]),I(`Bbm6/9`,[6,`x`,8,6,8,8],[1,null,2,1,3,4],{fret:6,fromString:0,toString:3,finger:1}),I(`Bbm6/9`,[9,`x`,8,10,8,8],[2,null,1,4,1,1],{fret:8,fromString:2,toString:5,finger:1}),I(`Bbm6/9`,[`x`,13,11,12,13,`x`],[null,3,1,2,4,null]),I(`Bbm11`,[6,4,6,5,4,4],[3,1,4,2,1,1],{fret:4,fromString:1,toString:5,finger:1}),I(`Bbm11`,[6,6,6,6,6,8],[1,1,1,1,1,4],{fret:6,fromString:0,toString:4,finger:1}),I(`Bbm11`,[`x`,`x`,8,8,9,9],[null,null,1,1,2,3],{fret:8,fromString:2,toString:3,finger:1}),I(`Bbm11`,[`x`,13,11,13,13,11],[null,2,1,3,4,1],{fret:11,fromString:2,toString:5,finger:1}),I(`Bbmmaj7`,[`x`,1,3,2,2,1],[null,1,4,2,3,1],{fret:1,fromString:1,toString:5,finger:1}),I(`Bbmmaj7`,[6,8,7,6,6,6],[1,3,2,1,1,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Bbmmaj7`,[`x`,8,8,10,10,9],[null,1,1,3,4,2],{fret:8,fromString:1,toString:2,finger:1}),I(`Bbmmaj7`,[`x`,13,11,10,10,`x`],[null,4,2,1,1,null],{fret:10,fromString:3,toString:4,finger:1}),I(`Bbmmaj7b5`,[`x`,1,2,2,2,0],[null,1,2,3,4,0]),I(`Bbmmaj7b5`,[6,7,`x`,6,5,5],[2,4,null,3,1,1],{fret:5,fromString:4,toString:5,finger:1}),I(`Bbmmaj7b5`,[6,7,7,6,`x`,6],[1,2,3,1,null,1],{fret:6,fromString:0,toString:5,finger:1}),I(`Bbmmaj7b5`,[`x`,`x`,8,9,10,9],[null,null,1,2,4,3]),I(`Bbmmaj9`,[6,4,`x`,5,6,5],[3,1,null,2,4,2],{fret:5,fromString:3,toString:5,finger:2}),I(`Bbmmaj9`,[6,4,7,5,`x`,`x`],[3,1,4,2,null,null]),I(`Bbmmaj9`,[6,8,7,6,6,8],[1,3,2,1,1,4],{fret:6,fromString:0,toString:4,finger:1}),I(`Bbmmaj9`,[8,8,8,10,10,9],[1,1,1,3,4,2],{fret:8,fromString:0,toString:2,finger:1}),I(`Bbmmaj11`,[`x`,1,1,2,2,1],[null,1,1,2,3,1],{fret:1,fromString:1,toString:5,finger:1}),I(`Bbmmaj11`,[6,6,7,6,6,8],[1,1,2,1,1,4],{fret:6,fromString:0,toString:4,finger:1}),I(`Bbmmaj11`,[`x`,8,8,8,10,9],[null,1,1,1,3,2],{fret:8,fromString:1,toString:3,finger:1}),I(`Bbmmaj11`,[`x`,13,11,14,13,11],[null,2,1,4,3,1],{fret:11,fromString:2,toString:5,finger:1}),I(`Bbadd9`,[`x`,1,0,3,1,1],[null,1,0,4,2,3]),I(`Bbadd9`,[`x`,`x`,8,7,6,8],[null,null,3,2,1,4]),I(`Bbadd9`,[`x`,`x`,8,7,`x`,8],[null,null,2,1,null,3]),I(`Bbadd9`,[`x`,13,12,10,13,10],[null,3,2,1,4,1],{fret:10,fromString:3,toString:5,finger:1}),I(`Bbmadd9`,[`x`,4,3,3,1,`x`],[null,4,2,3,1,null]),I(`Bbmadd9`,[6,4,`x`,5,6,`x`],[3,1,null,2,4,null]),I(`Bbmadd9`,[`x`,`x`,8,6,6,8],[null,null,3,1,1,4],{fret:6,fromString:3,toString:4,finger:1}),I(`Bbmadd9`,[`x`,13,11,10,13,`x`],[null,3,2,1,4,null]),I(`B`,[2,2,4,4,4,2],[1,1,2,3,4,1],{fret:2,fromString:0,toString:5,finger:1}),I(`B`,[`x`,`x`,4,4,4,7],[null,null,1,1,1,4],{fret:4,fromString:2,toString:4,finger:1}),I(`B`,[7,9,9,8,7,7],[1,3,4,2,1,1],{fret:7,fromString:0,toString:5,finger:1}),I(`B`,[`x`,9,9,11,12,11],[null,1,1,2,4,3],{fret:9,fromString:1,toString:2,finger:1}),I(`Bm`,[2,2,4,4,3,2],[1,1,3,4,2,1],{fret:2,fromString:0,toString:5,finger:1}),I(`Bm`,[7,9,9,7,7,7],[1,3,4,1,1,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Bm`,[`x`,`x`,9,11,12,10],[null,null,1,3,4,2]),I(`Bm`,[`x`,`x`,12,11,12,10],[null,null,3,2,4,1]),I(`Bdim`,[`x`,2,0,`x`,0,1],[null,3,0,null,0,2]),I(`Bdim`,[`x`,2,3,4,3,`x`],[null,1,2,4,3,null]),I(`Bdim`,[7,5,`x`,7,6,`x`],[3,1,null,4,2,null]),I(`Bdim`,[`x`,`x`,9,10,`x`,10],[null,null,1,2,null,3]),I(`Bdim7`,[`x`,2,3,1,3,1],[null,2,3,1,4,1],{fret:1,fromString:3,toString:5,finger:1}),I(`Bdim7`,[`x`,`x`,3,4,3,4],[null,null,1,3,2,4]),I(`Bdim7`,[7,`x`,6,7,6,`x`],[3,null,1,4,2,null]),I(`Bdim7`,[7,8,9,7,9,7],[1,2,3,1,4,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Bsus2`,[2,2,4,4,2,2],[1,1,3,4,1,1],{fret:2,fromString:0,toString:5,finger:1}),I(`Bsus2`,[7,`x`,`x`,6,7,7],[2,null,null,1,3,4]),I(`Bsus2`,[9,9,9,11,12,9],[1,1,1,3,4,1],{fret:9,fromString:0,toString:5,finger:1}),I(`Bsus2`,[`x`,14,11,11,12,14],[null,3,1,1,2,4],{fret:11,fromString:2,toString:3,finger:1}),I(`Bsus4`,[2,2,4,4,5,2],[1,1,2,3,4,1],{fret:2,fromString:0,toString:5,finger:1}),I(`Bsus4`,[`x`,`x`,4,4,5,7],[null,null,1,1,2,4],{fret:4,fromString:2,toString:3,finger:1}),I(`Bsus4`,[7,9,9,9,7,7],[1,2,3,4,1,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Bsus4`,[`x`,9,9,11,12,12],[null,1,1,3,4,4],{fret:9,fromString:1,toString:2,finger:1}),I(`B7sus4`,[`x`,2,2,2,0,0],[null,1,2,3,0,0]),I(`B7sus4`,[2,2,4,2,5,2],[1,1,3,1,4,1],{fret:2,fromString:0,toString:5,finger:1}),I(`B7sus4`,[`x`,`x`,4,4,5,5],[null,null,1,1,2,2],{fret:4,fromString:2,toString:3,finger:1}),I(`B7sus4`,[7,9,7,9,7,7],[1,3,1,4,1,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Baug`,[`x`,2,1,0,0,`x`],[null,2,1,0,0,null]),I(`Baug`,[`x`,`x`,5,4,4,3],[null,null,4,2,3,1]),I(`Baug`,[7,`x`,9,8,8,`x`],[1,null,4,2,3,null]),I(`Baug`,[`x`,14,13,12,12,0],[null,3,2,1,1,0],{fret:12,fromString:3,toString:4,finger:1}),I(`B6`,[`x`,2,1,1,0,`x`],[null,3,1,2,0,null]),I(`B6`,[`x`,2,4,4,4,4],[null,1,3,3,3,3],{fret:4,fromString:2,toString:5,finger:3}),I(`B6`,[7,`x`,9,8,9,`x`],[1,null,3,2,4,null]),I(`B6`,[`x`,`x`,9,11,9,11],[null,null,1,3,1,4],{fret:9,fromString:2,toString:4,finger:1}),I(`B6/9`,[`x`,2,1,1,2,2],[null,2,1,1,3,4],{fret:1,fromString:2,toString:3,finger:1}),I(`B6/9`,[7,6,6,6,7,7],[2,1,1,1,3,4],{fret:6,fromString:1,toString:3,finger:1}),I(`B6/9`,[`x`,9,9,8,9,9],[null,2,2,1,3,4]),I(`B6/9`,[`x`,14,11,13,12,11],[null,4,1,3,2,1],{fret:11,fromString:2,toString:5,finger:1}),I(`B7`,[`x`,2,1,2,0,2],[null,2,1,3,0,4]),I(`B7`,[2,2,4,2,4,2],[1,1,3,1,4,1],{fret:2,fromString:0,toString:5,finger:1}),I(`B7`,[`x`,`x`,4,4,4,5],[null,null,1,1,1,2],{fret:4,fromString:2,toString:4,finger:1}),I(`B7`,[7,9,7,8,7,7],[1,3,1,2,1,1],{fret:7,fromString:0,toString:5,finger:1}),I(`B7b5`,[`x`,2,1,2,0,1],[null,3,1,4,0,2]),I(`B7b5`,[`x`,2,3,2,4,`x`],[null,1,2,1,3,null]),I(`B7b5`,[7,`x`,7,8,6,`x`],[2,null,3,4,1,null]),I(`B7b5`,[`x`,`x`,9,10,10,11],[null,null,1,2,3,4]),I(`B7#5`,[`x`,2,1,2,0,3],[null,2,1,3,0,4]),I(`B7#5`,[7,`x`,7,8,8,`x`],[1,null,2,3,4,null]),I(`B7#5`,[`x`,`x`,9,12,10,11],[null,null,1,4,2,3]),I(`B9`,[`x`,2,1,2,2,2],[null,2,1,3,3,4]),I(`B9`,[7,4,4,6,4,5],[4,1,1,3,1,2],{fret:4,fromString:1,toString:4,finger:1}),I(`B9`,[7,9,7,8,7,9],[1,3,1,2,1,4],{fret:7,fromString:0,toString:4,finger:1}),I(`B9`,[`x`,`x`,9,8,10,9],[null,null,2,1,4,3]),I(`B9b5`,[`x`,2,1,2,2,1],[null,2,1,3,4,1],{fret:1,fromString:2,toString:5,finger:1}),I(`B9b5`,[7,6,7,6,6,7],[2,1,3,1,1,4],{fret:6,fromString:1,toString:4,finger:1}),I(`B9b5`,[7,8,7,8,`x`,9],[1,2,1,3,null,4],{fret:7,fromString:0,toString:2,finger:1}),I(`B9b5`,[`x`,14,13,14,14,13],[null,2,1,3,4,1],{fret:13,fromString:2,toString:5,finger:1}),I(`B9#5`,[`x`,2,1,2,2,3],[null,2,1,3,3,4]),I(`B9#5`,[5,4,5,4,4,5],[2,1,3,1,1,4],{fret:4,fromString:1,toString:4,finger:1}),I(`B9#5`,[7,6,7,6,8,`x`],[2,1,3,1,4,null],{fret:6,fromString:1,toString:3,finger:1}),I(`B9#5`,[11,12,11,12,12,11],[1,2,1,3,4,1],{fret:11,fromString:0,toString:5,finger:1}),I(`B7b9`,[`x`,2,1,2,1,2],[null,2,1,3,1,4],{fret:1,fromString:2,toString:4,finger:1}),I(`B7b9`,[7,6,7,5,`x`,`x`],[3,2,4,1,null,null]),I(`B7b9`,[7,`x`,7,8,7,8],[1,null,1,2,1,3],{fret:7,fromString:0,toString:4,finger:1}),I(`B7b9`,[`x`,`x`,9,8,10,8],[null,null,2,1,3,1],{fret:8,fromString:3,toString:5,finger:1}),I(`B7#9`,[`x`,2,1,2,3,`x`],[null,2,1,3,4,null]),I(`B7#9`,[7,6,0,7,0,5],[3,2,0,4,0,1]),I(`B7#9`,[7,9,7,8,10,10],[1,3,1,2,4,4],{fret:7,fromString:0,toString:2,finger:1}),I(`B7#9`,[`x`,`x`,9,8,10,10],[null,null,2,1,3,4]),I(`B11`,[`x`,2,1,2,0,0],[null,2,1,3,0,0]),I(`B11`,[2,2,2,2,4,2],[1,1,1,1,3,1],{fret:2,fromString:0,toString:5,finger:1}),I(`B11`,[7,7,7,8,7,7],[1,1,1,2,1,1],{fret:7,fromString:0,toString:5,finger:1}),I(`B11`,[9,9,9,9,10,11],[1,1,1,1,2,3],{fret:9,fromString:0,toString:3,finger:1}),I(`B9#11`,[`x`,2,1,2,2,1],[null,2,1,3,4,1],{fret:1,fromString:2,toString:5,finger:1}),I(`B9#11`,[`x`,2,3,2,4,2],[null,1,2,1,3,1],{fret:2,fromString:1,toString:5,finger:1}),I(`B9#11`,[7,`x`,7,8,6,`x`],[2,null,3,4,1,null]),I(`B9#11`,[`x`,`x`,9,10,10,11],[null,null,1,2,3,4]),I(`B13`,[`x`,2,1,2,4,4],[null,2,1,3,4,4],{fret:4,fromString:4,toString:5,finger:4}),I(`B13`,[2,2,2,2,4,4],[1,1,1,1,3,4],{fret:2,fromString:0,toString:3,finger:1}),I(`B13`,[7,4,6,4,4,5],[4,1,3,1,1,2],{fret:4,fromString:1,toString:4,finger:1}),I(`B13`,[7,7,7,8,9,9],[1,1,1,2,3,4],{fret:7,fromString:0,toString:2,finger:1}),I(`Bmaj7`,[2,2,4,3,4,2],[1,1,3,2,4,1],{fret:2,fromString:0,toString:5,finger:1}),I(`Bmaj7`,[`x`,`x`,4,4,4,6],[null,null,1,1,1,4],{fret:4,fromString:2,toString:4,finger:1}),I(`Bmaj7`,[7,9,8,8,7,7],[1,4,2,3,1,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Bmaj7`,[`x`,9,9,11,11,11],[null,1,1,3,3,3],{fret:11,fromString:3,toString:5,finger:3}),I(`Bmaj7b5`,[`x`,2,3,3,4,`x`],[null,1,2,3,4,null]),I(`Bmaj7b5`,[7,6,8,8,6,6],[2,1,3,4,1,1],{fret:6,fromString:1,toString:5,finger:1}),I(`Bmaj7b5`,[7,8,8,8,0,`x`],[1,2,3,4,0,null]),I(`Bmaj7b5`,[`x`,`x`,9,10,11,11],[null,null,1,2,3,4]),I(`Bmaj7#5`,[`x`,2,1,3,0,3],[null,2,1,3,0,4]),I(`Bmaj7#5`,[`x`,2,5,3,4,`x`],[null,1,4,2,3,null]),I(`Bmaj7#5`,[7,6,8,0,8,`x`],[2,1,3,0,3,null]),I(`Bmaj7#5`,[11,14,13,12,11,11],[1,4,3,2,1,1],{fret:11,fromString:0,toString:5,finger:1}),I(`Bmaj9`,[2,2,1,3,2,`x`],[2,2,1,4,3,null]),I(`Bmaj9`,[`x`,`x`,4,6,4,6],[null,null,1,3,1,4],{fret:4,fromString:2,toString:4,finger:1}),I(`Bmaj9`,[7,6,8,6,7,`x`],[2,1,4,1,3,null],{fret:6,fromString:1,toString:3,finger:1}),I(`Bmaj9`,[`x`,`x`,9,8,11,9],[null,null,2,1,4,3]),I(`Bmaj11`,[`x`,2,1,3,0,0],[null,2,1,3,0,0]),I(`Bmaj11`,[2,2,2,3,4,2],[1,1,1,2,3,1],{fret:2,fromString:0,toString:5,finger:1}),I(`Bmaj11`,[7,7,8,8,7,9],[1,1,2,2,1,3],{fret:7,fromString:0,toString:4,finger:1}),I(`Bmaj11`,[`x`,`x`,9,9,11,11],[null,null,1,1,3,4],{fret:9,fromString:2,toString:3,finger:1}),I(`Bmaj13`,[`x`,2,2,3,4,4],[null,1,1,2,3,4],{fret:2,fromString:1,toString:2,finger:1}),I(`Bmaj13`,[7,6,6,6,7,6],[2,1,1,1,3,1],{fret:6,fromString:1,toString:5,finger:1}),I(`Bmaj13`,[7,7,8,8,9,7],[1,1,2,3,4,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Bmaj13`,[`x`,14,13,13,11,11],[null,4,2,3,1,1],{fret:11,fromString:4,toString:5,finger:1}),I(`Bm6`,[2,2,0,1,0,2],[2,3,0,1,0,4]),I(`Bm6`,[`x`,`x`,4,4,3,4],[null,null,2,3,1,4]),I(`Bm6`,[7,`x`,6,7,7,`x`],[2,null,1,3,4,null]),I(`Bm6`,[7,9,9,7,9,7],[1,2,3,1,4,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Bm7`,[2,2,4,2,3,2],[1,1,3,1,2,1],{fret:2,fromString:0,toString:5,finger:1}),I(`Bm7`,[`x`,`x`,4,4,3,5],[null,null,2,3,1,4]),I(`Bm7`,[7,9,7,7,7,7],[1,3,1,1,1,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Bm7`,[`x`,9,9,11,10,10],[null,1,1,4,2,3],{fret:9,fromString:1,toString:2,finger:1}),I(`Bm7b5`,[`x`,2,3,2,3,`x`],[null,1,3,2,4,null]),I(`Bm7b5`,[7,`x`,7,7,6,`x`],[2,null,3,4,1,null]),I(`Bm7b5`,[7,8,9,7,10,7],[1,2,3,1,4,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Bm7b5`,[`x`,`x`,9,10,10,10],[null,null,1,2,2,2],{fret:10,fromString:3,toString:5,finger:2}),I(`Bm9`,[`x`,2,0,2,2,2],[null,1,0,2,3,4]),I(`Bm9`,[`x`,4,4,4,3,5],[null,2,3,3,1,4]),I(`Bm9`,[7,9,7,7,7,9],[1,3,1,1,1,4],{fret:7,fromString:0,toString:4,finger:1}),I(`Bm9`,[10,12,11,11,12,10],[1,3,2,2,4,1],{fret:10,fromString:0,toString:5,finger:1}),I(`Bm6/9`,[`x`,2,0,1,2,2],[null,2,0,1,3,4]),I(`Bm6/9`,[`x`,5,6,6,7,7],[null,1,2,2,3,3],{fret:6,fromString:2,toString:3,finger:2}),I(`Bm6/9`,[7,9,9,7,9,9],[1,2,2,1,3,4],{fret:7,fromString:0,toString:3,finger:1}),I(`Bm6/9`,[10,`x`,9,11,9,9],[2,null,1,3,1,1],{fret:9,fromString:2,toString:5,finger:1}),I(`Bm11`,[`x`,2,0,2,2,0],[null,1,0,2,3,0]),I(`Bm11`,[7,5,7,6,5,5],[3,1,4,2,1,1],{fret:5,fromString:1,toString:5,finger:1}),I(`Bm11`,[7,7,7,7,7,9],[1,1,1,1,1,4],{fret:7,fromString:0,toString:4,finger:1}),I(`Bm11`,[`x`,`x`,9,9,10,10],[null,null,1,1,2,3],{fret:9,fromString:2,toString:3,finger:1}),I(`Bmmaj7`,[`x`,2,0,3,0,2],[null,1,0,3,0,2]),I(`Bmmaj7`,[2,2,4,3,3,2],[1,1,4,2,3,1],{fret:2,fromString:0,toString:5,finger:1}),I(`Bmmaj7`,[7,9,8,7,7,7],[1,3,2,1,1,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Bmmaj7`,[`x`,9,9,11,11,10],[null,1,1,3,4,2],{fret:9,fromString:1,toString:2,finger:1}),I(`Bmmaj7b5`,[`x`,2,3,3,3,`x`],[null,1,2,3,4,null]),I(`Bmmaj7b5`,[7,8,`x`,7,6,6],[2,4,null,3,1,1],{fret:6,fromString:4,toString:5,finger:1}),I(`Bmmaj7b5`,[7,8,8,7,`x`,7],[1,2,3,1,null,1],{fret:7,fromString:0,toString:5,finger:1}),I(`Bmmaj7b5`,[`x`,`x`,9,10,11,10],[null,null,1,2,4,3]),I(`Bmmaj9`,[`x`,2,0,3,2,2],[null,1,0,4,2,3]),I(`Bmmaj9`,[7,5,8,6,0,`x`],[3,1,4,2,0,null]),I(`Bmmaj9`,[7,9,8,7,7,9],[1,3,2,1,1,4],{fret:7,fromString:0,toString:4,finger:1}),I(`Bmmaj9`,[`x`,14,12,15,14,`x`],[null,3,1,4,3,null]),I(`Bmmaj11`,[`x`,2,0,3,2,0],[null,1,0,3,2,0]),I(`Bmmaj11`,[2,2,2,3,3,2],[1,1,1,2,3,1],{fret:2,fromString:0,toString:5,finger:1}),I(`Bmmaj11`,[7,7,8,7,7,9],[1,1,2,1,1,4],{fret:7,fromString:0,toString:4,finger:1}),I(`Bmmaj11`,[`x`,9,9,9,11,10],[null,1,1,1,3,2],{fret:9,fromString:1,toString:3,finger:1}),I(`Badd9`,[`x`,2,1,`x`,2,2],[null,2,1,null,3,4]),I(`Badd9`,[7,6,`x`,6,7,7],[3,1,null,2,4,4]),I(`Badd9`,[`x`,`x`,9,8,7,9],[null,null,3,2,1,4]),I(`Badd9`,[`x`,14,13,11,14,11],[null,3,2,1,4,1],{fret:11,fromString:3,toString:5,finger:1}),I(`Bmadd9`,[`x`,5,4,4,2,`x`],[null,4,2,3,1,null]),I(`Bmadd9`,[7,5,0,6,7,`x`],[3,1,0,2,4,null]),I(`Bmadd9`,[`x`,`x`,9,7,7,9],[null,null,3,1,1,4],{fret:7,fromString:3,toString:4,finger:1}),I(`Bmadd9`,[`x`,14,12,11,14,`x`],[null,3,2,1,4,null])];function L(e,t,n,r){let i={symbol:e,chord:P(e),frets:t,fingers:n,barre:r?.barre,family:r?.family};return Be(i),i}var R=`x`,Ge=[L(`C`,[R,3,2,0,1,0],[null,3,2,0,1,0],{family:`open`}),L(`Cadd9`,[R,3,2,0,3,3],[null,3,2,0,3,4],{family:`open`}),L(`Cmaj7`,[R,3,2,0,0,0],[null,3,2,0,0,0],{family:`open`}),L(`Cmaj7`,[R,3,R,4,5,R],[null,1,null,2,3,null],{family:`shell`}),L(`Cmaj7`,[R,R,10,9,8,7],[null,null,4,3,2,1],{family:`CAGED-E`}),L(`D`,[R,R,0,2,3,2],[null,null,0,1,3,2],{family:`open`}),L(`Dm`,[R,R,0,2,3,1],[null,null,0,2,3,1],{family:`open`}),L(`Dm7`,[R,R,0,2,1,1],[null,null,0,2,1,1],{family:`open`,barre:{fret:1,fromString:4,toString:5,finger:1}}),L(`Dm7`,[R,5,R,5,6,R],[null,1,null,2,3,null],{family:`shell`}),L(`Dm7`,[R,R,10,10,10,10],[null,null,1,1,1,1],{family:`barre`,barre:{fret:10,fromString:2,toString:5,finger:1}}),L(`E`,[0,2,2,1,0,0],[0,2,3,1,0,0],{family:`open`}),L(`Em`,[0,2,2,0,0,0],[0,2,3,0,0,0],{family:`open`}),L(`E7`,[0,2,0,1,0,0],[0,2,0,1,0,0],{family:`open`}),L(`F`,[1,3,3,2,1,1],[1,3,4,2,1,1],{family:`barre`,barre:{fret:1,fromString:0,toString:5,finger:1}}),L(`Fmaj7`,[R,R,3,2,1,0],[null,null,3,2,1,0],{family:`open`}),L(`G`,[3,2,0,0,0,3],[3,2,0,0,0,4],{family:`open`}),L(`G7`,[3,2,0,0,0,1],[3,2,0,0,0,1],{family:`open`}),L(`G7`,[3,R,3,R,0,R],[2,null,3,null,0,null],{family:`shell`}),L(`G7`,[3,5,3,4,3,3],[1,3,1,2,1,1],{family:`barre`,barre:{fret:3,fromString:0,toString:5,finger:1}}),L(`A`,[R,0,2,2,2,0],[null,0,1,2,3,0],{family:`open`}),L(`Am`,[R,0,2,2,1,0],[null,0,2,3,1,0],{family:`open`}),L(`Am7`,[R,0,2,0,1,0],[null,0,2,0,1,0],{family:`open`}),L(`Am7`,[R,0,5,5,5,R],[null,0,1,1,1,null],{family:`barre`,barre:{fret:5,fromString:2,toString:4,finger:1}}),L(`Am7`,[R,0,10,9,8,R],[null,0,4,3,2,null],{family:`upper`}),L(`A7`,[R,0,2,0,2,0],[null,0,1,0,3,0],{family:`open`}),L(`B`,[R,2,4,4,4,2],[null,1,3,3,3,1],{family:`barre`,barre:{fret:2,fromString:1,toString:5,finger:1}}),L(`Bm`,[R,2,4,4,3,2],[null,1,3,3,2,1],{family:`barre`,barre:{fret:2,fromString:1,toString:5,finger:1}})];function Ke(e){return`${e.symbol}:${e.frets.join(`,`)}`}var qe=(()=>{let e=new Set(Ge.map(Ke));return[...Ge,...We.filter(t=>!e.has(Ke(t)))]})();function Je(e){let t=P(e);return qe.filter(e=>{let n=e.chord;return n.root===t.root&&n.quality===t.quality&&n.bass===t.bass&&n.alterations.length===t.alterations.length&&n.alterations.every((e,n)=>e.degree===t.alterations[n].degree&&e.accidental===t.alterations[n].accidental)})}var Ye=[1,2,3,4,`T`];function Xe(e,t){if(e.barre&&e.barre.finger===t)return{fret:e.barre.fret,fromString:e.barre.fromString,toString:e.barre.toString};let n=F(e).find(e=>e.finger===t);if(n)return{fret:n.fret,fromString:n.string,toString:n.string}}function Ze(e,t){let n={anchors:[],slides:[],moves:[]};for(let r of Ye){let i=Xe(e,r),a=Xe(t,r);if(i||a){if(i&&a){if(i.fromString===a.fromString&&i.toString===a.toString)for(let e=i.fromString;e<=i.toString;e++){let t=e;i.fret===a.fret?n.anchors.push({finger:r,string:t,fret:i.fret}):n.slides.push({finger:r,string:t,fromFret:i.fret,toFret:a.fret})}else n.moves.push({finger:r,from:{string:i.fromString,fret:i.fret},to:{string:a.fromString,fret:a.fret}})}else i?n.moves.push({finger:r,from:{string:i.fromString,fret:i.fret}}):a&&n.moves.push({finger:r,to:{string:a.fromString,fret:a.fret}})}}return n}var Qe={anchor:3,slide:1.5,travelPerFret:2,fullReset:6};function $e(e,t){let n=Ze(e,t),r=n.anchors.length*Qe.anchor,i=n.slides.length*Qe.slide,a=Math.abs(Ve(t)-Ve(e))*Qe.travelPerFret,o=n.anchors.length===0&&n.slides.length===0,s=F(e).length>0||F(t).length>0,c=o&&s?Qe.fullReset:0;return{total:a+c-r-i,anchorReward:r,slideReward:i,travelPenalty:a,resetPenalty:c,diff:n}}var et={colorLean:2},tt=new Set([`maj`,`min`]);function nt(e,t){return F(e).every(e=>e.fret>=t.min&&e.fret<=t.max)}function rt(e,t,n=Je){let r=n(e);if(!t)return r;let i=r.filter(e=>nt(e,t));return i.length?i:r}function it(e,t,n,r){let i=n?.locked?.find(e=>e.index===t);return i?[i.voicing]:rt(e,n?.fretWindow,r)}function at(e,t){let n=tt.has(e.chord.quality),r=t.colorLean;return(n?2-r:r-2)*1.5-Ue(e)}function ot(e,t={}){let{constraints:n,config:r,candidateSource:i=Je}=t,a={...et,...r};if(!e.length)return{steps:[],totalCost:0};let o=e.map((e,t)=>it(e,t,n,i)),s=e.filter((e,t)=>o[t].length===0);if(s.length)throw Error(`findSmoothestPath: no voicing available for: ${s.join(`, `)}`);let c=o.map(e=>e.map(()=>({cost:0,prev:-1})));o[0].forEach((e,t)=>{c[0][t]={cost:-at(e,a),prev:-1}});for(let e=1;e<o.length;e++)o[e].forEach((t,n)=>{let r={cost:1/0,prev:-1};o[e-1].forEach((n,i)=>{let o=$e(n,t).total,s=c[e-1][i].cost+o-at(t,a);s<r.cost&&(r={cost:s,prev:i})}),c[e][n]=r});let l=c[c.length-1],u=0;l.forEach((e,t)=>{e.cost<l[u].cost&&(u=t)});let d=[],f=u;for(let t=o.length-1;t>=0;t--){let n=o[t][f],r=t===0?0:$e(o[t-1][c[t][f].prev],n).total;d.unshift({symbol:e[t],voicing:n,costFromPrevious:r}),f=c[t][f].prev}return{steps:d,totalCost:d.reduce((e,t)=>e+t.costFromPrevious,0)}}var st=5,ct=2;function lt(e){let t=new Map;for(let n of e){let e=t.get(n.chord.quality)??[];e.push(n),t.set(n.chord.quality,e)}let n=t.size>1?ct:st,r=[];for(let e of t.values())e.sort((e,t)=>Ue(e)-Ue(t)),r.push(...e.slice(0,n));return r}var ut=new Set([`maj`,`6`,`maj7`,`add9`,`6/9`,`sus2`,`sus4`]),dt=new Set([`min`,`m6`,`m7`,`m9`,`mMaj7`]);function z(e,t){let n;try{let t=P(e),r=t.quality===`maj`&&!t.bass&&e===t.root,i=t.quality===`min`&&!t.bass&&e===`${t.root}m`;if(r||i){let e=r?ut:dt;n=qe.filter(n=>n.chord.root===t.root&&!n.chord.bass&&e.has(n.chord.quality))}else n=Je(e)}catch{return[]}if(!n.length)return[];let r=n.filter(e=>nt(e,t));return lt(r.length?r:n)}var ft=[{id:`open`,label:`Open`,range:`frets 0–4`,tip:`Open chords near the nut`,fretWindow:{min:0,max:4}},{id:`mid`,label:`Mid-neck`,range:`5–9`,tip:`Around the 5th fret`,fretWindow:{min:5,max:9}},{id:`upper`,label:`Upper`,range:`7–11`,tip:`Higher up the neck`,fretWindow:{min:7,max:11}}],pt=6,mt={1:`oklch(0.74 0.15 255)`,2:`oklch(0.74 0.15 350)`,3:`oklch(0.74 0.15 80)`,4:`oklch(0.74 0.15 150)`,T:`oklch(0.74 0.15 30)`};function ht(e,t){let n=F(e),r=n.length?Math.min(...n.map(e=>e.fret)):1,i=34*t,a=44*t,o=28*t,s=i*5,c=a*pt,l=new Map;for(let e of n){let t=String(e.finger),n=l.get(t)??{fret:e.fret,strings:[]};n.strings.push(e.string),l.set(t,n)}let u=Array.from(l.entries()).map(([e,t])=>{let n=Math.min(...t.strings),s=Math.max(...t.strings);return{x:n*i-o/2,y:(t.fret-r+.5)*a-o/2,w:(s-n)*i+o,h:o,label:e,bg:mt[e]??`#151515`}}),d=Array.from({length:pt},(t,n)=>{let r=e.frets[n];return{x:n*i,label:r===`x`?`×`:r===0?`○`:``}}),f=Array.from({length:pt},(e,n)=>({y:n===0&&r===1?-6*t:n*a-.75,h:n===0&&r===1?7*t:1.5}));return{width:s,height:c,marginTop:30*t,fretLabel:r>1?`${r}fr`:``,fretLabelY:a*.5-8*t,fretLabelSize:Math.round(14*t),strings:Array.from({length:pt},(e,t)=>({x:t*i})),frets:f,marks:d,markY:-24*t,markSize:Math.round(17*t),dots:u,dotFontSize:Math.round(15*t)}}function gt(e){return D`
    <div class="chord-box" style="width:${e.width}px;height:${e.height}px;margin:${e.marginTop}px 0 10px">
      ${e.strings.map(t=>D`<div class="chord-box__string" style="left:${t.x}px;height:${e.height}px"></div>`)}
      ${e.frets.map(t=>D`<div class="chord-box__fret" style="top:${t.y}px;width:${e.width+1.5}px;height:${t.h}px"></div>`)}
      ${e.marks.map(t=>D`<div class="chord-box__mark" style="left:${t.x}px;top:${e.markY}px;font-size:${e.markSize}px">${t.label}</div>`)}
      ${e.fretLabel?D`<div class="chord-box__fret-label" style="top:${e.fretLabelY}px;font-size:${e.fretLabelSize}px">${e.fretLabel}</div>`:``}
      ${e.dots.map(t=>D`<div
            class="chord-box__dot"
            style="left:${t.x}px;top:${t.y}px;width:${t.w}px;height:${t.h}px;background:${t.bg};font-size:${e.dotFontSize}px"
          >
            ${t.label}
          </div>`)}
    </div>
  `}var _t=[40,45,50,55,59,64];function vt(e){return 440*2**((e-69)/12)}var yt=class{constructor(){this.ctx=null,this.master=null}ensureStarted(){if(this.ctx)return;let e=window.AudioContext??window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.7,this.master.connect(this.ctx.destination))}resume(){this.ctx?.state===`suspended`&&this.ctx.resume()}dispose(){this.ctx?.close(),this.ctx=null,this.master=null}strum(e,t){let n=this.ctx,r=this.master;if(!n||!r)return;let i=n.currentTime+.01,a=0;for(let o=0;o<e.frets.length;o++){let s=e.frets[o];if(s===`x`)continue;let c=i+a++*(t?.016:.01),l=vt(_t[o]+s),u=n.createOscillator(),d=n.createBiquadFilter(),f=n.createGain();u.type=`sawtooth`,u.frequency.value=l,d.type=`lowpass`,d.frequency.setValueAtTime(t?3200:1800,c),d.frequency.exponentialRampToValueAtTime(400,c+.5),f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(t?.07:.035,c+.004),f.gain.exponentialRampToValueAtTime(1e-4,c+(t?1.8:.5)),u.connect(d),d.connect(f),f.connect(r),u.start(c),u.stop(c+1.9)}}};function bt(e){return!!(typeof e==`object`&&e&&`name`in e&&typeof e.name==`string`)}function xt(e){return!!(typeof e==`object`&&e&&`step`in e&&typeof e.step==`number`&&`alt`in e&&typeof e.alt==`number`&&!isNaN(e.step)&&!isNaN(e.alt))}var St=[0,2,4,-1,1,3,5],Ct=St.map(e=>Math.floor(e*7/12));function wt(e){if(!xt(e))return[NaN];let{step:t,alt:n,oct:r,dir:i=1}=e,a=St[t]+7*n;if(r===void 0)return[i*a];let o=r-Ct[t]-4*n;return[i*a,i*o]}var Tt=[3,0,4,1,5,2,6];function Et(e){if(!Array.isArray(e))return{step:NaN,alt:NaN};let[t,n,r]=e,i=Tt[Dt(t)],a=Math.floor((t+1)/7);return n===void 0?{step:i,alt:a,dir:r}:{step:i,alt:a,oct:n+4*a+Ct[i],dir:r}}function Dt(e){let t=(e+1)%7;return t<0?7+t:t}var Ot=(e,t)=>Array(Math.abs(t)+1).join(e),B=Object.freeze({empty:!0,name:``,num:NaN,q:``,type:``,step:NaN,alt:NaN,dir:NaN,simple:NaN,semitones:NaN,chroma:NaN,coord:[],oct:NaN}),kt=RegExp(`^(?:([-+]?\\d+)(d+|m|M|P|A+)|(A+|P|M|m|d+)([-+]?\\d+)|([-+])(A+|P|M|m|d+)(\\d+))$`);function At(e){let t=kt.exec(`${e}`);return t===null?[``,``]:t[1]?[t[1],t[2]]:t[3]?[t[4],t[3]]:[t[5]+t[7],t[6]]}var jt=new Map;function V(e){return typeof e==`string`?Mt(e):xt(e)?V(Rt(e)):bt(e)?V(e.name):B}function Mt(e){let t=jt.get(e);return t||(t=Ft(e),t.empty||jt.set(e,t)),t}var Nt=[0,2,4,5,7,9,11],Pt=`PMMPPMM`;function Ft(e){let t=At(e);if(t[0]===``)return B;let n=+t[0];if(n===0)return B;let r=t[1],i=(Math.abs(n)-1)%7,a=Pt[i];if(a===`M`?r===`P`:r===`M`||r===`m`)return B;let o=a===`M`?`majorable`:`perfectable`,s=``+n+r,c=n<0?-1:1,l=c*(i===0&&Math.abs(n)>1?8:i+1),u=Lt(o,r),d=Math.floor((Math.abs(n)-1)/7);return{empty:!1,name:s,num:n,q:r,step:i,alt:u,dir:c,type:o,simple:l,semitones:c*(Nt[i]+u+12*d),chroma:(c*(Nt[i]+u)%12+12)%12,coord:wt({step:i,alt:u,oct:d,dir:c}),oct:d}}function It(e,t){if(!Array.isArray(e))return B;let[n,r=0]=e,i=n*4+r*7,a=i<0||i===0&&n*7+r*12<0;return V(Et(t||a?[-n,-r,-1]:[n,r,1]))}function Lt(e,t){return t===`M`&&e===`majorable`||t===`P`&&e===`perfectable`?0:t===`m`&&e===`majorable`?-1:/^A+$/.test(t)?t.length:/^d+$/.test(t)?-1*(e===`perfectable`?t.length:t.length+1):0}function Rt(e){let{step:t,alt:n,oct:r=0,dir:i}=e;if(!i)return``;let a=t+1+7*r,o=a===0?t+1:a,s=i<0?`-`:``,c=Pt[t]===`M`?`majorable`:`perfectable`;return s+o+zt(c,n)}function zt(e,t){return t===0?e===`majorable`?`M`:`P`:t===-1&&e===`majorable`?`m`:t>0?Ot(`A`,t):Ot(`d`,e===`perfectable`?t:t+1)}var Bt=(e,t)=>Array(Math.abs(t)+1).join(e),Vt=Object.freeze({empty:!0,name:``,letter:``,acc:``,pc:``,step:NaN,alt:NaN,chroma:NaN,height:NaN,coord:[],midi:null,freq:null}),Ht=new Map,Ut=e=>`CDEFGAB`.charAt(e),Wt=e=>Number.isInteger(e)?e<0?Bt(`b`,-e):Bt(`#`,e):``,Gt=e=>typeof e==`string`?e[0]===`b`?-e.length:e.length:0;function H(e){let t=JSON.stringify(e),n=Ht.get(t);if(n)return n;let r=typeof e==`string`?Zt(e):xt(e)?H(Qt(e)):bt(e)?H(e.name):Vt;return r.empty||Ht.set(t,r),r}var Kt=/^([a-gA-G]?)(#{1,}|b{1,}|x{1,}|)(-?\d+|)\s*(.*)$/;function qt(e){let t=Kt.exec(e);return t?[t[1].toUpperCase(),t[2].replace(/x/g,`##`),t[3],t[4]]:[``,``,``,``]}function Jt(e){return H(Et(e))}var Yt=(e,t)=>(e%t+t)%t,Xt=[0,2,4,5,7,9,11];function Zt(e){let t=qt(e);if(t[0]===``||t[3]!==``)return Vt;let n=t[0],r=t[1],i=t[2],a=(n.charCodeAt(0)+3)%7,o=Gt(r),s=i.length?Number(i)||0:void 0,c=wt({step:a,alt:o,oct:s}),l=Qt({step:a,alt:o,oct:s}),u=n+r,d=(Xt[a]+o+120)%12,f=s===void 0?Yt(Xt[a]+o,12)-1188:Xt[a]+o+12*(s+1),p=f>=0&&f<=127?f:null;return{empty:!1,acc:r,alt:o,chroma:d,coord:c,freq:s===void 0?null:2**((f-69)/12)*440,height:f,letter:n,midi:p,name:l,oct:s,pc:u,step:a}}function Qt(e){let{step:t,alt:n,oct:r}=e,i=Ut(t);if(!i)return``;let a=i+Wt(n);return r||r===0?a+r:a}function $t(e,t){let n=H(e),r=Array.isArray(t)?t:V(t).coord;if(n.empty||!r||r.length<2)return``;let i=n.coord;return Jt(i.length===1?[i[0]+r[0]]:[i[0]+r[0],i[1]+r[1]]).name}function en(e,t){let n=H(e),r=H(t);if(n.empty||r.empty)return``;let i=n.coord,a=r.coord,o=a[0]-i[0];return i.length===2&&a.length===2?It([o,a[1]-i[1]]).name:V(Et([o,-Math.floor(o*4/7),1])).name}var U={empty:!0,name:``,setNum:0,chroma:`000000000000`,normalized:`000000000000`,intervals:[]},tn=e=>Number(e).toString(2).padStart(12,`0`),nn=e=>parseInt(e,2),rn=/^[01]{12}$/;function an(e){return rn.test(e)}var on=e=>Number.isInteger(e)&&e>=0&&e<=4095,sn=e=>e&&an(e.chroma),cn={[U.chroma]:U};function ln(e){let t=an(e)?e:on(e)?tn(e):Array.isArray(e)?mn(e):sn(e)?e.chroma:U.chroma;return cn[t]=cn[t]||pn(t)}var un=[`1P`,`2m`,`2M`,`3m`,`3M`,`4P`,`5d`,`5P`,`6m`,`6M`,`7m`,`7M`];function dn(e){let t=[];for(let n=0;n<12;n++)e.charAt(n)===`1`&&t.push(un[n]);return t}function fn(e){return(e<<1|e>>>11)&4095}function pn(e){let t=nn(e);if(t===0)return U;let n=1/0,r=t;for(let e=0;e<12;e++)r>=2048&&r<n&&(n=r),r=fn(r);return{empty:!1,name:``,setNum:t,chroma:e,normalized:tn(n),intervals:dn(e)}}function mn(e){if(e.length===0)return U.chroma;let t,n=[0,0,0,0,0,0,0,0,0,0,0,0];for(let r=0;r<e.length;r++)t=H(e[r]),t.empty&&(t=V(e[r])),t.empty||(n[t.chroma]=1);return n.join(``)}var hn=[[`1P 3M 5P`,`major`,`M ^  maj`],[`1P 3M 5P 7M`,`major seventh`,`maj7 Δ ma7 M7 Maj7 ^7`],[`1P 3M 5P 7M 9M`,`major ninth`,`maj9 Δ9 ^9`],[`1P 3M 5P 7M 9M 11P`,`major eleventh`,`maj11 Maj11 M11 Δ11 ^11`],[`1P 3M 5P 7M 9M 13M`,`major thirteenth`,`maj13 Maj13 ^13`],[`1P 3M 5P 6M`,`sixth`,`6 add6 add13 M6`],[`1P 3M 5P 6M 9M`,`sixth added ninth`,`6add9 6/9 69 M69`],[`1P 3M 6m 7M`,`major seventh flat sixth`,`M7b6 ^7b6`],[`1P 3M 5P 7M 11A`,`major seventh sharp eleventh`,`maj#4 Δ#4 Δ#11 M7#11 ^7#11 maj7#11 maj#11`],[`1P 3M 5P 7M 9A`,`major seventh sharp ninth`,`maj7#9 M7#9 Δ#9 ^7#9`],[`1P 3m 5P`,`minor`,`m min -`],[`1P 3m 5P 7m`,`minor seventh`,`m7 min7 mi7 -7`],[`1P 3m 5P 7M`,`minor/major seventh`,`mMaj7 m/ma7 m/maj7 mM7 m/M7 -Δ7 mΔ -^7 -maj7`],[`1P 3m 5P 6M`,`minor sixth`,`m6 -6`],[`1P 3m 5P 7m 9M`,`minor ninth`,`m9 -9`],[`1P 3m 5P 7M 9M`,`minor/major ninth`,`mM9 mMaj9 -^9`],[`1P 3m 5P 7m 9M 11P`,`minor eleventh`,`m11 -11`],[`1P 3m 5P 7m 9M 13M`,`minor thirteenth`,`m13 -13`],[`1P 3m 5P 7M 9M 11P`,`minor/major eleventh`,`mMaj11 mM11 -^11`],[`1P 3m 5P 7M 9M 13M`,`minor/major thirteenth`,`mMaj13 mM13 -^13`],[`1P 3m 5P 6m`,`minor flat sixth`,`mb6 -b6`],[`1P 3m 5P 6m 7m`,`minor seventh flat sixth`,`m7b6 -7b6`],[`1P 3m 5P 6m 7m 9M`,`minor ninth flat sixth`,`m9b6 -9b6`],[`1P 3m 5d`,`diminished`,`dim ° o`],[`1P 3m 5d 7d`,`diminished seventh`,`dim7 °7 o7`],[`1P 3m 5d 7m`,`half-diminished`,`m7b5 ø -7b5 h7 h`],[`1P 3M 5P 7m`,`dominant seventh`,`7 dom`],[`1P 3M 5P 7m 9M`,`dominant ninth`,`9`],[`1P 3M 5P 7m 9M 13M`,`dominant thirteenth`,`13`],[`1P 3M 5P 7m 11A`,`lydian dominant seventh`,`7#11 7#4`],[`1P 3M 5P 7m 9m`,`dominant flat ninth`,`7b9`],[`1P 3M 5P 7m 9A`,`dominant sharp ninth`,`7#9`],[`1P 3M 7m 9m`,`altered`,`alt7`],[`1P 4P 5P`,`suspended fourth`,`sus4 sus`],[`1P 2M 5P`,`suspended second`,`sus2`],[`1P 4P 5P 7m`,`suspended fourth seventh`,`7sus4 7sus`],[`1P 5P 7m 9M 11P`,`eleventh`,`11`],[`1P 4P 5P 7m 9m`,`suspended fourth flat ninth`,`7b9sus4 b9sus phryg 7b9sus 7susb9`],[`1P 5P`,`fifth`,`5`],[`1P 3M 5A`,`augmented`,`aug + +5 ^#5`],[`1P 3m 5A`,`minor augmented`,`m#5 -#5 m+`],[`1P 3M 5A 7M`,`augmented seventh`,`maj7#5 maj7+5 +maj7 ^7#5`],[`1P 3M 5P 7M 9M 11A`,`major sharp eleventh (lydian)`,`maj9#11 Δ9#11 ^9#11`],[`1P 2M 4P 5P`,``,`sus24 sus4add9`],[`1P 3M 5A 7M 9M`,``,`maj9#5 Maj9#5`],[`1P 3M 5A 7m`,`seventh augmented fifth`,`7#5 +7 7+ 7aug aug7`],[`1P 3M 5A 7m 9A`,``,`7#5#9 7#9#5 7alt`],[`1P 3M 5A 7m 9M`,``,`9#5 9+`],[`1P 3M 5A 7m 9M 11A`,``,`9#5#11`],[`1P 3M 5A 7m 9m`,``,`7#5b9 7b9#5`],[`1P 3M 5A 7m 9m 11A`,``,`7#5b9#11`],[`1P 3M 5A 9A`,``,`+add#9`],[`1P 3M 5A 9M`,``,`M#5add9 +add9`],[`1P 3M 5P 6M 11A`,``,`M6#11 6#11`],[`1P 3M 5P 6M 7M 9M`,``,`M7add13`],[`1P 3M 5P 6M 9M 11A`,``,`69#11`],[`1P 3m 5P 6M 9M`,``,`m69 -69`],[`1P 3M 5P 6m 7m`,``,`7b6`],[`1P 3M 5P 7M 9A 11A`,``,`maj7#9#11`],[`1P 3M 5P 7M 9M 11A 13M`,``,`M13#11 maj13#11 M13+4 M13#4 ^13#11`],[`1P 3M 5P 7M 9m`,``,`M7b9`],[`1P 3M 5P 7m 11A 13m`,``,`7#11b13`],[`1P 3M 5P 7m 13M`,``,`7add6 67 7add13`],[`1P 3M 5P 7m 9A 11A`,``,`7#9#11`],[`1P 3M 5P 7m 9A 11A 13M`,``,`13#9#11`],[`1P 3M 5P 7m 9A 11A 13m`,``,`7#9#11b13`],[`1P 3M 5P 7m 9A 13M`,``,`13#9`],[`1P 3M 5P 7m 9A 13m`,``,`7#9b13`],[`1P 3M 5P 7m 9M 11A`,``,`9#11 9+4 9#4`],[`1P 3M 5P 7m 9M 11A 13M`,``,`13#11 13+4 13#4`],[`1P 3M 5P 7m 9M 11A 13m`,``,`9#11b13`],[`1P 3M 5P 7m 9m 11A`,``,`7b9#11`],[`1P 3M 5P 7m 9m 11A 13M`,``,`13b9#11`],[`1P 3M 5P 7m 9m 11A 13m`,``,`7b9b13#11 7b9#11b13`],[`1P 3M 5P 7m 9m 13M`,``,`13b9`],[`1P 3M 5P 7m 9m 13m`,``,`7b9b13`],[`1P 3M 5P 7m 9m 9A`,``,`7b9#9`],[`1P 3M 5P 9M`,``,`Madd9 2 add9 add2`],[`1P 3M 4P 5P`,``,`Madd4 add4`],[`1P 3M 4P 5P 7m`,``,`7susadd3 7sus4add3`],[`1P 3M 5P 9m`,``,`Maddb9`],[`1P 3M 5d`,``,`Mb5`],[`1P 3M 5d 6M 7m 9M`,``,`13b5`],[`1P 3M 5d 7M`,``,`M7b5 maj7b5 ^7b5`],[`1P 3M 5d 7M 9M`,``,`M9b5`],[`1P 3M 5d 7m`,``,`7b5`],[`1P 3M 5d 7m 9M`,``,`9b5`],[`1P 3M 7m`,``,`7no5`],[`1P 3M 7m 13m`,``,`7b13`],[`1P 3M 7m 9M`,``,`9no5`],[`1P 3M 7m 9M 13M`,``,`13no5`],[`1P 3M 7m 9M 13m`,``,`9b13`],[`1P 3m 4P 5P`,``,`madd4 -add4`],[`1P 3m 5P 6m 7M`,``,`mMaj7b6`],[`1P 3m 5P 6m 7M 9M`,``,`mMaj9b6`],[`1P 3m 5P 7m 11P`,``,`m7add11 m7add4`],[`1P 3m 5P 9M`,``,`madd9 madd2 -add9 -add2`],[`1P 3m 5d 6M 7M`,``,`o7M7`],[`1P 3m 5d 7M`,``,`oM7 o^7`],[`1P 3m 6m 7M`,``,`mb6M7`],[`1P 3m 6m 7m`,``,`m7#5`],[`1P 3m 6m 7m 9M`,``,`m9#5`],[`1P 3m 5A 7m 9M 11P`,``,`m11A`],[`1P 3m 6m 9m`,``,`mb6b9`],[`1P 3m 5d 7m 9M`,``,`m9b5 h9 ø9`],[`1P 4P 5A 7M`,``,`M7#5sus4`],[`1P 4P 5A 7M 9M`,``,`M9#5sus4`],[`1P 4P 5A 7m`,``,`7#5sus4`],[`1P 4P 5P 7M`,``,`M7sus4`],[`1P 4P 5P 7M 9M`,``,`M9sus4`],[`1P 4P 5P 7m 9M`,``,`9sus4 9sus`],[`1P 4P 5P 7m 9M 13M`,``,`13sus4 13sus`],[`1P 4P 5P 7m 9m 13m`,``,`7sus4b9b13 7b9b13sus4 7susb9b13`],[`1P 4P 7m 10m`,``,`quartal 4`],[`1P 5P 7m 9m 11P`,``,`11b9`]],gn={...U,name:``,quality:`Unknown`,family:``,complexity:0,intervals:[],aliases:[]},_n=[],W=Object.create(null);function G(e){return W[e]||gn}function vn(){return _n.slice()}function yn(e,t,n){let r=xn(e),i={...ln(e),name:n||``,quality:r,family:Sn(e),complexity:Cn(e),intervals:e,aliases:t};_n.push(i),i.name&&(W[i.name]=i),W[i.setNum]=i,W[i.chroma]=i,i.aliases.forEach(e=>bn(i,e))}function bn(e,t){W[t]=e}function xn(e){let t=t=>e.indexOf(t)!==-1;return t(`5A`)?`Augmented`:t(`3M`)?`Major`:t(`5d`)?`Diminished`:t(`3m`)?`Minor`:`Unknown`}function Sn(e){if(!Array.isArray(e)||!e.length)return``;let t=(...t)=>e.find(e=>t.includes(parseInt(e,10))),n=t(3,10)?.slice(-1),r=t(5)?.slice(-1),i=t(7)?.slice(-1);return n===`M`?i===`m`?`dominant`:r===`A`?`augmented`:`major`:n===`m`?r===`d`?i===`m`?`half-diminished`:`diminished`:`minor`:t(2,4,11)?`suspended`:i===`m`?`dominant`:i===`M`?`major`:r===`d`?`diminished`:r===`A`?`augmented`:`power`}function Cn(e){if(!Array.isArray(e))return 0;let t=e.map(e=>V(e)).filter(e=>!e.empty);return Math.max(0,new Set(t.map(e=>e.chroma)).size-3)+2*wn([...new Set(t.map(e=>e.coord[0]))])}function wn(e){let t=e.map(t=>e.filter(e=>e>=t&&e<=t+6).length);return e.length-Math.max(0,...t)}hn.forEach(([e,t,n])=>yn(e.split(` `),n.split(` `),t)),_n.sort((e,t)=>e.setNum-t.setNum);var Tn=e=>V(e).semitones;`P m M m M P d P m M m M`.split(` `);var En=Dn((e,t)=>[e[0]-t[0],e[1]-t[1]]);function Dn(e){return(t,n)=>{let r=V(t).coord,i=V(n).coord;if(r&&i)return It(e(r,i)).name}}var On=[`7m`,`7M`,`7d`],kn={2:`9M`,4:`4P`,6:`6M`,b6:`6m`,9:`9M`,b9:`9m`,"#9":`9A`,"+9":`9A`,11:`11P`,"#11":`11A`,"+11":`11A`,"#4":`11A`,"+4":`11A`,13:`13M`,b13:`13m`,b5:`5d`,"#5":`5A`,"+5":`5A`},An=[`5d`,`5A`],jn=[`6`,`9`,`11`,`13`],Mn=[`maj7`,`Maj7`,`ma7`,`M7`,`Δ7`,`^7`],Nn=/^(dim|o|°)(9|11)(?!\d)/,Pn={9:[`9M`],11:[`9M`,`11P`]},Fn=/^(add)?([b#+]?\d+|no[35]|sus[24]?|maj7|Maj7|ma7|M7|Δ7|\^7)/;function In(e){let t=Nn.exec(e);if(t){let n=e.slice(t[0].length),r=n?Rn(n):[],i=G(`dim7`).intervals;return r&&Ln([...i,...Pn[t[2]]],r)}for(let t=e.length-1;t>=0;t--){let n=e.slice(t);if(t===0&&!/^(\(|add|no)/.test(n))continue;let r=G(e.slice(0,t));if(r.empty)continue;let i=Rn(n),a=i&&Ln(r.intervals,i);if(a)return a}}function Ln(e,t){let n=e;for(let e of t)if(n=e(n),!n)return;return new Set(n).size===n.length?Un(Hn(n)):void 0}function Rn(e){let t=[],n=e,r=!1;for(;n.length;)if(r&&/^[,\s]/.test(n))n=n.slice(1);else if(!r&&/^\s*\(/.test(n)){if(n=n.replace(/^\s*\(/,``),r=!0,n[0]===`)`)return}else if(r&&n[0]===`)`)n=n.slice(1),r=!1;else{let e=Fn.exec(n),i=e&&zn(e[1]===`add`,e[2],r);if(!e||!i)return;t.push(i),n=n.slice(e[0].length)}return r||!t.length?void 0:t}function zn(e,t,n){if(t===`no3`)return K([`3m`,`3M`]);if(t===`no5`)return K([`5P`,`5d`,`5A`]);if(t.startsWith(`sus`)){let n=t===`sus2`?`2M`:`4P`;return e?void 0:e=>[...K([`3m`,`3M`])(e),n]}if(Mn.includes(t))return e?void 0:e=>!n&&e.some(e=>On.includes(e))?void 0:[...K([`7m`,`7d`])(e),`7M`];let r=kn[t];if(!r)return;let i=/^\d/.test(t);if(!(e?An.includes(r):i&&!jn.includes(t))&&(e||!i||n))return i?Bn(r):Vn(r)}function K(e){return t=>t.filter(t=>!e.includes(t))}function Bn(e){return t=>t.includes(e)?t:[...t,e]}function Vn(e){let t=e.slice(0,-1),n=t+([`4`,`5`,`11`].includes(t)?`P`:`M`);return t=>Bn(e)(K([n])(t))}function Hn(e){return e.map((e,t)=>[Tn(e),t,e]).sort((e,t)=>e[0]-t[0]||e[1]-t[1]).map(([,,e])=>e)}function Un(e){let t=t=>t.length===e.length&&t.every(t=>e.includes(t));return vn().find(e=>t(e.intervals))||{...ln(e),name:``,quality:Wn(e),family:Sn(e),complexity:Cn(e),intervals:e,aliases:[]}}function Wn(e){return e.includes(`5A`)?`Augmented`:e.includes(`3M`)?`Major`:e.includes(`5d`)?`Diminished`:e.includes(`3m`)?`Minor`:`Unknown`}[`M`,`m`,`dim`,`aug`,`maj7`,`7`,`m7`,`m7b5`,`dim7`,`mMaj7`,`6`,`m6`].map(e=>({name:e,symbol:e===`M`?``:e,intervals:G(e).intervals}));var Gn={empty:!0,name:``,symbol:``,root:``,bass:``,rootDegree:0,type:``,tonic:null,setNum:NaN,quality:`Unknown`,family:``,complexity:0,chroma:``,normalized:``,aliases:[],notes:[],intervals:[]},Kn={...Gn,empty:!1,name:`no chord`,symbol:`N.C.`,type:`no chord`,aliases:[`N.C.`,`NC`]},qn=e=>/^N\.?C\.?$/i.test(e);function Jn(e){if(typeof e!=`string`)return[``,``,``];let[t,n,r,i]=qt(e);return t===``?Yn(``,e):t===`A`&&i===`ug`?Yn(``,`aug`):Yn(t+n,r+i)}function Yn(e,t){let n=t.split(`/`);if(n.length===1)return[e,n[0],``];let[r,i,a,o]=qt(n[1]);return r!==``&&a===``&&o===``?[e,n[0],r+i]:[e,t,``]}function Xn(e){if(Array.isArray(e))return Zn(e[1]||``,e[0],e[2]);if(typeof e!=`string`||e===``)return Gn;{let[t,n,r]=Jn(e),i=Zn(n,t,r);return i.empty?Zn(e):i}}function Zn(e,t,n){if(typeof e!=`string`)return Gn;if(!t&&!n&&qn(e))return Kn;let r=G(e),i=r.empty?In(e):void 0,a=e.replace(/\s+/g,``);r.empty&&!i&&a!==e&&(e=a,r=G(e),i=r.empty?In(e):void 0);let o=i||r,s=H(t||``),c=H(n||``);if(o.empty||t&&s.empty||n&&c.empty)return Gn;let l=en(s.pc,c.pc),u=o.intervals.indexOf(l),d=u>=0,f=d?c:H(``),p=u===-1?NaN:u+1,m=c.pc&&c.pc!==s.pc,h=Array.from(o.intervals);if(d)for(let e=1;e<p;e++){let e=h[0][0],t=h[0][1],n=parseInt(e,10)+7;h.push(`${n}${t}`),h.shift()}else if(m){let e=En(en(s.pc,c.pc),`8P`);e&&h.unshift(e)}let g=s.empty?[]:h.map(e=>$t(s.pc,e));e=i||o.aliases.indexOf(e)!==-1?e:o.aliases[0];let ee=`${s.empty?``:s.pc}${e}${d&&p>1?`/`+f.pc:m?`/`+c.pc:``}`,_=t?s.pc:``,v=`${o.name?`${_?_+` `:``}${o.name}`:_+e}${d&&p>1?` over `+f.pc:m?` over `+c.pc:``}`;return{...o,name:v,symbol:ee,tonic:s.pc,type:o.name,root:f.pc,bass:m?c.pc:``,intervals:h,rootDegree:p,notes:g}}var Qn={empty:!0,name:``,chordType:``},$n=new Map;function q(e){return typeof e==`string`?er(e):typeof e==`number`?q(sr[e]||``):xt(e)?tr(e):bt(e)?q(e.name):Qn}function er(e){let t=$n.get(e);return t||(t=lr(e),t.empty||$n.set(e,t)),t}function tr(e){return q(Wt(e.alt)+sr[e.step])}var nr=`#{1,}|b{1,}|x{1,}|`,rr=`IV|I{1,3}|VI{0,2}|iv|i{1,3}|vi{0,2}`,ir=RegExp(`^(${nr})(${rr})((?:[^IViv/][iv]?|/)*?)((?:/(?:${nr})(?:${rr}))*)$`);function ar(e){let t=ir.exec(e);return t?[t[0],t[1],t[2],t[3],t[4].slice(1)]:[``,``,``,``,``]}var or=`I II III IV V VI VII`,sr=or.split(` `);or.toLowerCase().split(` `);var cr=[0,2,4,5,7,9,11];function lr(e){let[t,n,r,i,a]=ar(e);if(!r||a&&i.includes(`/`))return Qn;let o=r.toUpperCase(),s={step:sr.indexOf(o),alt:Gt(n)},{step:c,alt:l}=a?ur(s,q(a)):s;return{empty:!1,name:t,roman:r,interval:V({step:c,alt:l,dir:1}).name,acc:n,chordType:i,of:a,alt:l,step:c,major:r===o,oct:0,dir:1}}function ur(e,t){let n=(e.step+t.step)%7;return{step:n,alt:((cr[e.step]+e.alt+cr[t.step]+t.alt-cr[n])%12+18)%12-6}}var J=`IIm7|IIm7b5`,Y=`V7|V7sus4`,X=`Imaj7|Im7`,dr=[{name:`V–I`,aliases:[`perfect cadence`,`authentic cadence`],numerals:[Y,X],family:`cadence`},{name:`ii–V`,aliases:[`two-five`,`launcher`],numerals:[J,Y],family:`launcher`},{name:`ii–V–I`,aliases:[`two-five-one`,`regular cadence`,`cadence`],numerals:[J,Y,X],family:`cadence`},{name:`VI7–ii–V`,aliases:[`dropback launch`],numerals:[`VI7`,J,Y],family:`launcher`},{name:`II7–V7`,aliases:[`slow launcher`],numerals:[`II7`,`V7`],family:`launcher`},{name:`iii–VI7–ii–V`,aliases:[`SPOT`],numerals:[`IIIm7|IIIm7b5`,`VI7`,J,Y],family:`turnaround`},{name:`VI7–ii–V–I`,aliases:[`dropback`],numerals:[`VI7`,J,Y,X],family:`cadence`},{name:`II7–ii–V`,aliases:[`dogleg launch`],numerals:[`II7`,J,Y],family:`launcher`},{name:`iii–VI7–ii–V–I`,aliases:[`long cadence`],numerals:[`IIIm7|IIIm7b5`,`VI7`,J,Y,X],family:`cadence`},{name:`II7–ii–V–I`,aliases:[`dogleg`],numerals:[`II7`,J,Y,X],family:`cadence`},{name:`ii–V–I7`,aliases:[`tension ending`],numerals:[J,Y,`I7`],family:`cadence`},{name:`bII7–I`,aliases:[`tritone substitution`],numerals:[`bII7`,X],family:`cadence`},{name:`I–vi–ii–V`,aliases:[`turnaround`],numerals:[X,`VIm7`,J,Y],family:`turnaround`},{name:`vi–ii–V–I`,aliases:[`extended cadence`],numerals:[`VIm7`,J,Y,X],family:`cadence`},{name:`bVII7–I`,aliases:[`backdoor dominant`],numerals:[`bVII7`,X],family:`cadence`},{name:`vi–II7–ii–V–I`,aliases:[`dogleg cadence`],numerals:[`VIm7`,`II7`,J,Y,X],family:`cadence`},{name:`I–VI7–ii–V`,aliases:[`POT`,`plain old turnaround`],numerals:[X,`VI7`,J,Y],family:`turnaround`},{name:`ii–V–ii–V–I`,aliases:[`two-goes cadence`],numerals:[J,Y,J,Y,X],family:`cadence`},{name:`iv–I`,aliases:[`minor plagal cadence`],numerals:[`IVm7`,`Imaj7`],family:`cadence`},{name:`I–I7–IV`,aliases:[`to the IV`],numerals:[`Imaj7`,`I7`,`IVmaj7`],family:`turnaround`},{name:`IV–I`,aliases:[`plagal cadence`,`amen cadence`],numerals:[`IVmaj7`,`Imaj7`],family:`cadence`},{name:`I–#io–ii`,aliases:[`passing diminished`],numerals:[`Imaj7`,`#Io7`,J],family:`turnaround`},{name:`backdoor cadence`,aliases:[`iv–bVII7–I`,`Yardbird cadence`],numerals:[`IVm7`,`bVII7`,X],family:`cadence`},{name:`ii–V–I–IV`,aliases:[`overrun`],numerals:[J,Y,`Imaj7`,`IVmaj7`],family:`cadence`},{name:`bVI–V–I`,aliases:[`Night and Day cadence`],numerals:[`bVImaj7`,Y,X],family:`cadence`},{name:`ii–bII7–I`,aliases:[`tritone substitute cadence`],numerals:[J,`bII7`,X],family:`cadence`},{name:`iii–biiio–ii–V–I`,aliases:[`rainy cadence`],numerals:[`IIIm7|IIIm7b5`,`bIIIo7`,J,Y,X],family:`cadence`},{name:`#ivø–VII7–iii–VI7–ii–V–I`,aliases:[`starlight cadence`],numerals:[`#IVm7b5`,`VII7`,`IIIm7|IIIm7b5`,`VI7`,J,Y,X],family:`cadence`},{name:`I–I7–IV–iv`,aliases:[`to IV and back`],numerals:[X,`I7`,`IVmaj7`,`IVm7`],family:`turnaround`},{name:`I–#io–ii–#iio`,aliases:[`Rhythm turnaround`],numerals:[`Imaj7`,`#Io7`,J,`#IIo7`],family:`turnaround`},{name:`I–bIII7–ii–V`,aliases:[`Foggy turnaround`],numerals:[X,`bIII7`,J,Y],family:`turnaround`},{name:`I–bIII7–bVI–bII7`,aliases:[`Ladybird turnaround`,`Tadd Dameron turnaround`],numerals:[X,`bIII7`,`bVImaj7`,`bII7`],family:`turnaround`},{name:`i–bVI–iiø–V`,aliases:[`minor turnaround`],numerals:[`Im7`,`bVImaj7`,`IIm7b5`,`V7`],family:`turnaround`},{name:`I–IV–V`,aliases:[`three-chord`],numerals:[`I`,`IV`,`V|V7`],family:`pop`},{name:`I7–IV7–I7`,aliases:[`blues`],numerals:[`I7`,`IV7`,`I7`],family:`blues`},{name:`I–vi–IV–V`,aliases:[`fifties`,`doo-wop`],numerals:[`I`,`VIm`,`IV`,`V|V7`],family:`pop`},{name:`I–V–vi–IV`,aliases:[`axis`,`pop axis`],numerals:[`I`,`V`,`VIm`,`IV`],family:`pop`},{name:`i–bVII–bVI–V`,aliases:[`andalusian cadence`],numerals:[`Im`,`bVII`,`bVI`,`V|V7`],family:`pop`}];function fr(){return dr.map(e=>({...e,aliases:[...e.aliases],numerals:[...e.numerals]}))}var Z=e=>e.replace(/[\s–—-]+/g,`-`);function pr(e){let t=new Map,n=new Map;for(let r of e){if(!r||typeof r.name!=`string`||!Array.isArray(r.numerals))continue;let e=Array.isArray(r.aliases)?r.aliases:[];for(let i of[r.name,...e]){if(typeof i!=`string`||!i)continue;t.has(Z(i))||t.set(Z(i),r);let e=Z(i).toLowerCase();n.has(e)||n.set(e,r)}}return e=>t.get(Z(e))??n.get(Z(e).toLowerCase())}var mr=pr(dr),hr=e=>Array.isArray(e?.patterns)?pr(e.patterns):mr;function gr(e,t){if(Array.isArray(e))return{name:``,numerals:e};if(typeof e!=`string`)return;let n=hr(t)(e);if(n)return n;let r=e.trim().split(/\s+/).filter(Boolean);return r.length>1||q(r[0]??``).empty===!1?{name:``,numerals:r}:void 0}function _r(e){let t=[];for(let n of e){let e=[];for(let t of String(n).split(`|`)){let n=q(t.trim());if(n.empty)return;let r=G(n.chordType);if(r.empty&&n.chordType!==``)return;let i=V(n);e.push({chroma:i.chroma,interval:i.name,family:r.family})}if(!e.length)return;t.push(e)}return t.length?t:void 0}function vr(e,t,n){if(!Array.isArray(e))return[];let r=gr(t,n),i=r?_r(r.numerals):void 0;if(!r||!i)return[];let a=[];e.forEach((e,t)=>{let n=Xn(String(e)),r=H(n.tonic??``);if(n.empty||r.empty){a.push(null);return}let i=a[a.length-1];i&&i.chroma===r.chroma&&i.family===n.family?i.end=t:a.push({index:t,end:t,chroma:r.chroma,family:n.family,tonic:r.pc})});let o=[];for(let e=0;e+i.length<=a.length;e++){let t=a[e];if(t)for(let s of i[0]){if(s.family!==t.family)continue;let c=(t.chroma-s.chroma+12)%12;if(!i.every((t,n)=>{let r=a[e+n];return!!r&&t.some(e=>e.family===r.family&&(c+e.chroma)%12===r.chroma)}))continue;let l=a[e+i.length-1],u=a[e+i.length];if(!n?.literal&&l.chroma===c&&(l.family===`minor`||l.family===`half-diminished`)&&u&&(u.family===`dominant`||u.family===`suspended`)&&u.chroma===(l.chroma+5)%12)break;let d=H($t(t.tonic,`-${s.interval}`)).pc;o.push({name:r.name,start:t.index,length:l.end-t.index+1,tonic:d});break}}return o}function yr(e,t,n){let r=gr(e,n);return!r||!_r(r.numerals)||H(t).empty?[]:r.numerals.map(e=>{let n=q(String(e).split(`|`)[0].trim()),r=$t(t,V(n));return r?r+n.chordType:``})}var br=fr();function xr(e){return[e.name,...e.aliases].find(e=>!e.includes(`–`))??e.name}var Sr=[{pattern:`I–V–vi–IV`,tonic:`G`},{pattern:`I–vi–IV–V`,tonic:`C`},{pattern:`I–IV–V`,tonic:`D`},{pattern:`I7–IV7–I7`,tonic:`A`},{pattern:`ii–V–I`,tonic:`F`},{pattern:`I–vi–ii–V`,tonic:`C`}].map(({pattern:e,tonic:t})=>({label:xr(br.find(t=>t.name===e)),tokens:yr(e,t).join(` `)})),Cr=[`C`,`Db`,`D`,`Eb`,`E`,`F`,`F#`,`G`,`Ab`,`A`,`Bb`,`B`],wr=[`cadence`,`turnaround`,`launcher`,`pop`,`blues`],Tr={cadence:{label:`Cadence`,description:`Endings that resolve home`,dot:`#5ea8f2`},turnaround:{label:`Turnaround`,description:`Loops that lead back to the top`,dot:`#ea83b1`},launcher:{label:`Launcher`,description:`Set up the next section`,dot:`#d6a13c`},pop:{label:`Pop`,description:`Four-chord loops and their cousins`,dot:`#5dc07b`},blues:{label:`Blues`,description:`The dominant-seventh blues turnaround`,dot:`#151515`}};function Er(){return br.map(e=>{let t=xr(e);return{label:t,aka:[e.name,...e.aliases].find(e=>e!==t&&!e.includes(`–`)),family:e.family,formula:e.numerals.map(e=>e.split(`|`)[0]).join(`–`),chordCount:e.numerals.length,generate:t=>yr(e.name,t)}})}function Dr(e){if(e.length<2)return null;try{for(let t of br)for(let n of vr(e,t.name))if(n.start===0&&n.length===e.length)return{label:xr(t),tonic:n.tonic}}catch{}return null}function Q(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var Or=/[\s,|>–—-]+/,kr=8,Ar=`anchord-progressions-v1`,jr=`anchord-library-v1`,Mr=640,Nr=e=>e.length?e[0].toUpperCase()+e.slice(1):e,Pr=[`#151515`,`oklch(0.74 0.15 255)`,`oklch(0.74 0.15 350)`,`oklch(0.74 0.15 80)`,`oklch(0.74 0.15 150)`],Fr=[`Plain triads`,`Mostly triads`,`Balanced`,`Some colour`,`All the colour`],Ir=[`Open`,`Mid`,`Upper`],Lr=Array.from(new Set(qe.filter(e=>e.chord.quality===`maj`||e.chord.quality===`min`).map(e=>e.chord.quality===`min`?`${e.chord.root}m`:e.chord.root))).join(` · `);function Rr(e){return Tr[e]??{label:e,description:``,dot:`#999`}}function zr(e){return e.replace(/^#\/?/,``)===`library`?`library`:`play`}var Br={text:``,zoneIndex:0,overrides:{},bpm:80,bars:1,colorLean:2,sound:!0};function Vr(){try{let e=localStorage.getItem(Ar);return e?{...Br,...JSON.parse(e)}:{...Br}}catch{return{...Br}}}var Hr={libraryKeyIndex:0,libraryFamily:`all`};function Ur(){try{let e=localStorage.getItem(jr);return e?{...Hr,...JSON.parse(e)}:{...Hr}}catch{return{...Hr}}}var Wr=[`text`,`zoneIndex`,`overrides`,`bpm`,`bars`,`colorLean`,`sound`],Gr=[`libraryKeyIndex`,`libraryFamily`],$=class extends M{constructor(...e){super(...e),this.text=``,this.zoneIndex=0,this.overrides={},this.bpm=80,this.bars=1,this.colorLean=2,this.sound=!0,this.sel=null,this.playing=!1,this.focusIndex=0,this.more=!1,this.route=`play`,this.width=typeof window<`u`?window.innerWidth:1200,this.libraryKeyIndex=0,this.libraryFamily=`all`,this.libraryQuery=``,this.libraryLoaded=null,this.t0=0,this.tickHandle=0,this.lastGlobalBeat=-1,this.lastFollowedIdx=-1,this.player=new yt,this.onKeyDown=e=>{let t=e.composedPath()[0];if(t?.tagName===`INPUT`){e.key===`Enter`&&t.blur();return}let n=this.tokens().length;e.key===` `?(e.preventDefault(),this.togglePlay(n)):e.key===`ArrowRight`?(e.preventDefault(),this.move(1,n)):e.key===`ArrowLeft`?(e.preventDefault(),this.move(-1,n)):e.key===`Escape`&&(this.sel=null)},this.onResize=()=>{this.width=window.innerWidth},this.onHashChange=()=>{this.route=zr(location.hash),this.route===`play`&&(this.libraryLoaded=null)}}get narrow(){return this.width<Mr}connectedCallback(){super.connectedCallback();let e=Vr();this.text=e.text,this.zoneIndex=e.zoneIndex,this.overrides=e.overrides,this.bpm=e.bpm,this.bars=e.bars,this.colorLean=e.colorLean,this.sound=e.sound;let t=Ur();this.libraryKeyIndex=t.libraryKeyIndex,this.libraryFamily=t.libraryFamily,this.route=zr(location.hash),window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`resize`,this.onResize),window.addEventListener(`hashchange`,this.onHashChange),this.tickHandle=window.setInterval(()=>this.onTick(),25)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`resize`,this.onResize),window.removeEventListener(`hashchange`,this.onHashChange),window.clearInterval(this.tickHandle),this.player.dispose()}onTick(){if(!this.playing)return;this.requestUpdate();let e=this.tokens(),t=e.length;if(!t)return;let n=this.timing(t);if(n.idx!==this.lastFollowedIdx&&(this.lastFollowedIdx=n.idx,this.follow(n.idx)),n.gb===this.lastGlobalBeat||(this.lastGlobalBeat=n.gb,!this.sound))return;let r=this.buildCards(e,this.zone.fretWindow)[n.idx];r?.known&&this.player.strum(r.voicing,n.beat===0)}updated(e){if(Wr.some(t=>e.has(t))&&this.persist(),Gr.some(t=>e.has(t))&&this.persistLibrary(),!this.playing&&(e.has(`sel`)||e.has(`focusIndex`))){let e=this.tokens().length;if(e){let t=this.sel??Math.min(this.focusIndex,e-1);this.lastFollowedIdx=t,this.follow(t)}}}persist(){let e={text:this.text,zoneIndex:this.zoneIndex,overrides:this.overrides,bpm:this.bpm,bars:this.bars,colorLean:this.colorLean,sound:this.sound};try{localStorage.setItem(Ar,JSON.stringify(e))}catch{}}persistLibrary(){let e={libraryKeyIndex:this.libraryKeyIndex,libraryFamily:this.libraryFamily};try{localStorage.setItem(jr,JSON.stringify(e))}catch{}}follow(e){let t=this.renderRoot.querySelector(`[data-card="${e}"]`);if(!t)return;let n=t.getBoundingClientRect(),r=this.narrow?this.more?150:96:110,i=window.innerHeight-r;n.top>=12&&n.bottom<=i||window.scrollTo({top:Math.max(0,window.scrollY+n.top-Math.max(12,(i-n.height)/2)),behavior:`smooth`})}get zone(){return ft[this.zoneIndex]}tokens(){return this.text.split(Or).filter(Boolean).map(Nr).slice(0,kr)}overflow(){return this.text.split(Or).filter(Boolean).length>kr}overrideKey(e,t){return`${this.zone.id}:${e}:${t}`}computePath(e,t,n,r){let i=e.map((e,t)=>t).filter(e=>t[e]),a=i.map(t=>e[t]);if(!a.length)return{steps:[],totalCost:0};let o=[];i.forEach((t,i)=>{if(t===r)return;let a=e[t],s=this.overrides[this.overrideKey(t,a)];if(s==null)return;let c=z(a,n);c[s]&&o.push({index:i,voicing:c[s]})});try{return ot(a,{constraints:{locked:o},config:{colorLean:this.colorLean},candidateSource:e=>z(e,n)})}catch{return{steps:[],totalCost:0}}}buildCards(e,t){let n=e.map(e=>z(e,t).length>0),r=this.computePath(e,n,t),i=0;return e.map((e,a)=>n[a]?{token:e,known:!0,voicing:r.steps[i++].voicing,candidateCount:z(e,t).length}:{token:e,known:!1,voicing:null,candidateCount:0})}autoVoicingFor(e,t,n){let r=t.map(e=>z(e,n).length>0),i=t.map((e,t)=>t).filter(e=>r[e]).indexOf(e);return i<0?null:this.computePath(t,r,n,e).steps[i]?.voicing??null}timing(e){if(!this.playing)return{playing:!1,idx:Math.min(this.focusIndex,Math.max(e-1,0)),prog:0,beat:-1,gb:-1};let t=6e4/this.bpm,n=t*4*this.bars,r=Date.now()-this.t0;return{playing:!0,idx:(this.focusIndex+Math.floor(r/n))%e,prog:r%n/n,beat:Math.floor(r/t)%4,gb:Math.floor(r/t)}}resetClock(e){this.focusIndex=e,this.t0=Date.now(),this.lastGlobalBeat=-1}togglePlay(e){if(!e)return;if(this.playing){this.focusIndex=this.timing(e).idx,this.playing=!1;return}this.player.ensureStarted(),this.player.resume();let t=this.sel??Math.min(this.focusIndex,e-1);this.sel=null,this.resetClock(t),this.playing=!0}move(e,t){if(!t)return;if(this.playing){this.resetClock((this.timing(t).idx+e+t)%t);return}let n=this.sel??this.focusIndex;this.sel=(n+e+t)%t,this.focusIndex=this.sel}setBpm(e){let t=this.tokens().length;this.bpm=Math.max(40,Math.min(200,e)),this.resetClock(this.timing(t).idx)}setBars(e){let t=this.tokens().length;this.bars=e,this.resetClock(this.timing(t).idx)}setColorLean(e){this.colorLean=e,this.overrides={}}pickVoicing(e,t,n,r){let i=n.indexOf(r);i<0||(this.overrides={...this.overrides,[this.overrideKey(e,t)]:i})}auditionVoicing(e){this.sound&&(this.player.ensureStarted(),this.player.resume(),this.player.strum(e,!0))}onCardClick(e,t,n){this.playing?(this.focusIndex=e,this.t0=Date.now()):t&&(this.sel=this.sel===e?null:e,this.focusIndex=e,n&&this.auditionVoicing(n))}loadIntoPlay(e,t,n){this.text=t.join(` `),this.overrides={},this.sel=null,this.focusIndex=0,this.playing=!1,this.libraryLoaded={label:e.label,chords:t,key:n}}matchesLibraryQuery(e,t,n){let r=n.trim().toLowerCase();if(!r)return!0;let i=e=>e.toLowerCase().replace(/[–-]/g,` `).replace(/\s+/g,` `).trim(),a=[e.label,e.aka??``,e.family,e.formula,t.join(` `)].join(` `);return a.toLowerCase().includes(r)||i(a).includes(i(r))}render(){return D`
      <div class="app">
        ${this.renderHeader()}
        ${this.route===`library`?this.renderLibraryPage():this.renderPlayPage()}
      </div>
    `}renderHeader(){return D`
      <header class="header">
        <a href="#/" class="logo">anchord</a>
        <nav class="nav">
          ${this.route===`play`?D`<span class="nav-link nav-link--active" aria-current="page">Play</span><a class="nav-link" href="#/library">Library</a>`:D`<a class="nav-link" href="#/">Play</a><span class="nav-link nav-link--active" aria-current="page">Library</span>`}
        </nav>
      </header>
    `}renderPlayPage(){let e=this.narrow,t=this.tokens(),n=t.length,r=this.zone.fretWindow,i=this.buildCards(t,r),a=this.timing(n),o=i.filter(e=>!e.known).map(e=>e.token),s=``;o.length?s=`Not in the library: ${o.join(`, `)}`:this.overflow()&&(s=`Only the first 8 chords are used`);let c=s?null:Dr(t),l=s||(c?`That's a ${c.label}`:``),u=a.playing?a.idx:this.sel??Math.min(this.focusIndex,Math.max(n-1,0)),d=n?i[u]:void 0,f=n>1?i[(u+1)%n]:void 0,p=d?d.known?d.voicing.symbol:d.token:``,m=f?`then ${f.known?f.voicing.symbol:f.token}`:``,h=null;if(!this.playing&&this.sel!=null&&i[this.sel]?.known){let e=this.sel,a=t[e],o=z(a,r),s=n>1?i[(e-1+n)%n]?.voicing??null:null,c=n>1?i[(e+1)%n]?.voicing??null:null,l=this.autoVoicingFor(e,t,r),u=i[e].voicing;h={token:a,options:o.map(e=>({voicing:e,stays:(s?$e(s,e).diff.anchors.length:0)+(c?$e(e,c).diff.anchors.length:0),isCurrent:e===u,isAuto:e===l}))}}let g=e?56:88,ee=e?26:40,_=e?16:20,v=e?18:28,y=e?8:24,te=e?12:28,ne=e?9:12,b=e?18:22;return D`
      <main class="main" style="padding:${e?`14px 16px ${(this.more?170:110)+`px`}`:`36px clamp(20px,4vw,64px) 160px`};gap:${e?16:28}px">
        <div class="input-section">
          <div class="input-card" style="border-radius:${_}px">
            <div class="input-row" style="padding:0 10px 0 ${v}px;height:${g}px">
              <input
                class="input"
                style="font-size:${ee}px"
                .value=${this.text}
                @input=${e=>{this.text=e.target.value,this.sel=null,this.focusIndex=0}}
                placeholder="C  Am  F  G"
                spellcheck="false"
                autocomplete="off"
              />
              ${e?``:D`<span class="input-count">${n?`${n} / ${kr}`:``}</span>`}
              ${this.text?D`<button
                    class="input-clear"
                    aria-label="Clear"
                    @click=${()=>{this.text=``,this.sel=null,this.focusIndex=0,this.playing=!1}}
                  >
                    ×
                  </button>`:``}
            </div>
            <div class="input-controls-row" style="gap:0 ${y}px;padding:4px ${te}px 8px calc(${v}px - ${ne}px)">
              <div class="zones" role="radiogroup" aria-label="Neck position">
                ${ft.map((t,n)=>D`
                    <button
                      class="zone-btn ${n===this.zoneIndex?`zone-btn--active`:``}"
                      style="padding:14px ${ne}px 0"
                      role="radio"
                      aria-checked=${n===this.zoneIndex}
                      title=${t.tip}
                      @click=${()=>this.zoneIndex=n}
                    >
                      <span>${e?Ir[n]:t.label}</span>
                      ${e?``:D`<span class="zone-btn__range">${t.range}</span>`}
                    </button>
                  `)}
              </div>
              <div class="color-lean" title="How often to reach for 7ths, sus and add9 shapes">
                ${e?``:D`<span class="color-lean__label">Plain</span>`}
                <div role="radiogroup" aria-label="Plain or colour chords" style="display:flex;align-items:center">
                  ${Pr.map((e,t)=>{let n=t===this.colorLean,r=t<=this.colorLean?e:`#d6d2c9`;return D`
                      <button
                        class="color-lean__dot-btn"
                        style="width:${b}px"
                        role="radio"
                        aria-checked=${n}
                        title=${Fr[t]}
                        aria-label=${Fr[t]}
                        @click=${()=>this.setColorLean(t)}
                      >
                        <span class="color-lean__dot ${n?`color-lean__dot--selected`:``}" style="background:${r}"></span>
                      </button>
                    `})}
                </div>
                <span class="color-lean__label">${e?`colour`:`Colour`}</span>
              </div>
            </div>
          </div>
          <div class="input-hint-row">
            ${n===0?D`<span>Spaces or dashes between chords · up to 8</span>`:D`<span></span>`}
            <span class="input-warn ${s?`input-warn--active`:``}">${l}</span>
          </div>
        </div>

        ${n===0?this.renderEmpty():this.renderChords(i,a,h,e)}
      </main>

      ${n>0?e?this.renderDockBar(p,m,a,n):this.renderPlaybar(p,m,a,n):``}
    `}renderEmpty(){return D`
      <div class="empty">
        <div class="empty-heading">Type a progression.</div>
        <div class="empty-sub">
          Each chord gets a fingering that keeps your hand close to the one before it, so the changes stay easy. Click any chord to
          see other ways to play it.
        </div>
        <div class="examples">
          <span class="examples-label">Try one</span>
          <div class="example-list">
            ${Sr.map(e=>D`<button
                class="example-btn"
                @click=${()=>{this.text=e.tokens,this.sel=null,this.focusIndex=0}}
              >
                <span class="example-btn__label">${e.label}</span>
                <span class="example-btn__chords">${e.tokens}</span>
              </button>`)}
          </div>
        </div>
        <a class="browse-library" href="#/library">Browse all 38 progressions in any key →</a>
        <div class="empty-known">Knows ${Lr}, plus assorted 7th, maj7, sus and color-chord shapes.</div>
      </div>
    `}renderChords(e,t,n,r){let i=r?Math.min(.6,Math.max(.45,((this.width-40)/2-70)/170)):1,a=r?`repeat(2,minmax(0,1fr))`:`repeat(auto-fill,minmax(240px,1fr))`,o=r?8:20,s=r?`10px 8px 12px 18px`:`18px 22px 24px`,c=r?34:64,l=Math.round(172*i),u=Math.round(250*i);return D`
      <div class="grid" style="grid-template-columns:${a};gap:${o}px">
        ${e.map((e,n)=>{let r=t.playing?n===t.idx:this.sel===n,a=t.playing&&r?t.prog*100:0,o=t.playing&&!r?.32:1,d=e.known?e.voicing.symbol===e.token?e.candidateCount>1?`${e.candidateCount} ways`:``:`for ${e.token}`:``;return D`
            <button
              class="card ${r?`card--current`:``}"
              data-card=${n}
              style="opacity:${o};padding:${s}"
              @click=${()=>this.onCardClick(n,e.known,e.voicing)}
            >
              <div class="card-row">
                <span>${String(n+1).padStart(2,`0`)}</span>
                <span>${d}</span>
              </div>
              <div class="card-name ${e.known?``:`card-name--muted`}" style="font-size:${c}px">
                ${e.known?e.voicing.symbol:e.token}
              </div>
              ${e.known?gt(ht(e.voicing,i)):D`<div class="card-unknown" style="width:${l}px;height:${u}px">Not in the library yet</div>`}
              <div class="card-progress" style="width:${a}%"></div>
            </button>
          `})}
      </div>

      ${n?this.renderSwapTray(n):``}

      <div class="legend">
        <span class="legend-item"><span class="legend-dot" style="background:oklch(0.74 0.15 255)"></span>1 index</span>
        <span class="legend-item"><span class="legend-dot" style="background:oklch(0.74 0.15 350)"></span>2 middle</span>
        <span class="legend-item"><span class="legend-dot" style="background:oklch(0.74 0.15 80)"></span>3 ring</span>
        <span class="legend-item"><span class="legend-dot" style="background:oklch(0.74 0.15 150)"></span>4 pinky</span>
        <span>○ open · × don't play</span>
        ${r?``:D`<span class="legend-shortcuts">space play · ← → move · esc close</span>`}
      </div>
    `}renderSwapTray(e){let t=this.sel;return D`
      <div class="swap-tray">
        <div class="swap-header">
          <div class="swap-title-row">
            <span class="swap-title">Other ways to play ${e.token}</span>
            <span class="swap-sub">chord ${String(t+1).padStart(2,`0`)} · in the ${this.zone.label.toLowerCase()} zone</span>
          </div>
          <button class="swap-close" @click=${()=>this.sel=null}>close ×</button>
        </div>
        <div class="swap-list">
          ${e.options.map(n=>D`
              <button
                class="swap-option ${n.isCurrent?`swap-option--active`:``}"
                title="Play this fingering and switch to it"
                @click=${()=>{let r=e.options.map(e=>e.voicing);this.pickVoicing(t,e.token,r,n.voicing),this.auditionVoicing(n.voicing)}}
              >
                <span class="swap-name">${n.voicing.symbol}</span>
                ${gt(ht(n.voicing,.62))}
                <span class="swap-note">${n.stays===0?`full change`:`${n.stays} finger${n.stays===1?``:`s`} stay`}</span>
                <span class="swap-tag">${n.isAuto?`easiest here`:``}</span>
              </button>
            `)}
        </div>
      </div>
    `}renderPlaybar(e,t,n,r){return D`
      <div class="playbar">
        <button class="play-btn" title="Play / pause (space)" @click=${()=>this.togglePlay(r)}>${n.playing?`❚❚`:`▶`}</button>
        <div class="now">
          <span class="now-name">${e}</span>
          <span class="next-label">${t}</span>
        </div>
        <div class="beats">
          ${[0,1,2,3].map(e=>D`<span class="beat-dot ${n.beat===e?e===0?`beat-dot--accent`:`beat-dot--active`:``}"></span>`)}
        </div>
        <div class="tempo">
          <button class="tempo-btn" title="Slower" @click=${()=>this.setBpm(this.bpm-5)}>−</button>
          <span class="tempo-value">${this.bpm} bpm</span>
          <button class="tempo-btn" title="Faster" @click=${()=>this.setBpm(this.bpm+5)}>+</button>
        </div>
        <div class="bars-toggle">
          ${[1,2].map(e=>D`<button
              class="bar-btn ${this.bars===e?`bar-btn--active`:``}"
              @click=${()=>this.setBars(e)}
            >
              ${e===1?`1 bar each`:`2 bars`}
            </button>`)}
        </div>
        <button class="sound-btn ${this.sound?``:`sound-btn--off`}" @click=${()=>this.sound=!this.sound}>
          ${this.sound?`sound on`:`sound off`}
        </button>
      </div>
    `}renderDockBar(e,t,n,r){return D`
      <div class="dock">
        <div class="dock-inner">
          <div class="dock-row">
            <button class="dock-play" aria-label="Play or pause" @click=${()=>this.togglePlay(r)}>${n.playing?`❚❚`:`▶`}</button>
            <div class="dock-now">
              <span class="dock-now-name">${e}</span>
              <span class="dock-next-label">${t}</span>
            </div>
            <div class="dock-beats">
              ${[0,1,2,3].map(e=>D`<span class="beat-dot beat-dot--sm ${n.beat===e?e===0?`beat-dot--accent`:`beat-dot--active`:``}"></span>`)}
            </div>
            <button class="dock-more" aria-label="Tempo and sound" @click=${()=>this.more=!this.more}>
              <span>${this.bpm}</span>
              <span class="dock-more-unit">bpm</span>
            </button>
          </div>
          ${this.more?D`
                <div class="dock-more-row">
                  <div class="dock-tempo">
                    <button class="dock-tempo-btn" aria-label="Slower" @click=${()=>this.setBpm(this.bpm-5)}>−</button>
                    <button class="dock-tempo-btn" aria-label="Faster" @click=${()=>this.setBpm(this.bpm+5)}>+</button>
                  </div>
                  <div class="bars-toggle">
                    ${[1,2].map(e=>D`<button class="bar-btn bar-btn--sm ${this.bars===e?`bar-btn--active`:``}" @click=${()=>this.setBars(e)}>
                        ${e===1?`1 bar each`:`2 bars`}
                      </button>`)}
                  </div>
                  <button class="sound-btn ${this.sound?``:`sound-btn--off`}" @click=${()=>this.sound=!this.sound}>
                    ${this.sound?`sound on`:`sound off`}
                  </button>
                </div>
              `:``}
        </div>
      </div>
    `}renderLibraryPage(){let e=Cr[this.libraryKeyIndex],t=Er().map(t=>({entry:t,chords:t.generate(e)})).filter(({entry:e,chords:t})=>this.matchesLibraryQuery(e,t,this.libraryQuery)),n=new Map;for(let{entry:e}of t)n.set(e.family,(n.get(e.family)??0)+1);let r=[{id:`all`,label:`All`,dot:null,count:t.length},...wr.map(e=>({id:e,label:Rr(e).label,dot:Rr(e).dot,count:n.get(e)??0}))],i=this.libraryFamily===`all`?t:t.filter(({entry:e})=>e.family===this.libraryFamily),a=wr.filter(e=>this.libraryFamily===`all`||this.libraryFamily===e).map(e=>({id:e,...Rr(e),items:i.filter(({entry:t})=>t.family===e)})).filter(e=>e.items.length),o=i.length;return D`
      <main class="main lib-main">
        <div class="lib-intro">
          <h1 class="lib-heading">Progressions</h1>
          <p class="lib-sub">38 patterns from music theory, written out in any key. Tap one to load it into Play.</p>
        </div>

        <div class="lib-controls">
          <div class="lib-search">
            <input
              class="lib-search-input"
              .value=${this.libraryQuery}
              @input=${e=>this.libraryQuery=e.target.value}
              placeholder="Search by name, numerals or chord"
              spellcheck="false"
              autocomplete="off"
            />
            ${this.libraryQuery?D`<button class="lib-search-clear" aria-label="Clear search" @click=${()=>this.libraryQuery=``}>×</button>`:``}
          </div>
          <div class="lib-families">
            ${r.map(e=>D`
                <button class="lib-fam ${this.libraryFamily===e.id?`lib-fam--active`:``}" @click=${()=>this.libraryFamily=e.id}>
                  ${e.dot?D`<span class="lib-fam-dot" style="background:${e.dot}"></span>`:``}
                  <span>${e.label}</span>
                  <span class="lib-fam-count">${e.count}</span>
                </button>
              `)}
          </div>
        </div>

        <div class="lib-key-bar">
          <div class="lib-key-row">
            <span>Key</span>
            <span>${o===38?`All 38 in ${e}`:`${o} of 38 in ${e}`}</span>
          </div>
          <div class="lib-key-grid">
            ${Cr.map((e,t)=>D`<button class="lib-key ${t===this.libraryKeyIndex?`lib-key--active`:``}" @click=${()=>this.libraryKeyIndex=t}>${e}</button>`)}
          </div>
        </div>

        ${o===0?D`
              <div class="lib-empty">
                <div class="lib-empty-heading">Nothing matches "${this.libraryQuery}".</div>
                <div class="lib-empty-sub">Try a name like "blues", numerals like "ii V", or a chord like "Dm7".</div>
                <button
                  class="lib-empty-clear"
                  @click=${()=>{this.libraryQuery=``,this.libraryFamily=`all`}}
                >
                  Show all 38
                </button>
              </div>
            `:a.map(t=>D`
                <section class="lib-section">
                  <div class="lib-section-header">
                    <span class="lib-section-dot" style="background:${t.dot}"></span>
                    <span class="lib-section-label">${t.label}</span>
                    <span class="lib-section-count">${t.items.length}</span>
                    <span class="lib-section-desc">${t.description}</span>
                  </div>
                  <div class="lib-grid">
                    ${t.items.map(({entry:n,chords:r})=>{let i=this.libraryLoaded?.label===n.label&&this.libraryLoaded?.key===e;return D`
                        <button
                          class="lib-card ${i?`lib-card--loaded`:``}"
                          aria-label="Load ${n.label} into Play"
                          @click=${()=>this.loadIntoPlay(n,r,e)}
                        >
                          <div class="lib-card-top">
                            <div class="lib-card-names">
                              <span class="lib-card-name">${n.label}</span>
                              <span class="lib-card-formula">${n.formula}${n.aka?D`<span class="lib-card-aka"> · aka ${n.aka}</span>`:``}</span>
                            </div>
                            <span class="lib-card-tag">
                              <span class="lib-card-tag-dot" style="background:${t.dot}"></span>
                              ${t.label}
                            </span>
                          </div>
                          <div class="lib-card-chords">${r.map(e=>D`<span>${e}</span>`)}</div>
                          <div class="lib-card-footer">
                            <span>${n.chordCount} chords</span>
                            <span class="lib-card-action">${i?`Loaded ✓`:`Load into Play →`}</span>
                          </div>
                        </button>
                      `})}
                  </div>
                </section>
              `)}
      </main>

      ${this.libraryLoaded?D`
            <div class="toast">
              <div class="toast-inner">
                <div class="toast-info">
                  <span class="toast-label">Loaded ${this.libraryLoaded.label} in ${this.libraryLoaded.key}</span>
                  <span class="toast-chords">${this.libraryLoaded.chords.join(`  `)}</span>
                </div>
                <div class="toast-actions">
                  <button class="toast-dismiss" aria-label="Dismiss" @click=${()=>this.libraryLoaded=null}>×</button>
                  <a class="toast-go" href="#/">Go to Play →</a>
                </div>
              </div>
            </div>
          `:``}
    `}static{this.styles=o`
    :host {
      display: block;
      font-family: 'DM Mono', monospace;
      color: #151515;
    }
    button {
      font: inherit;
      -webkit-tap-highlight-color: transparent;
    }
    input:focus {
      outline: none;
    }
    input::placeholder {
      color: #c9c5bc;
    }

    .app {
      min-height: 100vh;
      background: #f3f1ec;
      color: #151515;
      display: flex;
      flex-direction: column;
    }

    .header {
      max-width: 1440px;
      width: 100%;
      margin: 0 auto;
      box-sizing: border-box;
      padding: clamp(16px, 3vw, 28px) clamp(16px, 4vw, 64px) 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .logo {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: clamp(26px, 5vw, 32px);
      letter-spacing: -0.03em;
      text-decoration: none;
      color: #151515;
    }
    .nav {
      display: flex;
      gap: 4px;
      font-size: 13px;
    }
    .nav-link {
      height: 44px;
      padding: 0 14px;
      display: flex;
      align-items: center;
      text-decoration: none;
      color: #7a7770;
      box-shadow: none;
    }
    .nav-link--active {
      color: #151515;
      box-shadow: inset 0 -2px 0 #151515;
    }

    .zone-btn {
      white-space: nowrap;
      border: 0;
      height: 44px;
      box-sizing: border-box;
      background: transparent;
      cursor: pointer;
      color: #7a7770;
      font-family: 'DM Mono', monospace;
      font-size: 13px;
      display: flex;
      gap: 6px;
      align-items: baseline;
      box-shadow: none;
      transition: color 0.15s, box-shadow 0.15s;
    }
    .zone-btn--active {
      color: #151515;
      box-shadow: inset 0 -2px 0 #151515;
    }
    .zone-btn__range {
      font-size: 11px;
      color: #a9a59c;
    }

    .color-lean {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 44px;
    }
    .color-lean__label {
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      color: #7a7770;
      white-space: nowrap;
    }
    .color-lean__dot-btn {
      height: 44px;
      border: 0;
      background: transparent;
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .color-lean__dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      transition: width 0.2s ease, height 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
    }
    .color-lean__dot--selected {
      width: 12px;
      height: 12px;
      box-shadow: 0 0 0 3px #fff, 0 0 0 4.5px #151515;
    }

    .main {
      max-width: 1440px;
      width: 100%;
      margin: 0 auto;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .input-section {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .input-card {
      background: #fff;
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.06);
      overflow: hidden;
    }
    .input-row {
      display: flex;
      align-items: center;
      gap: 16px;
      box-sizing: border-box;
    }
    .input {
      flex: 1;
      min-width: 0;
      border: 0;
      background: transparent;
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 700;
      letter-spacing: 0.01em;
      color: #151515;
    }
    .input-count {
      font-size: 12px;
      color: #7a7770;
      white-space: nowrap;
    }
    .input-clear {
      width: 44px;
      height: 44px;
      flex: none;
      border-radius: 50%;
      border: 0;
      background: #f3f1ec;
      cursor: pointer;
      font-size: 18px;
      color: #151515;
    }
    .input-clear:hover {
      background: #151515;
      color: #fff;
    }
    .input-controls-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      box-sizing: border-box;
      box-shadow: inset 0 1px 0 #eeebe5;
    }
    .zones {
      display: flex;
      align-items: center;
    }
    .input-hint-row {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      font-size: 12px;
      color: #7a7770;
      padding: 0 4px;
    }
    .input-warn--active {
      color: oklch(0.55 0.17 32);
    }

    .empty {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 28px;
      padding: clamp(32px, 8vh, 96px) 0 0;
    }
    .empty-heading {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: clamp(64px, 10vw, 152px);
      line-height: 0.88;
      letter-spacing: -0.01em;
      max-width: 11ch;
    }
    .empty-sub {
      font-size: 15px;
      line-height: 1.6;
      color: #55524c;
      max-width: 520px;
    }
    .examples {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .examples-label {
      font-size: 12px;
      color: #7a7770;
    }
    .example-list {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .example-btn {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      border: 2px solid #151515;
      background: transparent;
      border-radius: 16px;
      padding: 8px 18px 10px;
      cursor: pointer;
      color: #151515;
      text-align: left;
    }
    .example-btn:hover {
      background: #151515;
      color: #f3f1ec;
    }
    .example-btn__label {
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      color: #7a7770;
    }
    .example-btn:hover .example-btn__label {
      color: #9a978f;
    }
    .example-btn__chords {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 700;
      font-size: 20px;
      line-height: 1.1;
    }
    .browse-library {
      display: flex;
      align-items: center;
      gap: 10px;
      height: 48px;
      padding: 0 20px;
      border-radius: 999px;
      background: #151515;
      color: #f3f1ec;
      text-decoration: none;
      font-size: 13px;
    }
    .empty-known {
      font-size: 12px;
      color: #7a7770;
      line-height: 1.6;
    }

    .grid {
      display: grid;
    }
    .card {
      position: relative;
      overflow: hidden;
      border: 2px solid transparent;
      background: transparent;
      border-radius: 14px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      color: #151515;
      font-family: 'DM Mono', monospace;
      transition: opacity 0.25s, background 0.2s, border-color 0.2s;
      box-sizing: border-box;
    }
    .card:hover {
      background: #fff;
    }
    .card--current {
      border-color: #151515;
      background: #fff;
    }
    .card-row {
      align-self: stretch;
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
      font-size: 13px;
      color: #55524c;
    }
    .card-row span:first-child {
      font-weight: 500;
      color: #151515;
    }
    .card-name {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      line-height: 1;
      white-space: nowrap;
    }
    .card-name--muted {
      color: #9a978f;
    }
    .card-unknown {
      margin: 6px 0 0;
      box-sizing: border-box;
      border: 2px dashed #c9c5bc;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 20px;
      font-size: 12px;
      line-height: 1.5;
      color: #7a7770;
    }
    .card-progress {
      position: absolute;
      left: 0;
      bottom: 0;
      height: 4px;
      background: #151515;
    }

    .chord-box {
      position: relative;
    }
    .chord-box__string {
      position: absolute;
      top: 0;
      width: 1.5px;
      margin-left: -0.75px;
      background: #151515;
    }
    .chord-box__fret {
      position: absolute;
      left: -0.75px;
      background: #151515;
    }
    .chord-box__mark {
      position: absolute;
      transform: translateX(-50%);
      line-height: 1;
      color: #151515;
    }
    .chord-box__fret-label {
      position: absolute;
      right: calc(100% + 12px);
      color: #151515;
      white-space: nowrap;
    }
    .chord-box__dot {
      position: absolute;
      border-radius: 999px;
      color: #16161a;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'DM Mono', monospace;
      font-weight: 500;
    }

    .swap-tray {
      display: flex;
      flex-direction: column;
      gap: 16px;
      background: #fff;
      border-radius: 16px;
      padding: 22px 24px 24px;
    }
    .swap-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 16px;
      flex-wrap: wrap;
    }
    .swap-title-row {
      display: flex;
      gap: 4px 12px;
      align-items: baseline;
      flex-wrap: wrap;
      min-width: 0;
    }
    .swap-title {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 28px;
      line-height: 1.1;
      white-space: nowrap;
    }
    .swap-sub {
      font-size: 12px;
      color: #7a7770;
    }
    .swap-close {
      border: 0;
      background: transparent;
      cursor: pointer;
      font-family: 'DM Mono', monospace;
      font-size: 13px;
      color: #151515;
      padding: 8px 0;
    }
    .swap-list {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }
    .swap-option {
      border: 2px solid #e6e3dc;
      background: #fff;
      border-radius: 12px;
      padding: 14px 26px 14px 26px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      color: #151515;
      font-family: 'DM Mono', monospace;
      transition: border-color 0.2s;
    }
    .swap-option:hover {
      border-color: #151515;
    }
    .swap-option--active {
      border-color: #151515;
      background: #f3f1ec;
    }
    .swap-name {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 32px;
      line-height: 1;
    }
    .swap-note {
      font-size: 11px;
      color: #55524c;
    }
    .swap-tag {
      font-size: 11px;
      color: #7a7770;
      min-height: 14px;
    }

    .legend {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      font-size: 12px;
      color: #55524c;
      align-items: center;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .legend-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }
    .legend-shortcuts {
      margin-left: auto;
      color: #7a7770;
    }

    .playbar {
      position: fixed;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%);
      width: max-content;
      max-width: calc(100% - 32px);
      box-sizing: border-box;
      background: #151515;
      color: #f3f1ec;
      border-radius: 999px;
      padding: 10px 12px 10px 10px;
      display: flex;
      align-items: center;
      gap: 20px;
      flex-wrap: wrap;
      box-shadow: 0 12px 32px rgba(21, 21, 21, 0.22);
    }
    .play-btn {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: 0;
      background: #f3f1ec;
      color: #151515;
      cursor: pointer;
      font-size: 16px;
      flex-shrink: 0;
    }
    .now {
      display: flex;
      align-items: baseline;
      gap: 10px;
      min-width: 120px;
    }
    .now-name {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 30px;
      line-height: 1;
    }
    .next-label {
      font-size: 12px;
      color: #9a978f;
    }
    .beats {
      display: flex;
      gap: 6px;
    }
    .beat-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #35353a;
      transition: background 0.08s;
    }
    .beat-dot--sm {
      width: 8px;
      height: 8px;
    }
    .beat-dot--active {
      background: #9a978f;
    }
    .beat-dot--accent {
      background: #f3f1ec;
    }
    .tempo {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .tempo-btn {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1.5px solid #4a4a50;
      background: transparent;
      cursor: pointer;
      color: #f3f1ec;
    }
    .tempo-value {
      width: 64px;
      text-align: center;
      font-size: 13px;
    }
    .bars-toggle {
      display: flex;
      gap: 2px;
      background: #2a2a2f;
      border-radius: 999px;
      padding: 3px;
    }
    .bar-btn {
      border: 0;
      border-radius: 999px;
      padding: 7px 12px;
      cursor: pointer;
      background: transparent;
      color: #f3f1ec;
      font-family: 'DM Mono', monospace;
      font-size: 12px;
      white-space: nowrap;
    }
    .bar-btn--sm {
      padding: 0 12px;
      height: 38px;
    }
    .bar-btn--active {
      background: #f3f1ec;
      color: #151515;
    }
    .sound-btn {
      border: 1.5px solid #4a4a50;
      border-radius: 999px;
      padding: 8px 14px;
      cursor: pointer;
      background: transparent;
      color: #f3f1ec;
      font-family: 'DM Mono', monospace;
      font-size: 12px;
      white-space: nowrap;
    }
    .sound-btn--off {
      color: #7a7770;
    }

    /* Mobile dock playback bar */
    .dock {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 10;
      background: #f3f1ec;
      box-shadow: 0 -1px 0 #e6e3dc;
      padding: 8px 8px calc(8px + env(safe-area-inset-bottom));
    }
    .dock-inner {
      background: #151515;
      color: #f3f1ec;
      border-radius: 20px;
      padding: 6px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .dock-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .dock-play {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 0;
      background: #f3f1ec;
      color: #151515;
      cursor: pointer;
      font-size: 16px;
      flex: none;
    }
    .dock-now {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .dock-now-name {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 24px;
      line-height: 1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .dock-next-label {
      font-size: 11px;
      color: #9a978f;
      white-space: nowrap;
    }
    .dock-beats {
      display: flex;
      gap: 5px;
      flex: none;
    }
    .dock-more {
      flex: none;
      height: 44px;
      min-width: 44px;
      padding: 0 12px;
      border-radius: 999px;
      border: 0;
      box-shadow: inset 0 0 0 1.5px #4a4a50;
      background: transparent;
      color: #f3f1ec;
      cursor: pointer;
      font-size: 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      line-height: 1.15;
    }
    .dock-more-unit {
      font-size: 9px;
      color: #9a978f;
    }
    .dock-more-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      padding: 6px 4px 4px;
      box-shadow: inset 0 1px 0 #2a2a2f;
    }
    .dock-tempo {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .dock-tempo-btn {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1.5px solid #4a4a50;
      background: transparent;
      cursor: pointer;
      color: #f3f1ec;
      font-size: 16px;
    }

    /* Library page */
    .lib-main {
      padding: clamp(28px, 6vh, 64px) clamp(16px, 4vw, 64px) 180px;
      gap: 28px;
    }
    .lib-intro {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .lib-heading {
      margin: 0;
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: clamp(56px, 9vw, 120px);
      line-height: 0.88;
      letter-spacing: -0.01em;
    }
    .lib-sub {
      margin: 0;
      font-size: 15px;
      line-height: 1.6;
      color: #55524c;
      max-width: 520px;
    }
    .lib-controls {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .lib-search {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #fff;
      border-radius: 16px;
      padding: 0 10px 0 22px;
      height: 64px;
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.06);
    }
    .lib-search-input {
      flex: 1;
      min-width: 0;
      border: 0;
      background: transparent;
      font-family: 'DM Mono', monospace;
      font-size: 17px;
      color: #151515;
    }
    .lib-search-clear {
      width: 44px;
      height: 44px;
      flex: none;
      border-radius: 50%;
      border: 0;
      background: #f3f1ec;
      cursor: pointer;
      font-size: 18px;
      color: #151515;
    }
    .lib-families {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .lib-fam {
      flex: none;
      height: 44px;
      padding: 0 16px;
      border-radius: 999px;
      border: 0;
      box-shadow: inset 0 0 0 1.5px #d6d2c9;
      background: transparent;
      color: #151515;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      white-space: nowrap;
    }
    .lib-fam--active {
      box-shadow: inset 0 0 0 1.5px #151515;
      background: #151515;
      color: #f3f1ec;
    }
    .lib-fam-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }
    .lib-fam-count {
      opacity: 0.55;
      font-size: 11px;
    }
    .lib-key-bar {
      position: sticky;
      top: 0;
      z-index: 5;
      background: #f3f1ec;
      padding: 12px 0 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      box-shadow: 0 1px 0 #e6e3dc;
    }
    .lib-key-row {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: #7a7770;
    }
    .lib-key-grid {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 4px;
      background: #e6e3dc;
      border-radius: 14px;
      padding: 4px;
    }
    .lib-key {
      height: 44px;
      border: 0;
      border-radius: 10px;
      background: transparent;
      color: #151515;
      cursor: pointer;
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 700;
      font-size: 22px;
      transition: background 0.15s, color 0.15s;
    }
    .lib-key--active {
      background: #151515;
      color: #f3f1ec;
    }
    .lib-empty {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 18px;
      padding: 40px 0;
    }
    .lib-empty-heading {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 44px;
      line-height: 1;
    }
    .lib-empty-sub {
      font-size: 14px;
      color: #55524c;
    }
    .lib-empty-clear {
      height: 48px;
      padding: 0 20px;
      border-radius: 999px;
      border: 2px solid #151515;
      background: transparent;
      cursor: pointer;
      font-size: 13px;
      color: #151515;
    }
    .lib-section {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding-top: 12px;
    }
    .lib-section-header {
      display: flex;
      align-items: baseline;
      gap: 6px 14px;
      flex-wrap: wrap;
    }
    .lib-section-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      display: inline-block;
    }
    .lib-section-label {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 34px;
      line-height: 1;
      margin-left: 10px;
    }
    .lib-section-count {
      font-size: 12px;
      color: #7a7770;
      margin-left: 8px;
    }
    .lib-section-desc {
      font-size: 12px;
      color: #7a7770;
    }
    .lib-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
      gap: 14px;
    }
    .lib-card {
      text-align: left;
      border: 0;
      border-radius: 14px;
      padding: 20px 22px 16px;
      background: #fff;
      color: #151515;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 14px;
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.06);
      transition: background 0.2s, color 0.2s, transform 0.12s;
    }
    .lib-card:active {
      transform: scale(0.985);
    }
    .lib-card--loaded {
      background: #151515;
      color: #f3f1ec;
    }
    .lib-card-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
    }
    .lib-card-names {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }
    .lib-card-name {
      font-size: 17px;
      font-weight: 500;
      line-height: 1.25;
    }
    .lib-card-formula {
      font-size: 12px;
      color: #7a7770;
      line-height: 1.5;
    }
    .lib-card--loaded .lib-card-formula {
      color: #a9a59c;
    }
    .lib-card-aka {
      opacity: 0.8;
    }
    .lib-card-tag {
      flex: none;
      display: flex;
      align-items: center;
      gap: 6px;
      height: 24px;
      padding: 0 10px;
      border-radius: 999px;
      box-shadow: inset 0 0 0 1px #e6e3dc;
      font-size: 11px;
      color: #7a7770;
    }
    .lib-card--loaded .lib-card-tag {
      box-shadow: inset 0 0 0 1px #3a3a3a;
      color: #a9a59c;
    }
    .lib-card-tag-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
    }
    .lib-card-chords {
      display: flex;
      flex-wrap: wrap;
      gap: 0 16px;
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 700;
      font-size: 34px;
      line-height: 1.1;
      letter-spacing: 0.01em;
    }
    .lib-card-footer {
      margin-top: auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding-top: 12px;
      box-shadow: inset 0 1px 0 #eeebe5;
      font-size: 12px;
      color: #7a7770;
    }
    .lib-card--loaded .lib-card-footer {
      box-shadow: inset 0 1px 0 #333;
      color: #a9a59c;
    }
    .lib-card-action {
      font-weight: 500;
      color: #151515;
    }
    .lib-card--loaded .lib-card-action {
      color: #f3f1ec;
    }

    .toast {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 0 16px calc(16px + env(safe-area-inset-bottom));
      display: flex;
      justify-content: center;
      z-index: 10;
      pointer-events: none;
    }
    .toast-inner {
      pointer-events: auto;
      width: 100%;
      max-width: 680px;
      box-sizing: border-box;
      background: #151515;
      color: #f3f1ec;
      border-radius: 18px;
      padding: 14px 14px 14px 22px;
      display: flex;
      align-items: center;
      gap: 12px 16px;
      flex-wrap: wrap;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
    }
    .toast-info {
      flex: 1 1 220px;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .toast-label {
      font-size: 12px;
      color: #a9a59c;
    }
    .toast-chords {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 700;
      font-size: 24px;
      line-height: 1.15;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .toast-actions {
      display: flex;
      gap: 8px;
      flex: none;
    }
    .toast-dismiss {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 0;
      background: transparent;
      box-shadow: inset 0 0 0 1.5px #3a3a3a;
      color: #f3f1ec;
      cursor: pointer;
      font-size: 18px;
    }
    .toast-go {
      height: 48px;
      padding: 0 22px;
      border-radius: 999px;
      background: #f3f1ec;
      color: #151515;
      text-decoration: none;
      display: flex;
      align-items: center;
      font-size: 13px;
      font-weight: 500;
      white-space: nowrap;
    }
  `}};Q([N()],$.prototype,`text`,void 0),Q([N()],$.prototype,`zoneIndex`,void 0),Q([N()],$.prototype,`overrides`,void 0),Q([N()],$.prototype,`bpm`,void 0),Q([N()],$.prototype,`bars`,void 0),Q([N()],$.prototype,`colorLean`,void 0),Q([N()],$.prototype,`sound`,void 0),Q([N()],$.prototype,`sel`,void 0),Q([N()],$.prototype,`playing`,void 0),Q([N()],$.prototype,`focusIndex`,void 0),Q([N()],$.prototype,`more`,void 0),Q([N()],$.prototype,`route`,void 0),Q([N()],$.prototype,`width`,void 0),Q([N()],$.prototype,`libraryKeyIndex`,void 0),Q([N()],$.prototype,`libraryFamily`,void 0),Q([N()],$.prototype,`libraryQuery`,void 0),Q([N()],$.prototype,`libraryLoaded`,void 0),$=Q([je(`anchord-app`)],$);