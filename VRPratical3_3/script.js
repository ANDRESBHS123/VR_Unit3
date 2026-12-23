let scene;
let houses = [];

window.addEventListener("DOMContentLoaded)",function() {
  scene = document.querySelector("a-scene")
  for(let r = -10; r < 10; r += 2)
    for(let c = -10; c < 10; c += 2)
     houses.push(new House(r,c))

  loop();
})

function loop(){
  for(let houses of houses){
    houses.update();
  }

  window.requestAnimationFrame(loop);
}