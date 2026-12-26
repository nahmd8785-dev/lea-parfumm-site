const questions=[
 {key:"audience",title:"لمن تبحث عن العطر؟",hint:"اختر الفئة المناسبة",opts:[["women","نسائي","عطور نسائية"],["men","رجالي","عطور رجالية"],["unisex","للجنسين","عطور مشتركة"]]},
 {key:"scent",title:"أي نوع من الروائح تفضّل؟",hint:"يمكنك اختيار أكثر من نوع",multi:true,opts:[["fresh","منعش","حمضيات وهواء نظيف"],["sweet","حلو","فانيليا وروائح دافئة"],["floral","زهري","ورد وياسمين"],["woody","خشبي","خشب وأرز"],["oriental","شرقي","عنبر وتوابل"],["musky","مسكي","مسك ناعم ونظيف"]]},
 {key:"season",title:"متى تفضّل استخدام العطر؟",hint:"اختر الموسم الأقرب لك",opts:[["summer","الصيف","أجواء دافئة"],["winter","الشتاء","أجواء باردة"],["all","طوال السنة","لكل المواسم"]]},
 {key:"time",title:"متى تستخدم العطر غالباً؟",hint:"اختر وقت الاستخدام",opts:[["day","نهاراً","الصباح والنهار"],["evening","مساءً","بعد الغروب"],["night","ليلاً","السهرات والليل"],["any","في جميع الأوقات","دون وقت محدد"]]},
 {key:"occasion",title:"لأي مناسبة تريد العطر؟",hint:"اختر الاستخدام الأساسي",opts:[["daily","للاستخدام اليومي","كل يوم"],["work","للعمل","أنيق وهادئ"],["events","للمناسبات","لحظات مميزة"],["outing","للخروج والسهرات","إطلالة مسائية"]]},
 {key:"strength",title:"ما قوة الرائحة التي تفضّلها؟",hint:"اختر مستوى الفوحان",opts:[["light","خفيفة","ناعمة وقريبة"],["medium","متوسطة","متوازنة"],["strong","قوية","واضحة ولافتة"]]}
];
let step=0,answers={};const $=id=>document.getElementById(id);
function render(){const q=questions[step];$("stepLabel").textContent=`السؤال ${step+1} من ${questions.length}`;$("progress").style.width=((step+1)/questions.length*100)+"%";
$("questionArea").innerHTML=`<h2 class="question-title">${q.title}</h2><div class="hint">${q.hint}</div><div class="choices">${q.opts.map(([v,t,d])=>`<button class="choice ${(q.multi?(answers[q.key]||[]).includes(v):answers[q.key]===v)?"selected":""}" data-value="${v}">${t}<small>${d}</small></button>`).join("")}</div>`;
document.querySelectorAll(".choice").forEach(b=>b.onclick=()=>{const v=b.dataset.value;if(q.multi){let a=answers[q.key]||[];answers[q.key]=a.includes(v)?a.filter(x=>x!==v):[...a,v]}else answers[q.key]=v;render()});
$("backBtn").disabled=step===0;$("nextBtn").textContent=step===questions.length-1?"عرض النتائج":"التالي";}
$("startBtn").onclick=()=>{$("quiz").classList.remove("hidden");$("results").classList.add("hidden");$("startBtn").parentElement.classList.add("hidden");render();$("quiz").scrollIntoView({behavior:"smooth"})};
$("backBtn").onclick=()=>{if(step>0){step--;render()}};
$("nextBtn").onclick=()=>{const q=questions[step];if(!answers[q.key]||(Array.isArray(answers[q.key])&&!answers[q.key].length)){alert("يرجى اختيار إجابة للمتابعة");return}if(step<questions.length-1){step++;render()}else showResults()};
function showResults(){ $("quiz").classList.add("hidden");$("results").classList.remove("hidden");$("summary").textContent="تم تسجيل تفضيلاتك. نبحث عن العطور المتوفرة التي تناسب اختياراتك.";
const products=Array.isArray(window.LEA_INVENTORY)?window.LEA_INVENTORY:[];const matches=products.filter(p=>p.inStock!==false).map(p=>{let score=0;["audience","season","time","occasion","strength"].forEach(k=>{if(p[k]==="any"||p[k]===answers[k]||(answers[k]==="all"&&p.season==="all"))score++});(answers.scent||[]).forEach(s=>{if((p.scents||[]).includes(s))score++});return {...p,score}}).filter(p=>p.score>0).sort((a,b)=>b.score-a.score).slice(0,5);
$("matches").innerHTML=matches.length?matches.map(p=>`<div class="match"><strong>${p.name}</strong><p>${p.description||"قد يناسب تفضيلاتك."}</p></div>`).join(""):`<div class="empty">لم تتم إضافة المنتجات إلى الكتالوج بعد.<br>سيتم عرض اقتراحات LEA هنا بعد إضافة منتجات المخزون وخصائصها.</div>`;$("results").scrollIntoView({behavior:"smooth"})}
$("restartBtn").onclick=()=>{step=0;answers={};$("results").classList.add("hidden");$("quiz").classList.remove("hidden");render()};
