let navBar = document.getElementById("nav-bar")
document.addEventListener("scroll",function(event){
 let scrollValue = document.documentElement.scrollTop;
 if(scrollValue > 0){
   navBar.classList.add("scrolled")

 }else{
   navBar.classList.remove("scrolled")
 }
})