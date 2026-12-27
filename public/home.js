const note="https://note.questionschool.net";
const stats=document.getElementById("stats");
const reader=document.getElementById("reader");
const toggle=document.querySelector(".read-actions button");
let issue="001";
toggle.hidden=false;
toggle.addEventListener("click",()=>{
  const expand=reader.hidden;
  reader.hidden=!expand;
  toggle.setAttribute("aria-expanded",String(expand));
  toggle.textContent=expand?"편지 접기":"여기서 펼쳐 읽기";
  if(!expand)return;
  if(!reader.src)reader.src=note+"/letter-admin?preview=1&issue="+issue;
  toggle.scrollIntoView({block:"start"});
});
window.addEventListener("message",e=>{
  if(e.origin!==note||e.source!==stats.contentWindow||!e.data)return;
  const msg=e.data;
  if(msg.type==="news:stats"){
    stats.height=msg.visible===true?"48":"0";
    stats.setAttribute("aria-hidden",String(msg.visible!==true));
  }
  if(msg.type!=="news:latest"||!/^\d{3,6}$/.test(msg.issue)||typeof msg.subject!=="string"||typeof msg.excerpt!=="string")return;
  if(reader.src&&issue!==msg.issue)return;
  issue=msg.issue;
  document.querySelector(".issue-label span").textContent="제"+Number(issue)+"호";
  document.querySelector("#latest-title a").textContent=msg.subject;
  document.querySelector(".latest p").textContent=msg.excerpt;
  document.querySelectorAll(".latest a").forEach(a=>a.href="/letter"+issue+".html");
});
