import { _decorator, BitmapFont, Component, Label, Node, ProgressBar, Sprite, UITransform,director} from 'cc';
const { ccclass, property } = _decorator;

@ccclass('loading')
export class loading extends Component {
    @property(BitmapFont)
    progressFont : BitmapFont  = null;

    private bar_bot: Node | null = null;
    private progressBar: ProgressBar = null;
    private progreeLabel: Label = null;
    private isLoad:boolean = false;

    start() {
        const logo_word = this.node.getChildByName("logo_word");
        const logo_word_sprite = logo_word.getComponent(Sprite);
        //const logo_word = this.node.getChildByName("Sprite");
        //logo_word.scale = new Vec3(2,2,1)
        this.bar_bot = this.node.getChildByName("bar_bot");
        this.progressBar = this.bar_bot.getComponent(ProgressBar);
        this.progressBar.progress = 0;

        console.log("start");

        //const let
        let constant1: number = 42;
        const constant2: number = 40;
        constant1 = 43;
        // 註解
        let str1: string = "Hello"
        let str2: string = "world"

        //if-else
        let condition: boolean = true;
        if (condition) {
            console.log("條件成立");
        } else {
            console.log("條件不成立");
        }

        //constant1=43是否大於10....true
        if (constant1 > 10) {//if (true) {
            console.log("constant1 > 10");
        } else if (constant1 < 0) {

        } else {

        }

        if (str1 === "Hello") {
            console.log("str1 = Hello");
        }



        let fruit: string = "apple";
        switch (fruit) {
            case "apple":
                console.log("這是蘋果");
                break;
            case "banana":
                console.log("這是香蕉");
                break;
            default:
                console.log("不知道是什麼水果");
        }

        // 基本的 for 迴圈
        for (let i: number = 0; i < 5; i++) {
            console.log(i);
        }

        // 遍歷陣列
        let colors: string[] = ["紅色", "藍色", "綠色"];
        for (let color of colors) {
            console.log(color);
        }

        let count: number = 0;
        while (count < 5) {
            console.log(count);
            count++;
        }
        // 基本函式宣告
        function sayHello(): void {
            console.log("Hello!");
        }

        // 函式帶有參數和返回值
        function addNumbers(a: number, b: number): number {
            return a + b;
        }
        // 基本陣列宣告
        let numbers: number[] = [1, 2, 3, 4, 5];

        // 使用泛型宣告陣列
        let fruits: Array<string> = ["蘋果", "香蕉", "橙子"];

        // 混合型別的陣列
        let mixedArray: (number | string)[] = [1, "two", 3, "four"];

        // 存取陣列元素
        console.log(numbers[0]); // 1

        // 修改陣列元素
        numbers[1] = 10;

        // 新增元素到陣列末尾
        numbers.push(6);

        // 刪除陣列末尾的元素
        numbers.pop();

        // 陣列迭代
        numbers.forEach(num => console.log(num));

        // 基本物件宣告
        let person: { name: string; age: number } = {
            name: "John",
            age: 30
        };

        // 存取物件屬性
        console.log(person.name); // John

        // 修改物件屬性
        person.age = 31;

        // 新增物件屬性
        //person.job = "Developer";

        // 刪除物件屬性
        //delete person.job;

        this.createProgressLabel();
    }

    update(deltaTime: number) {
        if (this.progressBar) {
            if (this.progressBar.progress < 1) {
                this.progressBar.progress += 0.005;
                this.UpdateProgressLabel();
            } else if(this.isLoad == false && this.progressBar.progress >= 1) {
                this.isLoad = true;
                director.preloadScene("main",(err)=>{
                    if(err){
                        console.log("error", err);
                        return;
                    }
                    director.loadScene("main")
                });
            }
        }
    }

    addNumbers(a: number, b: number): number {
        return a + b;
    }

    private createProgressLabel() {
        const labelNode = new Node("progress_text");
            labelNode.parent = this. bar_bot;
        labelNode.setPosition(0, 0, 0);

        const transform = labelNode.addComponent(UITransform);
        transform.setContentSize(400, 150);

        this.progreeLabel = labelNode.addComponent(Label);
        this.progreeLabel.font = this.progressFont;
        this.progreeLabel.fontSize = 35;
        this.progreeLabel.lineHeight = 35;
        this.progreeLabel.string = "0";
    }
 
    private UpdateProgressLabel() {
        if (this.progreeLabel && this.progressBar) {
            this.progreeLabel.string = Math.floor(this.progressBar.progress * 100).toString();
        }
    }



}


