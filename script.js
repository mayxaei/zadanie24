function zadanie1() {
    let cel = document.getElementById("zadanie1");
    for(let i=1; i<=10; i++) cel.innerHTML += i + " ";
}

function zadanie2() {
    let cel = document.getElementById("zadanie2");
    for(let i=10; i>=1; i--) cel.innerHTML += i + " ";
}

function zadanie3() {
    let suma = 0;
    for(let i=1; i<=10; i++) suma += i;
    document.getElementById("zadanie3").innerHTML = suma;
}

function zadanie4() {
    let cel = document.getElementById("zadanie4");
    for(let i=1; i<=10; i++) cel.innerHTML += (i * 2) + " ";
}

function zadanie5_6() {
    let suma = 0;
    let miesiace = 12;
    let kwotaMiesieczna= 100;
    for(let i=0; i<miesiace; i++) {
        suma = (suma + kwotaMiesieczna) * 1.08;
    }
    document.getElementById("zadanie5-6").innerHTML = suma.toFixed(2) + " zł";
}

function zadanie7() {
    let suma = 0;
    let start = 5;
    for(let i=0; i<100; i++) {
        suma += start;
        start += 10;
    }
    document.getElementById("zadanie7").innerHTML = suma;
}

function zadanie8() {
    let suma = 0;
    for(let i=10; i>=1; i--) suma += (i * i);
    document.getElementById("zadanie8").innerHTML = suma;
}

function zadanie9_10() {
    let podstawa = 10;
    let wysokosc = 5; 
    let roznicaRzedow = 1;
    let wagaCegly = 2;
    let sumaCegiel = 0;
    for(let i=0; i<wysokosc; i++) {
        sumaCegiel += podstawa;
        podstawa -= roznicaRzedow;
    }
    document.getElementById("zadanie9-10").innerHTML = sumaCegiel + " cegieł, waga: " + (sumaCegiel * wagaCegly) + " kg";
}

function zadanie11() {
    let a = 10, b = 5;
    document.getElementById("zadanie11").innerHTML = `Suma: ${a+b}, Różnica: ${a-b}, Iloczyn: ${a*b}`;
}

function zadanie12() {
    let n = 5, x = 2, y = 3;
    let cel = document.getElementById("zadanie12");
    for(let i=0; i<n; i++) cel.innerHTML += (x + i * y) + " ";
}

function zadanie13() {
    let n1 = Number(document.getElementById("liczba1").value);
    let n2 = Number(document.getElementById("liczba2").value);
    let suma = n1 + n2;
    let cel = document.getElementById("zadanie13");
    cel.innerHTML += "Suma: " + suma + " | ";
    if (suma === 0) {
        cel.innerHTML += "KONIEC.";
        document.getElementById("btn13").disabled = true;
    }
}

function zadanie14() {
    let wynik = 1;
    let n = 5;
    for(let i=1; i<=n; i++) wynik *= i;
    document.getElementById("zadanie14").innerHTML = wynik;
}

function zadanie15() {
    let liczba = 2;
    let n = 4;
    let cel = document.getElementById("zadanie15");
    for(let i=0; i<n; i++) {
        cel.innerHTML += liczba + " ";
        liczba = liczba * liczba;
    }
}

function zadanie16() {
    let suma = 0;
    let cel = document.getElementById("zadanie16");
    for(let i=0; i<10; i++) {
        let los = Math.floor(Math.random() * 51) + 50;
        suma += los;
        cel.innerHTML += los + " ";
    }
    cel.innerHTML += " | Średnia: " + (suma / 10);
}

function wykonajWszystko() {
    zadanie1(); zadanie2(); zadanie3(); zadanie4(); zadanie5_6(); 
    zadanie7(); zadanie8(); zadanie9_10(); zadanie11(); zadanie12(); 
    zadanie14(); zadanie15(); zadanie16();
}