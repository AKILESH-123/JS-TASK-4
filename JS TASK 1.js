 // Student Info Object
    let student = {
      name: "",
      birthYear: "",
      city: ""
    };

    // Save Profile
    function saveProfile() {
      try {
        let name = document.getElementById("name").value.trim();
        let birthYear = parseInt(document.getElementById("birthYear").value);
        let city = document.getElementById("city").value.trim();

        if (!name || !birthYear || !city) throw "⚠️ Please fill all fields correctly!";

        student.name = name;
        student.birthYear = birthYear;
        student.city = city;

        document.getElementById("profileOutput").innerText =
          `✅ Profile Saved: ${student.name}, ${student.city}`;
      } catch (error) {
        document.getElementById("profileOutput").innerText = error;
      }
    }

    // Age Checker
    function checkAge() {
      try {
        if (!student.birthYear) throw "⚠️ Enter your profile first!";
        let currentYear = new Date().getFullYear();
        let age = currentYear - student.birthYear;
        let eligibility = (age >= 18) ? "Eligible (18+)" : "Not Eligible (<18)";
        document.getElementById("ageOutput").innerText =
          `${student.name}, You are ${age} years old → ${eligibility}`;
      } catch (error) {
        document.getElementById("ageOutput").innerText = error;
      }
    }

    // Greeting
    function showGreeting() {
      let hours = new Date().getHours();
      let greeting = "";
      if (hours < 12) greeting = "🌅 Good Morning";
      else if (hours < 18) greeting = "🌞 Good Afternoon";
      else greeting = "🌙 Good Evening";

      document.getElementById("greetOutput").innerText =
        `${greeting}, ${student.name || "Student"}!`;
    }

    // Calculator
    function calculate(op) {
      try {
        let n1 = parseFloat(document.getElementById("num1").value);
        let n2 = parseFloat(document.getElementById("num2").value);

        if (isNaN(n1) || isNaN(n2)) throw "⚠️ Please enter valid numbers!";

        let result;
        if (op === "add") result = n1 + n2;
        else if (op === "sub") result = n1 - n2;
        else if (op === "mul") result = n1 * n2;
        else if (op === "div") {
          if (n2 === 0) throw "⚠️ Cannot divide by zero!";
          result = n1 / n2;
        }
        document.getElementById("calcOutput").innerText = `Result: ${result}`;
      } catch (error) {
        document.getElementById("calcOutput").innerText = error;
      }
    }

    // Quotes
    const quotes = [
      "💡 Believe in yourself!",
      "🚀 Every day is a new beginning.",
      "🔥 Success comes to those who work hard.",
      "🌟 Stay positive, work hard, make it happen.",
      "🏆 Failure is the first step to success."
    ];

    function showQuote() {
      let randomIndex = Math.floor(Math.random() * quotes.length);
      document.getElementById("quoteOutput").innerText = quotes[randomIndex];
    }

    // JSON Info
    function showJSON() {
      document.getElementById("jsonOutput").innerText =
        JSON.stringify(student, null, 2);
    }