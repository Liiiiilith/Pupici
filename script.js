document.addEventListener('DOMContentLoaded', () => {
    // Logica pentru Pagina 1
    const plusBtn = document.getElementById('buton-plus');
    const minusBtn = document.getElementById('buton-minus');
    const afisaj = document.getElementById('afisaj-pupici');

    if (plusBtn) {
        let clickCount = 0;

        minusBtn.addEventListener('click', () => {
            minusBtn.classList.add('inactiv');
            minusBtn.disabled = true;
        });

        plusBtn.addEventListener('click', () => {
            clickCount++;
            afisaj.classList.remove('pop-in', 'pulse-once'); // Reseteaza animatiile
            void afisaj.offsetWidth; // Truc pentru a reporni animatia

            switch (clickCount) {
                case 1:
                    afisaj.textContent = '1';
                    afisaj.classList.add('pop-in');
                    break;
                case 2:
                    afisaj.textContent = '100';
                    afisaj.classList.add('pop-in');
                    break;
                case 3:
                    afisaj.textContent = '100000';
                    afisaj.classList.add('pop-in');
                    break;
                case 4:
                    afisaj.textContent = 'Pe tooooti';
                    afisaj.classList.add('pulse-once');
                    afisaj.classList.add('clickable');
                    plusBtn.style.display = 'none';
                    minusBtn.style.display = 'none';
                    afisaj.addEventListener('click', () => {
                        window.location.href = 'pagina2.html';
                    });
                    break;
            }
        });
    }

    // Logica pentru Pagina 2
    const butonInima = document.getElementById('buton-inima');
    if (butonInima) {
        butonInima.addEventListener('click', () => {
            window.location.href = 'pagina3.html';
        });
    }

    // Logica pentru Pagina 3 - Tranzitia cu inimioare (explozie radială)
    const butonScrisoare = document.getElementById('buton-scrisoare');
    const overlay = document.getElementById('overlay-tranzitie');

    if (butonScrisoare) {
        butonScrisoare.addEventListener('click', () => {
            overlay.style.display = 'block';

            const buttonRect = butonScrisoare.getBoundingClientRect();
            const buttonCenterX = buttonRect.left + buttonRect.width / 2;
            const buttonCenterY = buttonRect.top + buttonRect.height / 2;

            for (let i = 0; i < 50; i++) {
                const inima = document.createElement('span');
                inima.innerHTML = '❤️';
                inima.classList.add('inima-tranzitie');

                // Poziția de start: centrul scrisorii
                inima.style.left = buttonCenterX + 'px';
                inima.style.top = buttonCenterY + 'px';

                // Direcție radială random
                const angle = Math.random() * 2 * Math.PI;
                const distance = 200 + Math.random() * 200;
                const dx = Math.cos(angle) * distance;
                const dy = Math.sin(angle) * distance * -1; // în sus

                inima.style.setProperty('--dx', dx + 'px');
                inima.style.setProperty('--dy', dy + 'px');

                // Dimensiune și delay random
                inima.style.fontSize = (Math.random() * 2 + 1) + 'em';
                inima.style.animationDelay = (Math.random() * 0.5) + 's';

                overlay.appendChild(inima);

                // Elimină inima după animație
                inima.addEventListener('animationend', () => {
                    inima.remove();
                });
            }

            // După 2 secunde trece la pagina 4
            setTimeout(() => {
                window.location.href = 'pagina4.html';
            }, 2000);
        });
    }
});