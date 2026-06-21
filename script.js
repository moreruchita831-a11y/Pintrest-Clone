const pins = [

{
title:"Sports",
image:"https://picsum.dev/images/ai/sports/sports-7mydtld27yqt.jpg"
},

{
title:"Fashion",
image:"https://picsum.dev/images/ai/fashion/fashion-3ol201nkglhe.jpg"
},

{
title:"Nature",
image:"https://picsum.dev/images/ai/nature/nature-a5rytmvmjeqw.jpg"
},

{
title:"Travel",
image:"https://picsum.dev/images/ai/travel/travel-eb3ih8awz24n.jpg"
},

{
title:"Food",
image:"https://picsum.dev/images/ai/food/food-d0mdwcawyofu.jpg"
},

{
title:"Art",
image:"https://picsum.dev/images/ai/art/art-pnv2pk8j3yum.jpg"
},

{
title:"Technology",
image:"https://picsum.dev/images/ai/technology/technology-nezxoxrmwqui.jpg"
},

{
title:"Design",
image:"https://picsum.dev/images/ai/abstract/abstract-qzezjjbqki7c.jpg"
},

{
title:"Fashion",
image:"https://picsum.dev/images/ai/fashion/fashion-t4dlxqja8y7d.jpg"
},

{
title:"Nature",
image:"https://picsum.dev/images/ai/nature/nature-f3866lgliku8.jpg"
}

];

const gallery =
document.querySelector(".gallery");

let loading = false;

function createCard(pin){

return `

<div class="item">

<img src="${pin.image}" alt="${pin.title}">

<div class="overlay">

<div class="top">

<span class="title">
${pin.title}
</span>

<button class="save-btn">
Save
</button>

</div>

<div class="bottom">

<button class="visit-btn">
Visit Site
</button>

<button class="share-btn">
<i class="fas fa-share"></i>
</button>

</div>

</div>

</div>

`;

}

function loadPins(){

gallery.innerHTML = "";

pins.forEach(pin => {

gallery.innerHTML +=
createCard(pin);

});

}

function filterPins(category){

gallery.innerHTML = "";

const filtered =
pins.filter(pin =>
pin.title === category
);

filtered.forEach(pin => {

gallery.innerHTML +=
createCard(pin);

});

}

function showAll(){

loadPins();

}

function loadMorePins(){

if(loading) return;

loading = true;

console.log("Loading More Pins...");

const categories = [
"Nature",
"Fashion",
"Food",
"Travel",
"Technology",
"Sports",
"Art",
"Design"
];

for(let i=0;i<20;i++){

const randomCategory =
categories[
Math.floor(Math.random()*categories.length)
];

const newPin = {

title:randomCategory,

image:`https://picsum.photos/400/${
500 + Math.floor(Math.random()*300)
}?random=${Date.now()+i}`

};

pins.push(newPin);

gallery.innerHTML +=
createCard(newPin);

}

loading = false;

}

/* Search */

const searchInput =
document.getElementById("searchInput");

searchInput.addEventListener("keyup",()=>{

const value =
searchInput.value.toLowerCase();

gallery.innerHTML = "";

const filtered =
pins.filter(pin =>
pin.title
.toLowerCase()
.includes(value)
);

filtered.forEach(pin => {

gallery.innerHTML +=
createCard(pin);

});

});

loadPins();

/* Infinite Scroll */

window.addEventListener("scroll",()=>{

const scrollPosition =
window.innerHeight +
window.scrollY;

const pageHeight =
document.documentElement.scrollHeight;

if(
scrollPosition >=
pageHeight - 500
){

loadMorePins();

}

});