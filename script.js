
let btn = document.querySelector("#btn");

if (btn) {
    let principalinput = document.querySelector("#p");
    let rateinput = document.querySelector("#r");
    let timeinput = document.querySelector("#t");
    let siresult = document.querySelector(".s_i");
    let total_si = document.querySelector(".T_si");
    let result = document.querySelector(".si_result");


    btn.addEventListener("click",
        function () {
            let p = parseFloat(principalinput.value);
            let r = parseFloat(rateinput.value);
            let t = parseFloat(timeinput.value);
            // console.log(p,r,t);

            if (!p || !r || !t) {
                result.style.display = "block"

                siresult.innerHTML = "Please fill all fields"
                siresult.style.color = "red"
                total_si.style.display = "none"
                return
            }
            result.style.display = "block"

            let simpleintrest = (p * r * t) / 100;
            let total = p + simpleintrest;
            // console.log(simpleintrest);
            // console.log(total);


            siresult.innerHTML = `Simple Intrest: ${simpleintrest}₹`
            total_si.innerHTML = `Total Amount: ${total}₹`





        }
    )
}

// BMI calculator
let bmi_btn = document.querySelector("#bmi_btn");

if (bmi_btn) {
    let weight = document.querySelector("#weight");
    let height = document.querySelector("#height");
    let bmi = document.querySelector(".bmi");
    // let bmi_output = document.querySelector(".bmi_output");
    let resultBox = document.querySelector(".bmi_result");
    let bmi_status = document.querySelector(".bmi_status");



    bmi_btn.addEventListener("click",
        function () {

            let w = parseFloat(weight.value);
            let h = parseFloat(height.value);
            if (isNaN(w) || isNaN(h)) {
             bmi.innerText = "Please enter values";
             bmi.style.color = "red";
             return;
             }
           
             resultBox.style.display = "block"
            h = h / 100;
            let bmi_result = w / (h * h);



            bmi.innerHTML = " Your BMI: " + bmi_result.toFixed(2);

            if (bmi_result < 18.5) {
                bmi_status.innerText = "Under Weight";
                bmi_status.style.color = "orange";
            } else if (bmi_result < 25) {
                bmi_status.innerText = "Normal Weight";
                bmi_status.style.color = "green";
            } else {
                bmi_status.innerText = "Over Weight";
                bmi_status.style.color = "red";
            }


        }
    )
}

// Calorie calculator
let cal_btn = document.querySelector("#calorie_btn");

cal_btn.addEventListener("click", function () {

    let age = Number(document.querySelector("#age").value);
    let weight = Number(document.querySelector("#weight").value);
    let height = Number(document.querySelector("#height").value);

    let gender = document.querySelector('input[name="gender"]:checked')?.value;
    let activity = Number(document.querySelector("#activity").value);

    let resultBox = document.querySelector(".result");
    let container = document.querySelector(".si_result");

    container.style.display = "block";

    if (!age || !weight || !height || !gender || !activity) {
        resultBox.innerText = "Please fill all fields properly";
        resultBox.style.color = "red";
        return;
    }

    let bmr;

    if (gender === "male") {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    let calories = bmr * activity;

    resultBox.style.color = "green";
    resultBox.innerText = "Calories Needed: " + Math.round(calories);
});