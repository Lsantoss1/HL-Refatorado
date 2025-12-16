Como adicionar postagens ao blog

- O blog carrega posts a partir do arquivo `blog/posts.json`.
- Cada item no JSON tem: `id`, `title`, `date` (AAAA-MM-DD), `summary`, `img`, `content` (HTML) e `tags`.
- Para adicionar uma nova postagem, crie um novo objeto no array `posts.json` seguindo o formato existente.
- Se o site for servido por um servidor (recomendado), o `fetch` funcionará corretamente. Se abrir os arquivos diretamente via `file://`, o browser pode bloquear a leitura do JSON.
- Alternativa para clientes sem servidor: gerar um novo arquivo HTML por postagem usando o mesmo padrão visual e criar links manuais no `blog.html`.

Exemplo mínimo de item:

```
{
  "id": "post-4",
  "title": "Título do Post",
  "date": "2025-12-12",
  "summary": "Resumo curto do post.",
  "img": "https://.../imagem.jpg",
  "content": "<p>Conteúdo em HTML do post.</p>",
  "tags": ["tecnologia"]
}
```

Se desejar, posso automatizar a geração de arquivos individuais por post ou criar uma pequena interface administrativa (requere servidor). Pergunte se quer que eu implemente isso.
