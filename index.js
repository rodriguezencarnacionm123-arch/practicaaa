let imagen = document.getElementById("imagenDelfin");
let audio = document.getElementById("audioDelfin");

imagen.addEventListener("click", function(){

if(audio.paused){
audio.play();
}else{
audio.pause();
audio.currentTime = 0;
}

});