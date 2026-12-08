const homeBtn = document.querySelector('#mjFashion-btn');

if(homeBtn){
    homeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = '/plug-in/minjikim-javascript/mjFashion/mjFashion.html'
    });
}