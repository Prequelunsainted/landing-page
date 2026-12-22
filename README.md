# Portfólio de Lucas Gabriel

**No ar:** https://prequelunsainted.github.io/landing-page/

Página pessoal com apresentação, habilidades, projetos e contato, em tema escuro e claro.
A abertura é uma arte em vermelho e preto, uma mão robótica tocando guitarra, com uma luz de palco que segue o mouse.

![Arte da abertura](assets/banner.webp)

## Como é feito

HTML, CSS e JavaScript puros, sem dependências nem build.

```
index.html   página
style.css    estilos (cores dos dois temas no início do arquivo)
main.js      tema, menu, luz do banner, movimento dos projetos e formulário
assets/      imagens e currículo em PDF
```

O tema segue o do aparelho na primeira visita e guarda a escolha no navegador.
O formulário valida os campos e abre o aplicativo de e-mail com a mensagem pronta. Nada é enviado nem guardado pela página.

## Rodar no computador

```bash
python -m http.server 8000
```

Depois abra http://localhost:8000.

## Créditos

- Fontes: Archivo e Source Serif 4 (Google Fonts)

## In English

Personal portfolio in plain HTML, CSS and JavaScript, with no build step, in dark and light themes.
The opening banner is a red and black artwork lit by a stage light that follows the cursor. The page itself is in Portuguese.
