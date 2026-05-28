// FAQ Toggle
document.querySelectorAll('.faq-item h3').forEach(title => {
  title.addEventListener('click', () => {
    const p = title.nextElementSibling;
    p.style.display = p.style.display === 'block' ? 'none' : 'block';
  });
});

const elements = document.querySelectorAll(".pricing-card, .faq-item");

function reveal() {

    elements.forEach(el => {

        const elementTop = el.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if(elementTop < windowHeight - 100){
            el.classList.add("show");
        }

    });

}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// ---------------filter---------------//
const btnMonth = document.querySelector('[data-target="month"]');
const btnYear = document.querySelector('[data-target="year"]');

const values = document.querySelectorAll(".price-value");
const periods = document.querySelectorAll(".price-period");

const container = document.querySelector(".pricing-container");

// تغییر قیمت
function changePrices(type){

  values.forEach(price=>{

    price.classList.add("price-animate");

    setTimeout(()=>{

      price.textContent = price.dataset[type];
      price.classList.remove("price-animate");

    },200);

  });

  periods.forEach(p=>{
    p.textContent = type === "year" ? "/ year" : "/ month";
  });

}

// YEAR
btnYear.addEventListener("click", ()=>{

  changePrices("year");

  container.classList.add("year-mode");

  btnYear.classList.add("active-btn");
  btnMonth.classList.remove("active-btn");

});

// MONTH
btnMonth.addEventListener("click", ()=>{

  changePrices("month");

  container.classList.remove("year-mode");

  btnMonth.classList.add("active-btn");
  btnYear.classList.remove("active-btn");

});

