const premiumSidebar=document.querySelector("#premiumSidebar");
const toggleSidebar=document.querySelector("#toggleSidebar");
const status=document.querySelector("#selectionStatus");
const premiumLinks=[...premiumSidebar.querySelectorAll("[data-page]")];
const basicSidebar=document.querySelector("#basicSidebar");
const basicLinks=[...basicSidebar.querySelectorAll("[data-page]")];

function updateActive(links,page){
  links.forEach(link=>link.classList.toggle("active",link.dataset.page===page));
}
function selectPage(link){
  const page=link.dataset.page;
  updateActive(premiumLinks,page);
  updateActive(basicLinks,page);
  status.textContent=`Current page: ${page}`;
  const parent=link.closest(".nav-group");
  if(parent){
    parent.classList.remove("closed");
    const trigger=parent.querySelector(".dropdown-trigger");
    if(trigger)trigger.setAttribute("aria-expanded","true");
  }
}
premiumLinks.forEach(link=>{
  if(link.classList.contains("dropdown-trigger")){
    link.addEventListener("click",()=>{
      const group=link.closest(".nav-group");
      const isOpen=!group.classList.toggle("closed");
      link.setAttribute("aria-expanded",String(isOpen));
      selectPage(link);
    });
  }else{
    link.addEventListener("click",()=>selectPage(link));
  }
});
premiumSidebar.querySelectorAll(".submenu button").forEach(link=>{
  link.addEventListener("click",()=>selectPage(link));
});
basicLinks.forEach(link=>link.addEventListener("click",()=>{
  updateActive(basicLinks,link.dataset.page);
  status.textContent=`Basic sidebar page: ${link.dataset.page}`;
}));
toggleSidebar.addEventListener("click",()=>{
  const collapsed=premiumSidebar.classList.toggle("collapsed");
  toggleSidebar.setAttribute("aria-label",collapsed?"Expand premium sidebar":"Collapse premium sidebar");
  toggleSidebar.title=collapsed?"Expand sidebar":"Collapse sidebar";
});
basicSidebar.querySelector(".small-toggle").addEventListener("click",()=>{
  status.textContent="Basic sidebar preview — collapse interaction is available in Premium.";
});
premiumSidebar.querySelector(".profile-more").addEventListener("click",()=>{
  status.textContent="Profile options: Alex Morgan";
});
