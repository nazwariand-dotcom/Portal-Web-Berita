// console.log("hellowrld");

// variable tetap
// const "untuk menyimpan nilai tetap"
// const pi = 3.14;

// variable tidak tetap 
// var dan let 

// let him = "bri"

// tampilkan pesan 
// console.log ("")

//! 1. memilih atau mengambil tag html ke js

// ?mengambil tag html  berdasarkan class
// let berita = document.querySelector(".berita");
// console.log(berita);

//? mengambil tag html  berdasarkan id
// console.log(hamburgerMenu);
// let.body = document.body;


//! 2. membuat event atau kejadian
// hamburgerMenu.addEventListener("click", function(){
    //     body.classList.toggle("menu-active")
    // })
    


let hamburgerMenu = document.getElementById("hamburger-menu");
let menuMobile = document.getElementById("menu-mobile");
hamburgerMenu.addEventListener("click", function(){
    menuMobile.classList.toggle("menu-active")
});

// 1. seleksi HTML
const buttonLike = document.getElementById("button-like")
const jumlahLike = document.getElementById("jumlah-like")

// 2.memberikan kondisi
let kondisi=false;
let isiLike=100;

console.log("kondisi")
buttonLike.addEventListener("click", function(){
    buttonLike.classList.toggle("button-active")
    if(kondisi === false){
        console.log("likepertama")
        isiLike++;
        jumlahLike.textContent = isiLike;
        kondisi = true;
    }else {
        console.log("likekedua")
        kondisi = false;
        isiLike--;
        jumlahLike.textContent = isiLike;
    }
    // console.log(kondisi)
})

