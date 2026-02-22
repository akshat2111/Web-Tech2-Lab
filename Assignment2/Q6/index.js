function calculate() {
            // Get marks from input fields
            let marks1 = parseFloat(document.getElementById("marks1").value);
            let marks2 = parseFloat(document.getElementById("marks2").value);
            let marks3 = parseFloat(document.getElementById("marks3").value);
            
            // Validate inputs
            if (isNaN(marks1) || isNaN(marks2) || isNaN(marks3)) {
                alert("Please enter valid numbers for all subjects.");
                return;
            }

            // Calculate total and average
            let total = marks1 + marks2 + marks3;
            let average = total / 3;
            
            // Determine pass/fail (assuming 40 is the pass mark for each subject)
            let result = (marks1 >= 40 && marks2 >= 40 && marks3 >= 40) ? "Pass" : "Fail";
            
            // Display results
            document.getElementById("totalMarks").innerText = "Total Marks: " + total;
            document.getElementById("averageMarks").innerText = "Average Marks: " + average.toFixed(2);
            document.getElementById("result").innerText = "Result: " + result;
        }