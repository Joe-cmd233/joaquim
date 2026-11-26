# 30 dias para viver de arte

## Uso
    npm install
    npm run sfx        # gera efeitos sonoros (já incluídos em public/audio/sfx)
    npm run dev        # Remotion Studio (prévia)
    npm run render     # out/ep01.mp4 (1080x1920, 30fps)

## Novo episódio
1. Copie `src/data/episodes/ep01.json` para `ep02.json`; altere `id` ("Ep02"), `day`, `interactions`, `dialogue`, `scenes`, `sfx`.
2. Registre em `src/data/episodes/index.ts`.
3. `node scripts/render.mjs Ep02`

Clientes = likes*1 + comments*3 + saves*5 + shares*10 + followers*15 (pesos em `src/data/interactions.json`).
`counterDemo` (demonstração de regras) só é usado no Ep01 — remova nos demais.

## Narração
Sem voz automática. Coloque os MP3/WAV em `public/audio/` e preencha `narrationFile` de cada cena
(ex.: "audio/ep01-cena1.mp3"). Exemplo de TTS gratuito pt-BR:
    pip install edge-tts
    edge-tts --voice pt-BR-AntonioNeural --text "Este é um artista independente..." --write-media public/audio/ep01-cena1.mp3
Depois ajuste `from`/`to` em `dialogue` para a duração real (legendas seguem esses tempos).
Trilha: `"music": "audio/trilha.mp3"`.

## Estrutura
components/: Character (expressões), Studio (cenário/objetos), Camera, Transition, Counter, RuleIcons, Captions, Narration (áudio), SceneView.
