# Fornada Real — Catálogo e Pedidos via WhatsApp

Site institucional/catálogo da Fornada Real, distribuidora de biscoitos artesanais de São
Tiago-MG. O site tem duas funções: **catálogo de produtos** e **pedidos via WhatsApp** (sem
login, carrinho persistente, checkout ou pagamento).

Stack: **React + TypeScript + Vite**, estilizado com **Tailwind CSS v4**.

## Como rodar o projeto

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`. Outros comandos úteis:

```bash
npm run build    # build de produção em dist/
npm run preview  # servir o build de produção localmente
npm run lint     # checagem com oxlint
```

## Estrutura de pastas

```
src/
  components/      -> componentes reutilizáveis (Header, Footer, Button, Logo, ProductImage...)
  context/          -> OrderContext — mantém o pedido vivo ao navegar entre páginas
  features/
    catalog/        -> grid e card de produto do catálogo
    order/           -> lógica de pedido (hook useOrder, seletor de quantidade, resumo)
    about/           -> seção institucional/SEO e preview de produtos da Home
  pages/            -> páginas que compõem as rotas (Home)
  data/             -> products.ts — fonte dos dados dos produtos
  types/             -> tipos TypeScript (Product, OrderItem...)
  utils/             -> formatPrice, geração de link do WhatsApp
```

### Persistência do pedido

O pedido em andamento é mantido em `OrderProvider` (`src/context/OrderContext.tsx`), que
envolve toda a aplicação em `App.tsx` — por isso o estado sobrevive à navegação entre
Home/Catálogo/Pedidos (o cliente pode ir ver o catálogo de novo e voltar sem perder o que já
tinha montado). O estado só é reiniciado em duas situações, ambas intencionais: ao recarregar
a página (F5, fechar a aba, nova visita) — já que é um estado apenas em memória, sem
`localStorage` — ou logo após o cliente clicar em "Enviar pedido pelo WhatsApp" (chamada a
`resetOrder()` em `OrderPage.tsx`), para que um novo pedido não comece com itens de um pedido
já enviado.

Quando houver um backend/CMS no futuro, o ponto de troca é `src/data/products.ts`: hoje ele
exporta um array local tipado (`Product[]`); no futuro pode virar uma função assíncrona
(`fetchProducts()`) retornando o mesmo tipo, sem exigir mudanças nos componentes.

## Como editar os produtos

Edite `src/data/products.ts`. Cada produto segue o tipo `Product`
(`src/types/product.ts`):

```ts
{
  id: "beliscao",
  name: "Beliscão",
  weightGrams: 200,
  type: "doce", // ou "salgado"
  unitPrice: 7.0,
  boxPrice: 420.0,
  boxQuantity: 60,
  image: "/products/beliscao.jpg", // opcional — recorte quadrado usado no card/linha de pedido
  fullImage: "/products/full/beliscao.jpg", // opcional — foto original, usada no modal
  description: "Texto que aparece no modal de detalhe do produto.", // opcional
}
```

- Para adicionar/remover um produto, adicione/remova um item do array.
- O campo `image` é **opcional**. Sem ele (ou se o arquivo não existir/falhar ao carregar), o
  card mostra automaticamente o placeholder "Foto em breve" — não é preciso alterar nenhum
  componente.
- O campo `fullImage` é **opcional**. É a foto exibida no modal ao clicar na imagem (no
  catálogo ou na página de Pedidos) — a original, sem o recorte quadrado do card. Se ausente,
  o modal usa `image` como alternativa.
- O campo `description` é **opcional**. Quando um produto tem `image`, a foto fica clicável
  (no card do catálogo e na linha da página de Pedidos) e abre um modal com `fullImage` e essa
  descrição (se não houver descrição, o modal mostra "Descrição em breve.").

### Fotos dos produtos

Os 12 produtos já têm foto real: o recorte quadrado em `public/products/` (para o card/linha
de pedido) e a foto original em `public/products/full/` (para o modal). O card e a linha de
pedido usam um contêiner **quadrado** (`aspect-square` + `object-contain`), então o recorte em
`public/products/` deve estar próximo de 1:1 — do jeito que veio da embalagem (retrato alto),
ela apareceria pequena com barras vazias nas laterais.

Caso troque alguma foto no futuro, gere os dois arquivos: a foto original convertida para JPEG
em `public/products/full/<slug>.jpg` (sem recorte, é isso que aparece ampliado no modal) e o
recorte quadrado em `public/products/<slug>.jpg` seguindo o mesmo padrão visual das demais
(fechado no rótulo — coroa, nome da marca, nome do produto e a frase de descrição — sem entrar
na tabela nutricional):

```bash
python3 -c "
from PIL import Image
im = Image.open('caminho/para/foto-original.png').convert('RGB')
w, h = im.size
# ajuste estes 3 valores olhando a foto: % da altura onde começa a coroa,
# % onde começa a tabela nutricional, e % horizontal do centro do rótulo
label_top_pct, nutrition_top_pct, x_center_pct = 25, 55, 50
crop_top_pct = max(0, label_top_pct - 6)
crop_h_px = (nutrition_top_pct - 2 - crop_top_pct) / 100 * h
crop_w_px = min(crop_h_px, w * 0.95)
top_px = crop_top_pct / 100 * h
left_px = max(0, min(x_center_pct/100*w - crop_w_px/2, w - crop_w_px))
box = (int(left_px), int(top_px), int(left_px+crop_w_px), int(top_px+crop_h_px))
im.crop(box).save('public/products/<slug-do-produto>.jpg', quality=88, optimize=True)
"
```

Depois, no produto em `src/data/products.ts`, defina `image: "/products/<slug-do-produto>.jpg"` e
`description` com a frase abaixo do nome no rótulo (ex: "Biscoito recheado com...").

O card e a linha de pedido trocam do placeholder para a foto automaticamente.

## Como ajustar as cores da marca

As cores ficam centralizadas como tokens de tema em `src/index.css`, dentro do bloco
`@theme` (Tailwind v4 usa `@theme` no CSS em vez de `tailwind.config.js`):

```css
@theme {
  --color-brand-black: #0d0d0d;
  --color-brand-gold: #c9a227;
  --color-brand-gold-light: #e8d28c;
  --color-brand-cream: #f5efe3;
  --color-brand-brown: #6b4226;
  --color-brand-brown-dark: #4a2d19;
}
```

Basta alterar os valores hexadecimais — as classes utilitárias (`bg-brand-gold`,
`text-brand-brown-dark` etc.) usadas em todo o site são atualizadas automaticamente.

## Como trocar o número de WhatsApp

Edite a constante `WHATSAPP_NUMBER` em `src/utils/whatsapp.ts`:

```ts
export const WHATSAPP_NUMBER = "5531996411625";
```

Use o formato internacional, apenas dígitos (código do país + DDD + número). Esse número é
usado tanto no botão flutuante quanto no envio do pedido pela página de Pedidos.

## Logo

O header, o rodapé e o Hero da Home usam a arte oficial da marca
(`src/assets/logo.webp`, fundo removido/transparente, pensada para ficar sobre fundo preto),
renderizada pelo componente `src/components/Logo.tsx`. O arquivo original tinha fundo preto
sólido; a transparência foi obtida via chave de luminância (tudo abaixo de um limiar vira
transparente) — script de referência caso precise reprocessar uma nova versão:

```bash
python3 -c "
from PIL import Image
src = Image.open('caminho/para/nova-logo.jpg').convert('RGBA')
gray = src.convert('L')
lut = [0 if v<=8 else 255 if v>=40 else int((v-8)/(40-8)*255) for v in range(256)]
src.putalpha(gray.point(lut))
bbox = src.getbbox()
src.crop(bbox).save('src/assets/logo.webp', 'WEBP', quality=80, method=6)
"
```

Para trocar a arte, basta substituir `src/assets/logo.webp` (mantendo o nome) ou apontar o
`import` em `Logo.tsx` para o novo arquivo — ajuste o tamanho/qualidade no comando acima
conforme necessário para manter o arquivo leve (o atual tem ~175KB).

O favicon (`public/favicon.png`) é um recorte quadrado da mesma arte (região do brasão +
"FORNADA REAL", sem a ilustração do forno) centralizado sobre um fundo preto. Para
regenerá-lo após trocar a logo:

```bash
python3 -c "
from PIL import Image
logo = Image.open('src/assets/logo.webp').convert('RGBA')
w, h = logo.size
region = logo.crop((0, 0, int(h*1.05), h))
region = region.crop(region.getbbox())
size = 512
canvas = Image.new('RGB', (size, size), (13, 13, 13))
scale = (size * 0.88) / max(region.size)
resized = region.resize((int(region.width*scale), int(region.height*scale)), Image.LANCZOS)
canvas.paste(resized, ((size - resized.width)//2, (size - resized.height)//2), resized)
canvas.save('public/favicon.png')
"
```

## Regra de negócio: pedido mínimo e múltiplo de 60

O pedido total (somando todos os itens, combinando caixas e unidades avulsas de produtos
diferentes) precisa ser **múltiplo de 60 unidades** — 60, 120, 180... nunca, por exemplo, 65
ou 90. Isso reflete o fato de que a distribuidora só fecha remessas em múltiplos de caixa
fechada. Essa regra está centralizada em `src/hooks/useOrder.ts` (constante
`MINIMUM_TOTAL_UNITS` e a variável `isOrderValid`); a página de Pedidos mostra quantas
unidades faltam para completar a próxima caixa quando o total não é válido.

Antes de enviar, o cliente também precisa escolher a **forma de pagamento** (boleto à vista,
7, 14, 7-14, 14-28 ou 28 dias — ver `PAYMENT_METHOD_LABELS` em `src/types/order.ts`) e
responder se o pedido **precisa de nota fiscal**. Sem essas duas respostas, o botão de envio
mostra o aviso correspondente e não abre o WhatsApp. Ambas as informações são incluídas na
mensagem final.

No celular, o resumo do pedido começa **retrátil** (mostrando só o total) para não tomar a
tela toda — toque na barra "Resumo do Pedido" para expandir e ver itens, forma de pagamento e
o botão de envio.

## Escopo do projeto

Este site cobre apenas catálogo + pedido via WhatsApp. Não há login, carrinho persistente,
checkout, integração de pagamento ou painel administrativo.
