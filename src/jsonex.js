// JSON data storage
let jsonDataArray = [];

function submitData() {
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    
    if (firstName && lastName) {
        const userData = {
            firstName: firstName,
            lastName: lastName
        };
        
        jsonDataArray.push(userData);
        
        // Clear form
        document.getElementById('firstName').value = '';
        document.getElementById('lastName').value = '';
        
        alert('Data submitted successfully!');
    } else {
        alert('Please fill in both fields');
    }
}

function retrieveData(event) {
    event.preventDefault();
    
    const jsonDisplay = document.getElementById('jsonData');
    
    if (jsonDataArray.length > 0) {
        jsonDisplay.textContent = JSON.stringify(jsonDataArray, null, 2);
    } else {
        jsonDisplay.textContent = 'No data available';
    }
}