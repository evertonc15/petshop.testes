TestFramework.test("Deve cadastrar um atendimento", function(){
    resetarAtendimentos();

    const atendimento = cadastrarAtendimento({
        tutor: "Everton",
        pet: "Rex",
        especie: "Cachorro",
        peso: 10,
        servico: "Banho",
        data: "2026-05-22",
        observacao: "Pet tranquilo"
});
    TestFramework.assertEquals("Rex", atendimento.pet);
    TestFramework.assertEquals("pendente", atendimento.status);
    TestFramework.assertEquals(0, atendimento.valor);
});

TestFramework.test("Deve buscar atendimento pelo o nome do tutor", function(){
    resetarAtendimentos();

    cadastrarAtendimento({
        tutor: "Everton",
        pet: "Rex",
        especie: "Cachorro",
        peso: 10,
        servico: "Banho",
        data: "2026-05-22",
        observacao: ""
    });
    cadastrarAtendimento({
        tutor: "Maria",
        pet: "Luna",
        especie: "Gato",
        peso: 5,
        servico: "Consulta",
        data: "2026-05-22",
        observacao: ""
    });

    const resultado = buscarAtendimentos("Everton")
    TestFramework.assertEquals(1, resultado.length)
    TestFramework.assertEquals("Everton", resultado[0].tutor)
    
});

TestFramework.test("Deve calcular o resumo dos atendimentos", function(){
    resetarAtendimentos();
    cadastrarAtendimento({
        tutor: "Everton",
        pet: "Rex",
        especie: "Cachorro",
        peso: 10,
        servico: "Banho",
        data: "2026-05-22",
        observacao: ""
});
    cadastrarAtendimento({
        tutor: "Maria",
        pet: "Luna",
        especie: "Gato",
        peso: 5,
        servico: "Consulta",
        data: "2026-05-22",
        observacao: ""
});

    const resumo = calcularResumo();
    TestFramework.assertEquals(2, resumo.total);
    TestFramework.assertEquals(2, resumo.pendentes);
    TestFramework.assertEquals(0, resumo.valorPrevisto);
});

TestFramework.runTests();