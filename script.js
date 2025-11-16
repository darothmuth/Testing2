// Toggle three-dots menu
const overflowBtn = document.querySelector('.overflow-btn');
const overflowMenu = document.querySelector('.overflow-menu');

overflowBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  overflowMenu.classList.toggle('is-open');
  overflowBtn.setAttribute(
    'aria-expanded',
    overflowMenu.classList.contains('is-open') ? 'true' : 'false'
  );
});

// Close menu when clicking outside
document.addEventListener('click', () => {
  overflowMenu.classList.remove('is-open');
  overflowBtn.setAttribute('aria-expanded', 'false');
});

// Close menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    overflowMenu.classList.remove('is-open');
    overflowBtn.setAttribute('aria-expanded', 'false');
  }
});

// Section switching logic
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    sections.forEach((sec) => sec.classList.add('is-hidden'));
    const target = btn.getAttribute('data-target');
    document.getElementById(target).classList.remove('is-hidden');
    overflowMenu.classList.remove('is-open');
    overflowBtn.setAttribute('aria-expanded', 'false');
  });
});



 // ✅ Reimbursement form logic
document.getElementById("reimbursementForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("staffName").value;
  const date = document.getElementById("expenseDate").value;
  const desc = document.getElementById("description").value;
  const amount = document.getElementById("amount").value;

  const table = document.querySelector("#recordsTable tbody");
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${name}</td>
    <td>${date}</td>
    <td>${desc}</td>
    <td>$${parseFloat(amount).toFixed(2)}</td>
    <td>Pending</td>
    <td>
      <button onclick="this.parentElement.parentElement.cells[4].innerText='Approved'">Approve</button>
      <button onclick="this.parentElement.parentElement.cells[4].innerText='Rejected'">Reject</button>
    </td>
  `;

  table.appendChild(row);
  this.reset();
});

// Hero buttons logic
function showSection(id) {
  sections.forEach((sec) => sec.classList.add("is-hidden"));
  const target = document.getElementById(id);
  if (target) {
    target.classList.remove("is-hidden");
  }
}

document.getElementById("learnMoreBtn")?.addEventListener("click", () => {
  showSection("about");
});

document.getElementById("getLocationBtn")?.addEventListener("click", () => {
  // ប្រើ query string ជំនួស coordinates
  const address = "118 St 360, Phnom Penh";
  window.open(`https://www.google.com/maps/search/?q=${encodeURIComponent(address)}`, "_blank");
});

// ✅ Welcome Screen Animation
function typeEffect(element, text, delay=100, callback) {
  let i = 0;
  function typing() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, delay);
    } else if (callback) {
      callback();
    }
  }
  typing();
}

function typeEffect(element, text, delay = 80, callback) {
  element.innerHTML = "";
  let i = 0;
  function typing() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, delay);
    } else if (callback) {
      callback();
    }
  }
  typing();
}

window.addEventListener("load", () => {
  const logo = document.getElementById("logoBig");
  const companyName = document.getElementById("companyName");
  const welcomeText = document.getElementById("welcomeText");
  const welcomeScreen = document.getElementById("welcome-screen");

  // ✅ Step 1: Logo flies in first (no company name yet)
  setTimeout(() => {
    logo.style.opacity = 1;
    logo.style.top = "50%";
    logo.style.transform = "translate(-50%, -50%) scale(2)";

    // ✅ Step 2: Logo stays longer before fading out
    setTimeout(() => {
      logo.style.opacity = 0;

      // ✅ Step 3: After logo disappears, show company name + welcome text
      setTimeout(() => {
        companyName.style.opacity = 1;
        welcomeText.style.opacity = 1;

        typeEffect(companyName, "DYNAMIC FUSION CO., LTD", 50, () => {
          typeEffect(welcomeText, "Welcome to our Website", 50, () => {
            setTimeout(() => {
              welcomeScreen.style.display = "none";
            }, 2000);
          });
        });
      }, 1000); // wait for logo to fully fade
    }, 4000); // logo stays 4s
  }, 500); // delay before logo flies in
});