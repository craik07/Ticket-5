function checkAccess() {
    let output = document.getElementById("result");

    try {
        let paid = document.getElementById("isPaid").value === "true";
        let userPlan = document.getElementById("plan").value;
        let accessLevel = "";

        if (!paid) {
            accessLevel = "blocked";
        } else {
            if (userPlan === "premium") {
                accessLevel = "full";
            } else if (userPlan === "basic") {
                accessLevel = "limited";
            } else {
                throw "Select a valid plan";
            }
        }

        output.textContent = accessLevel;
        output.style.color = "green";

    } catch (e) {
        output.textContent = "Error: " + e;
        output.style.color = "red";
    }
}