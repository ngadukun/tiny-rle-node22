f=require('fs'),[a]=f.globSync('/input/*')
f.writeFileSync(`/output${a.slice(6,-2)}out`,`${f.readFileSync(a)}`.replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))