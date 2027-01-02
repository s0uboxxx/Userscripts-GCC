// ==UserScript==
// @name        Twitterᴾˡᵘˢ
// @name:zh-TW  Twitterᴾˡᵘˢ
// @name:zh-CN  Twitterᴾˡᵘˢ
// @name:ja     Twitterᴾˡᵘˢ
// @namespace   https://github.com/Pixmi/twitter-plus
// @version     0.5.1
// @description         Enhance the X(Twitter) user experience. View original quality images and customize the removal of spam tweets.
// @description:zh-TW   增強 X(Twitter) 使用體驗。讀取原始畫質圖片、自定義移除垃圾推文。
// @description:zh-CN   增强 X(Twitter) 使用体验。读取原始画质图片、自定义移除垃圾推文。
// @description:ja      X（Twitter）のユーザー体験を向上させる。オリジナル品質の画像を表示し、スパムツイートの削除をカスタマイズする。
// @author      Pixmi
// @homepage    https://github.com/Pixmi/twitter-plus
// @supportURL  https://github.com/Pixmi/twitter-plus/issues
// @icon        https://www.google.com/s2/favicons?sz=64&domain=twitter.com
// @match       https://x.com/*
// @match       https://twitter.com/*
// @match       https://mobile.twitter.com/*
// @match       https://pbs.twimg.com/media/*
// @require     https://openuserjs.org/src/libs/sizzle/GM_config.js
// @grant       GM_setValue
// @grant       GM_getValue
// @grant       GM_addStyle
// @grant       GM_registerMenuCommand
// @license     MPL-2.0
// @noframes
// @compatible  Chrome
// @compatible  Firefox
// @downloadURL https://raw.githubusercontent.com/s0uboxxx/Userscripts-GCC/release/release/TwitterE1B4BECBA1E1B598CBA2.user.js
// @updateURL https://raw.githubusercontent.com/s0uboxxx/Userscripts-GCC/release/release/TwitterE1B4BECBA1E1B598CBA2.meta.js
// ==/UserScript==
GM_addStyle('\niframe#twitter_plus_setting {\n    max-width: 300px !important;\n    max-height: 350px !important;\n}\n/* collapse instead of display: none, X\'s virtual list ignores rows without height and leaves a blank space. */\n[data-twitter-plus-hidden] {\n    height: 1px !important;\n    min-height: 0 !important;\n    padding: 0 !important;\n    border: 0 !important;\n    overflow: hidden !important;\n    visibility: hidden !important;\n}\n/* legacy layout */\n[data-testid="cellInnerDiv"][data-twitter-plus-hidden] {\n    display: none !important;\n}'),function(){"use strict";const t=t=>{const e=t.match(/^https:\/\/pbs\.twimg\.com\/media\/([\w-]+)(?:\.(\w+))?/);if(!e)return!1;let n=e[2]||t.match(/[?&]format=(\w+)/)?.[1];return!!/^(jpg|jpeg|png|webp)$/.test(n)&&("webp"==n&&(n="jpg"),`https://pbs.twimg.com/media/${e[1]}.${n}?name=orig`)};if("pbs.twimg.com"==location.hostname){const e=t(location.href);e&&e!=location.href&&location.replace(e)}else{const e=Number(GM_getValue("MAX_HASHTAGS",20)),n=GM_getValue("OUT_HASHTAGS","#tag1,#tag2").split(",").map(t=>t.trim()).filter(Boolean),i=GM_getValue("HIDE_ADS",!1),a=new WeakMap,r=new Set,o=e=>{const n=t(e.src);if(!n||r.has(n))return;const i=e.src,o=e.getAttribute("srcset");(i!=n||null!==o&&o!=n)&&(a.set(e,{src:i,srcset:o}),e.src=n,null!==o&&(e.srcset=n))},s=e=>{const n=a.get(e),i=t(e.src);n&&e.src==i&&(r.add(i),a.delete(e),e.src=n.src,null!==n.srcset&&(e.srcset=n.srcset))},l=i||e>0||n.length>0,c=t=>{const e=t.matches("article")?t:t.querySelector("article"),n=e?.wrappedJSObject||e,i=n&&Object.keys(n).find(t=>t.startsWith("__reactFiber$"));let a=i&&n[i];for(let t=0;a&&"li"!=a.type&&t<12;t++){if(a.memoizedProps?.promotion)return!0;a=a.return}return!1},d=t=>{const i=Array.from(t.querySelectorAll('a[href^="/hashtag/"]'),t=>t.textContent.trim());return e>0&&i.length>=e||i.some(t=>n.includes(t))},g=t=>t.closest('[data-testid="cellInnerDiv"]')||t.closest("[data-navigation-stop]")||t,p=t=>{t.toggleAttribute("data-twitter-plus-hidden",i&&c(t)||d(t))},m=(t,e)=>{if("IMG"==t.nodeName)return o(t);if(t.querySelectorAll("img").forEach(o),l){for(let n=t.closest("article");n;n=n.parentElement?.closest("article"))e.add(g(n));t.querySelectorAll("article").forEach(t=>e.add(g(t)))}},u=t=>{const e=new Set;for(const n of t)if("attributes"!=n.type)for(const t of n.addedNodes)t.nodeType==Node.ELEMENT_NODE&&m(t,e);else"IMG"==n.target.nodeName&&o(n.target);e.forEach(p)};window.addEventListener("error",t=>{"IMG"==t.target.nodeName&&s(t.target)},!0);new MutationObserver(u).observe(document.body,{attributes:!0,attributeFilter:["src","srcset"],childList:!0,subtree:!0});const _=new Set;m(document.body,_),_.forEach(p),window.addEventListener("contextmenu",e=>{"IMG"==e.target.nodeName&&t(e.target.src)&&e.stopImmediatePropagation()},!0)}}();const loadSettings=()=>{config.set("MAX_HASHTAGS",GM_getValue("MAX_HASHTAGS",20)),config.set("OUT_HASHTAGS",GM_getValue("OUT_HASHTAGS","#tag1,#tag2")),config.set("HIDE_ADS",GM_getValue("HIDE_ADS",!1))};GM_registerMenuCommand("Setting",()=>{config.isOpen||(loadSettings(),config.open())});const config=new GM_config({id:"twitter_plus_setting",css:"\n        #twitter_plus_setting_wrapper {\n            height: 100%;\n            display: flex;\n            flex-direction: column;\n        }\n        #twitter_plus_setting_section_0 {\n            flex: 1;\n        }\n        #twitter_plus_setting_buttons_holder {\n            text-align: center;\n        }\n        .config_var {\n            display: flex;\n            flex-direction: column;\n            margin-bottom: 1rem !important;\n        }\n        #twitter_plus_setting_HIDE_ADS_var {\n            flex-direction: row;\n            align-items: center;\n        }\n    ",title:"Remove Spam",fields:{MAX_HASHTAGS:{label:"When exceeding how many hashtags?",type:"number",title:"input 0 to disable",min:0,max:100,default:20},OUT_HASHTAGS:{label:"When containing which hashtags?",type:"textarea",title:"Must include # and separated by commas.",default:"#tag1,#tag2"},HIDE_ADS:{label:"[Experimental] Hide promoted tweets",type:"checkbox",title:"Reload the page after saving.",default:!1}},events:{init:()=>loadSettings(),save:()=>{GM_setValue("OUT_HASHTAGS",config.get("OUT_HASHTAGS")),GM_setValue("MAX_HASHTAGS",config.get("MAX_HASHTAGS")),GM_setValue("HIDE_ADS",config.get("HIDE_ADS")),config.close()}}});