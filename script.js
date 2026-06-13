const expenseForm = document.getElementById("expenseForm");
const transactionList = document.getElementById("transactionList");
const totalBalance = document.getElementById("totalBalance");

const themeToggler = document.getElementById("theme-toggler");
themeToggler.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});

let total = 0;

// Data kategori
const categoryData = {
  Makanan: 0,
  Transportasi: 0,
  Hiburan: 0,
  // Lainnya: 0
};

// Membuat grafik
const ctx = document.getElementById("expenseChart").getContext("2d");

const expenseChart = new Chart(ctx, {
  type: "pie",
  data: {
    labels: ["Makanan", "Transportasi", "Hiburan", "Lainnya"],
    datasets: [
      {
        data: [0, 0, 0, 0],
      },
    ],
  },
});

function hapus(id) {
  const element = document.getElementById(id);
  element.remove();
}

function addExpense(name, amount, category) {
  const id = "id-" + new Date().getTime();
  transactionList.innerHTML += `
        <li id="${id}">
            <div class="list-item">
                <div>
                    ${name} - Rp ${amount.toLocaleString("id-ID")} (${category})
                </div>
                <button class="delete-btn" onclick="hapus('${id}')">Hapus</button>
            </div>
        </li>
    `;
}

expenseForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("expenseName").value;
  const amount = parseInt(document.getElementById("expenseAmount").value);
  const category = document.getElementById("expenseCategory").value;

  // Tambah total
  total += amount;

  totalBalance.textContent = "Rp " + total.toLocaleString("id-ID");

  // Tambah transaksi
  addExpense(name, amount, category);

  // Tambah data kategori
  categoryData[category] += amount;

  // Update grafik
  expenseChart.data.datasets[0].data = [
    categoryData.Makanan,
    categoryData.Transportasi,
    categoryData.Hiburan,
    categoryData.Lainnya,
  ];

  expenseChart.update();

  expenseForm.reset();
});
