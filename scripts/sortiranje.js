const sortCriteria = document.getElementById('sortCriteria');
const animalContainer = document.getElementById('animalContainer');
const searchInput = document.getElementById('searchInput');
const animals = Array.from(animalContainer.querySelectorAll('.animal'));

sortCriteria.addEventListener('change', () => {
    const criteria = sortCriteria.value;
    animals.sort((a, b) => {
        if (criteria === 'weight') {
            return parseInt(a.dataset.weight) - parseInt(b.dataset.weight);
        } else if (criteria === 'lifespan') {
            return parseInt(b.dataset.lifespan) - parseInt(a.dataset.lifespan);
        }
    });
    animals.forEach(animal => animalContainer.appendChild(animal));
});

searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    animals.forEach(animal => {
        const name = animal.querySelector('h2').textContent.toLowerCase();
        if (name.includes(query)) {
            animal.style.display = '';
        } else {
            animal.style.display = 'none';
        }
    });
});
