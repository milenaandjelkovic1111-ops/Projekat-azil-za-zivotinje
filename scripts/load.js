function odjavise() {
  alert("Успешно сте се одјавили!");
  window.location.href = "index.html";
}


document.addEventListener("DOMContentLoaded", function () {
  const header = document.getElementById("heder");
  const navbar = document.getElementById("navigacija");

  const headerHeight = header.offsetHeight;

  window.addEventListener("scroll", function () {
      if (window.scrollY > headerHeight) {
          navbar.classList.add("navbar-fixed");
      } else {
          navbar.classList.remove("navbar-fixed");
      }
  });
});


document.getElementById('heder').innerHTML=`<div class="logo-title d-flex align-items-center">
        <a href="index.html"><img src="images/logopng.png" alt="Logo" class="img-fluid" style="max-width: 80px;"/></a>
        <h1>Азил за животиње "Спас"</h1>
    </div>
    <div class="contact-info">
      <a href="kontakt.html"><button class="kontakt-btn">Контакт</button></a>
    </div>
    </header>`;
document.getElementById('futer').innerHTML=`<p>&copy; 2024, Милена Анђелковић 2001/2022, Рачунарство и информатика, Факултет техничких наука у Косовској Митровици</p>`;
document.getElementById('navigacija').innerHTML=`<div class="container-fluid">
    <button id="pljeska" class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link" aria-current="page" href="index.html">Почетна</a>
        </li>
        <li class="nav-item">
          <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Животиње
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="ptice.html">Птице</a></li>
                <li><a class="dropdown-item" href="macke.html">Мачке</a></li>
                <li><a class="dropdown-item" href="psi.html">Пси</a></li>
              </ul>
            </li>
        </li>
        <li class="nav-item">
          <a class="nav-link" aria-current="page" href="izgubljeni.html">Изугбљени љубимци</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" aria-current="page" href="dodajoglas.html">Додај оглас</a>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Мој налог
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="pogledajoglase.html">Погледај огласе</a></li>
            <li><a class="dropdown-item" href="podaci.html">Подаци о налогу</a></li>
            <li><hr class="dropdown-divider"/></li>
            <li><a class="dropdown-item" onclick="odjavise()" href="#">Одјави се</a></li>
          </ul>
        </li>
        <li class="nav-item">
          <a class="nav-link" aria-current="page" href="onama.html">О нама</a>
        </li>
      </ul>
      <form class="d-flex" role="search">
        <input class="form-control me-2" id="searchInput" type="search" placeholder="Претражи" aria-label="Search" />
        <button class="btn btn-outline-success" id="searchButton" type="button">Претражи</button>
      </form>
    </div>
  </div>`;
