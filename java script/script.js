
var image = [
    "./images/slide6.webp",
    "./images/slide5.webp",
    "./images/slide4.webp",
    "./images/slide3.jpg",
    "./images/slide2.jpg",
    "./images/slide1.jpg",


]
var i = 0;
document.getElementById('slider').src = image [i]
function next (){
i++;
if (i >= 6) {
i = 0
}
document.getElementById('slider').src = image [i]

}
function preview (){
i--;
if (i < 0 ) {
i = 5  
}
document.getElementById('slider').src = image [i]
}


let dark =document.getElementById('dark1')
let light =document.getElementById('light1')
let card2 = document.getElementById('card2')
let navbar = document.getElementById('navv')
let logo = document.getElementById('logo')

let card3 = document.getElementById('card3')
let card4 = document.getElementById('card4')
let card5 = document.getElementById('card5')
let card6 = document.getElementById('card6')
let card7 = document.getElementById('card7')
let footer = document.getElementById('foot')
let sam3 = document.getElementById('sam')
let change = document.getElementById('color')
let change2 = document.getElementById('color2')
let change3 = document.getElementById('color3')
let change4= document.getElementById('color4')
let change5 = document.getElementById('color5')
let change6 = document.getElementById('color6')
light.addEventListener('click' , function (){
light.style.display = 'none'
dark.style.display = 'block'
document.body.classList.toggle('light2')
card2.style.color = "black"
card3.style.color = "black"
card4.style.color = "black"
card7.style.color = "black"
card5.style.color = "black"
hamburger.style.color ="black"
card6.style.color = "black"
logo.style.color ="black"
navbar.style.backgroundColor ="white"
footer.style.backgroundColor ="white"
footer.style.color ="black"
change2.style.color ="black"
change3.style.color ="black"
change4.style.color ="black"
change5.style.color ="black"
change6.style.color ="black"
change.style.color ="black"
sam3.style.color = "black"
change.addEventListener("mouseenter", function() {
    change.style.color = "#FFD700";
});

change.addEventListener("mouseleave", function() {
    change.style.color = "black";    
})
change2.addEventListener("mouseenter", function() {
    change2.style.color = "#FFD700";
});

change2.addEventListener("mouseleave", function() {
    change2.style.color = "black";    
})
change3.addEventListener("mouseenter", function() {
    change3.style.color = "#FFD700";
});

change3.addEventListener("mouseleave", function() {
    change3.style.color = "black";    
})
change4.addEventListener("mouseenter", function() {
    change4.style.color = "#FFD700";
});

change4.addEventListener("mouseleave", function() {
    change4.style.color = "black";    
})
change5.addEventListener("mouseenter", function() {
    change5.style.color = "#FFD700";
});

change5.addEventListener("mouseleave", function() {
    change5.style.color = "black";    
})
change6.addEventListener("mouseenter", function() {
    change6.style.color = "#FFD700";
});

change6.addEventListener("mouseleave", function() {
    change6.style.color = "black";    
})


card2.addEventListener("mouseenter", function() {
    card2.style.color = "#FFD700";
});

card2.addEventListener("mouseleave", function() {
    card2.style.color = "black";    
})
card4.addEventListener("mouseenter", function() {
    card4.style.color = "#FFD700";
});

card4.addEventListener("mouseleave", function() {
    card4.style.color = "black";    
})
card5.addEventListener("mouseenter", function() {
    card5.style.color = "#FFD700";
});

card5.addEventListener("mouseleave", function() {
    card5.style.color = "black";    
})
card6.addEventListener("mouseenter", function() {
    card6.style.color = "#FFD700";
});

card6.addEventListener("mouseleave", function() {
    card6.style.color = "black";    
})
card7.addEventListener("mouseenter", function() {
    card7.style.color = "#FFD700";
});

card7.addEventListener("mouseleave", function() {
    card7.style.color = "black";    
})
card3.addEventListener("mouseenter", function() {
    card3.style.color = "#FFD700";
});

card3.addEventListener("mouseleave", function() {
    card3.style.color = "black";    
})



 })

dark.addEventListener('click' , function (){
light.style.display = 'block'
dark.style.display = 'none'
document.body.classList.toggle('body')
card2.style.color = "white"
card3.style.color = "white"
card4.style.color = "white"
card7.style.color = "white"
card5.style.color = "white"
card6.style.color = "white"
hamburger.style.color ="white"
logo.style.color ="white"
navbar.style.backgroundColor ="black"
footer.style.backgroundColor ="black"
footer.style.color ="white"
change2.style.color ="white"
change3.style.color ="white"
change4.style.color ="white"
change5.style.color ="white"
change6.style.color ="white"
change.style.color  ="white"
sam3.style.color = "white"
change.addEventListener("mouseenter", function() {
    change.style.color = "#FFD700";
});

change.addEventListener("mouseleave", function() {
    change.style.color = "white";    
})
change2.addEventListener("mouseenter", function() {
    change2.style.color = "#FFD700";
});

change2.addEventListener("mouseleave", function() {
    change2.style.color = "white";    
})
change3.addEventListener("mouseenter", function() {
    change3.style.color = "#FFD700";
});

change3.addEventListener("mouseleave", function() {
    change3.style.color = "white";    
})
change4.addEventListener("mouseenter", function() {
    change4.style.color = "#FFD700";
});

change4.addEventListener("mouseleave", function() {
    change4.style.color = "white";    
})
change5.addEventListener("mouseenter", function() {
    change5.style.color = "#FFD700";
});

change5.addEventListener("mouseleave", function() {
    change5.style.color = "white";    
})
change6.addEventListener("mouseenter", function() {
    change6.style.color = "#FFD700";
});

change6.addEventListener("mouseleave", function() {
    change6.style.color = "white";    
})


card2.addEventListener("mouseenter", function() {
    card2.style.color = "#FFD700";
});

card2.addEventListener("mouseleave", function() {
    card2.style.color = "white";    
})
card4.addEventListener("mouseenter", function() {
    card4.style.color = "#FFD700";
});

card4.addEventListener("mouseleave", function() {
    card4.style.color = "white";    
})
card5.addEventListener("mouseenter", function() {
    card5.style.color = "#FFD700";
});

card5.addEventListener("mouseleave", function() {
    card5.style.color = "white";    
})
card6.addEventListener("mouseenter", function() {
    card6.style.color = "#FFD700";
});

card6.addEventListener("mouseleave", function() {
    card6.style.color = "white";    
})
card7.addEventListener("mouseenter", function() {
    card7.style.color = "#FFD700";
});

card7.addEventListener("mouseleave", function() {
    card7.style.color = "white";    
})
card3.addEventListener("mouseenter", function() {
    card3.style.color = "#FFD700";
});

card3.addEventListener("mouseleave", function() {
    card3.style.color = "white";    
})


})
let hamburger = document.querySelector('.hamburger')
let navlink = document.querySelector('.navlinkaa')
hamburger.addEventListener('click' , function(){
   navlink.classList.toggle('watch')
  })


var users = [
    {
        "name" : "McCafé",
        "title" : "Browse our menu for more ",
        "image": "./images/card1.jpg",
        'button': "Order Now"


    },
    {
        "name" : "McDelivery",
        "title" : "Delivering food at doorsteps",
        "image": "./images/card2.jpg",
        'button': "Order Now"


    },
    {
        "name" : "Our App",
        "title" : "McDonald's in your Pocket.",
        "image": "./images/card3.jpg",
        'button': "Download Now"


    },
    {
        "name" : "Our Menu",
        "title" : "Our exclusive menu is wait you",
        "image": "./images/card4.png",
                    'button': "Order Now"

    },
    {
        "name" : "Trending Now",
        "title" : "Find out what's new..",
        "image": "./images/card5.png",
                    'button': "Learn More"

    },
    {
        "name" : "Careers",
        "title" : "Be a part of our team.",
        "image": "./images/card6.png",
        'button': "Apply Now"
    },
] 

var str = "";
users.forEach(function (data) {
   str += `
    <div class="card">
        <img src="${data.image}" alt="">
        <div class="card-body">
            <h5 class="card-name">${data.name}</h5>
            <h5 class="card-title">${data.title}</h5>
            <button type="button" class=" card-btn" data-bs-toggle="modal" data-bs-target="#exampleModal"> ${data.button}</button>
            </div>            
    </div>`;
});

document.querySelector('.cards').innerHTML = str;



let from = document.querySelector(".from")
let form = document.querySelector(".form")
let fom = document.querySelector(".fom")
from.addEventListener("input" , function (){
  let inp = Number(from.value);
  let i = 100 ;
  let j = 500000 ;
  if (inp >= i && inp <= j) {
      from.style.color ="green"
      form.style.display ="none"
      fom.style.display ="none"

  }else if (inp == "" ) {
      form.style.display ="none"
      fom.style.display ="none"
      
  }else if (inp < i){
  from.style.color ="red"
  form.style.display ="block"
}else if (inp > j){
  from.style.color ="red"
  fom.style.display ="block"
}
})


let Easy = document.getElementById('Easy')
let Amount = document.getElementById('Amount')
let red = document.getElementById('msg')
let maxLength = 0;
Easy.addEventListener('change' , function(){
    let value = Easy.value;
if (value == 1 || value == 2) {
    maxLength = 11;
    red.textContent = "You can write only 11 digits ";

    
} 
else if (value == 3) {
    maxLength = 13;
    red.textContent = "You can write only 13 digits ";
}
else{
    maxlenght = 0;
    red.textContent = "" ;
}
})
Amount.addEventListener("input", function () {
    if (Amount.value.length > maxLength) {
        Amount.value = Amount.value.slice(0, maxLength); 
    }
});


