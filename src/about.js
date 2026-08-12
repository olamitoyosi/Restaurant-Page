export function aboutTab() {
    const divID = document.querySelector('#content');
    divID.innerHTML = ""; // Clear existing content in #content

    // 1. Create main header
    const header = document.createElement('h3');
    header.textContent = "About CHASS RESTAURANT";

    // 2. Create Grid Container
    const divGrid = document.createElement('div');
    divGrid.style.display = "grid";
    divGrid.style.gridTemplateColumns = "repeat(2, 1fr)";
    divGrid.style.gridTemplateRows = "repeat(2, auto)";
    divGrid.style.gap = '20px';
    divGrid.style.marginTop = '20px';

    // 3. Create Grid Items with Content
    const grid1 = document.createElement('div');
    grid1.innerHTML = "<h4>Our Story</h4><p>Founded in 2020, CHASS RESTAURANT started with a simple vision: bringing world-class culinary experiences to your plate.</p>";

    const grid2 = document.createElement('div');
    grid2.innerHTML = "<h4>Our Chef</h4><p>Chef Alexander brings 15 years of Michelin-star experience, crafting dishes that blend tradition with innovation.</p>";

    const grid3 = document.createElement('div');
    grid3.innerHTML = "<h4>Quality Ingredients</h4><p>We partner with local organic farmers daily to ensure 100% farm-to-table freshness in every meal.</p>";

    const grid4 = document.createElement('div');
    grid4.innerHTML = "<h4>Awards & Honor</h4><p>Voted 'Best Fine Dining Restaurant 2025' and recognized for outstanding hospitality and wine selection.</p>";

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