namespace Translation {
    export interface Translation {
        [lang: string]: {
            [cat: string]: {
                [key: string]: string;
            };
        };
    }
    export type RecordItemArgs = [
        type: string,
        str: string,
        additionalParam?: {
            [key: string]: any;
        }
    ];
}
class Translation {
    static TRANSLATION: Translation.Translation = {
        "en": {
            "pokemon": {
                "meowth": "Meowth",
                "pikachu": "Pikachu",
                "venusaur": "Venusaur",
                "egg1": "Egg 1",
                "egg2": "Egg 2",
                "egg3": "Egg 3",
                "charizard": "Charizard",
                "magikarp": "Magikarp",
                "gyarados": "Gyarados",
                "togepi": "Togepi",
                "lugia": "Lugia",
                "ho-oh": "Ho-Oh"
            },
            "others": {
                "plusPowerCard": "<tspan x='30' dy='-1.2em'>Plus</tspan><tspan x='30' y='128'>Power</tspan><tspan x='30' dy='1.2em'>Card</tspan>",
                "plusPower": "Plus Power",
                "shuffle": "Shuffle"
            }
        },
        "zh": {
            "pokemon": {
                "meowth": "喵喵",
                "pikachu": "皮卡丘",
                "venusaur": "妙蛙花",
                "egg1": "蛋 1",
                "egg2": "蛋 2",
                "egg3": "蛋 3",
                "charizard": "喷火龙",
                "magikarp": "鲤鱼王",
                "gyarados": "暴鲤龙",
                "togepi": "波克比",
                "lugia": "洛奇亚",
                "ho-oh": "凤王"
            },
            "others": {
                "plusPowerCard": "<tspan x='30' dy='-0.6em'>威力</tspan><tspan x='30' dy='1.2em'>增强卡</tspan>",
                "plusPower": "威力增强",
                "shuffle": "洗牌"
            }
        }
    };
    static translate(type: string, key: string, additionalParam?: { [key: string]: (Translation.RecordItemArgs | string)[]; }): string {
        let returnValue = Translation.TRANSLATION[settings.lang][type][key];
        if (additionalParam) for (let i in additionalParam) {
            for (let j = 0; j < additionalParam[i].length; j++) {
                let item = additionalParam[i][j];
                if (Array.isArray(item)) {
                    returnValue = returnValue.replace(`[${i}${j}]`, Translation.translate(...item));
                } else {
                    returnValue = returnValue.replace(`[${i}${j}]`, item);
                }
            }
        }
        return returnValue;
    }
}