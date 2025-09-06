const baseurl = "https://api.openweathermap.org/data/2.5/weather?q=germany&appid=83c7f0ad7b48fcb06247df6286284df4";
const  temp  =document.querySelector(".temp");
const btn = document.querySelector(".btn");
const wind  = document.querySelector(".wind");
const humid  = document.querySelector(".humidity");
const city= document.querySelector(".city");
const img = document.querySelector(".weather-icon")

let URL;
let country;

 const changeurl = ()=>{
    const basant = document.querySelector(".input");
    country = basant.value;
     URL = `https://api.openweathermap.org/data/2.5/weather?q=${country}&appid=83c7f0ad7b48fcb06247df6286284df4`;
 }
 btn.addEventListener("click",changeurl)
const getimage1 = async() =>{
    const data = await fetch(URL);
    const info  = await data.json()
   return cloude = await info.weather[0].main;
   
}
 
const gettemp = async()=>{
    const data = await fetch(URL);
    const info  = await data.json()
   return temp1 = await info.main.temp;
}
const getwindspeed = async()=>{
    const data = await fetch(URL);
    const info  = await data.json()
   return windspeed = await info.wind.speed;
}
const gethumidity= async()=>{
    const data = await fetch(URL);
    const info  = await data.json()
   return humidity = await info.main.humidity;
}
async function callimage() {
    let image2 = await getimage1();
    await channgeweaticon(image2);
}
async function calltemp(){
    let temp2 = await  gettemp(); 
    await changetemp(temp2);
} 
async function callwind(){
    let windspeed = await  getwindspeed(); 
    await changewindspeed(windspeed);
}
async function callhumid(){
    let humid = await  gethumidity(); 
    await changehumid(humid);
}

function changetemp(value){
    temp.innerText = value;
}
function changewindspeed(value){
    wind.innerText = value;
}
function changehumid(value){
    humid.innerText = value;
}
function changecountry() {
    city.innerText = country;
}
function channgeweaticon(value){
    img.src = `images/${value}.png`
}

btn.addEventListener("click",calltemp);
btn.addEventListener("click",callhumid);
btn.addEventListener("click",callwind);
btn.addEventListener("click",changecountry);
btn.addEventListener("click",callimage);
