function calculate(event) {
  // Stop form submission
  event.preventDefault();  // prevent page from reloading

  // Get values
  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value);

  if (!weight || !height) {
    alert("Please enter both weight and height.");
    return;
  }

//   // Convert height to meters
  height = height / 100;

  // Calculate BMI
  let bmi = weight / (height * height);
  console.log(typeof(bmi));
  
  bmi = bmi.toFixed(1);

  // Decide the message
  let message ="";
  if (bmi < 18.5) {
    message = "Underweight";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    message = "Normal";
  } else if (bmi >= 25 && bmi <= 29.9) {
    message = "Overweight";
  } 

  // Show result
  let resultBox = document.getElementById("bmiResult");
  resultBox.innerHTML = `Your BMI is ${bmi} (${message})`;
  resultBox.classList.add("visible");
}
