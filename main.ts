let f=require('fs'),d=f.readdirSync('/input')[0];f.writeFileSync('/output/'+d.replace(/..$/,'out'),f.readFileSync('/input/'+d,'utf8').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
