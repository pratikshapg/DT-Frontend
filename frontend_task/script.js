// JSON data (can be replaced with your own API or object)
const usersData = {
  users: [
    { name: "Aarav Sharma", role: "Developer", status: "Active" },
    { name: "Diya Patel", role: "Designer", status: "Inactive" },
    { name: "Karan Mehta", role: "Tester", status: "Active" },
    { name: "Riya Nair", role: "Project Manager", status: "Inactive" }
  ]
};

// Function to render the data dynamically
function renderUsers(list) {
  const container = document.getElementById("dataContainer");
  container.innerHTML = ""; // Clear previous content

  if (list.length === 0) {
    container.innerHTML = "<p>No users found.</p>";
    return;
  }

  list.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${user.name}</h3>
      <p><strong>Role:</strong> ${user.role}</p>
      <p>Status: <span class="${user.status === "Active" ? "active" : ""}">
        ${user.status}
      </span></p>
    `;

    container.appendChild(card);
  });
}

// Initial render
renderUsers(usersData.users);

// Search functionality
document.getElementById("searchBox").addEventListener("input", (e) => {
  const searchText = e.target.value.toLowerCase();
  const filteredUsers = usersData.users.filter(user =>
    user.name.toLowerCase().includes(searchText)
  );
  renderUsers(filteredUsers);
});
