let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, houses = [ ], myhouse;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  myhouse = document.querySelector("#myhouse");


  for(let x = -10; x < 10; x += 2){
    for(let z = -10; z < 10; z += 2){
      let h = new houses(x, 1, z);
      houses.push(h);
    }
  }

  
  loop();
})

function loop(){
  for(let h of houses){
    h.launch();
  }
  window.requestAnimationFrame(loop);
}