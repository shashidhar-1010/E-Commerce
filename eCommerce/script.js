const bar = document.getElementById('bar');
const nav = document.getElementById('navbar')
const close = document.getElementById('close')

// checking if the hambugger is open or not 
// if its not open on click event it should open the navbar

if(bar){
    bar.addEventListener('click',()=>{
        nav.classList.add('active');
    })
}

// if you click on the close icon we need to go to the home page
if(close){
    close.addEventListener('click',()=>{
        nav.classList.remove('active');
    })
}