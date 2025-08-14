document.getElementById("calculateBtn").addEventListener("click", calculateBill);
document.getElementById("cake").addEventListener("change", updateCakeImage);

function calculateBill() {
    let cakeSelect = document.getElementById("cake");
    let cakePrice = parseFloat(cakeSelect.value);
    let quantity = parseInt(document.getElementById("quantity").value);
    let total = cakePrice * quantity;

    // Toppings
    let toppings = 0;
    document.querySelectorAll('input[type="checkbox"]:checked').forEach(item => {
        toppings += parseFloat(item.value) * quantity;
    });

    total += toppings;

    document.getElementById("result").innerText = "Total Bill: ₹" + total;
}

function updateCakeImage() {
    let cakeSelect = document.getElementById("cake");
    let selectedOption = cakeSelect.options[cakeSelect.selectedIndex];
    let imgPath = selectedOption.getAttribute("data-img");

    document.getElementById("cakePreview").src = imgPath;
}

