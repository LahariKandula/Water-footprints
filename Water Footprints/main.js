 const slider = document.querySelector('.slider');
 const button = document.querySelector('button');
 const leftArrow=document.querySelector('.left');
 const rightArrow=document.querySelector('.right');
 const indicatorParents = document.querySelector('.controls ul');
 var sectionindex=0;
 function setIndex(){
     document.querySelector('.controls .selected').classList.remove('selected');
    slider.style.transform = 'translate(' + (sectionindex) * -20 + '%)';
 }
 document.querySelectorAll('.controls li').forEach(function(indicator,ind){
        indicator.addEventListener('click',function(){
           sectionindex=ind; 
           setIndex();
           indicator.classList.add('selected');
        });
     });  
 rightArrow.addEventListener('click', function() {
     sectionindex=(sectionindex<4) ? sectionindex + 1 : 4;
     indicatorParents.children[sectionindex].classList.add('selected');
     setIndex();
 });
 leftArrow.addEventListener('click', function() {
     sectionindex=(sectionindex>0) ? sectionindex - 1 : 0;
     indicatorParents.children[sectionindex].classList.add('selected');
     setIndex();
 });
  button.addEventListener('click',resultpage)
 let sum=0
 let final=0
 for(let k=1;k<2;k++){
    for(let l=1;l<5;l++){
     if(document.getElementById(String(k)+'o'+String(l)).checked==true){
          let ele1=Number(document.getElementById(String(k)+'o'+String(l)).value)
    }  
   else{
     continue
    }
   } 
 }
 function resultpage(){
     for(let i=2;i<16;i++){
         for(let j=1;j<5;j++){
             let option=String(i)+'o'+String(j)
             if(document.getElementById(option).checked==true){
                 let ele=Number(document.getElementById(option).value);
                 sum=sum+ele;
             }
             else{
                 continue;
             }
         }
     }
     final=ele1*sum
     const result=document.querySelector('#result_para1')
     result.innerHTML=`Hi ${final}`
 }
 let ele1 = 0; // Move ele1 outside the loop to make it accessible in resultpage function
// Assuming you have 2 loops, one for rows and one for columns
 for (let k = 1; k < 2; k++) {
     for (let l = 1; l < 5; l++) {
         if (document.getElementById(String(k) + 'o' + String(l)).checked) {
             ele1 = Number(document.getElementById(String(k) + 'o' + String(l)).value);
         }
     }
 }
function resultpage() {
     for (let i = 2; i <= 16; i++) {
         for (let j = 1; j <= 5; j++) {
             let option = String(i) + 'o' + String(j);
             if (document.getElementById(option).checked) {
                 let ele = Number(document.getElementById(option).value);
                sum += ele;
             }
       }
     }
     final = ele1 * sum;
     const result = document.querySelector('#result_para1');
     result.innerHTML = `Hi ${final}`;
 } 
 function resultpage() {
    let sum = 0; // Initialize sum inside the function
     let final = 0; // Initialize final inside the function
     let ele1 = 0; // Initialize ele1 inside the function
     for (let k = 1; k < 2; k++) {
         for (let l = 1; l < 5; l++) {
             const checkbox = document.getElementById(String(k) + 'o' + String(l));
             if (checkbox && checkbox.checked) {
                 ele1 = Number(checkbox.value);
             }
         }
     }
     for (let i = 2; i < 16; i++) {
         for (let j = 1; j < 5; j++) {
             const option = String(i) + 'o' + String(j);
             const checkbox = document.getElementById(option);
             if (checkbox && checkbox.checked) {
                 let ele = Number(checkbox.value);
                 sum += ele;
             }
         }
     }

     final = ele1 * sum;
     const result = document.querySelector('#result_para1');
     result.innerHTML = `Hi ${final}`;
 }

var sectionindex = 0;

function setIndex() {
    document.querySelector('.controls .selected').classList.remove('selected');
    slider.style.transform = 'translate(' + (sectionindex) * -20 + '%)';
}

document.querySelectorAll('.controls li').forEach(function (indicator, ind) {
    indicator.addEventListener('click', function () {
        sectionindex = ind;
        setIndex();
        indicator.classList.add('selected');
    });
});
rightArrow.addEventListener('click', function () {
    sectionindex = (sectionindex < 4) ? sectionindex + 1 : 4;
    indicatorParents.children[sectionindex].classList.add('selected');
    setIndex();
});

leftArrow.addEventListener('click', function () {
    sectionindex = (sectionindex > 0) ? sectionindex - 1 : 0;
    indicatorParents.children[sectionindex].classList.add('selected');
    setIndex();
});

 function resultpage() {
     let sum = 0; // Initialize sum inside the function
     let final = 0; // Initialize final inside the function
     let ele1 = 0; // Initialize ele1 inside the function
     for (let k = 1; k < 2; k++) {
         for (let l = 1; l < 5; l++) {
             const checkbox = document.getElementById(String(k) + 'o' + String(l));
             if (checkbox && checkbox.checked) {
                 ele1 = Number(checkbox.value);
             }
         }
     }

     for (let i = 2; i < 16; i++) {
         for (let j = 1; j < 5; j++) {
             const option = String(i) + 'o' + String(j);
             const checkbox = document.getElementById(option);
             if (checkbox && checkbox.checked) {
                 let ele = Number(checkbox.value);
                 sum += ele;
             }
         }
     }

     final = ele1 * sum;
     const result = document.querySelector('#result_para1');
     result.innerHTML = `Hi ${final}`;
 }
var sectionindex = 0;
function setIndex() {
document.querySelector('.controls .selected').classList.remove('selected');
  slider.style.transform = 'translate(' + (sectionindex) * -20 + '%)';
}
   document.querySelectorAll('.controls li').forEach(function (indicator, ind) {
     indicator.addEventListener('click', function () {
       sectionindex = ind;
       setIndex();
       indicator.classList.add('selected');
     });
   });
   button.addEventListener('click', resultpage);
   function resultpage() {
     let sum = 0; // Initialize sum inside the function
     let final = 0; // Initialize final inside the function
     let ele1 = 0; // Initialize ele1 inside the function
  
     for (let k = 1; k < 2; k++) {
       for (let l = 1; l < 5; l++) {
         const checkbox = document.getElementById(String(k) + 'o' + String(l));
         if (checkbox && checkbox.checked) {
           ele1 = Number(checkbox.value);
         }
       }
     }
     for (let i = 2; i < 16; i++) {
         for (let j = 1; j < 5; j++) {
           const option = String(i) + 'o' + String(j);
           const checkbox = document.getElementById(option);
           if (checkbox && checkbox.checked) {
             let ele = Number(checkbox.value);
             sum += ele;
           }
         }
       }
    
       final = ele1 * sum;
       const result = document.querySelector('#result_para1');
       result.innerHTML = `Hi ${final}`;
    }   

button.addEventListener('click',resultpage)
function resultpage(){
    let total = 0;
    let firstQuestionValue = 0;

    // Loop through each question
    for (let i = 1; i <= 15; i++) {
        const selectedRadio = document.querySelector('input[name="question' + i + '"]:checked');
        if (selectedRadio) {
            const value = parseInt(selectedRadio.value, 10);
            total += value;

            // For the first question
            if (i === 1) {
                firstQuestionValue = value;
            }
        }
    }

    // Multiply the value of the first question with the total of the other questions
    const result = firstQuestionValue * total;
    // window.location.href = 'result.html?total=' + result;
    document.getElementById("totalValue").textContent = result;
    if (result>35000){
        document.getElementById("lastpara").innerHTML="The average water footprint of a person is around 35000 litres per month which is lesser than your water footprint.You need strict guidance on how to reduce water footprint level."
    }
    else{
        document.getElementById("lastpara").innerHTML="The average water footprint of a person is around 35000 litres per month which is greater than water footprint.Congratulations that you have maintained your water footprint level at correct rate."
    }
}
document.getElementById('quiz-form').addEventListener('submit', function(e) {
    e.preventDefault();
    let total = 0;
    const formData = new FormData(this);
    for (const value of formData.values()) {
        total += parseInt(value) || 0;
    }
    localStorage.setItem("waterFootprintScore", total);
    window.location.href = "result.html";
});
document.addEventListener('DOMContentLoaded', function() {
    let score = localStorage.getItem("waterFootprintScore");
    let resultDiv = document.getElementById('total-result');
    if(score !== null && resultDiv) {
        resultDiv.textContent = "Your total water footprint score is: " + score + " liters/day";
    } else if(resultDiv) {
        resultDiv.textContent = "No quiz data found. Please complete the quiz first.";
    }
});
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".slider");
  const sections = document.querySelectorAll(".slider section");
  const dotsContainer = document.getElementById("dots");

  let currentIndex = 0;

  // Generate dots dynamically
  sections.forEach((_, i) => {
    const dot = document.createElement("li");
    if (i === 0) dot.classList.add("selected");
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll("li");

  function updateSlider() {
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach(dot => dot.classList.remove("selected"));
    dots[currentIndex].classList.add("selected");
  }

  document.querySelector(".arrow.left").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + sections.length) % sections.length;
    updateSlider();
  });

  document.querySelector(".arrow.right").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % sections.length;
    updateSlider();
  });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      currentIndex = i;
      updateSlider();
    });
  });
});// main.js — simple, robust slider controls (auto-generates dots)
document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.slider');
  if (!slider) return;

  const slides = Array.from(slider.children);
  const leftBtn = document.querySelector('.controls .arrow.left');
  const rightBtn = document.querySelector('.controls .arrow.right');
  const dotsContainer = document.querySelector('.controls ul');

  // Build dots dynamically (clears any hard-coded <li> inside the UL)
  dotsContainer.innerHTML = '';
  slides.forEach((_, i) => {
    const li = document.createElement('li');
    li.tabIndex = 0;
    li.dataset.index = i;
    if (i === 0) li.classList.add('selected');
    li.addEventListener('click', () => goTo(i));
    li.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goTo(i); }
    });
    dotsContainer.appendChild(li);
  });

  let current = 0;
  function updateUI() {
    slider.style.transform = `translateX(-${current * 100}%)`;
    Array.from(dotsContainer.children).forEach((d, idx) => d.classList.toggle('selected', idx === current));
    if (leftBtn) leftBtn.classList.toggle('disabled', current === 0);
    if (rightBtn) rightBtn.classList.toggle('disabled', current === slides.length - 1);
  }

  function goTo(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    updateUI();
  }

  if (leftBtn) leftBtn.addEventListener('click', () => goTo(current - 1));
  if (rightBtn) rightBtn.addEventListener('click', () => goTo(current + 1));

  // keyboard arrows
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goTo(current - 1);
    else if (e.key === 'ArrowRight') goTo(current + 1);
  });

  // touch swipe (mobile)
  let startX = null;
  slider.addEventListener('touchstart', (e) => startX = e.touches[0].clientX);
  slider.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) {
      if (dx < 0) goTo(current + 1); else goTo(current - 1);
    }
    startX = null;
  });

  // fallback: show chevrons if material icons not loaded
  function ensureArrowGlyphs() {
    const iconNode = (node, fallback) => {
      if (!node) return;
      if (node.querySelector('.material-icons')) return;
      // insert fallback char
      node.innerHTML = fallback;
      node.style.fontSize = '26px';
      node.style.lineHeight = '1';
      node.style.fontWeight = '700';
    };
    iconNode(leftBtn, '‹');
    iconNode(rightBtn, '›');
  }
  ensureArrowGlyphs();

  // init
  updateUI();
  window.addEventListener('resize', () => updateUI());
});

