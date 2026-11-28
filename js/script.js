function ATM(){
    const Name = "John"
    let balance = 1000;
    let loggedIn = true;
    while (loggedIn) {
    const choice = parseFloat(prompt(
            "Select a choice 1.) See balance 2.) Make a deposit 3.) Make a withrawal 4.) Get account name 5.) Exit"));

    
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
