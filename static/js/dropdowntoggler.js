function dropdowntoggler(e)
{  e.stopPropagation();
   let submenu = document.querySelector(".sub-menu");
   console.log(submenu);
   submenu.classList.toggle("active");
}

document.addEventListener("click",function(e)
{
    let submenu = document.querySelector(".sub-menu");

    if(submenu.classList.contains("active"))
    {
        submenu.classList.remove("active");
    }
})

function toggleMobileMenu(event)
{
    let mobileMenu = document.querySelector(".mobile-menu");
    console.log(mobileMenu);
    mobileMenu.classList.toggle("active");

}
function contenttoggler(e)
{
    console.log(e);
   let el= document.getElementById(e);
   let applied=document.querySelector(".abactivate");
   applied.classList.remove('abactivate');
   applied.classList.add('abdeactivate');
   el.classList.add("abactivate");
}
function check()
{
    console.log("hello");
}


