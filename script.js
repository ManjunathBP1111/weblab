const STORAGE_KEY = "myProfile";

function getProfile() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
        return {};
    }
}

function setText(id, text) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = text || "";
    }
}

function initializeForm() {
    const form = document.getElementById("profileForm");
    if (!form) return;

    const profile = getProfile();
    Object.keys(profile).forEach((field) => {
        const input = document.getElementById(field);
        if (input) input.value = profile[field];
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const savedProfile = {};
        Array.from(form.elements).forEach((element) => {
            if (element.id) savedProfile[element.id] = element.value.trim();
        });

        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProfile));
        const message = document.getElementById("message");
        if (message) message.textContent = "Details saved successfully!";
    });
}

function initializeResume(profile) {
    if (!document.getElementById("resume")) return;

    setText("rname", profile.name);
    setText("remail", profile.email ? "Email: " + profile.email : "");
    setText("rphone", profile.phone ? "Phone: " + profile.phone : "");
    setText("robjective", profile.objective);
    setText("reducation", profile.education);
    setText("rskills", profile.skills);
    setText("rprojects", profile.projects);
}

function initializeBiodata(profile) {
    if (!document.getElementById("bname")) return;

    setText("bname", profile.name);
    setText("bemail", profile.email ? "Email: " + profile.email : "");
    setText("bphone", profile.phone ? "Phone: " + profile.phone : "");
    setText("bdob", profile.dob ? "Date of Birth: " + profile.dob : "");
    setText("bgender", profile.gender ? "Gender: " + profile.gender : "");
    setText("baddress", profile.address ? "Address: " + profile.address : "");
    setText("blanguages", profile.languages);
    setText("bhobbies", profile.hobbies);
    setText("bdeclaration", profile.declaration);
}

initializeForm();
const profile = getProfile();
initializeResume(profile);
initializeBiodata(profile);
