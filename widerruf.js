(function () {
  "use strict";

  var form = document.getElementById("widerruf-form");
  if (!form) return;

  var stepForm = document.getElementById("step-form");
  var stepConfirm = document.getElementById("step-confirm");
  var errorEl = document.getElementById("form-error");
  var confirmBtn = document.getElementById("confirm");
  var backBtn = document.getElementById("back");

  function value(id) {
    return String(document.getElementById(id).value || "").replace(/\s+/g, " ").trim();
  }

  function showError(message) {
    errorEl.hidden = !message;
    errorEl.textContent = message || "";
  }

  function validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function collect() {
    return {
      name: value("name"),
      email: value("email").toLowerCase(),
      product: value("product"),
      purchaseDate: value("purchaseDate"),
      reference: value("reference"),
      website: value("website")
    };
  }

  function validate(data) {
    if (data.name.length < 2) return "Bitte gib deinen Namen an.";
    if (!validEmail(data.email)) return "Bitte gib eine gültige E-Mail-Adresse an.";
    if (data.product.length < 2) return "Bitte gib das gekaufte Produkt an.";
    return "";
  }

  function fillConfirm(data) {
    document.getElementById("show-name").textContent = data.name;
    document.getElementById("show-email").textContent = data.email;
    document.getElementById("show-product").textContent = data.product;
    document.getElementById("show-date").textContent = data.purchaseDate || "nicht angegeben";
    document.getElementById("show-reference").textContent = data.reference || "nicht angegeben";
  }

  ["name", "email", "product", "purchaseDate", "reference"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", function () {
      if (!errorEl.hidden) showError("");
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = collect();
    var message = validate(data);
    if (message) {
      showError(message);
      return;
    }
    showError("");
    fillConfirm(data);
    stepForm.hidden = true;
    stepConfirm.hidden = false;
    confirmBtn.focus();
  });

  backBtn.addEventListener("click", function () {
    stepConfirm.hidden = true;
    stepForm.hidden = false;
    showError("");
    document.getElementById("name").focus();
  });

  confirmBtn.addEventListener("click", function () {
    var data = collect();
    var message = validate(data);
    if (message) {
      showError(message);
      stepConfirm.hidden = true;
      stepForm.hidden = false;
      return;
    }
    confirmBtn.disabled = true;
    showError("");
    fetch("/api/widerruf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        product: data.product,
        purchaseDate: data.purchaseDate,
        reference: data.reference,
        website: data.website,
        confirmed: true
      })
    }).then(function (res) {
      return res.json().then(function (body) {
        return { ok: res.ok, body: body };
      });
    }).then(function (result) {
      if (!result.ok || !result.body || !result.body.ok) {
        throw new Error("send");
      }
      window.location.href = "/widerruf-danke";
    }).catch(function () {
      confirmBtn.disabled = false;
      showError("Der Widerruf konnte gerade nicht gesendet werden. Bitte versuche es erneut oder schreib an hello@shiftmyhorizon.com.");
    });
  });
})();
