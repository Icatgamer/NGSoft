const files = [
{
title: "نرم‌افزار مدیریت دانلود من",
category: "نرم‌افزار",
desc: "نسخه‌ی کم‌حجم و فارسی مدیریت دانلود با قابلیت توقف و ادامه",
version: "v2.1",
size: "8.4 مگابایت",
image: "https://picsum.photos/seed/app1/600/400",
file: "files/download-manager.zip"
},
{
title: "بازی پازل دوبعدی",
category: "بازی",
desc: "بازی کم‌حجم ساخته‌شده با یونیتی، مناسب ویندوز",
version: "v1.0",
size: "45 مگابایت",
image: "https://picsum.photos/seed/game1/600/400",
file: "files/puzzle-game.zip"
},
{
title: "اپلیکیشن یادداشت موبایل",
category: "موبایل",
desc: "فایل نصبی اندروید با تم تیره و همگام‌سازی آفلاین",
version: "v3.0",
size: "12 مگابایت",
image: "https://picsum.photos/seed/mobile1/600/400",
file: "files/note-app.apk"
},
{
title: "قالب سایت فروشگاهی",
category: "قالب",
desc: "قالب HTML راست‌چین و واکنش‌گرا برای فروشگاه اینترنتی",
version: "v1.5",
size: "3.2 مگابایت",
image: "https://picsum.photos/seed/template1/600/400",
file: "files/shop-template.zip"
},
{
title: "مجموعه ابزار PDF",
category: "ابزار",
desc: "تبدیل، فشرده‌سازی و ادغام فایل‌های PDF به‌صورت آفلاین",
version: "v4.2",
size: "22 مگابایت",
image: "https://picsum.photos/seed/tool1/600/400",
file: "files/pdf-tools.zip"
},
{
title: "کتاب آموزش برنامه‌نویسی",
category: "سند",
desc: "فایل PDF آموزش قدم‌به‌قدم پایتون به زبان ساده",
version: "چاپ دوم",
size: "5.6 مگابایت",
image: "https://picsum.photos/seed/doc1/600/400",
file: "files/python-book.pdf"
}
];

let activeCat = "همه";
let query = "";

const grid = document.getElementById("filesGrid");
const catsBox = document.getElementById("cats");
const searchInput = document.getElementById("searchInput");
const totalCount = document.getElementById("totalCount");

function getCats(){
let s = ["همه", ...new Set(files.map(f=>f.category))];
return s;
}
function renderCats(){
catsBox.innerHTML = "";
getCats().forEach(c=>{
let b = document.createElement("button");
b.textContent = c;
if(c===activeCat) b.classList.add("active");
b.onclick = ()=>{activeCat=c;renderCats();render();};
catsBox.appendChild(b);
});
}
function getCount(file){
return localStorage.getItem("dl_"+file) || 0;
}
function render(){
let list = files.filter(f=>{
let okCat = activeCat==="همه" || f.category===activeCat;
let okQ = !query || (f.title+f.desc+f.category).includes(query);
return okCat && okQ;
});
totalCount.textContent = "نمایش "+list.length+" فایل از "+files.length+" فایل";
grid.innerHTML = "";
if(list.length===0){
grid.innerHTML = "<p style='color:#64748b'>فایلی پیدا نشد. عبارت دیگری را جست‌وجو کنید.</p>";
return;
}
list.forEach(f=>{
let card = document.createElement("div");
card.className = "card";
card.innerHTML = `
<img src="${f.image}" alt="${f.title}" loading="lazy">
<div class="card-body">
<span class="badge">${f.category}</span>
<h3>${f.title}</h3>
<p>${f.desc}</p>
<div class="meta"><span>${f.version}</span><span>${f.size}</span></div>
<a class="dl-btn" href="${f.file}" download>⬇ دانلود مستقیم</a>
<div class="dl-count">تعداد دانلود: ${getCount(f.file)}</div>
</div>`;
card.querySelector(".dl-btn").addEventListener("click", ()=>{
let c = parseInt(getCount(f.file))+1;
localStorage.setItem("dl_"+f.file, c);
setTimeout(()=>{card.querySelector(".dl-count").textContent = "تعداد دانلود: "+c;},300);
});
grid.appendChild(card);
});
}
searchInput.addEventListener("input", e=>{query=e.target.value.trim();render();});
renderCats();
render();