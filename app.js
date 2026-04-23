const input = ['10-02-2022', 'тест', '11/12/2023', '00/13/2022', '41/12/2023'];

function processDates(arr) {
    return arr
        .map(str => {
            // Приводим все к единому разделителю для удобства парсинга
            const normalized = str.replace(/\//g, '-').replace(/\./g, '-');
            const parts = normalized.split('-');

            if (parts.length !== 3) return null;

            let [day, month, year] = parts.map(Number);

            // Обработка двухзначного года (например, 22 -> 2022)
            if (year < 100) year += 2000;

            // Валидация базовых диапазонов
            if (month < 1 || month > 12 || day < 1 || day > 31) return null;

            // Проверка на реальность даты (включая високосные года и разную длину месяцев)
            const date = new Date(year, month - 1, day);
            if (date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day) {
                // Возвращаем в формате DD-MM-YYYY
                return `${String(day).padStart(2, '0')}-${String(month).padStart(2, '0')}-${year}`;
            }

            return null;
        })
        .filter(item => item !== null); // Удаляем невалидные элементы
}

const result = processDates(input);
console.log(result); // ["10-02-2022", "11-12-2023"]