export class Message {
    #text;
    #timestamp;
    #isRead;

    constructor(text = "", timestamp = new Date(), isRead = false) {
        this.#text = text;
        this.#timestamp = timestamp;
        this.#isRead = isRead;
    }

    get text() {
        return this.#text;
    }

    get timestamp() {
        return this.#timestamp;
    }

    get isRead() {
        return this.#isRead;
    }

    set text(value) {
        if (typeof value === 'string') {
            this.#text = value;
        }
    }

    set timestamp(value) {
        if (value instanceof Date) {
            this.#timestamp = value;
        }
    }

    set isRead(value) {
        if (typeof value === 'boolean') {
            this.#isRead = value;
        }
    }

    show() {
        console.log("Сообщение:");
        console.log(`Текст: ${this.#text}`);
        console.log(`Время: ${this.#timestamp.toLocaleString()}`);
        console.log(`Прочитано: ${this.#isRead}`);
    }

    delete() {
        this.#text = null;
        this.#timestamp = null;
        this.#isRead = null;
        
        this._deleted = true;
        console.log("Сообщение удалено");
    }

    copy() {
        return this;
    }

    #encrypt() {
        
        this.#text = this.#text.split('').map(char => 
            String.fromCharCode(char.charCodeAt(0) + 1)
        ).join('');
        console.log("Сообщение зашифровано");
    }

    static clone(instance) {
        return new Message(
            instance.#text,
            new Date(instance.#timestamp),
            instance.#isRead
        );
    }
}