function downloadPdf(name, description, contact) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('Оглас', 10, 20);

    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(12);
    doc.text(`Име животиње: ${name}`, 10, 30);
    doc.text(`Опис: ${description}`, 10, 40);
    doc.text(`Контакт телефон: ${contact}`, 10, 50);

    doc.save(`${name}.pdf`);
}

document.addEventListener('DOMContentLoaded', function () {
    const adsContainer = document.getElementById('adsContainer');

    adsContainer.addEventListener('submit', function (event) {
        if (event.target.classList.contains('commentForm')) {
            event.preventDefault();

            const form = event.target;
            const commentText = form.querySelector('.commentText').value.trim();
            const commentsList = form.nextElementSibling;

            if (commentText) {
                const li = document.createElement('li');
                li.textContent = commentText;
                commentsList.appendChild(li); 
                form.querySelector('.commentText').value = ''; 
            }
        }
    });
});

