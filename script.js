

function relativKE() {

    let v = Number(document.getElementById("velo").value);
    let m = 10.95055006;
    let c = Math.sqrt(1 / 1 - (v **2 / (2.9978 * 10 **8) **2 ));

    let fresult = m * (2.9978 * 10 **8) **2 / c;

    output = `The relativistic kinetic energy is ${fresult}`;

    document.getElementById("result").innerText = output;
}