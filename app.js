import ERC20Token from "./tokenModel.js";

const owner = "user1";

// Initialize Token
const token = new ERC20Token("DemoToken", "DMT", 1000);
token.initializeOwner(owner);

// Update UI
function updateUI() {
  document.getElementById("supply").innerText = token.totalSupply;
  document.getElementById("balance").innerText = token.balanceOf(owner);
}

// Mint
window.mint = function () {
  const amount = parseInt(document.getElementById("mintInput").value);

  try {
    token.mint(owner, amount);
    updateUI();
  } catch (err) {
    alert(err.message);
  }
};

// Burn
window.burn = function () {
  const amount = parseInt(document.getElementById("burnInput").value);

  try {
    token.burn(owner, amount);
    updateUI();
  } catch (err) {
    alert(err.message);
  }
};

// Initial load
updateUI();