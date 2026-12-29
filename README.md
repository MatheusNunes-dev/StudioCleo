# Studio Cleo Salão de Beleza

Site institucional em Next.js (App Router), TypeScript e Tailwind CSS. Uma página estática, sem banco de dados nem APIs pagas.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Telefone, WhatsApp, endereço, horário, redes sociais | `src/config/site.ts` |
| Serviços, pacotes, portfólio, avaliações, perguntas | `src/config/content.ts` |
| Cores e tipografia | `src/app/globals.css` |
| Logotipo | `src/components/ui/wordmark.tsx` |
| Fotos | `src/assets/fotos/` |
| Mapa do celular e tablet (desenhado para o endereço atual) | `src/assets/mapa.svg` |

- **WhatsApp:** os botões de agendamento abrem uma conversa com o número em `whatsapp`. Com `null`, eles voltam a ligar para o telefone.
- **Avaliações:** a seção só aparece quando `reviews` tiver itens. Use apenas avaliações reais e autorizadas.
- **Portfólio:** as fotos atuais são de banco de imagens. Substitua por trabalhos do salão.

## Confirmar com a proprietária antes de publicar

- [ ] Nome, endereço, telefone e horário (vieram de diretórios públicos)
- [ ] Lista de serviços, incluindo unhas, maquiagem e noivas
- [ ] Existência e composição dos pacotes mensais
- [ ] Textos das seções "Sobre" e "Noivas"
- [ ] Redes sociais
- [ ] Logotipo oficial (o wordmark atual é provisório)
- [ ] Fotos reais do espaço e dos trabalhos

## Publicar no GitHub Pages

O workflow `.github/workflows/pages.yml` gera a versão estática e publica a cada push na `main`. Requer, uma única vez, em *Settings → Pages → Build and deployment → Source*: **GitHub Actions**. Com *Deploy from a branch*, o GitHub publica o README no lugar do site.

O Pages não otimiza imagens: mantenha as fotos com até 1400 px de largura.

## Publicar na Vercel

Importe o repositório e selecione esta pasta como *Root Directory*. Com domínio próprio, defina `NEXT_PUBLIC_SITE_URL` (ex.: `https://www.exemplo.com.br`); ela é usada em canonical, sitemap e dados estruturados.

Os botões de contato têm o atributo `data-cta`, que identifica a origem do clique ao instalar uma ferramenta de análise.

## Fotos provisórias

Todas em domínio público (CC0): uso comercial livre, sem exigência de crédito. A foto do hero vem do Wikimedia Commons (autoria: Soroush Karimi); as demais, do Rawpixel, com licença conferida no registro do Openverse.

| Arquivo | Origem |
| --- | --- |
| `hero-cabelo.jpg` | https://commons.wikimedia.org/wiki/File:Woman_with_hair_obscuring_face_(Unsplash).jpg |
| `servico-escova.jpg` | https://www.rawpixel.com/image/5907502 |
| `sobre-corte.jpg` | https://www.rawpixel.com/image/5924894 |
| `noiva-costas.jpg` | https://www.rawpixel.com/image/3283244 |
| `portfolio-coloracao.jpg` | https://www.rawpixel.com/image/5944492 |
| `portfolio-penteado.jpg` | https://www.rawpixel.com/image/6036715 |
| `portfolio-noiva.jpg` | https://www.rawpixel.com/image/5920563 |
| `portfolio-unhas.jpg` | https://www.rawpixel.com/image/6036048 |
| `portfolio-escova.jpg` | https://www.rawpixel.com/image/3284623 |
| `portfolio-corte.jpg` | https://www.rawpixel.com/image/5912601 |
