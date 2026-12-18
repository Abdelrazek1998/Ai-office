(() => {
 const key="office_ai_local_tasks_v1";
 const form=document.getElementById("task-form"),title=document.getElementById("task-title"),owner=document.getElementById("task-owner"),list=document.getElementById("task-list"),storageError=document.getElementById("storage-error");
 let storageReadFailed=false;
 const showStorageError=message=>{if(storageError){storageError.textContent=message;storageError.hidden=false}};
 const read=()=>{
  try{
   const raw=localStorage.getItem(key);
   if(raw===null){storageReadFailed=false;if(storageError)storageError.hidden=true;return []}
   const items=JSON.parse(raw);
   if(!Array.isArray(items)||!items.every(x=>x&&typeof x.id==="string"&&typeof x.title==="string"&&typeof x.owner==="string"&&typeof x.done==="boolean"))throw new Error("Invalid task data");
   storageReadFailed=false;
   if(storageError)storageError.hidden=true;
   return items;
  }catch{
   storageReadFailed=true;
   showStorageError("تعذر قراءة المهام المحفوظة أو أن بياناتها غير سليمة. لم يتم اعتبار القائمة فارغة، وتم إيقاف أي تعديل حتى لا تُستبدل البيانات الموجودة.");
   return [];
  }
 };
 const save=items=>{
  if(storageReadFailed){showStorageError("لم يتم حفظ التغيير لأن قراءة البيانات السابقة فشلت. لن يتم استبدال البيانات الموجودة.");return false}
  try{localStorage.setItem(key,JSON.stringify(items));if(storageError)storageError.hidden=true;return true}
  catch{showStorageError("تعذر حفظ المهمة في تخزين المتصفح. تحقق من مساحة التخزين أو إعدادات الخصوصية، ولم يتم تأكيد حفظ التغيير.");return false}
 };
 const render=()=>{
  const items=read();document.getElementById("total").textContent=items.length;
  document.getElementById("active").textContent=items.filter(x=>!x.done).length;
  document.getElementById("done").textContent=items.filter(x=>x.done).length;
  list.replaceChildren();
  if(!items.length){const p=document.createElement("p");p.className="empty";p.textContent=storageReadFailed?"تعذر عرض المهام المحفوظة بسبب مشكلة في القراءة.":"لا توجد مهام محفوظة على هذا الجهاز حتى الآن.";list.append(p);return}
  items.forEach(item=>{
   const row=document.createElement("div");row.className="task";
   const info=document.createElement("div"),name=document.createElement("strong"),meta=document.createElement("small"),actions=document.createElement("div"),toggle=document.createElement("button"),remove=document.createElement("button");
   name.textContent=item.title;if(item.done)name.style.textDecoration="line-through";
   meta.textContent=item.owner+" • "+(item.done?"مكتملة":"قيد التنفيذ");
   info.append(name,meta);toggle.type="button";remove.type="button";toggle.textContent=item.done?"إعادة فتح":"إنهاء";remove.textContent="حذف";
   toggle.addEventListener("click",()=>{const current=read(),x=current.find(y=>y.id===item.id);if(x)x.done=!x.done;if(save(current))render()});
   remove.addEventListener("click",()=>{if(save(read().filter(x=>x.id!==item.id)))render()});
   actions.append(toggle,remove);row.append(info,actions);list.append(row);
  });
 };
 form.addEventListener("submit",e=>{e.preventDefault();const value=title.value.trim();if(!value)return;const items=read();if(storageReadFailed)return;items.unshift({id:Date.now().toString(36),title:value,owner:owner.value,done:false});if(save(items)){title.value="";render()}});
 render();
})();