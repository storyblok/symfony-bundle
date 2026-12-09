/*!
 * Built from assets/live-preview/index.js of storyblok/symfony-bundle with "npm run build".
 * Do not edit. Contains:
 * - @storyblok/live-preview@0.12.0 (MIT)
 * - @storyblok/preview-bridge@2.12.1 (FSL-1.1-MIT)
 * - morphdom@2.7.8 (MIT)
 */
var li=Object.defineProperty;var v=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var si=(i,e)=>{for(var t in e)li(i,t,{get:e[t],enumerable:!0})};var Se,H,xe=v(()=>{Se={FIELD_OVERLAY:"storyblok__field-overlay"},H="data-blok-empty-required"});var Ii,ct,ut,ht=v(()=>{Ii=i=>i.right>i.left&&i.bottom>i.top,ct=(i,e)=>i.right>e.left&&i.left<e.right&&i.bottom>e.top&&i.top<e.bottom,ut=({field:i,blockMenu:e,editingBarHeight:t,editingBarWidth:n})=>{let o={left:i.left,right:i.right,top:i.top-5-t,bottom:i.top-5},l={left:i.left,right:i.right,top:i.bottom+5,bottom:i.bottom+5+t},s=o.top<0,c=s?l:o;if(e&&Ii(e)&&ct(e,c)){let r=e.right+5-i.left;if(r+n<=i.right-i.left){let p=(e.top+e.bottom)/2,f=s?p-t/2-i.bottom:i.top-t/2-p;return{isBelowField:s,leftOverride:r,gapFromField:Math.max(f,5)}}if((!s||o.top>=0)&&(s=!s,ct(e,s?l:o)))return{isBelowField:s,leftOverride:null,gapFromField:s?e.bottom+5-i.bottom:i.top-e.top+5}}return{isBelowField:s,leftOverride:null,gapFromField:5}}});var Li,q,S,ft,le,Me,se=v(()=>{Li=i=>!!i&&i.nodeType===Node.ELEMENT_NODE,q=(i,e)=>{let t=i;for(;Li(t);){if(t.hasAttribute(e))return t;t=t.parentNode}return null},S=i=>{let e=q(i,"data-blok-c");if(!e)return null;let t=e.getAttribute("data-blok-c");return t===null?null:JSON.parse(t)},ft=(i,e)=>i?.contains(e)??!1,le=i=>document.querySelector(`[data-blok-uid="${i}"]`),Me=i=>{let e=i.getBoundingClientRect();return e.top<0&&e.top+e.height>=0||e.top>=0&&e.top<=(window.innerHeight||document.documentElement.clientHeight)}});var x,re,mt,ae=v(()=>{x="data-blok-f",re="data-blok-c",mt=({storyId:i,blokUid:e,field:t})=>`${i}:${e}:${t}`});var Ti,Ni,Ri,Y,Ie,Le,de,ce=v(()=>{Ti=["text","textarea"],Ni=["number","boolean","datetime","option","multilink"],Ri=["asset"],Y=i=>Ti.includes(i),Ie=i=>Ni.includes(i),Le=i=>Ri.includes(i),de=i=>Y(i)||Ie(i)||Le(i)});var pt,Di,Te,$i,bt,Pi,Vi,vt,yt=v(()=>{se();ae();ce();pt="img, picture, svg, video, audio, iframe, canvas, object, embed, input, textarea, select",Di="img, picture, svg, video, audio, iframe",Te=["src","srcset","data","href"],$i=i=>{let e=i.trim();return e!==""&&!/^\/m(\/|$)/.test(e)},bt=i=>!i.matches(Di)||i.childElementCount>0||Te.some(e=>$i(i.getAttribute(e)??"")),Pi=(i,e)=>e==="asset"&&getComputedStyle(i).backgroundImage.includes("url("),Vi=(i,e)=>(i.matches(pt)?!bt(i):(i.textContent??"").trim().length===0&&!Array.from(i.querySelectorAll(pt)).some(bt))&&!Pi(i,e),vt=(i,e)=>{if(!e)return[];let t;try{t=S(i)}catch{return[]}let n=t&&e[t.name];return n?Array.from(i.querySelectorAll(`[${x}]`)).filter(o=>{if(q(o.parentElement,re)!==i)return!1;let l=o.getAttribute(x),s=l===null?void 0:n[l];return s!==void 0&&de(s.type)&&Vi(o,s.type)}):[]}});var D,Ne,Re=v(()=>{D=(i,e,t)=>typeof i!="string"?"":i.toString().replace(/([A-Z])/g," $1").trim().toLowerCase().replace(/[_-]/g," ").replace(/(?:^|\s)\S/g,function(n,o){return n.toUpperCase()}),Ne=i=>i.display_name?i.display_name:D(i.name)});var De,gt=v(()=>{se();ae();De=i=>{if(!(i instanceof Element))return null;let e=i.closest(`[${x}], [${re}]`);if(!e)return null;let t=e.getAttribute(x);if(!t)return null;let n;try{n=S(e)}catch{return null}return!n||!n.id||!n.uid?null:{element:e,blok:n,field:t,key:mt({storyId:n.id,blokUid:n.uid,field:t})}}});var Ui,zi,I,Hi,ue,Et=v(()=>{Re();xe();gt();ce();Ui=Object.defineProperty,zi=(i,e,t)=>e in i?Ui(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t,I=(i,e,t)=>zi(i,typeof e!="symbol"?e+"":e,t),Hi=(i,e)=>{let{firstChild:t}=i;i.childNodes.length===1&&t?.nodeType===Node.TEXT_NODE?t.nodeValue=e:i.textContent=e},ue=class{constructor(e){I(this,"resolvedField"),I(this,"fieldSchemas"),I(this,"parentFieldEditable"),I(this,"fieldValue"),I(this,"_originalChildNodes"),I(this,"onCommitCb"),I(this,"_boundFieldValueChange"),this.resolvedField=null,this.fieldSchemas=null,this.parentFieldEditable=null,this.onCommitCb=e,this.fieldValue=void 0,this._originalChildNodes=null,this.parentFieldEditable=null,this._boundFieldValueChange=null}resetResolvedField(){this.resolvedField=null}onResolvedField(e){this.resolvedField=e}onFieldSchemas(e){this.fieldSchemas=e}onParentFieldEditable(e,t){this.parentFieldEditable={uid:e,value:t}}onEditedBlokParentFieldEditable(e,t){var n;((n=this.resolvedField)==null?void 0:n.blok.uid)===e&&t!==void 0&&this.onParentFieldEditable(e,t)}isParentEditable(){var e;let t=this.parentFieldEditable;return!t||t.uid!==((e=this.resolvedField)==null?void 0:e.blok.uid)?!0:t.value!==!1}onClick(e){this.resolvedField=De(e)}getResolvedFieldSchema(){var e;if(!this.fieldSchemas||!this.resolvedField)return;let{field:t,blok:n}=this.resolvedField;return(e=this.fieldSchemas[n.name])==null?void 0:e[t]}onEditedBlok(e){if(!this.fieldSchemas||!Object.keys(this.fieldSchemas).length||!this.resolvedField||!this.resolvedField.field||!this.resolvedField.blok.uid)return!1;let{blok:t}=this.resolvedField,{blok:n}=e,o=this.getResolvedFieldSchema();return n.uid!==t.uid||n.id!==t.id||!o||!de(o.type)?!1:o.editable?"editable":"readonly"}onFieldValueChange(e){let t=e.target;(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement)&&(this.fieldValue=t.value)}activateTextEditing(){var e;if(!this.resolvedField)return null;let{element:t}=this.resolvedField,n=this.getResolvedFieldSchema(),o=n?.type==="text",l=n?.type==="textarea";if(o||l){this.fieldValue=void 0;let s=((e=t.textContent)==null?void 0:e.trim())??"",c=getComputedStyle(t),r=document.createElement("textarea");r.rows=1,r.addEventListener("input",()=>{r.style.height="auto",r.style.height=`${r.scrollHeight}px`}),r.setAttribute("class",`${Se.FIELD_OVERLAY}-input`),r.value=s,n.required&&(r.placeholder=`${D(this.resolvedField.field)} *`),r.style.fontFamily=c.fontFamily,r.style.fontSize=c.fontSize,r.style.fontWeight=c.fontWeight,r.style.color="#1b2432",r.style.lineHeight=c.lineHeight,r.style.letterSpacing=c.letterSpacing,r.style.textAlign=c.textAlign,r.style.width="100%",r.style.whiteSpace="pre-wrap",r.style.overflowWrap="break-word",r.style.overflowY="auto",o&&(r.addEventListener("keydown",f=>{f.key==="Enter"&&(f.isComposing||Reflect.get(f,"keyCode")===229||f.preventDefault())}),r.addEventListener("input",()=>{let f=r.value.replace(/[\r\n]/g,"");f!==r.value&&(r.value=f)})),this._boundFieldValueChange=this.onFieldValueChange.bind(this),r.addEventListener("change",this._boundFieldValueChange),r.addEventListener("input",this._boundFieldValueChange);let p=Array.from(t.childNodes);return this._originalChildNodes=p,t.removeAttribute(H),t.textContent="",t.appendChild(r),r.style.height="auto",r.style.height=`${r.scrollHeight}px`,r.focus(),r}return null}markRequiredEmptyField(e){var t,n;let o=De(e),l=o&&((n=(t=this.fieldSchemas)==null?void 0:t[o.blok.name])==null?void 0:n[o.field]);return!o||!(l!=null&&l.required)?null:Y(l.type)?(e.setAttribute(H,`${D(o.field)} *`),"placeholder"):"outline"}removeEditElement(){if(!this.resolvedField)return;let{element:e}=this.resolvedField,t=e.querySelector("textarea");if(!t)return;let n=this.fieldValue;t.remove(),e.append(...this._originalChildNodes??[]),n!==void 0&&(Hi(e,n),e.classList.toggle(`${Se.FIELD_OVERLAY}-line-breaks`,n.includes(`
`)),this.onCommitCb(n)),this._originalChildNodes=null,this.fieldValue=void 0}cancelFieldEdit(){if(this._boundFieldValueChange&&this.resolvedField){let e=this.resolvedField.element.querySelector("input, textarea");e?.removeEventListener("change",this._boundFieldValueChange),e?.removeEventListener("input",this._boundFieldValueChange)}this.fieldValue=void 0,this.removeEditElement()}destroy(){this.removeEditElement(),this.resolvedField=null,this.fieldSchemas=null,this.parentFieldEditable=null,this.onCommitCb=()=>{},this.fieldValue=void 0}}});var qi,kt,_t=v(()=>{qi=i=>{let e={};try{let t=i.replace(/\\/g,"");e=JSON.parse(t)}catch{console.error("Error parsing json",i)}return e},kt=i=>{let e=[],t=()=>NodeFilter.FILTER_ACCEPT,n=document.createNodeIterator(i,NodeFilter.SHOW_COMMENT,t),o;for(;o=n.nextNode();)if(o.nodeValue&&o.nodeValue.indexOf("#storyblok#")>-1){let l=o.nodeValue.replace("#storyblok#",""),s=o,c=s.nextElementSibling||s.nextSibling,r=qi(l);r&&e.push({options:r,el:c})}return e}});var $e,Ot=v(()=>{$e=i=>{let e="";return location.search.substr(1).split("&").forEach(t=>{let n=t.split("=");n[0]===i&&(e=decodeURIComponent(n[1]))}),e}});var he,At=v(()=>{he=i=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox",i.viewBox),e.setAttribute("class",i.svgClass);let t=document.createElementNS(e.namespaceURI,"path");return t.setAttribute("d",i.path),t.setAttribute("fill",i.pathFill),t.setAttribute("transform",i.pathTransform?i.pathTransform:"translate(0 0)"),e.appendChild(t),e}});var Yi,Wi,d,ji,Ki,Ft,Bt,a,Pe,Gi,Ct,wt,Ji,Xi,fe,me,pe,St=v(()=>{xe();ht();yt();ce();Et();se();_t();Ot();Re();At();Yi=Object.defineProperty,Wi=(i,e,t)=>e in i?Yi(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t,d=(i,e,t)=>Wi(i,typeof e!="symbol"?e+"":e,t),ji=i=>i,Ki=ji,Ft=Ki`
  @keyframes smoke {
    from {
      background-color: rgba(89, 197, 198, 0);
    }
    to {
      background-color: rgba(89, 197, 198, 0.5);
    }
  }

  .storyblok--outlined .storyblok__outline,
  .storyblok--outlined [data-blok-c] {
    outline: 1px dashed rgba(182, 186, 191, 0.5);
  }

  .storyblok--outlined .storyblok__outline[data-blok-focused='true'],
  .storyblok--outlined [data-blok-c][data-blok-focused='true'] {
    outline: 0;
  }

  .storyblok__hint {
    box-sizing: border-box;
    outline: 1px solid #05807f;
    pointer-events: none;
    position: absolute;
    transition: opacity 0.2s ease;
    z-index: 16777272;
  }

  .storyblok__highlight {
    background: rgba(89, 197, 198, 0.2);
    outline: 1px solid #05807f;
    pointer-events: none;
    position: absolute;
    transition: opacity 0.2s ease;
    z-index: 16777270;
  }

  .storyblok__overlay {
    box-shadow: 0 0 8px 2px rgba(34, 42, 69, 0.07);
    box-sizing: border-box;
    outline: 1px solid #05807f;
    pointer-events: none;
    position: absolute;
    z-index: 16777273;
  }

  .storyblok__field-overlay {
    border: 1px solid var(--border-brand_primary, #05807f);
    box-sizing: border-box;
    pointer-events: none;
    position: absolute;
    z-index: 16777274;
  }

  .storyblok__field-overlay-input {
    background: #c1ddfb;
    color: #1b2432;
    border: none;
    box-sizing: border-box;
    display: block;
    height: 100%;
    margin: 0;
    outline: none;
    padding: 0;
    resize: none;
    width: 100%;
  }

  .storyblok__field-overlay-input::placeholder {
    color: #c0392b;
    opacity: 1;
  }

  .storyblok__field-overlay-line-breaks {
    white-space: pre-line;
  }

  /* placeEditingBar widens the gap while the bar sits beside the block
     menu. The fallback repeats editingBarGap rather than reading it: the
     \`css\` tag is an identity function, so interpolated values are dropped. */
  /* Anchored on its bottom edge and no wider than the field, so when the name
     and the controls do not fit on one line the name moves up and the controls
     wrap below it. The 5px gap is the same between them and clear of the edge. */
  .storyblok__field-overlay-bar {
    bottom: calc(100% + var(--storyblok-editing-bar-gap, 5px));
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    left: -1px;
    min-width: 150px;
    max-width: calc(100% - 5px);
    overflow: hidden;
    position: absolute;
  }

  .storyblok__field-overlay--bottom .storyblok__field-overlay-bar {
    bottom: auto;
    top: calc(100% + var(--storyblok-editing-bar-gap, 5px));
  }

  .storyblok__field-overlay-label {
    align-items: center;
    background: var(--accent-background-green_cyan, #d7f4e3);
    border-radius: var(--radius-sm, 6px);
    color: var(--accent-content-green_cyan, #13523b);
    display: flex;
    font-family:
      -apple-system, blinkmacsystemfont, 'Segoe UI', roboto, helvetica, arial,
      sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    gap: 5px;
    letter-spacing: 0;
    line-height: 140%;
    opacity: 1;
    padding: 2px 6px;
    text-transform: capitalize;
    white-space: nowrap;
  }

  .storyblok__field-overlay-icon::before {
    content: attr(data-letter);
  }

  .storyblok__field-overlay-icon {
    align-items: center;
    border: 1.5px solid currentcolor;
    border-radius: 4px;
    box-sizing: border-box;
    flex-shrink: 0;
    font-size: 11px;
    font-weight: 600;
    height: 16px;
    justify-content: center;
    line-height: 1;
    width: 16px;
  }

  .storyblok__field-overlay-icon-image {
    display: none;
  }

  .storyblok__field-overlay-icon--image {
    border: none;
  }

  .storyblok__field-overlay-icon--image .storyblok__field-overlay-icon-image {
    display: block;
  }

  .storyblok__field-overlay-edit {
    align-items: center;
    background: #f7f8fa;
    border: 1px solid #dfe3e8;
    border-radius: var(--radius-sm, 6px);
    color: inherit;
    cursor: pointer;
    display: none;
    font-family:
      -apple-system, blinkmacsystemfont, 'Segoe UI', roboto, helvetica, arial,
      sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    padding: 2px 8px;
    pointer-events: auto;
    white-space: nowrap;
  }

  .storyblok__field-overlay-edit:disabled {
    cursor: not-allowed;
    opacity: 0.4;
  }

  .storyblok__field-overlay-actions {
    display: none;
    gap: 5px;
  }

  .storyblok__field-overlay-action {
    align-items: center;
    background: #f7f8fa;
    border: 1px solid #dfe3e8;
    border-radius: var(--radius-sm, 6px);
    box-sizing: border-box;
    color: #1b2432;
    cursor: pointer;
    display: flex;
    height: 24px;
    justify-content: center;
    margin: 0;
    padding: 0;
    pointer-events: auto;
    width: 24px;
  }

  .storyblok__field-overlay-action-icon {
    display: block;
    flex-shrink: 0;
  }

  .storyblok__field-overlay-action:disabled {
    cursor: not-allowed;
    opacity: 0.4;
  }

  /* Draws the placeholder. See markRequiredEmptyField in inline/InlineEditing.ts. */
  [data-blok-empty-required]::after {
    content: attr(data-blok-empty-required);
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
    min-height: 35px;
    min-width: 150px;
    margin: 4px;
    padding: 0 2px;
    color: #c0392b;
    border: 1px solid rgba(255, 167, 167, 0.7);
    background: rgba(255, 255, 255, 0.01);
    box-shadow: 0 0 0 4px rgba(255, 114, 114, 0.3) inset;
  }

  .storyblok__overlay-menu {
    background-color: #05807f;
    border-radius: 5px;
    display: inline-flex;
    font-family:
      -apple-system, blinkmacsystemfont, 'Segoe UI', roboto, helvetica, arial,
      sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
    height: 30px;
    left: -1px;
    pointer-events: auto;
    position: absolute;
    top: -40px;
  }

  .storyblok__overlay-menu--simple .storyblok__overlay-menu-btn {
    border-bottom-right-radius: 5px;
    border-top-right-radius: 5px;
  }

  .storyblok__overlay-menu-label {
    color: #fff;
    font-size: 14px;
    line-height: 30px;
    margin-right: 20px;
    max-width: 200px;
    overflow-x: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .storyblok__overlay-menu-label:first-child {
    margin-left: 20px;
  }

  .storyblok__overlay-menu-btn {
    align-items: center;
    background-color: transparent;
    border: 0;
    display: flex;
    justify-content: center;
    outline: none;
    padding: 0;
  }

  .storyblok__overlay-menu-btn:hover {
    background-color: #0d5454;
  }

  .storyblok__overlay-menu-btn-action {
    border-bottom-right-radius: 5px;
    border-left: 1px solid #fff;
    border-top-right-radius: 5px;
    height: inherit;
    margin: auto;
    margin-right: 0;
  }

  /* An empty field collapses to nothing, so give it a box to be clicked in. */
  .storyblok__field-overlay-empty-field,
  .storyblok__field-overlay-required-empty-field {
    opacity: var(--level-none, 1);
    background: rgba(255, 255, 255, 0.01);
    box-sizing: border-box;
    min-height: 35px;
    min-width: 150px;
    margin: 4px;
  }

  .storyblok__field-overlay-empty-field {
    border: 1px solid rgba(255, 255, 255, 0.7);
    box-shadow: 0 0 0 4px rgba(164, 164, 164, 0.3) inset;
  }

  /* An <img> cannot carry the placeholder, so it is outlined instead. */
  .storyblok__field-overlay-required-empty-field {
    border: 1px solid rgba(255, 167, 167, 0.7);
    box-shadow: 0 0 0 4px rgba(255, 114, 114, 0.3) inset;
  }

  .storyblok__overlay-menu-btn-parent {
    border-bottom-left-radius: 5px;
    border-top-left-radius: 5px;
    cursor: pointer;
    margin: 0;
    width: auto;
  }

  .storyblok__overlay-menu-svg {
    box-sizing: border-box;
    cursor: pointer;
    height: 24px;
    margin: 0 3px;
    width: 24px;
  }

  .storyblok__overlay--bottom .storyblok__overlay-menu {
    bottom: -40px;
    top: auto;
  }

  .storyblok__overlay--clicked {
    animation-duration: 0.2s;
    animation-iteration-count: 1;
    animation-name: smoke;
  }

  .storyblok__actions-menu,
  .storyblok__breadcrumbs-menu {
    background-color: #fff;
    border: 1px solid #dfe3e8;
    border-radius: 5px;
    box-shadow: 0 2px 17px 3px rgba(34, 42, 69, 0.07);
    box-sizing: content-box;
    display: none;
    height: fit-content;
    min-width: 156px;
    overflow: hidden;
    padding: 11px 0;
    position: absolute;
    top: 25px;
    z-index: 2;
  }

  .storyblok__actions-menu hr,
  .storyblok__breadcrumbs-menu hr {
    background-color: #dfe3e8;
    border: 0;
    height: 1px;
    margin: 11px 0 11px 20px;
  }

  .storyblok__actions-menu__menu-item,
  .storyblok__breadcrumbs-menu__menu-item {
    align-items: center;
    appearance: none;
    background: #fff;
    border: 0;
    color: #1b243f;
    cursor: pointer;
    display: flex;
    font-family:
      -apple-system, blinkmacsystemfont, 'Segoe UI', roboto, helvetica, arial,
      sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
    font-size: 14px;
    padding: 8px 20px;
    text-align: left;
    width: 100%;
  }

  .storyblok__actions-menu__menu-item--delete,
  .storyblok__breadcrumbs-menu__menu-item--delete {
    color: #c11c14;
    margin-bottom: 0;
  }

  .storyblok__actions-menu__menu-item--selected,
  .storyblok__breadcrumbs-menu__menu-item--selected {
    color: #05807f;
    cursor: default;
    margin-bottom: 0;
  }

  .storyblok__actions-menu__menu-item--selected:hover,
  .storyblok__breadcrumbs-menu__menu-item--selected:hover {
    background: transparent;
  }

  .storyblok__actions-menu__menu-item:hover,
  .storyblok__breadcrumbs-menu__menu-item:hover {
    background: #eff1f3;
  }

  .storyblok__actions-menu__menu-item:focus,
  .storyblok__breadcrumbs-menu__menu-item:focus {
    outline: none;
  }

  .storyblok__actions-menu {
    left: calc(100% - 20px);
  }

  .storyblok__breadcrumbs-menu {
    left: -10px;
  }
`,Bt={readOnlyParent:"Your role can only view the block this field is in",notEditable:"You don't have permission to edit this field"},a={OUTLINE:"storyblok--outlined",STYLESHEET:"storyblok-bridge-stylesheet",HINT:"storyblok__hint",HIGHLIGHTER:"storyblok__highlight",OVERLAY:"storyblok__overlay",COMPONENT_BASE:"storyblok__overlay-menu",ACTIONS_MENU:"storyblok__actions-menu",BREADCRUMBS_MENU:"storyblok__breadcrumbs-menu",FIELD_OVERLAY:"storyblok__field-overlay"},Pe=[{command:"replace",label:"Replace asset",iconPath:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8 M21 3v5h-5 M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16 M8 16H3v5",opensDialog:!0,needsAsset:!1},{command:"edit",label:"Edit asset",iconPath:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",opensDialog:!0,needsAsset:!0},{command:"delete",label:"Delete asset",iconPath:"M10 11v6 M14 11v6 M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6 M3 6h18 M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",opensDialog:!1,needsAsset:!0}],Gi="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M7 9a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21",Ct=(i,e)=>{let t=he({viewBox:"0 0 24 24",svgClass:e,path:i,pathFill:"none"});t.setAttribute("width","16"),t.setAttribute("height","16"),t.setAttribute("aria-hidden","true");let n=t.querySelector("path");return n&&(n.setAttribute("stroke","currentColor"),n.setAttribute("stroke-width","2"),n.setAttribute("stroke-linecap","round"),n.setAttribute("stroke-linejoin","round")),t},wt=(i,e)=>{let t=document.createElement("button");return t.setAttribute("class",`${a.FIELD_OVERLAY}-action`),t.setAttribute("aria-label",i),t.setAttribute("title",i),t.appendChild(Ct(e,`${a.FIELD_OVERLAY}-action-icon`)),t},Ji="Open field settings",Xi="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915 M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0",fe=0,me=new WeakMap,pe=class{constructor(e){d(this,"appVersion"),d(this,"inEditor"),d(this,"initialized"),d(this,"currentUid"),d(this,"storyId"),d(this,"componentNames"),d(this,"outlineOnMoveInterval"),d(this,"calcInterval"),d(this,"canAddBlocks"),d(this,"canMoveForward"),d(this,"canMoveBackward"),d(this,"canDeleteBlocks"),d(this,"navigationBreadcrumbs"),d(this,"focusState"),d(this,"actionsEnabled"),d(this,"hinter"),d(this,"highlighter"),d(this,"overlay"),d(this,"componentBase"),d(this,"componentLabel"),d(this,"breadcrumbsButtonMenu"),d(this,"breadcrumbsMenu"),d(this,"actionsMenu"),d(this,"actionsMenuButton"),d(this,"actionsMenuItems"),d(this,"events"),d(this,"_emptyFieldElements"),d(this,"_emptyFieldRafId"),d(this,"_emptyFieldObserver"),d(this,"_blockFocused"),d(this,"_decoratedElements"),d(this,"_onMessage"),d(this,"_onMouseMove"),d(this,"_onWindowClick"),d(this,"_onWindowClickCapture"),d(this,"config"),d(this,"currentBlock"),d(this,"currentBlockIndex"),d(this,"inlineEditing"),d(this,"fieldOverlay"),d(this,"fieldOverlayLabel"),d(this,"fieldOverlayEditBtn"),d(this,"fieldOverlayActions"),d(this,"fieldOverlaySettingsBtn"),d(this,"_fieldOverlayIcon"),d(this,"_fieldOverlayText"),d(this,"_boundEditBtnClick"),d(this,"_boundSettingsBtnClick"),d(this,"_boundFieldActionClick"),d(this,"_onWindowDblClick"),d(this,"_isEditing"),d(this,"_fieldOverlayRafId"),d(this,"_fieldEditorField"),d(this,"_onFieldEditorViewportChange"),d(this,"_fieldEditorRafId"),this.appVersion="v1",this.inEditor=!0,this.initialized=!1,this._isEditing=!1,this._fieldOverlayRafId=null,this._fieldEditorField=null,this._onFieldEditorViewportChange=null,this._fieldEditorRafId=null,this.currentUid=null,this.currentBlock=null,this.currentBlockIndex=0,this.storyId="",this.componentNames={},this.outlineOnMoveInterval=null,this.calcInterval=null,this.canAddBlocks=!1,this.canMoveForward=!1,this.canMoveBackward=!1,this.canDeleteBlocks=!1,this.navigationBreadcrumbs=[],this.focusState=!1,this.actionsEnabled=!1,this.hinter=null,this.highlighter=null,this.overlay=null,this.componentBase=null,this.componentLabel=null,this.breadcrumbsButtonMenu=null,this.breadcrumbsMenu=null,this.actionsMenu=null,this.actionsMenuButton=null,this.actionsMenuItems=null,this.fieldOverlay=null,this.fieldOverlayLabel=null,this.fieldOverlayEditBtn=null,this.fieldOverlayActions=null,this.fieldOverlaySettingsBtn=null,this._fieldOverlayIcon=null,this._fieldOverlayText=null,this._boundEditBtnClick=null,this._boundSettingsBtnClick=null,this._boundFieldActionClick=null,this._decoratedElements=[],this._emptyFieldElements=[],this._emptyFieldRafId=null,this._emptyFieldObserver=null,this._blockFocused=!1,this._onMessage=null,this._onMouseMove=null,this._onWindowClick=null,this._onWindowClickCapture=null,this._onWindowDblClick=null,this.inlineEditing=new ue(this.onCommit.bind(this)),this.events={input:[],change:[],published:[],unpublished:[],enterEditmode:[],enterComponent:[],hoverComponent:[],highlightComponent:[],customEvent:[],pingBack:[],editedBlok:[],deselectBlok:[],addedBlock:[],movedBlock:[],duplicatedBlock:[],fieldEditorClosed:[],fieldSchemasUpdated:[]};let t={customParent:null,resolveRelations:null,resolveLinks:null,preventClicks:!1,initOnlyOnce:!0,fallbackLang:null};this.config={...t,...e},this.init()}get isInIframe(){return window.top!==window.self}get csProtocol(){let e=location.protocol.replace(":","");return e!=="http"&&e!=="https"&&(e="https"),e}get targetOrigin(){return this.config.customParent?this.config.customParent:$e("_storyblok_env")==="stage"?`${this.csProtocol}://app-beta.storyblok.com`:`${this.csProtocol}://app.storyblok.com`}get lastBreadcrumbItem(){return this.navigationBreadcrumbs[this.navigationBreadcrumbs.length-1]||{}}isInEditor(){return this.inEditor}init(){if(document.body===null){console.error("Body tag not found. Please install the Storyblok bridge script inside the body tag");return}this.config.initOnlyOnce&&document.querySelectorAll(`.${a.HINT}`).length>0||this.isInIframe&&(this.resetAllEvents(),this.addMessageListener(),this.outlineOnMove(),this.buildBridgeStyles(),this.on("enterEditmode",this.enterEditmode),this.on("fieldSchemasUpdated",this.handleFieldSchemasUpdated),this.sendDataToEditor({action:"initialized",config:this.config}),this.initialized=!0,fe+=1)}sendDataToEditor(e){window.parent.postMessage(e,this.targetOrigin)}buildBridgeStyles(){document.getElementById(a.STYLESHEET)?(this.hinter=document.querySelector(`.${a.HINT}`),this.highlighter=document.querySelector(`.${a.HIGHLIGHTER}`),this.overlay=document.querySelector(`.${a.OVERLAY}`),this.componentBase=document.querySelector(`.${a.COMPONENT_BASE}`),this.breadcrumbsButtonMenu=document.querySelector(`.${a.COMPONENT_BASE}-btn-parent`),this.breadcrumbsMenu=document.querySelector(`.${a.BREADCRUMBS_MENU}`),this.actionsMenuButton=document.querySelector(`.${a.COMPONENT_BASE}-btn-action`),this.actionsMenu=document.querySelector(`.${a.ACTIONS_MENU}`),this.componentLabel=document.querySelector(`.${a.COMPONENT_BASE} > .${a.COMPONENT_BASE}-label`),this.createActionsMenuItems()):(this.createBridgeStylesheet(),this.createHinter(),this.createHighlighter(),this.createOverlay(),this.createComponentContext())}createBridgeStylesheet(){let e=document.createElement("style");e.setAttribute("type","text/css"),e.id=a.STYLESHEET,"textContent"in e?e.textContent=Ft:e.styleSheet.cssText=Ft,document.getElementsByTagName("head")[0].appendChild(e)}createHinter(){this.hinter=document.createElement("div"),this.hinter.className=a.HINT,this.hideElement(this.hinter),document.body.appendChild(this.hinter)}createHighlighter(){this.highlighter=document.createElement("div"),this.highlighter.style.opacity=0,this.hideElement(this.highlighter),document.body.appendChild(this.highlighter)}createOverlay(){this.overlay=document.createElement("div"),this.overlay.setAttribute("class",a.OVERLAY),this.overlay.setAttribute("id",a.OVERLAY),this.hideElement(this.overlay),document.body.appendChild(this.overlay)}createFieldOverlay(){this.fieldOverlay=document.createElement("div"),this.fieldOverlay.setAttribute("class",a.FIELD_OVERLAY),this.fieldOverlay.setAttribute("id",a.FIELD_OVERLAY),this.fieldOverlayLabel=document.createElement("span"),this.fieldOverlayLabel.setAttribute("class",`${a.FIELD_OVERLAY}-label`),this._fieldOverlayIcon=document.createElement("span"),this._fieldOverlayIcon.setAttribute("class",`${a.FIELD_OVERLAY}-icon`),this._fieldOverlayIcon.setAttribute("aria-hidden","true"),this._fieldOverlayIcon.style.display="none",this._fieldOverlayIcon.appendChild(Ct(Gi,`${a.FIELD_OVERLAY}-icon-image`)),this.fieldOverlayLabel.appendChild(this._fieldOverlayIcon),this._fieldOverlayText=document.createTextNode(""),this.fieldOverlayLabel.appendChild(this._fieldOverlayText),this.fieldOverlayEditBtn=document.createElement("button"),this.fieldOverlayEditBtn.setAttribute("class",`${a.FIELD_OVERLAY}-edit`),this.fieldOverlayEditBtn.textContent="Edit",this._boundEditBtnClick=this.onFieldOverlayEditBtnClick.bind(this),this.fieldOverlayEditBtn.addEventListener("click",this._boundEditBtnClick),this.fieldOverlayActions=document.createElement("div"),this.fieldOverlayActions.setAttribute("class",`${a.FIELD_OVERLAY}-actions`);for(let{command:t,label:n,iconPath:o,opensDialog:l}of Pe){let s=wt(n,o);s.setAttribute("data-command",t),l&&s.setAttribute("aria-haspopup","dialog"),this.fieldOverlayActions.appendChild(s)}this._listenForFieldActions(),this.fieldOverlaySettingsBtn=wt(Ji,Xi),this.fieldOverlaySettingsBtn.classList.add(`${a.FIELD_OVERLAY}-settings`),this._boundSettingsBtnClick=this.onFieldOverlaySettingsBtnClick.bind(this),this.fieldOverlaySettingsBtn.addEventListener("click",this._boundSettingsBtnClick);let e=document.createElement("div");e.setAttribute("class",`${a.FIELD_OVERLAY}-bar`),e.appendChild(this.fieldOverlayLabel),e.appendChild(this.fieldOverlayEditBtn),e.appendChild(this.fieldOverlayActions),e.appendChild(this.fieldOverlaySettingsBtn),this.fieldOverlay.appendChild(e),this.hideElement(this.fieldOverlay),document.body.appendChild(this.fieldOverlay)}setFieldOverlayControlsVisibility(e){let t=this.inlineEditing.getResolvedFieldSchema(),n=e&&this._isActionField(t);this.fieldOverlayEditBtn&&(this.fieldOverlayEditBtn.style.display=e&&!n?"flex":"none"),this.fieldOverlayActions&&(this.fieldOverlayActions.style.display=n?"flex":"none"),this.fieldOverlaySettingsBtn&&(this.fieldOverlaySettingsBtn.style.display=e&&t!=null&&t.configurable?"flex":"none"),this._updateFieldActionButtons(),e&&(this._updateFieldOverlayIcon(),this.positionEditingBar())}_updateFieldOverlayIcon(){var e;if(!this._fieldOverlayIcon)return;let t=(e=this.inlineEditing.getResolvedFieldSchema())==null?void 0:e.type,n=t==="asset",o=t&&!n?t.charAt(0).toUpperCase():"";this._fieldOverlayIcon.setAttribute("data-letter",o),this._fieldOverlayIcon.classList.toggle(`${a.FIELD_OVERLAY}-icon--image`,n),this._fieldOverlayIcon.style.display=o||n?"flex":"none"}_updateFieldActionButtons(){var e;let t=(e=this.inlineEditing.resolvedField)==null?void 0:e.element,n=this._emptyFieldElements.some(({el:o})=>o===t);Pe.forEach(({command:o,needsAsset:l})=>{var s;let c=(s=this.fieldOverlayActions)==null?void 0:s.querySelector(`[data-command="${o}"]`);c&&(c.style.display=l&&n?"none":"")})}_setFieldOverlayControlsDisabled(e,t=null){var n;let o=e?t:null;this.fieldOverlayEditBtn&&(this.fieldOverlayEditBtn.disabled=e,o?this.fieldOverlayEditBtn.setAttribute("title",o):this.fieldOverlayEditBtn.removeAttribute("title")),(n=this.fieldOverlayActions)==null||n.querySelectorAll("button").forEach(l=>{l.disabled=e,l.setAttribute("title",o??l.getAttribute("aria-label")??"")})}_listenForFieldActions(){let e=this.fieldOverlayActions;if(!e)return;let t=me.get(e)??[],n=t[t.length-1];n!=null&&n._boundFieldActionClick&&e.removeEventListener("click",n._boundFieldActionClick),this._boundFieldActionClick=this.onFieldOverlayActionClick.bind(this),e.addEventListener("click",this._boundFieldActionClick),me.set(e,[...t.filter(o=>o!==this),this])}_stopListeningForFieldActions(){let e=this.fieldOverlayActions;if(e){let t=me.get(e)??[],n=t[t.length-1]===this;this._boundFieldActionClick&&e.removeEventListener("click",this._boundFieldActionClick);let o=t.filter(s=>s!==this);me.set(e,o);let l=o[o.length-1];n&&l!=null&&l._boundFieldActionClick&&e.addEventListener("click",l._boundFieldActionClick)}this.fieldOverlayActions=null,this._boundFieldActionClick=null}_isActionField(e){return!!e&&Le(e.type)}onCommit(e){var t,n;let o=this.inlineEditing.resolvedField;if(!this.initialized||!o)return;let l=$e("_storyblok_lang"),s=(n=(t=this.inlineEditing.fieldSchemas)==null?void 0:t[o.blok.name])==null?void 0:n[o.field];this.sendDataToEditor({action:"fieldChange",fieldData:{blok:o.blok,fieldName:o.field,updatedText:e,...l?{language:l}:{},...s!=null&&s.translatable?{translatable:!0}:{}}})}openFieldEditor(){let e=this.inlineEditing.resolvedField,t=this.inlineEditing.getResolvedFieldSchema();if(!this.initialized||!e||!t)return;let{top:n,left:o,width:l,height:s}=e.element.getBoundingClientRect();this.sendDataToEditor({action:"openFieldEditor",fieldData:{blok:e.blok,fieldName:e.field,fieldType:t.type,rect:{top:n,left:o,width:l,height:s}}}),this._trackFieldEditorPosition(e.element,{blok:e.blok,fieldName:e.field})}_trackFieldEditorPosition(e,t){this.stopTrackingFieldEditor(),this._fieldEditorField={element:e,...t};let n=()=>{if(this._fieldEditorRafId=null,!this.initialized||!e.isConnected){this.stopTrackingFieldEditor();return}let{top:o,left:l,width:s,height:c}=e.getBoundingClientRect();this.sendDataToEditor({action:"fieldEditorPosition",fieldData:{...t,rect:{top:o,left:l,width:s,height:c}}})};this._onFieldEditorViewportChange=()=>{this._fieldEditorRafId===null&&(this._fieldEditorRafId=requestAnimationFrame(n))},window.addEventListener("scroll",this._onFieldEditorViewportChange,{capture:!0,passive:!0}),window.addEventListener("resize",this._onFieldEditorViewportChange)}stopTrackingFieldEditor(){this._fieldEditorField=null,this._onFieldEditorViewportChange&&(window.removeEventListener("scroll",this._onFieldEditorViewportChange,{capture:!0}),window.removeEventListener("resize",this._onFieldEditorViewportChange),this._onFieldEditorViewportChange=null),this._fieldEditorRafId!==null&&(cancelAnimationFrame(this._fieldEditorRafId),this._fieldEditorRafId=null)}_isFieldInlineEditable(e){return this._getFieldDisabledReason(e)===null}_getFieldDisabledReason(e){return this.inlineEditing.isParentEditable()?e!=null&&e.editable?null:Bt.notEditable:Bt.readOnlyParent}_updateFieldOverlayControlsState(e){let t=this._getFieldDisabledReason(e);this._setFieldOverlayControlsDisabled(t!==null||this._isEditing,t)}onFieldOverlayEditBtnClick(e){e?.stopPropagation(),this._activateFieldEditing()}onFieldOverlayActionClick(e){e.stopPropagation();let t=e.target instanceof Element?e.target.closest("button[data-command]"):null,n=t?.getAttribute("data-command");!t||t.disabled||!n||Pe.some(o=>o.command===n)&&this.runFieldAction(n)}runFieldAction(e){let t=this.inlineEditing.resolvedField,n=this.inlineEditing.getResolvedFieldSchema();!this.initialized||!t||!n||!this._isActionField(n)||!this._isFieldInlineEditable(n)||this.sendDataToEditor({action:"fieldAction",fieldData:{blok:t.blok,fieldName:t.field,fieldType:n.type,command:e}})}onFieldOverlaySettingsBtnClick(e){e.stopPropagation();let t=this.inlineEditing.resolvedField,n=this.inlineEditing.getResolvedFieldSchema();!this.initialized||!t||!(n!=null&&n.configurable)||this.sendDataToEditor({action:"openFieldSettings",fieldData:{blok:t.blok,fieldName:t.field}})}handleWindowDblClick(e){this.initialized&&(this.config.preventClicks&&(e.preventDefault(),e.stopPropagation()),this._activateFieldEditing())}_activateFieldEditing(){if(this._isEditing||!this.inlineEditing.resolvedField)return;let e=this.inlineEditing.getResolvedFieldSchema();!e||!this._isFieldInlineEditable(e)||(Y(e.type)?this.startInlineEditing():Ie(e.type)&&this.openFieldEditor())}startInlineEditing(){if(!this.inlineEditing.resolvedField)return;let{field:e,element:t}=this.inlineEditing.resolvedField,n=this.inlineEditing.activateTextEditing();n!==null&&(this._isEditing=!0,this._setFieldOverlayControlsDisabled(!0),this._refreshEmptyFields(),n.addEventListener("blur",()=>{this._isEditing=!1,n.isConnected&&(this.inlineEditing.removeEditElement(),this._refreshEmptyFields(),this.showFieldOverlay(e,t))}),n.addEventListener("keydown",o=>{var l;if(o instanceof KeyboardEvent)switch(o.key){case"Escape":this._isEditing=!1,this.inlineEditing.cancelFieldEdit(),this._refreshEmptyFields(),this.showFieldOverlay(e,t);return;case"Tab":o.preventDefault(),n.blur();return;case"Enter":if(o.isComposing||Reflect.get(o,"keyCode")===229)return;if(o.preventDefault(),o.ctrlKey||o.metaKey||o.shiftKey){if(((l=this.inlineEditing.getResolvedFieldSchema())==null?void 0:l.type)==="text")return;n.setRangeText(`
`,n.selectionStart,n.selectionEnd,"end"),n.dispatchEvent(new Event("input"))}else n.blur()}}),this._fieldOverlayRafId!==null&&cancelAnimationFrame(this._fieldOverlayRafId),this._fieldOverlayRafId=requestAnimationFrame(()=>{this._fieldOverlayRafId=null,this.initialized&&(this.showFieldOverlay(e,t),this.setFieldOverlayControlsVisibility(!0))}))}showFieldOverlay(e,t){var n,o;if(!this.fieldOverlay||!this.fieldOverlayEditBtn)return;this._fieldOverlayText&&(this._fieldOverlayText.nodeValue=D(e));let{top:l,left:s,width:c,height:r}=this.getElementOffset(t);this.fieldOverlay.style.top=`${l}px`,this.fieldOverlay.style.left=`${s}px`,this.fieldOverlay.style.width=`${c}px`,this.fieldOverlay.style.height=`${r}px`,this.fieldOverlay.style.minHeight="5px",this._updateFieldOverlayIcon();let p=(n=this.inlineEditing.resolvedField)==null?void 0:n.blok;if(this.inlineEditing.fieldSchemas&&p){let f=(o=this.inlineEditing.fieldSchemas[p.name])==null?void 0:o[e];this._updateFieldOverlayControlsState(f)}this.showElement(this.fieldOverlay),this.positionEditingBar()}positionEditingBar(){var e;let t=this.fieldOverlay,n=t?.querySelector(`.${a.FIELD_OVERLAY}-bar`);if(!t||!n)return;let o=n.getBoundingClientRect(),{isBelowField:l,leftOverride:s,gapFromField:c}=ut({field:t.getBoundingClientRect(),blockMenu:(e=this.componentBase)==null?void 0:e.getBoundingClientRect(),editingBarHeight:o.height,editingBarWidth:o.width});t.classList.toggle(`${a.FIELD_OVERLAY}--bottom`,l),n.style.left=s===null?"":`${s}px`,n.style.setProperty("--storyblok-editing-bar-gap",`${c}px`)}setCurrentBlock(e){this.currentBlock=e;let t=e.getAttribute("data-blok-uid"),n=t?Array.from(document.querySelectorAll(`[data-blok-uid="${t}"]`)):[];this.currentBlockIndex=Math.max(0,n.indexOf(e))}_markEmptyFields(e){this._clearEmptyFields(),!(!this.initialized||this.inlineEditing.fieldSchemas===null)&&(vt(e,this.inlineEditing.fieldSchemas).forEach(t=>{let n=this.inlineEditing.markRequiredEmptyField(t);if(n==="placeholder"){this._emptyFieldElements.push({el:t,previousDisplay:null});return}let o=getComputedStyle(t).display==="inline",l=o?t.style.getPropertyValue("display"):null;o&&t.style.setProperty("display","inline-block"),t.classList.add(n==="outline"?`${a.FIELD_OVERLAY}-required-empty-field`:`${a.FIELD_OVERLAY}-empty-field`),this._emptyFieldElements.push({el:t,previousDisplay:l})}),this._updateFieldActionButtons(),this._observeEmptyFields(e))}_observeEmptyFields(e){this._emptyFieldObserver??(this._emptyFieldObserver=new MutationObserver(()=>{this._isEditing||this._scheduleEmptyFieldRefresh()})),this._emptyFieldObserver.observe(e,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:Te})}_clearEmptyFields(){var e;(e=this._emptyFieldObserver)==null||e.disconnect(),this._emptyFieldElements.forEach(({el:t,previousDisplay:n})=>{t.classList.remove(`${a.FIELD_OVERLAY}-empty-field`,`${a.FIELD_OVERLAY}-required-empty-field`),t.removeAttribute(H),n!==null&&(n===""?t.style.removeProperty("display"):t.style.setProperty("display",n),t.getAttribute("style")===""&&t.removeAttribute("style"))}),this._emptyFieldElements=[],this._updateFieldActionButtons()}_scheduleEmptyFieldRefresh(){this._emptyFieldRafId!==null&&cancelAnimationFrame(this._emptyFieldRafId),this._emptyFieldRafId=requestAnimationFrame(()=>{this._emptyFieldRafId=null,!(!this.initialized||!this._blockFocused)&&this._refreshEmptyFields()})}_refreshEmptyFields(){var e;let t=(e=this.currentBlock)!=null&&e.isConnected?this.currentBlock:null;!t&&this.currentUid&&(t=this.findBlokInDocument(`${this.storyId}-${this.currentUid}`),t&&(t.setAttribute("data-blok-focused","true"),this.setCurrentBlock(t))),t?this._markEmptyFields(t):this._clearEmptyFields()}findBlokInDocument(e){let t=this.currentBlock;if(t!=null&&t.isConnected){if(t.getAttribute("data-blok-uid")===e)return t;let o=t.closest(`[data-blok-uid="${e}"]`);if(o)return o;let l=t.querySelector(`[data-blok-uid="${e}"]`);if(l)return l}let n=document.querySelectorAll(`[data-blok-uid="${e}"]`);return n[this.currentBlockIndex]??n[0]??null}calculateElementPosition(e,t){if(!e)return!1;if(!t)return this.hideElement(e),!1;let n=this.findBlokInDocument(t);if(n){let{left:o,top:l,width:s,height:c}=this.getElementOffset(n);if(e===this.overlay){let r=n.getBoundingClientRect().top;e.classList.toggle(`${a.OVERLAY}--bottom`,r<=30)}return e.style.top=`${l}px`,e.style.left=`${o}px`,e.style.width=`${s}px`,e.style.height=`${c}px`,e.style.minHeight="5px",!0}return this.hideElement(e),!1}getElementOffset(e){let t=e.getBoundingClientRect(),n=window.pageXOffset||document.documentElement.scrollLeft,o=window.pageYOffset||document.documentElement.scrollTop;return{top:t.top+o,left:t.left+n,width:t.width,height:t.height}}resetAllEvents(){for(let e in this.events)this.events[e]=[]}addMessageListener(){typeof window.addEventListener=="function"&&(this._onMessage&&window.removeEventListener("message",this._onMessage),this._onMessage=this.receiveMessageFromApp.bind(this),window.addEventListener("message",this._onMessage))}receiveMessageFromApp(e){let t=e.data;t!==null&&typeof t=="object"&&"action"in t&&this.emit(t.action,t)}emit(e,...t){e==="input"&&this._scheduleEmptyFieldRefresh();let n=this.events[e];if(!(!e||!n||!n.length))for(let o=0;o<n.length;o++)n[o].apply(this,t)}outlineOnMoveHandler(){document.body.classList.add(a.OUTLINE);let e=()=>{this.initialized&&(document.body.classList.remove(a.OUTLINE),this.hinter.style.opacity=0)};this.outlineOnMoveInterval&&clearTimeout(this.outlineOnMoveInterval),this.outlineOnMoveInterval=setTimeout(e,800)}outlineOnMove(){this._onMouseMove&&document.removeEventListener("mousemove",this._onMouseMove),this._onMouseMove=this.outlineOnMoveHandler.bind(this),document.addEventListener("mousemove",this._onMouseMove)}on(e,t){if(Array.isArray(e)){for(let n of e)this.subscribeEvent(n,t);return}this.subscribeEvent(e,t)}subscribeEvent(e,t){e==="input"&&(this.actionsEnabled=!0),this.events[e].indexOf(t)===-1&&this.events[e].push(t)}off(e,t){if(Array.isArray(e)){for(let n of e)this.unsubscribeEvent(n,t);return}this.unsubscribeEvent(e,t)}unsubscribeEvent(e,t){let n=this.events[e],o=n.indexOf(t);o!==-1&&(n.splice(o,1),e==="input"&&n.length===0&&(this.actionsEnabled=!1))}pingEditor(e){this.isInIframe?this.sendDataToEditor({action:"ping"}):(this.inEditor=!1,e(this)),this.on("pingBack",this.handlePingBack(e))}handlePingBack(e){return()=>{this.inEditor=!0,e(this)}}handleEditedBlok(e){var t;if(!this.initialized)return;this.navigationBreadcrumbs=e.breadcrumbs,this.canAddBlocks=e.canAddBlocks||!1,this.canMoveForward=e.canMoveForward||!1,this.canMoveBackward=e.canMoveBackward||!1,this.canDeleteBlocks=e.canDeleteBlocks||!1;let n=(t=this.inlineEditing.resolvedField)==null?void 0:t.blok,o=!!n&&(n.uid!==e.blok.uid||n.id!==e.blok.id);this.updateComponentBase(e.blok),this.inlineEditing.onEditedBlok(e)===!1?this.fieldOverlay&&!o&&this.hideElement(this.fieldOverlay):(this.setFieldOverlayControlsVisibility(!0),this._updateFieldOverlayControlsState(this.inlineEditing.getResolvedFieldSchema()))}handleAddMoveBlok(e){if(!this.initialized)return;let t=le(`${this.storyId}-${e.blockId}`);t&&this.handleOpenBlok(t)}handleDeselectBlock(){this.initialized&&(this._blockFocused=!1,document.querySelectorAll("[data-blok-focused]").forEach(e=>e.removeAttribute("data-blok-focused")),this.hideElement(this.overlay),this.fieldOverlay&&this.hideElement(this.fieldOverlay),this._clearEmptyFields(),this.inlineEditing.resetResolvedField(),this.setFieldOverlayControlsVisibility(!1),this.stopTrackingFieldEditor())}handleDuplicatedBlok(e){this.initialized&&(this.handleDeselectBlock(),setTimeout(()=>{if(!this.initialized)return;let t=le(`${this.storyId}-${e.blockId}`);t&&this.handleOpenBlok(t)},500))}handleWindowClickCapture(e){if(!this.initialized)return;let t=e.target;if(!(t!=null&&t.closest("a[href]")))return;let n=S(t);(this.config.preventClicks||n&&n.uid!==this.currentUid)&&e.preventDefault()}handleWindowClick(e){if(this.initialized){if(this.config.preventClicks&&(e.preventDefault(),e.stopPropagation()),this.inlineEditing.fieldSchemas!==null){this.inlineEditing.onClick(e.target);let{resolvedField:t}=this.inlineEditing;t!=null&&t.field?this.showFieldOverlay(t.field,t.element):this.fieldOverlay&&this.hideElement(this.fieldOverlay)}else this.fieldOverlay&&this.hideElement(this.fieldOverlay);this.handleOpenBlok(e.target,e)}}handleOpenBlok(e,t){let n=S(e);if(n){t&&n.uid!==this.currentUid&&(t.preventDefault(),t.stopPropagation()),this.currentUid=n.uid;let o=q(e,"data-blok-c");o&&this.setCurrentBlock(o),this.storyId=n.id,this.openBlok(n);return}t&&this.toggleFocusElement(e,!0)}handleFieldSchemasUpdated(e){if(!this.initialized)return;this.inlineEditing.onFieldSchemas(e.fieldSchemas??null),this._scheduleEmptyFieldRefresh();let{resolvedField:t}=this.inlineEditing;if(this.inlineEditing.getResolvedFieldSchema()&&t!=null&&t.field&&t.element.isConnected){this.showFieldOverlay(t.field,t.element),this.setFieldOverlayControlsVisibility(!0);return}this._isEditing&&(this._isEditing=!1,this.inlineEditing.cancelFieldEdit()),this.hideElement(this.fieldOverlay)}enterEditmode(e){var t,n,o,l,s;let c=kt(document.body);if(e&&"fieldSchemas"in e&&(this.inlineEditing.onFieldSchemas(e.fieldSchemas??null),this.fieldOverlay===null)){let r=document.querySelector(`.${a.FIELD_OVERLAY}`);if(r){this.fieldOverlay=r,this.fieldOverlayLabel=document.querySelector(`.${a.FIELD_OVERLAY}-label`),this.fieldOverlayEditBtn=document.querySelector(`.${a.FIELD_OVERLAY}-edit`),this._boundEditBtnClick&&((t=this.fieldOverlayEditBtn)==null||t.removeEventListener("click",this._boundEditBtnClick)),this._boundEditBtnClick=this.onFieldOverlayEditBtnClick.bind(this),(n=this.fieldOverlayEditBtn)==null||n.addEventListener("click",this._boundEditBtnClick),this.fieldOverlayActions=document.querySelector(`.${a.FIELD_OVERLAY}-actions`),this._listenForFieldActions(),this.fieldOverlaySettingsBtn=document.querySelector(`.${a.FIELD_OVERLAY}-settings`),this._boundSettingsBtnClick&&((o=this.fieldOverlaySettingsBtn)==null||o.removeEventListener("click",this._boundSettingsBtnClick)),this._boundSettingsBtnClick=this.onFieldOverlaySettingsBtnClick.bind(this),(l=this.fieldOverlaySettingsBtn)==null||l.addEventListener("click",this._boundSettingsBtnClick),this._fieldOverlayIcon=document.querySelector(`.${a.FIELD_OVERLAY}-icon`);let p=(s=this.fieldOverlayLabel)==null?void 0:s.lastChild;this._fieldOverlayText=p?.nodeType===Node.TEXT_NODE?p:null}else this.createFieldOverlay()}e&&e.appVersion&&(this.appVersion=e.appVersion),e&&e.componentNames&&(this.componentNames=e.componentNames),this._decoratedElements=[];for(let r=0;r<c.length;r++){let p=c[r].el,f=c[r].options;if(!p||p.nodeType!==Node.ELEMENT_NODE)continue;f.name=this.componentNames[f.name]||f.name,p.setAttribute("data-blok-c",JSON.stringify(f)),p.setAttribute("data-blok-uid",`${f.id}-${f.uid}`);let A=null;p.offsetHeight<5&&(A=p.style.getPropertyValue("min-height"),p.style["min-height"]="5px"),p.classList.add("storyblok__outline"),this._decoratedElements.push({el:p,previousMinHeight:A})}if(this.on("addedBlock",this.handleAddMoveBlok),this.on("duplicatedBlock",this.handleDuplicatedBlok),this.on("movedBlock",this.handleAddMoveBlok),this.on("enterComponent",this.enterComponent),this.on("highlightComponent",this.highlightComponent),this.on("hoverComponent",this.hoverComponent),this.on("editedBlok",r=>{this.inlineEditing.onEditedBlokParentFieldEditable(r.blok.uid,r.parentFieldEditable),this.handleEditedBlok(r)}),this.on("deselectBlok",this.handleDeselectBlock),this.on("fieldEditorClosed",this.stopTrackingFieldEditor),e&&e.blockId&&this.config.setActiveBlock){let r=le(`${e.storyId}-${e.blockId}`);this.handleOpenBlok(r)}this._onWindowClick||(this._onWindowClick=this.handleWindowClick.bind(this)),window.addEventListener("click",this._onWindowClick),this._onWindowClickCapture||(this._onWindowClickCapture=this.handleWindowClickCapture.bind(this)),window.addEventListener("click",this._onWindowClickCapture,!0),this._onWindowDblClick||(this._onWindowDblClick=this.handleWindowDblClick.bind(this)),window.addEventListener("dblclick",this._onWindowDblClick),this.calcInterval!==null&&window.clearInterval(this.calcInterval),this.calcInterval=window.setInterval(()=>{if(this.calculateElementPosition(this.overlay,`${this.storyId}-${this.currentUid}`),this.inlineEditing.fieldSchemas!==null){let{resolvedField:r}=this.inlineEditing;r!=null&&r.field&&r.element.isConnected?this.showFieldOverlay(r.field,r.element):this.fieldOverlay&&this.hideElement(this.fieldOverlay)}},300)}highlightComponent(e){if(!this.initialized||!this.highlighter)return;this.highlighter.innerHTML="";let t=!1;for(let n=0;n<e.componentIds.length;n++){let o=`${e.storyId}-${e.componentIds[n]}`,l=this.findBlokInDocument(o);if(l){let s=document.createElement("div");s.setAttribute("class",a.HIGHLIGHTER),this.highlighter.appendChild(s),this.calculateElementPosition(s,o),t=!0,e.componentId===e.componentIds[n]&&!Me(l)&&typeof l.scrollIntoView<"u"&&l.scrollIntoView()}}this.highlighter.style.display=t?"block":"none",this.highlighter.style.opacity=t?1:0}hoverComponent(e){!this.initialized||!this.hinter||!this.calculateElementPosition(this.hinter,`${e.storyId}-${e.componentId}`)||(this.hinter.style.opacity=1,this.hinter.style.display="block")}toggleFocusElement(e,t=!1){if(ft(this.overlay,e))return;let n=this.inlineEditing.resolvedField,o=this._fieldEditorField;if(this.handleDeselectBlock(),n&&e!=null&&e.contains(n.element)&&this.inlineEditing.fieldSchemas!==null&&(this.inlineEditing.onResolvedField(n),this.showFieldOverlay(n.field,n.element),o?.element===n.element&&this._trackFieldEditorPosition(o.element,{blok:o.blok,fieldName:o.fieldName})),!t){e.setAttribute("data-blok-focused",!0),this._blockFocused=!0,this.showFocusedElement(this.overlay),e&&this._markEmptyFields(e),this.focusState=!1;return}this.focusState||this.sendDataToEditor({action:"noFocus"})}showFocusedElement(e){var t;if(!this.currentUid){this.hideElement(e);return}this.showElement(e),this.calculateElementPosition(e,`${this.storyId}-${this.currentUid}`),e===this.overlay&&((t=this.fieldOverlay)==null?void 0:t.style.display)==="block"&&this.positionEditingBar()}handleBlokActions(e){this.sendDataToEditor({action:e,blok:this.lastBreadcrumbItem}),e==="addBlockBefore"||e==="addBlockAfter"||e==="copy"?this.hideElement(this.actionsMenu):this.hideElement(this.overlay),(e==="moveForward"||e==="moveBackward")&&(this.focusState=!0)}hideElement(e){e&&(e.style.display="none")}showElement(e){e&&(e.style.display="block")}toggleElement(e){if(e){if(e.style.display==="block"){this.hideElement(e);return}this.showElement(e)}}enterComponent(e){if(!this.initialized)return;let t=this.findBlokInDocument(`${e.storyId}-${e.componentId}`),n=S(t);n&&(this.hinter&&(this.hinter.style.opacity=0,this.hinter.style.display="none"),this.currentUid=n.uid,t&&this.setCurrentBlock(t),this.storyId=n.id,this.inlineEditing.onParentFieldEditable(n.uid,e.parentFieldEditable),this.scrollIntoView(t),this.handleEditedBlok(e))}scrollIntoView(e){e&&!Me(e)&&typeof e.scrollIntoView<"u"&&setTimeout(()=>{this.initialized&&e.scrollIntoView({behavior:"smooth",block:"start"})},100)}openBlok(e){this.sendDataToEditor({action:"edit",dataC:e,config:this.config})}createComponentContext(){this.createComponentBase(),this.createActionsMenu(),this.createActionsMenuItems(),this.createBreadcrumbsMenu(),this.createActionsMenuButton(),this.createBreadcrumbsMenuButton(),this.createComponentLabel(),this.createComponentButtonLabel()}createComponentBase(){var e;this.componentBase=document.createElement("div"),this.componentBase.setAttribute("class",a.COMPONENT_BASE),this.componentBase.setAttribute("id",a.COMPONENT_BASE),(e=this.overlay)==null||e.append(this.componentBase)}createComponentLabel(){var e;this.componentLabel=document.createElement("span"),this.componentLabel.setAttribute("class",`${a.COMPONENT_BASE}-label`),(e=this.componentBase)==null||e.prepend(this.componentLabel)}createComponentButtonLabel(){var e;let t=document.createElement("span");t.setAttribute("class",`${a.COMPONENT_BASE}-label`),(e=this.breadcrumbsButtonMenu)==null||e.appendChild(t)}updateComponentLabel(e){document.querySelectorAll(`.${a.COMPONENT_BASE}-label`).forEach(t=>t.innerText=this.componentNames[e.name]||Ne(e))}updateComponentBase(e){var t,n;this.hideElement(this.actionsMenu),this.hideElement(this.breadcrumbsMenu),(t=this.overlay)==null||t.classList.add(`${a.OVERLAY}--clicked`),setTimeout(()=>{var l;this.initialized&&((l=this.overlay)==null||l.classList.remove(`${a.OVERLAY}--clicked`))},400),this.navigationBreadcrumbs.length>1?(this.updateBreadcrumbsMenu(this.navigationBreadcrumbs),this.actionsEnabled?this.updateActionsMenu():((n=this.componentBase)==null||n.setAttribute("class",`${a.COMPONENT_BASE} ${a.COMPONENT_BASE}--simple`),this.hideElement(this.actionsMenuButton)),this.hideElement(this.componentLabel)):(this.hideElement(this.breadcrumbsButtonMenu),this.hideElement(this.actionsMenuButton),this.showElement(this.componentLabel)),this.updateComponentLabel(e);let o=this.findBlokInDocument(`${this.storyId}-${e.uid}`);o&&(e.uid===this.currentUid&&this.setCurrentBlock(o),this.toggleFocusElement(o))}createBreadcrumbsMenuButton(){var e;this.breadcrumbsButtonMenu=document.createElement("button"),this.breadcrumbsButtonMenu.setAttribute("class",`${a.COMPONENT_BASE}-btn ${a.COMPONENT_BASE}-btn-parent`),this.breadcrumbsButtonMenu.prepend(he({viewBox:"0 0 24 24",svgClass:`${a.COMPONENT_BASE}-svg`,path:"M13.73 14.284l-2.197-2.216 2.197-2.217a1.051 1.051 0 000-1.477 1.03 1.03 0 00-1.465 0l-2.93 2.955a1.043 1.043 0 00-.287.554l-.014.123v.123c.014.247.115.489.301.677l2.93 2.956a1.03 1.03 0 001.465 0 1.051 1.051 0 000-1.478z",pathFill:"#ffffff"})),this.breadcrumbsButtonMenu.addEventListener("click",()=>{this.toggleElement(this.breadcrumbsMenu),this.hideElement(this.actionsMenu)}),(e=this.componentBase)==null||e.prepend(this.breadcrumbsButtonMenu)}createBreadcrumbsMenu(){var e;this.breadcrumbsMenu=document.createElement("div"),this.breadcrumbsMenu.setAttribute("class",a.BREADCRUMBS_MENU),this.breadcrumbsMenu.setAttribute("id",a.BREADCRUMBS_MENU),(e=this.componentBase)==null||e.append(this.breadcrumbsMenu)}updateBreadcrumbsMenu(e){if(!this.breadcrumbsMenu)return;this.breadcrumbsMenu.innerHTML="";let t=[];for(let n=0;n<e.length;n++){t[n]=document.createElement("button"),t[n].innerHTML=Ne({display_name:this.componentNames[e[n].component],name:e[n].component});let o=e[n];t[n].addEventListener("click",l=>{l.stopPropagation(),this.currentUid=o._uid,this.openBlok({id:this.storyId,uid:o._uid,name:o.component})}),t[n].classList.add(`${a.BREADCRUMBS_MENU}__menu-item`),e[n]._uid===this.currentUid&&(t[n].classList.add(`${a.BREADCRUMBS_MENU}__menu-item--selected`),t[n].setAttribute("disabled",!0)),this.breadcrumbsMenu.appendChild(t[n]),this.breadcrumbsButtonMenu&&(this.breadcrumbsButtonMenu.style.display="flex")}}createActionsMenuButton(){var e;this.actionsMenuButton=document.createElement("button"),this.actionsMenuButton.setAttribute("class",`${a.COMPONENT_BASE}-btn ${a.COMPONENT_BASE}-btn-action`),this.actionsMenuButton.setAttribute("aria-label","Block actions"),this.actionsMenuButton.prepend(he({viewBox:"0 0 24 24",svgClass:`${a.COMPONENT_BASE}-svg`,path:"M7.5 11a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm10 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-5 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3z",pathFill:"#ffffff"})),this.actionsMenuButton.addEventListener("click",()=>{this.initialized&&(this.toggleElement(this.actionsMenu),this.hideElement(this.breadcrumbsMenu))}),(e=this.componentBase)==null||e.append(this.actionsMenuButton)}createActionsMenuItems(){this.actionsMenuItems=[{eventFunction:()=>this.handleBlokActions.bind(this,"addBlockBefore"),innerHTML:"Add Block Before",order:0,show:()=>this.canAddBlocks},{eventFunction:()=>this.handleBlokActions.bind(this,"addBlockAfter"),innerHTML:"Add Block After",order:1,show:()=>this.canAddBlocks},{eventFunction:()=>this.handleBlokActions.bind(this,"duplicateBlock"),innerHTML:"Duplicate",order:2,show:()=>this.canAddBlocks},{eventFunction:()=>this.handleBlokActions.bind(this,"copy"),innerHTML:"Copy",order:3,show:()=>this.appVersion==="v2"},{separator:!0,order:4,show:()=>this.canAddBlocks&&this.canMoveForward||!!(this.canMoveBackward&&this.lastBreadcrumbItem._parentindex)},{eventFunction:()=>this.handleBlokActions.bind(this,"moveForward"),innerHTML:"Move Forward",order:5,show:()=>this.canMoveForward},{eventFunction:()=>this.handleBlokActions.bind(this,"moveBackward"),innerHTML:"Move Backward",order:6,show:()=>this.canMoveBackward&&this.lastBreadcrumbItem._parentindex},{separator:!0,order:7,show:()=>this.canAddBlocks&&this.canDeleteBlocks},{eventFunction:()=>this.handleBlokActions.bind(this,"deleteBlock"),className:`${a.ACTIONS_MENU}__menu-item--delete`,innerHTML:"Delete",order:8,show:()=>this.canDeleteBlocks}]}createActionsMenu(){var e;this.actionsMenu=document.createElement("div"),this.actionsMenu.setAttribute("class",a.ACTIONS_MENU),this.actionsMenu.setAttribute("id",a.ACTIONS_MENU),(e=this.componentBase)==null||e.append(this.actionsMenu)}updateActionsMenu(){let e=this.actionsMenu;if(!e)return;e.innerHTML="";let t=`${a.ACTIONS_MENU}__menu-item`,n="button",o="click";this.actionsMenuItems.sort((l,s)=>l.order>s.order?1:s.order>l.order?-1:0).forEach(l=>{if(l.separator&&l.show()){e.appendChild(document.createElement("hr"));return}let s=document.createElement(l.element?l.element:n);s.classList.add(t),l.className&&s.classList.add(l.className),s.innerHTML=l.innerHTML,l.eventFunction&&s.addEventListener(l.event?l.event:o,l.eventFunction()),l.show()&&e.appendChild(s)}),this.actionsMenuButton&&(this.actionsMenuButton.style.display="flex")}destroy(){if(this._onMessage&&(window.removeEventListener("message",this._onMessage),this._onMessage=null),this._onMouseMove&&(document.removeEventListener("mousemove",this._onMouseMove),this._onMouseMove=null),this._onWindowClick&&(window.removeEventListener("click",this._onWindowClick),this._onWindowClick=null),this._onWindowClickCapture&&(window.removeEventListener("click",this._onWindowClickCapture,!0),this._onWindowClickCapture=null),this._onWindowDblClick&&(window.removeEventListener("dblclick",this._onWindowDblClick),this._onWindowDblClick=null),this._emptyFieldRafId!==null&&(cancelAnimationFrame(this._emptyFieldRafId),this._emptyFieldRafId=null),this._fieldOverlayRafId!==null&&(cancelAnimationFrame(this._fieldOverlayRafId),this._fieldOverlayRafId=null),this.stopTrackingFieldEditor(),this._stopListeningForFieldActions(),this.outlineOnMoveInterval&&(clearTimeout(this.outlineOnMoveInterval),this.outlineOnMoveInterval=null),this.calcInterval!==null&&(clearInterval(this.calcInterval),this.calcInterval=null),this.initialized&&(fe=Math.max(0,fe-1)),this.initialized&&fe===0){document&&document.body&&document.body.classList.remove(a.OUTLINE);try{document.querySelectorAll("[data-blok-focused]").forEach(t=>t.removeAttribute("data-blok-focused"))}catch(t){console.error(t)}this._decoratedElements.forEach(({el:t,previousMinHeight:n})=>{t.removeAttribute("data-blok-c"),t.removeAttribute("data-blok-uid"),t.classList.remove("storyblok__outline"),n!==null&&(n===""?t.style.removeProperty("min-height"):t.style.setProperty("min-height",n),t.getAttribute("style")===""&&t.removeAttribute("style"))});let e=t=>{t&&t.parentNode&&t.parentNode.removeChild(t)};e(this.overlay),e(this.fieldOverlay),e(this.hinter),e(this.highlighter),this.fieldOverlayEditBtn&&this._boundEditBtnClick&&this.fieldOverlayEditBtn.removeEventListener("click",this._boundEditBtnClick),this.fieldOverlaySettingsBtn&&this._boundSettingsBtnClick&&this.fieldOverlaySettingsBtn.removeEventListener("click",this._boundSettingsBtnClick),this.fieldOverlay=null,this.fieldOverlayLabel=null,this.fieldOverlayEditBtn=null,this.fieldOverlaySettingsBtn=null,this._fieldOverlayIcon=null,this._fieldOverlayText=null,this._boundEditBtnClick=null,this._boundSettingsBtnClick=null,e(document.getElementById(a.STYLESHEET))}this._decoratedElements=[],this._clearEmptyFields(),this._emptyFieldObserver=null,this.resetAllEvents(),this.inlineEditing.destroy(),this.hinter=null,this.highlighter=null,this.overlay=null,this.componentBase=null,this.componentLabel=null,this.breadcrumbsButtonMenu=null,this.breadcrumbsMenu=null,this.actionsMenu=null,this.actionsMenuButton=null,this.actionsMenuItems=null,this.currentUid=null,this.currentBlock=null,this.currentBlockIndex=0,this.storyId="",this.navigationBreadcrumbs=[],this.canAddBlocks=!1,this.canMoveForward=!1,this.canMoveBackward=!1,this.canDeleteBlocks=!1,this.focusState=!1,this._blockFocused=!1,this.actionsEnabled=!1,this.initialized=!1}}});var Qi,Zi,$,be,xt=v(()=>{St();Qi=Object.defineProperty,Zi=(i,e,t)=>e in i?Qi(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t,$=(i,e,t)=>Zi(i,typeof e!="symbol"?e+"":e,t),be=class{constructor(e){$(this,"isInEditor"),$(this,"enterEditmode"),$(this,"pingEditor"),$(this,"on"),$(this,"off"),$(this,"destroy");let t=new pe(e);this.isInEditor=()=>t.isInEditor(),this.enterEditmode=n=>{t.enterEditmode(n)},this.pingEditor=n=>{t.pingEditor(n)},this.on=(n,o)=>{t.on(n,o)},this.off=(n,o)=>{t.off(n,o)},this.destroy=()=>{t.destroy()}}}});var _,E,Ve,P=v(()=>{_=i=>({tag:"success",value:i}),E=i=>({tag:"failure",error:{message:i,path:[]}}),Ve=(i,e)=>({tag:"failure",error:{message:i.error.message,path:[e,...i.error.path]}})});var Mt,W,It,ve=v(()=>{Mt=i=>i===void 0,W=i=>typeof i=="string",It=i=>typeof i=="object"&&!!i});var j,ye,Ue=v(()=>{j=Symbol("propertyAbsent"),ye=Symbol("omitProperty")});var en,tn,Lt,Tt=v(()=>{P();ve();Ue();en="Not an object",tn=i=>Ve(E(`Expected property ${JSON.stringify(i)} to be present`),{tag:"object",key:i}),Lt=i=>{let e=Object.entries(i);return t=>{if(!It(t))return E(en);let n={};for(let o=0;o<e.length;o++){let[l,s]=e[o],c=t[l];if(c===void 0&&!t.hasOwnProperty(l)){let r=s(j);if(r.tag==="failure"||r.value===j)return tn(l);r.value!==ye&&(n[l]=r.value)}else{let r=s(c);if(r.tag==="failure")return Ve(r,{tag:"object",key:l});n[l]=r.value}}return _(n)}}});var Nt,K,ze=v(()=>{P();ve();Nt=i=>Mt(i)?_(i):E("Expected value to be undefined"),K=i=>W(i)?_(i):E("Expected value to be of type string")});var Rt,Dt=v(()=>{P();Rt=(...i)=>e=>{for(let t of i){let n=t(e);if(n.tag==="success")return _(n.value)}return E("The value is not in the union")}});var $t,nn,Pt=v(()=>{P();Ue();Dt();ze();$t=i=>Rt(nn,Nt,i),nn=i=>i===j?_(ye):E("Expected property to be present")});var on,ln,Vt,Ut=v(()=>{P();ve();Tt();ze();Pt();on=Lt({name:K,space:$t(K),uid:K,id:K}),ln=i=>{if(!W(i))return E("Invalid JSON: expected a string");try{return _(JSON.parse(i))}catch{return E("Invalid JSON")}},Vt=i=>{var e;if(!W(i))return E("Invalid _editable format: a string is expected");let t=(e=i.match(/^<!--#storyblok#(.*?)-->/))==null?void 0:e[1];if(!t)return E('Invalid `_editable` format: a JSON is expected between "<!--#storyblok#" and "-->"');let n=ln(t);if(n.tag==="failure")return E("Invalid JSON");let o=on(n.value);return o.tag==="failure"?o:_(o.value)}});var zt,Ht=v(()=>{Ut();zt=i=>{let e=Vt(i._editable);return e.tag==="success"?{"data-blok-c":JSON.stringify(e.value),"data-blok-uid":`${e.value.id}-${e.value.uid}`}:{}}});var qt,Yt=v(()=>{ae();qt=i=>typeof i=="string"&&i?{[x]:i}:{}});var Wt={};si(Wt,{default:()=>be,editableAttributes:()=>zt,editableField:()=>qt});var jt=v(()=>{xt();Ht();Yt()});function ri(i){let e=i?._editable;if(typeof e!="string"||!e)return{};if(!e.startsWith("<!--#storyblok#")||!e.endsWith("-->"))return{};try{let t=e.slice(15,-3),n=JSON.parse(t);return{"data-blok-c":JSON.stringify(n),"data-blok-uid":`${n.id}-${n.uid}`}}catch{return{}}}var tt=11;function ai(i,e){var t=e.attributes,n,o,l,s,c;if(!(e.nodeType===tt||i.nodeType===tt)){for(var r=t.length-1;r>=0;r--)n=t[r],o=n.name,l=n.namespaceURI,s=n.value,l?(o=n.localName||o,c=i.getAttributeNS(l,o),c!==s&&(n.prefix==="xmlns"&&(o=n.name),i.setAttributeNS(l,o,s))):(c=i.getAttribute(o),c!==s&&i.setAttribute(o,s));for(var p=i.attributes,f=p.length-1;f>=0;f--)n=p[f],o=n.name,l=n.namespaceURI,l?(o=n.localName||o,e.hasAttributeNS(l,o)||i.removeAttributeNS(l,o)):e.hasAttribute(o)||i.removeAttribute(o)}}var ne,di="http://www.w3.org/1999/xhtml",k=typeof document>"u"?void 0:document,ci=!!k&&"content"in k.createElement("template"),ui=!!k&&k.createRange&&"createContextualFragment"in k.createRange();function hi(i){var e=k.createElement("template");return e.innerHTML=i,e.content.childNodes[0]}function fi(i){ne||(ne=k.createRange(),ne.selectNode(k.body));var e=ne.createContextualFragment(i);return e.childNodes[0]}function mi(i){var e=k.createElement("body");return e.innerHTML=i,e.childNodes[0]}function pi(i){return i=i.trim(),ci?hi(i):ui?fi(i):mi(i)}function oe(i,e){var t=i.nodeName,n=e.nodeName,o,l;return t===n?!0:(o=t.charCodeAt(0),l=n.charCodeAt(0),o<=90&&l>=97?t===n.toUpperCase():l<=90&&o>=97?n===t.toUpperCase():!1)}function bi(i,e){return!e||e===di?k.createElement(i):k.createElementNS(e,i)}function vi(i,e){for(var t=i.firstChild;t;){var n=t.nextSibling;e.appendChild(t),t=n}return e}function we(i,e,t){i[t]!==e[t]&&(i[t]=e[t],i[t]?i.setAttribute(t,""):i.removeAttribute(t))}var it={OPTION:function(i,e){var t=i.parentNode;if(t){var n=t.nodeName.toUpperCase();n==="OPTGROUP"&&(t=t.parentNode,n=t&&t.nodeName.toUpperCase()),n==="SELECT"&&!t.hasAttribute("multiple")&&(i.hasAttribute("selected")&&!e.selected&&(i.setAttribute("selected","selected"),i.removeAttribute("selected")),t.selectedIndex=-1)}we(i,e,"selected")},INPUT:function(i,e){we(i,e,"checked"),we(i,e,"disabled"),i.value!==e.value&&(i.value=e.value),e.hasAttribute("value")||i.removeAttribute("value")},TEXTAREA:function(i,e){var t=e.value;i.value!==t&&(i.value=t);var n=i.firstChild;if(n){var o=n.nodeValue;if(o==t||!t&&o==i.placeholder)return;n.nodeValue=t}},SELECT:function(i,e){if(!e.hasAttribute("multiple")){for(var t=-1,n=0,o=i.firstChild,l,s;o;)if(s=o.nodeName&&o.nodeName.toUpperCase(),s==="OPTGROUP")l=o,o=l.firstChild,o||(o=l.nextSibling,l=null);else{if(s==="OPTION"){if(o.hasAttribute("selected")){t=n;break}n++}o=o.nextSibling,!o&&l&&(o=l.nextSibling,l=null)}i.selectedIndex=t}}},U=1,nt=11,ot=3,lt=8;function C(){}function yi(i){if(i)return i.getAttribute&&i.getAttribute("id")||i.id}function gi(i){return function(t,n,o){if(o||(o={}),typeof n=="string")if(t.nodeName==="#document"||t.nodeName==="HTML"){var l=n;n=k.createElement("html"),n.innerHTML=l}else if(t.nodeName==="BODY"){var s=n;n=k.createElement("html"),n.innerHTML=s;var c=n.querySelector("body");c&&(n=c)}else n=pi(n);else n.nodeType===nt&&(n=n.firstElementChild);var r=o.getNodeKey||yi,p=o.onBeforeNodeAdded||C,f=o.onNodeAdded||C,A=o.onBeforeElUpdated||C,O=o.onElUpdated||C,M=o.onBeforeNodeDiscarded||C,G=o.onNodeDiscarded||C,ei=o.onBeforeElChildrenUpdated||C,ti=o.skipFromChildren||C,Xe=o.addChild||function(u,h){return u.appendChild(h)},ke=o.childrenOnly===!0,L=Object.create(null),J=[];function X(u){J.push(u)}function Qe(u,h){if(u.nodeType===U)for(var y=u.firstChild;y;){var m=void 0;h&&(m=r(y))?X(m):(G(y),y.firstChild&&Qe(y,h)),y=y.nextSibling}}function Q(u,h,y){M(u)!==!1&&(h&&h.removeChild(u),G(u),Qe(u,y))}function _e(u){if(u.nodeType===U||u.nodeType===nt)for(var h=u.firstChild;h;){var y=r(h);y&&(L[y]=h),_e(h),h=h.nextSibling}}_e(t);function Oe(u){f(u);for(var h=u.firstChild;h;){var y=h.nextSibling,m=r(h);if(m){var b=L[m];b&&oe(h,b)?(h.parentNode.replaceChild(b,h),Z(b,h)):Oe(h)}else Oe(h);h=y}}function ii(u,h,y){for(;h;){var m=h.nextSibling;(y=r(h))?X(y):Q(h,u,!0),h=m}}function Z(u,h,y){var m=r(h);if(m&&delete L[m],!y){var b=A(u,h);if(b===!1||(b instanceof HTMLElement&&(u=b,_e(u)),i(u,h),O(u),ei(u,h)===!1))return}u.nodeName!=="TEXTAREA"?ni(u,h):it.TEXTAREA(u,h)}function ni(u,h){var y=ti(u,h),m=h.firstChild,b=u.firstChild,T,F,N,te,B;e:for(;m;){for(te=m.nextSibling,T=r(m);!y&&b;){if(N=b.nextSibling,m.isSameNode&&m.isSameNode(b)){m=te,b=N;continue e}F=r(b);var ie=b.nodeType,w=void 0;if(ie===m.nodeType&&(ie===U?(T?T!==F&&((B=L[T])?N===B?w=!1:(u.insertBefore(B,b),F?X(F):Q(b,u,!0),b=B,F=r(b)):w=!1):F&&(w=!1),w=w!==!1&&oe(b,m),w&&Z(b,m)):(ie===ot||ie==lt)&&(w=!0,b.nodeValue!==m.nodeValue&&(b.nodeValue=m.nodeValue))),w){m=te,b=N;continue e}F?X(F):Q(b,u,!0),b=N}if(T&&(B=L[T])&&oe(B,m))y||Xe(u,B),Z(B,m);else{var Be=p(m);Be!==!1&&(Be&&(m=Be),m.actualize&&(m=m.actualize(u.ownerDocument||k)),Xe(u,m),Oe(m))}m=te,b=N}ii(u,b,F);var et=it[u.nodeName];et&&et(u,h)}var g=t,ee=g.nodeType,Ze=n.nodeType;if(!ke){if(ee===U)Ze===U?oe(t,n)||(G(t),g=vi(t,bi(n.nodeName,n.namespaceURI))):g=n;else if(ee===ot||ee===lt){if(Ze===ee)return g.nodeValue!==n.nodeValue&&(g.nodeValue=n.nodeValue),g;g=n}}if(g===n)G(t);else{if(n.isSameNode&&n.isSameNode(g))return;if(Z(g,n,ke),J)for(var Ae=0,oi=J.length;Ae<oi;Ae++){var Fe=L[J[Ae]];Fe&&Q(Fe,Fe.parentNode,!1)}}return!ke&&g!==t&&t.parentNode&&(g.actualize&&(g=g.actualize(t.ownerDocument||k)),t.parentNode.replaceChild(g,t)),g}}var Ei=gi(ai),st=Ei;var ki="data-blok-uid",_i="data-blok-focused",Oi="data-preserve-state",at=1;function Ce(i,e,t={}){let{keyAttribute:n=ki,focusedAttribute:o=_i,preserveStateAttribute:l=Oi,preserveElementAttributes:s=!1,onBeforeElUpdated:c}=t,r=t.focusedElement===void 0?i.querySelector(`[${o}="true"]`):t.focusedElement;if(r&&i.contains(r)){let p=r.getAttribute(n),f=p?e.querySelector(`[${n}="${Ci(p)}"]`):null;if(f)return f.setAttribute(o,"true"),rt(r,f,{keyAttribute:n,preserveStateAttribute:l,preserveElementAttributes:s,onBeforeElUpdated:c}),{scope:"focused"}}return rt(i,e,{keyAttribute:n,preserveStateAttribute:l,preserveElementAttributes:s,onBeforeElUpdated:c}),{scope:"root"}}function rt(i,e,t){i.isEqualNode(e)||st(i,e,{getNodeKey:n=>{if(n.nodeType!==at)return;let o=n;return o.getAttribute(t.keyAttribute)||o.id||void 0},onBeforeElUpdated:(n,o)=>n.hasAttribute(t.preserveStateAttribute)?!1:(Fi(n,o),t.preserveElementAttributes&&wi(n,o,t.keyAttribute),t.onBeforeElUpdated?.(n,o)??!0),onNodeAdded:Ai})}function Ai(i){if(i.nodeType!==at||i.nodeName!=="SCRIPT")return;let e=i,t=(e.ownerDocument??document).createElement("script");for(let n of Array.from(e.attributes))t.setAttribute(n.name,n.value);t.textContent=e.textContent,e.replaceWith(t)}function Fi(i,e){if(i.nodeName===e.nodeName)switch(i.nodeName){case"INPUT":{let t=i,n=e;t.type!=="file"&&t.value!==t.defaultValue&&(n.value=t.value),t.checked!==t.defaultChecked&&(n.checked=t.checked);return}case"TEXTAREA":{let t=i;t.value!==t.defaultValue&&(e.value=t.value);return}case"SELECT":{let t=i;if(t.multiple)return;let n=Array.from(t.options).find(o=>o.defaultSelected)?.value??t.options[0]?.value;t.value!==n&&(e.value=t.value);return}case"OPTION":{let t=i;t.selected!==t.defaultSelected&&(e.selected=t.selected);return}default:return}}var Bi=new Set(["value","checked","selected"]);function wi(i,e,t){i.getAttribute(t)===e.getAttribute(t)&&Array.from(i.attributes).forEach(n=>{n.name===t||Bi.has(n.name)||(!e.hasAttribute(n.name)||e.getAttribute(n.name)!==n.value)&&e.setAttribute(n.name,n.value)})}function Ci(i){return i.replace(/["\\]/g,e=>`\\${e}`)}function dt(i){console.error("[Storyblok] Live preview update failed:",i)}function Si(){window.location.reload()}function xi(i){let e=i.debounceMs??500,t=i.onError??dt,n=i.onReload??Si,o,l=null,s=!0,c=()=>{l?.abort(),o&&(clearTimeout(o),o=void 0)};return{handle:async f=>{if(!s||!f)return;if(f.action==="change"||f.action==="published"){c();try{n(f.action)}catch(O){f.story?t(O,f.story):dt(O)}return}if(f.action!=="input"||!f.story)return;c();let A=f.story;o=setTimeout(async()=>{let O=new AbortController;l=O;try{if(i.onBeforeUpdate?.(A)===!1)return;let M=await i.update({story:A,signal:O.signal});if(!s||O.signal.aborted||l!==O)return;Ce(i.currentRoot(),M,i.morph),i.onUpdated?.(A)}catch(M){if(O.signal.aborted||M instanceof Error&&M.name==="AbortError")return;t(M,A)}},e)},dispose:()=>{s&&(s=!1,c())}}}function R(){return typeof window<"u"}var Mi=["_storyblok","_storyblok_c","_storyblok_tk[space_id]"];function z(i,e={}){let t=i.searchParams;return!(!Mi.every(n=>t.has(n))||e.spaceId&&t.get("_storyblok_tk[space_id]")!==e.spaceId)}var ge;function Kt(){return ge||(ge=Promise.resolve().then(()=>(jt(),Wt)).catch(i=>{throw ge=void 0,i})),ge}function Gt(){return R()?Kt().then(()=>{}):Promise.resolve()}async function He(i){if(!R())throw new Error("Cannot load Storyblok bridge: window is undefined (server-side environment)");let{default:e}=await Kt(),t=(o,l)=>console.warn(`[Storyblok] \`window.${o}\` is deprecated and will be removed in a future version. Use \`${l}\` from \`@storyblok/live-preview\` instead.`),n=o=>{if(!z(new URL(window.location.href))){console.warn("[Storyblok] You are not in Draft Mode or in the Visual Editor.");return}o()};return"StoryblokBridge"in window||Object.defineProperty(window,"StoryblokBridge",{get(){return t("StoryblokBridge","loadStoryblokBridge"),e},set(o){Object.defineProperty(window,"StoryblokBridge",{value:o,writable:!0,configurable:!0})},configurable:!0}),"storyblokRegisterEvent"in window||Object.defineProperty(window,"storyblokRegisterEvent",{get(){return t("storyblokRegisterEvent","onStoryblokEditorEvent"),n},set(o){Object.defineProperty(window,"storyblokRegisterEvent",{value:o,writable:!0,configurable:!0})},configurable:!0}),new e(i)}var V,sn=["customParent","resolveLinks","preventClicks","fallbackLang"];function Jt(i){return i==null}function rn(i){try{return new URL(i),!0}catch{return!1}}function qe(i,e,t){i.warnedKeys.has(e)||(i.warnedKeys.add(e),console.warn(t))}function Qt(i){return typeof i=="string"?i.split(",").map(e=>e.trim()).filter(Boolean):Array.isArray(i)?i.filter(e=>typeof e=="string"):[]}function We(i){let e={},t=new Set,n=[...i.subscriberOptions.values()];for(let o of n)for(let l of Qt(o.resolveRelations))t.add(l);t.size>0&&(e.resolveRelations=[...t]);for(let o of n){o.initOnlyOnce!==void 0&&o.initOnlyOnce!==!1&&qe(i,"initOnlyOnce",'[Storyblok] Live preview option "initOnlyOnce" ignored; shared bridges always use false.');let l=o.preventClicks;l===!0?e.preventClicks=!0:l===!1&&e.preventClicks===void 0&&(e.preventClicks=!1)}for(let o of["customParent","resolveLinks","fallbackLang"])for(let l of n){let s=l[o];if(!Jt(s)){if(o==="customParent"&&typeof s=="string"&&!rn(s)){qe(i,"customParent:invalid",`[Storyblok] Live preview option "customParent" ignored: "${s}" is not an absolute URL.`);continue}Jt(e[o])?e[o]=s:e[o]!==s&&qe(i,o,`[Storyblok] Conflicting live preview option "${o}" ignored; using the first value.`)}}return e}function Xt(i){return new Set(Qt(i?.resolveRelations))}function je(i,e){for(let o of sn)if((i?.[o]??null)!==(e?.[o]??null))return!1;let t=Xt(i),n=Xt(e);if(t.size!==n.size)return!1;for(let o of t)if(!n.has(o))return!1;return!0}function Ke(i,e){let t=i.subscribers.delete(e);return i.subscriberOptions.delete(e),i.errorHandlers.delete(e),i.changeHandlers.delete(e),i.settled.delete(e),t}function Ee(i){i.subscribers.size>0||(i.bridge?.destroy(),i.bridge=void 0,i.appliedOptions=void 0,i.settled.clear(),!i.reconciling&&(i.bridgePromise=void 0,V===i&&(V=void 0)))}function Zt(i,e){let t=!1;for(let n of i){if(!n){t||(console.error("[Storyblok] Live preview failed to load the Preview Bridge:",e),t=!0);continue}try{n(e)}catch(o){console.error("[Storyblok] Live preview onError handler threw:",o)}}}function an(i,e){let t=[...i.subscribers.keys()],n=t.filter(s=>!i.settled.has(s)),o=n.length>0?n:t,l=o.map(s=>i.errorHandlers.get(s));for(let s of o)Ke(i,s);i.settled.clear(),i.bridgePromise=void 0,i.subscribers.size===0?Ee(i):Ge(i),Zt(l,e)}function dn(i){if(i.subscribers.size===0){Ee(i);return}Ge(i)}function cn(i,e){e.on(["input","change","published"],t=>{if(t){if(t.action==="input"&&t.story){let n=t.story;for(let o of i.subscribers.values())try{o(n)}catch(l){console.error("[Storyblok] Live preview subscriber threw:",l)}return}(t.action==="change"||t.action==="published")&&un(i,t)}})}function un(i,e){if(i.subscribers.size===0)return;let t=[...i.changeHandlers.values()];if(!t.every(n=>n!==void 0)){window.location.reload();return}for(let n of t)try{n(e)}catch(o){console.error("[Storyblok] Live preview onChange handler threw:",o)}}function Ye(i){throw i.reconciling=!1,Ee(i),new Error("[Storyblok] Live preview subscription was removed before the bridge loaded")}async function hn(i){try{for(;i.subscribers.size===0&&Ye(i),!(i.bridge&&je(We(i),i.appliedOptions));){await Gt(),i.subscribers.size===0&&Ye(i);let e=We(i);if(i.bridge&&je(e,i.appliedOptions))continue;i.bridge?.destroy(),i.bridge=void 0,i.appliedOptions=void 0;let t=await He({...e,initOnlyOnce:!1});i.subscribers.size===0&&(t.destroy(),Ye(i)),cn(i,t),i.bridge=t,i.appliedOptions=e}if(!i.bridge)throw new Error("[Storyblok] Live preview bridge was not created");return i.reconciling=!1,i.settled=new Set(i.subscribers.keys()),i.bridge}catch(e){throw i.reconciling&&(i.reconciling=!1,an(i,e)),e}}function Ge(i){if(i.bridgePromise){if(i.reconciling)return i.bridgePromise;if(i.bridge&&je(We(i),i.appliedOptions))return i.settled=new Set(i.subscribers.keys()),i.bridgePromise}i.reconciling=!0;let e=hn(i);return i.bridgePromise=e,e.catch(()=>{}),e}function fn(){return V||(V={subscribers:new Map,subscriberOptions:new Map,errorHandlers:new Map,changeHandlers:new Map,settled:new Set,reconciling:!1,warnedKeys:new Set},V)}function mn(i,e){if(!R()||!z(new URL(window.location.href)))return;let t=fn(),n=Symbol(),{onChange:o,onError:l,...s}=e??{};t.subscriberOptions.set(n,s),t.errorHandlers.set(n,l),t.changeHandlers.set(n,o),t.subscribers.set(n,c=>i(c));try{Ge(t)}catch(c){throw Ke(t,n),Ee(t),c}return()=>{Ke(t,n)&&dn(t)}}function Je(i,e){try{return mn(i,e)??(()=>{})}catch(t){return Zt([e?.onError],t),()=>{}}}var pn="data-blok-f";function bn(i){return typeof i=="string"&&i?{[pn]:i}:{}}function tl(){return Je(()=>{})}export{xi as createLivePreviewHandler,bn as editableField,R as isBrowser,z as isInEditor,He as loadStoryblokBridge,Ce as morphStoryblokDom,Je as onStoryblokEditorEvent,tl as startStoryblokPreview,ri as storyblokEditable};
