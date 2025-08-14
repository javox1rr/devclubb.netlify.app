let res_btn = document.getElementsByClassName("responsive_btn")
let res_nav = document.getElementsByClassName("header_nav")[0]
let open_btn = res_btn[0]
let close_btn = res_btn[1]

// boshiga qaytaruvchi button
open_btn.addEventListener('click',  () =>{
  res_nav.style.transform = 'rotate(0)'
  res_nav.style.opacity = '1'
})
close_btn.addEventListener('click',  () =>{
  res_nav.style.transform = 'rotate(120deg)'
  res_nav.style.opacity = '0'
})
window.onscroll = function() {
    let scrollBtn = document.getElementById("scrollTopBtn");
    if (document.body.scrollTop > 150 || document.documentElement.scrollTop > 150) {
      scrollBtn.style.display = "block";
    } else {
      scrollBtn.style.display = "none";
    }
  };
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  AOS.init();  //page lar animatsiyasi

  // TELEGRAM BOT
   const token = '7925422223:AAGIZJIPAgTFwlaCF8pmz5n3-uieEt0XS9I'; 
   const chatId = '6280491457';
   document.getElementById("registrationForm").addEventListener("submit", function(event){
     event.preventDefault();
     const kurs = document.getElementById("kurs").value;
     const ism = document.getElementById("ism").value;
     const familiya = document.getElementById("familiya").value;
     const yosh = document.getElementById("yosh").value;
     const tel = document.getElementById("tel").value;
     const message = `
       #website yangi lead:
       
       Kurs: ${kurs}
       Ism: ${ism}
       Familiya: ${familiya}
       Yosh: ${yosh}
       Telefon raqami: +998${tel}
     `;
     fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json'
       },
       body: JSON.stringify({
         chat_id: chatId,
         text: message
       })
     })
     .then(response => response.json())
     .then(data => {
       if (data.ok) {
         alert("Ma'lumot yuborildi! DevClub siz bilan bog'lanadi 😊");
       } else {
         alert("Xatolik yuz berdi!");
       }
     })
     .catch(error => {
       console.error("Xatolik:", error);
       alert("Xatolik yuz berdi!");
     });
   });