const list = document.getElementById("activitiesList");
const titleInput = document.getElementById("activityTitle");
const descriptionInput = document.getElementById("activityDescription");
const dateInput = document.getElementById("activityDate");
const form = document.getElementById("formActivities");

const activities = JSON.parse(localStorage.getItem('activities')) || [];

const setNewActivity = () => localStorage.setItem('activities', JSON.stringify(activities));

function createActivityItem(activity, index) {
    const li = document.createElement("li");

    li.innerHTML = `
        <h3>${activity.title}</h3>
        <p>${activity.description}</p>
        <small>${activity.date}</small>
    `;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "x";
    deleteButton.classList.add("buttonDel");
    deleteButton.addEventListener("click", () => deleteActivity(index));

    li.appendChild(deleteButton);

    return li;
}

function renderActivities () {
    list.innerHTML = "";

    activities.forEach ((activity, index) => {
        const item = createActivityItem (activity, index);

        list.appendChild(item);
    })
}

function addNewActivity (event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();
    const date = dateInput.value;

    if (!title || !description || !date) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    const newActivity = {title, description, date};

    activities.push(newActivity);
    setNewActivity();
    renderActivities();

    titleInput.value = "";
    descriptionInput.value = "";
}

function deleteActivity (index) {

    activities.splice(index, 1);

    setNewActivity();
    renderActivities();
}

form.addEventListener("submit", addNewActivity);
renderActivities();
