 // Function to validate the text input
        function validateInput() {
            var inputField = document.getElementById("inputField").value;
            var warningMessage = document.getElementById("warningMessage");
            
            // Check if the input field is empty
            if (inputField === "") {
                warningMessage.style.display = "block";  // Show the warning message
            } else {
                warningMessage.style.display = "none";  // Hide the warning message
                alert("Form submitted successfully!");   // Alert for successful submission (optional)
            }
        }