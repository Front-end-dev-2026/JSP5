function ATM(){
    let loggedIn = true;

    const account = {
        accountName: "John",
        balance: 1000,
    
        deposit(input) {
            this.balance += input;

        },
        withdrawal(output) {
            this.balance -= output;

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
                console.log("Make a deposit");
                break;
            case 3:
                console.log("Make a withrawl");
                break;
            case 4:
                console.log("Get account name");
                break;
            case 5:
                loggedIn = false;
                console.log("Logging out");
                break;
        }
    }
}

ATM();
