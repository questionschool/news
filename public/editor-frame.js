// Keep the existing administrator session on its own origin. No tokens or copy
// pass through the public newsletter page.
const page=location.pathname.match(/^\/letter([0-9]{3,6})\.html$/);
const issue=page?.[1]||new URLSearchParams(location.search).get("issue");
const editor=new URL("https://note.questionschool.net/letter-admin");
if(issue && /^[0-9]{3,6}$/.test(issue))editor.searchParams.set("issue",issue);
if(!page&&new URLSearchParams(location.search).get("new")==="1")editor.searchParams.set("new","1");
if(!page&&new URLSearchParams(location.search).get("preview")==="1")editor.searchParams.set("view","preview");
if(page&&issue==="003"){
  location.replace("/2027letter001.html");
}else if(page){
  editor.searchParams.set("preview","1");
  const title="질문술사의 편지 · 제"+Number(issue)+"호";
  if(!document.querySelector('link[rel="canonical"]'))document.title=title;
  document.querySelector("iframe").title=title;
}
if(!page||issue!=="003")document.querySelector("iframe").src=editor.href;
