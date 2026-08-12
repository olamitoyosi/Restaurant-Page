export function contactTab() {
    const divID = document.querySelector('#content');
    divID.innerHTML = ""; // Clear existing content in #content

    // 1. Create main header
    const header = document.createElement('h3');
    header.textContent = "Get in Touch with Us";

    // 2. Create Grid Container
    const divGrid = document.createElement('div');
    divGrid.style.display = "grid";
    divGrid.style.gridTemplateColumns = "repeat(2, 1fr)";
    divGrid.style.gridTemplateRows = "repeat(2, auto)";
    divGrid.style.gap = '20px';
    divGrid.style.marginTop = '20px';

    // 3. Create Grid Items with Content
    const grid1 = document.createElement('div');
    grid1.innerHTML = "<h4>Reservations</h4><p>Call us directly at <strong>+234 800 CHASS RES</strong> or email <em>reservations@chass.com</em>.</p>";

    const grid2 = document.createElement('div');
    grid2.innerHTML = "<h4>Our Address</h4><p>123 Gourmet Way, Victoria Island, Lagos, Nigeria.</p>";

    const grid3 = document.createElement('div');
    grid3.innerHTML = "<h4>Opening Hours</h4><p>Mon - Fri: 11:00 AM - 11:00 PM<br>Sat - Sun: 10:00 AM - Midnight</p>";

    const grid4 = document.createElement('div');
    grid4.innerHTML = "<h4>Private Events</h4><p>We cater for weddings, corporate dinners, and birthday parties. Reach out via <em>events@chass.com</em>.</p>";

    // Apply styling to grid cards
    [grid1, grid2, grid3, grid4].forEach(gridItem => {
        gridItem.style.border = "1px solid #ccc";
        gridItem.style.padding = "15px";
        gridItem.style.borderRadius = "8px";
        gridItem.style.backgroundColor = "black";
        gridItem.style.color = "white";
    });

    // 4. Append items and render
    divGrid.append(grid1, grid2, grid3, grid4);
    divID.append(header, divGrid);
}