
// Function to find the largest number
        function findLargest() {
            // Get values from the input fields
            var num1 = parseFloat(document.getElementById("num1").value);
            var num2 = parseFloat(document.getElementById("num2").value);
            var num3 = parseFloat(document.getElementById("num3").value);
            
            // Check if any input is empty or invalid
            if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
                alert("Please enter valid numbers in all fields.");
                return;
            }

            // Find the largest number using Math.max()
            var largest = Math.max(num1, num2, num3);

            // Display the result
            document.getElementById("largestNumber").innerText = "The largest number is: " + largest;
        }