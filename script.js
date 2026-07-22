// ======================================
// PIXELMIND AI - JAVASCRIPT
// ======================================


// Select Elements

const generateBtn = document.getElementById("generateBtn");

const promptInput = document.getElementById("prompt");

const styleSelect = document.getElementById("style");

const sizeSelect = document.getElementById("size");

const countSelect = document.getElementById("count");

const gallery = document.querySelector(".gallery");

const themeBtn = document.getElementById("themeBtn");



// Sample AI Images

const aiImages = [

"https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4",

"https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead",

"https://images.unsplash.com/photo-1633412802994-5c058f151b66",

"https://images.unsplash.com/photo-1549490349-8643362247b5"

];




// Generate Button


generateBtn.addEventListener(
"click",
()=>{


let prompt = promptInput.value;


if(prompt.trim()===""){

alert("Please enter an image prompt");

return;

}



generateImages();



});





// Generate Images Function


function generateImages(){


gallery.innerHTML="";


// Loading Effect


for(let i=0;i<4;i++){


gallery.innerHTML += `


<div class="image-card loading">


<div class="placeholder">

<i class="fa-solid fa-spinner fa-spin"></i>

<p>Creating AI Image...</p>

</div>


</div>


`;

}



setTimeout(()=>{


showImages();



},3000);



}







// Show Generated Images


function showImages(){


gallery.innerHTML="";


let selectedStyle = styleSelect.value;


aiImages.forEach((image,index)=>{


gallery.innerHTML += `


<div class="image-card">


<img 

src="${image}?auto=format&fit=crop&w=500&q=80"

style="width:100%;height:300px;object-fit:cover;">



<div class="image-info">


<p>

${selectedStyle} AI Art

</p>


</div>


<div class="actions">


<button onclick="downloadImage('${image}')">

<i class="fa-solid fa-download"></i>

</button>



<button onclick="favoriteImage(this)">

<i class="fa-solid fa-heart"></i>

</button>



</div>


</div>


`;



});



}







// Favorite Button


function favoriteImage(button){


button.style.color="#ff4d6d";


alert("Added to favorites ❤️");


}







// Download Button


function downloadImage(url){


let link=document.createElement("a");


link.href=url;


link.download="PixelMind-AI.png";


link.click();


}







// Theme Toggle


themeBtn.addEventListener(
"click",
()=>{


document.body.classList.toggle("light-mode");



if(
document.body.classList.contains("light-mode")
)

{

themeBtn.innerHTML="🌙";

}

else{

themeBtn.innerHTML="☀️";

}



});
