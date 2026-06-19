const escapeCsvValue = (value) => {
    if (value === null || value === undefined) return "";

    const normalized = value instanceof Date
        ? value.toISOString()
        : typeof value === "object"
            ? JSON.stringify(value)
            : String(value);

    const escaped = normalized.replace(/"/g, '""');
    return /[",\n\r]/.test(escaped) ? `"${escaped}"` : escaped;
};

const toCsv = (rows, columns) => {
    const header = columns.map((column) => escapeCsvValue(column.label)).join(",");
    const body = rows.map((row) => (
        columns.map((column) => {
            const rawValue = typeof column.value === "function"
                ? column.value(row)
                : row[column.key];
            return escapeCsvValue(rawValue);
        }).join(",")
    ));

    return [header, ...body].join("\n");
};

const sendCsv = (res, filename, rows, columns) => {
    const csv = toCsv(rows, columns);
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    return res.status(200).send(csv);
};

module.exports = {
    toCsv,
    sendCsv,
};
