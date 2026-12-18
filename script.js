const hobbies = [
	"Planting - Taking care of plants and watching them grow",
	"Gaming (Apex Legends) - Playing fast paced matches to ",
	"Playing the Violin - Practicing music and focusing on sound",
	"Drawing - Sketching out Characters or Anime"
];

const listContainer = document.getElementById("hobbies-list");

// Add all items to the container when the page loads
for (let i = 0; i < hobbies.length; i++) {
	const li = document.createElement("li");
	li.textContent = hobbies[i];
	listContainer.appendChild(li);
}

function searchHobbies() {
	const searchedString = document.getElementById("search-input").value;
	const items = listContainer.getElementsByTagName("li");

	for (let i = 0; i < items.length; i++) {
		const elementText = items[i].textContent;

		if (elementText.toLowerCase().includes(searchedString.toLowerCase())) {
			items[i].classList.remove("hidden");
		} else {
			items[i].classList.add("hidden");
		}
	}
}

const contactForm = document.getElementById("contact-form");

if (contactForm) {
	contactForm.addEventListener("submit", function (event) {
		event.preventDefault();

		const nameInput = document.getElementById("fullname").value.trim();
		const emailInput = document.getElementById("email").value.trim();
		const messageInput = document.getElementById("message").value.trim();

		const errorEl = document.getElementById("form-error");
		const successEl = document.getElementById("form-success");

		const errors = [];

		if (nameInput === "") {
			errors.push("Name cannot be blank.");
		} else if (!nameInput.includes(" ")) {
			errors.push("Please include first and last name.");
		}

		if (emailInput === "") {
			errors.push("Email cannot be blank.");
		} else if (!emailInput.includes("@") || !emailInput.includes(".")) {
			errors.push("Please enter a valid email address.");
		}

		if (messageInput === "") {
			errors.push("Message cannot be blank.");
		} else if (messageInput.length > 300) {
			errors.push("Message must be 300 characters or fewer.");
		}

		if (errors.length > 0) {
			errorEl.textContent = errors.join(" ");
			errorEl.classList.remove("hidden");
			successEl.classList.add("hidden");
			successEl.textContent = "";
		} else {
			errorEl.textContent = "";
			errorEl.classList.add("hidden");
			successEl.textContent = "Form looks good! Ready to send.";
			successEl.classList.remove("hidden");
		}
	});
}


