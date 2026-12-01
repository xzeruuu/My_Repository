(function () {
    var f = document.getElementById('flash'), b = document.getElementById('start');
    b.addEventListener('click', function () {
        f.classList.remove('go'); void f.offsetWidth; f.classList.add('go');
    });
})();

// PETALS TAGAK2 - ISLA