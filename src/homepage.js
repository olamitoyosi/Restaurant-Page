export function homeTab() {
    const divID = document.querySelector('#content');
    divID.innerHTML = "";
    const header = document.createElement('h4');
    header.textContent = "Welcome to the CHASS RESTAURANT, Glad to have you here, how shall we do for you today?";

    const divGrid = document.createElement('div');
    divGrid.style.display = "grid";
    divGrid.style.gridTemplateColumns = "repeat(2, 1fr)";
    divGrid.style.gridTemplateRows = "repeat(2, auto)";
    divGrid.style.gap = '20px';
    divGrid.style.marginTop = "20px";

    const grid1 = document.createElement('div');
    grid1.innerHTML = "<h4>Our Philosophy</h4><p>Fresh, locally sourced ingredients prepared by elite chefs.</p>";
    const grid2 = document.createElement('div');
    grid2.innerHTML = "<h4>Today's Special</h4><p>Wood-fired Truffle Pizza & Fresh Signature Cocktails.</p>";
    const grid3 = document.createElement('div');
    grid3.innerHTML = "<h4>Opening Hours</h4><p>Mon - Sun: 10:00 AM - 11:00 PM</p>";
    const grid4 = document.createElement('div');
    grid4.innerHTML = "<h4>Location</h4><p>123 Gourmet Way, Food District, Lagos</p>";

    [grid1, grid2, grid3, grid4].forEach(grid => {
        grid.style.padding = "20px";
        grid.style.borderRadius = "10px";
        grid.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)";
        grid.style.backgroundColor = "black";
        grid.style.color = "white";
    });

    divGrid.append(grid1);
    divGrid.append(grid2);
    divGrid.append(grid3);
    divGrid.append(grid4);


    divID.append(header, divGrid);
}