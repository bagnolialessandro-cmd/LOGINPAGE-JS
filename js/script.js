const utenti = ["ciccioGamer", "icardi", "khaby", "rocco", "anna"];
const password = ["ciccio1", "wandanara", "tiktok", "siffredi33", "tatangelo"];

const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");
const eyeIcon = document.getElementById("eyeIcon");

togglePassword.addEventListener("click", function () {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    
    eyeIcon.classList.toggle("bi-eye");
    eyeIcon.classList.toggle("bi-eye-slash");
});

document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault(); 

    const userInput = document.getElementById("username").value.trim();
    const passInput = document.getElementById("password").value;
    const msgBox = document.getElementById("messaggio");

    let userTrovato = false;
    let indiceUser = -1;

    for (let i = 0; i < utenti.length; i++) {
        if (utenti[i] === userInput) {
            userTrovato = true;
            indiceUser = i;
            break;
        }
    }

    if (!userTrovato) {
        msgBox.className = "mt-3 alert alert-danger text-center p-2";
        msgBox.textContent = "Errore: Username inesistente o errato!";
    } else {
        if (password[indiceUser] === passInput) {
            msgBox.className = "mt-3 alert alert-success text-center p-2";
            msgBox.textContent = "Accesso effettuato con successo! Benvenuto " + userInput + ".";
        } else {
            msgBox.className = "mt-3 alert alert-warning text-center p-2";
            msgBox.textContent = "Errore: Password errata per questo utente!";
        }
    }
});