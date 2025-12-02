document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {

        const price = Number(card.querySelector('.price').innerHTML);
        const contador = card.querySelector('.contador');
        const total = card.querySelector('.total');
        const btnplus = card.querySelector('.btnplus');
        const btnminus = card.querySelector('.btnminus');

        btnplus.addEventListener('click', () => {
            let elementplus = Number(contador.innerHTML);
            elementplus = elementplus + 1;
            contador.innerHTML = elementplus;
            total.innerHTML = price * elementplus;
        });

        btnminus.addEventListener('click', () => {
            let elementminus = Number(contador.innerHTML);
            elementminus = Math.max(0, elementminus - 1);
            contador.innerHTML = elementminus;
            total.innerHTML= price * elementminus;
        });

    });
});