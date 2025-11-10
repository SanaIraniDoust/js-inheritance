function HtmlElement() {
    this.click = function () {
        console.log("clicked");
    };
}

HtmlElement.prototype.focus = function () {
    console.log("focused");
};

function HtmlSelectElement(items = []) {
    this.items = items;
    this.addItem = function (nums) {
        this.items.push(nums);
    };
    this.removeItem = function (num) {
        this.items.pop(num);
    };

    this.render = function () {
        return `<select>${this.items
            .map((item) => `<option>${item}</option>`)
            .join("")}
        </select>`;
    };
}

function ImageElement(source) {
    this.source = source;
    this.render = function () {
        return `<img src="${this.source}" />`;
    };
}

HtmlSelectElement.prototype = new HtmlElement();
HtmlSelectElement.prototype.constructor = HtmlSelectElement;

ImageElement.prototype = new HtmlElement();

const elements = [new HtmlSelectElement([1, 2, 3]), new ImageElement("bkukjk")];

for (let element of elements) console.log(element.render());
