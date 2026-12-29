document.getElementById("searchButton").addEventListener("click", function (event) {
    event.preventDefault();
    const searchTerm = document.getElementById("searchInput").value.trim().toLowerCase();
    const highlighted = document.querySelectorAll(".highlight");
    highlighted.forEach(el => el.classList.remove("highlight"));
    if (searchTerm === "") {
        alert("Унесите текст за претрагу.");
        return;
    }
    const elements = document.body.querySelectorAll("*:not(script):not(style)");
    let found = false;

    elements.forEach(element => {
        if (element.children.length === 0) { 
            const text = element.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                const regex = new RegExp(searchTerm, "gi");
                element.innerHTML = element.textContent.replace(
                    regex,
                    match => `<span class="highlight">${match}</span>`
                );
                found = true;
            }
        }
    });

    if (!found) {
        alert("Није пронађено ниједно подударање.");
    }
});

document.querySelectorAll('.dropdown').forEach(function (dropdown) {
    const menu = dropdown.querySelector('.dropdown-menu');

    dropdown.addEventListener('mouseenter', function () {
        menu.style.setProperty('display', 'block', 'important');
        setTimeout(() => {
            menu.style.opacity = '1';
            menu.style.transform = 'translateY(0)';
        }, 10);
    });

    dropdown.addEventListener('mouseleave', function () {
        menu.style.opacity = '0';
        menu.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            menu.style.setProperty('display', 'none', 'important');
        }, 300);
    });
});

const navLinks = document.querySelectorAll('.nav-link, .dropdown-item');
const currentPage = window.location.pathname.split('/').pop();

navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');

        const dropdownParent = link.closest('.dropdown');
        if (dropdownParent) {
            const dropdownToggle = dropdownParent.querySelector('.dropdown-toggle');
            if (dropdownToggle) {
                dropdownToggle.classList.add('active');
            }
        }
    } else {
        link.classList.remove('active');
    }
});

if (currentPage === '' || currentPage === 'index.html') {
    document.querySelector('a[href="index.html"]').classList.add('active');
}


