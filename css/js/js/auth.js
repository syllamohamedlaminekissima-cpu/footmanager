const $ = (id) => document.getElementById(id);

function showMsg(text, type) {
  const m = $("msg");
  m.textContent = text;
  m.className = "msg " + type;
}

function translateError(err) {
  const t = (err.message || "").toLowerCase();
  if (t.includes("invalid login")) return "Email ou mot de passe incorrect.";
  if (t.includes("already registered")) return "Cet email est déjà utilisé.";
  if (t.includes("password")) return "Mot de passe trop faible (8 caractères min.).";
  if (t.includes("rate limit")) return "Trop de tentatives. Réessayez plus tard.";
  if (t.includes("fetch")) return "Problème de connexion internet.";
  return "Une erreur est survenue : " + err.message;
}

function switchTab(login) {
  $("form-login").classList.toggle("hidden", !login);
  $("form-signup").classList.toggle("hidden", login);
  $("tab-login").classList.toggle("active", login);
  $("tab-signup").classList.toggle("active", !login);
  $("msg").className = "msg";
}

$("tab-login").addEventListener("click", () => switchTab(true));
$("tab-signup").addEventListener("click", () => switchTab(false));

// Déjà connecté ? On va directement au tableau de bord
sb.auth.getSession().then(({ data }) => {
  if (data.session) location.href = "dashboard.html";
});

$("form-login").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = e.target.querySelector("button[type=submit]");
  btn.disabled = true;
  const { error } = await sb.auth.signInWithPassword({
    email: $("l-email").value.trim(),
    password: $("l-pass").value,
  });
  btn.disabled = false;
  if (error) return showMsg(translateError(error), "error");
  location.href = "dashboard.html";
});

$("form-signup").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = e.target.querySelector("button[type=submit]");
  const password = $("s-pass").value;
  if (password.length < 8) return showMsg("Mot de passe : 8 caractères minimum.", "error");

  btn.disabled = true;
  const { data, error } = await sb.auth.signUp({
    email: $("s-email").value.trim(),
    password,
    options: {
      data: {
        full_name: $("s-name").value.trim(),
        club_name: $("s-club").value.trim(),
        city: $("s-city").value.trim(),
      },
    },
  });
  btn.disabled = false;
  if (error) return showMsg(translateError(error), "error");

  if (data.session) {
    location.href = "dashboard.html";
  } else {
    showMsg("Compte créé. Vérifiez votre email pour confirmer.", "ok");
  }
});
