const mode = document.querySelector("#mode");

const loadButton = document.querySelector("#load");

const message = document.querySelector("#message");

const productList = document.querySelector("#products");

function getProducts(mode) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (mode === "error") {
        reject(new Error("Store is offline"));

        return;
      }

      if (mode === "empty") {
        resolve([]);

        return;
      }

      resolve(["Laptop", "Mouse", "Keyboard"]);
    }, 2000);
  });
}

async function loadProducts() {
  // Bug 1:
  // Symptom: Old products appear again after loading.
  // Cause: The previous list was not cleared.
  // Fix: Clear the list before every request.
  // Test: Click Success twice. Each product should appear once.

  productList.innerHTML = "";

  // Disable button and show loading message

  loadButton.disabled = true;

  message.className = "loading-message";

  message.textContent = "Loading...";

  try {
    // Bug 2:
    // Symptom: products is a Promise, not an array.
    // Cause: Missing await.
    // Fix: Use await to wait for the Promise.
    // Test: Select Success and check that products appear after 2 seconds.

    const products = await getProducts(mode.value);

    // Bug 3:
    // Symptom: Empty response is not detected.
    // Cause: Comparing two arrays using ===.
    // Fix: Check products.length === 0.
    // Test: Select Empty. The message should be No products found.

    if (products.length === 0) {
      message.className = "error-message";

      message.textContent = "No products found";

      return;
    }

    // Display Products

    for (const product of products) {
      const item = document.createElement("li");

      item.textContent = product;

      productList.appendChild(item);
    }

    // Success Message

    message.className = "success-message";

    message.textContent = "Products loaded";
  } catch (error) {
    // Bug 4:
    // Symptom: The message displays "Error" instead of the reason.
    // Cause: error.name returns the error type, not its message.
    // Fix: Use error.message.
    // Test: Select Error. The message should be Store is offline.

    message.className = "error-message";

    message.textContent = error.message;
  } finally {
    // Bug 5:
    // Symptom: The button stays disabled after Empty or Error.
    // Cause: The button was enabled only on the success path.
    // Fix: Enable it inside finally so it runs in every case.
    // Test: Try Success, Empty and Error without refreshing.

    loadButton.disabled = false;
  }
}

// Connect Button Once

loadButton.addEventListener("click", loadProducts);
