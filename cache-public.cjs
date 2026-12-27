// Materialize email-safe image URLs using only the anonymous, public reader.
const fs=require("node:fs"),assert=require("node:assert/strict");
const base="https://firestore.googleapis.com/v1/projects/questionschool-note-2027/databases/(default)/documents/newsletterIssues/";
async function get(name){
  const r=await fetch(base+name);
  if(!r.ok)throw Error("Public read failed "+r.status+" "+name);
  return (await r.json()).fields;
}
async function cache(issue){
  assert(/^[0-9]{3,6}$/.test(issue));
  const article=await get(issue);
  assert(article.public?.booleanValue&&article.status.stringValue==="published");
  const keys=new Set(Array.from(article.body.stringValue.matchAll(/^!\[[^\]\n]+\]\(([a-z0-9]{1,48})\)[ \t]*$/gm),m=>m[1]));
  for(const key of keys){
    const path=issue+"/images/"+key;
    const first=await get(path),count=Number(first.parts.integerValue);
    const ext={"image/jpeg":"jpg","image/png":"png","image/webp":"webp"}[first.mime.stringValue];
    assert(ext&&Number.isInteger(count)&&count>=1&&count<=8);
    const parts=[first];
    for(let i=1;i<count;i++)parts.push(await get(path+"-"+i));
    const buffer=Buffer.concat(parts.map(part=>Buffer.from(part.content.bytesValue,"base64")));
    const dir=__dirname+"/public/letters/"+issue;
    fs.mkdirSync(dir,{recursive:true});
    fs.writeFileSync(dir+"/"+key+"."+ext,buffer);
  }
  console.log("Public issue",issue,"cached",keys.size,"images. No mail sent.");
}
cache(process.argv[2]||"001").catch(e=>{console.error(e.message);process.exitCode=1});
