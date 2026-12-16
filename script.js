const form = document.getElementById("user-form");

const fields = [
    {
        id: "pib",
        rowId: "row-pib",
        label: "ПІБ",
        regex: /^[А-ЯІЇЄҐA-Z][а-яіїєґa-z']+\s[А-ЯІЇЄҐA-Z]\.[А-ЯІЇЄҐA-Z]\.$/
    },
    {
        id: "phone",
        rowId: "row-phone",
        label: "Телефон",
        regex: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/
    },
    {
        id: "idcard",
        rowId: "row-idcard",
        label: "ID-card",
        regex: /^[А-ЯІЇЄҐA-Z]{2}\s№\d{6}$/
    },
    {
        id: "faculty",
        rowId: "row-faculty",
        label: "Факультет",
        regex: /^[А-ЯІЇЄҐA-Zа-яіїєґa-z]{4}$/
    },
    {
        id: "dob",
        rowId: "row-dob",
        label: "Дата народження",
        regex: /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/
    }
];

form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isFormValid = true;
    const collectedData = [];

    fields.forEach((field) => {
        const input = document.getElementById(field.id);
        const row = document.getElementById(field.rowId);
        const value = input.value.trim();

        row.classList.remove("error", "valid");

        if (!field.regex.test(value)) {
            row.classList.add("error");
            isFormValid = false;
        } else {
            row.classList.add("valid");
            collectedData.push({ label: field.label, value });
        }
    });

    if (isFormValid) {
        const resultWindow = window.open("", "_blank", "width=420,height=340");
        if (resultWindow) {
            const listItems = collectedData
                .map((item) => `<p><strong>${item.label}:</strong> ${item.value}</p>`)
                .join("");

            resultWindow.document.write(`
                <!DOCTYPE html>
                <html lang="uk">
                <head>
                    <meta charset="UTF-8">
                    <title>Введені дані</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; line-height: 1.6; }
                        h2 { margin-top: 0; }
                    </style>
                </head>
                <body>
                    <h2>Введені дані</h2>
                    ${listItems}
                </body>
                </html>
            `);
            resultWindow.document.close();
        }
    }
});

const table = document.getElementById("grid-table");
const colorPicker = document.getElementById("color-picker");
const VARIANT_CELL = 6;
const SIZE = 6;

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

let counter = 1;
for (let rowIdx = 0; rowIdx < SIZE; rowIdx++) {
    const tr = document.createElement("tr");

    for (let colIdx = 0; colIdx < SIZE; colIdx++) {
        const td = document.createElement("td");
        td.textContent = counter;

        if (counter === VARIANT_CELL) {
            // При наведенні — випадковий колір
            td.addEventListener("mouseover", () => {
                td.style.backgroundColor = getRandomColor();
            });

            // При Click — колір з палітри
            td.addEventListener("click", () => {
                td.style.backgroundColor = colorPicker.value;
            });

            // При dblClick (варіант 8) — зміна кольору стовпців, починаючи з обраного, через один
            td.addEventListener("dblclick", () => {
                const selectedColor = colorPicker.value;
                const rows = table.querySelectorAll("tr");
                rows.forEach((row) => {
                    for (let c = 0; c < SIZE; c++) {
                        if (c % 2 === colIdx % 2) {
                            row.cells[c].style.backgroundColor = selectedColor;
                        }
                    }
                });
            });
        }

        tr.appendChild(td);
        counter++;
    }

    table.appendChild(tr);
}