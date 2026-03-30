let tenants = JSON.parse(localStorage.getItem("tenants")) || [];

// Add Tenant
function addTenant() {
    let name = document.getElementById("name").value;
    let room = document.getElementById("room").value;
    let rent = document.getElementById("rent").value;

    tenants.push({ name, room, rent: Number(rent), paid: false });
    localStorage.setItem("tenants", JSON.stringify(tenants));
    alert("Added!");
}

// Dashboard
if (document.getElementById("tenantList")) {

    let list = document.getElementById("tenantList");
    let total = 0;

    tenants.forEach((t, i) => {
        let li = document.createElement("li");
        li.innerHTML = `${t.name} - ₹${t.rent}
        <button onclick="pay(${i})">✔</button>
        <button onclick="removeTenant(${i})">❌</button>`;
        list.appendChild(li);

        if (t.paid) total += t.rent;
    });

    document.getElementById("income").textContent = total;
    document.getElementById("vacantRooms").textContent = 10 - tenants.length;

    new Chart(document.getElementById("chart"), {
        type: "bar",
        data: {
            labels: tenants.map(t => t.name),
            datasets: [{ data: tenants.map(t => t.rent) }]
        }
    });
}

// Report Chart
if (document.getElementById("reportChart")) {
    new Chart(document.getElementById("reportChart"), {
        type: "line",
        data: {
            labels: ["Jan","Feb","Mar","Apr","May"],
            datasets: [{ data: [5000,7000,6000,8000,9000] }]
        }
    });
}

function pay(i) {
    tenants[i].paid = true;
    localStorage.setItem("tenants", JSON.stringify(tenants));
    location.reload();
}

function removeTenant(i) {
    tenants.splice(i, 1);
    localStorage.setItem("tenants", JSON.stringify(tenants));
    location.reload();
}