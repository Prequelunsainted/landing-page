# Portfólio de Lucas Gabriel

**No ar:** https://prequelunsainted.github.io/landing-page/

Página pessoal com apresentação, habilidades, projetos, trajetória e contato. A abertura é um mapa de Rondônia:
passe o mouse, ou toque, em um dos 52 municípios para ver o nome e a população.

![Abertura da página, com o mapa de Rondônia](assets/og.jpg)

## Como é feito

HTML, CSS e JavaScript puros, sem dependências nem build.

```
index.html   página
style.css    estilos (cores e espaços no início do arquivo)
main.js      menu, mapa e formulário
mapa.js      contorno e população dos municípios
assets/      imagens e currículo em PDF
```

O formulário valida os campos e abre o aplicativo de e-mail com a mensagem pronta. Nada é enviado nem guardado pela página.

## Rodar no computador

```bash
python -m http.server 8000
```

Depois abra http://localhost:8000.

## Créditos

- Imagem de satélite: Esri, Maxar, Earthstar Geographics
- Malha municipal e população: IBGE, Censo 2022
- Fonte: Archivo (Google Fonts)

## In English

Personal portfolio in plain HTML, CSS and JavaScript, with no build step. The opening screen is a map of Rondônia, Brazil:
hover or tap one of its 52 municipalities to see its name and population. The page itself is in Portuguese.
