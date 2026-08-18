function calculateProductAmount(quantity, price) {
    return quantity * price;
}


function calculateBill() {

    let customerName =
        document.getElementById("customerName").value.trim();

    let quantity1 =
        Number(document.getElementById("quantity1").value);

    let quantity2 =
        Number(document.getElementById("quantity2").value);

    let quantity3 =
        Number(document.getElementById("quantity3").value);

    let price1 =
        Number(document.getElementById("price1").value);

    let price2 =
        Number(document.getElementById("price2").value);

    let price3 =
        Number(document.getElementById("price3").value);

    if (customerName === "") {
        alert("Please enter customer name.");
        return;
    }

    let values = [
        quantity1,
        quantity2,
        quantity3,
        price1,
        price2,
        price3
    ];

    for (let i = 0; i < values.length; i++) {

        if (
            isNaN(values[i]) ||
            values[i] < 0
        ) {
            alert("Please enter valid quantity and price values.");
            return;
        }
    }

    let amount1 =
        calculateProductAmount(quantity1, price1);

    let amount2 =
        calculateProductAmount(quantity2, price2);

    let amount3 =
        calculateProductAmount(quantity3, price3);

    let totalBill =
        amount1 + amount2 + amount3;

    let discount = 0;

    if (totalBill > 2000) {
        discount = totalBill * 0.10;
    }

    let finalAmount =
        totalBill - discount;

    document.getElementById("amount1").textContent =
        "₹" + amount1.toFixed(2);

    document.getElementById("amount2").textContent =
        "₹" + amount2.toFixed(2);

    document.getElementById("amount3").textContent =
        "₹" + amount3.toFixed(2);

    document.getElementById("displayCustomer").textContent =
        customerName;

    document.getElementById("totalBill").textContent =
        "₹" + totalBill.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("finalAmount").textContent =
        "₹" + finalAmount.toFixed(2);

    let message =
        document.getElementById("discountMessage");

    if (discount > 0) {

        message.textContent =
            "🎉 Congratulations! You received a 10% discount.";

        message.className =
            "discount-message success";

    } else {

        message.textContent =
            "Add more items to get 10% discount above ₹2000.";

        message.className =
            "discount-message warning";
    }

    document.getElementById("billSummary").style.display =
        "block";
}


function clearBill() {

    document.getElementById("customerName").value = "";

    document.getElementById("quantity1").value = "";
    document.getElementById("quantity2").value = "";
    document.getElementById("quantity3").value = "";

    document.getElementById("price1").value = "";
    document.getElementById("price2").value = "";
    document.getElementById("price3").value = "";

    document.getElementById("amount1").textContent = "₹0.00";
    document.getElementById("amount2").textContent = "₹0.00";
    document.getElementById("amount3").textContent = "₹0.00";

    document.getElementById("displayCustomer").textContent = "-";
    document.getElementById("totalBill").textContent = "₹0.00";
    document.getElementById("discount").textContent = "₹0.00";
    document.getElementById("finalAmount").textContent = "₹0.00";

    document.getElementById("billSummary").style.display = "none";
}