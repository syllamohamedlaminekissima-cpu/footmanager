const $ = (id) => document.getElementById(id);

async function init() {
  const { data: sessionData } = await sb.auth.getSession();
  if (!sessionData.session) {
    location.href = "index.html";
    return;
  }

  const { data, error } = await sb
    .from("profiles")
    .select("full_name, role, clubs(name, city)")
    .eq("id", sessionData.session.user.id)
    .single();

  if (error || !data) {
    $("club-name").textContent = "Erreur de chargement du profil.";
    return;
  }

  $("club-name").textContent = data.clubs ? data.clubs.name : "Aucun club";
  $("club-city").textContent = data.clubs && data.clubs.city ? data.clubs.city : "";
  $("user-name").textContent = data.full_name || "";
  $("user-role").textContent = "Rôle : " + data.role;
}

$("logout").addEventListener("click", async () => {
  await sb.auth.signOut();
  location.href = "index.html";
});

init();
