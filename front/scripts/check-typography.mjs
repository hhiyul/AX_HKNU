import {chromium} from '@playwright/test';
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1920,height:1080}});
await page.goto('http://127.0.0.1:5173/#184:15512');await page.locator('.auth-page').waitFor();
await page.evaluate(async()=>{const root=document.createElement('div');root.id='font-check';root.style.cssText='position:fixed;top:0;left:0;z-index:99999;background:white';root.innerHTML='<span id="font-ko">한글 프리텐다드</span><span id="font-en">English Raleway</span><span id="font-digits">2026 1234567890</span><span id="font-mixed">SNS 작업 2026</span><span id="font-compiled" class="font-[\'Pretendard:Bold\']">English 123 한글</span>';document.body.append(root);await document.fonts.ready;});
const session=await page.context().newCDPSession(page);await session.send('DOM.enable');await session.send('CSS.enable');const {root}=await session.send('DOM.getDocument');
const results={};for(const id of ['ko','en','digits','mixed','compiled']){const {nodeId}=await session.send('DOM.querySelector',{nodeId:root.nodeId,selector:'#font-'+id});results[id]=(await session.send('CSS.getPlatformFontsForNode',{nodeId})).fonts.map(f=>({family:f.familyName,glyphs:f.glyphCount,custom:f.isCustomFont}));}
for(const id of ['ko','digits'])if(results[id].some(f=>!f.family.includes('Pretendard')))throw Error(id+' must exclusively use Pretendard: '+JSON.stringify(results));
if(!results.en.some(f=>f.family.includes('Raleway')))throw Error('English missing Raleway: '+JSON.stringify(results));
for(const id of ['mixed','compiled'])if(!results[id].some(f=>f.family.includes('Pretendard'))||!results[id].some(f=>f.family.includes('Raleway')))throw Error('Mixed glyph fallback failed: '+JSON.stringify(results));
await page.locator('#font-check').evaluate(n=>n.remove());await page.screenshot({path:'/tmp/ax-typography-login.png'});console.log('PASS actual rendered fonts',JSON.stringify(results));await browser.close();
