const definirLatitudeLongitudePorCEP = async function (cep) {
    try {
        const cepLimpo = String(cep).replace(/\D/g, "");

        if (cepLimpo.length !== 8) {
            console.log("CEP inválido: quantidade de números incorreta.");
            return false;
        }

        // Consulta ViaCEP
        const respostaCEP = await fetch(
            `https://viacep.com.br/ws/${cepLimpo}/json/`
        );

        const dadosCEP = await respostaCEP.json();

        if (!respostaCEP.ok || dadosCEP.erro) {
            console.log("Erro na consulta ViaCEP.");
            return false;
        }

        const endereco = [
            dadosCEP.logradouro,
            dadosCEP.bairro,
            dadosCEP.localidade,
            dadosCEP.uf,
            "Brasil"
        ].filter(Boolean).join(", ");

        // Consulta Nominatim
        const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(endereco)}`;

        const respostaGeo = await fetch(url, {
            headers: {
                "User-Agent": "Materna/1.0 (aplicacao institucional)"
            }
        });

        const dadosGeo = await respostaGeo.json();

        if (!respostaGeo.ok || !dadosGeo.length) {
            console.log("Não foi possível localizar as coordenadas.");
            return false;
        }

        return {
            latitude: Number(dadosGeo[0].lat),
            longitude: Number(dadosGeo[0].lon)
        };

    } catch (error) {
        console.error("Erro ao buscar coordenadas:", error);
        return false;
    }
};

module.exports = {
    definirLatitudeLongitudePorCEP
};