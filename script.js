const form =
document.getElementById(
"leadForm"
);

const leadList =
document.getElementById(
"leadList"
);

loadLeads();

form.addEventListener(
"submit",
async function(e){

e.preventDefault();

const lead = {

name:
document.getElementById(
"name"
).value,

email:
document.getElementById(
"email"
).value,

source:
document.getElementById(
"source"
).value,

notes:
document.getElementById(
"notes"
).value

};

await fetch(
"/api/leads",
{
method:"POST",
headers:{
"Content-Type":
"application/json"
},
body:JSON.stringify(lead)
}
);

form.reset();

loadLeads();

});

async function loadLeads(){

const response =
await fetch("/api/leads");

const leads =
await response.json();

leadList.innerHTML="";

leads.forEach(lead=>{

leadList.innerHTML +=

`
<div class="card">

<h3>${lead.name}</h3>

<p>Email:
${lead.email}</p>

<p>Source:
${lead.source}</p>

<p>Status:
${lead.status}</p>

<p>Notes:
${lead.notes}</p>

<button
onclick=
"updateStatus(${lead.id})">
Update Status
</button>

<button
onclick=
"deleteLead(${lead.id})">
Delete
</button>

</div>
`;

});

}

async function updateStatus(id){

await fetch(
"/api/leads/"+id,
{
method:"PUT",
headers:{
"Content-Type":
"application/json"
},
body:JSON.stringify({
status:"Contacted"
})
}
);

loadLeads();
}

async function deleteLead(id){

await fetch(
"/api/leads/"+id,
{
method:"DELETE"
}
);

loadLeads();
}