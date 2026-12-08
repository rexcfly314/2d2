import { _decorator, Component, Node ,ProgressBar,Sprite} from 'cc';
const { ccclass, property } = _decorator;

@ccclass('loading')
export class loading extends Component {
    private bar_bot: Node | null = null;
    private progressBar: ProgressBar = null;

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
        let constant1: number =42;
        const constant2: number=40;
        constant1 =43;
        // 註解
        let str1: string ="Hello"
        let str2: string ="world"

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

        if(str1==="Hello") {
            console.log("str1 = Hello");
        }

    }
    
    update(deltaTime: number) {
        if(this.progressBar){
            if(this.progressBar.progress < 1){
                this.progressBar.progress += 0.005;
            }
        }
    }
}


