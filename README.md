# Nucleous IA JavaScript 💡​💭​💻​🤖​:

Cliente simple de IA en JavaScript con varios modelos..

Tiene las siguientes características:

- Vainilla JS.
- Permite seleccionar diferentes modelos de IA.
- "streamText" para la respuesta(va escribiendo la respuesta por partes).
- Por código tambien se puede cambiar la personalidad del agente de IA(system) para que la respuesta sea diferente [Documentación](https://ai-sdk.dev/docs/reference/ai-sdk-core/stream-text).


## Run Server 🏃​

Para **desarrollo**: 

1) Instalar dependencias.

```bash
pnpm i
```

2) Ir a [Openrouter](https://openrouter.ai/) registrarse y crear una API KEY.

3) Crear en la raíz un archivo "**.env**", con la siguiente variable de entorno:

`VITE_OPENROUTER_KEY=api-key-de-openrouter`

3) Correr servidor con:

```bash
pnpm run dev
```
___

Para **producción**: 

1) Repetir pasos No.1, No.2 y No.3 de desarrollo.

2) Correr servidor con:

```bash
pnpm run start
```
    
## Screenshots

![App Screenshot](./preview.jpg)

