(() => {
 const key="office_ai_local_tasks_v1";
 const form=document.getElementById("task-form"),title=document.getElementById("task-title"),owner=document.getElementById("task-owner"),list=document.getElementById("task-list");
 const read=()=>{try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return []}};
 const save=items=>localStorage.setItem(key,JSON.stringify(items));
 const render=()=>{
  const items=read();document.getElementById("total").textContent=items.length;
  document.getElementById("active").textContent=items.filter(x=>!x.done).length;
  document.getElementById("done").textContent=items.filter(x=>x.done).length;
  list.replaceChildren();
  if(!items.length){const p=document.createElement("p");p.className="empty";p.textContent="لا توجد مهام محفوظة على هذا الجهاز حتى الآن.";list.append(p);return}
  items.forEach(item=>{
   const row=document.createElement("div");row.className="task";
   const info=document.createElement("div"),name=document.createElement("strong"),meta=document.createElement("small"),actions=document.createElement("div"),toggle=document.createElement("button"),remove=document.createElement("button");
   name.textContent=item.title; if(item.done)name.style.textDecoration="line-through";
   meta.textContent=item.owner+" • "+(item.done?"مكتملة":"قيد التنفيذ");
   info.append(name,meta);toggle.textContent=item.done?"إعادة فتح":"إنهاء";remove.textContent="حذف";
   toggle.addEventListener("click",()=>{const a=read(),x=a.find(y=>y.id===item.id);if(x)x.done=!x.done;save(a);render()});
   remove.addEventListener("click",()=>{save(read().filter(x=>x.id!==item.id));render()});
   actions.append(toggle,remove);row.append(info,actions);list.append(row);
  });
 };
 form.addEventListener("submit",e=>{e.preventDefault();const value=title.value.trim();if(!value)return;const items=read();items.unshift({id:Date.now().toString(36),title:value,owner:owner.value,done:false});save(items);title.value="";render()});
 render();
})();