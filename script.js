const buttons = document.querySelectorAll('.btn');
const tabs = document.querySelectorAll('.tabs');

buttons.forEach((el, index) => {
    if(el.classList.contains("selected")){
        el.classList.remove("selected")
    }
})