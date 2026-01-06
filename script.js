function showMenu() {
      document.getElementById("navLinks").style.right = "0";
    }
    function hideMenu() {
      document.getElementById("navLinks").style.right = "-200px";
    }



    // const districtData = {
    // Chhattisgarh: ["Dhamtari", "Balod", "Raipur"],
    // MadhyaPradesh: ["Bhopal", "Indore", "Gwalior"],
    // Odisa: ["Bhubaneswar", "Cuttack", "Puri"],
    // Maharastra: ["Mumbai", "Pune", "Nagpur"]
    // };


      const districtData = {
        // 🔹 Chhattisgarh (expanded)
        Chhattisgarh: [
          "Raipur",
          "Baloda Bazar–Bhatapara",
          "Gariaband",
          "Mahasamund",
          "Durg",
          "Balod",
          "Bemetara",
          "Kabirdham",
          "Rajnandgaon",
          "Khairagarh-Chhuikhadan-Gandai",
          "Manpur-Mohla-Ambagarh Chowki",
          "Bilaspur",
          "Gaurela-Pendra-Marwahi",
          "Mungeli",
          "Korba",
          "Janjgir-Champa",
          "Raigarh",
          "Jashpur",
          "Surguja",
          "Surajpur",
          "Balrampur-Ramanujganj",
          "Koriya",
          "Bastar",
          "Kondagaon",
          "Dantewada",
          "Bijapur",
          "Sukma",
          "Narayanpur",
          "Kanker",
          "Dhamtari"
        ],

        // 🔹 Madhya Pradesh
        MadhyaPradesh: [
          "Bhopal",
          "Indore",
          "Gwalior",
          "Jabalpur",
          "Ujjain",
          "Sagar",
          "Rewa"
        ],

        // 🔹 Odisha
        Odisha: [
          "Bhubaneswar",
          "Cuttack",
          "Puri",
          "Sambalpur",
          "Berhampur",
          "Balasore"
        ],

        // 🔹 Maharashtra
        Maharashtra: [
          "Mumbai",
          "Pune",
          "Nagpur",
          "Nashik",
          "Aurangabad",
          "Solapur",
          "Kolhapur"
        ],

        // 🔹 Uttar Pradesh
        UttarPradesh: [
          "Lucknow",
          "Kanpur",
          "Varanasi",
          "Agra",
          "Prayagraj",
          "Ghaziabad",
          "Noida"
        ],

        // 🔹 Bihar
        Bihar: [
          "Patna",
          "Gaya",
          "Bhagalpur",
          "Muzaffarpur",
          "Darbhanga"
        ],

        // 🔹 Rajasthan
        Rajasthan: [
          "Jaipur",
          "Jodhpur",
          "Udaipur",
          "Kota",
          "Ajmer",
          "Bikaner"
        ],

        // 🔹 Gujarat
        Gujarat: [
          "Ahmedabad",
          "Surat",
          "Vadodara",
          "Rajkot",
          "Bhavnagar"
        ],

        // 🔹 West Bengal
        WestBengal: [
          "Kolkata",
          "Howrah",
          "Darjeeling",
          "Siliguri",
          "Asansol"
        ],

        // 🔹 Tamil Nadu
        TamilNadu: [
          "Chennai",
          "Coimbatore",
          "Madurai",
          "Salem",
          "Tiruchirappalli"
        ],

        // 🔹 Karnataka
        Karnataka: [
          "Bengaluru",
          "Mysuru",
          "Mangaluru",
          "Hubballi",
          "Belagavi"
        ],

        // 🔹 Kerala
        Kerala: [
          "Thiruvananthapuram",
          "Kochi",
          "Kozhikode",
          "Thrissur",
          "Kannur"
        ],

        // 🔹 Telangana
        Telangana: [
          "Hyderabad",
          "Warangal",
          "Nizamabad",
          "Karimnagar"
        ],

        // 🔹 Andhra Pradesh
        AndhraPradesh: [
          "Visakhapatnam",
          "Vijayawada",
          "Guntur",
          "Nellore",
          "Kurnool"
        ],

        // 🔹 Punjab
        Punjab: [
          "Chandigarh",
          "Ludhiana",
          "Amritsar",
          "Jalandhar",
          "Patiala"
        ],

        // 🔹 Haryana
        Haryana: [
          "Gurugram",
          "Faridabad",
          "Panipat",
          "Ambala",
          "Hisar"
        ],

        // 🔹 Assam
        Assam: [
          "Guwahati",
          "Dibrugarh",
          "Silchar",
          "Jorhat"
        ],

        // 🔹 Jharkhand
        Jharkhand: [
          "Ranchi",
          "Jamshedpur",
          "Dhanbad",
          "Bokaro"
        ],

        // 🔹 Uttarakhand
        Uttarakhand: [
          "Dehradun",
          "Haridwar",
          "Nainital",
          "Haldwani"
        ],

        // 🔹 Himachal Pradesh
        HimachalPradesh: [
          "Shimla",
          "Kangra",
          "Mandi",
          "Solan"
        ],

        // 🔹 Jammu & Kashmir
        JammuAndKashmir: [
          "Srinagar",
          "Jammu",
          "Anantnag",
          "Baramulla"
        ],

        // 🔹 Goa
        Goa: [
          "Panaji",
          "Margao",
          "Vasco da Gama"
        ]
      };


    const stateSelect = document.getElementById("state");
    const districtSelect = document.getElementById("district");

    stateSelect.addEventListener("change", function () {
    const state = this.value;

    districtSelect.innerHTML = "<option value=''>Select District</option>";

    if (districtData[state]) {
        districtData[state].forEach(dist => {
        const option = document.createElement("option");
        option.value = dist;
        option.textContent = dist;
        districtSelect.appendChild(option);
        });
    }
    });
