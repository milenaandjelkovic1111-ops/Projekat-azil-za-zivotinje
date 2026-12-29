document.querySelector('button').addEventListener('click', function () {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
  
    if (!name.value.trim()) {
      alert('Молимо вас да унесете име.');
      name.focus();
      return;
    }
  
    if (!email.value.trim()) {
      alert('Молимо вас да унесете емаил.');
      email.focus();
      return;
    }
  
    if (!message.value.trim()) {
      alert('Молимо вас да унесете поруку.');
      message.focus();
      return;
    }
    alert('Порука успешно послата!');
    name.value = '';
    email.value = '';
    message.value = '';
  });
  