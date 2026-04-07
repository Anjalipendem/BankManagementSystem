let accounts = [];

function createAccount() {
    let accNo = document.getElementById("accNo").value;
    let name = document.getElementById("name").value;
    let amount = parseFloat(document.getElementById("amount").value);

    accounts.push({ accNo, name, balance: amount });

    document.getElementById("output").innerText = "Account Created!";
}

function findAccount(accNo) {
    return accounts.find(acc => acc.accNo == accNo);
}

function deposit() {
    let accNo = document.getElementById("accNo").value;
    let amount = parseFloat(document.getElementById("amount").value);

    let acc = findAccount(accNo);

    if (acc) {
        acc.balance += amount;
        document.getElementById("output").innerText = "Deposit Successful!";
    } else {
        document.getElementById("output").innerText = "Account Not Found!";
    }
}

function withdraw() {
    let accNo = document.getElementById("accNo").value;
    let amount = parseFloat(document.getElementById("amount").value);

    let acc = findAccount(accNo);

    if (acc) {
        if (amount > acc.balance) {
            document.getElementById("output").innerText = "Insufficient Balance!";
        } else {
            acc.balance -= amount;
            document.getElementById("output").innerText = "Withdraw Successful!";
        }
    } else {
        document.getElementById("output").innerText = "Account Not Found!";
    }
}

function display() {
    let accNo = document.getElementById("accNo").value;

    let acc = findAccount(accNo);

    if (acc) {
        document.getElementById("output").innerText =
            `Account No: ${acc.accNo}, Name: ${acc.name}, Balance: ${acc.balance}`;
    } else {
        document.getElementById("output").innerText = "Account Not Found!";
    }
}