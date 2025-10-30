import { ImportantMessage } from './importantMessage.js';

const messages = [
    new ImportantMessage(
        "Первое важное сообщение",
        new Date('2024-01-15T10:00:00'),
        false,
        5
    ),
    new ImportantMessage(
        "Второе сообщение с более низким приоритетом",
        new Date('2024-01-15T11:30:00'),
        true,
        2
    )
];

console.log("Вывод сообщений:");
messages.forEach((message, index) => {
    console.log(`Сообщение ${index + 1}:`);
    message.show();
});

console.log("\nДемонстрация методов:");

const copy = messages[0].copy();
console.log("Копия создана:", copy === messages[0]); 

const clone = ImportantMessage.clone(messages[0]);
console.log("Клон создан:", clone === messages[0]); 
clone.show();

console.log("\nПроверка геттеров/сеттеров:");
console.log("Текст первого сообщения:", messages[0].text);
messages[0].text = "Измененный текст";
console.log("После изменения:", messages[0].text);

console.log("Приоритет второго сообщения:", messages[1].priority);
messages[1].priority = 3;
console.log("После изменения:", messages[1].priority);