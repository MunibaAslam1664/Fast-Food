// =========================
// SIGN UP POPUP
// =========================

function openSignup() {
    document.getElementById("signupPopup").style.display = "flex";
}

function closeSignup() {
    document.getElementById("signupPopup").style.display = "none";
}

function signupSuccess() {
    alert("🎉 Account Created Successfully!");
    closeSignup();
}

// =========================
// SIGN IN POPUP
// =========================

function openSignin() {
    document.getElementById("signinPopup").style.display = "flex";
}

function closeSignin() {
    document.getElementById("signinPopup").style.display = "none";
}

function signinSuccess() {
    alert("✅ Login Successful!");
    closeSignin();
}

// =========================
// CLOSE POPUP ON OUTSIDE CLICK
// =========================

window.onclick = function (event) {

    let signup = document.getElementById("signupPopup");
    let signin = document.getElementById("signinPopup");
    let feedback = document.getElementById("feedbackPopup");

    if (event.target === signup) {
        signup.style.display = "none";
    }

    if (event.target === signin) {
        signin.style.display = "none";
    }

    if (feedback && event.target === feedback) {
        feedback.style.display = "none";
    }
};

// =========================
// MENU CATEGORY TOGGLE
// =========================

function toggleMenu(id) {

    let menu = document.getElementById(id);

    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}

// =========================
// BILL CALCULATOR
// =========================

let selectedPrice = 0;

function updatePrice() {
    selectedPrice =
        Number(document.getElementById("itemPrice").value);
}

function calculateBill() {

    let qty =
        Number(document.getElementById("quantity").value);

    if (selectedPrice === 0) {
        alert("Please select a food item.");
        return;
    }

    if (qty <= 0) {
        alert("Please enter quantity.");
        return;
    }

    let total = selectedPrice * qty;

    document.getElementById("totalBill").value =
        "Rs. " + total;
}

// =========================
// REMAINING AMOUNT
// =========================

function calculateRemaining() {

    let bill =
        document.getElementById("totalBill").value
            .replace("Rs. ", "");

    if (bill === "") {
        alert("Calculate bill first.");
        return;
    }

    let cash =
        Number(document.getElementById("cash").value);

    if (cash <= 0) {
        alert("Please enter cash amount.");
        return;
    }

    let remaining = cash - Number(bill);

    document.getElementById("remaining").value =
        "Rs. " + remaining;
}

// =========================
// PLACE ORDER
// =========================

function placeOrderSuccess() {

    let bill =
        document.getElementById("totalBill").value;

    if (bill === "") {
        alert("Please calculate your bill first.");
        return;
    }

    alert("🎉 Your Order Has Been Placed Successfully!");
}

// =========================
// FEEDBACK
// =========================

function submitFeedback() {
    document.getElementById("feedbackPopup").style.display = "flex";
}

function closeFeedbackPopup() {
    document.getElementById("feedbackPopup").style.display = "none";

    let form = document.getElementById("feedbackForm");

    if (form) {
        form.reset();
    }
}

// =========================
// SMOOTH SCROLL TO TOP
// =========================

function scrollTopPage() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}