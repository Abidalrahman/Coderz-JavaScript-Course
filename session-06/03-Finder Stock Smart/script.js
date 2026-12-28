const branches = [
  { name: "Amman", stock: 2, failures: 0 },
  { name: "Irbid", stock: 10, failures: 1 },
  { name: "Zarqa", stock: 8, failures: 0 },
  { name: "Aqaba", stock: 20, failures: 0 },
];

const quantityInput = document.querySelector("#quantity");
const searchButton = document.querySelector("#searchBtn");
const log = document.querySelector("#log");
const result = document.querySelector("#result");

function addLog(message) {
  const item = document.createElement("li");
  item.textContent = message;
  log.appendChild(item);
}

function checkBranch(branch, attempt) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (attempt <= branch.failures) {
        reject(new Error("Connection failed."));
      } else {
        resolve(branch.stock);
      }
    }, 1000);
  });
}

function waitOneSecond() {
  return new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });
}

async function findStock() {
  log.innerHTML = "";
  result.className = "";
  result.textContent = "";

  const quantity = Number(quantityInput.value);

  if (
    quantityInput.value.trim() === "" ||
    !Number.isInteger(quantity) ||
    quantity <= 0
  ) {
    result.className = "error-message";
    result.textContent = "Enter a positive whole number.";
    return;
  }

  searchButton.disabled = true;

  let foundBranch = null;
  let incompleteSearch = false;

  try {
    for (const branch of branches) {
      addLog(`Checking ${branch.name}...`);

      try {
        let stock;

        try {
          stock = await checkBranch(branch, 1);
        } catch (error) {
          addLog("Connection failed.");

          await waitOneSecond();

          addLog(`Retrying ${branch.name}...`);

          stock = await checkBranch(branch, 2);
        }

        addLog(`${stock} available, ${quantity} requested`);

        if (stock >= quantity) {
          foundBranch = branch;
          break;
        }
      } catch (error) {
        incompleteSearch = true;

        addLog(`Could not check ${branch.name}.`);
      }
    }

    if (foundBranch !== null) {
      result.className = "success-message";

      result.textContent = `Product found! Branch: ${foundBranch.name} | Available stock: ${foundBranch.stock} | Requested quantity: ${quantity}`;
    } else if (incompleteSearch) {
      result.className = "warning-message";

      result.textContent =
        "No match found. Some branches could not be checked.";
    } else {
      result.className = "error-message";

      result.textContent = "Product is unavailable in all branches.";
    }
  } finally {
    searchButton.disabled = false;
  }
}

searchButton.addEventListener("click", findStock);
