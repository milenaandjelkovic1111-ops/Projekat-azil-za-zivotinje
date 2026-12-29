document.addEventListener('DOMContentLoaded', function () {
    const adForm = document.getElementById('adForm');

    adForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const petName = document.getElementById('petName').value.trim();
        const petDescription = document.getElementById('petDescription').value.trim();
        const contact = document.getElementById('contact').value.trim();
        const adId = Date.now().toString();

        const newAd = { id: adId, petName, petDescription, contact };
        let ads = JSON.parse(localStorage.getItem('ads')) || [];
        ads.push(newAd);
        localStorage.setItem('ads', JSON.stringify(ads));
        adForm.reset();
        alert('Оглас успешно додат!');
    });
});
