class Box{
    constructor(x,z){
    
    this.x = x;
    this.z = z;
    this.y = 1;
    this.r = 0;
    this.dr = 1;
    this.flag = false;
    
    this.obj = document.getElementById("myhouse")
    this.onj.setAttribute("interact","");
    this.obj.setAttribute("position",{x:this.x,y:this.y,z:this.z})

    this.obj.addEventListener("mouseenter",()=>{
        this.flag = true;
        this.obj.setAttribute("color","orange");
        
    })
    this.obj.addEventListener("mouseleave",()=>{
        this.flag = false;
        this.obj.setAttribute("color","white");
    })
    screen.append(this.obj)

}
update(){
    if(this.flag){
        this.r += this.dr;
        this.obj.setAttribute("rotation",{x:this.r,y:0,z:0});
    }
}



}
