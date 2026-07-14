const form = document.getElementById("leadForm");
const leadTable = document.getElementById("leadTable");

let leads = JSON.parse(localStorage.getItem("leads")) || [];

function displayLeads() {
    leadTable.innerHTML = "";

    leads.forEach((lead, index) => {

        leadTable.innerHTML += `
        <tr>
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.phone}</td>
            <td>${lead.status}</td>
            <td>
                <button class="delete-btn" onclick="deleteLead(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;

    });

    localStorage.setItem("leads", JSON.stringify(leads));
}

form.addEventListener("submit", function(e){

    e.preventDefault();

    const lead = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        status: document.getElementById("status").value
    };

    leads.push(lead);

    displayLeads();

    form.reset();

});

function deleteLead(index){

    leads.splice(index,1);

    displayLeads();

}

displayLeads();