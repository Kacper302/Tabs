const buttons = document.querySelectorAll('.btn');
const tabs = document.querySelectorAll('.tabs');

buttons.forEach((btn, index) => {
   btn.addEventListener('click', () => {

    buttons.forEach((el) => {
    el.classList.remove('selected');
    })

    tabs.forEach((tab) => {
    tab.classList.remove('selected');
    })

    btn.classList.add('selected')
    tabs[index].classList.add('selected')
   })
})