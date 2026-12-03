let scene;
let houses = [], myhouse;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  myhouse = document.getelementById("myhouse")

      
  loop();
})

function loop(){

    
  window.requestAnimationFrame(loop);
}