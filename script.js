// Menu data: edit items and prices here.
const menu = {
  "Chai & Coffee": [["Masala Chai","₹60","Ginger, cardamom and fresh milk, brewed slow."],["Filter Coffee","₹90","South Indian style, strong and frothy."],["Cold Coffee","₹130","Blended with ice cream, a student favourite."],["Kesar Chai","₹80","Saffron-infused, lightly sweet."]],
  "Bakes": [["Butter Croissant","₹110","Flaky, baked fresh each morning."],["Chocolate Brownie","₹120","Dense, fudgy, served warm."],["Banana Walnut Loaf","₹95","Moist slice, great with chai."],["Eggless Cupcake","₹70","Vanilla or chocolate."]],
  "Snacks": [["Veg Grilled Sandwich","₹140","Cheese, veggies and green chutney."],["Peri Peri Fries","₹120","Crisp fries with house seasoning."],["Paneer Wrap","₹160","Tandoori paneer with mint mayo."],["Maska Bun","₹60","Soft bun, butter, perfect with chai."]]
};
const reviews = [["Best masala chai in the area, and the brownie is unreal.","Sample review · Student"],["Quiet, clean and great for working with a laptop.","Sample review · Freelancer"],["We booked a small birthday here and the team was lovely.","Sample review · Family"]];

const tabs = document.getElementById("tabs"), grid = document.getElementById("menu-grid");
function show(cat){
  grid.innerHTML = "";
  menu[cat].forEach(([n,p,d]) => {
    const c = document.createElement("article"); c.className = "card";
    c.innerHTML = `<div class="row"><h3></h3><span class="price"></span></div><p></p>`;
    c.querySelector("h3").textContent = n; c.querySelector(".price").textContent = p; c.querySelector("p").textContent = d;
    grid.appendChild(c);
  });
  tabs.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t.textContent === cat));
}
Object.keys(menu).forEach(cat => {
  const b = document.createElement("button"); b.className = "tab"; b.type = "button"; b.setAttribute("role","tab"); b.textContent = cat;
  b.onclick = () => show(cat); tabs.appendChild(b);
});
show(Object.keys(menu)[0]);

reviews.forEach(([q,w]) => {
  const c = document.createElement("article"); c.className = "card";
  c.innerHTML = `<p style="margin:0;color:inherit"></p><p></p>`;
  c.children[0].textContent = "“" + q + "”"; c.children[1].textContent = w;
  document.getElementById("reviews").appendChild(c);
});

// Mobile nav
const burger = document.getElementById("burger"), nav = document.getElementById("nav");
burger.onclick = () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
nav.querySelectorAll("a").forEach(a => a.onclick = () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); });

// Contact form: validates, then opens the visitor's email app with the message filled in.
const OWNER_EMAIL = "prajapatipriten2969@gmail.com"; // change to the café's email
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const n = document.getElementById("f-name").value.trim(), m = document.getElementById("f-mail").value.trim(), g = document.getElementById("f-msg").value.trim();
  const err = document.getElementById("f-err");
  if (!n || !g || !/^\S+@\S+\.\S+$/.test(m)) { err.textContent = "Please fill in your name, a valid email and a message."; return; }
  err.textContent = "";
  location.href = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent("Website enquiry from " + n)}&body=${encodeURIComponent(g + "\n\n" + n + " (" + m + ")")}`;
});
