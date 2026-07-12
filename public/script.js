async function loadUsers() {

    const response = await fetch("/users");
    const users = await response.json();

    const userDiv = document.getElementById("users");

    userDiv.innerHTML = "";

    users.forEach(user => {

        const div = document.createElement("div");

        div.className = user.available
            ? "user available"
            : "user unavailable";

        div.innerHTML = `
            <h3>${user.name}</h3>

            <div>
                <select id="status-${user.id}">
                    <option value="true"
                    ${user.available ? "selected" : ""}>
                    Available
                    </option>

                    <option value="false"
                    ${!user.available ? "selected" : ""}>
                    Unavailable
                    </option>
                </select>

                <button onclick="updateUser(${user.id})">
                    Update
                </button>
            </div>
        `;

        userDiv.appendChild(div);
    });
}

async function updateUser(id){

    const status =
    document.getElementById(`status-${id}`).value === "true";

    await fetch(`/users/${id}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            available:status
        })
    });

    loadUsers();
}

loadUsers();