# Implantação da continuidade da jornada

## Pré-requisitos

Use MySQL com o esquema Materna atualizado, incluindo `encerrado` em
`tbl_jornada_doacao` e as relações `id_instituicao` e `id_jornada`. A migração
recria somente `procvincularetapadoadora`, `procagendar` e
`procatualizaragendamento`; ela não modifica registros de `tbl_etapa`.

## Diagnóstico antes da migração

Faça backup do banco e execute primeiro, em uma sessão de leitura, as consultas
iniciais de `scripts/migrate_continuidade_jornada.sql`. Revise cada etapa
repetível que também solicita documento ou agendamento com a instituição. A
migração deixa `is_repetivel` como está: nenhuma conversão automática é segura
sem a confirmação da regra daquela etapa. A consulta de vínculos duplicados
também deve ser revisada; a rotina preserva um vínculo ativo existente e não
apaga histórico.

## Aplicação

Após a revisão e aprovação da configuração funcional, execute o arquivo
`scripts/migrate_continuidade_jornada.sql` integralmente em `db_tech_bridge_materna`.
Ele é repetível para criação dos procedimentos (DROP/CREATE), mas MySQL faz
commit implícito em DDL; mantenha o backup para recuperação. Não execute o
script de instalação completa em uma base existente.

Publique o backend e o mobile na mesma janela: a conclusão de ciclo agora exige
`ciclo_esperado` para evitar que um retry desconte o ciclo seguinte. Um mobile
antigo que não envie esse campo receberá HTTP 400 nessa operação.

## Verificação pós-migração

Confirme com `SHOW CREATE PROCEDURE` para os três procedimentos acima. Repita as
consultas de diagnóstico e compare os resultados com o registro pré-migração.
Valide manualmente em uma base de teste: vínculo fora de ordem (deve falhar),
repetição do POST (deve retornar o vínculo ativo), documento recusado/aceito,
agendamento recusado/aceito, repetição de agendamento pendente e conclusão com
status incompatível.

O arquivo `script.sql` instala os mesmos procedimentos na instalação nova.
`scripts/procidure_casdastro.sql` e `scripts/procidure_update.sql` também devem
ser mantidos com as definições correspondentes ao aplicar esses scripts
separadamente.

## Limite de validação

Não declare o banco atualizado até executar a migração no ambiente alvo,
confirmar as definições dos procedimentos e rodar o roteiro com dados de teste.
