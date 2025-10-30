import { Message } from './message.js';

export class ImportantMessage extends Message {
    #priority;

    constructor(text = "", timestamp = new Date(), isRead = false, priority = 1) {
        super(text, timestamp, isRead);
        this.#priority = priority;
    }

    get priority() {
        return this.#priority;
    }

    set priority(value) {
        if (typeof value === 'number' && value >= 1 && value <= 5) {
            this.#priority = value;
        }
    }

    show() {
        console.log("ВАЖНОЕ СООБЩЕНИЕ:");
        console.log(`Текст: ${this.text}`);
        console.log(`Время: ${this.timestamp.toLocaleString()}`);
        console.log(`Прочитано: ${this.isRead}`);
        console.log(`Приоритет: ${this.#priority}`);
        console.log("---");
    }

    delete() {
        console.log(`Удаляем важное сообщение с приоритетом ${this.#priority}`);
        super.delete();
        this.#priority = null;
    }

    copy() {
        console.log("Создана ссылка на важное сообщение");
        return this;
    }


    static clone(instance) {
        return new ImportantMessage(
            instance.text,
            new Date(instance.timestamp),
            instance.isRead,
            instance.#priority
        );
    }
}