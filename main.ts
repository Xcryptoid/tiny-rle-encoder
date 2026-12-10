f=require('fs'),d='/input/',[i]=f.readdirSync(d),f.writeFileSync('/output/'+i.slice(0,-3)+'.out',(f.readFileSync(d+i)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
