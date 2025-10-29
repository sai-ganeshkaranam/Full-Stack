
    const today = new Date();
    const options = { day: 'numeric', month: 'long' };
    const formattedDate = today.toLocaleDateString('en-US', options);
    document.getElementById('date').textContent = formattedDate;
