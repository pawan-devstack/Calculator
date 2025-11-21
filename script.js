function add(x) {
    document.getElementById("cal").value += x;
}

function klc() {
    let inp = document.getElementById("cal");
    inp.value = inp.value.slice(0, -1);
}

function solve() {
    let inp = document.getElementById("cal");
    try {
        let result = eval(inp.value);
        inp.value = result;
    } catch (error) {
        inp.value = "Error";
    }
}
