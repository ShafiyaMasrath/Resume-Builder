function attachListeners() {
  document.querySelectorAll("#resumeForm input, #resumeForm textarea")
    .forEach(el => {
      el.removeEventListener("input", handleInput);
      el.addEventListener("input", handleInput);
    });
}

function handleInput() {
  updatePreview();
  updateProgress();
}

attachListeners();

function updatePreview() {
  document.getElementById("pName").innerText = document.getElementById("name").value;
  document.getElementById("pEmail").innerText = document.getElementById("email").value;
  document.getElementById("pPhone").innerText = document.getElementById("phone").value;
  document.getElementById("pSummary").innerText = document.getElementById("summary").value;
  document.getElementById("pSkills").innerText = document.getElementById("skills").value;
  updateEducation();
  updateExperience();
}

function addEducation() {
  let eduDiv = document.createElement("div");
  eduDiv.classList.add("animate__animated", "animate__fadeInLeft");
  eduDiv.innerHTML = `<input type="text" placeholder="Degree, School, Year">`;
  document.getElementById("educationSection").appendChild(eduDiv);
  attachListeners();
  updateProgress();
}

function updateEducation() {
  let list = document.getElementById("pEducation");
  list.innerHTML = "";
  document.querySelectorAll("#educationSection input").forEach(input => {
    if (input.value.trim()) {
      let li = document.createElement("li");
      li.innerText = input.value;
      list.appendChild(li);
    }
  });
}

function addExperience() {
  let expDiv = document.createElement("div");
  expDiv.classList.add("animate__animated", "animate__fadeInRight");
  expDiv.innerHTML = `<input type="text" placeholder="Job Title, Company, Year">`;
  document.getElementById("experienceSection").appendChild(expDiv);
  attachListeners();
  updateProgress();
}

function updateExperience() {
  let list = document.getElementById("pExperience");
  list.innerHTML = "";
  document.querySelectorAll("#experienceSection input").forEach(input => {
    if (input.value.trim()) {
      let li = document.createElement("li");
      li.innerText = input.value;
      list.appendChild(li);
    }
  });
}

function updateProgress() {
  let inputs = document.querySelectorAll("#resumeForm input, #resumeForm textarea");
  let filled = 0;
  inputs.forEach(input => {
    if (input.value.trim() !== "") filled++;
  });
  let percent = Math.round((filled / inputs.length) * 100);

  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("progressText").innerText = percent + "% Completed";
}


function clearForm() {
  document.getElementById("resumeForm").reset();
  document.getElementById("educationSection").innerHTML = "";
  document.getElementById("experienceSection").innerHTML = "";
  updatePreview();
  updateEducation();
  updateExperience();
  updateProgress();
}

function downloadPDF() {
  const element = document.getElementById("resumePreview");
  const options = {
    margin: 0.5,
    filename: 'My_Resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  };
  html2pdf().set(options).from(element).save();
}
