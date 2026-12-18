let myhouse;

window.addEventListener("DOMContentLoaded",function() {
  myhouse = document.getElementById("myhouse")
  myhouse.r = -45;
  myhouse.dr = 1;
  myhouse.addEventListener("mouseenter",function(){
    this.fly = true
  })
  myhouse.addEventListener("mouseleave",function(){
    this.fly = false
  })
  loop();
})

function loop(){
  if(myhouse.fly){
    myhouse.r += myhouse.dr;
    myhouse.setAttribute("rotation",{x:myhouse.r,y:0,z:0})
  }
  window.requestAnimationFrame( loop );
}