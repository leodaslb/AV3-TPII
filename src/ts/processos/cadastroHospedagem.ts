import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import Acomodacao from "../modelos/acomodacao";
import Cliente from "../modelos/cliente";
import Hospedagem from "../modelos/hospedagem";

export default class CadastroHospedagem extends Processo {
    private clientes: Cliente[]
    private acomodacoes: Acomodacao[]

    constructor() {
        super()
        this.clientes = Armazem.InstanciaUnica.Clientes
        this.acomodacoes = Armazem.InstanciaUnica.Acomodacoes
    }

    processar(): void {
        console.clear()
        console.log('Iniciando o registro de hospedagem...')

        if (this.clientes.length === 0) {
            console.log('Nenhum cliente cadastrado.')
            return
        }

        console.log('Clientes disponíveis:')
        for (let i = 0; i < this.clientes.length; i++) {
            console.log(`| ${i + 1} - ${this.clientes[i].Nome}`)
        }
        let indiceCliente = this.entrada.receberNumero('Selecione o número do cliente:') - 1

        if (indiceCliente < 0 || indiceCliente >= this.clientes.length) {
            console.log('Cliente inválido.')
            return
        }

        console.log('Acomodações disponíveis:')
        for (let i = 0; i < this.acomodacoes.length; i++) {
            console.log(`| ${i + 1} - ${this.acomodacoes[i].NomeAcomadacao.toString()}`)
        }
        let indiceAcomodacao = this.entrada.receberNumero('Selecione o número da acomodação:') - 1

        if (indiceAcomodacao < 0 || indiceAcomodacao >= this.acomodacoes.length) {
            console.log('Acomodação inválida.')
            return
        }

        let hospedagem = new Hospedagem(this.clientes[indiceCliente], this.acomodacoes[indiceAcomodacao])
        Armazem.InstanciaUnica.Hospedagens.push(hospedagem)
        console.log('Hospedagem registrada com sucesso!')
    }
}
