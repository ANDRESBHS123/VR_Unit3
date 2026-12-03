let scene;
let houses = [], myhouse;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  myhouse = document.querySelector("myhouse")

      
  loop();
})

function loop(){

    
  window.requestAnimationFrame(loop);
}