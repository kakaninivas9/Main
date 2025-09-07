// Educational demo only — NO real tracking

const MOCK_DATA = {
  IN: {
    dial: "+91",
    expectLen: 10,
    carriers: {
      "9849": { carrier: "MockTel AP", region: "Andhra Pradesh (Mock)" },
      "9030": { carrier: "MockNet KA", region: "Karnataka (Mock)" },
      "9440": { carrier: "EduCell TN", region: "Tamil Nadu (Mock)" }
    }
  },
  US: {
    dial: "+1",
    expectLen: 10,
    carriers: {
      "212": { carrier: "Mock Wireless", region: "New York (Mock)" },
      "415": { carrier: "Edu Mobile", region: "San Francisco (Mock)" }
    }
  }
};

const els = {
  form: document.getElementById('lookupForm'),
  country: document.getElementById('country'),
  dialCode: document.getElementById('dialCode'),
  msisdn: document.getElementById('msisdn'),
  consent: document.getElementById('consent'),
  clear: document.getElementById('clear'),
  results: document.getElementById('results'),
  resE164: document.getElementById('resE164'),
  resValidity: document.getElementById('resValidity'),
  resCountry: document.getElementById('resCountry'),
  resCarrier: document.getElementById('resCarrier'),
  resRegion: document.getElementById('resRegion')
};

function updateDialPrefix() {
  const meta = MOCK_DATA[els.country.value];
  els.dialCode.textContent = meta.dial;
}
updateDialPrefix();

els.country.addEventListener('change', updateDialPrefix);

els.clear.addEventListener('click', () => {
  els.msisdn.value = "";
  els.results.classList.add("hidden");
});

els.form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!els.consent.checked) {
    alert("Please agree that this is only a demo.");
    return;
  }

  const country = els.country.value;
  const raw = els.msisdn.value.trim();
  const meta = MOCK_DATA[country];
  const digits = raw.replace(/\\D/g, "");
  const valid = digits.length === meta.expectLen;

  els.resE164.textContent = valid ? meta.dial + digits : "—";
  els.resValidity.textContent = valid ? "Valid length" : "Invalid length";
  els.resCountry.textContent = country === "IN" ? "India" : "United States";

  let info = null;
  if (valid) {
    if (country === "IN") info = meta.carriers[digits.slice(0,4)];
    if (country === "US") info = meta.carriers[digits.slice(0,3)];
  }
  els.resCarrier.textContent = info ? info.carrier : "—";
  els.resRegion.textContent = info ? info.region : "—";

  els.results.classList.remove("hidden");
});
