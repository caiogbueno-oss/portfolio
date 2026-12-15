# Portfólio Caio Giovanini

- `site/`: o site pronto. É a única pasta que vai para a internet.
- `site/js/dados.js`: WhatsApp, categorias e lista de vídeos.
- `site/index.html`: textos.
- `candidatura/`: texto da página reservada e a chave de acesso. **Não publique esta pasta.**
- Os vídeos na raiz são os originais, sem alteração.

## Ver no computador
Rode `node servidor-local.mjs` nesta pasta e abra http://localhost:4173

## Página da candidatura (reservada)
Fica em `site/candidatura/`, criptografada, e não aparece no portfólio público.
- A chave está em `candidatura/chave.txt`.
- Link que abre direto, para enviar só à empresa: `https://SEU-SITE/candidatura/#k=CHAVE`
- No computador: `http://localhost:4173/candidatura/#k=CHAVE`
- Para mudar o texto, edite `candidatura/conteudo.html` e rode `node candidatura/gerar.mjs`.
- Para cancelar o acesso, apague `chave.txt`, rode o comando de novo e publique outra vez.

## Ativar o WhatsApp
Em `site/js/dados.js`, preencha `whatsapp` com 55 + DDD + número, só dígitos.

## Adicionar um vídeo
1. Gere os arquivos (troque `ORIGINAL.mov` e `meu-video`):
   - `ffmpeg -i ORIGINAL.mov -vf scale=1080:-2 -c:v libx264 -crf 21 -maxrate 7M -bufsize 14M -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart site/videos/meu-video-1080.mp4`
   - `ffmpeg -i ORIGINAL.mov -vf scale=720:-2 -c:v libx264 -crf 22 -maxrate 3500k -bufsize 7M -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart site/videos/meu-video-720.mp4`
   - `ffmpeg -ss 2 -t 5 -i ORIGINAL.mov -an -vf scale=540:-2,fps=30 -c:v libx264 -crf 26 -pix_fmt yuv420p -movflags +faststart site/videos/meu-video-previa.mp4`
   - `ffmpeg -ss 3 -i ORIGINAL.mov -frames:v 1 -vf scale=900:-2 site/img/meu-video.webp`
2. Copie um bloco de `TRABALHOS` em `site/js/dados.js` e ajuste os dados.

## Publicar de graça
1. Crie uma conta gratuita na Netlify e abra https://app.netlify.com/drop
2. Arraste a pasta `site` para a página. O link sai na hora.
3. Em `site/index.html`, troque `img/compartilhar.jpg` (linha `og:image`) pelo endereço completo, como `https://SEU-SITE.netlify.app/img/compartilhar.jpg`, e envie a pasta de novo. Isso ativa a imagem ao compartilhar no WhatsApp.
