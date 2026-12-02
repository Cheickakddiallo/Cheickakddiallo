const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:Number(process.argv[3]||2100),height:Number(process.argv[4]||1800)}});
await p.goto('file://'+process.cwd()+'/'+process.argv[2]);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:process.argv[5]||'/tmp/claude-0/-home-user-Cheickakddiallo/c4bbbef5-f81e-5aad-b2d6-7e30354f5111/scratchpad/preview.png',fullPage:true});await b.close()})();
