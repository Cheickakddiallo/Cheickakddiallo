const {chromium}=require('playwright');const {spawn}=require('child_process');const fs=require('fs');
(async()=>{const v=process.argv[2],fps=30;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.cwd()+'/video.html?v='+v);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
const conf=await p.evaluate(()=>({dur:CONF.dur,taps:CONF.taps.map(t=>t[0]),sfx:CONF.sfx}));
fs.writeFileSync(`/tmp/claude-0/-home-user-Cheickakddiallo/c4bbbef5-f81e-5aad-b2d6-7e30354f5111/scratchpad/${v}.json`,JSON.stringify(conf));
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium',`/tmp/claude-0/-home-user-Cheickakddiallo/c4bbbef5-f81e-5aad-b2d6-7e30354f5111/scratchpad/${v}_silent.mp4`],{stdio:['pipe','ignore','inherit']});
const n=Math.round(conf.dur*fps);
for(let i=0;i<n;i++){await p.evaluate(t=>render(t),i/fps);const buf=await p.screenshot({type:'jpeg',quality:94});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',v,n)})();
