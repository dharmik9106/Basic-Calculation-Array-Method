
let items = [];

const renderView = (msg = "") => {
    document.getElementById("showArray").innerText = JSON.stringify(items);
    document.getElementById("showResult").innerText = msg;
};

const getValue = () => {
    return document.getElementById("userValue").value;
};

const addLast = () => {
    items.push(getValue());
    renderView("Item added at end");
};

const addFirst = () => {
    items.unshift(getValue());
    renderView("Item added at start");
};

const removeLast = () => {
    let deleted = items.pop();
    renderView("Removed: " + deleted);
};
