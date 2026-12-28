const form = document.getElementById("orderForm");

const customerName = document.getElementById("customerName");

const total = document.getElementById("total");

const cancelBtn = document.getElementById("cancelBtn");

const result = document.getElementById("result");

const confirmBtn = form.querySelector(".confirm-btn");

let timer = null;

// Show Result Function

function showResult(message, className = "") {
  result.className = className;
  result.textContent = message;
}

// Process Order using Promise

function processOrder(amount) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (amount <= 500) {
        resolve("Order confirmed successfully!");
      } else {
        reject("Maximum order amount is 500 JOD.");
      }
    }, 2000);
  });
}

// Submit Form

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Prevent Multiple Submissions

  if (confirmBtn.disabled) return;

  // Get Values

  const name = customerName.value.trim();

  const amount = Number(total.value);

  // Validate Name

  if (name.length < 3) {
    showResult("Enter at least 3 characters.", "error-message");

    return;
  }

  // Validate Amount

  if (total.value.trim() === "" || amount <= 0 || !Number.isFinite(amount)) {
    showResult("Enter a positive amount.", "error-message");

    return;
  }

  // Disable Confirm and Enable Cancel

  confirmBtn.disabled = true;

  cancelBtn.disabled = false;

  // Countdown

  let left = 5;

  showResult(
    `Your order will be processed in ${left} seconds`,
    "countdown-message",
  );

  timer = setInterval(() => {
    left--;

    showResult(
      `Your order will be processed in ${left} seconds`,
      "countdown-message",
    );

    if (left === 0) {
      clearInterval(timer);

      timer = null;

      cancelBtn.disabled = true;

      showResult("Processing your order...", "processing-message");

      // Start Promise

      processOrder(amount)
        .then(() => {
          showResult(
            `Order confirmed successfully! Customer: ${name} | Total: ${amount} JOD | Status: Confirmed`,
            "success-message",
          );
        })

        .catch((error) => {
          showResult(error, "error-message");
        })

        .finally(() => {
          confirmBtn.disabled = false;

          cancelBtn.disabled = true;
        });
    }
  }, 1000);
});

// Cancel Order

cancelBtn.addEventListener("click", () => {
  if (timer === null) return;

  clearInterval(timer);

  timer = null;

  showResult("Order cancelled successfully.", "error-message");

  confirmBtn.disabled = false;

  cancelBtn.disabled = true;
});
