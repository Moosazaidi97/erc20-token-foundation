// ERC20 Token Model
class ERC20Token {
  constructor(name, symbol, initialSupply = 0) {
    this.name = name;
    this.symbol = symbol;
    this.totalSupply = initialSupply;
    this.balances = {};
  }

  // Initialize owner
  initializeOwner(address) {
    this.balances[address] = this.totalSupply;
  }

  // Get balance
  balanceOf(address) {
    return this.balances[address] || 0;
  }

  // Mint tokens
  mint(address, amount) {
    if (amount <= 0) throw new Error("Invalid mint amount");

    this.totalSupply += amount;
    this.balances[address] = this.balanceOf(address) + amount;
  }

  // Burn tokens
  burn(address, amount) {
    if (amount <= 0) throw new Error("Invalid burn amount");
    if (this.balanceOf(address) < amount) throw new Error("Insufficient balance");

    this.totalSupply -= amount;
    this.balances[address] -= amount;
  }
}

export default ERC20Token;