let f=require('fs'),d=f.readdirSync('/input')[0];f.writeFileSync('/output/'+d.replace(/..$/,'out'),f.readFileSync('/input/'+d,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
// v6
// r23
