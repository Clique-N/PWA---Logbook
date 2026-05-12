if('serviceWorker' in navigator){
    navigator.serviceWorker.register('js/sw.js')
    .then(() => console.log("Service Worker registrado"))
    .catch(err => console.error("Erro ao registrar Service Worker", err));
}

const installButton = document.querySelector('.app__button');

let deferredPrompt;

window.addEventListener("beforeinstallprompt", (e) =>{
    e.preventDefault();
    deferredPrompt = e;
    installButton.style.display = 'block';
})

installButton.addEventListener("click", () => {
    if(!deferredPrompt) return;

    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choice) => {
        console.log(choice.outcome);
        deferredPrompt = null;
        installButton.style.display = 'none';
    })
})