// Keep the existing administrator session on its own origin. No tokens or copy
// pass through the public newsletter page.
const page=location.pathname.match(/^\/letter([0-9]{3,6})\.html$/);
const issue=page?.[1]||new URLSearchParams(location.search).get("issue");
const editor=new URL("https://note.questionschool.net/letter-admin");
if(issue && /^[0-9]{3,6}$/.test(issue))editor.searchParams.set("issue",issue);
if(page)editor.searchParams.set("preview","1");
document.querySelector("iframe").src=editor.href;
