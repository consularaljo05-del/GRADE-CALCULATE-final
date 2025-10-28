function computeAverage() {
  
let s1 = parseFloat(document.gradeForm.sub1.value);
let s2 = parseFloat(document.gradeForm.sub2.value);
let s3 = parseFloat(document.gradeForm.sub3.value);
let s4 = parseFloat(document.gradeForm.sub4.value);
let s5 = parseFloat(document.gradeForm.sub5.value);
let s6 = parseFloat(document.gradeForm.sub6.value);
let s7 = parseFloat(document.gradeForm.sub7.value);
let s8 = parseFloat(document.gradeForm.sub8.value);

console.log("CC2 04A Grade:", s1);
console.log("CIT 204 Grade:", s2);
console.log("CIT 206 Grade:", s3);
console.log("CIT 207 Grade:", s4);
console.log("HUM 110 Grade:", s5);
console.log("PATHFIT 3 Grade:",s6);
console.log("SS 111 Grade:", s7);
console.log("SS 112 Grade:", s8);


if (
  isNaN(s1) || isNaN(s2) || isNaN(s3) || isNaN(s4) ||
  isNaN(s5) || isNaN(s6) || isNaN(s7) || isNaN(s8)
) {
  document.getElementById("output").innerHTML = "<p style='color:red;'>⚠️Please enter all grades.</p>";
  console.warn("⚠️ Missing input: Please fill all grades before computing.");
  return;
}


let avg = (s1 + s2 + s3 + s4 + s5 + s6 + s7 + s8) / 8;
console.log("Computed GWA:", avg.toFixed(2));


let remark;
if (avg <= 3.0) {
  remark = "<span style='color:lightgreen; font-weight:bold;'>PASSED 🎉</span>";
  console.log("Result: PASSED 🎉");
} else {
  remark = "<span style='color:red; font-weight:bold;'>FAILED ❌</span>";
  console.log("Result: FAILED ❌");
}


document.getElementById("output").innerHTML = `
  <p>📊 <strong>GWA:</strong> ${avg.toFixed(2)}</p>
  <p><strong>Remark:</strong> ${remark}</p>
`;
}
