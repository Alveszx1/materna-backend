const definirLatitudeLongitudePorCEP = async function (cep) {
    try {
        const cepLimpo = String(cep).replace(/\D/g, "");

        if (cepLimpo.length !== 8) {
            console.log("CEP inválido: quantidade de números incorreta.");
            return false;
        }

        const respostaCEP = await fetch(
            `https://cep.awesomeapi.com.br/json/${cepLimpo}`
        );

        if (!respostaCEP.ok) {
            console.log(`Erro na consulta AwesomeAPI: HTTP ${respostaCEP.status}.`);
            return false;
        }

        const dadosCEP = await respostaCEP.json();
        const latitude = Number(dadosCEP.lat);
        const longitude = Number(dadosCEP.lng);

        if (
            dadosCEP.lat == null ||
            dadosCEP.lng == null ||
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude)
        ) {
            console.log("A AwesomeAPI não retornou coordenadas para o CEP informado.");
            return false;
        }

        return {
            latitude,
            longitude
        };

    } catch (error) {
        console.error("Erro ao buscar coordenadas:", error);
        return false;
    }
};

module.exports = {
    definirLatitudeLongitudePorCEP
};