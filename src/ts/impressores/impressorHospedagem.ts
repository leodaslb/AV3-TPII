import Impressor from "../interfaces/impressor";
import Hospedagem from "../modelos/hospedagem";

export default class ImpressorHospedagem implements Impressor {
    private hospedagem: Hospedagem

    constructor(hospedagem: Hospedagem) {
        this.hospedagem = hospedagem
    }

    imprimir(): string {
        let descricao = `****************************\n`
            + `| Hóspede: ${this.hospedagem.Cliente.Nome}\n`
            + `| Acomodação: ${this.hospedagem.Acomodacao.NomeAcomadacao.toString()}\n`
            + `| Check-in: ${this.hospedagem.DataCheckIn.toLocaleDateString()}\n`
            + `****************************`
        return descricao
    }
}
