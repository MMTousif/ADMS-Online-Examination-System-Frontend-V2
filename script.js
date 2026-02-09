function showSection(id){
  document.querySelectorAll('section').forEach(s=>s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

/* Profile */
function saveProfile(){
  localStorage.setItem('profile', JSON.stringify({
    name:sname.value,
    id:sid.value
  }));
  profileMsg.innerText = 'Profile Saved Successfully';
}

/* Exams */
let exams = JSON.parse(localStorage.getItem('exams')) || [];
function addExam(){
  exams.push({name:examName.value,subject:subject.value,duration:duration.value});
  localStorage.setItem('exams',JSON.stringify(exams));
  displayExams();
}
function displayExams(){
  examTable.innerHTML='';
  exams.forEach(e=>{
    examTable.innerHTML+=`<tr><td>${e.name}</td><td>${e.subject}</td><td>${e.duration} min</td></tr>`;
  });
}
displayExams();

/* Results */
function generateResult(){
  let results = JSON.parse(localStorage.getItem('results')) || [];
  results.push({exam:'Sample Exam',score:Math.floor(Math.random()*40+60)});
  localStorage.setItem('results',JSON.stringify(results));
  displayResults();
}
function displayResults(){
  resultTable.innerHTML='';
  let results = JSON.parse(localStorage.getItem('results')) || [];
  results.forEach(r=>{
    resultTable.innerHTML+=`<tr><td>${r.exam}</td><td>${r.score}</td></tr>`;
  });
}
displayResults();

/* Settings */
function clearData(){
  localStorage.clear();
  location.reload();
}
