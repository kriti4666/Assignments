const readline = require('readline');

// Player class representing a player in the game
class Player {
  constructor(name, health, strength, attack) {
    this.name = name;
    this.initialHealth = health; // Store initial health for displaying purposes
    this.health = health;
    this.strength = strength;
    this.attack = attack;
  }

  // Method for simulating a 6-sided dice roll
  rollDice() {
    return Math.floor(Math.random() * 6) + 1;
  }

  // Method representing a player's turn
  takeTurn(opponent) {
    if (this.health <= 0 || opponent.health <= 0) {
      return; // Game already ended
    }

    // Rolling dice for both players
    const attackingDice = this.rollDice();
    const defendingDice = opponent.rollDice();

    // Calculating damage and reducing opponent's health
    const damageByAttacker = attackingDice * this.attack;
    const damageDefendedByOpponent = defendingDice * opponent.strength;
    const damageTaken = Math.max(0, damageByAttacker - damageDefendedByOpponent);
    opponent.health -= damageTaken;

    // Displaying turn details
    console.log(`${this.name}'s current stats: Health - ${this.health} (Previous: ${this.initialHealth}), Strength - ${this.strength}, Attack - ${this.attack}`);
    console.log(`${opponent.name}'s current stats: Health - ${opponent.health} (Previous: ${opponent.initialHealth}), Strength - ${opponent.strength}, Attack - ${opponent.attack}`);
    console.log(`${this.name} attacks with dice roll ${attackingDice}, Attack damage: ${damageByAttacker}`);
    console.log(`${opponent.name} defends with dice roll ${defendingDice}, Defend strength: ${damageDefendedByOpponent}`);
    console.log(`${opponent.name}'s health reduced by ${damageTaken} to ${opponent.health}\n`);

    // Announcing winner if opponent's health reaches 0
    if (opponent.health <= 0) {
      console.log(`Game over! ${this.name} wins the game!`);
      return;
    }
  }
}

// Interface for reading input from the user
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to handle turns between players
function playTurn(playerA, playerB, isFirstTurn = false) {
  // Check if the game has ended
  if (playerA.health <= 0 || playerB.health <= 0) {
    if (playerA.health <= 0) {
      console.log("Player A has been defeated. Player B wins!");
    } else {
      console.log("Player B has been defeated. Player A wins!");
    }
    rl.close();
    return;
  }

  // Ask for input to proceed with the turns
  rl.question(`Press Enter for ${playerA.name}'s turn...`, () => {
    playerA.takeTurn(playerB); // Player A takes its turn

    // Check if both players are still active to continue the game
    if (playerA.health > 0 && playerB.health > 0) {
      playTurn(playerB, playerA); // Switch players for the next turn
    } else {
      rl.close(); // Close the input interface if the game ends
    }
  });
}

console.log('Welcome to the Magical Arena!');

// Function to start the game by getting player details
function startGame() {
  rl.question("Enter Player A's name: ", (nameA) => {
    rl.question("Enter Player A's health: ", (healthA) => {
      rl.question("Enter Player A's strength: ", (strengthA) => {
        rl.question("Enter Player A's attack: ", (attackA) => {
          rl.question("Enter Player B's name: ", (nameB) => {
            rl.question("Enter Player B's health: ", (healthB) => {
              rl.question("Enter Player B's strength: ", (strengthB) => {
                rl.question("Enter Player B's attack: ", (attackB) => {
                  // Create Player objects with user-entered details
                  const playerA = new Player(nameA, parseInt(healthA), parseInt(strengthA), parseInt(attackA));
                  const playerB = new Player(nameB, parseInt(healthB), parseInt(strengthB), parseInt(attackB));
  
                  console.log('Press Enter to start the game.');
                  rl.once('line', () => {
                    playTurn(playerA, playerB, true); // Start the game with initial turn advantage for Player A
                  });
                });
              });
            });
          });
        });
      });   
    });
  });
}

// Start the game by collecting player information
startGame();
