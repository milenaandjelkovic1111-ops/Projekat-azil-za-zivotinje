document.addEventListener('DOMContentLoaded', function () {
    const adsContainer = document.getElementById('adsContainer');
    const ads = JSON.parse(localStorage.getItem('ads')) || [];
    ads.forEach((ad) => {
        const adHTML = `
            <div class="col-md-4" id="ad-${ad.id}">
                <div class="card mb-4">
                    <div class="card-body">
                        <h3 class="card-title zelena">Име животиње: ${ad.petName}</h3>
                        <p class="card-text"><strong>Опис:</strong> ${ad.petDescription}</p>
                        <p class="card-text"><strong>Контакт телефон:</strong> ${ad.contact}</p>
                        <button class="btn btn-primary mb-3" onclick="downloadPdf('${ad.petName}', '${ad.petDescription}', '${ad.contact}')">Преузми у PDF формату</button>
                        <button class="btn btn-danger mb-3" onclick="deleteAd('${ad.id}')">Обриши оглас</button>
                    </div>
                    <div class="card-footer">
                        <h5 class="zelena">Оставите коментар:</h5>
                        <form class="commentForm">
                            <div class="mb-3">
                                <textarea class="form-control commentText" rows="2" placeholder="Унесите ваш коментар..."></textarea>
                            </div>
                            <button type="submit" class="btn btn-success">Пошаљи</button>
                        </form>
                        <ul class="commentsList"></ul>
                    </div>
                </div>
            </div>
        `;
        adsContainer.insertAdjacentHTML('beforeend', adHTML); // Dodaje na kraj liste
    });
});

function deleteAd(adId) {
    let ads = JSON.parse(localStorage.getItem('ads')) || [];
    console.log('Pre brisanja:', ads);
    const updatedAds = ads.filter(ad => ad.id !== adId);
    console.log('Posle brisanja:', updatedAds);
    if (ads.length !== updatedAds.length) {
        localStorage.setItem('ads', JSON.stringify(updatedAds));
    } else {
        console.error('ID nije pronađen:', adId);
    }
    const adElement = document.getElementById(`ad-${adId}`);
    if (adElement) {
        adElement.remove();
    }

    alert('Оглас је успешно обрисан!');
}
