function calculateGrade() {

    let studentName =
        document.getElementById("studentName").value.trim();

    let web =
        Number(document.getElementById("web").value);

    let java =
        Number(document.getElementById("java").value);

    let dsa =
        Number(document.getElementById("dsa").value);

    let dbms =
        Number(document.getElementById("dbms").value);

    let python =
        Number(document.getElementById("python").value);

    let marks = [
        web,
        java,
        dsa,
        dbms,
        python
    ];

    if (studentName === "") {
        alert("Please enter student name.");
        return;
    }

    for (let i = 0; i < marks.length; i++) {

        if (
            isNaN(marks[i]) ||
            marks[i] < 0 ||
            marks[i] > 100
        ) {
            alert(
                "Please enter valid marks between 0 and 100 for all subjects."
            );
            return;
        }
    }

    let total =
        web + java + dsa + dbms + python;

    let average =
        total / marks.length;

    let grade =
        getGrade(average);

    let pass =
        marks.every(function(mark) {
            return mark >= 50;
        });

    let status =
        pass ? "PASS" : "FAIL";

    document.getElementById("resultName").textContent =
        studentName;

    document.getElementById("total").textContent =
        total + " / 500";

    document.getElementById("average").textContent =
        average.toFixed(2) + "%";

    document.getElementById("grade").textContent =
        grade;

    document.getElementById("status").textContent =
        status;

    document.getElementById("result").style.display =
        "block";

    let statusBox =
        document.getElementById("status");

    if (pass) {

        statusBox.style.background = "#dcfce7";
        statusBox.style.color = "#166534";

    } else {

        statusBox.style.background = "#fee2e2";
        statusBox.style.color = "#991b1b";
    }
}


function getGrade(average) {

    if (average >= 90) {
        return "A+";
    }

    if (average >= 80) {
        return "A";
    }

    if (average >= 70) {
        return "B";
    }

    if (average >= 60) {
        return "C";
    }

    if (average >= 50) {
        return "D";
    }

    return "F";
}


function clearForm() {

    document.getElementById("studentName").value = "";

    document.getElementById("web").value = "";
    document.getElementById("java").value = "";
    document.getElementById("dsa").value = "";
    document.getElementById("dbms").value = "";
    document.getElementById("python").value = "";

    document.getElementById("resultName").textContent = "-";
    document.getElementById("total").textContent = "-";
    document.getElementById("average").textContent = "-";
    document.getElementById("grade").textContent = "-";
    document.getElementById("status").textContent = "-";

    document.getElementById("result").style.display = "none";
}