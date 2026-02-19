function checkBudget() {

    let budget = parseFloat(prompt("Enter your budget amount:"));
    let price = parseFloat(prompt("Enter the item price:"));
    let savings = parseFloat(prompt("Enter your savings (optional, enter 0 if none):"));

    let totalMoney = budget + savings;

    if (totalMoney >= price) {
        alert("Yes! You can afford this item.");
    } else {
        alert("Sorry, you cannot afford this item.");
    }

}