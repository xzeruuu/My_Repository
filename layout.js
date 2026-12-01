(function () {
    var carousel = document.getElementById('carousel');
    var name = document.getElementById('name');
    var dots = document.getElementById('dots');
    var previous = document.getElementById('prev');
    var next = document.getElementById('next');
    var go = document.getElementById('go');
    var layouts = [
        { name: 'Three-photo strip', aspect: 0.56, columns: 1, rows: 3, foot: 28 },
        { name: 'Four-photo strip', aspect: 0.56, columns: 1, rows: 4, foot: 12 },
        { name: 'Four-photo grid', aspect: 0.65, columns: 2, rows: 2, foot: 38 },
        { name: 'Two-photo landscape', aspect: 0.98, columns: 1, rows: 2, foot: 27 }
    ];
    var selected = 0;
    var sheets = [];

    layouts.forEach(function (layout, index) {
        var sheet = document.createElement('button');
        var cells = document.createElement('span');
        var base = document.createElement('span');
        var indicator = document.createElement('span');
        var logo = document.createElement('img');

        sheet.type = 'button';
        sheet.className = 'sheet';
        sheet.classList.toggle('grid-layout', layout.name === 'Four-photo grid');
        sheet.setAttribute('aria-label', layout.name);
        sheet.setAttribute('aria-pressed', 'false');
        sheet.style.setProperty('--ar', layout.aspect);
        sheet.style.setProperty('--foot', layout.foot);
        cells.className = 'cells';
        cells.style.gridTemplateColumns = 'repeat(' + layout.columns + ', 1fr)';
        cells.style.gridTemplateRows = 'repeat(' + layout.rows + ', 1fr)';

        for (var i = 0; i < layout.columns * layout.rows; i += 1) {
            cells.appendChild(document.createElement('span')).className = 'cell';
        }

        base.className = 'base';
        logo.className = 'cam';
        logo.src = 'frontpage/SNAPKKURA.png';
        logo.alt = '';
        logo.setAttribute('aria-hidden', 'true');
        base.appendChild(logo);
        indicator.className = 'dot';
        indicator.setAttribute('aria-hidden', 'true');
        sheet.appendChild(cells);
        sheet.appendChild(base);
        carousel.appendChild(sheet);
        dots.appendChild(indicator);
        sheets.push(sheet);

        sheet.addEventListener('click', function () {
            selected = index;
            render();
        });
    });

    function render() {
        sheets.forEach(function (sheet, index) {
            var distance = index - selected;

            if (distance > layouts.length / 2) {
                distance -= layouts.length;
            } else if (distance < -layouts.length / 2) {
                distance += layouts.length;
            }

            sheet.style.setProperty('--d', distance);
            sheet.style.setProperty('--a', Math.abs(distance));
            sheet.classList.toggle('on', distance === 0);
            sheet.classList.toggle('back', Math.abs(distance) > 1);
            sheet.tabIndex = Math.abs(distance) > 1 ? -1 : 0;
            sheet.setAttribute('aria-pressed', String(distance === 0));
            dots.children[index].classList.toggle('active', index === selected);
        });
        name.textContent = layouts[selected].name;
        go.dataset.layout = layouts[selected].name;
    }

    previous.addEventListener('click', function () {
        selected = (selected - 1 + layouts.length) % layouts.length;
        render();
    });

    next.addEventListener('click', function () {
        selected = (selected + 1) % layouts.length;
        render();
    });

    go.addEventListener('click', function () {
        sessionStorage.setItem('snapkura-layout', layouts[selected].name);
    });

    render();
})();
// ISLA JANE AND VINCE PLEASE MAKE THE CODE FOR THE PETAL DROP FOR THIS PAGE//