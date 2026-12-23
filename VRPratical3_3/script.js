let myhouse;

window.addEventListener("DOMContentLoaded",function() {
  myhouse = document.getElementById("myhouse")

  myhouse.r = -45;
  myhouse.dr = 1;
  
  myhouse.addEventListener("click",function(){
    this.fly = true
  })
  
   loop();
})

function loop(){
  if(myhouse.fly){
    myhouse.r += myhouse.dr;
    myhouse.setAttribute("rotation",{x:myhouse.r,y:0,z:0})
   
  window.requestAnimationFrame( loop );
}}