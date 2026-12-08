SET search_path TO elo;

INSERT INTO usuarios (nome, email, senha_hash, senha_salt, cidade, status, aceite_dados)
VALUES ('Seu Nome', 'demo@elo.local', 'HASH_DE_TESTE', 'SALT_DE_TESTE', 'Porto Alegre, RS', 'Em busca', TRUE)
ON CONFLICT DO NOTHING;

INSERT INTO usuario_habilidades (usuario_id, habilidade_id)
SELECT u.id, h.id FROM usuarios u, habilidades h
 WHERE u.email = 'demo@elo.local' AND h.nome IN ('Atendimento','Informática básica','Comunicação')
ON CONFLICT DO NOTHING;

SELECT id, nome, senha_salt, senha_hash FROM usuarios WHERE lower(email) = lower('demo@elo.local');

SELECT * FROM vagas_para_usuario((SELECT id FROM usuarios WHERE email='demo@elo.local')) LIMIT 10;

SELECT titulo, empresa, compatibilidade_pct
  FROM vagas_para_usuario((SELECT id FROM usuarios WHERE email='demo@elo.local'),
                          'design', 'Remoto', NULL, FALSE);

INSERT INTO candidaturas (usuario_id, vaga_id)
VALUES ((SELECT id FROM usuarios WHERE email='demo@elo.local'), 2) ON CONFLICT DO NOTHING;
INSERT INTO vagas_salvas (usuario_id, vaga_id)
VALUES ((SELECT id FROM usuarios WHERE email='demo@elo.local'), 1) ON CONFLICT DO NOTHING;

SELECT * FROM trilha_para_vaga((SELECT id FROM usuarios WHERE email='demo@elo.local'), 1);

SELECT * FROM avancar_aula((SELECT id FROM usuarios WHERE email='demo@elo.local'), 1::smallint);
SELECT * FROM avancar_aula((SELECT id FROM usuarios WHERE email='demo@elo.local'), 1::smallint);
SELECT * FROM avancar_aula((SELECT id FROM usuarios WHERE email='demo@elo.local'), 1::smallint);

SELECT titulo, compatibilidade_pct, habilidades_faltantes
  FROM vagas_para_usuario((SELECT id FROM usuarios WHERE email='demo@elo.local'), 'administrativo')
 LIMIT 3;

SELECT d.titulo, d.habilidade, d.vagas_que_pedem
  FROM vw_demanda_cursos d
  JOIN cursos c ON c.id = d.curso_id
 WHERE NOT EXISTS (SELECT 1 FROM usuario_habilidades uh
                    WHERE uh.usuario_id = (SELECT id FROM usuarios WHERE email='demo@elo.local')
                      AND uh.habilidade_id = c.habilidade_id)
 ORDER BY d.vagas_que_pedem DESC LIMIT 1;

SELECT * FROM vw_resumo_usuario WHERE nome = 'Seu Nome';

WITH p AS (
  INSERT INTO pedidos_mentoria (usuario_id, assunto_id, mentor_id, mensagem, formato, urgencia, aceite_compartilhar_perfil)
  VALUES ((SELECT id FROM usuarios WHERE email='demo@elo.local'),
          (SELECT id FROM assuntos_mentoria WHERE nome='Currículo'), 1,
          'Estou há 8 meses desempregado e preciso montar meu primeiro currículo.',
          'Videochamada', 'Nas próximas semanas', TRUE)
  RETURNING id)
INSERT INTO pedido_periodos (pedido_id, periodo_id)
SELECT p.id, pe.id FROM p, periodos pe WHERE pe.nome IN ('Manhã','Noite');

SELECT m.nome, m.cargo
  FROM mentores m
  JOIN mentor_assuntos ma ON ma.mentor_id = m.id
  JOIN assuntos_mentoria a ON a.id = ma.assunto_id
 WHERE a.nome = 'Mudança de carreira' AND m.ativo;

INSERT INTO posts (usuario_id, autor_nome, autor_cidade, texto)
SELECT id, nome, cidade, 'Comecei o curso de Excel hoje!' FROM usuarios WHERE email='demo@elo.local';
INSERT INTO post_apoios (post_id, usuario_id)
VALUES (1, (SELECT id FROM usuarios WHERE email='demo@elo.local')) ON CONFLICT DO NOTHING;
SELECT post_id, autor_nome, tag, apoios FROM vw_feed ORDER BY criado_em DESC;

SELECT rotulo, valor FROM indicadores WHERE grupo = 'desocupacao_anual' ORDER BY ano;
