const fs=require("fs"),i=process.env.MAKEFUN_INPUT_DIR||"/input",o=process.env.MAKEFUN_OUTPUT_DIR||"/output",n=fs.readdirSync(i)[0],b=fs.readFileSync(i+"/"+n)
for(let j=0;j<b.length;j++){let c=b[j]|32;if(c>96&&c<123)b[j]^=32}
fs.mkdirSync(o,{recursive:true})
fs.writeFileSync(o+"/"+n.slice(0,-2)+"out",b)
