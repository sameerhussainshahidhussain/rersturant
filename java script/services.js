
var image = [
  "./images/slide5.webp",
  "./images/slide2.jpg",
  "./images/slide3.jpg",
  "./images/slide4.webp",
  "./images/slide1.jpg",
  "./images/slide6.webp",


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


    
    
    let servese = [
      {
        "name": "Dine-In Service",
        "description": "Comfortable seating, family-friendly environment, fresh food & fast service.",
        "image": "./images/serv4.jfif"
      },
      {
        "name": "Takeaway / Pick-Up",
        "description": "Quick preparation, secure packaging, phone & online order facility.",
        "image": "./images/serv2.jfif"
      },
      {
        "name": "Home Delivery",
        "description": "Fast & hygienic delivery right to your doorstep.",
        "image": "./images/serv.1.jfif"
      },
      {
        "name": "Event Catering",
        "description": "Catering for parties, birthdays, meetings & special occasions.",
        "image": "./images/sev3.jfif"
      },
      {
        "name": "Online Reservation",
        "description": "Reserve your table online instantly with confirmed booking.",
        "image": "./images/serv6.jfif"
      },
      {
        "name": "Special Deals",
        "description": "Daily and weekly deals including family packages & combos.",
        "image": "./images/serv5.jfif"
      }
    ]
    let ser = "";
  servese.forEach(function (data , index) {
      ser = ser + `
        <div class="card">
            <img src="${data.image}" alt="">
            <div class="card-body">
                <h5 class="card-name">${data.name}</h5>
                <h5 class="card-title">${data.description}</h5>
                </div>            
        </div>`;
    });
    
    document.querySelector('.cards').innerHTML = ser
  