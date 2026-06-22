function localDateTime(dateInput) {
    const now = new Date(dateInput);

    const date = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    return `${date}-${month}-${year} ${hours}:${minutes}`;
}

module.exports = localDateTime;