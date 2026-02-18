import { Personagem } from "./modules/personagem.js";
import { personagemView } from "./components/personagem-view.js";
import { Mago } from "./modules/mago.js";
import { Arqueiro } from "./modules/arqueiro.js";
import { ArqueiroMago } from "./modules/arqueiro-mago.js";

const magoDanilo = new Mago('Danilo', 4, 'fogo', 4, 3)
const magoMayko = new Mago('Mayko', 8, 'gelo', 7, 10)
const arqueiroVinicius = new Arqueiro ( 'Vinicius', 9, 'arco de fogo', 9, 10 )
const arqueiroMagoTiago = new ArqueiroMago ('Tiago',7, 10, 'ar', 4, 8)

//arqueiroBruno.#level = 15
const personagens = [magoDanilo, magoMayko, arqueiroVinicius, arqueiroMagoTiago]

new personagemView(personagens).render()  
