let{readFileSync:r,writeFileSync:w,readdirSync:e}=require('fs'),d=e('/input')[0];w('/output/'+d.replace(/..$/,'out'),r('/input/'+d,'utf8').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
