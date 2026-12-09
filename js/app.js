document.addEventListener('DOMContentLoaded', () => {
    const navLinkBuenasTardes = document.querySelector('.nav-link[href="#buenas-tardes"]');
    if (!navLinkBuenasTardes) return;

    navLinkBuenasTardes.addEventListener('click', (event) => {
        event.preventDefault();
        alert('¡Buenas Tardes! Espero que te estés relajando y disfrutando de un buen momento.');
    });
});