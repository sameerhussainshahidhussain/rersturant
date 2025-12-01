
var image = [
    "./images/slide4.webp",
    "./images/slide3.jpg",
    "./images/slide2.jpg",
    "./images/slide1.jpg",
    "./images/slide6.webp",
    "./images/slide5.webp",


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
        "Price" : "Price 6456",
        "image": "./images/Breakfast1.png",
        'button': "Order Now" ,
        "datafilter" : "breakfast" ,



    },
    {
        "name" : "McDelivery",
        "Price" : "Price 564",
        "image": "./images/Breakfast2.png",
        'button': "Order Now" ,
 "datafilter" : "breakfast" ,



    },
    {
        "name" : "Our App",
        "Price" : "Price 5464",
        "image": "./images/Breakfast3.png",
        'button': "Order Now" ,
 "datafilter" : "breakfast" ,




    },
    {
        "name" : "Our Menu",
        "Price" : "Price 2313",
        "image": "./images/Breakfast4.png",
                    'button': "Order Now" ,
 "datafilter" : "breakfast" ,


    },
    {
        "name" : "Trending Now",
        "Price" : "Price 131",
        "image": "./images/Breakfast5.png",
                    'button': "Order Now" ,
 "datafilter" : "breakfast" ,


    },
    {
        "name" : "Careers",
        "Price" : "Price 456",
        "image": "./images/Breakfast6.png",
'button': "Order Now" ,
 "datafilter" : "breakfast" ,

    },
    {
        "name" : "McCafé",
        "Price" : "554",
        "image": "./images/Breakfast7.png",
        'button': "Order Now" ,
 "datafilter" : "breakfast" ,



    },
    {
        "name" : "McDelivery",
        "Price" : "789",
        "image": "./images/Breakfast8.png",
        'button': "Order Now" ,
 "datafilter" : "breakfast" ,



    },
    {
        "name" : "Our App",
        "Price" : "987",
        "image": "./images/Breakfast9.png",
        'button': "Order Now" ,
 "datafilter" : "breakfast" ,




    },
    {
        "name" : "Our Menu",
        "Price" : "988",
        "image": "./images/Breakfast10.png",
                    'button': "Order Now" ,
 "datafilter" : "breakfast" ,



    },
    {
        "name" : "Trending Now",
        "Price" : "999",
        "image": "./images/Breakfast11.png",
                    'button': "Order Now" ,
 "datafilter" : "breakfast" ,


    },
    {
        "name" : "Careers",
        "Price" : "888",
        "image": "./images/Chicken & Fish1.png",
'button': "Order Now" ,

 "datafilter" : "chickenfish" ,
 

    },
    {
        "name" : "McCafé",
        "Price" : "777",
        "image": "./images/Chicken & Fish2.png",
        'button': "Order Now" ,
 "datafilter" : "chickenfish" ,



    },
    {
        "name" : "McDelivery",
        "Price" : "666",
        "image": "./images/Chicken & Fish3.png",        'button': "Order Now" ,
 "datafilter" : "chickenfish" ,



    },
    {
        "name" : "Our App",
        "Price" : "888",
        "image": "./images/Chicken & Fish4.png",
                'button': "Order Now" ,

 "datafilter" : "chickenfish" ,




    },
    {
        "name" : "Our Menu",
        "Price" : "897",
        "image": "./images/Chicken & Fish5.png",             
               'button': "Order Now" ,
 "datafilter" : "chickenfish" ,


    },
    {
        "name" : "Trending Now",
        "Price" : "789",
        "image": "./images/Chicken & Fish6.png",                    
        'button': "Order Now" ,
 "datafilter" : "chickenfish" ,



    },
    {
        "name" : "Careers",
        "Price" : "989",
        "image": "./images/Chicken & Fish7.png",
        'button': "Order Now" ,
 "datafilter" : "chickenfish" ,


    },
    {
        "name" : "McCafé",
        "Price" : "6564",
        "image": "./images/Chicken & Fish8.png",
                'button': "Order Now" ,
 "datafilter" : "chickenfish" ,



    },
    {
        "name" : "McDelivery",
        "Price" : "6564",
        "image": "./images/Crispy Chicken1.png",
        'button': "Order Now" ,
        "datafilter" : "crispychicken" ,



    },
    {
        "name" : "Our App",
        "Price" : "5646",
        "image": "./images/Wraps1.png",
        'button': "Order Now" ,
 "datafilter" : "wraps" ,




    },
    {
        "name" : "Our Menu",
        "Price" : "5646",
        "image": "./images/Wraps2.png",
                    'button': "Order Now" ,
 "datafilter" : "wraps" ,


    },
    {
        "name" : "Trending Now",
        "Price" : "5646",
        "image": "./images/Wraps3.png",
                    'button': "Order Now" ,
 "datafilter" : "wraps" ,



    },
    {
        "name" : "Careers",
        "Price" : "6564",
        "image": "./images/Happy Meal1.png",
'button': "Order Now" ,
 "datafilter" : "happymeal" ,

    },
    {
        "name" : "McCafé",
        "Price" : "5646",
        "image": "./images/Happy Meal2.png",
        'button': "Order Now" ,
 "datafilter" : "happymeal" ,



    },
    {
        "name" : "McDelivery",
        "Price" : "6646",
        "image": "./images/Happy Meal3.png",
        'button': "Order Now" ,
 "datafilter" : "happymeal" ,



    },
    {
        "name" : "Our App",
        "Price" : "5466",
        "image": "./images/Happy Meal4.png",
        'button': "Order Now" ,
 "datafilter" : "happymeal" ,



    },

    {
        "name" : "Trending Now",
        "Price" : "6456",
        "image": "./images/Extra Value Meals1.png",
                    'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,

    },
    {
        "name" : "Careers",
        "Price" : "5646",
        "image": "./images/Extra Value Meals2.png",
'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,

    },
    {
        "name" : "McCafé",
        "Price" : "5646",
        "image": "./images/Extra Value Meals3.png",
        'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,



    },
    {
        "name" : "McDelivery",
        "Price" : "5646",
        "image": "./images/Extra Value Meals4.png",
        'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,



    },
    {
        "name" : "Our App",
        "Price" : "5646",
        "image": "./images/Extra Value Meals5.png",
        'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,




    },
    {
        "name" : "Our Menu",
        "Price" : "5646",
        "image": "./images/Extra Value Meals6.png",
                    'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,


    },
    {
        "name" : "Trending Now",
        "Price" : "4564",
        "image": "./images/Extra Value Meals7.png",
                    'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,



    },
    {
        "name" : "Careers",
        "Price" : "6564",
        "image": "./images/Extra Value Meals8.png",
'button': "Order Now" ,

        "datafilter" : "" 

    },
    {
        "name" : "McCafé",
        "Price" : "6564",
        "image": "./images/Extra Value Meals9.png",
        'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,



    },
    {
        "name" : "McDelivery",
        "Price" : "6466",
        "image": "./images/Extra Value Meals10.png",
        'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,



    },
    {
        "name" : "Our App",
        "Price" : "8799",
        "image": "./images/Extra Value Meals11.png",
        'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,




    },
    {
        "name" : "Our Menu",
        "Price" : "8979",
        "image": "./images/Extra Value Meals12.png",
                    'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,


    },
    {
        "name" : "Trending Now",
        "Price" : "7878",
        "image": "./images/Extra Value Meals13.png",
                    'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,



    },
    {
        "name" : "Careers",
        "Price" : "5454",
        "image": "./images/Extra Value Meals14.png",
'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,


    },
    {
        "name" : "McCafé",
        "Price" : "8745",
        "image": "./images/Extra Value Meals15.png",
        'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,



    },
    {
        "name" : "McDelivery",
        "Price" : "5874",
        "image": "./images/Extra Value Meals16.png",
        'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,



    },
    {
        "name" : "Our App",
        "Price" : "4788",
        "image": "./images/Extra Value Meals17.png",
        'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,



    },
    {
        "name" : "Our Menu",
        "Price" : "7416",
        "image": "./images/Extra Value Meals18.png",
                    'button': "Order Now" ,
 "datafilter" : "extravaluemeal" ,


    },
    {
        "name" : "Trending Now",
        "Price" : "9874",
        "image": "./images/Value Meals1.png",
                    'button': "Order Now" ,

 "datafilter" : "valuemeal" ,



    },
    {
        "name" : "Careers",
        "Price" : "3698",
        "image": "./images/Value Meals2.png",
'button': "Order Now" ,

 "datafilter" : "valuemeal" ,


    },
    {
        "name" : "McDelivery",
        "Price" : "6985",
        "image": "./images/Desserts1.png",
        'button': "Order Now" ,
 "datafilter" : "dessert" ,



    },
    {
        "name" : "Our App",
        "Price" : "5478",
        "image": "./images/Desserts2.png",
        'button': "Order Now" ,

 "datafilter" : "dessert" ,




    },
    {
        "name" : "Our Menu",
        "Price" : "9777",
        "image": "./images/Desserts3.png",
                    'button': "Order Now" ,
 "datafilter" : "dessert" ,


    },
    {
        "name" : "Trending Now",
        "Price" : "9876",
        "image": "./images/Desserts4.png",
                    'button': "Order Now" ,

 "datafilter" : "dessert" ,



    },
    {
        "name" : "Careers",
        "Price" : "8765",
        "image": "./images/Desserts5.png",
'button': "Order Now" ,

 "datafilter" : "dessert" ,


    },
    {
        "name" : "McCafé",
        "Price" : "2589",
        "image": "./images/Desserts6.png",
        'button': "Order Now" ,
 "datafilter" : "dessert" ,



    },
    {
        "name" : "McDelivery",
        "Price" : "3658",
        "image": "./images/Desserts7.png",
        'button': "Order Now" ,
 "datafilter" : "dessert" ,



    },
    {
        "name" : "Our App",
        "Price" : "2563",
        "image": "./images/Desserts8.png",
        'button': "Order Now" ,

 "datafilter" : "dessert" ,




    },
    {
        "name" : "Our Menu",
        "Price" : "1452",
        "image": "./images/Desserts9.png",
                    'button': "Order Now" ,
 "datafilter" : "dessert" ,


    },
    {
        "name" : "McDelivery",
        "Price" : "1458",
        "image": "./images/Beverages1.png",
        'button': "Order Now" ,
 "datafilter" : "beverages" ,



    },
    {
        "name" : "Our App",
        "Price" : "4563",
        "image": "./images/Beverages2.png",
        'button': "Order Now" ,

 "datafilter" : "beverages" ,




    },
    {
        "name" : "Our Menu",
        "Price" : "2589",
        "image": "./images/Beverages3.png",
                    'button': "Order Now" ,
 "datafilter" : "beverages" ,


    },
    {
        "name" : "Trending Now",
        "Price" : "1456",
        "image": "./images/Beverages4.png",
                    'button': "Order Now" ,

 "datafilter" : "beverages" ,



    },
    {
        "name" : "Careers",
        "Price" : "145",
        "image": "./images/Beverages5.png",
'button': "Order Now" ,

 "datafilter" : "beverages" ,


    },
    {
        "name" : "McCafé",
        "Price" : "145",
        "image": "./images/Beverages6.png",
        'button': "Order Now" ,
 "datafilter" : "beverages" ,



    },
    {
        "name" : "McDelivery",
        "Price" : "580",
        "image": "./images/Beverages7.png",
        'button': "Order Now" ,
 "datafilter" : "beverages" ,



    },
    {
        "name" : "Our App",
        "Price" : "7893",
        "image": "./images/Beverages8.png",
        'button': "Order Now" ,

 "datafilter" : "beverages" ,




    },
    {
        "name" : "Our Menu",
        "Price" : "3698",
        "image": "./images/Beverages9.png",
                    'button': "Order Now" ,
 "datafilter" : "beverages" ,


    },
    {
        "name" : "Trending Now",
        "Price" : "1478",
        "image": "./images/Beverages10.png",
                    'button': "Order Now" ,

 "datafilter" : "beverages" ,



    },
    {
        "name" : "Careers",
        "Price" : "1598",
        "image": "./images/McCafé1.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "5864",
        "image": "./images/McCafé2.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "4789",
        "image": "./images/McCafé3.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "5664",
        "image": "./images/McCafé4.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "4656",
        "image": "./images/McCafé5.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "4645",
        "image": "./images/McCafé6.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "4666",
        "image": "./images/McCafé7.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "4645",
        "image": "./images/McCafé8.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "4656",
        "image": "./images/McCafé9.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "4645",
        "image": "./images/McCafé10.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "4646",
        "image": "./images/McCafé11.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "4566",
        "image": "./images/McCafé12.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "5456",
        "image": "./images/McCafé13.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "9646",
        "image": "./images/McCafé14.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "9966",
        "image": "./images/McCafé15.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "9999",
        "image": "./images/McCafé16.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "6999",
        "image": "./images/McCafé17.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "6999",
        "image": "./images/McCafé18.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "3999",
        "image": "./images/McCafé19.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "8699",
        "image": "./images/McCafé20.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "7999",
        "image": "./images/McCafé21.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "4999",
        "image": "./images/McCafé22.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "8999",
        "image": "./images/McCafé23.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "7899",
        "image": "./images/McCafé24.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "8799",
        "image": "./images/McCafé25.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "7898",
        "image": "./images/McCafé26.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "7987",
        "image": "./images/McCafé27.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "4568",
        "image": "./images/McCafé28.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "5646",
        "image": "./images/McCafé29.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "1333",
        "image": "./images/McCafé30.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "200",
        "image": "./images/McCafé31.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "2999",
        "image": "./images/McCafé32.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "3999",
        "image": "./images/McCafé33.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "4999",
        "image": "./images/McCafé34.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "6999",
        "image": "./images/McCafé35.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "7999",
        "image": "./images/McCafé36.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "8999",
        "image": "./images/McCafé37.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "7536",
        "image": "./images/McCafé38.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "5666",
        "image": "./images/McCafé39.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "7978",
        "image": "./images/McCafé40.png",
        'button': "Order Now" ,
 "datafilter" : "mccafe" ,
    },
    {
        "name" : "Careers",
        "Price" : "7989",
        "image": "./images/Beef 1.png",

        'button': "Order Now" ,
 "datafilter" : "beef" ,
    },
    {
        "name" : "Careers",
        "Price" : "8978",
        "image": "./images/Beef 2.png",

        'button': "Order Now" ,
 "datafilter" : "beef" ,
    },
    {
        "name" : "Careers",
        "Price" : "6549",
        "image": "./images/Beef 3.png",

        'button': "Order Now" ,
 "datafilter" : "beef" ,
    },
    {
        "name" : "Careers",
        "Price" : "3599",
        "image": "./images/Beef 4.png",
        'button': "Order Now" ,
 "datafilter" : "beef" ,
    },
    {
        "name" : "Careers",
        "Price" : "4999",
        "image": "./images/Fries & Sides 1.png",

        'button': "Order Now" ,
 "datafilter" : "friesandslides" ,
    },
    {
        "name" : "Careers",
        "Price" : "5466",
        "image": "./images/Fries & Sides2.png",

        'button': "Order Now" ,
 "datafilter" : "friesandslides" ,
    },
    {
        "name" : "Careers",
        "Price" : "900",
        "image": "./images/Fries & Sides 3.png",
        'button': "Order Now" ,
 "datafilter" : "friesandslides" ,
    },
    
] 
console.log(users.length);
var str = "";
users.forEach(function (data) {
   str += `
    <div class="card">
        <img src="${data.image}"data-filter="${data.datafilter}" data alt="">
        <div class="card-body">
            <h5 class="card-name">${data.name}</h5>
            <h5 class="card-title">${data.Price}</h5>
                    <button type="button" class=" card-btn" data-bs-toggle="modal" data-bs-target="#exampleModal">${data.button} </button>

            </div>
    </div>`;
    
});
/* users.forEach(function(data){
 let pice = document.querySelector(".pice")
    
      pice.innerHTML+=`
      
      <div class="pr">${data.Price}</div>
      `
    
    
}) */

document.querySelector('.cards').innerHTML = str;


document.addEventListener("DOMContentLoaded", function () {
  
    let buttons = document.querySelectorAll(".button1-img");
    let cards = document.querySelectorAll(".card");
  
    buttons.forEach(btn => {
      btn.addEventListener("click", function () {
        let category = this.getAttribute("data-filter").toLowerCase();
  
        if (category === "all") {
          cards.forEach(card => {
            card.style.display = "block"; 
          });
        } else {
          cards.forEach(card => {
            card.style.display = "none";
          });
  
          cards.forEach(card => {
            let img = card.querySelector("img");
            if (img && img.getAttribute("data-filter").toLowerCase() === category) {
              card.style.display = "block"; 
            }
          });
        }
      });
    });
  
  });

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