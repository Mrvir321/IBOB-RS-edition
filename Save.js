function saveGame() {
const gameData = {
TalkingTo,
random,
Taxes,
BobHasPaid,
IsBobsCousin,
BobsHouseOpen,
GotTaxBonus,
HasHeardBobIntro,
FruitID,
difficulty,
Bank,
BankOpen
};

localStorage.setItem('IBOBSave', JSON.stringify(gameData));
console.log('Game saved!');
}