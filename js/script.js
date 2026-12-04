function ATM(){
    let loggedIn = true;
    const account = {
        accountName: "John",
        balance: 1000,
    
        deposit(amount) {
            this.balance += amount;

        },
        withdrawal(amount) {
            this.balance -= amount;

        },
        accountError() {
            console.log("error")

        },
        exitAccount() {
            loggedIn = false;
            console.log("Logging out");

        },
    };    

    while (loggedIn) {
        const choice = parseFloat(prompt(
            "Select a choice 1.) See balance 2.) Make a deposit 3.) Make a withrawl 4.) Get account name 5.) Exit"
        ));

    
        switch (choice) {
            case 1:
                console.log("See balance");
                break;
            case 2:
                const amount = Number(prompt("Enter amount"));
                if (Number.isNaN(amount)) {
                    console.log("Enter amount")
                }
                console.log("Make a deposit");
                break;
            case 3:
                const amount = Number(prompt("Enter amount"));
                if (Number.isNaN(amount)) {
                    console.log("Enter a number");
                }
                console.log("Make a withrawl");
                break;
            case 4:
                console.log("Get account name");
                break;
            case 5:
                loggedIn = false;
                console.log("Logging out");
                break;
            default:
                console.log("Invalid choice. Enter a number")
                break;
        }
    }
}

ATM();
