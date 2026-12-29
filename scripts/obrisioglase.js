function obrisioglase()
{
    if (localStorage.length > 0) {
        localStorage.clear();
        alert("Успешно сте уклонили огласе!");
    } else {
        alert("Тренутно нема огласа!");
    }   
}