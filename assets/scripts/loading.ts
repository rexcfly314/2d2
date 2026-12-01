import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('loading')
export class loading extends Component {
    start() {

        //const logo_word = this.node.getChildByName("logo_word");
        //logo_word.scale = new Vec3(2,2,1)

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
        
    }
}


