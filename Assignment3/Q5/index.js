function validateForm() {

            let firstName = document.getElementById("fname").value;
            let lastName = document.getElementById("lname").value;
            let password = document.getElementById("password").value;
            let email = document.getElementById("email").value;
            let mobile = document.getElementById("mobile").value;
            let address = document.getElementById("address").value;

            // First Name Validation
            let namePattern = /^[A-Za-z]+$/;
            if (!namePattern.test(firstName)) {
                alert("First Name should contain only alphabets.");
                return false;
            }
            if (firstName.length < 3) {
                alert("First Name must be at least 3 characters long.");
                return false;
            }

            // Last Name Validation
            if (lastName == "") {
                alert("Last Name cannot be empty.");
                return false;
            }

            // Password Validation
            if (password.length < 6) {
                alert("Password must be at least 6 characters long.");
                return false;
            }

            // Email Validation
            let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
            if (!emailPattern.test(email)) {
                alert("Enter a valid Email ID (example: name@domain.com).");
                return false;
            }

            // Mobile Number Validation
            let mobilePattern = /^[0-9]{10}$/;
            if (!mobilePattern.test(mobile)) {
                alert("Mobile number must contain exactly 10 digits.");
                return false;
            }

            // Address Validation
            if (address == "") {
                alert("Address cannot be empty.");
                return false;
            }

            alert("Registration Successful!");
            return true;
        }