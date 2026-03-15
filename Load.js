function loadGame() {
const savedData = localStorage.getItem('IBOBSave');
if (!savedData) return;

const gameData = JSON.parse(savedData);

TalkingTo = gameData.TalkingTo;
random = gameData.random;
Taxes = gameData.Taxes;
BobHasPaid = gameData.BobHasPaid;
IsBobsCousin = gameData.IsBobsCousin;
BobsHouseOpen = gameData.BobsHouseOpen;
GotTaxBonus = gameData.GotTaxBonus;
HasHeardBobIntro = gameData.HasHeardBobIntro;
FruitID = gameData.FruitID;
difficulty = gameData.difficulty;
Bank = gameData.Bank;
BankOpen = gameData.BankOpen;

// Update UI
document.getElementById('tax').innerText =
'Taxes Collected: ' + Taxes;

document.getElementById('BankText').innerText =
'Bank account balance: ' + Bank;

console.log('Game loaded!');
}