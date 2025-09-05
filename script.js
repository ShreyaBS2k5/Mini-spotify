let songs=[{
  title:"T1",
  artist:"A1",
  src :"1.mp3",
  image:"1.jpeg",
},
{
  title:"T2",
  artist:"A2",
  src :"2.mp3",
  image:"2.jpeg",
},
{
title:"T3",
  artist:"A3",
  src :"3.mp3",
  image:"3.jpeg"
}
];
let currentsong=0;
let audio=document.getElementById("audio");
let artist=document.getElementById("artist");
let progress=document.getElementById("progress");
let title=document.getElementById("title");
let image=document.getElementById("image");
let isplaying=false;

function loadsong(index){
let song=songs[index];
title.textContent=song.title;
artist.textContent=song.artist;
audio.src=song.src;
image.src=song.image;
}
function toggleplay(){
  if (isplaying){
    audio.pause();
    isplaying=false;
  }
  else{
    audio.play();
    isplaying=true;
  }
}
function nextsong(){
  currentsong=(currentsong+1)%songs.length;
  loadsong(currentsong);
  audio.play();
  isplaying=true;
}
function previoussong(){
  currentsong=(currentsong-1+songs.length)%songs.length;
  loadsong(currentsong);
  audio.play();
  isplaying=true;
}
audio.addEventListener("timeupdate",()=>{
  progress.value=(audio.currentTime/audio.duration*100);
});
progress.addEventListener("input",()=>
{
  audio.currentTime= (progress.value/100)*audio.duration;
})
audio.addEventListener("ended",nextsong);
loadsong(currentsong);
