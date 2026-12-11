# Grupo Pool · Site institucional

Site institucional do **Grupo Pool**, que reúne as empresas Pool Engenharia, Pool Construções, Pool Elétrica, Solar Energy, Amazontrafos e Tropical Escadas.

🌐 **No ar:** [grupopool.vercel.app](https://grupopool.vercel.app)

## O que tem no site

- **Hero** com destaques editáveis
- **Serviços** e **portfólio técnico** do grupo
- **Empresas do grupo** e **prova social**
- **Galeria** de obras e projetos
- **Contato**
- Rolagem suave, animações de entrada e *pull to refresh* no celular
- Painel administrativo para editar o conteúdo e o tema sem mexer no código

## Stack

| Camada | Tecnologias |
|---|---|
| Front-end | Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS |
| Animação | Framer Motion · Lenis |
| Dados | Prisma · PostgreSQL |
| Deploy | Vercel |

## Rodando localmente

```bash
npm install
# crie um .env com DATABASE_URL apontando para o seu PostgreSQL
npx prisma db push
npm run dev
```

Depois abra [http://localhost:3000](http://localhost:3000).

## Autor

Desenvolvido por **Matheus Silva** · [GitHub](https://github.com/matheussilvacydevs) · [LinkedIn](https://www.linkedin.com/in/devstudding/)
