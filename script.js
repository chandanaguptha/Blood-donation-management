let donors = JSON.parse(localStorage.getItem("donors")) || [];

displayDonors(donors);

// Register Donor
document.getElementById("donorForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const donor = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        gender: document.getElementById("gender").value,
        bloodGroup: document.getElementById("bloodGroup").value,
        phone: document.getElementById("phone").value,
        city: document.getElementById("city").value
    };

    donors.push(donor);

    localStorage.setItem("donors", JSON.stringify(donors));

    displayDonors(donors);

    document.getElementById("donorForm").reset();

    alert("Donor Registered Successfully!");
});

// Display Donors
function displayDonors(data) {

    let table = document.getElementById("donorTable");

    table.innerHTML = "";

    if(data.length === 0){
        table.innerHTML =
        `<tr>
            <td colspan="7">No Donors Found</td>
        </tr>`;
        return;
    }

    data.forEach((donor,index)=>{

        table.innerHTML += `
        <tr>
            <td>${donor.name}</td>
            <td>${donor.age}</td>
            <td>${donor.gender}</td>
            <td>${donor.bloodGroup}</td>
            <td>${donor.phone}</td>
            <td>${donor.city}</td>
            <td>
                <button class="edit-btn" onclick="editDonor(${index})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteDonor(${index})">
                    Delete
                </button>
            </td>
        </tr>`;
    });

}

// Delete Donor
function deleteDonor(index){

    if(confirm("Delete this donor?")){

        donors.splice(index,1);

        localStorage.setItem("donors",JSON.stringify(donors));

        displayDonors(donors);
    }

}

// Edit Donor
function editDonor(index){

    let donor = donors[index];

    document.getElementById("name").value = donor.name;
    document.getElementById("age").value = donor.age;
    document.getElementById("gender").value = donor.gender;
    document.getElementById("bloodGroup").value = donor.bloodGroup;
    document.getElementById("phone").value = donor.phone;
    document.getElementById("city").value = donor.city;

    donors.splice(index,1);

    localStorage.setItem("donors",JSON.stringify(donors));

    displayDonors(donors);

}

// Search Donors
function searchDonors(){

    let group = document.getElementById("searchBloodGroup").value;

    if(group===""){

        displayDonors(donors);

    }else{

        let filtered = donors.filter(function(d){

            return d.bloodGroup===group;

        });

        displayDonors(filtered);

    }

}
