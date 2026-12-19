const pages={dashboard:document.getElementById("dashboardPage"),transactions:document.getElementById("transactionsPage"),networks:document.getElementById("networksPage")};

document.querySelectorAll(".nav-item").forEach(button=>{
  button.addEventListener("click",()=>{
    const page=button.dataset.page;
    Object.entries(pages).forEach(([name,element])=>element.classList.toggle("hidden",name!==page));
    document.querySelectorAll(".nav-item").forEach(item=>item.classList.toggle("active",item===button));
    document.querySelector(".topbar h2").textContent=page.charAt(0).toUpperCase()+page.slice(1);
    document.getElementById("sidebar").classList.remove("open");
  });
});

document.getElementById("menuButton").addEventListener("click",()=>{
  document.getElementById("sidebar").classList.toggle("open");
});

document.querySelectorAll(".network-option").forEach(button=>{
  button.addEventListener("click",()=>{
    const network=button.dataset.network;
    document.getElementById("selectedNetwork").textContent=
      `Selected network: ${network}. Live blockchain lookup is not connected yet.`;
  });
});

document.getElementById("refreshButton").addEventListener("click",()=>{
  alert("Live blockchain data is not connected yet. No balance has been verified.");
});

document.getElementById("copyButton").addEventListener("click",()=>{
  alert("No wallet address is connected.");
});

console.log("Tether Wallet frontend initialized.");