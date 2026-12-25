// EDIT YOUR DETAILS HERE
const ME = {
  name: "Your Name",
  email: "you@example.com",
  whatsapp: "" // country code + number, digits only, e.g. 91XXXXXXXXXX
};

const $ = id => document.getElementById(id);
document.querySelectorAll("[data-name]").forEach(el => el.textContent = ME.name);
$("year").textContent = new Date().getFullYear();

const toggle = open => {
  $("links").classList.toggle("open", open);
  $("menu").setAttribute("aria-expanded", open);
};
$("menu").onclick = () => toggle(!$("links").classList.contains("open"));
$("links").onclick = () => toggle(false);

$("form").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = encodeURIComponent("Website enquiry from " + f.get("b"));
  const body = encodeURIComponent(f.get("m") + "\n\n" + f.get("n"));
  location.href = `mailto:${ME.email}?subject=${subject}&body=${body}`;
};

if (ME.whatsapp) {
  $("wa").href = "https://wa.me/" + ME.whatsapp;
  $("wa").hidden = false;
}
