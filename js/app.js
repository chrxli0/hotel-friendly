var defaultTitleText = 'Привет, мой друг! Добро пожаловать на сайт группы отелей Selly Hotels!';
var promoTitle = document.getElementById('promoTitle');
promoTitle.innerText = defaultTitleText;

document.addEventListener('DOMContentLoaded', function() {
    var modal = document.getElementById('nameModal');
    var form = document.getElementById('nameForm');
    var input = document.getElementById('userNameInput');
    var savedName = localStorage.getItem('sellyGuestName');

    if (savedName) {
        updateTitle(savedName);
    } else {
        modal.classList.add('active');
    }

    // Обработка отправки формы
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        var name = input.value.trim();

        if (name) {
            localStorage.setItem('sellyGuestName', name);
            updateTitle(name);
            modal.classList.remove('active');
        }
    });

    function updateTitle(name) {
        var newTitle = defaultTitleText.replace('мой друг', name);
        promoTitle.innerText = newTitle;
    }
});