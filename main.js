//Planets and their relative gravity compared to Earth
var planets = [
    ['Pluto', 0.06],
    ['Neptune', 1.148],
    ['Uranus', 0.917],
    ['Saturn', 1.139],
    ['Jupiter', 2.640],
    ['Mars', 0.3895],
    ['Moon', 0.1655],
    ['Earth', 1],
    ['Venus', 0.9032],
    ['Mercury', 0.377],
    ['Sun', 27.9]
];

// Reverse the planets array to display in order from closest to farthest from the sun
planets.reverse();

// Populate the dropdown menu with planet names
function populateDropdown() {
    var dropdown = document.getElementById('planets');
    dropdown.innerHTML = ''; // Clear existing options
    planets.forEach(function(planet) {
        var option = document.createElement('option');
        option.value = planet[0];
        option.textContent = planet[0];
        dropdown.appendChild(option);
    });
}
populateDropdown();

// Calculate the weight on the selected planet
function calculateWeight(weight, planetName) {
    var planet = planets.find(function(p) {
        return p[0] === planetName;
    });
    return planet ? weight * planet[1] : null;
}

// Handle the click event for the calculate button
function handleClickEvent() {
    var userWeight = parseFloat(document.getElementById('user-weight').value);
    var planetName = document.getElementById('planets').value;

    if(isNaN(userWeight) || userWeight <= 0) {
        document.getElementById('output').textContent = 'Please enter a valid weight.';
        document.getElementById('planet-image').style.display = 'none';
        return;
    }   

    var result = calculateWeight(userWeight, planetName);
    var message = `If you were on ${planetName}, you would weigh ${result.toFixed(2)}lbs!`;
    document.getElementById('output').textContent = message;

    // Display the planet image
    var img = document.getElementById('planet-image');
    img.src = `images/${planetName.toLowerCase()}.jpeg`; // Replace with actual image URLs
    img.style.display = 'block';    
}

// Attach the click event listener to the calculate button
document.getElementById('calculate-button').addEventListener('click', handleClickEvent);

// Remove Pluto checkbox
document.getElementById('remove-pluto').addEventListener('change', function() {
    if (this.checked) {
        planets = planets.filter(p => p[0] !== 'Pluto');
    } else {
        if (!planets.some(p=> p[0] === 'Pluto')) {
            planets.push(['Pluto', 0.06]);
        }
    }
    populateDropdown();
});

//Add custom planet
document.getElementById('add-planet').addEventListener('click', function() {
    var name = document.getElementById('custom-name').value.trim();
    var multiplier = parseFloat(document.getElementById('custom-multiplier').value);

    if (!name || isNaN(multiplier) || multiplier <= 0) {
        alert('Please enter a valid planet name and multiplier.');
        return;
    }

    planets.push([name, multiplier]);
    populateDropdown();

    document.getElementById('custom-name').value = '';
    document.getElementById('custom-multiplier').value = '';
});