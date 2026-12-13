
window.downloadExcelFile = (fileName, base64Data) => {
    const link = document.createElement("a");

    link.href = "data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64," + base64Data;
    link.download = fileName;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};



window.downloadAttendanceExcel = (filename, rows) => {

    if (typeof XLSX === "undefined") {
        alert("Excel library has not loaded. Please refresh the page.");
        return;
    }

    const data = rows.map(item => ({
        "Row": item.row,
        "Employee ID": item.employeeID,
        "Employee Name": item.employeeName || "",
        "Clock In": item.clockIn
            ? new Date(item.clockIn).toLocaleString()
            : "",
        "Clock Out": item.clockOut
            ? new Date(item.clockOut).toLocaleString()
            : "",
        "Total Work": item.totalWork,
        "Total Overwork": item.totalOverwork
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);

    worksheet["!cols"] = [
        { wch: 8 },
        { wch: 15 },
        { wch: 25 },
        { wch: 22 },
        { wch: 22 },
        { wch: 15 },
        { wch: 18 }
    ];

    // Highlight TOTAL rows
    data.forEach((item, index) => {
        if (item["Employee ID"] === "TOTAL") {
            const excelRow = index + 2;

            for (let col = 0; col < 7; col++) {
                const cellAddress =
                    XLSX.utils.encode_cell({
                        r: excelRow - 1,
                        c: col
                    });

                if (worksheet[cellAddress]) {
                    worksheet[cellAddress].s = {
                        fill: {
                            fgColor: { rgb: "FFFF00" }
                        },
                        font: {
                            bold: true
                        }
                    };
                }
            }
        }
    });

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Attendance Summary"
    );

    XLSX.writeFile(workbook, filename);
};
