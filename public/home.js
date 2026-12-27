const note="https://note.questionschool.net";
const stats=document.getElementById("stats");
const reader=document.getElementById("reader");
const statusLine=document.getElementById("letter-status");
window.addEventListener("message",event=>{
  const msg=event.data;
  if(event.origin!==note||!msg)return;
  if(event.source===reader.contentWindow){
    if(msg.type==="news:height"&&Number.isSafeInteger(msg.height)&&msg.height>0){
      reader.height=String(msg.height);
    }
    if(msg.type==="news:login")reader.scrollIntoView({block:"start"});
    return;
  }
  if(event.source!==stats.contentWindow)return;
  if(msg.type==="news:stats"){
    stats.height=msg.visible===true?"48":"0";
    stats.setAttribute("aria-hidden",String(msg.visible!==true));
  }
  // Keep the current letter open if a new edition appears during a reply.
  if(reader.hasAttribute("src"))return;
  if(msg.type==="news:unavailable")statusLine.textContent="최근 편지를 불러오지 못했습니다. 새로고침해 주세요.";
  if(msg.type!=="news:latest"||!/^(?!000$)(?:\d{3}|[1-9]\d{3,5})$/.test(msg.issue))return;
  reader.title="최근 편지 제"+Number(msg.issue)+"호와 답신";
  reader.src=note+"/letter-admin?preview=1&inline=1&issue="+msg.issue;
  statusLine.hidden=true;
  reader.hidden=false;
});
stats.src=note+"/letter-admin?stats=1";
