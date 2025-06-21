function handleGetFormData() {
    const name = document.getElementById("name").value;
    const city = document.getElementById("city").value;
    const email = document.getElementById("email").value;
    const zipCode = document.getElementById("zip-code").value;
    const status = document.getElementById("status").checked;

    return {
        name,
        city,
        email,
        zipCode,
        status
    }
}

function isNumber(str) {
    return !isNaN(str);
}

function checkboxIsChecked() {
    return document.getElementById("status").checked;
}

function validateFormData(data) {
    if (
        data !== null && 
        isNumber(data.zipCode) && 
        checkboxIsChecked() && 
        data.name !== '' && 
        data.city !== '' && 
        data.email !== '') {
            
        return true;
    }
    else {
        return false;
    }
}

function submit() {
    event.preventDefault();

    const data = handleGetFormData();
    const warning = document.getElementById("warning");

    if (!validateFormData(data)) {
        warning.innerText = "Periksa form anda sekali lagi";
    } 
    else {
        warning.innerText = "";
    }
}

document.getElementById("submit-form").addEventListener("submit", submit);