import{readFileSync as r,writeFileSync as w,readdirSync as e}from'fs';let d=e('/input')[0];w('/output/'+d.slice(0,-2)+'out',r('/input/'+d,'utf8').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
