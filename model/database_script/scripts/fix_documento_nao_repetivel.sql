UPDATE tbl_etapa
SET is_repetivel = FALSE
WHERE is_repetivel = TRUE
  AND is_solicita_arquivo = TRUE;
